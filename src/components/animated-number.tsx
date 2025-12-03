"use client";

import {
  useMotionValue,
  useTransform,
  motion,
  animate,
  useInView,
} from "framer-motion";
import { useEffect, useRef } from "react";

interface AnimatedNumberProps {
  end: number;
  duration?: number;
}

const AnimatedNumber = ({ end, duration = 2 }: AnimatedNumberProps) => {
  const motionValue = useMotionValue(0);
  const displayValue = useTransform(motionValue, Math.round);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  useEffect(() => {
    if (!isInView) return;

    animate(motionValue, end, { duration });

  }, [end, duration, motionValue, isInView]);

  return (
    <motion.span ref={ref}>
      {displayValue}
    </motion.span>
  );
};

export default AnimatedNumber;
