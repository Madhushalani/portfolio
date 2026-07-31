"use client";

import { motion } from "framer-motion";
import { softSkills, technicalSkills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        Skills
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="section-heading mt-4"
      >
        Toolkit &amp; capabilities
      </motion.h2>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {technicalSkills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="glass glass-hover rounded-xl px-5 py-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-body text-sm font-medium text-ink">{skill.name}</span>
              <span className="font-mono text-[11px] text-ink-faint">{skill.level}%</span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-panel2">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-pulse-dim to-pulse"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: "easeOut", delay: i * 0.04 }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-ink-faint">
          Soft Skills
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {softSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass glass-hover rounded-xl p-5"
            >
              <h4 className="font-display text-sm font-medium text-pulse">{skill.name}</h4>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">{skill.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
