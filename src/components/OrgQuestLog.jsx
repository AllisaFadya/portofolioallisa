import React from "react";

const ORG_ACTIVITIES = [
  {
    id: "permitech",
    emoji: "💰",
    role: "Treasurer / Finance Lead",
    org: "National Seminar PERMITECH 2021",
    category: "Finance & Operations",
    period: "October 2021",
    color: "#f59e0b",
    bgLight: "#fffbeb",
    darkBg: "#292010",
    badgeText: "★ LEADERSHIP MISSION",
    tasks: [
      "Structured and managed the comprehensive event budget, ensuring optimal fund allocation across all committee divisions.",
      "Negotiated with external vendors and partners to secure competitive pricing while maintaining high cost efficiency.",
      "Supervised financial bookkeeping and authored transparency accountability reports adhering to institutional standards.",
      "Coordinated with the committee chair and departmental leads to fulfill all operational needs right on schedule.",
    ],
    tags: ["Budget Management", "Vendor Negotiation", "Financial Reporting", "Team Coordination"],
  },
  {
    id: "paradoks",
    emoji: "🎯",
    role: "Student Mentor & Facilitator",
    org: "Paradoks HMITIF 2021",
    category: "Mentorship & Leadership",
    period: "October 2021",
    color: "#3b82f6",
    bgLight: "#eff6ff",
    darkBg: "#0f2038",
    badgeText: "★ STUDENT ORIENTATION",
    tasks: [
      "Actively contributed to organizing and executing basic leadership development training for incoming informatics freshmen.",
      "Managed participant registration workflows, program scheduling, and logistical resources throughout the multi-day event.",
      "Facilitated small group discussions and provided constructive peer mentorship in every leadership training module.",
    ],
    tags: ["Student Mentorship", "Event Logistics", "Leadership Training", "Facilitation"],
  },
  {
    id: "pikr",
    emoji: "🌱",
    role: "Program & Activity Coordinator",
    org: "Youth Information & Counseling Center (PIK-R)",
    category: "Community & Counseling",
    period: "June 2017 – August 2019",
    color: "#10b981",
    bgLight: "#f0fdf4",
    darkBg: "#0e2d1d",
    badgeText: "★ 2 YEARS DEDICATION",
    tasks: [
      "Coordinated community-wide educational seminars and campaigns on adolescent health, wellbeing, and future life planning.",
      "Collaborated directly with BKKBN (National Population & Family Planning Agency) in planning and executing outreach initiatives.",
      "Delivered peer-to-peer counseling and emotional guidance for teenagers navigating personal and developmental challenges.",
    ],
    tags: ["Youth Counseling", "BKKBN Collaboration", "Community Outreach", "Program Coordination"],
  },
];

export default function OrgQuestLog() {
  return (
    <div className="org-modern-showcase">
      <div className="org-cards-container">
        {ORG_ACTIVITIES.map((item) => (
          <div
            key={item.id}
            className="org-feature-card"
            style={{
              "--accent-color": item.color,
              "--card-bg-light": item.bgLight,
            }}
          >
            {/* Top Color Accent Strip */}
            <div
              className="org-card-top-strip"
              style={{ background: item.color }}
            />

            {/* Card Header */}
            <div className="org-card-header">
              <div className="org-header-left">
                <span className="org-emoji-box" style={{ borderColor: item.color }}>
                  {item.emoji}
                </span>
                <div>
                  <span
                    className="org-badge-pill"
                    style={{
                      background: item.color,
                      color: "#111",
                    }}
                  >
                    {item.badgeText}
                  </span>
                  <div className="org-role-title">{item.role}</div>
                </div>
              </div>

              <span className="org-date-pill">
                📅 {item.period}
              </span>
            </div>

            {/* Organization Name */}
            <h3 className="org-name-heading">
              {item.org}
            </h3>

            {/* Divider */}
            <div className="org-card-divider" />

            {/* Key Contributions / Tasks */}
            <div className="org-responsibilities-box">
              <div className="org-section-label">
                ✨ KEY CONTRIBUTIONS & RESPONSIBILITIES
              </div>
              <ul className="org-tasks-list">
                {item.tasks.map((task, i) => (
                  <li key={i} className="org-task-point">
                    <span
                      className="org-bullet-dot"
                      style={{ background: item.color }}
                    />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Competency Tags */}
            <div className="org-tags-row">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="org-skill-tag"
                  style={{
                    borderColor: item.color,
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Stamp Footer */}
            <div className="org-card-footer">
              <span className="org-category-label">
                🏷️ {item.category}
              </span>
              <span
                className="org-cleared-stamp"
                style={{
                  color: item.color,
                  borderColor: item.color,
                }}
              >
                ✓ VERIFIED MISSION
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
