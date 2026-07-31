"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        Education
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="section-heading mt-4"
      >
        Academic journey
      </motion.h2>

      <div className="relative mt-14 pl-8 sm:pl-10">
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line sm:left-[9px]" />
        {education.map((edu, i) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative pb-4"
          >
            <span className="absolute -left-8 top-1.5 flex h-4 w-4 items-center justify-center sm:-left-10">
              <span className="absolute h-4 w-4 rounded-full bg-signal/20" />
              <span className="relative h-2 w-2 rounded-full bg-signal" />
            </span>

            <div className="glass glass-hover rounded-2xl p-6 sm:p-7">
              <span className="font-mono text-[11px] uppercase tracking-wider text-signal">
                {edu.period}
              </span>
              <h3 className="mt-2 font-display text-lg font-medium text-ink">{edu.degree}</h3>
              <p className="mt-1 text-sm text-ink-muted">{edu.institution}</p>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink-muted">
                {edu.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
