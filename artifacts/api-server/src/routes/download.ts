import { Router, type IRouter, type Request, type Response } from "express";
import { db, purchasesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

const GOOGLE_SHEETS_URL = process.env["TEMPLATE_DOWNLOAD_URL"] ?? "https://docs.google.com/spreadsheets/d/PLACEHOLDER/copy";
const TEMPLATE_NAME = "Shop Management Google Sheet";

router.get("/:token", async (req: Request, res: Response) => {
  try {
    const { token } = req.params;
    const purchases = await db.select().from(purchasesTable).where(eq(purchasesTable.downloadToken, token)).limit(1);

    if (purchases.length === 0) {
      res.status(404).json({ error: "Invalid or expired download link" });
      return;
    }

    const purchase = purchases[0];

    if (!purchase.completed) {
      res.status(404).json({ error: "Purchase not completed" });
      return;
    }

    if (new Date() > purchase.tokenExpiresAt) {
      res.status(404).json({ error: "Download link has expired" });
      return;
    }

    res.json({
      templateName: purchase.productName ?? TEMPLATE_NAME,
      downloadUrl: GOOGLE_SHEETS_URL,
      expiresAt: purchase.tokenExpiresAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Download route error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
