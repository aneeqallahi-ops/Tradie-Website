import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type Props = {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  splitBy?: "word" | "char";
};

export default function RevealText({
  children,
  className = "",
  delay = 0,
  stagger = 0.04,
  as = "span",
  splitBy = "word",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const prefersReducedMotion = useReducedMotion();

  const tokens = splitBy === "word" ? children.split(/(\s+)/) : children.split("");

  if (prefersReducedMotion) {
    const Tag = as as React.ElementType;
    return <Tag className={className}>{children}</Tag>;
  }

  const Tag = as as React.ElementType;

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden className="inline">
        {tokens.map((token, i) => {
          if (/^\s+$/.test(token)) return <span key={i}>{token}</span>;
          return (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <motion.span
                initial={{ y: "110%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{
                  duration: 0.7,
                  delay: delay + i * stagger,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block will-change-transform"
              >
                {token}
              </motion.span>
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
