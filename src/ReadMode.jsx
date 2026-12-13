import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  experiences,
  projects,
  PAJAMA_SHAPES,
} from "./data/portfolio";
import PokemonProjectCard from "./components/PokemonProjectCard";
import CareerJourneyRoad from "./components/CareerJourneyRoad";
import GithubIcon from "./components/GithubIcon";
import { playClickSound } from "./utils/audio";
import OrgQuestLog from "./components/OrgQuestLog";
import CertificateBadgeBoard from "./components/CertificateBadgeBoard";
import SkillTreePanel from "./components/SkillTreePanel";
import VisitorCounterFooter from "./components/VisitorCounterFooter";
import "./ReadMode.css";
import {
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Send,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  X,
  Home,
  User,
  Compass,
  FolderKanban,
  Users,
  Award,
  Code2,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Quote,
  BarChart3,
  Database,
  Palette,
  MessageSquare,
  SlidersHorizontal,
  BookOpen,
  Layers,
  Laptop,
  FileText,
  Stethoscope,
  FolderOpen,
  Star,
  ArrowDown,
  Eye,
  Camera,
  Globe,
  Building2,
  Wallet,
  Search,
  Activity,
  Monitor,
} from "lucide-react";

const PROJECT_MODAL_ICONS = {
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

/* --- Social Icons as pure inline SVGs (v1.65 safe) --- */
function LinkedInSvg({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramSvg({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function MailSvg({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function SunSvg({ size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonSvg({ size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

/* --- Shinchan Pajama Pattern Background --- */
function PajamaBackground() {
  return (
    <div className="pajama-bg" aria-hidden="true">
      {PAJAMA_SHAPES.map((item, idx) => (
        <div
          key={idx}
          className="pajama-shape"
          style={{
            top: item.top,
            left: item.left,
            transform: `rotate(${item.rot}deg)`,
          }}
        >
          {item.type === "circle" && (
            <svg width="68" height="68" viewBox="0 0 70 70">
              <path
                d="M35,6 C53,5 64,18 64,35 C64,53 51,64 35,64 C18,64 6,52 6,35 C6,17 19,7 35,6 Z"
                fill="#76E05B"
                stroke="#1E1E1E"
                strokeWidth="3"
              />
            </svg>
          )}
          {item.type === "square" && (
            <svg width="68" height="68" viewBox="0 0 70 70">
              <path
                d="M14,12 L57,14 C60,14 61,16 60,19 L56,57 C55,59 53,60 50,60 L12,56 C10,55 9,53 10,50 L12,15 C12,13 13,12 14,12 Z"
                fill="#FFDA58"
                stroke="#1E1E1E"
                strokeWidth="3"
              />
            </svg>
          )}
          {item.type === "triangle" && (
            <svg width="72" height="72" viewBox="0 0 70 70">
              <path
                d="M34,8 L63,56 C64,58 63,60 60,60 L10,57 C7,57 6,55 8,52 L31,9 C32,7 33,7 34,8 Z"
                fill="#FA5C5C"
                stroke="#1E1E1E"
                strokeWidth="3"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

// 6 Slides Navigation metadata (Education removed, About Me added)
const SLIDES = [
  { id: "home", num: "01", label: "Intro" },
  { id: "about", num: "02", label: "About Me" },
  { id: "experience", num: "03", label: "Career Road" },
  { id: "projects", num: "04", label: "Projects" },
  { id: "organizations", num: "05", label: "Organizations" },
  { id: "certificates", num: "06", label: "Certificates" },
  { id: "skillstree", num: "07", label: "Skills & Lang" },
  { id: "contact", num: "08", label: "Contact" },
];

const TYPEWRITER_PHRASES = [
  "Web Developer & Data Analyst",
  "Laravel & PHP",
  "React & Modern UI Builder",
  "Python & R Data Modeler",
];

export default function ReadMode() {
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0);

  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSlide, setActiveSlide] = useState("home");
  const [navVisible, setNavVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef(null);
  const scrollTimeoutRef = useRef(null);
  const navVisibleRef = useRef(true);
  const mobileMenuOpenRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const accumDeltaRef = useRef(0);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("allisa_theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  // Hero Photo Toggle (every 5 seconds)
  const [heroPhotoIdx, setHeroPhotoIdx] = useState(0);
  const HERO_PHOTOS = ["/photo/all1.jpeg", "/photo/all2.jpeg"];

  // Typewriter effect state
  const [typewriterText, setTypewriterText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const toastTimer = useRef(null);

  // Sync Dark Mode to DOM & localStorage
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.body.classList.add("dark");
      localStorage.setItem("allisa_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
      localStorage.setItem("allisa_theme", "light");
    }
  }, [darkMode]);

  // Hero photo auto-switching every 5 seconds
  useEffect(() => {
    const photoTimer = setInterval(() => {
      setHeroPhotoIdx((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(photoTimer);
  }, []);

  // Typewriter hook logic
  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx % TYPEWRITER_PHRASES.length];
    let timer;

    if (!isDeleting && typewriterText === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && typewriterText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIdx((prev) => prev + 1);
      }, 300);
    } else {
      timer = setTimeout(
        () => {
          setTypewriterText((prev) =>
            isDeleting
              ? currentPhrase.substring(0, prev.length - 1)
              : currentPhrase.substring(0, prev.length + 1)
          );
        },
        isDeleting ? 45 : 85
      );
    }

    return () => clearTimeout(timer);
  }, [typewriterText, isDeleting, phraseIdx]);

  // Keyboard shortcut: Escape to close lightbox or modals
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (lightboxImg) {
          setLightboxImg(null);
        } else if (selectedProject) {
          setSelectedProject(null);
        } else if (selectedExperience) {
          setSelectedExperience(null);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxImg, selectedProject, selectedExperience]);

  // Project Filter list
  const visibleProjects = useMemo(
    () => projects.filter((p) => filter === "all" || p.group === filter),
    [filter]
  );

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2800);
  };

  // Keep refs synced without tearing down scroll/observer effects
  useEffect(() => {
    mobileMenuOpenRef.current = mobileMenuOpen;
    if (mobileMenuOpen && !navVisibleRef.current) {
      navVisibleRef.current = true;
      setNavVisible(true);
    }
  }, [mobileMenuOpen]);

  // Scroll Progress, Smooth Anti-Jitter Auto-Hide Header on Scroll / Show on Idle, and Section Observer
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const showNav = () => {
      accumDeltaRef.current = 0;
      if (!navVisibleRef.current) {
        navVisibleRef.current = true;
        setNavVisible(true);
      }
    };

    const hideNav = () => {
      if (navVisibleRef.current) {
        navVisibleRef.current = false;
        setNavVisible(false);
      }
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0 && progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.min(100, Math.max(0, (scrollY / totalScroll) * 100))}%`;
      }

      const delta = Math.abs(scrollY - lastScrollYRef.current);
      lastScrollYRef.current = scrollY;

      if (scrollY <= 80 || mobileMenuOpenRef.current) {
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
          scrollTimeoutRef.current = null;
        }
        showNav();
        return;
      }

      // Accumulate real scroll distance so tiny 1-3px inertia tail frames at stop don't re-hide header
      accumDeltaRef.current += delta;

      if (navVisibleRef.current) {
        if (accumDeltaRef.current >= 18) {
          hideNav();
        }
      }

      // Reset idle timer while scrolling; only show once scrolling truly stops (420ms)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        showNav();
      }, 420);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Section Observer for slide indicator
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slideId = entry.target.getAttribute("id");
            if (slideId) setActiveSlide(slideId);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -15% 0px" }
    );

    document.querySelectorAll(".ppt-slide-section").forEach((s) => {
      sectionObserver.observe(s);
    });

    // Staggered Card Reveal Observer
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("card-revealed");
            // Unobserve once revealed so it never resets or disappears on re-render / interaction
            cardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    const cards = document.querySelectorAll(".scroll-reveal-card");
    cards.forEach((card) => {
      // If already revealed previously, keep it permanently revealed
      if (card.classList.contains("card-revealed")) {
        return;
      }
      cardObserver.observe(card);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      sectionObserver.disconnect();
      cardObserver.disconnect();
    };
  }, [filter]);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const currentSlideIndex = SLIDES.findIndex((s) => s.id === activeSlide);

  const scrollToSlide = (slideId) => {
    playClickSound(!soundEnabled);
    const elem = document.getElementById(slideId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePrevSlide = () => {
    const prevIdx = Math.max(0, currentSlideIndex - 1);
    scrollToSlide(SLIDES[prevIdx].id);
  };

  const handleNextSlide = () => {
    const nextIdx = Math.min(SLIDES.length - 1, currentSlideIndex + 1);
    scrollToSlide(SLIDES[nextIdx].id);
  };

  const handleContact = (event) => {
    event.preventDefault();
    playClickSound(!soundEnabled);
    const data = new FormData(event.currentTarget);
    window.location.href = `mailto:allisafdy16@gmail.com?subject=${encodeURIComponent(
      data.get("subject")
    )}&body=${encodeURIComponent(
      `Hello Allisa,\n\nMy name is ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    )}`;
    showToast("Opening your email client... ✉️");
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playClickSound(false);
      showToast("Sound effects enabled! 🔊");
    } else {
      showToast("Sound effects muted 🔇");
    }
  };

  const toggleDarkMode = () => {
    playClickSound(!soundEnabled);
    setDarkMode((prev) => !prev);
    showToast(!darkMode ? "Dark mode activated 🌙" : "Light mode activated ☀️");
  };

  return (
    <>
      <PajamaBackground />

      {/* Slide Deck Scroll Progress Bar */}
      <div className="ppt-progress-track" aria-hidden="true">
        <div
          ref={progressBarRef}
          className="ppt-progress-bar"
          style={{ width: "0%" }}
        />
      </div>

      {/* Main Top Navigation with Auto-Hide on Scroll, Show on Idle, and Mobile Hamburger */}
      <div
        className={`nav-wrap ${navVisible ? "is-visible" : "is-hidden"} ${mobileMenuOpen ? "mobile-open" : ""
          }`}
      >
        <nav className="nav">
          <a
            href="#home"
            onClick={() => {
              playClickSound(!soundEnabled);
              setMobileMenuOpen(false);
            }}
            className="brand-logo-link inline-flex items-center gap-1.5"
          >
            <Star size={16} className="fill-yellow-400 text-black shrink-0" />
            <span>Allisa&apos;s</span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="nav-desktop-links">
            <a href="#about" onClick={() => playClickSound(!soundEnabled)}>
              About Me
            </a>
            <a href="#experience" onClick={() => playClickSound(!soundEnabled)}>
              Career Road
            </a>
            <a href="#projects" onClick={() => playClickSound(!soundEnabled)}>
              Projects
            </a>
            <a href="#organizations" onClick={() => playClickSound(!soundEnabled)}>
              Organizations
            </a>
            <a href="#certificates" onClick={() => playClickSound(!soundEnabled)}>
              Certificates
            </a>
            <a href="#skillstree" onClick={() => playClickSound(!soundEnabled)}>
              Skills &amp; Lang
            </a>
            <a href="#contact" onClick={() => playClickSound(!soundEnabled)}>
              Contact
            </a>
          </div>

          {/* Nav Controls Group */}
          <div className="nav-controls-group">
            {/* Dark Mode Toggle */}
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleDarkMode}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <>
                  <SunSvg size={15} className="text-amber-300" />
                  <span>LIGHT</span>
                </>
              ) : (
                <>
                  <MoonSvg size={15} className="text-blue-600" />
                  <span>DARK</span>
                </>
              )}
            </button>

            {/* Sound FX Toggle Pill */}
            <button
              type="button"
              className="sound-toggle-btn"
              onClick={toggleSound}
              title={soundEnabled ? "Mute Sound FX" : "Unmute Sound FX"}
            >
              {soundEnabled ? (
                <>
                  <Volume2 size={15} className="text-red-600" />
                  <span>FX ON</span>
                </>
              ) : (
                <>
                  <VolumeX size={15} className="text-gray-500" />
                  <span>FX MUTE</span>
                </>
              )}
            </button>

            {/* Secret Easter Egg Game Mode (Desktop) */}
            <button
              type="button"
              className="game-mode-secret-btn"
              onClick={() => {
                playClickSound(!soundEnabled);
                window.dispatchEvent(new CustomEvent("enterGameMode"));
              }}
              title="Secret Game Mode"
              aria-label="Secret Mode"
            >
              🕹️
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              className={`nav-burger-btn ${mobileMenuOpen ? "active" : ""}`}
              onClick={() => {
                playClickSound(!soundEnabled);
                setMobileMenuOpen((prev) => !prev);
              }}
              title={mobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              aria-label={mobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="nav-mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="nav-mobile-links">
              <a
                href="#home"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                }}
              >
                <Home size={16} />
                <span>Home</span>
              </a>
              <a
                href="#about"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                }}
              >
                <User size={16} />
                <span>About Me</span>
              </a>
              <a
                href="#experience"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                }}
              >
                <Compass size={16} />
                <span>Career Road</span>
              </a>
              <a
                href="#projects"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                }}
              >
                <FolderKanban size={16} />
                <span>Projects</span>
              </a>
              <a
                href="#organizations"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                }}
              >
                <Users size={16} />
                <span>Organizations</span>
              </a>
              <a
                href="#certificates"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                }}
              >
                <Award size={16} />
                <span>Certificates</span>
              </a>
              <a
                href="#skillstree"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                }}
              >
                <Code2 size={16} />
                <span>Skills &amp; Languages</span>
              </a>
              <a
                href="#contact"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                }}
              >
                <Mail size={16} />
                <span>Contact</span>
              </a>
            </div>

            <div className="nav-mobile-bottom-row">
              <button
                type="button"
                className="nav-mobile-game-btn"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setMobileMenuOpen(false);
                  window.dispatchEvent(new CustomEvent("enterGameMode"));
                }}
              >
                <span>🕹️</span>
                <span>Adventure Mode</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop for closing mobile menu on outside click */}
      {mobileMenuOpen && (
        <div
          className="nav-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Floating Presentation Remote Nav */}
      <aside className="ppt-remote-nav" aria-label="Slide Deck Remote">
        <button
          type="button"
          className="ppt-remote-btn"
          onClick={handlePrevSlide}
          title="Previous Section (▲)"
          disabled={currentSlideIndex <= 0}
        >
          <ChevronUp size={18} />
        </button>

        <div className="ppt-dots-list">
          {SLIDES.map((slide) => (
            <button
              key={slide.id}
              type="button"
              className={`ppt-dot-item ${activeSlide === slide.id ? "active" : ""}`}
              onClick={() => scrollToSlide(slide.id)}
              aria-label={`${slide.num} · ${slide.label}`}
            >
              <span className="ppt-dot-tooltip">
                {slide.num} · {slide.label}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="ppt-remote-btn"
          onClick={handleNextSlide}
          title="Next Section (▼)"
          disabled={currentSlideIndex >= SLIDES.length - 1}
        >
          <ChevronDown size={18} />
        </button>
      </aside>

      <div className="container">
        {/* ================= 1. HERO SECTION (FULL ENGLISH & REVAMPED) ================= */}
        <section className="ppt-slide-section hero-wide-outer" id="home">
          {/* Floating animated background particles */}
          <div className="hero-particles-field" aria-hidden="true">
            <span className="hero-particle hp-1">✦</span>
            <span className="hero-particle hp-2">★</span>
            <span className="hero-particle hp-3">●</span>
            <span className="hero-particle hp-4">◆</span>
            <span className="hero-particle hp-5">✧</span>
            <span className="hero-particle hp-6">▲</span>
          </div>

          <div className="hero-wide-card">
            <div className="hero-wide-content">
              {/* Text Column */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border-2 border-black px-3 py-1 rounded-full text-xs font-bold shadow-[2px_2px_0_#000]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    <span>Open for Opportunities</span>
                  </span>
                  <span className="inline-flex items-center gap-1 bg-yellow-200 dark:bg-yellow-900 text-yellow-900 dark:text-yellow-100 border-2 border-black px-3 py-1 rounded-full text-xs font-bold shadow-[2px_2px_0_#000]">
                    <MapPin size={12} />
                    <span>Indonesia</span>
                  </span>
                </div>

                <h1 className="hero-title text-left mb-2">
                  Hi!
                  <br />
                  I'm Allisa Fadya.
                </h1>

                {/* Animated Typewriter Subtitle */}
                <div className="hero-typewriter-container mb-4">
                  <span className="hero-typewriter-text">{typewriterText}</span>
                  <span className="hero-typewriter-cursor">|</span>
                </div>

                <p className="hero-lead-text text-justify">
                  An Informatics graduate with a diverse background in web development,
                  data analysis, UI/UX design, and customer service. Experienced in
                  developing web-based applications, processing and analyzing data,
                  designing user-friendly interfaces, and providing technical and
                  customer support. Skilled in Laravel, CodeIgniter 3, React, PHP,
                  MySQL and Python. Combining technical knowledge, analytical
                  thinking, and strong communication skills to create effective
                  solutions, improve user experiences, and contribute to meaningful
                  projects.
                </p>

                {/* Social Links Row (Inline SVGs) */}
                <div className="hero-social-row mb-6">
                  <a
                    href="https://www.linkedin.com/in/allisafadya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-pill"
                    onClick={() => playClickSound(!soundEnabled)}
                    title="Connect on LinkedIn"
                  >
                    <LinkedInSvg size={16} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://github.com/AllisaFadya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-pill"
                    onClick={() => playClickSound(!soundEnabled)}
                    title="Follow on GitHub"
                  >
                    <GithubIcon size={16} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.instagram.com/from_allisa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-pill"
                    onClick={() => playClickSound(!soundEnabled)}
                    title="Follow on Instagram"
                  >
                    <InstagramSvg size={16} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="mailto:allisafdy16@gmail.com"
                    className="hero-social-pill"
                    onClick={() => playClickSound(!soundEnabled)}
                    title="Send Email"
                  >
                    <MailSvg size={16} />
                    <span>Email</span>
                  </a>
                </div>

                {/* CTA Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <a
                    className="btn btn-chocobi inline-flex items-center gap-2"
                    href="#projects"
                    onClick={() => playClickSound(!soundEnabled)}
                  >
                    <FolderGit2 size={18} />
                    <span>Allisa&apos;s Card Projects</span>
                  </a>
                  <a
                    className="btn btn-shiro inline-flex items-center gap-2"
                    href="#experience"
                    onClick={() => playClickSound(!soundEnabled)}
                  >
                    <Compass size={18} />
                    <span>Career Journey Road</span>
                  </a>
                  <a
                    className="btn btn-about-jump inline-flex items-center gap-1.5"
                    href="#about"
                    onClick={() => playClickSound(!soundEnabled)}
                  >
                    <span>About Me</span>
                    <ArrowDown size={16} />
                  </a>
                </div>
              </div>

              {/* Photo Frame Column: Auto-switching, rotating double border & glow */}
              <div className="hero-photo-showcase">
                <div
                  className={`hero-photo-rotating-stage ${heroPhotoIdx === 0 ? "theme-blue" : "theme-red"
                    }`}
                >
                  {/* Outer Rotating Double-border Ring */}
                  <div className="hero-rotating-dashed-ring" aria-hidden="true" />

                  {/* Inner Main Photo Frame with Glow Pulsing */}
                  <div className="hero-photo-inner-frame">
                    <img
                      src={HERO_PHOTOS[0]}
                      alt="Allisa Fadya "
                      className={`hero-crossfade-img ${heroPhotoIdx === 0 ? "is-visible" : "is-hidden"
                        }`}
                    />
                    <img
                      src={HERO_PHOTOS[1]}
                      alt="Allisa Fadya "
                      className={`hero-crossfade-img ${heroPhotoIdx === 1 ? "is-visible" : "is-hidden"
                        }`}
                    />

                    {/* Profile Badge */}
                    <div className="hero-photo-badge">
                      <span className="inline-flex items-center gap-1.5">
                        {heroPhotoIdx === 0 ? (
                          <>
                            <Star size={12} className="fill-yellow-400 text-black" />
                            <span>Allisa</span>
                          </>
                        ) : (
                          <>
                            <Code2 size={13} />
                            <span>Fadya</span>
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 2. ABOUT ME SECTION ================= */}
        <section className="ppt-slide-section" id="about">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle text-gray-700 dark:text-gray-300">
            A closer look into my background, academic honors, technical passion, and what
            drives me every day.
          </p>

          <div className="about-me-grid mt-6">
            {/* Left Column: Bio Card */}
            <article className="about-bio-card comic-panel scroll-reveal-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-yellow-300 border-2 border-black flex items-center justify-center text-slate-900 shadow-[2px_2px_0_#000]">
                  <User size={22} strokeWidth={2.4} />
                </div>
                <div>
                  <h3 className="font-comic text-2xl font-bold">Allisa Fadya Chairani</h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200 border border-black rounded-full">
                      <MapPin size={11} />
                      <span>Indonesia</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 border border-black rounded-full">
                      <GraduationCap size={12} />
                      <span>S1 Informatics · GPA 3.88 / 4.00</span>
                    </span>
                  </div>
                </div>
              </div>

              <p className="about-bio-text text-justify">
                A Informatics graduate with a strong interest and experience in web development,
                data analysis, and technology-driven problem-solving. Experienced in developing
                web-based applications, designing user interfaces, managing databases, and transforming
                raw data into meaningful insights. Proficient in PHP, Laravel, CodeIgniter 3/4, React,
                MySQL, Python, and R, with additional experience in technical troubleshooting,
                application support, and customer service. Combines analytical thinking, technical
                skills, and effective communication to develop practical solutions, improve digital
                experiences, and support informed decision-making. Adaptable, detail-oriented, and
                passionate about continuous learning and exploring new technologies.
              </p>

              {/* Passions & Fun facts */}
              <div className="about-fun-box mt-5 p-4 rounded-xl border-2 border-black bg-amber-50 dark:bg-slate-800">
                <h4 className="font-comic text-sm font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5 mb-2">
                  <Heart size={16} className="text-red-500 fill-red-500" />
                  Passions & Everyday Joys
                </h4>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-relaxed mb-3">
                  I love solving intricate technical problems, designing clean and playful UI,
                  laughing at Shinchan episodes!
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="about-tag-pill inline-flex items-center gap-1.5"><Code2 size={12} /> Web Development</span>
                  <span className="about-tag-pill inline-flex items-center gap-1.5"><BarChart3 size={12} /> Data Analysis</span>
                  <span className="about-tag-pill inline-flex items-center gap-1.5"><Database size={12} /> Database Management</span>
                  <span className="about-tag-pill inline-flex items-center gap-1.5"><Palette size={12} /> UI/UX Design</span>
                  <span className="about-tag-pill inline-flex items-center gap-1.5"><MessageSquare size={12} /> Customer Support</span>
                  <span className="about-tag-pill inline-flex items-center gap-1.5"><SlidersHorizontal size={12} /> Problem Solving</span>
                  <span className="about-tag-pill inline-flex items-center gap-1.5"><BookOpen size={12} /> Continuous Learning</span>
                </div>
              </div>
            </article>

            {/* Right Column: 3 Stat Boxes + Highlights */}
            <div className="about-stats-column flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Stat 1 */}
                <div className="about-stat-box comic-panel text-center scroll-reveal-card">
                  <div className="stat-emoji flex justify-center text-blue-600 dark:text-blue-400">
                    <GraduationCap size={28} strokeWidth={2.2} />
                  </div>
                  <div className="stat-number">3.88 GPA</div>
                  <div className="stat-label">Ahmad Dahlan University - Informatics </div>
                </div>

                {/* Stat 2 */}
                <div className="about-stat-box comic-panel text-center scroll-reveal-card">
                  <div className="stat-emoji flex justify-center text-red-600 dark:text-red-400">
                    <FolderKanban size={28} strokeWidth={2.2} />
                  </div>
                  <div className="stat-number">10+ Projects</div>
                  <div className="stat-label">Web Apps, Analytics, UI/UX &amp; Academic Systems</div>
                </div>

                {/* Stat 3 */}
                <div className="about-stat-box comic-panel text-center scroll-reveal-card">
                  <div className="stat-emoji flex justify-center text-emerald-600 dark:text-emerald-400">
                    <Briefcase size={28} strokeWidth={2.2} />
                  </div>
                  <div className="stat-number">5+ Work Exp</div>
                  <div className="stat-label">Web Dev, Cust Exp &amp; Analyst</div>
                </div>
              </div>

              {/* Quick Philosophy Banner */}
              <div className="about-philosophy-card scroll-reveal-card card-revealed">
                <h4 className="about-philosophy-title">
                  <Quote size={18} className="text-amber-600" />
                  Core Professional Philosophy
                </h4>
                <p className="about-philosophy-text">
                  "Combining technical expertise, analytical thinking, and a user-centered approach to create practical solutions, solve real-world problems, and deliver meaningful results."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3. CAREER JOURNEY ROAD WITH ANIMATED SHINCHAN CAR ================= */}
        <section className="ppt-slide-section" id="experience">
          <div className="ppt-slide-header">
            <span className="ppt-slide-indicator">CRUISING THROUGH PROFESSIONAL MILESTONES</span>
          </div>

          <h2 className="section-title">Allisa&apos;s Career Journey</h2>
          <p className="section-subtitle text-gray-700 dark:text-gray-300">
            Follow the Kasukabe Express route! Watch Allisa's car glide smoothly down
            the timeline!
          </p>

          <CareerJourneyRoad
            experiences={experiences}
            onOpenPhotos={(exp) => {
              playClickSound(!soundEnabled);
              setSelectedExperience(exp);
            }}
            soundEnabled={soundEnabled}
          />
        </section>

        {/* ================= 4. POKEMON PROJECT TCG CARDS & GITHUB ================= */}
        <section className="ppt-slide-section" id="projects">
          <div className="ppt-slide-header">
            <span className="ppt-slide-indicator">COLLECTOR'S TCG PROJECT DECK</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="section-title">
                Project Vault: Allisa&apos;s TCG Edition
              </h2>
              <p className="section-subtitle text-gray-700 dark:text-gray-300">
                Every software build and data research project presented as a collectible
                holographic card! Click a card to open the complete interactive dossier.
              </p>
            </div>

            {/* Direct GitHub Profile Link */}
            <a
              href="https://github.com/allisafdy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-chocobi inline-flex items-center gap-2 self-start md:self-auto shrink-0"
              onClick={() => playClickSound(!soundEnabled)}
              title="Visit Allisa's GitHub Profile"
            >
              <GithubIcon size={18} />
              <span>Allisa's GitHub Profile ↗</span>
            </a>
          </div>

          {/* Filter Pills */}
          <div className="filter-row">
            {[
              { id: "all", label: "All Projects", Icon: Layers },
              { id: "web", label: "Web Applications", Icon: Laptop },
              { id: "data", label: "Data Analytics & Scraping", Icon: BarChart3 },
              { id: "research", label: "Research & DSS", Icon: FileText },
              { id: "support", label: "Support & QA", Icon: Stethoscope },
            ].map((f) => {
              const FilterIcon = f.Icon;
              return (
                <button
                  key={f.id}
                  className={`filter-btn inline-flex items-center gap-1.5 ${filter === f.id ? "active" : ""}`}
                  onClick={() => {
                    playClickSound(!soundEnabled);
                    setFilter(f.id);
                  }}
                >
                  <FilterIcon size={14} />
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

          {/* Pokemon TCG Cards for Projects */}
          <div className="pokemon-cards-grid">
            {visibleProjects.map((project, idx) => (
              <PokemonProjectCard
                key={project.id}
                project={project}
                cardIndex={idx}
                onSelect={(p) => {
                  playClickSound(!soundEnabled);
                  setModalPhotoIdx(0);
                  setSelectedProject(p);
                }}
                soundEnabled={soundEnabled}
              />
            ))}

            {/* Uneven row placeholder card: Next Project Coming Soon */}
            <div className="pokemon-coming-soon-card scroll-reveal-card">
              <div className="coming-soon-dashed-box">
                <div className="coming-soon-icon-wrap text-slate-900">
                  <FolderOpen size={30} strokeWidth={2.2} />
                </div>
                <h3 className="coming-soon-title">Next Project Coming Soon</h3>
                <p className="coming-soon-desc">
                  Exciting full-stack web applications and machine learning experiments are
                  currently in active development.
                </p>
                <div className="coming-soon-animated-dots">
                  <span className="anim-dot dot-1" />
                  <span className="anim-dot dot-2" />
                  <span className="anim-dot dot-3" />
                </div>
                <div className="coming-soon-footer-badge">
                  <span>IN ACTIVE DEVELOPMENT</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 5. ORGANIZATIONS & COMMITTEES ================= */}
        <section className="ppt-slide-section" id="organizations">
          <div className="ppt-slide-header">
            <span className="ppt-slide-indicator">LEADERSHIP & CAMPUS ACTIVITIES</span>
          </div>
          <h2 className="section-title">Organizations &amp; Committees</h2>
          <p className="section-subtitle text-gray-700 dark:text-gray-300">
            Key leadership roles, event committees, and organizational contributions throughout my journey.
          </p>
          <OrgQuestLog />
        </section>

        {/* ================= 6. CERTIFICATES & ACHIEVEMENTS ================= */}
        <section className="ppt-slide-section" id="certificates">
          <div className="ppt-slide-header">
            <span className="ppt-slide-indicator">ACHIEVEMENT BOARD · CERTIFIED SKILLS</span>
          </div>
          <h2 className="section-title">Certificates &amp; Achievements</h2>
          <p className="section-subtitle text-gray-700 dark:text-gray-300">
            A collection of earned badges and certifications pinned to the achievement board.
          </p>
          <CertificateBadgeBoard />
        </section>

        {/* ================= 7. SKILLS & LANGUAGES ================= */}
        <section className="ppt-slide-section" id="skillstree">
          <div className="ppt-slide-header">
            <span className="ppt-slide-indicator">SKILL PANEL · ABILITIES & LANGUAGES</span>
          </div>
          <h2 className="section-title">Skills &amp; Languages</h2>
          <p className="section-subtitle text-gray-700 dark:text-gray-300">
            Browse through soft skills, technical hard skills, and language proficiencies.
          </p>
          <SkillTreePanel />
        </section>

        {/* ================= 6. CONTACT SECTION ================= */}
        <section className="ppt-slide-section" id="contact">
          <div className="ppt-slide-header">
            <span className="ppt-slide-indicator">INQUIRY & COLLABORATION</span>
          </div>

          <div
            className="comic-panel scroll-reveal-card"
            style={{ borderTop: "10px solid var(--kamen-green)" }}
          >
            <h2 className="section-title">Let&apos;s Connect &amp; Collaborate</h2>
            <p style={{ fontWeight: 600, marginBottom: 20 }}>
              Have an open web development role, data analysis project, or collaboration idea?
              Drop a direct message to <strong>allisafdy16@gmail.com</strong>.
            </p>

            <form
              onSubmit={handleContact}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name / Company..."
                  required
                  className="contact-input-field"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address..."
                  required
                  className="contact-input-field"
                />
              </div>
              <input
                type="text"
                name="subject"
                placeholder="Subject / Project Scope..."
                required
                className="contact-input-field"
              />
              <textarea
                name="message"
                placeholder="Tell me about your project, collaboration opportunity, or role inquiry..."
                required
                rows="4"
                className="contact-input-field"
              />
              <button
                type="submit"
                className="btn btn-chocobi inline-flex items-center gap-2"
                style={{ alignSelf: "flex-start" }}
              >
                <Send size={16} />
                <span>Send Message Now</span>
              </button>
            </form>
          </div>
        </section>

        {/* ================= KASUKABE VISITOR COUNTER & FOOTER ================= */}
        <VisitorCounterFooter />
      </div>

      {/* ================= MODAL 1: PHOTO DOCUMENTATION (GRAYSCALE -> COLOR HOVER) ================= */}
      {selectedExperience && typeof document !== "undefined" && createPortal(
        <div
          className="modal-backdrop"
          onClick={() => {
            playClickSound(!soundEnabled);
            setSelectedExperience(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal modal-doc-photos" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => {
                playClickSound(!soundEnabled);
                setSelectedExperience(null);
              }}
              title="Close modal"
              aria-label="Close"
            >
              ✕
            </button>
            <h2 className="font-comic text-2xl mb-1">Documentation</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              {selectedExperience.role} — {selectedExperience.place}
            </p>

            <div className="modal-photos-scroll-container">
              {(selectedExperience.photos || []).map((img, i) => (
                <div
                  key={i}
                  className="modal-photo-item shrink-0"
                >
                  <img
                    src={img.src}
                    alt={img.caption || "Documentation Photo"}
                    className="modal-photo-img"
                  />
                  {img.caption && (
                    <span className="modal-photo-caption">
                      {img.caption}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-500 mt-3 text-center inline-flex items-center justify-center gap-1.5 w-full">
              <Eye size={14} />
              <span>Tip: Hover over a photo to reveal its original colors.</span>
            </p>
          </div>
        </div>,
        document.body
      )}

      {/* ================= MODAL 2: FULL PROJECT DOSSIER MODAL WITH GALLERY ================= */}
      {selectedProject && typeof document !== "undefined" && createPortal(
        <div
          className="modal-backdrop"
          onClick={() => {
            playClickSound(!soundEnabled);
            setSelectedProject(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal project-detail-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => {
                playClickSound(!soundEnabled);
                setSelectedProject(null);
              }}
              title="Close modal"
              aria-label="Close"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-3">
              <span className="p-2.5 bg-yellow-200 text-slate-900 border-2 border-black rounded-xl shadow-[2px_2px_0_#000] inline-flex items-center justify-center">
                {(() => {
                  const ModalProjIcon = PROJECT_MODAL_ICONS[selectedProject.id] || Layers;
                  return <ModalProjIcon size={24} strokeWidth={2.2} />;
                })()}
              </span>
              <div>
                <span className="text-xs font-bold text-red-600 bg-red-100 dark:bg-red-950 dark:text-red-200 px-2 py-0.5 rounded border border-black">
                  PROJECT #{selectedProject.no} · {selectedProject.category}
                </span>
                <h2 className="font-comic text-2xl mt-1">
                  {selectedProject.title}
                </h2>
              </div>
            </div>

            {/* Project Image Gallery inside Modal */}
            {selectedProject.photos && selectedProject.photos.length > 0 && (
              <div className="modal-gallery-container my-3 rounded-xl overflow-hidden border-2 border-black shadow-[3px_3px_0_#000] relative bg-slate-900">
                <img
                  src={selectedProject.photos[modalPhotoIdx].src}
                  alt={selectedProject.photos[modalPhotoIdx].caption || selectedProject.title}
                  className="w-full max-h-72 object-contain mx-auto cursor-zoom-in"
                  onClick={() => setLightboxImg(selectedProject.photos[modalPhotoIdx])}
                  title="Click to enlarge"
                />

                {/* Caption Bar */}
                {selectedProject.photos[modalPhotoIdx].caption && (
                  <div className="modal-gallery-caption">
                    <span>{selectedProject.photos[modalPhotoIdx].caption}</span>
                  </div>
                )}

                {/* Gallery Nav Buttons */}
                {selectedProject.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="modal-gallery-nav modal-gallery-prev"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClickSound(!soundEnabled);
                        setModalPhotoIdx((prev) =>
                          prev === 0 ? selectedProject.photos.length - 1 : prev - 1
                        );
                      }}
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      className="modal-gallery-nav modal-gallery-next"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClickSound(!soundEnabled);
                        setModalPhotoIdx((prev) =>
                          prev === selectedProject.photos.length - 1 ? 0 : prev + 1
                        );
                      }}
                      aria-label="Next image"
                    >
                      <ChevronRight size={20} />
                    </button>

                    {/* Dots */}
                    <div className="modal-gallery-dots">
                      {selectedProject.photos.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          className={`modal-gdot ${i === modalPhotoIdx ? "active" : ""}`}
                          onClick={() => {
                            playClickSound(!soundEnabled);
                            setModalPhotoIdx(i);
                          }}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Description & Methodology */}
            <div className="my-3 p-4 bg-blue-50 dark:bg-slate-800 border-2 border-black rounded-xl">
              <h4 className="font-bold text-xs uppercase tracking-wide text-blue-900 dark:text-blue-300 mb-1">
                Overview & Methodology
              </h4>
              <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                {selectedProject.details || selectedProject.desc}
              </p>
            </div>

            {/* Highlights */}
            {selectedProject.highlights && selectedProject.highlights.length > 0 && (
              <div className="mb-4">
                <h4 className="font-bold text-xs uppercase tracking-wide text-gray-600 dark:text-gray-300 mb-2">
                  Key Modules & Features
                </h4>
                <div className="flex flex-col gap-1.5">
                  {selectedProject.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="text-xs font-bold bg-white dark:bg-slate-700 border border-black rounded-lg p-2.5 flex items-center gap-2 shadow-[2px_2px_0_#000]"
                    >
                      <CheckCircle
                        size={14}
                        className="text-emerald-600 dark:text-emerald-400 shrink-0"
                      />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Chips */}
            <div className="mb-5">
              <h4 className="font-bold text-xs uppercase tracking-wide text-gray-600 dark:text-gray-300 mb-2">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="chip text-xs bg-yellow-200 dark:bg-yellow-900 border-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Action Link */}
            <div className="flex flex-wrap gap-3 pt-3 border-t-2 border-black">
              <a
                href={
                  selectedProject.github && selectedProject.github.trim() !== ""
                    ? selectedProject.github
                    : `https://github.com/allisafdy?tab=repositories&q=${encodeURIComponent(
                      selectedProject.title.toLowerCase().split(" ")[0]
                    )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-chocobi flex-1 inline-flex items-center justify-center gap-2"
                onClick={() => playClickSound(!soundEnabled)}
              >
                <GithubIcon size={18} />
                <span>View on GitHub ↗</span>
              </a>

              <button
                type="button"
                className="btn btn-shiro"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setSelectedProject(null);
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ================= LIGHTBOX IMAGE VIEWER ================= */}
      {lightboxImg && typeof document !== "undefined" && createPortal(
        <div
          className="lightbox-overlay"
          onClick={() => {
            playClickSound(!soundEnabled);
            setLightboxImg(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close-btn"
              onClick={() => {
                playClickSound(!soundEnabled);
                setLightboxImg(null);
              }}
              title="Close image"
              aria-label="Close"
            >
              ✕
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption || "Enlarged preview"}
              className="lightbox-image"
            />
            {lightboxImg.caption && (
              <div className="lightbox-caption">
                <span>{lightboxImg.caption}</span>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* Toast Notification */}
      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </>
  );
}
