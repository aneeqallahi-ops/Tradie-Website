import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 28, stiffness: 380, mass: 0.5 });
  const springY = useSpring(y, { damping: 28, stiffness: 380, mass: 0.5 });
  const [hoverState, setHoverState] = useState<"idle" | "link" | "text">("idle");
  const [visible, setVisible] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const labelRef = useRef<string>("");
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    setHasFinePointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setHasFinePointer(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!hasFinePointer || prefersReducedMotion) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest("a, button, [role=button], [data-cursor=link]");
      const textBlock = target.closest("[data-cursor=text]");
      if (interactive) {
        const newLabel = (interactive as HTMLElement).dataset.cursorLabel || "";
        if (newLabel !== labelRef.current) {
          labelRef.current = newLabel;
          setLabel(newLabel);
        }
        setHoverState("link");
      } else if (textBlock) {
        setHoverState("text");
      } else {
        if (labelRef.current !== "") {
          labelRef.current = "";
          setLabel("");
        }
        setHoverState("idle");
      }
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [hasFinePointer, prefersReducedMotion, visible, x, y]);

  if (!hasFinePointer || prefersReducedMotion) return null;

  const size = hoverState === "link" ? 56 : hoverState === "text" ? 4 : 14;
  const bg =
    hoverState === "link" ? "#CDAB30" : hoverState === "text" ? "#CDAB30" : "rgba(205, 171, 48, 0.85)";
  const mix = hoverState === "idle" ? "difference" : "normal";

  return (
    <motion.div
      aria-hidden
      data-testid="custom-cursor"
      style={{
        translateX: springX,
        translateY: springY,
        mixBlendMode: mix as React.CSSProperties["mixBlendMode"],
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:flex items-center justify-center"
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          backgroundColor: bg,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", damping: 22, stiffness: 320, mass: 0.4 }}
        className="rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        {label && (
          <span className="font-display text-[10px] font-bold uppercase tracking-widest text-[#001232] whitespace-nowrap">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
