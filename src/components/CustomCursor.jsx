import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hasCustomImg, setHasCustomImg] = useState(false);

  useEffect(() => {
    // Only enable on desktop pointer
    if (window.matchMedia("(pointer: coarse)").matches) return;

    // Test if custom cursor image exists
    const testImg = new Image();
    testImg.src = "/cursor-normal.png";
    testImg.onload = () => setHasCustomImg(true);
    testImg.onerror = () => setHasCustomImg(false);

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target;
      if (
        target &&
        (target.closest("a") ||
          target.closest("button") ||
          target.closest("input") ||
          target.closest("textarea") ||
          target.closest("[role='button']") ||
          target.closest(".ppt-dot-item") ||
          target.closest(".filter-btn") ||
          target.closest(".pokemon-card-container"))
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    let timer = null;
    const handleMouseDown = () => {
      setClicked(true);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setClicked(false);
      }, 300);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      clearTimeout(timer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`custom-cursor-container ${clicked ? "is-clicked" : ""} ${
        hovered ? "is-hovered" : ""
      }`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
      }}
      aria-hidden="true"
    >
      {hasCustomImg ? (
        <img
          src={clicked ? "/cursor-click.png" : "/cursor-normal.png"}
          alt="cursor"
          className="custom-cursor-img"
        />
      ) : (
        <div className="custom-cursor-emoji-bubble">
          <span className="cursor-emoji">{clicked ? "😆" : hovered ? "⭐" : "🙂"}</span>
          <div className="cursor-sparkle-dot" />
        </div>
      )}
    </div>
  );
}
