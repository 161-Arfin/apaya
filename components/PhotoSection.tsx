"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const photos = [
  { src: "/img/foto2.jpeg", alt: "Arfin & Dhea" },
  { src: "/img/foto3.jpeg", alt: "Arfin & Dhea" },
  { src: "/img/foto4.jpeg", alt: "Arfin & Dhea" },
  { src: "/img/foto5.jpeg", alt: "Arfin & Dhea" },
  { src: "/img/foto6.jpeg", alt: "Arfin & Dhea" },
  { src: "/img/foto7.jpeg", alt: "Arfin & Dhea" },
];

const INTERVAL_MS = 5000;

// Slide variants — scale + fade + translate for cinematic feel
const variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "60%" : "-60%",
    opacity: 0,
    scale: 1.08,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] as const },
      opacity: { duration: 0.5 },
      scale: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-60%" : "60%",
    opacity: 0,
    scale: 0.94,
    transition: {
      x: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] as const },
      opacity: { duration: 0.4 },
      scale: { duration: 0.75 },
    },
  }),
};

export default function PhotoSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((nextIndex: number, dir: number) => {
    setDirection(dir);
    setIndex(nextIndex);
  }, []);

  const next = useCallback(() => {
    goTo((index + 1) % photos.length, 1);
  }, [index, goTo]);

  const prev = useCallback(() => {
    goTo((index - 1 + photos.length) % photos.length, -1);
  }, [index, goTo]);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, INTERVAL_MS);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused, next]);

  return (
    <section
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0B0B0F 0%, #0d0b14 50%, #0B0B0F 100%)" }}
    >
      {/* Ambient side glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 60% at 10% 50%, rgba(198,167,94,0.04) 0%, transparent 60%), " +
            "radial-gradient(ellipse 40% 60% at 90% 50%, rgba(198,167,94,0.04) 0%, transparent 60%), " +
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(198,167,94,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Section label with flanking lines */}
        <motion.div
          className="flex items-center justify-center gap-5 mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="h-px flex-1 max-w-[80px]" style={{ background: "linear-gradient(90deg, transparent, rgba(198,167,94,0.4))" }} />
          <p
            className="text-xs tracking-[0.35em] uppercase pt-8"
            style={{ color: "#C6A75E", opacity: 0.75 }}
          >
            Momen Kita
          </p>
          <div className="h-px flex-1 max-w-[80px]" style={{ background: "linear-gradient(90deg, rgba(198,167,94,0.4), transparent)" }} />
        </motion.div>

        {/* OUTER glow ring — pulsing */}
        <motion.div
          className="absolute inset-0 rounded-sm pointer-events-none z-0"
          style={{
            boxShadow: "0 0 0 1px rgba(198,167,94,0.12), 0 0 60px rgba(198,167,94,0.06)",
          }}
          animate={{
            boxShadow: [
              "0 0 0 1px rgba(198,167,94,0.10), 0 0 60px rgba(198,167,94,0.05)",
              "0 0 0 1px rgba(198,167,94,0.22), 0 0 90px rgba(198,167,94,0.12)",
              "0 0 0 1px rgba(198,167,94,0.10), 0 0 60px rgba(198,167,94,0.05)",
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Photo frame */}
        <motion.div
          className="relative w-full aspect-[4/3] overflow-hidden rounded-sm z-10"
          style={{
            border: "1px solid rgba(198, 167, 94, 0.2)",
            boxShadow:
              "0 0 0 4px rgba(11,11,15,0.9), " +
              "0 0 0 5px rgba(198,167,94,0.08), " +
              "0 40px 120px rgba(0,0,0,0.85), " +
              "0 0 80px rgba(198,167,94,0.07)",
          }}
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] as const }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Sliding photos with Ken Burns zoom */}
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={index}
              className="absolute inset-0"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Ken Burns slow zoom on the image */}
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1 }}
                animate={{ scale: 1.06 }}
                transition={{ duration: INTERVAL_MS / 1000 + 1, ease: "linear" }}
              >
                <Image
                  src={photos[index].src}
                  alt={photos[index].alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 896px"
                  priority={index === 0}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Multi-layer cinematic vignette */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,11,15,0.35) 0%, transparent 20%, transparent 70%, rgba(11,11,15,0.75) 100%), " +
                "linear-gradient(90deg, rgba(11,11,15,0.25) 0%, transparent 15%, transparent 85%, rgba(11,11,15,0.25) 100%)",
            }}
          />

          {/* Film grain overlay */}
          <div
            className="absolute inset-0 z-10 pointer-events-none opacity-[0.035]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundSize: "180px 180px",
              mixBlendMode: "overlay",
            }}
          />

          {/* Top golden sheen line */}
          <div
            className="absolute top-0 left-0 right-0 h-px z-20 pointer-events-none"
            style={{ background: "linear-gradient(90deg, transparent 0%, rgba(198,167,94,0.5) 30%, rgba(198,167,94,0.5) 70%, transparent 100%)" }}
          />

          {/* Prev button */}
          <button
            onClick={prev}
            className="group absolute left-4 top-1/2 -translate-y-1/2 z-20 opacity-0 hover:opacity-100 focus:opacity-100 transition-all duration-400"
            aria-label="Foto sebelumnya"
          >
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                background: "rgba(11,11,15,0.6)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(198,167,94,0.3)",
                boxShadow: "0 0 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(198,167,94,0.1)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9 2L4 7L9 12" stroke="#C6A75E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>

          {/* Next button */}
          <button
            onClick={next}
            className="group absolute right-4 top-1/2 -translate-y-1/2 z-20 opacity-0 hover:opacity-100 focus:opacity-100 transition-all duration-400"
            aria-label="Foto berikutnya"
          >
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                background: "rgba(11,11,15,0.6)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(198,167,94,0.3)",
                boxShadow: "0 0 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(198,167,94,0.1)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M5 2L10 7L5 12" stroke="#C6A75E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>

          {/* Bottom bar: counter + dots */}
          <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-5 pb-4 pt-8"
            style={{
              background: "linear-gradient(0deg, rgba(11,11,15,0.7) 0%, transparent 100%)",
            }}
          >
            {/* Index counter */}
            <span
              className="text-xs tabular-nums"
              style={{ color: "rgba(198,167,94,0.55)", fontFamily: "Inter, sans-serif", letterSpacing: "0.1em" }}
            >
              {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {photos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                  aria-label={`Foto ${i + 1}`}
                  className="transition-all duration-500"
                  style={{
                    width: i === index ? "22px" : "5px",
                    height: "5px",
                    borderRadius: "3px",
                    background: i === index ? "#C6A75E" : "rgba(198,167,94,0.25)",
                    boxShadow: i === index ? "0 0 8px rgba(198,167,94,0.6)" : "none",
                  }}
                />
              ))}
            </div>

            {/* Pause indicator */}
            <div className="w-10 flex justify-end">
              {paused && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[10px] uppercase tracking-widest"
                  style={{ color: "rgba(198,167,94,0.4)" }}
                >
                  II
                </motion.span>
              )}
            </div>
          </div>
        </motion.div>

        {/* Progress bar */}
        <div className="mt-3 w-full h-px overflow-hidden" style={{ background: "rgba(198,167,94,0.08)" }}>
          {!paused && (
            <motion.div
              key={index}
              className="h-full"
              style={{ background: "linear-gradient(90deg, rgba(198,167,94,0.3), rgba(198,167,94,0.7))" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: INTERVAL_MS / 1000, ease: "linear" }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
