"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { aboutSkills, education, profile } from "@/lib/data";

export default function About() {
  const edu = education[0];

  return (
    <section id="about" className="section-shell">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        About
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="section-heading mt-4"
      >
        Bridging healthcare and technology
      </motion.h2>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass glass-hover rounded-2xl p-7"
        >
          <div className="flex items-start gap-4">
            <div className="rounded-xl border border-line bg-panel2 p-3 text-pulse">
              <GraduationCap size={22} />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
                {edu.status}
              </p>
              <h3 className="mt-1 font-display text-lg font-medium text-ink">{edu.degree}</h3>
              <p className="mt-1 text-sm text-ink-muted">{edu.institution}</p>
              <p className="mt-1 font-mono text-xs text-ink-faint">{edu.period}</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">{edu.detail}</p>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">{profile.tagline}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {aboutSkills.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass glass-hover flex items-center gap-3 rounded-xl px-5 py-5"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-pulse shadow-glow" />
              <span className="font-body text-sm font-medium text-ink">{skill}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
