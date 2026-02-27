"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ANNIVERSARY_DATE = new Date("2022-10-10T00:00:00");

interface TimeUnit {
  value: number;
  label: string;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getElapsed() {
  const now = new Date();
  const diff = now.getTime() - ANNIVERSARY_DATE.getTime();

  const totalSeconds = Math.floor(diff / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;
  const days = Math.floor(totalHours / 24);

  return { days, hours, minutes, seconds };
}

function CounterCard({ value, label, delay }: { value: string | number; label: string; delay: number }) {
  return (
    <motion.div
      className="counter-glow glass rounded-xl px-6 py-8 flex flex-col items-center gap-2 min-w-[100px]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      <span
        className="font-serif text-4xl sm:text-5xl font-light leading-none"
        style={{ color: "#C6A75E", textShadow: "0 0 30px rgba(198,167,94,0.3)" }}
      >
        {value}
      </span>
      <span
        className="text-xs tracking-[0.2em] uppercase"
        style={{ color: "#8A8A9A" }}
      >
        {label}
      </span>
    </motion.div>
  );
}

export default function LoveCounter() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState(getElapsed());

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setTime(getElapsed());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  const units: TimeUnit[] = [
    { value: time.days, label: "Hari" },
    { value: time.hours, label: "Jam" },
    { value: time.minutes, label: "Menit" },
    { value: time.seconds, label: "Detik" },
  ];

  return (
    <section
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0B0B0F 0%, #100a1f 50%, #0B0B0F 100%)" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(198,167,94,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Section label */}
        <motion.p
          className="text-xs tracking-[0.3em] uppercase mb-4"
          style={{ color: "#C6A75E", opacity: 0.7 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
        </motion.p>

        <motion.h2
          className="font-serif text-3xl sm:text-4xl md:text-5xl font-light mb-4"
          style={{ color: "#EAEAEA" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          Kita udah bersama selama
        </motion.h2>

        <motion.div
          className="gold-divider mb-12 max-w-xs mx-auto"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {/* Counter grid */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {units.map((unit, i) => (
            <CounterCard
              key={unit.label}
              value={unit.label === "Hari" ? unit.value : pad(unit.value)}
              label={unit.label}
              delay={0.2 + i * 0.1}
            />
          ))}
        </div>

        <motion.p
          className="mt-10 text-sm font-light italic"
          style={{ color: "#8A8A9A" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          dan setiap detik masih berarti
        </motion.p>
      </div>
    </section>
  );
}
