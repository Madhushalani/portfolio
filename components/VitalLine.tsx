"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function VitalLine() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4
  });
  const scaleY = smooth;
  const dotTop = useTransform(smooth, [0, 1], ["0%", "100%"]);
  const scaleX = smooth;

  return (
    <>
      {/* Desktop: vertical vital rail on the left edge */}
      <div
        aria-hidden
        className="fixed left-4 top-0 bottom-0 z-[70] hidden w-px md:block lg:left-8"
      >
        <div className="relative h-full w-full bg-line/60">
          <motion.div
            className="absolute left-0 top-0 w-full origin-top bg-gradient-to-b from-pulse via-pulse to-pulse/40"
            style={{ scaleY, height: "100%" }}
          />
          <motion.div
            className="absolute -left-[7px] h-3.5 w-3.5 rounded-full bg-pulse shadow-glow"
            style={{ top: dotTop }}
          >
            <span className="absolute inset-0 rounded-full bg-pulse animate-blip" />
          </motion.div>
        </div>
      </div>

      {/* Mobile: horizontal vital rail at the top */}
      <div
        aria-hidden
        className="fixed left-0 right-0 top-0 z-[70] h-px bg-line/60 md:hidden"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-pulse via-pulse to-pulse/40"
          style={{ scaleX }}
        />
      </div>
    </>
  );
}
