import React, { useState, useRef } from "react";
import { playPokemonFlipSound } from "../utils/audio";
import { Sparkles, Camera, Shield } from "lucide-react";

// Mapping Pokemon element theme per experience
const THEMES = {
  itm: {
    type: "Electric",
    typeIcon: "⚡",
    gradient: "from-amber-400 via-yellow-300 to-yellow-500",
    bgPattern: "radial-gradient(circle at 50% 20%, #fef08a 0%, #ca8a04 100%)",
    glowColor: "rgba(250, 204, 21, 0.75)",
    badgeColor: "#ca8a04",
    hp: "130 HP",
    stage: "STAGE 1 — ADVANCED",
    abilityName: "Tech Diagnostics",
    abilityDesc: "Cepat mengidentifikasi error SIMRS dan berkoordinasi lintas tim tanpa jeda.",
    move1: { name: "SIMRS Troubleshooting", energy: ["⚡", "⚡"], dmg: "80+" },
    move2: { name: "Documentation QA Shield", energy: ["⚡", "⭐", "⭐"], dmg: "110" },
    weakness: "Unlogged Bug ×2",
    resistance: "Cold Coffee -30",
    retreat: "⭐",
    collectorNo: "001/005 ★ Ultra Rare Holo",
  },
  shopee: {
    type: "Fire",
    typeIcon: "🔥",
    gradient: "from-orange-500 via-amber-400 to-red-500",
    bgPattern: "radial-gradient(circle at 50% 20%, #fdba74 0%, #ea580c 100%)",
    glowColor: "rgba(249, 115, 22, 0.75)",
    badgeColor: "#ea580c",
    hp: "120 HP",
    stage: "BASIC CS SPECIALIST",
    abilityName: "Empathetic Ear",
    abilityDesc: "Menjaga kepuasan seller dengan komunikasi hangat dan resolusi tepat waktu.",
    move1: { name: "Rapid Chat Resolution", energy: ["🔥", "🔥"], dmg: "90" },
    move2: { name: "Seller Problem Solver", energy: ["🔥", "⭐"], dmg: "70+" },
    weakness: "Network Lag ×2",
    resistance: "Empathy Barrier -20",
    retreat: "⭐",
    collectorNo: "002/005 ★ Holo Secret Rare",
  },
  freelance: {
    type: "Psychic",
    typeIcon: "🔮",
    gradient: "from-purple-500 via-pink-400 to-indigo-600",
    bgPattern: "radial-gradient(circle at 50% 20%, #e9d5ff 0%, #7e22ce 100%)",
    glowColor: "rgba(168, 85, 247, 0.75)",
    badgeColor: "#7e22ce",
    hp: "140 HP",
    stage: "DATA ALCHEMIST",
    abilityName: "Insight Extraction",
    abilityDesc: "Mengubah data mentah menjadi pola bermakna lewat Python, R, dan visualisasi.",
    move1: { name: "Python Data Crunch", energy: ["🔮", "🔮"], dmg: "100" },
    move2: { name: "Statistical Modeling", energy: ["🔮", "⭐", "⭐"], dmg: "130" },
    weakness: "Missing Values ×2",
    resistance: "Math Precision -30",
    retreat: "⭐⭐",
    collectorNo: "003/005 ★ Holo Secret Rare",
  },
  bimawa: {
    type: "Grass",
    typeIcon: "🌿",
    gradient: "from-emerald-400 via-green-300 to-teal-600",
    bgPattern: "radial-gradient(circle at 50% 20%, #bbf7d0 0%, #15803d 100%)",
    glowColor: "rgba(34, 197, 94, 0.75)",
    badgeColor: "#15803d",
    hp: "110 HP",
    stage: "CAMPUS GUIDE",
    abilityName: "Student Navigator",
    abilityDesc: "Membantu ratusan mahasiswa & alumni dan menyusun data tracer study rapi.",
    move1: { name: "Tracer Study Analysis", energy: ["🌿", "🌿"], dmg: "75+" },
    move2: { name: "Service Excellence", energy: ["🌿", "⭐"], dmg: "85" },
    weakness: "Deadline Rush ×2",
    resistance: "Patience Aura -30",
    retreat: "⭐",
    collectorNo: "004/005 ★ Holo Rare",
  },
  diskominfo: {
    type: "Water",
    typeIcon: "💧",
    gradient: "from-cyan-400 via-blue-400 to-indigo-600",
    bgPattern: "radial-gradient(circle at 50% 20%, #bae6fd 0%, #0369a1 100%)",
    glowColor: "rgba(14, 165, 233, 0.75)",
    badgeColor: "#0284c7",
    hp: "115 HP",
    stage: "WEB CADET",
    abilityName: "Government Digitizer",
    abilityDesc: "Mendukung pengembangan web CodeIgniter dan digitalisasi arsip pemerintahan.",
    move1: { name: "Web Application Build", energy: ["💧", "💧"], dmg: "85" },
    move2: { name: "Document Digitization", energy: ["💧", "⭐"], dmg: "80+" },
    weakness: "Legacy Code ×2",
    resistance: "Clean UI -20",
    retreat: "⭐",
    collectorNo: "005/005 ★ Promo Holo",
  },
};

export default function PokemonCard({ exp, onOpenPhotos, soundEnabled = true }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [sparkling, setSparkling] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const cardRef = useRef(null);

  const meta = THEMES[exp.id] || THEMES.itm;

  const handleFlip = (e) => {
    e.stopPropagation();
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

  return (
    <div
      ref={cardRef}
      className={`pokemon-card-container ${isFlipped ? "is-flipped" : ""} ${sparkling ? "has-sparkles" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleFlip}
      style={{
        "--holo-x": `${mousePos.x}%`,
        "--holo-y": `${mousePos.y}%`,
        "--card-glow": meta.glowColor,
      }}
      role="button"
      tabIndex={0}
      aria-label={`Kartu Pokemon ${exp.role} di ${exp.place}. Klik untuk flip.`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleFlip(e);
        }
      }}
    >
      {/* Sparkles Emitter effect on flip */}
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
          {/* Holographic Rainbow Foil Layer */}
          <div className="holo-sheen" aria-hidden="true" />
          <div className="holo-glitter" aria-hidden="true" />

          {/* Golden / Yellow Pokemon Card Outer Frame */}
          <div className="pokemon-frame">
            {/* Header: Stage, Name, HP, Type */}
            <div className="pokemon-header">
              <div className="pokemon-header-left">
                <span className="pokemon-stage-tag">{meta.stage}</span>
                <h3 className="pokemon-title">{exp.role}</h3>
              </div>
              <div className="pokemon-header-right">
                <span className="pokemon-hp">{meta.hp}</span>
                <span className="pokemon-type-badge" title={meta.type}>
                  {meta.typeIcon}
                </span>
              </div>
            </div>

            {/* Illustration Box / Character Art with Holo shine */}
            <div className="pokemon-art-box">
              <div
                className="pokemon-art-bg"
                style={{ background: meta.bgPattern }}
              >
                <span className="pokemon-big-emoji">{exp.emoji}</span>
                <div className="pokemon-art-shine" />
              </div>
              <div className="pokemon-art-banner">
                <span>{exp.place}</span>
                <span className="pokemon-period-pill">{exp.period}</span>
              </div>
            </div>

            {/* Ability Box */}
            <div className="pokemon-ability-box">
              <div className="pokemon-ability-title">
                <span className="ability-badge">ABILITY</span>
                <strong>{meta.abilityName}</strong>
              </div>
              <p className="pokemon-ability-desc">{meta.abilityDesc}</p>
            </div>

            {/* Attack / Moves */}
            <div className="pokemon-moves-box">
              <div className="pokemon-move-item">
                <div className="move-energy">
                  {meta.move1.energy.map((n, i) => (
                    <span key={i} className="energy-ball">
                      {n}
                    </span>
                  ))}
                  <span className="move-name">{meta.move1.name}</span>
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
                  <span className="move-name">{meta.move2.name}</span>
                </div>
                <span className="move-dmg">{meta.move2.dmg}</span>
              </div>
            </div>

            {/* Footer Stats: Weakness, Resistance, Retreat, Collector No */}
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

            {/* Collector Bar & Flip Hint */}
            <div className="pokemon-collector-bar">
              <span>{meta.collectorNo}</span>
              <span className="flip-prompt">
                <Sparkles size={13} className="inline mr-1" />
                Klik untuk Flip 🔄
              </span>
            </div>
          </div>
        </div>

        {/* ================= SISI BELAKANG (BACK POKEMON CARD) ================= */}
        <div className="pokemon-face pokemon-back">
          <div className="pokemon-back-frame">
            {/* Pokemon Back Header */}
            <div className="pokemon-back-top">
              <div className="tcg-logo-wrap">
                <span className="tcg-badge">ALLISA TCG · SPECIAL EDITION</span>
              </div>
              <span className="pokemon-type-pill" style={{ background: meta.badgeColor }}>
                {meta.typeIcon} {meta.type} Type
              </span>
            </div>

            {/* Title & Place */}
            <div className="pokemon-back-hero">
              <div className="back-emoji-circle">{exp.emoji}</div>
              <div>
                <h3 className="pokemon-back-title">{exp.role}</h3>
                <p className="pokemon-back-company">🏢 {exp.place}</p>
                <p className="pokemon-back-period">📅 {exp.period}</p>
              </div>
            </div>

            {/* Job Description */}
            <div className="pokemon-back-desc-box">
              <div className="box-title">📜 MISSION & RESPONSIBILITY</div>
              <p>{exp.description}</p>
            </div>

            {/* Highlights / Skills Learned */}
            <div className="pokemon-back-highlights">
              <div className="box-title">⚡ KEY ACHIEVEMENTS & SKILLS</div>
              <div className="highlights-tags">
                {exp.highlights.map((h, idx) => (
                  <span key={idx} className="highlight-tag">
                    ✓ {h}
                  </span>
                ))}
              </div>
            </div>

            {/* Documentation Button or Action */}
            <div className="pokemon-back-actions">
              {exp.photos && exp.photos.length > 0 ? (
                <button
                  type="button"
                  className="pokemon-doc-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPhotos(exp);
                  }}
                >
                  <Camera size={15} />
                  Lihat Dokumentasi Foto 📸
                </button>
              ) : (
                <div className="pokemon-verified-tag">
                  <Shield size={14} /> Terverifikasi dalam Rekam Karier
                </div>
              )}

              <button
                type="button"
                className="pokemon-flipback-btn"
                onClick={handleFlip}
                title="Kembali ke sisi depan kartu"
              >
                🔄 Flip Depan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

