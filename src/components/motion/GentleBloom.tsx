import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface UseGentleBloomOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useGentleBloom<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.12,
  rootMargin = "0px 0px -6% 0px",
  once = true,
}: UseGentleBloomOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    );
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || (once && isInView)) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (once) observer.disconnect();
            break;
          } else if (!once) {
            setIsInView(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, isInView]);

  return {
    ref,
    isInView,
    bloomAttributes: {
      "data-in-view": isInView ? "true" : "false",
    } as const,
  };
}

export function GentleBloom({
  children,
  className = "",
  delayMs = 0,
  threshold = 0.12,
  rootMargin = "0px 0px -6% 0px",
  as = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
  rootMargin?: string;
  as?: "div" | "section" | "article";
  style?: CSSProperties;
}) {
  const { ref, isInView } = useGentleBloom<HTMLDivElement>({ threshold, rootMargin, once: true });
  const Tag = as;

  const mergedStyle: CSSProperties = {
    ...style,
    ...(delayMs > 0 ? ({ "--gentle-bloom-delay": `${delayMs}ms` } as CSSProperties) : {}),
  };

  return (
    <Tag
      ref={ref as never}
      data-in-view={isInView ? "true" : "false"}
      style={mergedStyle}
      className={`gentle-bloom ${className}`}
    >
      {children}
    </Tag>
  );
}
