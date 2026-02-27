"use client";

import { motion } from "framer-motion";
import ParticleCanvas from "./ParticleCanvas";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0B0B0F 0%, #0f0a1e 50%, #0B0B0F 100%)" }}
    >
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(26,15,46,0.9) 0%, transparent 70%)",
        }}
      />

      {/* Particles */}
      <ParticleCanvas />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        {/* Ornament line */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        >
          <div className="h-px w-16 opacity-50" style={{ background: "linear-gradient(90deg, transparent, #C6A75E)" }} />
          <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C6A75E", opacity: 0.7 }} />
          <div className="h-px w-16 opacity-50" style={{ background: "linear-gradient(90deg, #C6A75E, transparent)" }} />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight mb-6 leading-none"
          style={{ color: "#EAEAEA" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          Dhe
          <span
            className="italic"
            style={{
              color: "#C6A75E",
              textShadow: "0 0 60px rgba(198,167,94,0.25)",
            }}
          >
            Arfin
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-sm sm:text-base tracking-[0.25em] uppercase mb-12"
          style={{ color: "#8A8A9A", fontFamily: "Inter, sans-serif", fontWeight: 300 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: "easeOut" }}
        >
          Sebuah kisah yang dimulai pada{" "}
          <span style={{ color: "#C6A75E", opacity: 0.85 }}>10 Oktober 2022</span>
        </motion.p>

        {/* Bottom ornament */}
        <motion.div
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="h-px w-16 opacity-30" style={{ background: "linear-gradient(90deg, transparent, #C6A75E)" }} />
          <div className="w-1 h-1 rounded-full" style={{ background: "#C6A75E", opacity: 0.4 }} />
          <div className="h-px w-16 opacity-30" style={{ background: "linear-gradient(90deg, #C6A75E, transparent)" }} />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span
          className="text-xs tracking-[0.2em] uppercase"
          style={{ color: "#8A8A9A", fontFamily: "Inter, sans-serif" }}
        >
        </span>
        <motion.div
          className="w-px h-10"
          style={{ background: "linear-gradient(180deg, #C6A75E, transparent)" }}
          animate={{ scaleY: [1, 0.4, 1], transformOrigin: "top" }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
