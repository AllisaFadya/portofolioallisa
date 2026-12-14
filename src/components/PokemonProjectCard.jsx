import React, { useState, useRef } from "react";
import { playPokemonFlipSound, playClickSound } from "../utils/audio";
import { useLanguage } from "../context/languageContext";
import { COMPONENT_TRANSLATIONS } from "../data/translations";
import GithubIcon from "./GithubIcon";
import {
  Maximize2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Star,
  Camera,
  Globe,
  FolderKanban,
  Building2,
  Wallet,
  BarChart3,
  Search,
  FileText,
  Activity,
  Monitor,
  Code2,
  Layers,
  Flame,
  Droplets,
  Leaf,
  Cpu,
  ShieldCheck,
} from "lucide-react";

const PROJECT_VECTOR_ICONS = {
  lensa: Camera,
  bpjs: Globe,
  magang: FolderKanban,
  spk: Building2,
  finance: Wallet,
  analysis: BarChart3,
  scraping: Search,
  ocr: FileText,
  psych: Activity,
  "katalog-lensakita": Monitor,
};

// 10 Distinct Cute Pastel / Pop Color Schemes for the 10 Project Cards
export const POKEMON_PROJECT_THEMES = [
  {
    id: "yellow",
    name: "Electric Amber",
    badge: "WEB SYSTEM",
    badgeBg: "#eab308",
    frameBg: "linear-gradient(135deg, #fef08a 0%, #fde047 50%, #eab308 100%)",
    accentBorder: "#ca8a04",
    glowColor: "rgba(250, 204, 21, 0.7)",
    tagBg: "#fef9c3",
    tagText: "#854d0e",
    chipColor: "#ca8a04",
    hp: "140 HP",
    TypeIcon: Code2,
  },
  {
    id: "red",
    name: "Fire Dynamo",
    badge: "LANDING PAGE",
    badgeBg: "#ef4444",
    frameBg: "linear-gradient(135deg, #fecaca 0%, #f87171 50%, #ef4444 100%)",
    accentBorder: "#b91c1c",
    glowColor: "rgba(239, 68, 68, 0.7)",
    tagBg: "#fee2e2",
    tagText: "#991b1b",
    chipColor: "#dc2626",
    hp: "135 HP",
    TypeIcon: Flame,
  },
  {
    id: "mint",
    name: "Grass Matrix",
    badge: "INFO SYSTEM",
    badgeBg: "#10b981",
    frameBg: "linear-gradient(135deg, #a7f3d0 0%, #34d399 50%, #10b981 100%)",
    accentBorder: "#047857",
    glowColor: "rgba(16, 185, 129, 0.7)",
    tagBg: "#d1fae5",
    tagText: "#065f46",
    chipColor: "#059669",
    hp: "130 HP",
    TypeIcon: Leaf,
  },
  {
    id: "cyan",
    name: "Water Logic",
    badge: "DSS RESEARCH",
    badgeBg: "#06b6d4",
    frameBg: "linear-gradient(135deg, #a5f3fc 0%, #38bdf8 50%, #0284c7 100%)",
    accentBorder: "#0369a1",
    glowColor: "rgba(6, 182, 212, 0.7)",
    tagBg: "#e0f2fe",
    tagText: "#075985",
    chipColor: "#0284c7",
    hp: "150 HP",
    TypeIcon: Droplets,
  },
  {
    id: "emerald",
    name: "Emerald Wallet",
    badge: "WEB APP",
    badgeBg: "#22c55e",
    frameBg: "linear-gradient(135deg, #bbf7d0 0%, #4ade80 50%, #16a34a 100%)",
    accentBorder: "#15803d",
    glowColor: "rgba(34, 197, 94, 0.7)",
    tagBg: "#dcfce7",
    tagText: "#166534",
    chipColor: "#15803d",
    hp: "130 HP",
    TypeIcon: Wallet,
  },
  {
    id: "purple",
    name: "Psychic Pulse",
    badge: "DATA SCIENCE",
    badgeBg: "#a855f7",
    frameBg: "linear-gradient(135deg, #e9d5ff 0%, #c084fc 50%, #9333ea 100%)",
    accentBorder: "#7e22ce",
    glowColor: "rgba(168, 85, 247, 0.7)",
    tagBg: "#f3e8ff",
    tagText: "#6b21a8",
    chipColor: "#7e22ce",
    hp: "145 HP",
    TypeIcon: BarChart3,
  },
  {
    id: "peach",
    name: "Solar Flame",
    badge: "DATA SCRAPING",
    badgeBg: "#f97316",
    frameBg: "linear-gradient(135deg, #fed7aa 0%, #fb923c 50%, #ea580c 100%)",
    accentBorder: "#c2410c",
    glowColor: "rgba(249, 115, 22, 0.7)",
    tagBg: "#ffedd5",
    tagText: "#9a3412",
    chipColor: "#ea580c",
    hp: "135 HP",
    TypeIcon: Search,
  },
  {
    id: "indigo",
    name: "Steel Neural",
    badge: "DEEP LEARNING",
    badgeBg: "#6366f1",
    frameBg: "linear-gradient(135deg, #c7d2fe 0%, #818cf8 50%, #4f46e5 100%)",
    accentBorder: "#3730a3",
    glowColor: "rgba(99, 102, 241, 0.7)",
    tagBg: "#e0e7ff",
    tagText: "#3730a3",
    chipColor: "#4f46e5",
    hp: "155 HP",
    TypeIcon: Cpu,
  },
  {
    id: "pink",
    name: "Fairy Mind",
    badge: "UI EXPERIMENT",
    badgeBg: "#ec4899",
    frameBg: "linear-gradient(135deg, #fbcfe8 0%, #f472b6 50%, #db2777 100%)",
    accentBorder: "#be185d",
    glowColor: "rgba(236, 72, 153, 0.7)",
    tagBg: "#fce7f3",
    tagText: "#9d174d",
    chipColor: "#db2777",
    hp: "125 HP",
    TypeIcon: Activity,
  },
  {
    id: "teal",
    name: "Guardian Aqua",
    badge: "CATALOG BRIDGE",
    badgeBg: "#14b8a6",
    frameBg: "linear-gradient(135deg, #99f6e4 0%, #2dd4bf 50%, #0d9488 100%)",
    accentBorder: "#0f766e",
    glowColor: "rgba(20, 184, 166, 0.7)",
    tagBg: "#ccfbf1",
    tagText: "#115e59",
    chipColor: "#0f766e",
    hp: "140 HP",
    TypeIcon: ShieldCheck,
  },
];

export default function PokemonProjectCard({
  project,
  onSelect,
  soundEnabled = true,
  cardIndex = 0,
}) {
  const { lang } = useLanguage();
  const cardT = (COMPONENT_TRANSLATIONS[lang] || COMPONENT_TRANSLATIONS.en).projectCard;
  const [isFlipped, setIsFlipped] = useState(false);
  const [sparkling, setSparkling] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const cardRef = useRef(null);

  const theme = POKEMON_PROJECT_THEMES[cardIndex % POKEMON_PROJECT_THEMES.length];
  const themeCopy = cardT.themes[theme.id] || theme;
  const ThemeTypeIcon = theme.TypeIcon;
  const ProjectIcon = PROJECT_VECTOR_ICONS[project.id] || Layers;

  const hasPhotos = project.photos && project.photos.length > 0;
  const currentPhoto = hasPhotos ? project.photos[activePhotoIdx] : null;

  const githubUrl =
    project.github && project.github.trim() !== ""
      ? project.github
      : `https://github.com/allisafdy?tab=repositories&q=${encodeURIComponent(
          project.title.toLowerCase().split(" ")[0]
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
      prev === 0 ? project.photos.length - 1 : prev - 1
    );
  };

  const handleNextPhoto = (e) => {
    e.stopPropagation();
    playClickSound(!soundEnabled);
    setActivePhotoIdx((prev) =>
      prev === project.photos.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      ref={cardRef}
      className={`pokemon-card-container scroll-reveal-card card-revealed ${
        isFlipped ? "is-flipped" : ""
      } ${sparkling ? "has-sparkles" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleFlip}
      style={{
        "--holo-x": `${mousePos.x}%`,
        "--holo-y": `${mousePos.y}%`,
        "--card-glow": theme.glowColor,
        "--card-index": cardIndex,
      }}
      role="button"
      tabIndex={0}
      aria-label={`Project Card for ${project.title}. Click to flip card.`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleFlip(e);
        }
      }}
    >
      {/* Crisp Vector Star Accents on Flip */}
      {sparkling && (
        <div className="pokemon-sparkles-overlay" aria-hidden="true">
          <span className="sparkle s1"><Star size={18} className="fill-yellow-400 text-black" /></span>
          <span className="sparkle s2"><Star size={16} className="fill-amber-300 text-black" /></span>
          <span className="sparkle s3"><Star size={18} className="fill-yellow-400 text-black" /></span>
          <span className="sparkle s4"><Star size={14} className="fill-amber-300 text-black" /></span>
        </div>
      )}

      <div className="pokemon-card-inner">
        {/* ================= FRONT FACE ================= */}
        <div
          className="pokemon-face pokemon-front"
          style={{ background: theme.frameBg }}
        >
          <div className="holo-sheen" aria-hidden="true" />

          <div className="pokemon-frame">
            <div className="pokemon-header">
              <div className="pokemon-header-left">
                <span
                  className="pokemon-stage-tag"
                  style={{ color: theme.chipColor }}
                >
                  {themeCopy.badge}
                </span>
                <h3 className="pokemon-title truncate" title={project.title}>
                  {project.title}
                </h3>
              </div>
              <div className="pokemon-header-right">
                <span className="pokemon-hp">{theme.hp}</span>
                <span
                  className="pokemon-type-badge inline-flex items-center justify-center w-6 h-6 rounded-full border border-black"
                  style={{ background: theme.tagBg, color: theme.chipColor }}
                >
                  <ThemeTypeIcon size={13} strokeWidth={2.5} />
                </span>
              </div>
            </div>

            {/* Screenshot / Vector Mockup Stage */}
            <div className="project-screenshot-window">
              <div className="browser-window-bar">
                <div className="browser-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="browser-url">allisa.dev/p/{project.id}</span>
                <span
                  className="browser-tag"
                  style={{ borderColor: theme.accentBorder }}
                >
                  #{project.no}
                </span>
              </div>

              {hasPhotos ? (
                <div className="screenshot-img-box relative group/gallery">
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.caption || project.title}
                    className="screenshot-img"
                  />
                  <div className="pokemon-art-shine" />

                  {currentPhoto.caption && (
                    <div className="photo-caption-overlay">
                      <span>{currentPhoto.caption}</span>
                    </div>
                  )}

                  {project.photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="gallery-nav-arrow gallery-prev"
                        onClick={handlePrevPhoto}
                        title={cardT.prevShot}
                        aria-label={cardT.prevShot}
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        className="gallery-nav-arrow gallery-next"
                        onClick={handleNextPhoto}
                        title={cardT.nextShot}
                        aria-label={cardT.nextShot}
                      >
                        <ChevronRight size={16} />
                      </button>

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
                            aria-label={`${cardT.goToShot} ${i + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div
                  className="screenshot-mockup-stage"
                  style={{
                    background: theme.tagBg,
                    borderBottom: `2px solid ${theme.accentBorder}`,
                  }}
                >
                  <span
                    className="mockup-big-icon inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white border-2 border-black shadow-[2px_2px_0_#000]"
                    style={{ color: theme.chipColor }}
                  >
                    <ProjectIcon size={26} strokeWidth={2.2} />
                  </span>
                  <div className="mockup-ui-lines">
                    <div className="mockup-line w-3/4" />
                    <div className="mockup-line w-1/2" />
                    <div className="mockup-badges">
                      {project.tags.slice(0, 2).map((t) => (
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

            <div className="pokemon-front-summary">
              <div className="flex items-center gap-1.5 mb-1">
                <span
                  className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-black"
                  style={{ background: theme.badgeBg, color: "#fff" }}
                >
                  {project.category}
                </span>
                <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400">
                  {themeCopy.name}
                </span>
              </div>
              <p className="pokemon-clean-desc">{project.desc}</p>

              <div className="pokemon-clean-tags">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="pokemon-tag-chip"
                    style={{
                      background: theme.tagBg,
                      color: theme.tagText,
                      borderColor: theme.accentBorder,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pokemon-collector-bar mt-auto">
              <span>#{project.no} · {cardT.collectorEdition}</span>
              <span className="flip-prompt inline-flex items-center gap-1">
                <RotateCw size={11} />
                <span>{cardT.flipCard}</span>
              </span>
            </div>
          </div>
        </div>

        {/* ================= BACK FACE ================= */}
        <div
          className="pokemon-face pokemon-back"
          style={{
            background: `linear-gradient(135deg, ${theme.accentBorder} 0%, #0f172a 100%)`,
          }}
        >
          <div className="pokemon-back-frame">
            <div className="pokemon-back-top">
              <div className="tcg-logo-wrap">
                <span className="tcg-badge">{cardT.backDeckBadge}</span>
              </div>
              <span
                className="pokemon-type-pill inline-flex items-center gap-1"
                style={{ background: theme.badgeBg }}
              >
                <ThemeTypeIcon size={11} />
                <span>{project.category}</span>
              </span>
            </div>

            <div className="pokemon-back-hero">
              <div
                className="back-emoji-circle"
                style={{ background: theme.badgeBg, color: "#ffffff" }}
              >
                <ProjectIcon size={22} strokeWidth={2.2} />
              </div>
              <div className="overflow-hidden">
                <h3 className="pokemon-back-title truncate" title={project.title}>
                  {project.title}
                </h3>
                <span className="text-[11px] text-yellow-300 font-bold">
                  {cardT.projectPrefix}{project.no} · {project.category}
                </span>
              </div>
            </div>

            <div className="pokemon-back-desc-box">
              <div className="box-title">{cardT.overviewArch}</div>
              <p className="text-xs leading-relaxed text-slate-200 line-clamp-3">
                {project.details || project.desc}
              </p>
            </div>

            <div className="my-2">
              <div className="box-title">{cardT.techStack}</div>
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

            <div className="pokemon-back-actions mt-auto">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pokemon-github-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSound(!soundEnabled);
                }}
                title={`Open ${project.title} on GitHub`}
              >
                <GithubIcon size={14} />
                <span>GitHub ↗</span>
              </a>

              <button
                type="button"
                className="pokemon-details-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSound(!soundEnabled);
                  onSelect(project);
                }}
                title={cardT.viewDetailsTitle}
              >
                <Maximize2 size={13} />
                <span>{cardT.viewDetails}</span>
              </button>

              <button
                type="button"
                className="pokemon-flipback-btn"
                onClick={handleFlip}
                title={cardT.flipBackTitle}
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
