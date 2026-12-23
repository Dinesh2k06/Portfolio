"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styles from "@/app/design-preview/preview.module.css";

type InitializationSequenceProps = {
  visible: boolean;
  onComplete: () => void;
};

export default function InitializationSequence({
  visible,
  onComplete,
}: InitializationSequenceProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const delay = reduced ? 120 : 1350;
    const timer = window.setTimeout(onComplete, delay);
    return () => window.clearTimeout(timer);
  }, [visible, reduced, onComplete]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.initOverlay}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="AETHER initialization sequence"
        >
          <div className={styles.initContent}>
            <div className={styles.initRingStage} aria-hidden="true">
              <div className={styles.initRingOuter} />
              <div className={styles.initRingInner} />
              <motion.div
                className={styles.initCoreDot}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: [0.4, 1.25, 1], opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            </div>
            <motion.span
              className={styles.initLabel}
              initial={{ opacity: 0, letterSpacing: "0.34em" }}
              animate={{ opacity: 1, letterSpacing: "0.24em" }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              AETHER // INITIALIZING CORE
            </motion.span>
            <button type="button" className={styles.initSkip} onClick={onComplete}>
              Skip sequence
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
