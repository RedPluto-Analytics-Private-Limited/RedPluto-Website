import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

const DURATION = 1500;

// Counts up to `value` (for example "50+") the first time it is visible.
export function Counter({ value }) {
  const target = parseInt(value, 10);
  const suffix = value.replace(/^\d+/, "");
  const [ref, inView] = useInView();
  const [count, setCount] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? target : 0,
  );

  useEffect(() => {
    if (!inView || count === target) return;
    let frame;
    let start;
    const tick = (now) => {
      start ??= now;
      const progress = Math.min((now - start) / DURATION, 1);
      setCount(Math.round(target * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      <span aria-hidden="true" className="tabular-nums">{count}{suffix}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
