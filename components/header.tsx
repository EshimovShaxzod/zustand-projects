import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-accent to-accent/60 flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-sm">
                WP
              </span>
            </div>
            <span className="font-semibold text-foreground">My Works</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            Works
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            About
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            Contact
          </a>
        </nav>

        <Button variant="outline" size="sm">
          Get in Touch
        </Button>
      </div>
    </header>
  );
}
