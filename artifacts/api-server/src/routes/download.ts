import { Router, type IRouter, type Request, type Response } from "express";
import { db, purchasesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import path from "path";
import fs from "fs";

const router: IRouter = Router();

const TEMPLATE_NAME = "Shop Management Google Sheet";
const TEMPLATE_FILE = path.resolve(
  import.meta.dirname,
  "..",
  "templates",
  "Sheetlyze_Sales_Template.zip"
);

async function getPurchaseByToken(token: string) {
  const purchases = await db
    .select()
    .from(purchasesTable)
    .where(eq(purchasesTable.downloadToken, token))
    .limit(1);
  return purchases[0] ?? null;
}

function isValidPurchase(purchase: NonNullable<Awaited<ReturnType<typeof getPurchaseByToken>>>) {
  return purchase.completed && new Date() <= purchase.tokenExpiresAt;
}

router.get("/:token", async (req: Request, res: Response) => {
  try {
    const { token } = req.params;
    const purchase = await getPurchaseByToken(token);

    if (!purchase) {
      res.status(404).json({ error: "Invalid or expired download link" });
      return;
    }

    if (!isValidPurchase(purchase)) {
      res.status(404).json({ error: "Purchase not completed or link has expired" });
      return;
    }

    res.json({
      templateName: purchase.productName ?? TEMPLATE_NAME,
      downloadUrl: `/api/download/${token}/file`,
      expiresAt: purchase.tokenExpiresAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Download info route error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:token/file", async (req: Request, res: Response) => {
  try {
    const { token } = req.params;
    const purchase = await getPurchaseByToken(token);

    if (!purchase || !isValidPurchase(purchase)) {
      res.status(404).json({ error: "Invalid or expired download link" });
      return;
    }

    if (!fs.existsSync(TEMPLATE_FILE)) {
      req.log.error({ path: TEMPLATE_FILE }, "Template file not found on disk");
      res.status(500).json({ error: "Template file not found. Please contact support." });
      return;
    }

    req.log.info({ token, email: purchase.email }, "Serving template file download");
    res.download(TEMPLATE_FILE, "Sheetlyze_Sales_Template.zip");
  } catch (err) {
    req.log.error({ err }, "File download route error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
