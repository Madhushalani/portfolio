"use client";

import { motion } from "framer-motion";
import { HeartHandshake } from "lucide-react";
import { extracurricular } from "@/lib/data";

export default function Extracurricular() {
  return (
    <section id="extracurricular" className="section-shell">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        Beyond the Classroom
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="section-heading mt-4"
      >
        {extracurricular.title}
      </motion.h2>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass glass-hover rounded-2xl p-7"
        >
          <div className="rounded-xl border border-line bg-panel2 p-3 text-signal w-fit">
            <HeartHandshake size={22} />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">
            A CSR initiative at the Minuwangoda Heralders Home, supporting the elderly community
            through hands-on care and shared time.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {extracurricular.values.map((value) => (
              <span key={value} className="chip !text-signal-soft !border-signal/30">
                {value}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {extracurricular.activities.map((activity, i) => (
            <motion.div
              key={activity}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass glass-hover flex items-center gap-3 rounded-xl px-5 py-5"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
              <span className="font-body text-sm font-medium text-ink">{activity}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
