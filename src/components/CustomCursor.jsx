import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hasCustomImg, setHasCustomImg] = useState(true);

  useEffect(() => {
    // Check if custom cursor image loads properly
    const testImg = new Image();
    testImg.src = "/cursor-normal.png";
    testImg.onload = () => setHasCustomImg(true);
    testImg.onerror = () => setHasCustomImg(false);

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      document.body.classList.add("has-custom-cursor");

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
          target.closest(".pokemon-card-container") ||
          target.closest(".enhanced-skill-card") ||
          target.closest(".road-station-card") ||
          target.closest(".modal-photo-item"))
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const handleMouseDown = () => {
      setClicked(true);
    };

    const handleMouseUp = () => {
      setClicked(false);
    };

    const handleMouseLeave = () => {
      setVisible(false);
      document.body.classList.remove("has-custom-cursor");
    };

    const handleMouseEnter = () => {
      setVisible(true);
      document.body.classList.add("has-custom-cursor");
    };

    const handleTouchStart = () => {
      setVisible(false);
      document.body.classList.remove("has-custom-cursor");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("touchstart", handleTouchStart);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`custom-cursor-container ${clicked ? "is-clicked" : ""} ${
        hovered ? "is-hovered" : ""
      }`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      aria-hidden="true"
    >
      {hasCustomImg ? (
        <img
          src={clicked ? "/cursor-click.png" : "/cursor-normal.png"}
          alt="cursor"
          className="custom-cursor-img"
          draggable="false"
          onError={() => setHasCustomImg(false)}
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
