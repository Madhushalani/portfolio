"use client";

import { motion } from "framer-motion";
import { languages } from "@/lib/data";

export default function Languages() {
  return (
    <section id="languages" className="section-shell !py-16">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        Languages
      </motion.span>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {languages.map((lang, i) => (
          <motion.div
            key={lang.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass glass-hover rounded-xl p-5"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-medium text-ink">{lang.name}</h4>
              <span className="font-mono text-[11px] text-ink-faint">{lang.level}</span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-panel2">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-signal to-signal-soft"
                initial={{ width: 0 }}
                whileInView={{ width: `${lang.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
