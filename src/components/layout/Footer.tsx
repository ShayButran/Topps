import Link from "next/link";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="font-heading font-extrabold text-lg gradient-text">TOPPS</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium trading cards marketplace. Pokémon, Sports, Magic: The Gathering and more.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm text-foreground/60 uppercase tracking-wider mb-3">
              Categories
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Pokémon", href: "/?category=pokemon" },
                { label: "Sports Cards", href: "/?category=sports" },
                { label: "Magic: The Gathering", href: "/?category=magic-the-gathering" },
                { label: "Anime Cards", href: "/?category=anime" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm text-foreground/60 uppercase tracking-wider mb-3">
              Info
            </h3>
            <ul className="space-y-2">
              {["About Us", "Grading Guide", "FAQ", "Contact"].map((label) => (
                <li key={label}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/70">
            © {new Date().getFullYear()} TOPPS Cards. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/50">
            All card images are property of their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
