"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-deep"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <svg width="220" height="60" viewBox="0 0 220 60" fill="none">
            <motion.path
              d="M0 30 H70 L82 8 L96 52 L108 20 L118 40 L128 30 H220"
              stroke="#34E8C4"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity }}
            />
          </svg>
          <p className="font-mono text-xs tracking-[0.3em] text-ink-muted uppercase">
            Initializing profile
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
