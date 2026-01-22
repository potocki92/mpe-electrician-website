"use client";

import React, { useEffect, useRef } from "react";
import {
  Zap,
  ChevronDown,
  CheckCircle2,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const nodeCount = 50;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw nodes
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(251, 191, 36, 0.3)";
        ctx.fill();
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(251, 191, 36, ${0.1 * (1 - dist / 150)})`;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("resize", resize);
  }, []);

  const scrollToForm = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  const stats = [
    {
      icon: <CheckCircle2 className="w-8 h-8 text-yellow-500" />,
      value: "100%",
      label: "Precyzja VDE",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-yellow-500" />,
      value: "2+ lata",
      label: "Doświadczenia",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-yellow-500" />,
      value: "Gwarancja",
      label: "Bezpieczeństwa",
    },
  ];
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated circuit board canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Gradient overlays */}
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet="/images/background_desktop.png"
        />
        <Image
          src="/images/background_mobile.png"
          alt="Gradient overlay"
          fill
          className="object-cover opacity-20"
          priority
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />

      {/* Glowing orb effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8 backdrop-blur-sm">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-sm text-primary font-medium">
            Standard niemiecki VDE
          </span>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full animate-pulse" />
            <div className="relative bg-card/50 backdrop-blur-xl border border-border/50 p-5 rounded-2xl shadow-2xl">
              <Zap className="w-14 h-14 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground mb-6 text-balance">
          MPE Instalacje <span className="text-primary">Elektryczne</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 leading-relaxed text-pretty">
          Niemiecka Jakość w Twoim Domu
        </p>
        <p className="text-sm sm:text-base text-muted-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          2 lata doświadczenia na projektach w Niemczech. Gwarantuję precyzję,
          porządek i bezpieczeństwo wg norm VDE.
        </p>

        {/* CTA Button */}
        <Button
          size="lg"
          onClick={scrollToForm}
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-7 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/25 cursor-pointer"
        >
          Zarezerwuj termin
        </Button>

        <div className="bg-black/20 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl mt-12">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-50 shadow-[0_0_15px_rgba(234,179,8,0.8)]" />

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 py-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center gap-4 px-8 py-4 md:py-2"
              >
                <div className="flex-shrink-0">{stat.icon}</div>
                <div className="text-left">
                  <div className="text-2xl font-bold text-yellow-500 leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/60 font-medium whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Trust indicators */}
      </div>
      {/* Scroll indicator */}
      <button
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
      >
        <span className="text-xs">Przewiń w dół</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
}
