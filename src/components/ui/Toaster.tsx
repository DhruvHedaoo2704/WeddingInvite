import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { subscribeToast, type ToastMessage } from "@/lib/toast";

export function Toaster() {
  const [current, setCurrent] = useState<ToastMessage | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    const unsubscribe = subscribeToast((message) => {
      setCurrent(message);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setCurrent(null), 3600);
    });
    return () => {
      unsubscribe();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="fixed-column !z-[90] flex items-end justify-center px-4 pb-24" aria-live="polite" role="status">
      <AnimatePresence>
        {current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            className="max-w-sm rounded-2xl border border-gold/60 bg-maroon-deep/95 px-4 py-3 text-center font-body text-sm text-ivory shadow-xl"
          >
            {current.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
