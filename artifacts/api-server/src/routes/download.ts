import { Router, type IRouter, type Request, type Response } from "express";
import { db, purchasesTable } from "@workspace/db";
import { eq, or } from "drizzle-orm";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { sendDownloadEmail } from "../lib/email";

const router: IRouter = Router();

const TEMPLATE_NAME = "Shop Management Google Sheet";
const TEMPLATE_FILE = path.resolve(
  import.meta.dirname,
  "..",
  "templates",
  "Sheetlyze_Sales_Template.zip"
);

function generateToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

async function getPurchaseByTokenOrOrderId(token: string) {
  const purchases = await db
    .select()
    .from(purchasesTable)
    .where(or(
      eq(purchasesTable.downloadToken, token),
      eq(purchasesTable.paddleOrderId, token)
    ))
    .limit(1);
  return purchases[0] ?? null;
}

function isValidPurchase(purchase: NonNullable<Awaited<ReturnType<typeof getPurchaseByTokenOrOrderId>>>) {
  return purchase.completed && new Date() <= purchase.tokenExpiresAt;
}

// Verify a Paddle transaction directly via the API and return customer email + product info
async function verifyPaddleTransaction(transactionId: string): Promise<{
  email: string;
  productName: string;
  priceId: string;
} | null> {
  const apiKey = process.env["PADDLE_API_KEY"];
  if (!apiKey) return null;

  try {
    const res = await fetch(`https://api.paddle.com/transactions/${transactionId}?include=customer`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!res.ok) return null;
    const json = await res.json() as any;
    const data = json?.data;
    if (!data || data.status !== "completed") return null;

    const email =
      data?.customer?.email ??
      data?.details?.contacts?.[0]?.email ??
      null;
    if (!email) return null;

    const productName =
      data?.items?.[0]?.price?.description ??
      data?.items?.[0]?.price?.name ??
      TEMPLATE_NAME;
    const priceId = data?.items?.[0]?.price?.id ?? "unknown";

    return { email, productName, priceId };
  } catch {
    return null;
  }
}

router.get("/:token", async (req: Request, res: Response) => {
  try {
    const { token } = req.params;

    // 1. Look up in DB by downloadToken or paddleOrderId
    let purchase = await getPurchaseByTokenOrOrderId(token);

    // 2. If not found, try verifying directly with Paddle API
    if (!purchase) {
      const verified = await verifyPaddleTransaction(token);
      if (verified) {
        const downloadToken = generateToken();
        const tokenExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 365);
        await db.insert(purchasesTable).values({
          email: verified.email.toLowerCase(),
          productId: verified.priceId,
          productName: verified.productName,
          paddleOrderId: token,
          downloadToken,
          tokenExpiresAt,
          completed: true,
        });
        req.log.info({ orderId: token, email: verified.email }, "Purchase created via Paddle API verification");
        // Send email in background — don't block the response
        sendDownloadEmail(verified.email.toLowerCase(), downloadToken, verified.productName).catch(() => {});
        purchase = await getPurchaseByTokenOrOrderId(token);
      }
    }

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
      downloadUrl: `/api/download/${purchase.downloadToken}/file`,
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
    const purchase = await getPurchaseByTokenOrOrderId(token);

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
