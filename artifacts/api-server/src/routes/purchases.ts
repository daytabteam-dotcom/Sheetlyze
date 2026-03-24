import { Router, type IRouter, type Request, type Response } from "express";
import { db, purchasesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.post("/verify-purchase", async (req: Request, res: Response) => {
  try {
    const { email, productId } = req.body;

    if (!email) {
      res.status(400).json({ error: "Email is required" });
      return;
    }

    const query = db.select().from(purchasesTable).where(
      and(
        eq(purchasesTable.email, email.toLowerCase()),
        eq(purchasesTable.completed, true)
      )
    ).limit(1);

    const purchases = await query;

    if (purchases.length === 0) {
      res.status(404).json({ error: "No purchase found for this email" });
      return;
    }

    const purchase = purchases[0];
    res.json({
      verified: true,
      downloadToken: purchase.downloadToken,
      templateName: purchase.productName,
    });
  } catch (err) {
    req.log.error({ err }, "Verify purchase error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
