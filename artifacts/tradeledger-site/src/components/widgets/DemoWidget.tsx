import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROTOTYPE_URL } from "@/lib/constants";

const DISMISS_KEY = "tradie-demo-widget-dismissed";

/**
 * Floating, dismissible call-to-action that opens the live Tradie app
 * prototype in a new tab. Rendered globally from the Layout so it appears on
 * every page. Styled to match the navbar CTA (navy pill, gold arrow badge).
 */
export default function DemoWidget() {
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY) === "1") return;
    setDismissed(false);
    // Let the page settle before sliding the widget in.
    const t = window.setTimeout(() => setVisible(true), 1100);
    return () => window.clearTimeout(t);
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setVisible(false);
    sessionStorage.setItem(DISMISS_KEY, "1");
  };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="demo-widget"
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.9 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 28, scale: 0.9 }}
          transition={{ type: "spring", damping: 22, stiffness: 240 }}
          onAnimationComplete={() => {
            // Unmount fully after the exit animation finishes.
            if (!visible) setDismissed(true);
          }}
          className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 pointer-events-auto"
        >
          <a
            href={PROTOTYPE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="widget-demo"
            className="flex items-center gap-3 rounded-full bg-[#001232] pl-4 pr-2 py-2 shadow-[0_16px_50px_-12px_rgba(0,18,50,0.55)] ring-1 ring-white/10 transition-shadow duration-300 hover:shadow-[0_22px_60px_-10px_rgba(0,18,50,0.65)]"
          >
            {/* Live status dot */}
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#CDAB30] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#CDAB30]" />
            </span>

            <span className="flex flex-col leading-tight pr-1">
              <span className="text-white text-[13px] font-semibold">
                See the live demo
              </span>
              <span className="hidden sm:block text-white/55 text-[11px]">
                Tradie app prototype
              </span>
            </span>

            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#CDAB30] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight
                className="h-4 w-4 text-[#001232]"
                strokeWidth={2.5}
              />
            </span>
          </a>

          {/* Dismiss (kept always-visible so it works on touch devices) */}
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss the demo widget"
            data-testid="button-dismiss-demo"
            className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#001232]/55 shadow-md ring-1 ring-[#001232]/10 transition-colors hover:text-[#001232]"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
