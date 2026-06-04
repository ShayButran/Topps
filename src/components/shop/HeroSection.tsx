"use client";

import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToGrid = () => {
    document.getElementById("products-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Soft background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(124,58,237,0.10) 0%, transparent 60%)",
        }}
      />

      {/* Floating card decorations */}
      <div
        aria-hidden="true"
        className="absolute left-[5%] top-[15%] w-24 h-32 md:w-32 md:h-44 rounded-2xl overflow-hidden opacity-70 rotate-[-15deg] animate-float"
        style={{ boxShadow: "0 8px 32px rgba(124,58,237,0.22)" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-violet-100 to-violet-200 flex items-center justify-center text-4xl border border-violet-200">
          ⚡
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute right-[6%] top-[20%] w-20 h-28 md:w-28 md:h-40 rounded-2xl overflow-hidden opacity-60 rotate-[12deg] animate-float-delayed"
        style={{ boxShadow: "0 8px 32px rgba(8,145,178,0.20)" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-cyan-50 to-cyan-100 flex items-center justify-center text-3xl border border-cyan-200">
          🏆
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute left-[15%] bottom-[15%] w-16 h-22 md:w-22 md:h-32 rounded-2xl overflow-hidden opacity-50 rotate-[8deg] animate-float-slow"
        style={{ boxShadow: "0 6px 24px rgba(217,119,6,0.20)" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center text-2xl border border-amber-200">
          🔮
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute right-[18%] bottom-[20%] w-18 h-24 md:w-24 md:h-34 rounded-2xl overflow-hidden opacity-45 rotate-[-8deg] animate-float"
        style={{ boxShadow: "0 6px 24px rgba(236,72,153,0.18)", animationDelay: "3s" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-pink-50 to-pink-100 flex items-center justify-center text-2xl border border-pink-200">
          ✨
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 animate-fade-up max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/8 border border-primary/20 rounded-full text-xs font-semibold text-primary mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Premium Trading Card Marketplace
        </div>

        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6 text-foreground">
          Collect the{" "}
          <span className="gradient-text">Extraordinary</span>
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8">
          Pokémon, Sports, Magic: The Gathering, and Anime cards — all graded, authenticated, and ready to complete your collection.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            onClick={scrollToGrid}
            className="btn-neon font-heading font-semibold px-8 h-12 text-base rounded-xl"
          >
            Shop Now
          </Button>
          <Button
            variant="outline"
            onClick={scrollToGrid}
            className="border-border text-muted-foreground hover:bg-muted hover:text-foreground h-12 px-8 rounded-xl"
          >
            View Featured
          </Button>
        </div>

        <button
          onClick={scrollToGrid}
          aria-label="Scroll to products"
          className="mt-12 flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-primary transition-colors mx-auto"
        >
          <span className="text-xs uppercase tracking-widest">Explore</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
