import React, { useState, useRef } from "react";
import { playPokemonFlipSound, playClickSound } from "../utils/audio";
import GithubIcon from "./GithubIcon";
import {
  Sparkles,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

const POKEMON_PROJECT_THEMES = {
  web: {
    type: "Electric / Web",
    typeIcon: "⚡",
    glowColor: "rgba(250, 204, 21, 0.75)",
    badgeColor: "#ca8a04",
    hp: "140 HP",
    stage: "STAGE 1 · WEB SYSTEM",
    abilityName: "Full-Stack Architecture",
    move1: { name: "MVC & Transaction", energy: ["⚡", "⚡"], dmg: "85+" },
    move2: { name: "Secure RESTful Engine", energy: ["⚡", "⭐"], dmg: "110" },
    weakness: "Server Outage ×2",
    resistance: "Clean Code -30",
    retreat: "⭐",
  },
  data: {
    type: "Psychic / Data",
    typeIcon: "🔮",
    glowColor: "rgba(168, 85, 247, 0.75)",
    badgeColor: "#7e22ce",
    hp: "135 HP",
    stage: "DATA ALCHEMY SYSTEM",
    abilityName: "Pattern Mining",
    move1: { name: "Python Data Crunch", energy: ["🔮", "🔮"], dmg: "95" },
    move2: { name: "Interactive Visuals", energy: ["🔮", "⭐"], dmg: "120" },
    weakness: "Missing Values ×2",
    resistance: "Statistical Accuracy -30",
    retreat: "⭐⭐",
  },
  research: {
    type: "Steel / Research",
    typeIcon: "🔬",
    glowColor: "rgba(59, 130, 246, 0.75)",
    badgeColor: "#1d4ed8",
    hp: "150 HP",
    stage: "ACADEMIC INNOVATION",
    abilityName: "AHP & Weighted Product",
    move1: { name: "Multi-Criteria Matrix", energy: ["🔬", "🔬"], dmg: "100" },
    move2: { name: "Deep Learning VGG16", energy: ["🔬", "⭐"], dmg: "130" },
    weakness: "Overfitting ×2",
    resistance: "Peer Review -30",
    retreat: "⭐",
  },
  support: {
    type: "Grass / Support",
    typeIcon: "🌿",
    glowColor: "rgba(34, 197, 94, 0.75)",
    badgeColor: "#15803d",
    hp: "125 HP",
    stage: "ENTERPRISE SUPPORT",
    abilityName: "System Diagnostics",
    move1: { name: "SIMRS Troubleshooting", energy: ["🌿", "🌿"], dmg: "80" },
    move2: { name: "QA Assurance Shield", energy: ["🌿", "⭐"], dmg: "95" },
    weakness: "Uncaught Exceptions ×2",
    resistance: "Documentation -20",
    retreat: "⭐",
  },
};

export default function PokemonProjectCard({
  project,
  onSelect,
  soundEnabled = true,
  cardIndex = 0,
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [sparkling, setSparkling] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const cardRef = useRef(null);

  const meta =
    POKEMON_PROJECT_THEMES[project.group] || POKEMON_PROJECT_THEMES.web;

  const hasPhotos = project.photos && project.photos.length > 0;
  const currentPhoto = hasPhotos ? project.photos[activePhotoIdx] : null;

  const githubUrl =
    project.github && project.github.trim() !== ""
      ? project.github
      : `https://github.com/allisafdy?tab=repositories&q=${encodeURIComponent(
          project.title.toLowerCase().split(" ")[0],
        )}`;

  const handleFlip = (e) => {
    e?.stopPropagation();
    setIsFlipped((prev) => !prev);
    setSparkling(true);
    playPokemonFlipSound(!soundEnabled);
    setTimeout(() => setSparkling(false), 900);
  };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 50, y: 50 });
  };

  const handlePrevPhoto = (e) => {
    e.stopPropagation();
    playClickSound(!soundEnabled);
    setActivePhotoIdx((prev) =>
      prev === 0 ? project.photos.length - 1 : prev - 1,
    );
  };

  const handleNextPhoto = (e) => {
    e.stopPropagation();
    playClickSound(!soundEnabled);
    setActivePhotoIdx((prev) =>
      prev === project.photos.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div
      ref={cardRef}
      className={`pokemon-card-container scroll-reveal-card ${
        isFlipped ? "is-flipped" : ""
      } ${sparkling ? "has-sparkles" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleFlip}
      style={{
        "--holo-x": `${mousePos.x}%`,
        "--holo-y": `${mousePos.y}%`,
        "--card-glow": meta.glowColor,
        "--card-index": cardIndex,
      }}
      role="button"
      tabIndex={0}
      aria-label={`Pokemon Card for ${project.title}. Click to flip card.`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleFlip(e);
        }
      }}
    >
      {/* Bling Bling Sparkles on Flip */}
      {sparkling && (
        <div className="pokemon-sparkles-overlay" aria-hidden="true">
          <span className="sparkle s1">✨</span>
          <span className="sparkle s2">🌟</span>
          <span className="sparkle s3">⭐</span>
          <span className="sparkle s4">✨</span>
          <span className="sparkle s5">💫</span>
          <span className="sparkle s6">🌟</span>
        </div>
      )}

      <div className="pokemon-card-inner">
        {/* ================= SISI DEPAN (FRONT POKEMON CARD) ================= */}
        <div className="pokemon-face pokemon-front">
          {/* Holographic Sheen Layer */}
          <div className="holo-sheen" aria-hidden="true" />

          <div className="pokemon-frame">
            {/* Header: Stage, Title, HP, Element Badge */}
            <div className="pokemon-header">
              <div className="pokemon-header-left">
                <span className="pokemon-stage-tag">{meta.stage}</span>
                <h3 className="pokemon-title truncate" title={project.title}>
                  {project.title}
                </h3>
              </div>
              <div className="pokemon-header-right">
                <span className="pokemon-hp">{meta.hp}</span>
                <span className="pokemon-type-badge" title={meta.type}>
                  {meta.typeIcon}
                </span>
              </div>
            </div>

            {/* Browser Screenshot Stage (Ukuran Besar & Jelas!) */}
            <div className="project-screenshot-window">
              <div className="browser-window-bar">
                <div className="browser-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="browser-url">allisa.dev/p/{project.id}</span>
                <span className="browser-tag">{project.category}</span>
              </div>

              {hasPhotos ? (
                <div className="screenshot-img-box relative group/gallery">
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.caption || project.title}
                    className="screenshot-img"
                  />
                  <div className="pokemon-art-shine" />

                  {/* Photo Caption Overlay */}
                  {currentPhoto.caption && (
                    <div className="photo-caption-overlay">
                      <span>{currentPhoto.caption}</span>
                    </div>
                  )}

                  {/* In-Card Gallery Navigation Controls */}
                  {project.photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="gallery-nav-arrow gallery-prev"
                        onClick={handlePrevPhoto}
                        title="Previous screenshot"
                        aria-label="Previous screenshot"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        className="gallery-nav-arrow gallery-next"
                        onClick={handleNextPhoto}
                        title="Next screenshot"
                        aria-label="Next screenshot"
                      >
                        <ChevronRight size={16} />
                      </button>

                      {/* Dot indicators */}
                      <div
                        className="gallery-dots-indicator"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.photos.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            className={`gallery-dot ${
                              i === activePhotoIdx ? "active" : ""
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              playClickSound(!soundEnabled);
                              setActivePhotoIdx(i);
                            }}
                            aria-label={`Go to screenshot ${i + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div
                  className={`screenshot-mockup-stage tone-${
                    project.tone || "blue"
                  }`}
                >
                  <span className="mockup-big-icon">{project.icon}</span>
                  <div className="mockup-ui-lines">
                    <div className="mockup-line w-3/4" />
                    <div className="mockup-line w-1/2" />
                    <div className="mockup-badges">
                      {project.tags.slice(0, 3).map((t) => (
                        <span key={t} className="mockup-badge">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pokemon-art-shine" />
                </div>
              )}
            </div>

            {/* Ability Box (Rapi, Ringkas, Tidak Tumpang Tindih) */}
            <div className="pokemon-ability-box">
              <div className="pokemon-ability-title">
                <span className="ability-badge">ABILITY</span>
                <strong className="truncate">{meta.abilityName}</strong>
              </div>
              <p className="pokemon-ability-desc line-clamp-1">
                {project.desc}
              </p>
            </div>

            {/* Moves / Architecture Modules */}
            <div className="pokemon-moves-box">
              <div className="pokemon-move-item">
                <div className="move-energy">
                  {meta.move1.energy.map((n, i) => (
                    <span key={i} className="energy-ball">
                      {n}
                    </span>
                  ))}
                  <span className="move-name truncate">{meta.move1.name}</span>
                </div>
                <span className="move-dmg">{meta.move1.dmg}</span>
              </div>

              <div className="pokemon-move-item">
                <div className="move-energy">
                  {meta.move2.energy.map((n, i) => (
                    <span key={i} className="energy-ball">
                      {n}
                    </span>
                  ))}
                  <span className="move-name truncate">{meta.move2.name}</span>
                </div>
                <span className="move-dmg">{meta.move2.dmg}</span>
              </div>
            </div>

            {/* Footer Stats & Rarity */}
            <div className="pokemon-footer">
              <div className="stat-col">
                <span className="stat-label">Weakness</span>
                <span className="stat-val">{meta.weakness}</span>
              </div>
              <div className="stat-col">
                <span className="stat-label">Resistance</span>
                <span className="stat-val">{meta.resistance}</span>
              </div>
              <div className="stat-col">
                <span className="stat-label">Retreat</span>
                <span className="stat-val">{meta.retreat}</span>
              </div>
            </div>

            {/* Collector Bar & Flip Prompt */}
            <div className="pokemon-collector-bar">
              <span>#{project.no} ★ Ultra Rare Holo</span>
              <span className="flip-prompt">
                <Sparkles size={11} className="inline mr-1 text-amber-500" />
                Klik untuk Flip 🔄
              </span>
            </div>
          </div>
        </div>

        {/* ================= SISI BELAKANG (BACK POKEMON CARD) ================= */}
        <div className="pokemon-face pokemon-back">
          <div className="pokemon-back-frame">
            {/* TCG Back Top Bar */}
            <div className="pokemon-back-top">
              <div className="tcg-logo-wrap">
                <span className="tcg-badge">ALLISA TCG · PROJECT DECK</span>
              </div>
              <span
                className="pokemon-type-pill"
                style={{ background: meta.badgeColor }}
              >
                {meta.typeIcon} {project.category}
              </span>
            </div>

            {/* Back Hero: Icon + Title */}
            <div className="pokemon-back-hero">
              <div className="back-emoji-circle">{project.icon}</div>
              <div className="overflow-hidden">
                <h3 className="pokemon-back-title truncate" title={project.title}>
                  {project.title}
                </h3>
                <span className="text-xs text-yellow-300 font-bold">
                  PROJECT #{project.no} · {project.group.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Description Box */}
            <div className="pokemon-back-desc-box">
              <div className="box-title">📜 OVERVIEW & ARCHITECTURE</div>
              <p className="text-xs leading-relaxed text-slate-200 line-clamp-3">
                {project.details || project.desc}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div className="my-2">
              <div className="box-title">🛠️ TECH STACK</div>
              <div className="flex flex-wrap gap-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold bg-white/15 text-white px-2 py-0.5 rounded border border-white/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons: GitHub & Modal Pop Up */}
            <div className="pokemon-back-actions mt-auto">
              {/* Direct GitHub Link */}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pokemon-github-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSound(!soundEnabled);
                }}
                title={`Buka kode proyek ${project.title} di GitHub`}
              >
                <GithubIcon size={14} />
                <span>GitHub ↗</span>
              </a>

              {/* Detail Button: MEMBUKA MODAL POP UP BESAR DI TENGAH */}
              <button
                type="button"
                className="pokemon-details-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSound(!soundEnabled);
                  onSelect(project);
                }}
                title="Buka rincian lengkap & foto proyek ukuran penuh"
              >
                <Maximize2 size={13} />
                <span>Detail Lengkap 🔍</span>
              </button>

              {/* Flip Back Button */}
              <button
                type="button"
                className="pokemon-flipback-btn"
                onClick={handleFlip}
                title="Kembali ke tampilan depan kartu"
              >
                <RotateCw size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
