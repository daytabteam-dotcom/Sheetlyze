import { Router, type IRouter, type Request, type Response } from "express";
import crypto from "crypto";
import { db, purchasesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { logger } from "../lib/logger";
import { sendDownloadEmail } from "../lib/email";

const router: IRouter = Router();

function generateToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

function verifyPaddleSignature(rawBody: Buffer, signature: string, secret: string): boolean {
  try {
    const parts = signature.split(";");
    const tsPart = parts.find((p) => p.startsWith("ts="));
    const h1Part = parts.find((p) => p.startsWith("h1="));
    if (!tsPart || !h1Part) return false;
    const ts = tsPart.slice(3);
    const h1 = h1Part.slice(3);
    const signed = `${ts}:${rawBody.toString("utf8")}`;
    const expectedHmac = crypto.createHmac("sha256", secret).update(signed).digest("hex");
    return crypto.timingSafeEqual(Buffer.from(expectedHmac), Buffer.from(h1));
  } catch {
    return false;
  }
}

router.post("/webhook", async (req: Request, res: Response) => {
  try {
    const secret = process.env["PADDLE_WEBHOOK_SECRET"];
    const signature = req.headers["paddle-signature"] as string | undefined;
    const rawBody: Buffer = (req as Request & { rawBody?: Buffer }).rawBody ?? Buffer.from(JSON.stringify(req.body));

    if (secret && signature) {
      const valid = verifyPaddleSignature(rawBody, signature, secret);
      if (!valid) {
        req.log.warn("Invalid Paddle webhook signature");
        res.status(401).json({ error: "Invalid signature" });
        return;
      }
    }

    const event = req.body;
    const eventType = event?.event_type as string | undefined;
    req.log.info({ eventType }, "Paddle webhook received");

    if (eventType === "transaction.completed") {
      const data = event.data;
      const orderId = data?.id as string;
      let email: string | undefined =
        data?.customer?.email ??
        data?.details?.contacts?.[0]?.email;

      // If email missing from webhook payload, fetch it via the Paddle API
      if (!email && orderId) {
        try {
          const apiKey = process.env["PADDLE_API_KEY"];
          if (apiKey) {
            const txRes = await fetch(`https://api.paddle.com/transactions/${orderId}?include=customer`, {
              headers: { Authorization: `Bearer ${apiKey}` },
            });
            if (txRes.ok) {
              const txJson = await txRes.json() as any;
              email = txJson?.data?.customer?.email;
            }
          }
        } catch (fetchErr) {
          req.log.warn({ fetchErr }, "Failed to fetch customer email from Paddle API");
        }
      }

      const priceId = data?.items?.[0]?.price?.id as string | undefined;
      const productName = data?.items?.[0]?.price?.description as string | undefined ?? "Shop Management Google Sheet";

      if (!orderId || !email) {
        req.log.warn({ orderId, email }, "Missing required fields in Paddle event");
        res.json({ received: true });
        return;
      }

      const existing = await db.select().from(purchasesTable).where(eq(purchasesTable.paddleOrderId, orderId)).limit(1);
      if (existing.length === 0) {
        const downloadToken = generateToken();
        const tokenExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 365);
        await db.insert(purchasesTable).values({
          email: email.toLowerCase(),
          productId: priceId ?? "unknown",
          productName,
          paddleOrderId: orderId,
          downloadToken,
          tokenExpiresAt,
          completed: true,
        });
        req.log.info({ orderId, email }, "Purchase recorded");
        await sendDownloadEmail(email.toLowerCase(), downloadToken, productName);
      }
    }

    res.json({ received: true });
  } catch (err) {
    req.log.error({ err }, "Paddle webhook error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
