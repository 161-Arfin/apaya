"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      className="relative py-16 px-6 overflow-hidden text-center"
      style={{ background: "linear-gradient(180deg, #0B0B0F 0%, #060609 100%)" }}
    >
      {/* Top border */}
      <div className="gold-divider mb-12 max-w-xs mx-auto" />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Ornament */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-1 h-1 rotate-45" style={{ background: "#C6A75E", opacity: 0.3 }} />
          <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C6A75E", opacity: 0.5 }} />
          <div className="w-1 h-1 rotate-45" style={{ background: "#C6A75E", opacity: 0.3 }} />
        </div>

        <p
          className="font-serif text-xl sm:text-2xl font-light italic"
          style={{ color: "#EAEAEA", opacity: 0.6 }}
        >
          Selamanya dimulai dari kita.
        </p>

        <p
          className="mt-4 text-xs tracking-[0.2em] uppercase"
          style={{ color: "#8A8A9A", opacity: 0.4 }}
        >
          10 Oktober 2022
        </p>
      </motion.div>
    </footer>
  );
}
