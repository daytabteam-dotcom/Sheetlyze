import nodemailer from "nodemailer";
import { logger } from "./logger";

function createTransporter() {
  const host = process.env["SMTP_HOST"] ?? "smtp.gmail.com";
  const port = parseInt(process.env["SMTP_PORT"] ?? "587", 10);
  const user = process.env["SMTP_USER"];
  const pass = process.env["SMTP_PASS"];

  if (!user || !pass) {
    logger.warn("SMTP credentials not configured — emails will not be sent");
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function buildEmailHtml(downloadUrl: string, productName: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Sheetlyze Download</title>
</head>
<body style="margin:0;padding:0;background:#f5f7f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f7f5;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.07);">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#1a5c35 0%,#2d8c54 100%);padding:36px 40px;text-align:center;">
              <table cellpadding="0" cellspacing="0" align="center">
                <tr>
                  <td style="background:rgba(255,255,255,0.15);border-radius:12px;padding:10px 20px;">
                    <span style="font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">Sheetlyze</span>
                  </td>
                </tr>
              </table>
              <p style="color:rgba(255,255,255,0.85);margin:16px 0 0;font-size:15px;">Thank you for your purchase!</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h1 style="margin:0 0 16px;font-size:24px;font-weight:700;color:#111827;">Your file is ready to download</h1>
              <p style="margin:0 0 24px;color:#6b7280;font-size:16px;line-height:1.6;">
                You've successfully purchased the <strong style="color:#1a5c35;">${productName}</strong>. 
                Click the button below to download your file.
              </p>

              <!-- Download Button -->
              <table cellpadding="0" cellspacing="0" style="margin:32px 0;">
                <tr>
                  <td style="border-radius:12px;background:linear-gradient(135deg,#1a5c35 0%,#2d8c54 100%);">
                    <a href="${downloadUrl}" target="_blank"
                      style="display:inline-block;padding:16px 40px;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;letter-spacing:-0.2px;">
                      Download Your File
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 8px;color:#6b7280;font-size:14px;">
                Or copy this link into your browser:
              </p>
              <p style="margin:0 0 32px;word-break:break-all;">
                <a href="${downloadUrl}" style="color:#1a5c35;font-size:13px;">${downloadUrl}</a>
              </p>

              <!-- Info box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0faf4;border-radius:12px;border:1px solid #bbf7d0;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 8px;font-weight:600;color:#166534;font-size:14px;">What's next?</p>
                    <ul style="margin:0;padding-left:18px;color:#15803d;font-size:14px;line-height:1.8;">
                      <li>Download the ZIP file from the link above</li>
                      <li>Unzip and open the Google Sheet file</li>
                      <li>Go to File → Make a copy to save it to your Google Drive</li>
                      <li>Start managing your shop!</li>
                    </ul>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px;border-top:1px solid #f3f4f6;text-align:center;">
              <p style="margin:0;color:#9ca3af;font-size:13px;">
                Questions? Contact us at 
                <a href="mailto:aidaramezanitr@gmail.com" style="color:#1a5c35;">aidaramezanitr@gmail.com</a>
              </p>
              <p style="margin:8px 0 0;color:#d1d5db;font-size:12px;">© ${new Date().getFullYear()} Sheetlyze. All rights reserved.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendDownloadEmail(
  toEmail: string,
  downloadToken: string,
  productName: string
): Promise<void> {
  const siteUrl = (process.env["SITE_URL"] ?? "").replace(/\/$/, "");
  if (!siteUrl) {
    logger.warn("SITE_URL not configured — skipping download email");
    return;
  }

  const transporter = createTransporter();
  if (!transporter) return;

  const downloadUrl = `${siteUrl}/download/${downloadToken}`;
  const fromEmail = process.env["SMTP_USER"]!;

  try {
    await transporter.sendMail({
      from: `"Sheetlyze" <${fromEmail}>`,
      to: toEmail,
      subject: `Your Sheetlyze download is ready!`,
      html: buildEmailHtml(downloadUrl, productName),
      text: `Thank you for purchasing ${productName}!\n\nDownload your file here:\n${downloadUrl}\n\nQuestions? Contact us at aidaramezanitr@gmail.com`,
    });
    logger.info({ to: toEmail }, "Download email sent");
  } catch (err) {
    logger.error({ err, to: toEmail }, "Failed to send download email");
  }
}
