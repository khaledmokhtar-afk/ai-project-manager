"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const STEPS = [
  "Analyzing scope",
  "Structuring phases",
  "Building WBS",
  "Estimating effort",
  "Surfacing risks",
];

export function Loader() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-8 py-20">
      <div className="relative h-20 w-20">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full border-2 border-brand-400/40"
            animate={{ scale: [0.6, 1.1, 0.6], opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: i * 0.35,
              ease: "easeInOut",
            }}
          />
        ))}
        <motion.div
          className="absolute inset-4 rounded-full bg-aurora shadow-glow"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="text-center space-y-2">
        <motion.p
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="text-base font-medium text-ink-100"
        >
          {STEPS[step]}
        </motion.p>
        <p className="text-xs text-ink-500">
          Claude is drafting your project plan…
        </p>
      </div>
    </div>
  );
}
