import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Download, CheckCircle, AlertCircle, ArrowLeft, Loader2, FileSpreadsheet } from "lucide-react";
import { Link } from "wouter";
import { useGetDownload } from "@workspace/api-client-react";

export default function DownloadPage() {
  const [, params] = useRoute("/download/:token");
  const token = params?.token || "";
  const [hasCelebrated, setHasCelebrated] = useState(false);

  // Use the generated hook to fetch download info
  const { data, isLoading, error } = useGetDownload(token, {
    query: {
      enabled: !!token,
      retry: false
    }
  });

  useEffect(() => {
    if (data && !hasCelebrated) {
      // Fire confetti on successful load
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);

      setHasCelebrated(true);
      
      return () => clearInterval(interval);
    }
  }, [data, hasCelebrated]);

  const handleDownload = () => {
    if (data?.downloadUrl) {
      window.open(data.downloadUrl, '_blank');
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
            <h2 className="text-2xl font-bold mb-2">Verifying Purchase...</h2>
            <p className="text-muted-foreground">Please wait while we secure your files.</p>
          </div>
        ) : error ? (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
              <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-foreground">Link Invalid or Expired</h2>
            <p className="text-muted-foreground mb-8">
              We couldn't find a valid purchase for this link, or it has expired. Please contact support if you believe this is an error.
            </p>
            <Link href="/" className="px-6 py-3 rounded-xl font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
              Return to Store
            </Link>
          </div>
        ) : data ? (
          <div className="flex flex-col">
            <div className="bg-primary p-12 text-center text-primary-foreground">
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
            
            <div className="p-8 sm:p-12">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-secondary mb-8">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-600 shrink-0">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{data.templateName}</h3>
                  <p className="text-sm text-muted-foreground">Google Sheets Template</p>
                </div>
              </div>

              <button 
                onClick={handleDownload}
                className="w-full py-4 rounded-2xl font-bold text-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <Download className="w-5 h-5" />
                Access Your Template
              </button>
              
              <p className="text-center text-xs text-muted-foreground mt-6">
                Link expires on: {new Date(data.expiresAt).toLocaleDateString()} at {new Date(data.expiresAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
