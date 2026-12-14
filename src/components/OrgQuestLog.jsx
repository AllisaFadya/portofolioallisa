import React from "react";
import { useLanguage } from "../context/languageContext";
import { COMPONENT_TRANSLATIONS } from "../data/translations";
import {
  Wallet,
  Users,
  HeartHandshake,
  Calendar,
  ClipboardCheck,
  Tag,
  Check,
} from "lucide-react";

const ORG_BASE = [
  {
    id: "permitech",
    Icon: Wallet,
    color: "#f59e0b",
    bgLight: "#fffbeb",
  },
  {
    id: "paradoks",
    Icon: Users,
    color: "#3b82f6",
    bgLight: "#eff6ff",
  },
  {
    id: "pikr",
    Icon: HeartHandshake,
    color: "#10b981",
    bgLight: "#f0fdf4",
  },
];

export default function OrgQuestLog() {
  const { lang } = useLanguage();
  const orgT = (COMPONENT_TRANSLATIONS[lang] || COMPONENT_TRANSLATIONS.en).org;

  return (
    <div className="org-modern-showcase">
      <div className="org-cards-container">
        {ORG_BASE.map((base) => {
          const item = orgT.items[base.id];
          const IconComponent = base.Icon;
          return (
            <div
              key={base.id}
              className="org-feature-card"
              style={{
                "--accent-color": base.color,
                "--card-bg-light": base.bgLight,
              }}
            >
              {/* Top Color Accent Strip */}
              <div
                className="org-card-top-strip"
                style={{ background: base.color }}
              />

              {/* Row 1: Meta Bar (Badge + Date never collide) */}
              <div className="org-card-meta-bar">
                <span
                  className="org-badge-pill"
                  style={{
                    background: base.color,
                    color: "#111111",
                  }}
                >
                  {item.badgeText}
                </span>

                <span className="org-date-pill">
                  <Calendar size={11} />
                  <span>{item.period}</span>
                </span>
              </div>

              {/* Row 2: Icon + Role + Org Name */}
              <div className="org-card-header">
                <span
                  className="org-emoji-box"
                  style={{ borderColor: base.color, color: base.color }}
                >
                  <IconComponent size={22} strokeWidth={2.3} />
                </span>
                <div className="org-header-titles">
                  <div className="org-role-title">{item.role}</div>
                  <h3 className="org-name-heading">{item.org}</h3>
                </div>
              </div>

              {/* Divider */}
              <div className="org-card-divider" />

              {/* Key Contributions / Tasks */}
              <div className="org-responsibilities-box">
                <div className="org-section-label">
                  <ClipboardCheck size={14} style={{ color: base.color }} />
                  <span>{orgT.keyContributions}</span>
                </div>
                <ul className="org-tasks-list">
                  {item.tasks.map((task, i) => (
                    <li key={i} className="org-task-point">
                      <span
                        className="org-bullet-dot"
                        style={{ background: base.color }}
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Wrapper pinned cleanly to card footer */}
              <div className="org-card-bottom-wrap">
                <div className="org-tags-row">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="org-skill-tag"
                      style={{
                        borderColor: base.color,
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="org-card-footer">
                  <span className="org-category-label">
                    <Tag size={12} />
                    <span>{item.category}</span>
                  </span>
                  <span
                    className="org-cleared-stamp"
                    style={{
                      color: base.color,
                      borderColor: base.color,
                    }}
                  >
                    <Check size={12} strokeWidth={3} />
                    <span>{orgT.verified}</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
