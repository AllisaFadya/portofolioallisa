import React, { useEffect, useState } from "react";
import { Star, PawPrint, Heart, Footprints, BadgeCheck } from "lucide-react";
import { useLanguage } from "../context/languageContext";
import { COMPONENT_TRANSLATIONS } from "../data/translations";

const STORAGE_KEY = "allisa_portfolio_visits_v1";
const COUNTER_HIT_URL = "https://abacus.jasoncameron.dev/hit/allisafdy-portfolio/visits";
const CURRENT_YEAR = new Date().getFullYear();

// Module-level promise ensures StrictMode double-mounts or mode switches count once per page load
let pageVisitPromise = null;

function fetchOrIncrementVisits() {
  if (pageVisitPromise) return pageVisitPromise;

  pageVisitPromise = (async () => {
    const savedLocal = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10) || 0;

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 4000);
      const res = await fetch(COUNTER_HIT_URL, { signal: controller.signal });
      window.clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (typeof data?.value === "number" && data.value > 0) {
          localStorage.setItem(STORAGE_KEY, String(data.value));
          return data.value;
        }
      }
    } catch {
      // Offline or blocked: fall back to persistent local count
    }

    const nextLocal = savedLocal + 1;
    localStorage.setItem(STORAGE_KEY, String(nextLocal));
    return nextLocal;
  })();

  return pageVisitPromise;
}

export default function VisitorCounterFooter() {
  const { lang } = useLanguage();
  const footerT = (COMPONENT_TRANSLATIONS[lang] || COMPONENT_TRANSLATIONS.en).footer;
  const [visitCount, setVisitCount] = useState(() => {
    if (typeof window !== "undefined") {
      const cached = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
      return cached > 0 ? cached : null;
    }
    return null;
  });

  useEffect(() => {
    let mounted = true;
    fetchOrIncrementVisits().then((count) => {
      if (mounted && typeof count === "number") {
        setVisitCount(count);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const formattedDigits =
    visitCount !== null
      ? String(visitCount).padStart(4, "0").split("")
      : ["•", "•", "•", "•"];

  return (
    <footer className="kasukabe-visitor-footer" aria-label="Portfolio Footer & Visitor Counter">
      <div className="visitor-comic-card scroll-reveal-card card-revealed">
        {/* Corner Tag */}
        <span className="visitor-chocobi-tag inline-flex items-center gap-1.5" aria-hidden="true">
          <Star size={12} className="fill-yellow-300 text-yellow-300" />
          <span>{footerT.tag}</span>
        </span>

        <div className="visitor-card-inner">
          {/* Left: Mascot Badge & Greeting */}
          <div className="visitor-greeting-side">
            <div className="visitor-mascot-badge" aria-hidden="true">
              <PawPrint size={26} className="text-slate-900" strokeWidth={2.3} />
              <span className="visitor-mascot-heart">
                <Heart size={14} className="fill-red-500 text-black" />
              </span>
            </div>
            <div className="visitor-copy">
              <h3 className="visitor-title">
                {footerT.title}
              </h3>
              <p className="visitor-subtitle">
                {footerT.subtitle}
              </p>
            </div>
          </div>

          {/* Right: Retro Comic Digital Counter Tiles */}
          <div className="visitor-counter-side">
            <div className="visitor-digits-frame" role="status" aria-live="polite">
              <span className="visitor-digits-label inline-flex items-center gap-1">
                <Footprints size={13} />
                <span>{footerT.visitorsLabel}</span>
              </span>
              <div className="visitor-digits-row">
                {formattedDigits.map((digit, idx) => (
                  <span key={idx} className="visitor-digit-tile">
                    {digit}
                  </span>
                ))}
              </div>
            </div>

            {visitCount !== null && (
              <div className="visitor-you-pill">
                <BadgeCheck size={14} />
                <span>{footerT.youAreVisitor}</span>
                <strong>#{visitCount.toLocaleString()}</strong>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Credits Line */}
      <div className="visitor-bottom-credits">
        <span>© {CURRENT_YEAR} Allisa Fadya</span>
      </div>
    </footer>
  );
}
