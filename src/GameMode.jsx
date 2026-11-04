// ============================================================
//  GameMode.jsx — Shinchan's 3D Interactive Adventure Quest
//  Interactive 3D Portfolio Explorer — React Three Fiber
// ============================================================

import React, { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Text,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { experiences, projects } from "./data/portfolio";
import "./GameMode.css";

// ─────────────────────────────────────────────────────────────
//  REALM / PORTAL CONFIGURATION
// ─────────────────────────────────────────────────────────────
const REALMS = [
  {
    id: "web",
    name: "Web Systems Realm",
    emoji: "💻",
    angle: 30,
    radius: 12,
    color: "#3b82f6",
    glowColor: "#60a5fa",
    label: "Web Development",
    desc: "Aplikasi rental kamera, landing page, dan sistem informasi",
    projectsList: projects.filter((p) => p.group === "web"),
  },
  {
    id: "data",
    name: "Data Science & AI Lab",
    emoji: "📊",
    angle: 90,
    radius: 12,
    color: "#a855f7",
    glowColor: "#c084fc",
    label: "Data & Scraping",
    desc: "Analisis statistik, machine learning clustering, dan scraping",
    projectsList: projects.filter((p) => p.group === "data"),
  },
  {
    id: "research",
    name: "DSS & Research Spire",
    emoji: "🔬",
    angle: 150,
    radius: 12,
    color: "#06b6d4",
    glowColor: "#67e8f9",
    label: "Research & DSS",
    desc: "SPK Infrastruktur Desa (AHP & WP) dan Aksara Bali OCR (VGG16)",
    projectsList: projects.filter((p) => p.group === "research"),
  },
  {
    id: "itm",
    name: "Healthcare IT Station",
    emoji: "🩺",
    angle: 210,
    radius: 12,
    color: "#10b981",
    glowColor: "#34d399",
    label: "PT Indo Techno Medic",
    desc: "SIMRS application helpdesk, issue triage & QA coordination",
    projectsList: [
      experiences.find((e) => e.id === "itm") || experiences[0],
      projects.find((p) => p.id === "simrs") || projects[projects.length - 1],
    ].filter(Boolean),
  },
  {
    id: "shopee",
    name: "E-Commerce Customer Bay",
    emoji: "💬",
    angle: 270,
    radius: 12,
    color: "#f97316",
    glowColor: "#fb923c",
    label: "Shopee & CS Operations",
    desc: "Live Chat seller problem handling & empathetic resolution",
    projectsList: [
      experiences.find((e) => e.id === "shopee") || experiences[1],
      experiences.find((e) => e.id === "bimawa") || experiences[2],
    ].filter(Boolean),
  },
  {
    id: "kominfo",
    name: "GovTech Digital Citadel",
    emoji: "🏢",
    angle: 330,
    radius: 12,
    color: "#eab308",
    glowColor: "#fde047",
    label: "Diskominfo IT Internship",
    desc: "Web development CodeIgniter 3 & digitalisasi arsip pemerintahan",
    projectsList: [
      experiences.find((e) => e.id === "diskominfo") || experiences[3],
      projects.find((p) => p.id === "magang") || projects[2],
    ].filter(Boolean),
  },
];

// Star collectible locations around the islands
const INITIAL_STARS = [
  { id: 1, pos: [0, 2.5, 4], collected: false },
  { id: 2, pos: [6, 2.8, -3], collected: false },
  { id: 3, pos: [-7, 2.5, 2], collected: false },
  { id: 4, pos: [3, 2.6, 7], collected: false },
  { id: 5, pos: [-4, 2.8, -6], collected: false },
];

// ─────────────────────────────────────────────────────────────
//  SOUND MANAGER (Synthesized Zero-latency Audio)
// ─────────────────────────────────────────────────────────────
const SoundManager = {
  ctx: null,
  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      this.ctx = new AudioContext();
    }
  },
  playJump() {
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.15);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (e) {}
  },
  playStarCollect() {
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      // High chime arpeggio: C6, E6, G6, C7
      [1046.5, 1318.5, 1567.98, 2093.0].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        const t = now + idx * 0.04;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.15, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    } catch (e) {}
  },
  playPortalWarp() {
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {}
  },
};

// ─────────────────────────────────────────────────────────────
//  3D CHARACTER: PROCEDURAL CHIBI SHINCHAN & SHIRO
// ─────────────────────────────────────────────────────────────
function ShinchanPlayer({ position, rotation, isMoving, isJumping }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    // Walk bounce animation
    if (isMoving && !isJumping) {
      groupRef.current.position.y =
        position[1] + Math.abs(Math.sin(state.clock.elapsedTime * 10)) * 0.18;
    } else {
      groupRef.current.position.y = position[1];
    }
  });

  return (
    <group
      ref={groupRef}
      position={[position[0], position[1], position[2]]}
      rotation={[0, rotation, 0]}
    >
      {/* Shadow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 16]} />
        <meshBasicMaterial color="#000" transparent opacity={0.3} />
      </mesh>

      {/* Shoes */}
      <mesh position={[-0.18, 0.12, 0]}>
        <boxGeometry args={[0.2, 0.18, 0.35]} />
        <meshToonMaterial color="#fff" />
      </mesh>
      <mesh position={[0.18, 0.12, 0]}>
        <boxGeometry args={[0.2, 0.18, 0.35]} />
        <meshToonMaterial color="#fff" />
      </mesh>

      {/* Yellow Shorts */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.38, 0.35, 0.3, 16]} />
        <meshToonMaterial color="#ffda58" />
      </mesh>

      {/* Red Shirt Body */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.42, 0.38, 0.5, 16]} />
        <meshToonMaterial color="#ed1c24" />
      </mesh>

      {/* Yellow Shirt Collar */}
      <mesh position={[0, 0.96, 0]}>
        <torusGeometry args={[0.26, 0.05, 8, 16]} />
        <meshToonMaterial color="#ffda58" />
      </mesh>

      {/* Shinchan Head */}
      <mesh position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.52, 24, 24]} />
        <meshToonMaterial color="#ffd1b3" />
      </mesh>

      {/* Iconic Hair (Black side shape) */}
      <mesh position={[0, 1.62, -0.08]}>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshToonMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[-0.32, 1.45, -0.1]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshToonMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.32, 1.45, -0.1]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshToonMaterial color="#1a1a1a" />
      </mesh>

      {/* Thick Iconic Eyebrows */}
      <mesh position={[-0.18, 1.46, 0.47]} rotation={[0, 0, -0.15]}>
        <boxGeometry args={[0.22, 0.08, 0.08]} />
        <meshBasicMaterial color="#000" />
      </mesh>
      <mesh position={[0.18, 1.46, 0.47]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[0.22, 0.08, 0.08]} />
        <meshBasicMaterial color="#000" />
      </mesh>

      {/* Big Anime Eyes */}
      <mesh position={[-0.17, 1.32, 0.48]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="#000" />
      </mesh>
      <mesh position={[0.17, 1.32, 0.48]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="#000" />
      </mesh>
      {/* Eye shine */}
      <mesh position={[-0.15, 1.35, 0.55]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color="#fff" />
      </mesh>
      <mesh position={[0.19, 1.35, 0.55]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color="#fff" />
      </mesh>

      {/* Rosy Cheeks */}
      <mesh position={[-0.34, 1.25, 0.4]}>
        <sphereGeometry args={[0.08, 10, 10]} />
        <meshToonMaterial color="#ff9999" />
      </mesh>
      <mesh position={[0.34, 1.25, 0.4]}>
        <sphereGeometry args={[0.08, 10, 10]} />
        <meshToonMaterial color="#ff9999" />
      </mesh>

      {/* Mini Shiro Companion following */}
      <group position={[0.85, 0.15, -0.4]}>
        {/* Shiro body */}
        <mesh position={[0, 0.18, 0]}>
          <sphereGeometry args={[0.22, 14, 14]} />
          <meshToonMaterial color="#ffffff" />
        </mesh>
        {/* Shiro head */}
        <mesh position={[0.14, 0.32, 0.1]}>
          <sphereGeometry args={[0.16, 14, 14]} />
          <meshToonMaterial color="#ffffff" />
        </mesh>
        {/* Shiro ears */}
        <mesh position={[0.1, 0.45, 0.05]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.06, 0.14, 0.06]} />
          <meshToonMaterial color="#ffffff" />
        </mesh>
        {/* Eyes & Nose */}
        <mesh position={[0.26, 0.33, 0.18]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#000" />
        </mesh>
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────
//  COLLECTIBLE CHOCOBI STARS
// ─────────────────────────────────────────────────────────────
function ChocobiStar({ star, onCollect }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current || star.collected) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 2.5;
    meshRef.current.position.y =
      star.pos[1] + Math.sin(state.clock.elapsedTime * 3 + star.id) * 0.2;
  });

  if (star.collected) return null;

  return (
    <group
      ref={meshRef}
      position={[star.pos[0], star.pos[1], star.pos[2]]}
      onClick={(e) => {
        e.stopPropagation();
        onCollect(star.id);
      }}
    >
      <mesh>
        <octahedronGeometry args={[0.5, 0]} />
        <meshToonMaterial color="#ffda58" emissive="#f59e0b" emissiveIntensity={0.6} />
      </mesh>
      <mesh scale={[1.2, 1.2, 1.2]}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshBasicMaterial color="#fff" wireframe transparent opacity={0.4} />
      </mesh>
      <Sparkles count={12} scale={1.8} size={2} color="#ffda58" />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────
//  FLOATING CENTRAL ISLAND & REALM GATES
// ─────────────────────────────────────────────────────────────
function CentralFloatingIsland() {
  return (
    <group position={[0, -0.4, 0]}>
      {/* Top Green Grass Layer */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[9, 9, 0.8, 32]} />
        <meshToonMaterial color="#4ade80" />
      </mesh>
      {/* Stone / Dirt Layer */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[8.5, 6.5, 1.2, 24]} />
        <meshToonMaterial color="#92400e" />
      </mesh>
      {/* Bottom Floating Rock Cone */}
      <mesh position={[0, -2.4, 0]}>
        <cylinderGeometry args={[6.5, 1.5, 2.0, 16]} />
        <meshToonMaterial color="#78350f" />
      </mesh>

      {/* Decorative Pathway / Golden Central Circle */}
      <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 3.2, 32]} />
        <meshBasicMaterial color="#fde047" transparent opacity={0.7} />
      </mesh>

      {/* Center Chocobi Crystal Spire */}
      <group position={[0, 1.5, 0]}>
        <mesh position={[0, 0.8, 0]}>
          <coneGeometry args={[0.8, 2.2, 6]} />
          <meshToonMaterial color="#ec4899" emissive="#db2777" emissiveIntensity={0.5} />
        </mesh>
        <Sparkles count={25} scale={3} size={3} color="#f472b6" />
      </group>
    </group>
  );
}

// Realm Gate
function RealmGate({ realm, onClick }) {
  const gateRef = useRef();
  const [hovered, setHovered] = useState(false);

  const angleRad = (realm.angle * Math.PI) / 180;
  const gx = Math.cos(angleRad) * realm.radius;
  const gz = Math.sin(angleRad) * realm.radius;

  useFrame((state) => {
    if (!gateRef.current) return;
    gateRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.5 + realm.angle) * 0.25;
  });

  return (
    <group position={[gx, 0, gz]}>
      {/* Mini Island Base */}
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[3.2, 2.0, 1.0, 16]} />
        <meshToonMaterial color={realm.color} />
      </mesh>

      <group
        ref={gateRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = "default";
        }}
        onClick={(e) => {
          e.stopPropagation();
          SoundManager.playPortalWarp();
          onClick(realm);
        }}
      >
        {/* Glowing Gate Arch */}
        <mesh position={[0, 2.2, 0]}>
          <torusGeometry args={[1.8, 0.18, 12, 32, Math.PI]} />
          <meshToonMaterial color={realm.color} emissive={realm.glowColor} emissiveIntensity={0.8} />
        </mesh>
        {/* Gate Pillars */}
        <mesh position={[-1.8, 1.1, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 2.2, 12]} />
          <meshToonMaterial color={realm.color} />
        </mesh>
        <mesh position={[1.8, 1.1, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 2.2, 12]} />
          <meshToonMaterial color={realm.color} />
        </mesh>

        {/* Portal Spinning Hologram Core */}
        <mesh position={[0, 1.6, 0]}>
          <ringGeometry args={[0.2, 1.5, 24]} />
          <meshBasicMaterial
            color={hovered ? "#ffffff" : realm.glowColor}
            side={THREE.DoubleSide}
            transparent
            opacity={hovered ? 0.85 : 0.6}
          />
        </mesh>

        {/* Floating Emoji Label */}
        <Text
          position={[0, 3.8, 0]}
          fontSize={0.8}
          color="#ffffff"
          outlineWidth={0.08}
          outlineColor="#000"
          fontWeight="bold"
          anchorX="center"
          anchorY="middle"
        >
          {realm.emoji} {realm.label}
        </Text>

        <Sparkles count={hovered ? 35 : 15} scale={3.5} size={hovered ? 3.5 : 2} color={realm.glowColor} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────
//  MAIN GAME MODE COMPONENT
// ─────────────────────────────────────────────────────────────
export default function GameMode() {
  const [started, setStarted] = useState(false);
  const [activeRealm, setActiveRealm] = useState(null);
  const [stars, setStars] = useState(INITIAL_STARS);
  const [score, setScore] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // Player state: X, Y, Z, rotation
  const [playerPos, setPlayerPos] = useState([0, 0.4, 1.5]);
  const [playerRot, setPlayerRot] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [isJumping, setIsJumping] = useState(false);

  // Keyboard navigation listener
  useEffect(() => {
    if (!started || activeRealm) return;
    SoundManager.init();

    const keysPressed = {};
    let animFrame = null;
    let velocityY = 0;
    let currentY = 0.4;

    const handleKeyDown = (e) => {
      keysPressed[e.key.toLowerCase()] = true;
      if (e.key === " " || e.key === "Spacebar") {
        if (!isJumping) {
          velocityY = 0.28;
          setIsJumping(true);
          SoundManager.playJump();
        }
      }
    };

    const handleKeyUp = (e) => {
      keysPressed[e.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // Game loop for player physics & movement
    const updateLoop = () => {
      setPlayerPos(([px, py, pz]) => {
        let dx = 0;
        let dz = 0;
        let moving = false;

        const speed = 0.16;

        if (keysPressed["w"] || keysPressed["arrowup"]) {
          dz -= speed;
          moving = true;
        }
        if (keysPressed["s"] || keysPressed["arrowdown"]) {
          dz += speed;
          moving = true;
        }
        if (keysPressed["a"] || keysPressed["arrowleft"]) {
          dx -= speed;
          moving = true;
        }
        if (keysPressed["d"] || keysPressed["arrowright"]) {
          dx += speed;
          moving = true;
        }

        setIsMoving(moving);

        if (moving) {
          setPlayerRot(Math.atan2(dx, dz));
        }

        // Jump physics
        currentY += velocityY;
        velocityY -= 0.016; // gravity
        if (currentY <= 0.4) {
          currentY = 0.4;
          velocityY = 0;
          setIsJumping(false);
        }

        // Clamp inside central island radius
        const newX = px + dx;
        const newZ = pz + dz;
        const distFromCenter = Math.sqrt(newX * newX + newZ * newZ);
        const maxRadius = 7.8;

        const finalX = distFromCenter > maxRadius ? (newX / distFromCenter) * maxRadius : newX;
        const finalZ = distFromCenter > maxRadius ? (newZ / distFromCenter) * maxRadius : newZ;

        // Check star collection collision
        stars.forEach((st) => {
          if (!st.collected) {
            const distStar = Math.hypot(finalX - st.pos[0], finalZ - st.pos[2]);
            if (distStar < 1.4) {
              handleCollectStar(st.id);
            }
          }
        });

        return [finalX, currentY, finalZ];
      });

      animFrame = requestAnimationFrame(updateLoop);
    };

    animFrame = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      cancelAnimationFrame(animFrame);
    };
  }, [started, activeRealm, isJumping, stars]);

  const handleCollectStar = (id) => {
    setStars((prev) =>
      prev.map((s) => (s.id === id ? { ...s, collected: true } : s))
    );
    setScore((s) => s + 100);
    SoundManager.playStarCollect();
  };

  const handleExit = () => {
    window.dispatchEvent(new CustomEvent("exitGameMode"));
  };

  const collectedCount = stars.filter((s) => s.collected).length;

  return (
    <div className="gm-root">
      <div className="gm-bg-gradient" />

      {!started ? (
        <div className="gm-splash">
          <div className="gm-splash-content">
            <div className="gm-splash-badge">🎮 3D ARCADE MODE</div>
            <h1 className="gm-splash-title">SHINCHAN'S PORTFOLIO QUEST</h1>
            <p className="gm-splash-sub">
              Kendalikan Shinchan & Shiro di kepulauan 3D, kumpulkan 5 Bintang Chocobi,
              dan masuki gerbang portal proyek portofolio Allisa!
            </p>

            <div className="gm-splash-instructions">
              <div className="inst-col">
                <strong>🕹️ Kontrol:</strong>
                <span>Tombol W, A, S, D / Panah</span>
              </div>
              <div className="inst-col">
                <strong>🦘 Melompat:</strong>
                <span>Tekan Spacebar</span>
              </div>
              <div className="inst-col">
                <strong>⭐ Misi:</strong>
                <span>Kumpulkan 5 Bintang Chocobi</span>
              </div>
            </div>

            <button
              className="btn btn-chocobi gm-start-game-btn"
              onClick={() => {
                SoundManager.init();
                setStarted(true);
              }}
            >
              ▶ MULAI PETUALANGAN GAME 3D
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* THREE.js WebGL Canvas */}
          <Canvas
            className="gm-canvas"
            camera={{ position: [0, 14, 22], fov: 50 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.8} />
            <directionalLight position={[10, 20, 15]} intensity={1.5} castShadow />
            <pointLight position={[0, 6, 0]} intensity={2} color="#ffda58" />

            <Stars radius={80} depth={50} count={3000} factor={4} fade speed={1.5} />

            <Suspense fallback={null}>
              <CentralFloatingIsland />

              {/* Controllable Player Shinchan */}
              <ShinchanPlayer
                position={playerPos}
                rotation={playerRot}
                isMoving={isMoving}
                isJumping={isJumping}
              />

              {/* Collectible Chocobi Stars */}
              {stars.map((star) => (
                <ChocobiStar
                  key={star.id}
                  star={star}
                  onCollect={handleCollectStar}
                />
              ))}

              {/* 6 Realm Gates */}
              {REALMS.map((realm) => (
                <RealmGate
                  key={realm.id}
                  realm={realm}
                  onClick={(r) => {
                    setActiveRealm(r);
                  }}
                />
              ))}

              <OrbitControls
                enablePan={false}
                minDistance={10}
                maxDistance={32}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI / 2.3}
                autoRotate={!isMoving && !activeRealm}
                autoRotateSpeed={0.5}
              />
            </Suspense>
          </Canvas>

          {/* Arcade HUD Overlay */}
          <header className="gm-hud-header">
            <div className="gm-hud-profile">
              <div className="gm-hud-avatar">👦</div>
              <div>
                <div className="gm-hud-name">SHINCHAN & SHIRO</div>
                <div className="gm-hud-hp-bar">
                  <div className="gm-hud-hp-fill" style={{ width: "100%" }} />
                </div>
              </div>
            </div>

            <div className="gm-hud-quest-pill">
              <span className="quest-label">⭐ BINTANG CHOCOBI:</span>
              <strong className="quest-val">
                {collectedCount} / 5
              </strong>
            </div>

            <div className="gm-hud-score-pill">
              <span className="score-label">SCORE:</span>
              <strong className="score-val">{score} PTS</strong>
            </div>

            <div className="gm-hud-actions">
              <button
                type="button"
                className="gm-hud-btn"
                onClick={() => setIsMuted((m) => !m)}
                title="Mute Sound"
              >
                {isMuted ? "🔇" : "🔊"}
              </button>
              <button
                type="button"
                className="btn btn-chocobi gm-exit-btn"
                onClick={handleExit}
              >
                📖 Mode Baca
              </button>
            </div>
          </header>

          {/* Quest Banner if Completed */}
          {collectedCount === 5 && (
            <div className="gm-quest-banner animate-bounce">
              🎉 HEBAT! SEMUA BINTANG TERKUMPUL! TITLE UNLOCKED: "MASTER DEVELOPER" 🏆
            </div>
          )}

          {/* Realm Quick Teleport Buttons on Bottom */}
          <nav className="gm-quick-realms-bar" aria-label="Quick Travel">
            <span className="quick-label">⚡ GERBANG PROYEK:</span>
            {REALMS.map((r) => (
              <button
                key={r.id}
                type="button"
                className="gm-quick-pill"
                onClick={() => {
                  SoundManager.playPortalWarp();
                  setActiveRealm(r);
                }}
              >
                <span>{r.emoji}</span>
                <span>{r.label}</span>
              </button>
            ))}
          </nav>

          {/* On-Screen D-Pad for Mobile / Mouse Controls */}
          <div className="gm-onscreen-controls">
            <div className="gm-dpad">
              <button
                className="dpad-btn up"
                onMouseDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "w" }))}
                onMouseUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "w" }))}
              >
                ▲
              </button>
              <div className="dpad-row">
                <button
                  className="dpad-btn left"
                  onMouseDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "a" }))}
                  onMouseUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "a" }))}
                >
                  ◀
                </button>
                <button
                  className="dpad-btn down"
                  onMouseDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "s" }))}
                  onMouseUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "s" }))}
                >
                  ▼
                </button>
                <button
                  className="dpad-btn right"
                  onMouseDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "d" }))}
                  onMouseUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "d" }))}
                >
                  ▶
                </button>
              </div>
            </div>

            <button
              className="gm-jump-btn"
              onMouseDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: " " }))}
              onMouseUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: " " }))}
            >
              🦘 LOMPAT
            </button>
          </div>

          {/* ================= HOLOGRAM PROJECT DATA TERMINAL MODAL ================= */}
          {activeRealm && (
            <div className="gm-terminal-backdrop" onClick={() => setActiveRealm(null)}>
              <div
                className="gm-terminal-window"
                onClick={(e) => e.stopPropagation()}
                style={{ borderColor: activeRealm.color }}
              >
                <div
                  className="gm-terminal-header"
                  style={{ background: activeRealm.color }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{activeRealm.emoji}</span>
                    <h2 className="font-comic text-xl text-white">
                      {activeRealm.name}
                    </h2>
                  </div>
                  <button
                    className="gm-terminal-close-btn"
                    onClick={() => setActiveRealm(null)}
                  >
                    ✕
                  </button>
                </div>

                <div className="gm-terminal-body">
                  <p className="gm-terminal-desc">{activeRealm.desc}</p>

                  <div className="gm-terminal-projects-grid">
                    {activeRealm.projectsList.map((item, idx) => {
                      const title = item.title || item.role || item.place;
                      const desc = item.desc || item.description || item.details;
                      const tags = item.tags || item.highlights || [];
                      const githubUrl =
                        item.github && item.github.trim() !== ""
                          ? item.github
                          : `https://github.com/allisafdy?tab=repositories&q=${encodeURIComponent(
                              (title || "").toLowerCase().split(" ")[0]
                            )}`;

                      return (
                        <div key={idx} className="gm-terminal-card">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-base text-yellow-300">
                              {title}
                            </h3>
                            <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded">
                              {item.category || item.place || "PROJECT"}
                            </span>
                          </div>

                          <p className="text-xs text-slate-200 line-clamp-3 mb-2 leading-relaxed">
                            {desc}
                          </p>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {tags.map((t) => (
                              <span
                                key={t}
                                className="text-[10px] bg-white/10 text-emerald-300 px-1.5 py-0.5 rounded border border-white/20"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gm-terminal-github-btn"
                            title="Buka kode di GitHub"
                          >
                            <span>Buka di GitHub ↗</span>
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
