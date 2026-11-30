import { useEffect, useRef, useState } from "react";

interface CursorState {
  hovering: boolean;
  dragging: boolean;
  clicking: boolean;
}

export default function Cursor() {
  const [state, setState] = useState<CursorState>({ hovering: false, dragging: false, clicking: false });
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    document.body.classList.add("custom-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let last = performance.now();

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const interactive = !!target?.closest?.(
        "a, button, input, textarea, select, [data-cursor], [role='button']",
      );
      setState((s) => (s.hovering === interactive ? s : { ...s, hovering: interactive }));
    };

    const onDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      setState((s) => ({ ...s, dragging: true, clicking: true }));
    };

    const onUp = () => {
      setState((s) => ({ ...s, dragging: false, clicking: false }));
    };

    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      rx += (x - rx) * Math.min(1, dt / 16.5);
      ry += (y - ry) * Math.min(1, dt / 16.5);
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    const onLeave = () => {
      setState((s) => ({ ...s, hovering: false }));
      rx = x;
      ry = y;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      document.body.classList.remove("custom-cursor");
    };
  }, []);

  const interactive = state.hovering;
  const dragging = state.dragging;
  const clicking = state.clicking;

  const ringClass = [
    "pointer-events-none fixed top-0 left-0 z-[9999] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full",
    "border border-emerald-300/60 bg-emerald-300/10",
    "will-change-transform",
    interactive && !dragging ? "scale-150 border-emerald-200/80 bg-emerald-200/20" : "",
    dragging ? "scale-150 border-emerald-100 bg-emerald-100/30" : "",
  ].join(" ");

  const dotClass = [
    "pointer-events-none fixed top-0 left-0 z-[10000] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full",
    "bg-emerald-200/90 shadow-[0_0_12px_rgba(143,184,155,0.9)]",
    "will-change-transform",
  ].join(" ");

  return (
    <>
      <div ref={ringRef} className={ringClass} />
      <div ref={dotRef} className={dotClass} />
      {clicking && !dragging ? (
        <span
          className="pointer-events-none fixed top-0 left-0 z-[9998] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-200/70 animate-ripple"
          style={{ transform: "translate(-50%, -50%)" }}
        />
      ) : null}
    </>
  );
}
