"use client";

import { motion } from "framer-motion";

const letterParagraphs = [
  "Halo Sayangkuu,",
  "Hubungan kita audah lumayan la ya, kalo dilihat di atas, udah 1000 hari lebih, tapi kayak ga kerasa yaa, ternyata kita udah selama itu lohh",
  "Kita udah melewati banyak hal, ada seneng, sedih, berantem, baikan, dan masih banyak lagi, aku seneng banget bisa bareng-bareng sama kamu.",
  "Makasih yaa udah mau sama aku xixixixi, jaga diri baik-baik disana ya, karena aku udah ga disamping kamu lagi bebeb.",
  "I Love You Sayangkuuuu."
];

export default function LoveLetter() {
  return (
    <section
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "#0B0B0F" }}
    >
      {/* Ambient side glow */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1/3 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 0% 50%, rgba(26,15,46,0.6) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Label */}
        <motion.p
          className="text-xs tracking-[0.3em] uppercase mb-4 text-center"
          style={{ color: "#C6A75E", opacity: 0.7 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Surat
        </motion.p>

        {/* Title */}
        <motion.h2
          className="font-serif text-4xl sm:text-5xl font-light italic text-center mb-2"
          style={{ color: "#EAEAEA" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
        >
          Mari baca bersama
        </motion.h2>

        <motion.div
          className="gold-divider mb-14 max-w-xs mx-auto"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {/* Letter body */}
        <div className="space-y-7">
          {letterParagraphs.map((para, i) => (
            <motion.p
              key={i}
              className="leading-relaxed"
              style={{
                color: i === letterParagraphs.length - 1 ? "#C6A75E" : "#EAEAEA",
                opacity: i === letterParagraphs.length - 1 ? 0.85 : 0.85,
                fontFamily: i === letterParagraphs.length - 1 ? "'Cormorant Garamond', serif" : "inherit",
                fontSize: i === letterParagraphs.length - 1 ? "1.1rem" : "inherit",
                fontStyle: i === letterParagraphs.length - 1 ? "italic" : "normal",
                fontWeight: 300,
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: i === letterParagraphs.length - 1 ? 0.85 : 0.85, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: 0.05 * i, ease: "easeOut" }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        {/* Signature */}
        <motion.div
          className="mt-12 text-right"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="font-serif text-xl italic" style={{ color: "#C6A75E", opacity: 0.8 }}>
            — Arfin
          </p>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          className="flex items-center justify-center gap-4 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="h-px w-12 opacity-20" style={{ background: "linear-gradient(90deg, transparent, #C6A75E)" }} />
          <div className="w-1 h-1 rotate-45" style={{ background: "#C6A75E", opacity: 0.3 }} />
          <div className="h-px w-12 opacity-20" style={{ background: "linear-gradient(90deg, #C6A75E, transparent)" }} />
        </motion.div>
      </div>
    </section>
  );
}
