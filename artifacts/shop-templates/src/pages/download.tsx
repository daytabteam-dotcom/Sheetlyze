import { useEffect, useState, useRef } from "react";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Download, CheckCircle, AlertCircle, ArrowLeft, Loader2, FileSpreadsheet, Mail } from "lucide-react";
import { Link } from "wouter";

interface DownloadInfo {
  templateName: string;
  downloadUrl: string;
  expiresAt: string;
}

async function fetchDownloadInfo(token: string): Promise<DownloadInfo> {
  const res = await fetch(`/api/download/${token}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as any).error ?? "Not found");
  }
  return res.json();
}

export default function DownloadPage() {
  const [, params] = useRoute("/download/:token");
  const token = params?.token || "";

  const [data, setData] = useState<DownloadInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const [autoDownloaded, setAutoDownloaded] = useState(false);
  const hasCelebrated = useRef(false);

  // Retry up to 5 times with 3s delay — Paddle API verification can take a moment
  useEffect(() => {
    if (!token) { setIsLoading(false); setError("No token provided"); return; }

    let cancelled = false;

    const tryFetch = async (tries: number) => {
      for (let i = 0; i < tries; i++) {
        if (cancelled) return;
        try {
          const info = await fetchDownloadInfo(token);
          if (!cancelled) { setData(info); setIsLoading(false); }
          return;
        } catch (e: any) {
          if (i < tries - 1) {
            setAttempt(i + 1);
            await new Promise(r => setTimeout(r, 3000));
          } else {
            if (!cancelled) { setError(e.message ?? "Invalid link"); setIsLoading(false); }
          }
        }
      }
    };

    tryFetch(5);
    return () => { cancelled = true; };
  }, [token]);

  // Confetti on success
  useEffect(() => {
    if (!data || hasCelebrated.current) return;
    hasCelebrated.current = true;
    const duration = 3000;
    const end = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const rand = (min: number, max: number) => Math.random() * (max - min) + min;
    const iv = setInterval(() => {
      const left = end - Date.now();
      if (left <= 0) return clearInterval(iv);
      const count = 50 * (left / duration);
      confetti({ ...defaults, particleCount: count, origin: { x: rand(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount: count, origin: { x: rand(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
    return () => clearInterval(iv);
  }, [data]);

  // Auto-download once verified
  useEffect(() => {
    if (data?.downloadUrl && !autoDownloaded) {
      setAutoDownloaded(true);
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = data.downloadUrl;
        a.download = "Sheetlyze_Sales_Template.zip";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }, 800);
    }
  }, [data, autoDownloaded]);

  const handleDownload = () => {
    if (data?.downloadUrl) {
      const a = document.createElement("a");
      a.href = data.downloadUrl;
      a.download = "Sheetlyze_Sales_Template.zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="absolute top-8 left-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Store
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-white rounded-3xl shadow-xl shadow-black/5 border border-border overflow-hidden"
      >
        {isLoading ? (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <Loader2 className="w-12 h-12 text-primary animate-spin mb-6" />
            <h2 className="text-2xl font-bold mb-2">Verifying Purchase…</h2>
            <p className="text-muted-foreground">
              {attempt === 0
                ? "Please wait while we confirm your payment."
                : `Confirming with payment processor… (attempt ${attempt + 1} of 5)`}
            </p>
          </div>
        ) : error ? (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
              <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-foreground">Link Invalid or Expired</h2>
            <p className="text-muted-foreground mb-4">
              We couldn't verify your purchase. This sometimes happens if the payment is still processing.
            </p>
            <p className="text-muted-foreground mb-8 text-sm">
              If you couldn't download the file, reach out for support:{" "}
              <a href="mailto:aidaramezanitr@gmail.com" className="text-primary underline underline-offset-2">
                aidaramezanitr@gmail.com
              </a>
            </p>
            <Link href="/" className="px-6 py-3 rounded-xl font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
              Return to Store
            </Link>
          </div>
        ) : data ? (
          <div className="flex flex-col">
            <div className="bg-primary p-10 text-center text-primary-foreground">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>
              <h1 className="text-3xl font-bold mb-2">Thank you!</h1>
              <p className="text-primary-foreground/80 text-lg">Your purchase was successful.</p>
            </div>

            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-secondary mb-6">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary shrink-0">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{data.templateName}</h3>
                  <p className="text-sm text-muted-foreground">Google Sheets Template</p>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/15 rounded-2xl p-4 flex items-start gap-3 mb-6">
                <Download className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">
                  Your download has started automatically. If it didn't begin,{" "}
                  <button onClick={handleDownload} className="text-primary font-medium underline underline-offset-2">
                    click here to download
                  </button>.
                </p>
              </div>

              <div className="bg-muted/50 border border-border rounded-2xl p-4 flex items-start gap-3 mb-6">
                <Mail className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  A download link has also been sent to your email for future access.
                </p>
              </div>

              <button
                onClick={handleDownload}
                className="w-full py-4 rounded-2xl font-bold text-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <Download className="w-5 h-5" />
                Download Again
              </button>

              <p className="text-center text-xs text-muted-foreground mt-4">
                Link valid until: {new Date(data.expiresAt).toLocaleDateString()}
              </p>

              <p className="text-center text-xs text-muted-foreground mt-3">
                If you couldn't download the file, reach out for support:{" "}
                <a href="mailto:aidaramezanitr@gmail.com" className="text-primary underline underline-offset-2">
                  aidaramezanitr@gmail.com
                </a>
              </p>
            </div>
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
