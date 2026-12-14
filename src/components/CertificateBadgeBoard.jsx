import React, { useState } from "react";
import { useLanguage } from "../context/languageContext";
import { COMPONENT_TRANSLATIONS } from "../data/translations";
import {
  Pin,
  BarChart3,
  Palette,
  FileSpreadsheet,
  Database,
  Cloud,
  Check,
} from "lucide-react";

const CERTS = [
  {
    id: "data-analyst",
    title: "Intro to Data Analyst",
    issuer: "Coding Studio",
    Icon: BarChart3,
    color: "#6366f1",
    bgLight: "#e0e7ff",
    stampColor: "#4f46e5",
    type: "Online Course",
    skills: ["Data Analysis", "Python", "Statistics"],
  },
  {
    id: "uiux",
    title: "Short Class UI/UX Design",
    issuer: "MySkill",
    Icon: Palette,
    color: "#ec4899",
    bgLight: "#fce7f3",
    stampColor: "#db2777",
    type: "Short Course",
    skills: ["UI Design", "Figma", "Prototyping"],
  },
  {
    id: "msoffice",
    title: "Maximizing Ms. Office",
    issuer: "Perpustakaan UAD",
    Icon: FileSpreadsheet,
    color: "#f97316",
    bgLight: "#ffedd5",
    stampColor: "#ea580c",
    type: "Workshop",
    skills: ["Word", "Excel", "PowerPoint"],
  },
  {
    id: "revou",
    title: "Mini Course Data Analyst",
    issuer: "RevoU",
    Icon: Database,
    color: "#0ea5e9",
    bgLight: "#e0f2fe",
    stampColor: "#0284c7",
    type: "Mini Course",
    skills: ["Data Analysis", "SQL", "Visualization"],
  },
  {
    id: "aws",
    title: "Data and AI/ML Edition",
    issuer: "Amazon Web Service (AWS)",
    Icon: Cloud,
    color: "#f59e0b",
    bgLight: "#fef3c7",
    stampColor: "#d97706",
    type: "Cloud Badge",
    skills: ["Machine Learning", "AWS Cloud", "AI"],
  },
];

export default function CertificateBadgeBoard() {
  const { lang } = useLanguage();
  const certT = (COMPONENT_TRANSLATIONS[lang] || COMPONENT_TRANSLATIONS.en).cert;
  const [hovered, setHovered] = useState(null);

  return (
    <div className="cert-board-wrap">
      {/* Cork Board Effect */}
      <div className="cert-corkboard">
        <div className="cert-board-heading">
          <span className="inline-flex items-center gap-2">
            <Pin size={16} className="text-red-600" />
            <span>{certT.heading}</span>
          </span>
          <span className="cert-count-badge">{CERTS.length} {certT.earnedSuffix}</span>
        </div>

        <div className="cert-badges-grid">
          {CERTS.map((cert, idx) => {
            const IconComponent = cert.Icon;
            const localizedType = certT.types[cert.id] || cert.type;
            const localizedSkills = certT.skills[cert.id] || cert.skills;
            return (
              <div
                key={cert.id}
                className={`cert-badge-card ${hovered === cert.id ? "is-lifted" : ""}`}
                style={{
                  "--cert-color": cert.color,
                  "--cert-bg": cert.bgLight,
                  "--cert-stamp": cert.stampColor,
                  animationDelay: `${idx * 0.08}s`,
                  transform: `rotate(${(idx % 2 === 0 ? 1 : -1) * (1 + (idx % 3))}deg)`,
                }}
                onMouseEnter={() => setHovered(cert.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Pin */}
                <div className="cert-pin" style={{ background: cert.color }} />

                {/* Badge Content */}
                <div
                  className="cert-badge-inner"
                  style={{ background: cert.bgLight, borderColor: cert.color }}
                >
                  {/* Type tag */}
                  <div
                    className="cert-type-tag"
                    style={{ background: cert.color, color: "#fff" }}
                  >
                    {localizedType}
                  </div>

                  {/* Icon */}
                  <div
                    className="cert-icon-wrap"
                    style={{
                      borderColor: cert.color,
                      background: `${cert.color}22`,
                      color: cert.stampColor,
                    }}
                  >
                    <IconComponent size={26} strokeWidth={2.2} />
                  </div>

                  {/* Title & Issuer */}
                  <h3 className="cert-title" style={{ color: cert.stampColor }}>
                    {cert.title}
                  </h3>
                  <p className="cert-issuer">{cert.issuer}</p>

                  {/* Skills */}
                  <div className="cert-skills-row">
                    {localizedSkills.map((s) => (
                      <span
                        key={s}
                        className="cert-skill-tag"
                        style={{ borderColor: cert.color, color: cert.stampColor }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Stamp */}
                  <div
                    className="cert-verified-stamp inline-flex items-center gap-1"
                    style={{ borderColor: cert.stampColor, color: cert.stampColor }}
                  >
                    <span>{certT.verified}</span>
                    <Check size={12} strokeWidth={3} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
