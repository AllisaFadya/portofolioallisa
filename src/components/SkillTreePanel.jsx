import React, { useState } from "react";
import { useLanguage } from "../context/languageContext";
import { COMPONENT_TRANSLATIONS } from "../data/translations";
import {
  Smile,
  Wrench,
  Languages,
  Search,
  MessageSquare,
  SlidersHorizontal,
  Cpu,
  Clock,
  Handshake,
  PenTool,
  Compass,
  BarChart3,
  FileSpreadsheet,
  Code2,
  Layers,
  Database,
  Palette,
} from "lucide-react";

const SKILL_CATEGORIES = [
  {
    id: "soft",
    label: "Soft Skills",
    TabIcon: Smile,
    color: "#f59e0b",
    bgLight: "#fef3c7",
    borderColor: "#d97706",
    items: [
      { name: "Attention to Detail", Icon: Search },
      { name: "Communication & Interpersonal", Icon: MessageSquare },
      { name: "Adaptability & Fast Learning", Icon: SlidersHorizontal },
      { name: "Analytical & Problem Solving", Icon: Cpu },
      { name: "Discipline & Time Management", Icon: Clock },
      { name: "Individual & Team Work", Icon: Handshake },
      { name: "Creativity & Innovation", Icon: PenTool },
      { name: "Critical Thinking & Decision Making", Icon: Compass },
    ],
  },
  {
    id: "hard",
    label: "Hard Skills",
    TabIcon: Wrench,
    color: "#2929d9",
    bgLight: "#e0e7ff",
    borderColor: "#1e22ce",
    items: [
      {
        name: "Data Analysis & Reporting",
        Icon: BarChart3,
        tools: "Python · Google Colab · Power BI · Excel · Web Scraping · Pandas · NumPy · Tableau",
      },
      {
        name: "Administration & Reporting",
        Icon: FileSpreadsheet,
        tools: "MS Office · Google Workspace",
      },
      {
        name: "Programming Languages",
        Icon: Code2,
        tools: "HTML · CSS · JavaScript · TypeScript · PHP · Python · Java · SQL",
      },
      {
        name: "Frameworks & Libraries",
        Icon: Layers,
        tools: "Laravel · CodeIgniter · React.js · Next.js · Tailwind CSS",
      },
      {
        name: "Database Management",
        Icon: Database,
        tools: "MySQL · Firebase · SQLite",
      },
      {
        name: "Development Tools & Technologies",
        Icon: Wrench,
        tools: "Git · GitHub · VS Code · npm · REST API",
      },
      {
        name: "Design Tools",
        Icon: Palette,
        tools: "Figma · Canva · CapCut",
      },
    ],
  },
  {
    id: "language",
    label: "Languages",
    TabIcon: Languages,
    color: "#16a34a",
    bgLight: "#dcfce7",
    borderColor: "#15803d",
    items: [
      { name: "Bahasa Indonesia", level: "Native", bar: 100, code: "ID" },
      { name: "English", level: "Professional", bar: 85, code: "EN" },
      { name: "Korean", level: "Elementary", bar: 50, code: "KR" },
    ],
  },
];

export default function SkillTreePanel() {
  const { lang } = useLanguage();
  const skillT = (COMPONENT_TRANSLATIONS[lang] || COMPONENT_TRANSLATIONS.en).skills;
  const [activeTab, setActiveTab] = useState("soft");

  const activeCategory = SKILL_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <div className="skill-tree-panel">
      {/* Tab Navigation */}
      <div className="skill-tree-tabs">
        {SKILL_CATEGORIES.map((cat) => {
          const TabIcon = cat.TabIcon;
          return (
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
              <span className="skill-tab-icon inline-flex items-center">
                <TabIcon size={16} strokeWidth={2.3} />
              </span>
              <span>{skillT.tabs[cat.id] || cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Panel Body */}
      <div
        className="skill-tree-body"
        style={{
          borderColor: activeCategory.borderColor,
          borderTopColor: activeCategory.color,
        }}
      >
        {/* Soft Skills */}
        {activeTab === "soft" && (
          <div className="soft-skills-grid">
            {activeCategory.items.map((item, i) => {
              const ItemIcon = item.Icon;
              return (
                <div
                  key={i}
                  className="soft-skill-bubble"
                  style={{
                    background: activeCategory.bgLight,
                    borderColor: activeCategory.borderColor,
                    animationDelay: `${i * 0.07}s`,
                  }}
                >
                  <span
                    className="soft-skill-emoji inline-flex items-center"
                    style={{ color: activeCategory.borderColor }}
                  >
                    <ItemIcon size={15} strokeWidth={2.4} />
                  </span>
                  <span className="soft-skill-name">{skillT.softItems[i] || item.name}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Hard Skills */}
        {activeTab === "hard" && (
          <div className="hard-skills-list">
            {activeCategory.items.map((item, i) => {
              const ItemIcon = item.Icon;
              return (
                <div
                  key={i}
                  className="hard-skill-row"
                  style={{
                    background: activeCategory.bgLight,
                    borderLeftColor: activeCategory.color,
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <span
                    className="hard-skill-emoji inline-flex items-center justify-center p-1.5 rounded-lg bg-white border-2 border-black"
                    style={{ color: activeCategory.color }}
                  >
                    <ItemIcon size={19} strokeWidth={2.3} />
                  </span>
                  <div className="hard-skill-info">
                    <div
                      className="hard-skill-name"
                      style={{ color: activeCategory.borderColor }}
                    >
                      {skillT.hardItems[i] || item.name}
                    </div>
                    {item.tools && (
                      <div className="hard-skill-tools">{item.tools}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Languages */}
        {activeTab === "language" && (
          <div className="lang-skills-list">
            {activeCategory.items.map((item, i) => {
              const localizedLang = skillT.langItems[i] || item;
              return (
                <div
                  key={i}
                  className="lang-skill-item"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <div className="lang-header-row">
                    <span
                      className="inline-flex items-center justify-center w-8 h-6 rounded-md border-2 border-black text-xs font-black bg-white"
                      style={{ color: activeCategory.borderColor }}
                    >
                      {item.code}
                    </span>
                    <span
                      className="lang-name"
                      style={{ color: activeCategory.borderColor }}
                    >
                      {localizedLang.name}
                    </span>
                    <span
                      className="lang-level-badge"
                      style={{
                        background: activeCategory.color,
                        color: "#fff",
                      }}
                    >
                      {localizedLang.level}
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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
