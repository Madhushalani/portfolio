"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        Experience
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="section-heading mt-4"
      >
        Where the work happened
      </motion.h2>

      <div className="relative mt-14 pl-8 sm:pl-10">
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line sm:left-[9px]" />

        <div className="flex flex-col gap-12">
          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="relative"
            >
              <span className="absolute -left-8 top-1.5 flex h-4 w-4 items-center justify-center sm:-left-10">
                <span className="absolute h-4 w-4 rounded-full bg-pulse/20" />
                <span className="relative h-2 w-2 rounded-full bg-pulse shadow-glow" />
              </span>

              <div className="glass glass-hover rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-medium text-ink">{item.role}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-pulse">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink-muted">{item.org}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
