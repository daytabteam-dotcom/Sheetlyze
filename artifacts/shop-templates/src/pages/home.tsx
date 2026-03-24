import { motion } from "framer-motion";
import { CheckCircle2, BarChart3, ShoppingBag, DollarSign, RefreshCw, Star, Users, Package, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { usePaddleCheckout } from "@/hooks/use-paddle";

const features = [
  {
    title: "Products & Inventory Tracking",
    description: "Manage your entire inventory with custom attributes, variations, and automated low-stock alerts.",
    icon: ShoppingBag,
  },
  {
    title: "Orders Management",
    description: "Track customer orders from placement to fulfillment with status updates and shipping details.",
    icon: CheckCircle2,
  },
  {
    title: "Expenses Tracking",
    description: "Keep a close eye on your overhead, marketing spend, and operational costs in one place.",
    icon: DollarSign,
  },
  {
    title: "Live Business Dashboard",
    description: "Beautiful visual metrics showing your profit margins, top selling items, and monthly growth.",
    icon: BarChart3,
  },
  {
    title: "FB & WhatsApp Catalog Sync",
    description: "Comes with an additional synced sheet to seamlessly manage your Facebook and WhatsApp catalogs.",
    icon: RefreshCw,
  },
];

const audiences = [
  {
    icon: ShoppingBag,
    title: "Online Shop Owners",
    description: "Perfect for e-commerce sellers managing products, orders, and returns across multiple channels.",
  },
  {
    icon: Package,
    title: "Physical Store Managers",
    description: "Track in-store inventory, daily sales, and expenses without expensive software subscriptions.",
  },
  {
    icon: Users,
    title: "Dropshippers",
    description: "Sync supplier products to your Facebook and WhatsApp catalogs with a ready-made export format.",
  },
  {
    icon: TrendingUp,
    title: "Small Business Owners",
    description: "Get a complete picture of your business health — revenue, costs, profit — in one Google Sheet.",
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

export default function Home() {
  const { openCheckout } = usePaddleCheckout();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-32">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-30 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent blur-3xl rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20"
              >
                <Star className="w-4 h-4 fill-primary" />
                <span>The #1 rated shop management spreadsheet</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6"
              >
                The Google Sheet That{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">Runs Your Shop</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto"
              >
                The complete shop management Google Sheet template for small businesses. Track inventory, orders, and expenses — and sync directly with your Facebook and WhatsApp catalogs.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <button
                  onClick={openCheckout}
                  className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-lg bg-primary text-primary-foreground shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2"
                  aria-label="Buy the Shop Management Google Sheet template for $30 — instant download"
                >
                  Get Instant Access — $30
                </button>
                <a 
                  href="#preview"
                  className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-lg bg-white text-foreground border-2 border-border hover:border-primary/30 hover:bg-primary/5 transition-colors duration-200"
                >
                  Watch Demo
                </a>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-6 text-sm text-muted-foreground flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-primary" />
                One-time payment. Lifetime access. Instant download.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Demo Video Section */}
        <section id="preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border border-white/20 bg-white p-2 sm:p-4"
          >
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-muted relative group">
              <video 
                src="/demo.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover"
                aria-label="Demo video of the Sheetlyze shop management Google Sheet template showing dashboard, inventory, and order tracking"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </section>

        {/* Gallery / Screenshots Section */}
        <section className="bg-white py-24 border-y border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Everything you need to run your shop</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Carefully designed sheets that talk to each other. No coding required — just open and start managing.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-8">
                <div className="rounded-3xl overflow-hidden border border-border shadow-lg shadow-black/5 group">
                  <div className="overflow-hidden">
                    <img 
                      src="/Grid_3_(1)_1774312969836.jpg" 
                      alt="Sheetlyze business dashboard showing real-time sales, profit margins, and top products in Google Sheets" 
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      width="800"
                      height="500"
                    />
                  </div>
                  <div className="p-6 bg-white">
                    <h3 className="text-xl font-bold mb-2">Business Dashboard Overview</h3>
                    <p className="text-muted-foreground">Get a bird's eye view of your business health, top products, and recent orders — all updated in real-time.</p>
                  </div>
                </div>
                
                <div className="rounded-3xl overflow-hidden border border-border shadow-lg shadow-black/5 group">
                  <div className="overflow-hidden">
                    <img 
                      src="/Grid_4_1774312969846.jpg" 
                      alt="Google Sheets inventory tracker showing product SKUs, stock levels, pricing, and profit margins for shop management" 
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      width="800"
                      height="500"
                    />
                  </div>
                  <div className="p-6 bg-white">
                    <h3 className="text-xl font-bold mb-2">Inventory & Product Management</h3>
                    <p className="text-muted-foreground">Track SKUs, variations, cost prices, and retail prices with automated margin calculations and low-stock alerts.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8 lg:mt-16">
                <div className="rounded-3xl overflow-hidden border border-border shadow-lg shadow-black/5 group">
                  <div className="overflow-hidden">
                    <img 
                      src="/Grid_6_1774312969848.jpg" 
                      alt="Facebook and WhatsApp catalog sync sheet in Google Sheets for product listing and social commerce management" 
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      width="800"
                      height="500"
                    />
                  </div>
                  <div className="p-6 bg-white">
                    <h3 className="text-xl font-bold mb-2">Facebook & WhatsApp Catalog Sync</h3>
                    <p className="text-muted-foreground">A dedicated format ready to export and sync directly with your Facebook Shop and WhatsApp Business catalogs.</p>
                  </div>
                </div>

                <div className="rounded-3xl overflow-hidden border border-border shadow-lg shadow-black/5 group">
                  <div className="overflow-hidden">
                    <img 
                      src="/Grid_7_1774312969849.jpg" 
                      alt="Expense tracking sheet in Google Sheets showing operational costs, marketing spend, and net profit calculations" 
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      width="800"
                      height="500"
                    />
                  </div>
                  <div className="p-6 bg-white">
                    <h3 className="text-xl font-bold mb-2">Expense & Financial Tracking</h3>
                    <p className="text-muted-foreground">Monitor operational expenses against your sales to always know your true net profit and business health.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="mb-16 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Packed with powerful features</h2>
              <p className="text-muted-foreground text-lg">Designed for shop owners who need a system that works straight out of the box — no setup, no code.</p>
            </div>
            
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {features.map((feature, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeUp}
                  className="bg-white p-8 rounded-3xl border border-border shadow-lg shadow-black/5 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Who Is This For Section */}
        <section className="py-24 bg-white border-t border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for real business owners</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Whether you sell online, in-store, or through social media — this Google Sheet template adapts to your workflow.
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {audiences.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className="p-6 rounded-3xl border border-border bg-background hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-16 bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <p className="text-4xl font-bold text-primary mb-2">5+</p>
                  <p className="text-muted-foreground font-medium">Integrated sheets</p>
                  <p className="text-sm text-muted-foreground mt-1">Dashboard, Products, Orders, Expenses, Catalog</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary mb-2">$0/mo</p>
                  <p className="text-muted-foreground font-medium">No subscription fees</p>
                  <p className="text-sm text-muted-foreground mt-1">One-time payment, yours forever</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary mb-2">100%</p>
                  <p className="text-muted-foreground font-medium">Google Sheets native</p>
                  <p className="text-sm text-muted-foreground mt-1">No plugins, no installs, works everywhere</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to take control of your shop?</h2>
            <p className="text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Get instant access to the Shop Management Google Sheet and start organizing your business today. No monthly fees, ever.
            </p>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl max-w-md mx-auto">
              <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-6">
                <span className="text-xl font-medium text-white">Lifetime Access</span>
                <span className="text-3xl font-bold text-white">$30</span>
              </div>
              <ul className="text-left space-y-4 mb-8">
                <li className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  Full Shop Management Google Sheet
                </li>
                <li className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  Facebook & WhatsApp Catalog Sync Sheet
                </li>
                <li className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  Instant download after purchase
                </li>
                <li className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  Future updates included
                </li>
              </ul>
              <button
                onClick={openCheckout}
                className="w-full py-4 rounded-xl font-bold text-lg bg-white text-primary shadow-xl hover:scale-[1.02] hover:shadow-2xl transition-all duration-200"
                aria-label="Buy the Shop Management Google Sheet template — instant download for $30"
              >
                Buy Now — Instant Download
              </button>
              <p className="text-white/60 text-xs mt-4">Secure checkout · One-time payment · Instant access</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
