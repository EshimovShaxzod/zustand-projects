"use client";

import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 pb-12">
          {/* Left section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground">
              Qo&lsquo;shimcha savollar bor?
            </h3>
            <p className="text-muted-foreground max-w-sm">
              Men har doim aloqa qilishga tayyorman. Mening ijtimoiy tarmoq
              sahifalarimda menga yozing.
            </p>
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                size="icon"
                className="hover:text-accent hover:border-accent bg-transparent"
              >
                <Github className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover:text-accent hover:border-accent bg-transparent"
              >
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover:text-accent hover:border-accent bg-transparent"
              >
                <Twitter className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover:text-accent hover:border-accent bg-transparent"
              >
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right section */}
          <div className="flex flex-col justify-end space-y-4">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground w-full md:w-fit">
              Aloqa qilish
            </Button>
            <p className="text-sm text-muted-foreground">
              © {currentYear} My Works. Barcha huquqlar himoyalangan.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>Zamonaviy texnologiya bilan qurilgan</p>
          <div className="flex gap-4">
            <span>TypeScript</span>
            <span>•</span>
            <span>Next.js 16</span>
            <span>•</span>
            <span>Tailwind CSS</span>
            <span>•</span>
            <span>shadcn/ui</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
