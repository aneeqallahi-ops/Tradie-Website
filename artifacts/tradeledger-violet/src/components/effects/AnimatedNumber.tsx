import { useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  format?: (val: number) => string;
  duration?: number;
  className?: string;
  delay?: number;
}

export function AnimatedNumber({
  value,
  format = (val) => Math.round(val).toString(),
  duration = 2,
  className,
  delay = 0,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [started, setStarted] = useState(false);

  const spring = useSpring(0, {
    stiffness: 50,
    damping: 20,
    duration: duration * 1000,
  });

  const display = useTransform(spring, (current) => format(current));

  useEffect(() => {
    if (inView && !started) {
      setTimeout(() => {
        spring.set(value);
        setStarted(true);
      }, delay * 1000);
    }
  }, [inView, spring, value, started, delay]);

  return <motion.span ref={ref} className={className}>{display}</motion.span>;
}
