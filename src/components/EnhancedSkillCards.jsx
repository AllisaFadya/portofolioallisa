import React, { useState } from "react";
import { createPortal } from "react-dom";
import { playPokemonFlipSound, playClickSound } from "../utils/audio";
import { Sparkles, Zap, CheckCircle } from "lucide-react";

export default function EnhancedSkillCards({ skillSets, soundEnabled = true }) {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [sparklingId, setSparklingId] = useState(null);

  const handleCardClick = (skill) => {
    playPokemonFlipSound(!soundEnabled);
    setSparklingId(skill.id);
    setTimeout(() => setSparklingId(null), 800);
    setSelectedSkill(skill);
  };

  const handleCloseModal = () => {
    playClickSound(!soundEnabled);
    setSelectedSkill(null);
  };

  return (
    <>
      <div className="enhanced-skills-grid">
        {skillSets.map((skill, index) => {
          const isSparkling = sparklingId === skill.id;
          return (
            <div
              key={skill.id}
              className={`enhanced-skill-card scroll-reveal-card card-revealed tone-${skill.tone} ${
                isSparkling ? "has-sparkles" : ""
              }`}
              style={{ "--card-index": index }}
              onClick={() => handleCardClick(skill)}
              role="button"
              tabIndex={0}
              aria-label={`Skill card: ${skill.title}. Click to view full details.`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCardClick(skill);
                }
              }}
            >
              {/* Bling Bling Sparkles Overlay on Click */}
              {isSparkling && (
                <div className="pokemon-sparkles-overlay" aria-hidden="true">
                  <span className="sparkle s1">✨</span>
                  <span className="sparkle s2">🌟</span>
                  <span className="sparkle s3">⭐</span>
                  <span className="sparkle s4">✨</span>
                </div>
              )}

              <div className="skill-card-front-content">
                {/* Character Header Badge */}
                <div className="skill-char-header">
                  <span className="skill-char-tag">{skill.character}</span>
                  <span className="skill-rank-badge">RANK S</span>
                </div>

                {/* Character Big Avatar Stage */}
                <div className="skill-char-avatar-stage">
                  <div className="skill-char-glow-ring" />
                  <span className="skill-char-emoji">{skill.avatar}</span>
                </div>

                {/* Title */}
                <h3 className="skill-3d-title">{skill.title}</h3>

                {/* Animated Power Bar */}
                <div className="skill-power-bar-wrap">
                  <div className="flex justify-between items-center text-xs font-bold mb-1">
                    <span className="text-gray-700 dark:text-gray-200 flex items-center gap-1">
                      <Zap size={13} className="text-amber-500 fill-amber-500" />
                      MASTERY POWER
                    </span>
                    <span className="text-black dark:text-yellow-300 font-extrabold">{skill.power}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.power}%` }}
                    />
                  </div>
                </div>

                {/* Tech Chips */}
                <div className="skill-chips-preview">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="skill-pill-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Modal Open Prompt */}
                <div className="skill-flip-prompt">
                  <Sparkles size={13} className="inline mr-1 text-amber-500 animate-spin" />
                  <span>Click for Full Dossier 🔍</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= SKILL FULL DETAIL MODAL POPUP ================= */}
      {selectedSkill && typeof document !== "undefined" && createPortal(
        <div
          className="modal-backdrop skill-modal-backdrop"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
        >
          <div
            className={`modal skill-modal-content tone-${selectedSkill.tone}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="close-btn"
              onClick={handleCloseModal}
              title="Close Modal"
              aria-label="Close"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="skill-char-tag text-xs font-bold px-3 py-1 bg-yellow-300 text-black border border-black rounded-full shadow-[2px_2px_0_#000]">
                {selectedSkill.character}
              </span>
              <span className="bg-red-500 text-white font-extrabold text-xs px-2.5 py-0.5 rounded-full border border-black">
                RANK S MASTER
              </span>
            </div>

            {/* Avatar & Title Row */}
            <div className="flex items-center gap-4 my-3 p-3 bg-black/5 dark:bg-white/5 rounded-2xl border-2 border-black">
              <div className="w-16 h-16 rounded-2xl bg-amber-200 border-2 border-black flex items-center justify-center text-3xl shadow-[3px_3px_0_#000] shrink-0">
                {selectedSkill.avatar}
              </div>
              <div>
                <h3 id="skill-modal-title" className="font-comic text-2xl text-blue-900 dark:text-blue-300">
                  {selectedSkill.title}
                </h3>
                <span className="text-xs font-bold text-gray-600 dark:text-gray-300">
                  Kasukabe Defense Force Specialization
                </span>
              </div>
            </div>

            {/* Mastery Power Gauge */}
            <div className="my-4 p-3 bg-amber-50 dark:bg-slate-800 border-2 border-black rounded-xl">
              <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                <span className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Zap size={14} className="text-amber-500 fill-amber-500" />
                  ENGINEERING MASTERY INDEX
                </span>
                <span className="text-black dark:text-amber-300 font-extrabold text-sm">
                  {selectedSkill.power} / 100 PTS
                </span>
              </div>
              <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full border border-black overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-red-500 transition-all duration-700"
                  style={{ width: `${selectedSkill.power}%` }}
                />
              </div>
            </div>

            {/* Overview & Philosophy */}
            <div className="my-3 p-4 bg-amber-50 dark:bg-slate-800 border-2 border-black rounded-xl shadow-[2px_2px_0_#000]">
              <h4 className="font-bold text-xs uppercase tracking-wide text-blue-900 dark:text-yellow-300 mb-1.5">
                Core Philosophy & Approach
              </h4>
              <p className="text-sm text-slate-950 dark:text-slate-100 leading-relaxed font-bold">
                {selectedSkill.desc}
              </p>
            </div>

            {/* Key Technical Competencies */}
            <div className="my-4">
              <h4 className="font-bold text-xs uppercase tracking-wide text-gray-700 dark:text-gray-300 mb-2">
                Proven Competencies & Technologies
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {selectedSkill.tags.map((tag) => (
                  <div
                    key={tag}
                    className="p-2.5 bg-yellow-100 dark:bg-slate-700 text-black dark:text-white border-2 border-black rounded-lg text-xs font-bold flex items-center gap-2 shadow-[2px_2px_0_#000]"
                  >
                    <CheckCircle size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action / Dismiss Button */}
            <div className="pt-3 border-t-2 border-black/10 flex justify-end">
              <button
                type="button"
                className="btn btn-chocobi w-full sm:w-auto"
                onClick={handleCloseModal}
              >
                Done Exploring ✨
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
