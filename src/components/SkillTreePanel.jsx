import React, { useState } from "react";

const SKILL_CATEGORIES = [
  {
    id: "soft",
    label: "Soft Skills",
    icon: "🌟",
    color: "#f59e0b",
    bgLight: "#fef3c7",
    borderColor: "#d97706",
    items: [
      { name: "Attention to Detail", emoji: "🔍" },
      { name: "Communication & Interpersonal", emoji: "💬" },
      { name: "Adaptability & Fast Learning", emoji: "⚡" },
      { name: "Analytical & Problem Solving", emoji: "🧩" },
      { name: "Discipline & Time Management", emoji: "⏱️" },
      { name: "Individual & Team Work", emoji: "🤝" },
      { name: "Creativity & Innovation", emoji: "💡" },
      { name: "Critical Thinking & Decision Making", emoji: "🎯" },
    ],
  },
  {
    id: "hard",
    label: "Hard Skills",
    icon: "⚙️",
    color: "#2929d9",
    bgLight: "#e0e7ff",
    borderColor: "#1e22ce",
    items: [
      {
        name: "Data Analysis & Reporting",
        emoji: "📊",
        tools: "Python · Google Colab · Power BI · Excel · Web Scraping · Pandas · NumPy · Tableau"
      },
      {
        name: "Administration & Reporting",
        emoji: "📄",
        tools: "MS Office · Google Workspace"
      },
      {
        name: "Programming Languages",
        emoji: "💻",
        tools: "HTML · CSS · JavaScript · TypeScript · PHP · Python · Java · SQL"
      },
      {
        name: "Frameworks & Libraries",
        emoji: "🎨",
        tools: "Laravel · CodeIgniter · React.js · Next.js · Tailwind CSS"
      },
      {
        name: "Database Management",
        emoji: "🗄️",
        tools: "MySQL · Firebase · SQLite"
      },
      {
        name: "Development Tools & Technologies",
        emoji: "🔧",
        tools: "Git · GitHub · VS Code · npm · REST API"
      },
      {
        name: "Design Tools",
        emoji: "🎨",
        tools: "Figma · Canva · CapCut"
      },

    ],
  },
  {
    id: "language",
    label: "Languages",
    icon: "🌐",
    color: "#16a34a",
    bgLight: "#dcfce7",
    borderColor: "#15803d",
    items: [
      { name: "Bahasa Indonesia", level: "Native", bar: 100, emoji: "🇮🇩" },
      { name: "English", level: "Professional", bar: 85, emoji: "🇬🇧" },
      { name: "Korean", level: "Elementary", bar: 50, emoji: "🇬🇧" },
    ],
  },
];

export default function SkillTreePanel() {
  const [activeTab, setActiveTab] = useState("soft");

  const activeCategory = SKILL_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <div className="skill-tree-panel">
      {/* Tab Navigation */}
      <div className="skill-tree-tabs">
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`skill-tree-tab ${activeTab === cat.id ? "active" : ""}`}
            style={
              activeTab === cat.id
                ? {
                  background: cat.color,
                  color: "#fff",
                  borderColor: cat.borderColor,
                  boxShadow: `3px 3px 0 ${cat.borderColor}`,
                }
                : {}
            }
            onClick={() => setActiveTab(cat.id)}
          >
            <span className="skill-tab-icon">{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Panel Body */}
      <div
        className="skill-tree-body"
        style={{
          borderColor: activeCategory.borderColor,
          borderTopColor: activeCategory.color,
        }}
      >
        {/* Soft Skills: Hexagonal bubble grid */}
        {activeTab === "soft" && (
          <div className="soft-skills-grid">
            {activeCategory.items.map((item, i) => (
              <div
                key={i}
                className="soft-skill-bubble"
                style={{
                  background: activeCategory.bgLight,
                  borderColor: activeCategory.borderColor,
                  animationDelay: `${i * 0.07}s`,
                }}
              >
                <span className="soft-skill-emoji">{item.emoji}</span>
                <span className="soft-skill-name">{item.name}</span>
              </div>
            ))}
          </div>
        )}

        {/* Hard Skills: Tool cards with detail */}
        {activeTab === "hard" && (
          <div className="hard-skills-list">
            {activeCategory.items.map((item, i) => (
              <div
                key={i}
                className="hard-skill-row"
                style={{
                  background: activeCategory.bgLight,
                  borderLeftColor: activeCategory.color,
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                <span className="hard-skill-emoji">{item.emoji}</span>
                <div className="hard-skill-info">
                  <div
                    className="hard-skill-name"
                    style={{ color: activeCategory.borderColor }}
                  >
                    {item.name}
                  </div>
                  {item.tools && (
                    <div className="hard-skill-tools">{item.tools}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Languages: Progress bars */}
        {activeTab === "language" && (
          <div className="lang-skills-list">
            {activeCategory.items.map((item, i) => (
              <div
                key={i}
                className="lang-skill-item"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="lang-header-row">
                  <span className="lang-flag-emoji">{item.emoji}</span>
                  <span
                    className="lang-name"
                    style={{ color: activeCategory.borderColor }}
                  >
                    {item.name}
                  </span>
                  <span
                    className="lang-level-badge"
                    style={{
                      background: activeCategory.color,
                      color: "#fff",
                    }}
                  >
                    {item.level}
                  </span>
                </div>
                <div className="lang-bar-track">
                  <div
                    className="lang-bar-fill"
                    style={{
                      width: `${item.bar}%`,
                      background: `linear-gradient(90deg, ${activeCategory.color}, ${activeCategory.borderColor})`,
                    }}
                  />
                </div>
                <div
                  className="lang-bar-pct"
                  style={{ color: activeCategory.borderColor }}
                >
                  {item.bar}%
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
