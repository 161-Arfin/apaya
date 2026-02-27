"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoveGame() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isDodging, setIsDodging] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const dodge = () => {
    if (!containerRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const btnWidth = 100; // Approximate width
    const btnHeight = 45; // Approximate height

    // Move to a random position within the container bounds
    const newX = Math.random() * (container.width - btnWidth) - (container.width / 2 - btnWidth / 2);
    const newY = Math.random() * (container.height - btnHeight) - (container.height / 2 - btnHeight / 2);

    setNoButtonPos({ x: newX, y: newY });
    setIsDodging(true);
  };

  return (
    <section className="relative pt-2 pb-24 px-6 overflow-hidden">
      <div className="relative z-10 max-w-xl mx-auto text-center" ref={containerRef}>
        <motion.h3
          className="font-serif text-3xl sm:text-4xl font-light mb-12"
          style={{ color: "#EAEAEA" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Kamu juga sayang aku tidakk?
        </motion.h3>

        <div className="relative flex items-center justify-center gap-8 min-h-[150px]">
          {/* Yes Button */}
          <motion.button
            onClick={() => setShowSuccess(true)}
            className="px-8 py-3 rounded-full text-sm font-medium tracking-widest uppercase transition-all"
            style={{
              background: "#C6A75E",
              color: "#0B0B0F",
              boxShadow: "0 0 20px rgba(198,167,94,0.3)",
            }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(198,167,94,0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            Iya dong
          </motion.button>

          {/* No Button */}
          <motion.button
            onMouseEnter={dodge}
            onClick={dodge}
            animate={isDodging ? { x: noButtonPos.x, y: noButtonPos.y } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="px-8 py-3 rounded-full text-sm font-medium tracking-widest uppercase"
            style={{
              border: "1px solid rgba(198,167,94,0.3)",
              color: "#8A8A9A",
              background: "rgba(198,167,94,0.05)",
              backdropFilter: "blur(8px)",
            }}
          >
            Tidak
          </motion.button>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center px-6"
            style={{ background: "rgba(11,11,15,0.95)", backdropFilter: "blur(12px)" }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-[#0D0D12] border border-[#C6A75E]/20 p-10 rounded-2xl max-w-sm w-full text-center relative overflow-hidden"
              style={{ boxShadow: "0 0 100px rgba(198,167,94,0.15)" }}
            >
              {/* Decorative background circle */}
              <div className="absolute -top-20 -left-20 w-40 h-40 rounded-full bg-[#C6A75E]/5 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-[#C6A75E]/5 blur-3xl" />

              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="text-[#C6A75E] text-5xl mb-6">💖</div>
                <h4 className="font-serif text-2xl mb-4" style={{ color: "#EAEAEA" }}>
                  Lucunyaaa
                </h4>
                <p className="text-sm leading-relaxed mb-8" style={{ color: "#8A8A9A" }}>
                  Aku juga sayang kamuu, bebebbb! Nanti aku kasi THR cokelat.
                </p>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="text-xs tracking-widest uppercase underline underline-offset-8 transition-all hover:text-[#C6A75E]"
                  style={{ color: "#8A8A9A" }}
                >
                  Tutup
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
