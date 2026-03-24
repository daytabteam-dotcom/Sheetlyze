import { motion } from "framer-motion";
import { Link } from "wouter";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { blogPosts } from "@/data/blog-posts";
import { useSeo } from "@/hooks/use-seo";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

export default function Blog() {
  useSeo({
    title: "Blog | Sheetlyze — Google Sheets Tips for Shop Owners",
    description:
      "Practical guides and tips for managing your shop with Google Sheets. Learn inventory tracking, order management, and social catalog sync strategies.",
    canonical: "https://sheetlyze.replit.app/blog",
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Header */}
        <section className="relative overflow-hidden pt-16 pb-16 lg:pt-24 lg:pb-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-transparent blur-3xl rounded-full" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-5 border border-primary/20"
            >
              Sheetlyze Blog
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-5"
            >
              Guides for Shop Owners
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Practical tips on managing inventory, tracking expenses, and growing your shop — using Google Sheets.
            </motion.p>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {blogPosts.map((post) => (
                <motion.article key={post.slug} variants={fadeUp}>
                  <Link href={`/blog/${post.slug}`} className="group block h-full">
                    <div className="h-full bg-white rounded-3xl border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                      {/* Image */}
                      <div className="overflow-hidden aspect-[16/9]">
                        <img
                          src={post.image}
                          alt={post.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {post.date}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-border" />
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readTime}
                          </span>
                        </div>

                        <h2 className="text-lg font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors duration-200">
                          {post.title}
                        </h2>

                        <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                          {post.description}
                        </p>

                        <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-primary">
                          Read More
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-primary py-16 mx-4 sm:mx-8 lg:mx-16 rounded-3xl mb-24">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to put these tips into practice?
            </h2>
            <p className="text-primary-foreground/80 mb-8">
              Get the complete Shop Management Google Sheet template and start organizing your business today.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold bg-white text-primary shadow-xl hover:scale-[1.02] hover:shadow-2xl transition-all duration-200"
            >
              Get the Template — $30
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
