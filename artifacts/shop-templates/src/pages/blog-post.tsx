import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getBlogPost, getRelatedPosts } from "@/data/blog-posts";
import { useSeo } from "@/hooks/use-seo";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";
  const post = getBlogPost(slug);
  const related = getRelatedPosts(slug);

  useSeo({
    title: post
      ? `${post.title} | Sheetlyze Blog`
      : "Post Not Found | Sheetlyze Blog",
    description: post?.description ?? "Read the Sheetlyze blog for Google Sheets tips and shop management guides.",
    canonical: post ? `https://sheetlyze.replit.app/blog/${slug}` : undefined,
    ogImage: post?.image,
  });

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-grow pt-24 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
            <p className="text-muted-foreground mb-8">This blog post doesn't exist or may have been removed.</p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-primary text-primary-foreground"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Hero */}
        <section className="pt-12 pb-0">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              <div className="flex items-center gap-3 text-sm text-muted-foreground mb-5">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 leading-tight">
                {post.title}
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                {post.description}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border border-border/50"
          >
            <img
              src={post.image}
              alt={post.imageAlt}
              className="w-full h-auto object-cover max-h-[480px]"
              loading="lazy"
            />
          </motion.div>
        </section>

        {/* Article Content */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="prose-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </section>

        {/* CTA Inside Blog */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Featured Tool</p>
              <h3 className="text-xl font-bold text-foreground mb-1">Get the Shop Management Template</h3>
              <p className="text-sm text-muted-foreground">Inventory, orders, expenses, and social catalog sync — in one Google Sheet.</p>
            </div>
            <Link
              href="/"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
            >
              Get It for $30
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="bg-white border-t border-border/50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {related.map((relPost) => (
                  <Link key={relPost.slug} href={`/blog/${relPost.slug}`} className="group block">
                    <div className="bg-background rounded-3xl border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex gap-5 p-4">
                      <div className="w-28 h-24 rounded-2xl overflow-hidden shrink-0">
                        <img
                          src={relPost.image}
                          alt={relPost.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex flex-col justify-center min-w-0">
                        <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {relPost.readTime}
                        </p>
                        <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                          {relPost.title}
                        </h3>
                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                          Read More <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
