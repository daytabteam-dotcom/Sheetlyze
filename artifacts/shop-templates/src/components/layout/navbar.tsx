import { Link } from "wouter";
import { ShoppingBag } from "lucide-react";
import { usePaddleCheckout } from "@/hooks/use-paddle";

export function Navbar() {
  const { openCheckout } = usePaddleCheckout();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group outline-none">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-lg text-foreground tracking-tight">
            SheetStore
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-sm font-medium text-muted-foreground mr-2">
            $30 Lifetime Access
          </div>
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
