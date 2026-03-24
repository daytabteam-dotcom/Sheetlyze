import { Link } from "wouter";
import { usePaddleCheckout } from "@/hooks/use-paddle";

export function Navbar() {
  const { openCheckout } = usePaddleCheckout();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group outline-none">
          <img
            src="/logo.png"
            alt="Sheetlyze logo"
            className="w-8 h-8 object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <span className="font-display font-bold text-lg text-foreground tracking-tight">
            Sheetlyze
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/blog"
            className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Blog
          </Link>
          <Link
            href="/pricing"
            className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Pricing
          </Link>
          <button
            onClick={openCheckout}
            className="px-5 py-2.5 rounded-full font-semibold text-sm bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Buy Now
          </button>
        </div>
      </div>
    </nav>
  );
}
