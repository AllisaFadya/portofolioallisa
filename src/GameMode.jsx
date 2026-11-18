// ============================================================
//  GameMode.jsx — "Allisa's Career Adventure — Explore My World!"
//  Interactive 3D Career Adventure & Portfolio Explorer
//  Procedural 3D World (R3F & Three.js), Chibi Hijab Heroine,
//  Interactive Career Buildings, Collectible Skill Stars,
//  Achievements, Start Screen, In-Game HUD, Map & Mobile Controls
// ============================================================

import React, { Suspense, useRef, useState, useEffect, useMemo, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Float,
  Sparkles,
  Html,
} from "@react-three/drei";
import * as THREE from "three";
import { projects, experiences, education } from "./data/portfolio";
import GithubIcon from "./components/GithubIcon";
import {
  playStarCollectSound,
  playAchievementSound,
  playDiscoverySound,
  playClickSound,
  playHopSound,
} from "./utils/audio";
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles as SparklesIcon,
  Trophy,
  MapPin,
  Pause,
  Play,
  Compass,
  ArrowRight,
  CheckCircle,
  ExternalLink,
  ChevronRight,
  GraduationCap,
  Award,
  BookOpen,
} from "lucide-react";
import "./GameMode.css";

// ============================================================
// 1. GAME DATA: CAREER LOCATIONS & COLLECTIBLES
// ============================================================
const CAREER_LOCATIONS = [
  {
    id: "bimawa",
    num: "01",
    name: "BIMAWA UAD",
    org: "BIMAWA — Universitas Ahmad Dahlan",
    role: "Staff Pelayanan Kemahasiswaan / Student Service & Tracer Study",
    period: "June 2022 – July 2024",
    icon: "🏛️",
    badgeColor: "#ffe34d",
    accentColor: "#f59e0b",
    coords: [-14, 0, 10],
    desc: "Supported student and alumni services, tracer study activities, questionnaire follow-ups, and administrative reporting across university departments.",
    highlights: [
      "Supported undergraduate student & alumni inquiries in-person and digitally",
      "Organized university tracer study surveys & high-volume respondent follow-ups",
      "Synthesized survey datasets into structured executive recap reports",
    ],
    skills: ["Communication", "Excel", "Google Sheets", "Data Management", "Administration"],
    
    relatedProjectId: null,
  },
  {
    id: "diskominfo",
    num: "02",
    name: "DISKOMINFO KEBUMEN",
    org: "Dinas Komunikasi dan Informatika Kab. Kebumen",
    role: "Web Development Intern",
    period: "August 2023 – December 2023",
    icon: "🏢",
    badgeColor: "#65b5ff",
    accentColor: "#2929d9",
    coords: [14, 0, 10],
    desc: "Developed web application features using HTML, CSS, JavaScript, and CodeIgniter. Worked on participant management, UI design, and digital archive organization.",
    highlights: [
      "Built full-stack participant management web features with CodeIgniter 3",
      "Designed clean responsive user interfaces for government digital archives",
      "Engineered relational MySQL databases for official administrative records",
    ],
    skills: ["HTML", "CSS", "JavaScript", "PHP", "CodeIgniter", "UI Design"],
    
    relatedProjectId: "magang",
  },
  {
    id: "freelance",
    num: "03",
    name: "FREELANCE STUDIO",
    org: "Independent Remote Studio",
    role: "Freelance Data Analyst & Web Developer",
    period: "December 2024 – Present",
    icon: "🏡",
    badgeColor: "#f21d2f",
    accentColor: "#b91c1c",
    coords: [-14, 0, -12],
    desc: "Worked on project-based web development, data collection, data cleaning, analysis, visualization, predictive modeling, and academic reporting.",
    highlights: [
      "Engineered automated data collection & scraping pipelines (Twitter & news)",
      "Executed exploratory data analysis, K-Means clustering, and Apriori modeling",
      "Architected modern full-stack web applications with Laravel, Tailwind, and React",
    ],
    skills: ["Python", "R", "Excel", "Laravel", "Data Analysis", "Web Development"],
   
    relatedProjectId: "lensa",
  },
  {
    id: "techno",
    num: "04",
    name: "TECHNO MEDIC",
    org: "PT Indo Techno Medic",
    role: "Helpdesk",
    period: "2026 – Present",
    icon: "🏥",
    badgeColor: "#a7d99b",
    accentColor: "#15803d",
    coords: [14, 0, -12],
    desc: "Supports hospital information system users, coordinates technical issues with internal teams, documents requests, follows up on issues, and helps users understand SIMRS workflows.",
    highlights: [
      "Daily SIMRS enterprise operational issue triage & user troubleshooting",
      "Direct developer escalation, issue documentation, and QA testing validation",
      "Incident follow-up resolution",
    ],
    skills: ["IT Application Support", "Troubleshooting", "Communication", "Documentation", "SIMRS"],
    photos: [],
    relatedProjectId: "simrs",
  },
  {
    id: "achievement",
    num: "05",
    name: "ACHIEVEMENT ISLAND",
    org: "Academic Honors & Portfolio Master",
    role: "S1 Informatika — Universitas Ahmad Dahlan (GPA 3.88)",
    period: "Graduated with Honors",
    icon: "🏆",
    badgeColor: "#ffe34d",
    accentColor: "#f59e0b",
    coords: [0, 1.8, -26],
    desc: "Graduated with GPA 3.88/4.00 Cum Laude honors. Completed undergraduate thesis on Decision Support Systems (AHP & Weighted Product) and optical character recognition research.",
    highlights: [
      "GPA 3.88 / 4.00 — Universitas Ahmad Dahlan S1 Informatika",
      "Undergraduate Thesis: Village Infrastructure Priority DSS (AHP & WP)",
      "10+ Web & Data Science Projects completed across academic and industry domains",
    ],
    skills: ["Software Engineering", "Decision Support Systems", "Data Science", "Research"],
   
    relatedProjectId: "spk",
  },
];

const SKILL_STARS_CONFIG = [
  // Yellow Stars: General / Admin Skills
  { id: "s1", type: "yellow", name: "Excel Modeling", category: "General Skills", coords: [-6, 0.6, 4], color: "#ffe34d" },
  { id: "s2", type: "yellow", name: "Communication", category: "General Skills", coords: [-10, 0.6, 8], color: "#ffe34d" },
  { id: "s3", type: "yellow", name: "Data Management", category: "General Skills", coords: [-12, 0.6, 14], color: "#ffe34d" },

  // Blue Stars: Data Science & AI
  { id: "s4", type: "blue", name: "Python Data Crunch", category: "Data Science", coords: [6, 0.6, 4], color: "#65b5ff" },
  { id: "s5", type: "blue", name: "Statistics & R", category: "Data Science", coords: [10, 0.6, 8], color: "#65b5ff" },
  { id: "s6", type: "blue", name: "Web Scraping", category: "Data Science", coords: [15, 0.6, 13], color: "#65b5ff" },

  // Red Stars: Web Development
  { id: "s7", type: "red", name: "Laravel MVC", category: "Web Development", coords: [-8, 0.6, -4], color: "#f21d2f" },
  { id: "s8", type: "red", name: "React & Modern UI", category: "Web Development", coords: [-13, 0.6, -6], color: "#f21d2f" },
  { id: "s9", type: "red", name: "CodeIgniter & PHP", category: "Web Development", coords: [-15, 0.6, -16], color: "#f21d2f" },

  // Green Stars: IT Application Support
  { id: "s10", type: "green", name: "SIMRS Workflows", category: "IT Support", coords: [6, 0.6, -4], color: "#a7d99b" },
  { id: "s11", type: "green", name: "SQL Troubleshooting", category: "IT Support", coords: [12, 0.6, -8], color: "#a7d99b" },
  { id: "s12", type: "green", name: "QA & Verification", category: "IT Support", coords: [15, 0.6, -16], color: "#a7d99b" },
];

const ACHIEVEMENTS_CONFIG = [
  { id: "first_discovery", title: "First Discovery", desc: "Kunjungi stasiun karir pertamamu di pulau!", icon: "🌟" },
  { id: "star_collector", title: "Star Collector", desc: "Kumpulkan 4 bintang keahlian!", icon: "⭐" },
  { id: "career_explorer", title: "Career Explorer", desc: "Kunjungi seluruh 4 lokasi karir!", icon: "🏛️" },
  { id: "all_star", title: "All-Star Legend", desc: "Kumpulkan seluruh 12 bintang keahlian!", icon: "🌠" },
  { id: "portfolio_master", title: "Portfolio Master", desc: "Jelajahi Achievement Island & selesaikan petualangan!", icon: "🏆" },
];

// ============================================================
// 2. PROCEDURAL 3D CHIBI FEMALE PLAYER CHARACTER
// Beige Hijab, Sage Green Outfit, Dark Trousers, White Shoes, Backpack
// ============================================================
function ChibiPlayerCharacter({ position, rotation, isMoving, isJumping, greeting }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (isJumping) {
      groupRef.current.position.y = 0.4 + Math.sin(t * 12) * 0.2;
    } else if (isMoving) {
      // Walk bobbing and tilt
      groupRef.current.position.y = Math.abs(Math.sin(t * 10)) * 0.16;
      groupRef.current.rotation.z = Math.sin(t * 10) * 0.05;
    } else {
      // Idle breathing
      groupRef.current.position.y = Math.sin(t * 2.5) * 0.04;
      groupRef.current.rotation.z = 0;
    }
  });

  return (
    <group ref={groupRef} position={[position.x, position.y, position.z]} rotation={[0, rotation, 0]}>
      {/* Drop Shadow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.65, 20]} />
        <meshBasicMaterial color="#000000" opacity={0.35} transparent />
      </mesh>

      {/* Cute Character Billboard Name */}
      <Html position={[0, 2.2, 0]} center distanceFactor={18} pointerEvents="none">
        <div className="gm-player-name-tag">
          Allisa Fadya ✿
        </div>
      </Html>

      {/* HEAD & HIJAB COMPONENT */}
      <group position={[0, 1.25, 0]}>
        {/* Beige Hijab Base (Spherical with drape) */}
        <mesh position={[0, 0, -0.04]}>
          <sphereGeometry args={[0.54, 24, 24]} />
          <meshStandardMaterial color="#f5e8c7" roughness={0.6} />
        </mesh>

        {/* Hijab Shoulder Drape (Soft Shawl Wrap) */}
        <mesh position={[0, -0.32, -0.02]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.52, 0.35, 20]} />
          <meshStandardMaterial color="#ebd5b3" roughness={0.6} />
        </mesh>

        {/* Chibi Face (Chubby Cute Skin) */}
        <mesh position={[0, 0, 0.14]}>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial color="#fed7aa" roughness={0.3} />
        </mesh>

        {/* Big Sparkling Anime Eyes */}
        <mesh position={[-0.15, 0.04, 0.49]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#111111" />
        </mesh>
        <mesh position={[0.15, 0.04, 0.49]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#111111" />
        </mesh>

        {/* Eye Sparkle Reflections */}
        <mesh position={[-0.12, 0.08, 0.55]}>
          <sphereGeometry args={[0.026, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.18, 0.08, 0.55]}>
          <sphereGeometry args={[0.026, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        {/* Soft Pink Blushing Cheeks */}
        <mesh position={[-0.26, -0.06, 0.42]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color="#f87171" roughness={0.3} />
        </mesh>
        <mesh position={[0.26, -0.06, 0.42]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color="#f87171" roughness={0.3} />
        </mesh>

        {/* Friendly Sweet Smile */}
        <mesh position={[0, -0.1, 0.52]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.06, 0.016, 8, 16, Math.PI]} />
          <meshBasicMaterial color="#b91c1c" />
        </mesh>
      </group>

      {/* SAGE GREEN TUNIC / JACKET OUTFIT */}
      <group position={[0, 0.65, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.34, 0.45, 0.65, 20]} />
          <meshStandardMaterial color="#a7d99b" roughness={0.5} />
        </mesh>

        {/* Jacket Buttons / Accents */}
        <mesh position={[0, 0.1, 0.36]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color="#ffe34d" metalness={0.4} />
        </mesh>
        <mesh position={[0, -0.08, 0.38]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color="#ffe34d" metalness={0.4} />
        </mesh>

        {/* Cute Small Brown Backpack */}
        <group position={[0, 0.05, -0.36]}>
          <mesh>
            <boxGeometry args={[0.36, 0.4, 0.22]} />
            <meshStandardMaterial color="#92400e" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.04, -0.12]}>
            <boxGeometry args={[0.24, 0.18, 0.08]} />
            <meshStandardMaterial color="#b45309" roughness={0.6} />
          </mesh>
          {/* Gold Buckle */}
          <mesh position={[0, 0.04, -0.17]}>
            <boxGeometry args={[0.08, 0.06, 0.04]} />
            <meshStandardMaterial color="#ffe34d" metalness={0.8} />
          </mesh>
        </group>

        {/* Arms with waving/running animation */}
        <mesh position={[-0.38, 0.05, 0]} rotation={[isMoving ? Math.sin(5) * 0.4 : greeting ? 2.2 : 0, 0, 0.2]}>
          <cylinderGeometry args={[0.09, 0.08, 0.42, 12]} />
          <meshStandardMaterial color="#a7d99b" roughness={0.5} />
        </mesh>
        <mesh position={[0.38, 0.05, 0]} rotation={[isMoving ? -Math.sin(5) * 0.4 : 0, 0, -0.2]}>
          <cylinderGeometry args={[0.09, 0.08, 0.42, 12]} />
          <meshStandardMaterial color="#a7d99b" roughness={0.5} />
        </mesh>
      </group>

      {/* DARK TROUSERS & WHITE SNEAKERS */}
      <group position={[0, 0.18, 0]}>
        {/* Left Leg */}
        <mesh position={[-0.14, 0, 0]}>
          <cylinderGeometry args={[0.11, 0.1, 0.38, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </mesh>
        {/* Right Leg */}
        <mesh position={[0.14, 0, 0]}>
          <cylinderGeometry args={[0.11, 0.1, 0.38, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </mesh>

        {/* Left White Shoe */}
        <mesh position={[-0.14, -0.2, 0.06]}>
          <boxGeometry args={[0.18, 0.12, 0.28]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>
        {/* Right White Shoe */}
        <mesh position={[0.14, -0.2, 0.06]}>
          <boxGeometry args={[0.18, 0.12, 0.28]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

// ============================================================
// 3. PROCEDURAL MINIATURE CAREER BUILDINGS
// ============================================================

// Location 1: BIMAWA UAD Building (University Pediment & Clock)
function BimawaBuilding({ position, isDiscovered }) {
  return (
    <group position={position}>
      {/* Foundation & Steps */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[5.2, 0.3, 4.4]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
      </mesh>
      {/* Main Classical Hall */}
      <mesh position={[0, 1.4, 0]}>
        <boxGeometry args={[4.6, 2.2, 3.8]} />
        <meshStandardMaterial color="#fffdf6" roughness={0.5} />
      </mesh>
      {/* Front Pillars */}
      {[-1.8, -0.6, 0.6, 1.8].map((px, i) => (
        <mesh key={i} position={[px, 1.4, 2.0]}>
          <cylinderGeometry args={[0.16, 0.16, 2.2, 12]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
      ))}
      {/* Terracotta Classical Roof Pediment */}
      <mesh position={[0, 2.8, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[3.2, 1.2, 4]} />
        <meshStandardMaterial color="#f21d2f" roughness={0.4} />
      </mesh>
      {/* Campus Clock Emblem */}
      <mesh position={[0, 2.4, 1.8]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.1, 16]} />
        <meshStandardMaterial color="#ffe34d" metalness={0.6} />
      </mesh>
      {/* Campus Banner Sign */}
      <Html position={[0, 3.7, 0]} center distanceFactor={20} pointerEvents="none">
        <div className="gm-building-marker">
          <span className="gm-marker-badge">UAD</span>
          <span className="gm-marker-title">BIMAWA UAD</span>
        </div>
      </Html>
    </group>
  );
}

// Location 2: DISKOMINFO KEBUMEN Building (Municipal IT Glass & Dish)
function DiskominfoBuilding({ position, isDiscovered }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[4.8, 0.3, 4.4]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      {/* Main Office Structure */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[4.2, 2.4, 3.8]} />
        <meshStandardMaterial color="#e0f2fe" roughness={0.3} metalness={0.2} />
      </mesh>
      {/* Glass Windows Grid */}
      <mesh position={[0, 1.6, 1.95]}>
        <boxGeometry args={[3.6, 1.6, 0.1]} />
        <meshStandardMaterial color="#65b5ff" roughness={0.1} metalness={0.6} />
      </mesh>
      {/* Rooftop Server Antenna Dish */}
      <group position={[1.2, 3.1, 0]}>
        <mesh rotation={[0.4, 0.5, 0]}>
          <cylinderGeometry args={[0.5, 0.1, 0.2, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.8} />
        </mesh>
      </group>
      {/* Roof Parapet */}
      <mesh position={[0, 2.8, 0]}>
        <boxGeometry args={[4.4, 0.25, 4.0]} />
        <meshStandardMaterial color="#2929d9" />
      </mesh>
      {/* Building Marker Banner */}
      <Html position={[0, 3.7, 0]} center distanceFactor={20} pointerEvents="none">
        <div className="gm-building-marker">
          <span className="gm-marker-badge">GOV TECH</span>
          <span className="gm-marker-title">DISKOMINFO KEBUMEN</span>
        </div>
      </Html>
    </group>
  );
}

function FreelanceStudioBuilding({ position, isDiscovered }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[4.6, 0.3, 4.4]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      {/* Cozy Studio Cabin */}
      <mesh position={[0, 1.3, 0]}>
        <boxGeometry args={[4.0, 2.0, 3.6]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.6} />
      </mesh>
      {/* Warm Red Pitched Roof */}
      <mesh position={[0, 2.7, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[3.2, 1.2, 4]} />
        <meshStandardMaterial color="#f21d2f" roughness={0.4} />
      </mesh>
      {/* Brick Chimney */}
      <mesh position={[1.2, 3.0, 0.8]}>
        <boxGeometry args={[0.45, 1.0, 0.45]} />
        <meshStandardMaterial color="#b45309" />
      </mesh>
      {/* Floating 3D Mini Bar Chart Symbol */}
      <group position={[-1.2, 3.2, 0.5]}>
        <mesh position={[-0.2, 0.2, 0]}>
          <boxGeometry args={[0.15, 0.4, 0.15]} />
          <meshStandardMaterial color="#65b5ff" />
        </mesh>
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[0.15, 0.7, 0.15]} />
          <meshStandardMaterial color="#ffe34d" />
        </mesh>
        <mesh position={[0.2, 0.5, 0]}>
          <boxGeometry args={[0.15, 1.0, 0.15]} />
          <meshStandardMaterial color="#f21d2f" />
        </mesh>
      </group>
      {/* Building Marker Banner */}
      <Html position={[0, 3.7, 0]} center distanceFactor={20} pointerEvents="none">
        <div className="gm-building-marker">
          <span className="gm-marker-badge">DATA &amp; WEB</span>
          <span className="gm-marker-title">FREELANCE STUDIO</span>
        </div>
      </Html>
    </group>
  );
}

// Location 4: TECHNO MEDIC Building (Modern Hospital with Glowing Cross)
function TechnoMedicBuilding({ position, isDiscovered }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[5.0, 0.3, 4.4]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      {/* Hospital Clinic Block */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[4.4, 2.4, 3.8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>
      {/* Cyan Trim Bands */}
      <mesh position={[0, 2.65, 0]}>
        <boxGeometry args={[4.6, 0.2, 4.0]} />
        <meshStandardMaterial color="#a7d99b" />
      </mesh>
      {/* Glowing Medical Cross */}
      <group position={[0, 2.0, 1.95]}>
        <mesh>
          <boxGeometry args={[0.28, 0.9, 0.08]} />
          <meshStandardMaterial color="#16a34a" emissive="#16a34a" emissiveIntensity={0.6} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.9, 0.28, 0.08]} />
          <meshStandardMaterial color="#16a34a" emissive="#16a34a" emissiveIntensity={0.6} />
        </mesh>
      </group>
      {/* Building Marker Banner */}
      <Html position={[0, 3.7, 0]} center distanceFactor={20} pointerEvents="none">
        <div className="gm-building-marker">
          <span className="gm-marker-badge">SIMRS HELPDESK</span>
          <span className="gm-marker-title">PT. INDO TECHNO MEDIC</span>
        </div>
      </Html>
    </group>
  );
}

function AchievementIslandBuilding({ position }) {
  return (
    <group position={position}>
      {/* Floating Island Base */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[5.5, 4.0, 1.2, 24]} />
        <meshStandardMaterial color="#86efac" roughness={0.7} />
      </mesh>
      <mesh position={[0, -1.6, 0]}>
        <coneGeometry args={[4.2, 2.2, 16]} />
        <meshStandardMaterial color="#78350f" roughness={0.9} />
      </mesh>

      {/* Golden Pedestal */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[2.0, 2.4, 0.6, 20]} />
        <meshStandardMaterial color="#ffe34d" metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Floating Giant Star & Trophy */}
      <Float speed={3} rotationIntensity={0.4} floatIntensity={0.6}>
        <group position={[0, 1.8, 0]}>
          {/* Trophy Cup */}
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.7, 0.35, 1.0, 16]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.4, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.2, 16]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <Sparkles count={20} scale={[2, 2, 2]} size={3} color="#ffe34d" />
        </group>
      </Float>

      {/* Rainbow Colorful Arch over Island */}
      <group position={[0, 0.6, 0]} rotation={[0, Math.PI / 4, 0]}>
        <mesh>
          <torusGeometry args={[3.2, 0.16, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#f21d2f" />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <torusGeometry args={[3.0, 0.16, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#ffe34d" />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <torusGeometry args={[2.8, 0.16, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#65b5ff" />
        </mesh>
      </group>

      {/* Building Marker Banner */}
      <Html position={[0, 4.4, 0]} center distanceFactor={20} pointerEvents="none">
        <div className="gm-building-marker">
          <span className="gm-marker-badge">HONORS</span>
          <span className="gm-marker-title">ACHIEVEMENT ISLAND 🏆</span>
        </div>
      </Html>
    </group>
  );
}

// ============================================================
// 4. COLLECTIBLE SKILL STARS (3D Spinning Sparklers)
// ============================================================
function CollectibleSkillStar({ star, isCollected }) {
  const meshRef = useRef();

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 2.5;
  });

  if (isCollected) return null;

  return (
    <group position={star.coords}>
      <Float speed={4} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={meshRef}>
          {/* 3D 8-Point Star Diamond Gem */}
          <mesh>
            <octahedronGeometry args={[0.35, 0]} />
            <meshStandardMaterial
              color={star.color}
              roughness={0.1}
              metalness={0.7}
              emissive={star.color}
              emissiveIntensity={0.6}
            />
          </mesh>
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.1}
              emissive="#ffffff"
              emissiveIntensity={0.8}
            />
          </mesh>
        </group>
      </Float>
      {/* Glowing Star Sparkles */}
      <Sparkles count={8} scale={[1.2, 1.2, 1.2]} size={2} color={star.color} />
    </group>
  );
}

// ============================================================
// 5. MINIATURE ENVIRONMENT & NATURE (Trees, Benches, Clouds, Roads)
// ============================================================
function DioramaEnvironment() {
  // Trees distribution
  const trees = useMemo(
    () => [
      [-7, 0, 16],
      [-19, 0, 14],
      [-18, 0, 4],
      [-5, 0, -18],
      [-18, 0, -6],
      [-19, 0, -18],
      [7, 0, 16],
      [19, 0, 14],
      [18, 0, 4],
      [5, 0, -18],
      [18, 0, -6],
      [19, 0, -18],
      [-8, 0, -22],
      [8, 0, -22],
    ],
    []
  );

  // Decorative Clouds
  const clouds = useMemo(
    () => [
      [-16, 9, -10],
      [18, 10, -8],
      [0, 11, 16],
      [-18, 8, 14],
      [16, 9, 14],
      [0, 12, -26],
    ],
    []
  );

  return (
    <>
      {/* MAIN FLOATING ISLAND TERRAIN */}
      <group position={[0, -0.6, 0]}>
        {/* Lush Grassy Surface (Top Layer) */}
        <mesh receiveShadow>
          <cylinderGeometry args={[25, 23, 1.2, 40]} />
          <meshStandardMaterial color="#a7d99b" roughness={0.8} />
        </mesh>
        {/* Rocky Underside Cliff */}
        <mesh position={[0, -1.8, 0]}>
          <coneGeometry args={[23, 3.0, 24]} />
          <meshStandardMaterial color="#78350f" roughness={0.9} />
        </mesh>
      </group>

      {/* CENTRAL COBBLESTONE PLAZA & CURVED ROADS */}
      <group position={[0, 0.03, 0]}>
        {/* Center Fountain / Plaza */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[4.2, 28]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[1.2, 1.4, 0.3, 16]} />
          <meshStandardMaterial color="#cbd5e1" />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.6, 12]} />
          <meshStandardMaterial color="#65b5ff" roughness={0.1} />
        </mesh>

        {/* Curved Roads connecting the 4 Quadrants */}
        {/* Road to BIMAWA (bottom-left) */}
        <mesh position={[-7, 0, 5]} rotation={[-Math.PI / 2, 0, -Math.PI / 5]}>
          <planeGeometry args={[3.2, 14]} />
          <meshStandardMaterial color="#fde047" roughness={0.8} />
        </mesh>
        {/* Road to DISKOMINFO (bottom-right) */}
        <mesh position={[7, 0, 5]} rotation={[-Math.PI / 2, 0, Math.PI / 5]}>
          <planeGeometry args={[3.2, 14]} />
          <meshStandardMaterial color="#fde047" roughness={0.8} />
        </mesh>
        {/* Road to FREELANCE (top-left) */}
        <mesh position={[-7, 0, -6]} rotation={[-Math.PI / 2, 0, Math.PI / 5]}>
          <planeGeometry args={[3.2, 14]} />
          <meshStandardMaterial color="#fde047" roughness={0.8} />
        </mesh>
        {/* Road to TECHNO (top-right) */}
        <mesh position={[7, 0, -6]} rotation={[-Math.PI / 2, 0, -Math.PI / 5]}>
          <planeGeometry args={[3.2, 14]} />
          <meshStandardMaterial color="#fde047" roughness={0.8} />
        </mesh>
        {/* Rainbow Arch Bridge leading to Achievement Island */}
        <mesh position={[0, 0.6, -18]} rotation={[0.1, 0, 0]}>
          <boxGeometry args={[3.0, 0.3, 11]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.6} />
        </mesh>
      </group>

      {/* PROCEDURAL LOW-POLY CARTOON TREES */}
      {trees.map(([tx, ty, tz], i) => (
        <group key={i} position={[tx, ty, tz]}>
          {/* Trunk */}
          <mesh position={[0, 0.7, 0]}>
            <cylinderGeometry args={[0.2, 0.28, 1.4, 8]} />
            <meshStandardMaterial color="#854d0e" roughness={0.9} />
          </mesh>
          {/* Foliage Spheres / Cones */}
          <mesh position={[0, 1.8, 0]}>
            <sphereGeometry args={[1.05, 12, 12]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#22c55e" : "#16a34a"} roughness={0.7} />
          </mesh>
          <mesh position={[0, 2.5, 0]}>
            <sphereGeometry args={[0.75, 10, 10]} />
            <meshStandardMaterial color="#86efac" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* PROCEDURAL DECORATIVE CLOUDS */}
      {clouds.map(([cx, cy, cz], i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.1} floatIntensity={0.4}>
          <group position={[cx, cy, cz]}>
            <mesh>
              <sphereGeometry args={[1.6, 12, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.2} opacity={0.92} transparent />
            </mesh>
            <mesh position={[-1.2, -0.2, 0]}>
              <sphereGeometry args={[1.1, 10, 10]} />
              <meshStandardMaterial color="#ffffff" roughness={0.2} opacity={0.92} transparent />
            </mesh>
            <mesh position={[1.2, -0.2, 0]}>
              <sphereGeometry args={[1.1, 10, 10]} />
              <meshStandardMaterial color="#ffffff" roughness={0.2} opacity={0.92} transparent />
            </mesh>
          </group>
        </Float>
      ))}
    </>
  );
}

// ============================================================
// 6. MAIN GAMEMODE APPLICATION COMPONENT
// ============================================================
export default function GameMode() {
  // Game Play & Scene States
  const [hasStarted, setHasStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Player Physics & Movement State
  const [playerPos, setPlayerPos] = useState({ x: 0, y: 0, z: 2 });
  const [playerRot, setPlayerRot] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [greeting, setGreeting] = useState(false);

  // Collectibles & Exploration State (Synced with localStorage)
  const [collectedStars, setCollectedStars] = useState(() => {
    try {
      const saved = localStorage.getItem("allisa_adventure_stars");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [discoveredLocations, setDiscoveredLocations] = useState(() => {
    try {
      const saved = localStorage.getItem("allisa_adventure_locations");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [unlockedAchievements, setUnlockedAchievements] = useState(() => {
    try {
      const saved = localStorage.getItem("allisa_adventure_achievements");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Active Modals & Dialogs
  const [activeCareerLocation, setActiveCareerLocation] = useState(null);
  const [showMapModal, setShowMapModal] = useState(false);
  const [nearbyLocation, setNearbyLocation] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Exit back to Read Mode
  const handleExitGame = () => {
    window.dispatchEvent(new CustomEvent("exitGameMode"));
  };

  // Reset all progress
  const handleResetAdventure = () => {
    playClickSound(!soundEnabled);
    setCollectedStars([]);
    setDiscoveredLocations([]);
    setUnlockedAchievements([]);
    setPlayerPos({ x: 0, y: 0, z: 2 });
    localStorage.removeItem("allisa_adventure_stars");
    localStorage.removeItem("allisa_adventure_locations");
    localStorage.removeItem("allisa_adventure_achievements");
    setIsPaused(false);
    showToast("🔄 Petualangan di-reset! Selamat menjelajah kembali!", "ADVENTURE RESET", "✨");
  };

  // Toast Notification Trigger
  const showToast = useCallback((title, badge = "NOTIFICATION", icon = "✨") => {
    setToastMessage({ title, badge, icon });
    setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  }, []);

  // Unlock Achievement Helper
  const triggerUnlockAchievement = useCallback(
    (achieveId) => {
      if (unlockedAchievements.includes(achieveId)) return;
      const meta = ACHIEVEMENTS_CONFIG.find((a) => a.id === achieveId);
      if (!meta) return;

      playAchievementSound(!soundEnabled);
      const updated = [...unlockedAchievements, achieveId];
      setUnlockedAchievements(updated);
      try {
        localStorage.setItem("allisa_adventure_achievements", JSON.stringify(updated));
      } catch {}

      showToast(`Achievement Unlocked: ${meta.title}!`, "ACHIEVEMENT UNLOCKED", meta.icon);
    },
    [unlockedAchievements, soundEnabled, showToast]
  );

  // Discover Location Helper
  const triggerDiscoverLocation = useCallback(
    (loc) => {
      setGreeting(true);
      setTimeout(() => setGreeting(false), 1500);

      if (!discoveredLocations.includes(loc.id)) {
        playDiscoverySound(!soundEnabled);
        const updated = [...discoveredLocations, loc.id];
        setDiscoveredLocations(updated);
        try {
          localStorage.setItem("allisa_adventure_locations", JSON.stringify(updated));
        } catch {}

        triggerUnlockAchievement("first_discovery");
        if (updated.length >= 4) {
          triggerUnlockAchievement("career_explorer");
        }
        if (loc.id === "achievement") {
          triggerUnlockAchievement("portfolio_master");
        }
      }
      setActiveCareerLocation(loc);
    },
    [discoveredLocations, soundEnabled, triggerUnlockAchievement]
  );

  // Collect Star Helper
  const handleCollectStar = useCallback(
    (star) => {
      if (collectedStars.includes(star.id)) return;
      playStarCollectSound(!soundEnabled);

      const updated = [...collectedStars, star.id];
      setCollectedStars(updated);
      try {
        localStorage.setItem("allisa_adventure_stars", JSON.stringify(updated));
      } catch {}

      showToast(`Skill Unlocked: ${star.name}!`, star.category, "⭐");

      if (updated.length >= 4) {
        triggerUnlockAchievement("star_collector");
      }
      if (updated.length >= SKILL_STARS_CONFIG.length) {
        triggerUnlockAchievement("all_star");
      }
    },
    [collectedStars, soundEnabled, triggerUnlockAchievement, showToast]
  );

  // Keyboard Movement Event Listener
  const keysDown = useRef({});
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!hasStarted || activeCareerLocation || showMapModal) {
        if (e.key === "Escape") {
          setActiveCareerLocation(null);
          setShowMapModal(false);
          setIsPaused(false);
        }
        return;
      }

      // Prevent arrow keys and space from scrolling the page or being consumed by OrbitControls
      const movementKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "w", "a", "s", "d", "W", "A", "S", "D"];
      if (movementKeys.includes(e.key)) {
        e.preventDefault();
      }

      keysDown.current[e.key.toLowerCase()] = true;

      // Interaction Key: 'E'
      if (e.key.toLowerCase() === "e" && nearbyLocation) {
        triggerDiscoverLocation(nearbyLocation);
      }

      // Jump Key: Space
      if (e.key === " " && !isJumping) {
        e.preventDefault();
        setIsJumping(true);
        playHopSound(!soundEnabled);
        setTimeout(() => setIsJumping(false), 450);
      }

      // Pause Key: Escape
      if (e.key === "Escape") {
        setIsPaused((prev) => !prev);
      }
    };

    const handleKeyUp = (e) => {
      keysDown.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [hasStarted, activeCareerLocation, showMapModal, nearbyLocation, isJumping, soundEnabled, triggerDiscoverLocation]);

  // Main Game Loop: Update player position & check collisions
  useEffect(() => {
    if (!hasStarted || isPaused || activeCareerLocation || showMapModal) return;

    let animId;
    const speed = 0.32;

    const gameLoop = () => {
      let dx = 0;
      let dz = 0;
      const k = keysDown.current;

      if (k["w"] || k["arrowup"]) dz -= 1;
      if (k["s"] || k["arrowdown"]) dz += 1;
      if (k["a"] || k["arrowleft"]) dx -= 1;
      if (k["d"] || k["arrowright"]) dx += 1;

      if (dx !== 0 || dz !== 0) {
        setIsMoving(true);
        const angle = Math.atan2(dx, dz);
        setPlayerRot(angle);

        setPlayerPos((prev) => {
          let nextX = prev.x + Math.sin(angle) * speed;
          let nextZ = prev.z + Math.cos(angle) * speed;

          // Boundary limit on the island diorama
          const maxDist = 24;
          const distFromCenter = Math.sqrt(nextX * nextX + nextZ * nextZ);
          if (distFromCenter > maxDist) {
            nextX = prev.x;
            nextZ = prev.z;
          }

          return { ...prev, x: nextX, z: nextZ };
        });
      } else {
        setIsMoving(false);
      }

      animId = requestAnimationFrame(gameLoop);
    };

    animId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animId);
  }, [hasStarted, isPaused, activeCareerLocation, showMapModal]);

  // Proximity Check for Career Buildings & Collectible Stars
  useEffect(() => {
    if (!hasStarted) return;

    // Check Buildings Proximity
    let foundNearby = null;
    for (const loc of CAREER_LOCATIONS) {
      const dist = Math.hypot(playerPos.x - loc.coords[0], playerPos.z - loc.coords[2]);
      if (dist < 4.2) {
        foundNearby = loc;
        break;
      }
    }
    setNearbyLocation(foundNearby);

    // Check Collectibles Collision
    for (const star of SKILL_STARS_CONFIG) {
      if (!collectedStars.includes(star.id)) {
        const starDist = Math.hypot(playerPos.x - star.coords[0], playerPos.z - star.coords[2]);
        if (starDist < 1.8) {
          handleCollectStar(star);
        }
      }
    }
  }, [playerPos, hasStarted, collectedStars, handleCollectStar]);

  // Overall Adventure Progress %
  const totalItems = CAREER_LOCATIONS.length + SKILL_STARS_CONFIG.length;
  const currentProgress = Math.round(
    ((discoveredLocations.length + collectedStars.length) / totalItems) * 100
  );

  return (
    <div className="gm-adventure-container">
      {/* 3D SCENE CANVAS */}
      <Canvas
        camera={{ position: [playerPos.x, 14, playerPos.z + 16], fov: 45 }}
        shadows
        className="gm-canvas-viewport"
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[18, 25, 18]} intensity={1.6} castShadow />
        <pointLight position={[-12, 16, -12]} intensity={0.8} color="#ffe34d" />

        <Stars radius={80} depth={50} count={2600} factor={4} saturation={0.5} />

        <Suspense fallback={null}>
          {/* Island Diorama Terrain & Nature */}
          <DioramaEnvironment />

          {/* 5 Procedural Career Buildings */}
          <BimawaBuilding
            position={CAREER_LOCATIONS[0].coords}
            isDiscovered={discoveredLocations.includes("bimawa")}
          />
          <DiskominfoBuilding
            position={CAREER_LOCATIONS[1].coords}
            isDiscovered={discoveredLocations.includes("diskominfo")}
          />
          <FreelanceStudioBuilding
            position={CAREER_LOCATIONS[2].coords}
            isDiscovered={discoveredLocations.includes("freelance")}
          />
          <TechnoMedicBuilding
            position={CAREER_LOCATIONS[3].coords}
            isDiscovered={discoveredLocations.includes("techno")}
          />
          <AchievementIslandBuilding
            position={CAREER_LOCATIONS[4].coords}
          />

          {/* 12 Collectible Skill Stars */}
          {SKILL_STARS_CONFIG.map((star) => (
            <CollectibleSkillStar
              key={star.id}
              star={star}
              isCollected={collectedStars.includes(star.id)}
            />
          ))}

          {/* Chibi Female Player Character */}
          <ChibiPlayerCharacter
            position={playerPos}
            rotation={playerRot}
            isMoving={isMoving}
            isJumping={isJumping}
            greeting={greeting}
          />
        </Suspense>

        {/* Third-Person Camera Tracker */}
        <OrbitControls
          target={[playerPos.x, 1.2, playerPos.z]}
          enablePan={false}
          enableKeys={false}
          maxPolarAngle={Math.PI / 2.15}
          minDistance={8}
          maxDistance={32}
        />
      </Canvas>

      {/* ================= IN-GAME HUD HEADER ================= */}
      {hasStarted && (
        <header className="gm-hud-top">
          {/* Left: Player Profile Pill */}
          <div className="gm-hud-profile-pill">
            <div className="gm-hud-chibi-badge">👩‍💻</div>
            <div className="gm-hud-profile-info">
              <span className="gm-hud-name">Allisa Fadya</span>
              <span className="gm-hud-quest-label">Career Adventure</span>
            </div>
          </div>

          {/* Center: Quest Progress Tracker */}
          <div className="gm-hud-center-tracker">
            <div className="gm-hud-stat-item" title="Lokasi karir yang sudah kamu temukan">
              <span className="gm-hud-stat-icon">🏛️</span>
              <span>{discoveredLocations.length} / 5</span>
            </div>
            <div className="gm-hud-stat-item" title="Bintang keahlian yang sudah dikumpulkan">
              <span className="gm-hud-stat-icon">⭐</span>
              <span>{collectedStars.length} / 12</span>
            </div>
            <div className="gm-hud-progress-wrap" title={`Kemajuan Petualangan: ${currentProgress}%`}>
              <div className="gm-hud-progress-bar" style={{ width: `${currentProgress}%` }} />
            </div>
          </div>

          {/* Right: Actions (Map, Sound, Pause, Exit) */}
          <div className="gm-hud-actions-group">
            <button
              type="button"
              className="gm-icon-btn"
              onClick={() => {
                playClickSound(!soundEnabled);
                setShowMapModal(true);
              }}
              title="Buka Peta Pulau Karir"
              aria-label="Map"
            >
              <Compass size={18} />
            </button>

            <button
              type="button"
              className="gm-icon-btn"
              onClick={() => setSoundEnabled((prev) => !prev)}
              title={soundEnabled ? "Mute SFX" : "Unmute SFX"}
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            <button
              type="button"
              className="gm-icon-btn"
              onClick={() => {
                playClickSound(!soundEnabled);
                setIsPaused(true);
              }}
              title="Pause Menu"
              aria-label="Pause"
            >
              <Pause size={18} />
            </button>

            <button
              type="button"
              className="gm-exit-pill-btn"
              onClick={handleExitGame}
              title="Kembali ke Mode Baca Portofolio"
            >
              <span>Mode Baca</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </header>
      )}

      {/* ================= PROXIMITY INTERACTION PROMPT ================= */}
      {hasStarted && nearbyLocation && !activeCareerLocation && (
        <div
          className="gm-proximity-prompt"
          onClick={() => triggerDiscoverLocation(nearbyLocation)}
          role="button"
          tabIndex={0}
        >
          <span className="gm-proximity-key">[E]</span>
          <span className="gm-proximity-text">
            Buka Info {nearbyLocation.name} ↗
          </span>
        </div>
      )}

      {/* ================= BOTTOM DESKTOP CONTROLS HINT ================= */}
      {hasStarted && !isPaused && (
        <div className="gm-hud-bottom-hint">
          <span>🎮 Gerak: <span className="gm-hint-tag">W A S D</span> / <span className="gm-hint-tag">Panah</span></span>
          <span>• Lompat: <span className="gm-hint-tag">Spasi</span></span>
          <span>• Interaksi: <span className="gm-hint-tag">E</span></span>
          <span>• Kamera: <span className="gm-hint-tag">Mouse Drag / Scroll</span></span>
        </div>
      )}

      {/* ================= MOBILE ON-SCREEN CONTROLS ================= */}
      {hasStarted && !activeCareerLocation && !showMapModal && (
        <div className="gm-mobile-controls-wrap sm:hidden">
          {/* Virtual D-Pad */}
          <div className="gm-dpad-container">
            <button
              type="button"
              className="gm-dpad-btn gm-dpad-up"
              onTouchStart={(e) => { e.preventDefault(); keysDown.current["w"] = true; }}
              onTouchEnd={(e) => { e.preventDefault(); keysDown.current["w"] = false; }}
              onMouseDown={() => (keysDown.current["w"] = true)}
              onMouseUp={() => (keysDown.current["w"] = false)}
              onMouseLeave={() => (keysDown.current["w"] = false)}
            >
              ▲
            </button>
            <button
              type="button"
              className="gm-dpad-btn gm-dpad-left"
              onTouchStart={(e) => { e.preventDefault(); keysDown.current["a"] = true; }}
              onTouchEnd={(e) => { e.preventDefault(); keysDown.current["a"] = false; }}
              onMouseDown={() => (keysDown.current["a"] = true)}
              onMouseUp={() => (keysDown.current["a"] = false)}
              onMouseLeave={() => (keysDown.current["a"] = false)}
            >
              ◀
            </button>
            <div className="gm-dpad-center">🕹️</div>
            <button
              type="button"
              className="gm-dpad-btn gm-dpad-down"
              onTouchStart={(e) => { e.preventDefault(); keysDown.current["s"] = true; }}
              onTouchEnd={(e) => { e.preventDefault(); keysDown.current["s"] = false; }}
              onMouseDown={() => (keysDown.current["s"] = true)}
              onMouseUp={() => (keysDown.current["s"] = false)}
              onMouseLeave={() => (keysDown.current["s"] = false)}
            >
              ▼
            </button>
            <button
              type="button"
              className="gm-dpad-btn gm-dpad-right"
              onTouchStart={(e) => { e.preventDefault(); keysDown.current["d"] = true; }}
              onTouchEnd={(e) => { e.preventDefault(); keysDown.current["d"] = false; }}
              onMouseDown={() => (keysDown.current["d"] = true)}
              onMouseUp={() => (keysDown.current["d"] = false)}
              onMouseLeave={() => (keysDown.current["d"] = false)}
            >
              ▶
            </button>
          </div>

          {/* Action Buttons: Jump & Interact */}
          <div className="gm-mobile-actions">
            <button
              type="button"
              className="gm-mobile-action-btn gm-jump-btn"
              onClick={() => {
                setIsJumping(true);
                playHopSound(!soundEnabled);
                setTimeout(() => setIsJumping(false), 450);
              }}
            >
              <span>JUMP</span>
            </button>

            {nearbyLocation && (
              <button
                type="button"
                className="gm-mobile-action-btn gm-interact-btn"
                onClick={() => triggerDiscoverLocation(nearbyLocation)}
              >
                <span>OPEN</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* ================= TOAST NOTIFICATION BANNER ================= */}
      {toastMessage && (
        <div className="gm-toast-container">
          <div className="gm-toast-item">
            <span className="gm-toast-icon">{toastMessage.icon}</span>
            <div className="gm-toast-content">
              <span className="gm-toast-badge">{toastMessage.badge}</span>
              <span className="gm-toast-title">{toastMessage.title}</span>
            </div>
          </div>
        </div>
      )}

      {/* ================= START SCREEN MODAL ================= */}
      {!hasStarted && (
        <div className="gm-start-overlay">
          <div className="gm-start-card">
            <span className="gm-start-badge">
              <SparklesIcon size={14} className="text-amber-500 animate-spin" />
              3D INTERACTIVE PORTFOLIO
            </span>

            <h1 className="gm-start-title">Allisa's Career Adventure</h1>
            <h2 className="gm-start-subtitle">Explore My World! ✿</h2>

            <div className="gm-start-speech-box">
              <div className="gm-speech-avatar">🧕</div>
              <p className="gm-start-speech-text">
                "Hi, I'm Allisa! Welcome to my little career world. Let's explore my journey together!"
              </p>
            </div>

            {/* Controls Guide Preview */}
            <div className="gm-controls-guide-grid">
              <div className="gm-control-chip">
                <span className="gm-control-key">WASD / Panah</span>
                <span>Jalan &amp; Lari</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">Spasi</span>
                <span>Lompat</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">E / Tombol</span>
                <span>Buka Karir</span>
              </div>
            </div>

            <div className="gm-start-actions">
              <button
                type="button"
                className="gm-btn-primary"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setHasStarted(true);
                  showToast("Gunakan WASD untuk berjalan menuju gedung karir!", "WELCOME", "🚀");
                }}
              >
                <span>Mulai Petualangan</span>
                <Play size={18} fill="#ffffff" />
              </button>

              <button
                type="button"
                className="gm-btn-secondary"
                onClick={handleExitGame}
              >
                Mode Baca 📖
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= CAREER CARD OVERLAY MODAL ================= */}
      {activeCareerLocation && (
        <div
          className="gm-career-modal-backdrop"
          onClick={() => setActiveCareerLocation(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="gm-career-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gm-card-close-btn"
              onClick={() => setActiveCareerLocation(null)}
              title="Tutup Kartu"
              aria-label="Tutup"
            >
              ✕
            </button>

            <span
              className="gm-card-header-badge"
              style={{ background: activeCareerLocation.badgeColor }}
            >
              STATION #{activeCareerLocation.num} • {activeCareerLocation.name}
            </span>

            <div className="gm-card-header-row">
              <div className="gm-card-icon-box">
                {activeCareerLocation.icon}
              </div>
              <div>
                <h3 className="gm-card-title">{activeCareerLocation.role}</h3>
                <div className="gm-card-org">{activeCareerLocation.org}</div>
                <div className="gm-card-period">📅 {activeCareerLocation.period}</div>
              </div>
            </div>

            <div className="gm-card-desc-box">
              <p className="gm-card-desc-text">{activeCareerLocation.desc}</p>
            </div>

            {/* Key Achievements Checklist */}
            <div className="gm-card-section-title">
              <CheckCircle size={15} className="text-emerald-600" />
              <span>Key Responsibilities &amp; Impact</span>
            </div>
            <div className="gm-card-highlights-list">
              {activeCareerLocation.highlights.map((h, idx) => (
                <div key={idx} className="gm-card-highlight-item">
                  <span className="text-emerald-500 font-bold">✔</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Documentation Photos if available */}
            {activeCareerLocation.photos && activeCareerLocation.photos.length > 0 && (
              <>
                <div className="gm-card-section-title">
                  <BookOpen size={15} className="text-blue-600" />
                  <span>Documentation Photos</span>
                </div>
                <div className="gm-card-photos-grid">
                  {activeCareerLocation.photos.map((src, i) => (
                    <img key={i} src={src} alt="Documentation" className="gm-card-photo-img" />
                  ))}
                </div>
              </>
            )}

            {/* Skill Tags */}
            <div className="gm-card-section-title">
              <SparklesIcon size={15} className="text-amber-500" />
              <span>Skills &amp; Technologies</span>
            </div>
            <div className="gm-card-skills-row">
              {activeCareerLocation.skills.map((s, i) => (
                <span key={i} className="gm-card-skill-pill">
                  {s}
                </span>
              ))}
            </div>

            {/* Modal Bottom Actions */}
            <div className="gm-card-actions">
              <a
                href="https://github.com/allisafdy"
                target="_blank"
                rel="noopener noreferrer"
                className="gm-btn-primary text-sm py-2.5 flex-1 inline-flex items-center justify-center gap-2"
              >
                <GithubIcon size={16} />
                <span>Lihat Kode di GitHub ↗</span>
              </a>

              <button
                type="button"
                className="gm-btn-secondary py-2.5 flex-1"
                onClick={() => setActiveCareerLocation(null)}
              >
                Lanjut Jelajah 🏃
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= INTERACTIVE MAP MODAL ================= */}
      {showMapModal && (
        <div
          className="gm-map-modal-backdrop"
          onClick={() => setShowMapModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="gm-map-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gm-card-close-btn"
              onClick={() => setShowMapModal(false)}
            >
              ✕
            </button>

            <div className="gm-map-header">
              <h3 className="gm-map-title">🗺️ Peta Pulau Karir Allisa</h3>
              <p className="text-xs text-gray-600 font-medium mt-1">
                Pilih stasiun karir untuk teleportasi langsung atau melihat rincian!
              </p>
            </div>

            <div className="gm-map-locations-list">
              {CAREER_LOCATIONS.map((loc) => {
                const isDiscovered = discoveredLocations.includes(loc.id);
                return (
                  <div
                    key={loc.id}
                    className={`gm-map-loc-item ${!isDiscovered ? "is-locked" : ""}`}
                    onClick={() => {
                      playClickSound(!soundEnabled);
                      // Teleport player near this location
                      setPlayerPos({ x: loc.coords[0], y: 0, z: loc.coords[2] + 4 });
                      setShowMapModal(false);
                      triggerDiscoverLocation(loc);
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{loc.icon}</span>
                      <div>
                        <div className="font-bold text-sm text-slate-900">{loc.name}</div>
                        <div className="text-xs text-gray-500 font-medium">{loc.period}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isDiscovered ? (
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-400">
                          Ditemukan ✔
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full border border-gray-300">
                          Kunjungi 🚀
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="gm-btn-secondary w-full py-2.5"
              onClick={() => setShowMapModal(false)}
            >
              Tutup Peta ✕
            </button>
          </div>
        </div>
      )}

      {/* ================= PAUSE MENU & ACHIEVEMENTS MODAL ================= */}
      {isPaused && (
        <div className="gm-career-modal-backdrop" role="dialog" aria-modal="true">
          <div className="gm-pause-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="gm-pause-title">⏸️ Petualangan Dijeda</h3>

            {/* Achievements Showcase Drawer */}
            <div className="gm-achievements-drawer">
              <div className="text-xs font-black uppercase text-amber-600 mb-2 flex items-center gap-1.5">
                <Trophy size={14} />
                <span>Pencapaian Petualangan ({unlockedAchievements.length} / {ACHIEVEMENTS_CONFIG.length})</span>
              </div>
              {ACHIEVEMENTS_CONFIG.map((ach) => {
                const isUnlocked = unlockedAchievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`gm-achieve-row ${isUnlocked ? "unlocked" : "locked"}`}
                  >
                    <span className="gm-achieve-icon">{ach.icon}</span>
                    <div>
                      <div className="font-bold text-xs text-slate-900">{ach.title}</div>
                      <div className="text-[11px] text-gray-500 font-medium">{ach.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="gm-pause-menu-list">
              <button
                type="button"
                className="gm-pause-btn"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setIsPaused(false);
                }}
              >
                <Play size={16} />
                <span>Lanjutkan Main</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn"
                onClick={() => setSoundEnabled((prev) => !prev)}
              >
                {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                <span>{soundEnabled ? "Matikan Suara (Mute)" : "Nyalakan Suara"}</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn"
                onClick={() => {
                  setIsPaused(false);
                  setShowMapModal(true);
                }}
              >
                <Compass size={16} />
                <span>Buka Peta Pulau</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn danger"
                onClick={handleResetAdventure}
              >
                <RotateCcw size={16} />
                <span>Reset Petualangan</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn"
                onClick={handleExitGame}
              >
                <span>Keluar ke Mode Baca 📖</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
