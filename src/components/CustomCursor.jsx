import React, { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);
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

    // Initial position off-screen
    if (cursorRef.current) {
      cursorRef.current.style.transform = "translate3d(-100px, -100px, 0) translate(-50%, -50%)";
    }

    const handlePointerMove = (e) => {
      // Direct DOM update for zero-latency 60-144fps tracking
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      if (!visible) {
        setVisible(true);
        document.body.classList.add("has-custom-cursor");
      }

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
          target.closest(".modal-photo-item") ||
          target.closest(".gm-dpad-btn") ||
          target.closest(".gm-mobile-action-btn") ||
          target.closest(".gm-icon-btn") ||
          target.closest(".gm-btn-primary") ||
          target.closest(".gm-btn-secondary") ||
          target.closest(".gm-map-loc-item") ||
          target.closest(".gm-pause-btn") ||
          target.closest(".cert-badge-card") ||
          target.closest(".skill-tab-pill") ||
          target.closest(".hard-skill-pill"))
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

    // On pure touch devices, hide custom cursor and restore native pointer
    const handleTouchStart = () => {
      setVisible(false);
      document.body.classList.remove("has-custom-cursor");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("touchstart", handleTouchStart);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [visible]);

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor-container ${clicked ? "is-clicked" : ""} ${
        hovered ? "is-hovered" : ""
      }`}
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: "none",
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
