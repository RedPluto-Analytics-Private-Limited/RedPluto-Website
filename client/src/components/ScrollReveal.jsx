import { useInView } from "@/hooks/useInView";

/**
 * Fades content in when it scrolls into view. With `stagger`, the direct children
 * enter one after another. Styles and the reduced-motion fallback are in index.css.
 */
export function ScrollReveal({ as: Tag = "div", stagger = false, className = "", children, ...props }) {
  const [ref, inView] = useInView();

  return (
    <Tag ref={ref} className={`${stagger ? "reveal-stagger" : "reveal"} ${inView ? "is-visible" : ""} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
