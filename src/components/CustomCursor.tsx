import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    if (!dot || !ring) return;

    const moveCursor = (event: MouseEvent) => {
      const { clientX, clientY, target } = event;

      // Move Center Dot
      dot.setAttribute(
        "style",
        `transform: translate3d(${clientX}px, ${clientY}px, 0)`
      );

      // Move Outer Ring
      ring.setAttribute(
        "style",
        `transform: translate3d(${clientX}px, ${clientY}px, 0)`
      );

      // Detect Interactive Elements
      const element = target as HTMLElement;

      const isInteractive = Boolean(
        element.closest("a, button, input, textarea, select")
      );

      ring.classList.toggle("cursor-hover", isInteractive);
    };

    // Mouse Click Animation
    const handleMouseDown = () => {
      ring.classList.add("cursor-click");
    };

    const handleMouseUp = () => {
      ring.classList.remove("cursor-click");
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>
    </div>
  );
}