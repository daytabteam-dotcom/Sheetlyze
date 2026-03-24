import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Sheetlyze logo"
              className="w-8 h-8 object-contain"
            />
            <span className="font-display font-bold text-lg text-foreground tracking-tight">
              Sheetlyze
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Sheetlyze. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm font-medium text-muted-foreground">
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <a href="mailto:aidaramezanitr@gmail.com" className="hover:text-primary transition-colors">Support</a>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
