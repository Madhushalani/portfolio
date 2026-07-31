"use client";

import { motion } from "framer-motion";
import { reference } from "@/lib/data";

export default function Reference() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass glass-hover rounded-2xl p-6"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-faint">
        Professional Reference
      </p>
      <h4 className="mt-3 font-display text-base font-medium text-ink">{reference.name}</h4>
      <p className="mt-1 text-sm text-ink-muted">{reference.role}</p>
      <p className="mt-1 text-sm text-ink-muted">{reference.institution}</p>
    </motion.div>
  );
}
