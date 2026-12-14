import React, { useState, useEffect, useRef } from "react";
import { playClickSound, playCarHornSound } from "../utils/audio";
import { useLanguage } from "../context/languageContext";
import { COMPONENT_TRANSLATIONS } from "../data/translations";
import {
  Calendar,
  Building2,
  CheckCircle2,
  MapPin,
  Megaphone,
  Stethoscope,
  MessageSquare,
  BarChart3,
  GraduationCap,
  PenTool,
  Briefcase,
  Compass,
} from "lucide-react";

const EXP_ICON_MAP = {
  itm: Stethoscope,
  shopee: MessageSquare,
  freelance: BarChart3,
  bimawa: GraduationCap,
  diskominfo: Building2,
  jayadigital: PenTool,
};

export default function CareerJourneyRoad({
  experiences,
  onOpenPhotos,
  soundEnabled = true,
}) {
  const { lang } = useLanguage();
  const roadT = (COMPONENT_TRANSLATIONS[lang] || COMPONENT_TRANSLATIONS.en).road;
  const [honking, setHonking] = useState(false);
  const [carTranslateY, setCarTranslateY] = useState(0);
  const roadTimelineRef = useRef(null);

  const handleHonk = () => {
    setHonking(true);
    playCarHornSound(!soundEnabled);
    setTimeout(() => setHonking(false), 600);
  };

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("experience") || roadTimelineRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const startOffset = windowHeight * 0.6;
      const endOffset = windowHeight * 0.2;
      const totalScrollableDistance = rect.height + startOffset - endOffset;
      const scrolled = startOffset - rect.top;

      const progress = Math.max(0, Math.min(1, scrolled / totalScrollableDistance));

      const roadEl = roadTimelineRef.current;
      const roadHeight = roadEl ? roadEl.offsetHeight : rect.height;
      const maxCarDistance = Math.max(0, roadHeight - 80);

      setCarTranslateY(progress * maxCarDistance);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="career-road-container">
      {/* Top Road Sign / Banner */}
      <div className="road-sign-banner">
        <div className="road-sign-post">
          <span className="road-sign-text inline-flex items-center gap-2">
            <Compass size={16} />
            <span>{roadT.banner}</span>
          </span>
        </div>
      </div>

      {/* Road Track with Milestones & Scroll-Tracking Shinchan Car */}
      <div className="road-timeline-line" ref={roadTimelineRef}>
        {/* Animated Traveling Shinchan Car following scroll */}
        <div
          className="traveling-shinchan-car"
          style={{
            transform: `translate(-50%, ${carTranslateY}px)`,
          }}
        >
          <div
            className={`shinchan-car-vehicle ${honking ? "is-honking" : ""}`}
            onClick={handleHonk}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleHonk();
              }
            }}
            title={roadT.hornTitle}
            role="button"
            tabIndex={0}
          >
            <div className="car-body-wrap">
              <svg
                width="120"
                height="60"
                viewBox="0 0 130 65"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shinchan-car-svg"
              >
                {/* Car Body Red */}
                <rect x="18" y="22" width="94" height="26" rx="10" fill="#ED1C24" stroke="#000" strokeWidth="3" />
                {/* Cabin Yellow / Top */}
                <path
                  d="M36 22 L48 8 L82 8 L94 22 Z"
                  fill="#FFDA58"
                  stroke="#000"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                {/* Windows */}
                <path d="M50 12 L70 12 L70 20 L44 20 Z" fill="#C7F0FF" stroke="#000" strokeWidth="2" />
                <path d="M74 12 L84 12 L90 20 L74 20 Z" fill="#C7F0FF" stroke="#000" strokeWidth="2" />
                {/* Shinchan Head */}
                <circle cx="58" cy="16" r="5" fill="#FFC9A2" stroke="#000" strokeWidth="1.5" />
                <ellipse cx="58" cy="13" rx="5" ry="3" fill="#000" />
                {/* Shiro in passenger seat */}
                <circle cx="78" cy="16" r="4.5" fill="#FFF" stroke="#000" strokeWidth="1.5" />
                <ellipse cx="76" cy="15" rx="1" ry="1.5" fill="#000" />
                {/* Headlights */}
                <ellipse cx="112" cy="30" rx="4" ry="5" fill="#FFF385" stroke="#000" strokeWidth="2" />
                {/* Wheels */}
                <g className="car-wheel wheel-left">
                  <circle cx="38" cy="48" r="11" fill="#222" stroke="#000" strokeWidth="3" />
                  <circle cx="38" cy="48" r="5" fill="#FFDA58" stroke="#000" strokeWidth="2" />
                </g>
                <g className="car-wheel wheel-right">
                  <circle cx="92" cy="48" r="11" fill="#222" stroke="#000" strokeWidth="3" />
                  <circle cx="92" cy="48" r="5" fill="#FFDA58" stroke="#000" strokeWidth="2" />
                </g>
                {/* Front Bumper */}
                <rect x="110" y="38" width="8" height="6" rx="2" fill="#888" stroke="#000" strokeWidth="2" />
              </svg>
              {/* Exhaust puff */}
              <div className="exhaust-cloud" aria-hidden="true">
                <span>💨</span>
              </div>
              {/* Speech bubble / Horn Button */}
              <div className="shinchan-speech-bubble">
                <Megaphone size={13} className="shinchan-horn-icon" aria-hidden="true" />
                <span>{honking ? roadT.hornHonking : roadT.hornIdle}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Milestones List */}
        {experiences.map((exp, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={exp.id}
              className={`road-milestone-item scroll-reveal-card ${isEven ? "milestone-left" : "milestone-right"
                }`}
              style={{ "--card-index": index }}
            >
              {/* Bus Stop Sign on the Road Center */}
              <div className="road-station-pin">
                <div className="station-pole" />
                <div className="station-circle">
                  {(() => {
                    const StationIcon = EXP_ICON_MAP[exp.id] || Briefcase;
                    return <StationIcon size={20} strokeWidth={2.3} />;
                  })()}
                </div>
                <div className="station-num">{roadT.stopPrefix}{index + 1}</div>
              </div>

              {/* Station Milestone Content Card */}
              <article className="road-station-card">
                <div className="station-card-header">
                  <div className="flex items-center gap-2">
                    <span className="station-badge">
                      <MapPin size={12} className="inline mr-1 text-red-600" />
                      {roadT.busStopPrefix}{index + 1}
                    </span>
                    <span className="station-period-pill">
                      <Calendar size={12} className="inline mr-1" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <h3 className="station-role-title">{exp.role}</h3>
                <div className="station-company-name">
                  <Building2 size={14} className="inline mr-1.5 text-blue-600" />
                  <strong>{exp.place}</strong>
                </div>

                {/* Mission Description */}
                <div className="station-comic-bubble">
                  <p>{exp.description}</p>
                </div>

                {/* Highlights Checklist */}
                {exp.highlights && exp.highlights.length > 0 && (
                  <div className="station-highlights-grid">
                    {exp.highlights.map((item, idx) => (
                      <div key={idx} className="station-highlight-pill">
                        <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Documentation Photo Button */}
                {exp.photos && exp.photos.length > 0 && (
                  <div className="mt-4 pt-3 border-t-2 border-black/10">
                    <button
                      type="button"
                      className="btn btn-chocobi station-doc-btn"
                      onClick={() => {
                        playClickSound(!soundEnabled);
                        onOpenPhotos(exp);
                      }}
                    >
                      <span>{roadT.viewPhoto}</span>
                    </button>
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
