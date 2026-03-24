import { motion } from "framer-motion";
import { CheckCircle2, X, HelpCircle, Zap, Shield, RefreshCw } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { usePaddleCheckout } from "@/hooks/use-paddle";

const included = [
  "Shop Management Google Sheet (full access)",
  "Facebook & WhatsApp Catalog Sync Sheet",
  "Live business dashboard with charts",
  "Products & inventory tracker",
  "Orders management system",
  "Expenses & profit tracking",
  "Instant download after purchase",
  "All future updates included",
  "Works with any Google account (free)",
];

const notIncluded = [
  "Monthly subscription fees",
  "Coding or setup required",
  "Third-party app integrations needed",
];

const faqs = [
  {
    q: "How do I get the sheet after purchasing?",
    a: "Immediately after payment you'll be redirected to a download page where you can download the ZIP file containing your Google Sheet template. You'll also receive a download link via email.",
  },
  {
    q: "Do I need a paid Google account?",
    a: "No. The sheet works with any free Google account (Gmail). Just open the file in Google Sheets and make a copy to your Drive.",
  },
  {
    q: "Is this a one-time payment or a subscription?",
    a: "One-time payment. Pay $30 once and own it forever, including all future updates we release.",
  },
  {
    q: "What if I need help setting it up?",
    a: "The sheet is designed to work out of the box with no setup. Each sheet includes instructions. If you have questions, reach out to us at aidaramezanitr@gmail.com.",
  },
  {
    q: "Can I use it for multiple shops?",
    a: "Yes. Your purchase lets you use the sheet for your own business. You can duplicate it as many times as you need for different shops you personally operate.",
  },
  {
    q: "What currency is the price in?",
    a: "The price is $30 USD. Paddle, our payment processor, will show the equivalent in your local currency at checkout.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export default function Pricing() {
  const { openCheckout } = usePaddleCheckout();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-grow pt-24">

        {/* Hero */}
        <section className="relative overflow-hidden pt-16 pb-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent blur-3xl rounded-full" />
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20"
            >
              <Zap className="w-4 h-4" />
              Simple, transparent pricing
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground mb-4"
            >
              One price.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">
                Everything included.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              No subscriptions. No hidden fees. Pay once, own the sheet forever.
            </motion.p>
          </div>
        </section>

        {/* Pricing Card + What's Included */}
        <section className="pb-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

              {/* Card */}
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="lg:col-span-2 bg-primary rounded-3xl p-8 text-white shadow-2xl shadow-primary/30 sticky top-24"
              >
                <div className="mb-6">
                  <p className="text-primary-foreground/70 font-medium mb-1">Shop Management Sheet</p>
                  <div className="flex items-end gap-2">
                    <span className="text-6xl font-bold">$30</span>
                    <span className="text-primary-foreground/70 mb-2">USD</span>
                  </div>
                  <p className="text-primary-foreground/70 text-sm mt-1">one-time payment</p>
                </div>

                <div className="border-t border-white/15 pt-6 mb-8 space-y-3">
                  {["Lifetime access", "All future updates", "Instant download", "Google Sheets compatible"].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <button
                  onClick={openCheckout}
                  className="w-full py-4 rounded-xl font-bold text-lg bg-white text-primary shadow-xl hover:scale-[1.02] hover:shadow-2xl transition-all duration-200"
                >
                  Buy Now — $30
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-primary-foreground/60">
                  <Shield className="w-3.5 h-3.5" />
                  Secure checkout via Paddle
                </div>
              </motion.div>

              {/* What's included */}
              <div className="lg:col-span-3 space-y-8">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="show"
                  className="bg-white rounded-3xl border border-border p-8 shadow-lg shadow-black/5"
                >
                  <h2 className="text-xl font-bold mb-6">What's included</h2>
                  <ul className="space-y-4">
                    {included.map((item) => (
                      <motion.li key={item} variants={fadeUp} className="flex items-start gap-3 text-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="bg-white rounded-3xl border border-border p-8 shadow-lg shadow-black/5"
                >
                  <h2 className="text-xl font-bold mb-6 text-muted-foreground">What you'll never pay for</h2>
                  <ul className="space-y-4">
                    {notIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-muted-foreground">
                        <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="bg-primary/5 border border-primary/15 rounded-3xl p-6 flex items-start gap-4"
                >
                  <RefreshCw className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">Free updates, forever</p>
                    <p className="text-muted-foreground text-sm">
                      Every improvement, new sheet, and feature we add will be yours automatically. Download the latest version anytime from your purchase link.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white border-t border-border/50 py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4 border border-primary/20">
                <HelpCircle className="w-4 h-4" />
                FAQ
              </div>
              <h2 className="text-3xl font-bold">Frequently asked questions</h2>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-4"
            >
              {faqs.map((faq, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className="bg-background rounded-2xl border border-border p-6"
                >
                  <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-background">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-4">Still on the fence?</h2>
              <p className="text-muted-foreground mb-8">
                At $30 it pays for itself the moment you use it to spot a pricing mistake or track down a missing order. No risk, no subscription.
              </p>
              <button
                onClick={openCheckout}
                className="px-10 py-4 rounded-full font-bold text-lg bg-primary text-primary-foreground shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 active:translate-y-0 transition-all duration-200"
              >
                Get Instant Access — $30
              </button>
              <p className="mt-4 text-sm text-muted-foreground flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                One-time payment · Instant download · Lifetime access
              </p>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
