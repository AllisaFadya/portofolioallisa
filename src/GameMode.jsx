// ============================================================
//  GameMode.jsx — "Mount Allisa Obby — Roblox Summit Career Expedition"
//  3D Roblox-Style Mountain Climb & Obby Course
//  Pass Obstacles, Reach Career Checkpoints (CP 1 - CP 6),
//  Reach the Summit Peak, Hoist Bendera Merah Putih,
//  and Replay or Return to Read Mode!
// ============================================================

import React, { useRef, useState, useEffect, useCallback, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Float } from "@react-three/drei";
import * as THREE from "three";
import { experiences } from "./data/portfolio";
import GithubIcon from "./components/GithubIcon";
import {
  playMarioJumpSound,
  playMarioCoinSound,
  playMarioBumpSound,
  playMarioFlagSound,
  playDiscoverySound,
  playAchievementSound,
  playHopSound,
  playClickSound,
} from "./utils/audio";
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Trophy,
  Pause,
  Play,
  Compass,
  ArrowRight,
  CheckCircle,
  BookOpen,
  Flag,
  Mountain,
} from "lucide-react";
import "./GameMode.css";

// ============================================================
// 1. ROBLOX MOUNT OBBY DATA & CHECKPOINTS
// ============================================================
const GRAVITY = -26;
const JUMP_VY = 12.4;
const JUMPPAD_VY = 18.2;
const RUN_SPEED = 9.0;
const SUMMIT_Z = -151.0;
const SUMMIT_Y = 22.8;
const FLAGPOLE_POS = [0, SUMMIT_Y, -154.0];

// Chronological journey ascending Mount Allisa (2023 -> 2026)
const STATION_ORDER_IDS = [
  "jayadigital",
  "diskominfo",
  "bimawa",
  "freelance",
  "shopee",
  "itm",
];

const CP_STYLES = {
  jayadigital: { cpNum: 1, shortName: "JAYA DIGITAL", color: "#f472b6" },
  diskominfo: { cpNum: 2, shortName: "DISKOMINFO", color: "#60a5fa" },
  bimawa: { cpNum: 3, shortName: "BIMAWA UAD", color: "#fbbf24" },
  freelance: { cpNum: 4, shortName: "FREELANCE", color: "#a78bfa" },
  shopee: { cpNum: 5, shortName: "SHOPEE ID", color: "#fb923c" },
  itm: { cpNum: 6, shortName: "TECHNO MEDIC", color: "#34d399" },
};

// All mountain platforms from Base Camp (y=0) to Summit (y=22.8)
// Platform 'y' is the TOP surface elevation where the player stands.
const PLATFORMS = [
  // Base Camp
  { id: "base", x: 0, y: 0, z: 22, w: 9.5, d: 9.5, h: 1.8, color: "#4ade80", kind: "base" },

  // Stage 1 -> CP 1
  { id: "s1_1", x: 0, y: 0.8, z: 14.5, w: 4.6, d: 3.6, h: 1.0, color: "#fbbf24", kind: "obby" },
  { id: "s1_2", x: 2.2, y: 1.6, z: 9.5, w: 4.4, d: 3.6, h: 1.0, color: "#f97316", kind: "obby" },
  { id: "s1_3", x: 0, y: 2.4, z: 4.0, w: 4.6, d: 5.2, h: 0.8, color: "#a16207", kind: "bridge" },
  { id: "cp_0", x: 0, y: 3.2, z: -3.5, w: 7.8, d: 7.0, h: 1.6, color: "#cbd5e1", kind: "cp", cpIndex: 0 },

  // Stage 2 -> CP 2 (Moving Roblox Platforms)
  { id: "s2_m1", x: 0, y: 4.0, z: -10.5, w: 4.4, d: 3.8, h: 0.9, color: "#38bdf8", kind: "moving", moveAxis: "x", moveAmp: 2.3, moveSpeed: 1.25 },
  { id: "s2_2", x: -2.8, y: 5.0, z: -16.5, w: 4.6, d: 3.8, h: 1.0, color: "#818cf8", kind: "obby" },
  { id: "s2_m2", x: 0.5, y: 5.8, z: -22.5, w: 4.4, d: 3.8, h: 0.9, color: "#38bdf8", kind: "moving", moveAxis: "x", moveAmp: 2.1, moveSpeed: 1.45 },
  { id: "cp_1", x: 3.0, y: 6.6, z: -29.5, w: 7.8, d: 7.0, h: 1.6, color: "#cbd5e1", kind: "cp", cpIndex: 1 },

  // Stage 3 -> CP 3 (Neon Laser Bridge & Jump Pad)
  { id: "s3_1", x: 3.0, y: 7.2, z: -39.0, w: 4.8, d: 10.0, h: 1.0, color: "#e2e8f0", kind: "obby" },
  { id: "s3_2", x: 0.0, y: 8.2, z: -46.5, w: 4.5, d: 3.6, h: 1.0, color: "#34d399", kind: "obby" },
  { id: "s3_pad", x: -3.0, y: 8.6, z: -52.5, w: 4.6, d: 4.2, h: 1.0, color: "#22d3ee", kind: "jumppad" },
  { id: "cp_2", x: -3.0, y: 10.2, z: -60.5, w: 7.8, d: 7.0, h: 1.6, color: "#cbd5e1", kind: "cp", cpIndex: 2 },

  // Stage 4 -> CP 4 (Spinning Sweeper Arena & Floating Rocks)
  { id: "s4_sw", x: 0.0, y: 11.0, z: -70.0, w: 7.6, d: 9.0, h: 1.2, color: "#f8fafc", kind: "obby" },
  { id: "s4_2", x: 3.0, y: 12.2, z: -77.5, w: 4.4, d: 3.6, h: 1.0, color: "#a78bfa", kind: "obby" },
  { id: "s4_3", x: 0.5, y: 13.4, z: -83.5, w: 4.4, d: 3.6, h: 1.0, color: "#c084fc", kind: "obby" },
  { id: "cp_3", x: -2.0, y: 14.2, z: -90.5, w: 7.8, d: 7.0, h: 1.6, color: "#cbd5e1", kind: "cp", cpIndex: 3 },

  // Stage 5 -> CP 5 (Rainbow Cloud Pads)
  { id: "s5_1", x: -4.8, y: 15.0, z: -97.0, w: 4.4, d: 3.6, h: 0.9, color: "#f472b6", kind: "obby" },
  { id: "s5_2", x: -1.4, y: 16.0, z: -102.5, w: 4.4, d: 3.6, h: 0.9, color: "#fb7185", kind: "moving", moveAxis: "y", moveAmp: 0.55, moveSpeed: 1.6 },
  { id: "s5_3", x: 2.5, y: 17.0, z: -108.0, w: 4.4, d: 3.6, h: 0.9, color: "#facc15", kind: "obby" },
  { id: "cp_4", x: 2.5, y: 17.8, z: -115.0, w: 7.8, d: 7.0, h: 1.6, color: "#cbd5e1", kind: "cp", cpIndex: 4 },

  // Stage 6 -> CP 6 -> SUMMIT PEAK
  { id: "s6_1", x: 0.0, y: 18.8, z: -121.5, w: 4.8, d: 3.8, h: 1.1, color: "#94a3b8", kind: "rock" },
  { id: "s6_2", x: 0.0, y: 19.8, z: -128.0, w: 5.0, d: 6.2, h: 1.1, color: "#64748b", kind: "rock" },
  { id: "cp_5", x: 0.0, y: 20.8, z: -136.0, w: 8.0, d: 7.0, h: 1.6, color: "#cbd5e1", kind: "cp", cpIndex: 5 },
  { id: "s6_3", x: 0.0, y: 21.8, z: -142.5, w: 5.8, d: 3.8, h: 1.2, color: "#e2e8f0", kind: "rock" },
  { id: "summit", x: 0.0, y: SUMMIT_Y, z: SUMMIT_Z, w: 13.0, d: 12.0, h: 2.4, color: "#f8fafc", kind: "summit" },
];

// Neon Laser Hazards (touching respawns safely at last CP!)
const LASERS = [
  { id: "l1", x: 3.0, y: 7.62, z: -36.8, w: 4.6, r: 0.16 },
  { id: "l2", x: 3.0, y: 7.62, z: -41.2, w: 4.6, r: 0.16 },
  { id: "l3", x: 0.0, y: 20.22, z: -128.0, w: 4.8, r: 0.16 },
];

// Rotating Sweeper Bar on Stage 4
const SWEEPER = { x: 0.0, y: 11.55, z: -70.0, length: 6.6, speed: 1.85 };

// Collectible Coins along the climb
const INITIAL_COINS = [
  { id: "c1", x: 0, y: 1.9, z: 14.5 },
  { id: "c2", x: 2.2, y: 2.7, z: 9.5 },
  { id: "c3", x: 0, y: 3.5, z: 4.0 },
  { id: "c4", x: -2.8, y: 6.1, z: -16.5 },
  { id: "c5", x: 3.0, y: 8.5, z: -36.8 },
  { id: "c6", x: 3.0, y: 8.5, z: -41.2 },
  { id: "c7", x: 0.0, y: 9.3, z: -46.5 },
  { id: "c8", x: -3.0, y: 13.4, z: -56.5 },
  { id: "c9", x: 0.0, y: 12.6, z: -70.0 },
  { id: "c10", x: 3.0, y: 13.3, z: -77.5 },
  { id: "c11", x: -4.8, y: 16.1, z: -97.0 },
  { id: "c12", x: 2.5, y: 18.1, z: -108.0 },
  { id: "c13", x: 0.0, y: 21.1, z: -128.0 },
  { id: "c14", x: 0.0, y: 23.0, z: -142.5 },
];

const ACHIEVEMENTS_CONFIG = [
  { id: "first_cp", title: "Pendaki Pemula!", desc: "Reach Checkpoint 1 on Mount Allisa", icon: "🥾" },
  { id: "halfway", title: "Setengah Puncak!", desc: "Reach Checkpoint 3 halfway up the mountain", icon: "⛰️" },
  { id: "all_cp", title: "Master Pendaki", desc: "Unlock all 6 Career Checkpoints", icon: "🚩" },
  { id: "coin_hunter", title: "Obby Collector", desc: "Collect 8+ Golden Roblox Coins", icon: "🪙" },
  { id: "summit_flag", title: "Sang Penakluk Puncak!", desc: "Hoist Bendera Merah Putih at the Summit", icon: "🇮🇩" },
];

// ============================================================
// 2. 3D VISUAL COMPONENTS (Roblox Avatar, Mountain, Flag, Obby)
// ============================================================

function RobloxAllisaAvatar({ meshRef, animRef }) {
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();

  useFrame(() => {
    const anim = animRef.current;
    if (!leftArmRef.current || !rightArmRef.current || !leftLegRef.current || !rightLegRef.current) {
      return;
    }

    if (anim.celebrating) {
      // Cheering / saluting arms up!
      const t = performance.now() * 0.006;
      leftArmRef.current.rotation.x = -2.6 + Math.sin(t) * 0.25;
      rightArmRef.current.rotation.x = -2.6 - Math.sin(t) * 0.25;
      leftLegRef.current.rotation.x = 0;
      rightLegRef.current.rotation.x = 0;
    } else if (!anim.grounded) {
      // Classic Roblox Jump Pose
      leftArmRef.current.rotation.x = -2.1;
      rightArmRef.current.rotation.x = -2.1;
      leftLegRef.current.rotation.x = 0.45;
      rightLegRef.current.rotation.x = -0.35;
    } else if (anim.speed > 0.6) {
      // Snappy Roblox Run Swing
      const swing = Math.sin(anim.runPhase) * 0.75;
      leftArmRef.current.rotation.x = swing;
      rightArmRef.current.rotation.x = -swing;
      leftLegRef.current.rotation.x = -swing;
      rightLegRef.current.rotation.x = swing;
    } else {
      leftArmRef.current.rotation.x *= 0.8;
      rightArmRef.current.rotation.x *= 0.8;
      leftLegRef.current.rotation.x *= 0.8;
      rightLegRef.current.rotation.x *= 0.8;
    }
  });

  return (
    <group ref={meshRef} position={[0, 0, 22]}>
      {/* Shadow blob */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[0.48, 20]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.28} />
      </mesh>

      {/* Left Leg (Pivot at hip y=0.72) */}
      <group ref={leftLegRef} position={[-0.2, 0.72, 0]}>
        <mesh position={[0, -0.36, 0]} castShadow>
          <boxGeometry args={[0.34, 0.7, 0.36]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.6} />
        </mesh>
        {/* Hiking boot */}
        <mesh position={[0, -0.64, 0.04]} castShadow>
          <boxGeometry args={[0.36, 0.16, 0.44]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.2, 0.72, 0]}>
        <mesh position={[0, -0.36, 0]} castShadow>
          <boxGeometry args={[0.34, 0.7, 0.36]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.64, 0.04]} castShadow>
          <boxGeometry args={[0.36, 0.16, 0.44]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      </group>

      {/* Blocky Torso (Red Hiker Jacket + Backpack!) */}
      <mesh position={[0, 1.12, 0]} castShadow>
        <boxGeometry args={[0.78, 0.78, 0.44]} />
        <meshStandardMaterial color="#ef4444" roughness={0.5} />
      </mesh>
      {/* Cute Yellow Adventure Scarf */}
      <mesh position={[0, 1.46, 0]}>
        <boxGeometry args={[0.82, 0.12, 0.48]} />
        <meshStandardMaterial color="#fde047" />
      </mesh>
      {/* Hiking Backpack */}
      <mesh position={[0, 1.14, -0.3]} castShadow>
        <boxGeometry args={[0.56, 0.58, 0.24]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.6} />
      </mesh>

      {/* Left Arm (Pivot at shoulder y=1.45) */}
      <group ref={leftArmRef} position={[-0.56, 1.44, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <boxGeometry args={[0.3, 0.68, 0.32]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
        <mesh position={[0, -0.62, 0]}>
          <boxGeometry args={[0.26, 0.16, 0.28]} />
          <meshStandardMaterial color="#fed7aa" />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.56, 1.44, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <boxGeometry args={[0.3, 0.68, 0.32]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
        <mesh position={[0, -0.62, 0]}>
          <boxGeometry args={[0.26, 0.16, 0.28]} />
          <meshStandardMaterial color="#fed7aa" />
        </mesh>
      </group>

      {/* Roblox Blocky Head + Hijab Hood */}
      <group position={[0, 1.78, 0]}>
        {/* Outer Hijab */}
        <mesh castShadow>
          <boxGeometry args={[0.64, 0.62, 0.62]} />
          <meshStandardMaterial color="#fef08a" roughness={0.5} />
        </mesh>
        {/* Face front */}
        <mesh position={[0, -0.02, 0.08]}>
          <boxGeometry args={[0.5, 0.46, 0.5]} />
          <meshStandardMaterial color="#ffdfc4" />
        </mesh>
        {/* Cute Eyes (on +Z side = forward relative to avatar local space) */}
        <mesh position={[-0.12, 0.03, 0.335]}>
          <boxGeometry args={[0.07, 0.1, 0.02]} />
          <meshBasicMaterial color="#111111" />
        </mesh>
        <mesh position={[0.12, 0.03, 0.335]}>
          <boxGeometry args={[0.07, 0.1, 0.02]} />
          <meshBasicMaterial color="#111111" />
        </mesh>
        {/* Smile */}
        <mesh position={[0, -0.1, 0.335]}>
          <boxGeometry args={[0.16, 0.04, 0.02]} />
          <meshBasicMaterial color="#111111" />
        </mesh>
      </group>
    </group>
  );
}

// Low-poly Mountain Scenery & Alpine Pine Trees surrounding the climb
function MountainScenery() {
  const pineTrees = useMemo(
    () => [
      [-10, -2, 16, 1.2],
      [11, -1, 14, 1.4],
      [-11, 2, -6, 1.3],
      [12, 4, -18, 1.5],
      [-12, 6, -34, 1.4],
      [12, 8, -48, 1.3],
      [-11, 10, -64, 1.5],
      [12, 12, -80, 1.3],
      [-12, 14, -96, 1.4],
      [11, 16, -112, 1.2],
      [-10, 18, -128, 1.2],
      [10, 19, -138, 1.3],
    ],
    []
  );

  const clouds = useMemo(
    () => [
      [-18, 14, 5],
      [18, 16, -22],
      [-20, 22, -55],
      [20, 25, -88],
      [-16, 28, -125],
      [16, 30, -152],
    ],
    []
  );

  return (
    <group>
      {/* Distant Scenic Mountain Peaks (Left & Right Flanks) */}
      <mesh position={[-24, 6, -30]} receiveShadow>
        <coneGeometry args={[22, 34, 6]} />
        <meshStandardMaterial color="#22c55e" flatShading />
      </mesh>
      <mesh position={[26, 8, -55]} receiveShadow>
        <coneGeometry args={[24, 38, 6]} />
        <meshStandardMaterial color="#16a34a" flatShading />
      </mesh>
      <mesh position={[-26, 12, -95]} receiveShadow>
        <coneGeometry args={[26, 44, 6]} />
        <meshStandardMaterial color="#15803d" flatShading />
      </mesh>
      {/* Snow-capped Twin Peak behind the Summit */}
      <mesh position={[0, 12, -172]} receiveShadow>
        <coneGeometry args={[32, 48, 7]} />
        <meshStandardMaterial color="#64748b" flatShading />
      </mesh>
      <mesh position={[0, 30, -172]}>
        <coneGeometry args={[10.5, 13, 7]} />
        <meshStandardMaterial color="#ffffff" flatShading />
      </mesh>

      {/* Main Mountain Slope Under the Trail */}
      <mesh position={[0, 8, -68]} rotation={[-0.145, 0, 0]} receiveShadow>
        <boxGeometry args={[34, 18, 195]} />
        <meshStandardMaterial color="#4ade80" roughness={0.95} />
      </mesh>

      {/* Blocky Roblox Pine Trees */}
      {pineTrees.map(([x, y, z, scale], i) => (
        <group key={i} position={[x, y, z]} scale={scale}>
          <mesh position={[0, 1.2, 0]} castShadow>
            <boxGeometry args={[0.7, 2.4, 0.7]} />
            <meshStandardMaterial color="#78350f" />
          </mesh>
          <mesh position={[0, 3.0, 0]} castShadow>
            <coneGeometry args={[1.9, 2.6, 5]} />
            <meshStandardMaterial color="#15803d" flatShading />
          </mesh>
          <mesh position={[0, 4.4, 0]} castShadow>
            <coneGeometry args={[1.4, 2.2, 5]} />
            <meshStandardMaterial color="#16a34a" flatShading />
          </mesh>
        </group>
      ))}

      {/* Floating Fluffy Roblox Clouds */}
      {clouds.map(([x, y, z], i) => (
        <Float key={i} speed={1.2} floatIntensity={0.8}>
          <group position={[x, y, z]}>
            <mesh>
              <boxGeometry args={[5.5, 1.6, 3.2]} />
              <meshStandardMaterial color="#ffffff" roughness={0.9} />
            </mesh>
            <mesh position={[1.5, 0.9, 0]}>
              <boxGeometry args={[2.8, 1.2, 2.4]} />
              <meshStandardMaterial color="#ffffff" roughness={0.9} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

// Bendera Merah Putih Flagpole at the Summit!
function SummitRedWhiteFlagpole({ flagProgressRef }) {
  const flagGroupRef = useRef();
  const topClothRef = useRef();
  const bottomClothRef = useRef();

  useFrame((state) => {
    const prog = flagProgressRef.current; // 0 (bottom waiting) -> 1 (top raised!)
    const t = state.clock.elapsedTime;
    if (flagGroupRef.current) {
      const targetY = 1.2 + prog * 5.2;
      flagGroupRef.current.position.y += (targetY - flagGroupRef.current.position.y) * 0.12;
    }
    if (topClothRef.current && bottomClothRef.current) {
      const wave = Math.sin(t * 6.5) * (0.08 + prog * 0.12);
      topClothRef.current.rotation.y = wave;
      bottomClothRef.current.rotation.y = wave;
    }
  });

  return (
    <group position={FLAGPOLE_POS}>
      {/* Golden Summit Pedestal */}
      <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.6, 0.5, 2.6]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.35} />
      </mesh>
      {/* Flagpole */}
      <mesh position={[0, 3.8, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.15, 7.2, 12]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Pole Gold Sphere */}
      <mesh position={[0, 7.5, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#ffe34d" emissive="#f59e0b" emissiveIntensity={0.4} />
      </mesh>

      {/* BENDERA MERAH PUTIH */}
      <group ref={flagGroupRef} position={[0, 1.2, 0]}>
        {/* Red Half (Top) */}
        <mesh ref={topClothRef} position={[1.45, 0.45, 0]} castShadow>
          <boxGeometry args={[2.8, 0.9, 0.08]} />
          <meshStandardMaterial color="#ef4444" roughness={0.5} />
        </mesh>
        {/* White Half (Bottom) */}
        <mesh ref={bottomClothRef} position={[1.45, -0.45, 0]} castShadow>
          <boxGeometry args={[2.8, 0.9, 0.08]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
      </group>

      {/* Summit Sign */}
      <Html position={[0, 8.3, 0]} center distanceFactor={14}>
        <div className="gm-building-marker">
          <span className="gm-marker-badge">2,250 MDPL</span>
          <span className="gm-marker-title">🇮🇩 PUNCAK ALLISA</span>
        </div>
      </Html>
    </group>
  );
}

// Interactive 3D World Physics + Camera + Obby Scene
function RobloxObbyScene({
  hasStarted,
  isPaused,
  hasModalOpen,
  careerStations,
  activeCpIndex,
  discoveredIds,
  collectedCoinIds,
  flagRaised,
  soundEnabled,
  keysRef,
  playerStateRef,
  onReachCheckpoint,
  onCollectCoin,
  onNearStationChange,
  onNearFlagChange,
  onRespawnToast,
}) {
  const { gl } = useThree();
  const avatarMeshRef = useRef();
  const avatarAnimRef = useRef({ grounded: true, speed: 0, runPhase: 0, celebrating: false });
  const movingPlatMeshRefs = useRef({});
  const sweeperRef = useRef();
  const flagProgressRef = useRef(flagRaised ? 1 : 0);

  // Camera state (smooth Roblox orbit behind player)
  const camYawRef = useRef(0);
  const camPitchRef = useRef(0.38);
  const camDistRef = useRef(11.5);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  // Refs synced to latest props so useFrame never stales
  const propsRef = useRef({
    hasStarted,
    isPaused,
    hasModalOpen,
    activeCpIndex,
    discoveredIds,
    collectedCoinIds,
    flagRaised,
    soundEnabled,
  });
  useEffect(() => {
    propsRef.current = {
      hasStarted,
      isPaused,
      hasModalOpen,
      activeCpIndex,
      discoveredIds,
      collectedCoinIds,
      flagRaised,
      soundEnabled,
    };
    if (flagRaised) {
      flagProgressRef.current = 1;
    } else {
      flagProgressRef.current = 0;
    }
    if (discoveredIds.length === 0) {
      autoOpenedCpRef.current.clear();
    }
  }, [hasStarted, isPaused, hasModalOpen, activeCpIndex, discoveredIds, collectedCoinIds, flagRaised, soundEnabled]);

  const nearStationIdRef = useRef(null);
  const nearFlagRef = useRef(false);
  const autoOpenedCpRef = useRef(new Set());

  // Pointer drag to rotate Roblox camera smoothly
  useEffect(() => {
    const dom = gl.domElement;
    const onDown = (e) => {
      draggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      camYawRef.current -= dx * 0.0065;
      camPitchRef.current = Math.max(0.12, Math.min(1.05, camPitchRef.current + dy * 0.005));
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    const onWheel = (e) => {
      camDistRef.current = Math.max(7, Math.min(19, camDistRef.current + e.deltaY * 0.006));
    };

    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    dom.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      dom.removeEventListener("wheel", onWheel);
    };
  }, [gl]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(0.033, rawDelta);
    const t = state.clock.elapsedTime;
    const pr = propsRef.current;
    const ps = playerStateRef.current;

    // 1. Animate moving platforms & update their live positions
    const platLivePos = {};
    for (const p of PLATFORMS) {
      let lx = p.x;
      let ly = p.y;
      let lz = p.z;
      if (p.kind === "moving") {
        const offset = Math.sin(t * p.moveSpeed) * p.moveAmp;
        if (p.moveAxis === "x") lx += offset;
        if (p.moveAxis === "y") ly += offset;
        const mesh = movingPlatMeshRefs.current[p.id];
        if (mesh) {
          mesh.position.set(lx, ly - p.h / 2, lz);
        }
      }
      platLivePos[p.id] = { x: lx, y: ly, z: lz, dx: lx - (ps.prevPlatPos?.[p.id]?.x ?? lx), dy: ly - (ps.prevPlatPos?.[p.id]?.y ?? ly) };
    }

    // Animate spinning sweeper beam
    let sweeperAngle = t * SWEEPER.speed;
    if (sweeperRef.current) {
      sweeperRef.current.rotation.y = sweeperAngle;
    }

    // 2. Run Player Physics when actively playing
    if (pr.hasStarted && !pr.isPaused && !pr.hasModalOpen) {
      const k = keysRef.current;
      // Camera-relative horizontal input
      const forwardInput = (k.forward ? 1 : 0) - (k.backward ? 1 : 0);
      const strafeInput = (k.right ? 1 : 0) - (k.left ? 1 : 0);

      // Camera forward vector in XZ plane
      const yaw = camYawRef.current;
      const fwdX = -Math.sin(yaw);
      const fwdZ = -Math.cos(yaw);
      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);

      let moveX = fwdX * forwardInput + rightX * strafeInput;
      let moveZ = fwdZ * forwardInput + rightZ * strafeInput;
      const mag = Math.hypot(moveX, moveZ);
      if (mag > 0.001) {
        moveX /= mag;
        moveZ /= mag;
        const targetRot = Math.atan2(moveX, moveZ);
        // Smooth rotation towards movement direction
        let diff = targetRot - ps.rotY;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ps.rotY += diff * Math.min(1, dt * 14);
      }

      // Carry player with moving platform if standing on one
      if (ps.grounded && ps.standingPlatId && platLivePos[ps.standingPlatId]) {
        const lp = platLivePos[ps.standingPlatId];
        ps.x += lp.dx;
        ps.y += lp.dy;
      }

      const targetVx = moveX * RUN_SPEED;
      const targetVz = moveZ * RUN_SPEED;
      const accel = ps.grounded ? 16 : 9;
      ps.vx += (targetVx - ps.vx) * Math.min(1, dt * accel);
      ps.vz += (targetVz - ps.vz) * Math.min(1, dt * accel);

      // Coyote time & jump buffer
      if (ps.grounded) {
        ps.coyoteTimer = 0.14;
      } else {
        ps.coyoteTimer = Math.max(0, ps.coyoteTimer - dt);
      }
      if (ps.jumpBuffer > 0) {
        ps.jumpBuffer = Math.max(0, ps.jumpBuffer - dt);
      }
      if (ps.jumpBuffer > 0 && ps.coyoteTimer > 0) {
        ps.vy = JUMP_VY;
        ps.grounded = false;
        ps.coyoteTimer = 0;
        ps.jumpBuffer = 0;
        ps.standingPlatId = null;
        playMarioJumpSound(!pr.soundEnabled);
      }

      ps.vy = Math.max(-28, ps.vy + GRAVITY * dt);

      const prevY = ps.y;
      ps.x += ps.vx * dt;
      ps.z += ps.vz * dt;
      ps.y += ps.vy * dt;
      ps.grounded = false;
      ps.standingPlatId = null;

      // Platform Landing & Top Collision
      const padRadius = 0.42;
      for (const p of PLATFORMS) {
        const lp = platLivePos[p.id];
        const halfW = p.w / 2 + padRadius;
        const halfD = p.d / 2 + padRadius;
        const topY = lp.y;
        const bottomY = lp.y - p.h;

        if (
          Math.abs(ps.x - lp.x) <= halfW &&
          Math.abs(ps.z - lp.z) <= halfD
        ) {
          // Land on top of platform
          if (ps.vy <= 0 && prevY >= topY - 0.55 && ps.y <= topY + 0.08) {
            ps.y = topY;
            if (p.kind === "jumppad") {
              ps.vy = JUMPPAD_VY;
              ps.grounded = false;
              playHopSound(!pr.soundEnabled);
            } else {
              ps.vy = 0;
              ps.grounded = true;
              ps.standingPlatId = p.id;
            }

            // Check if this platform is a Checkpoint!
            if (p.kind === "cp" && typeof p.cpIndex === "number") {
              const st = careerStations[p.cpIndex];
              if (st) {
                const isNew = !pr.discoveredIds.includes(st.id);
                const shouldAutoOpen = isNew && !autoOpenedCpRef.current.has(st.id);
                if (shouldAutoOpen) {
                  autoOpenedCpRef.current.add(st.id);
                }
                onReachCheckpoint(p.cpIndex, st, shouldAutoOpen);
              }
            }
          } else if (ps.y + 1.7 > bottomY && ps.y < topY - 0.35) {
            // Simple side push-out so player doesn't walk inside thick blocks
            const overlapX = halfW - Math.abs(ps.x - lp.x);
            const overlapZ = halfD - Math.abs(ps.z - lp.z);
            if (overlapX < overlapZ) {
              ps.x += ps.x > lp.x ? overlapX : -overlapX;
              ps.vx = 0;
            } else {
              ps.z += ps.z > lp.z ? overlapZ : -overlapZ;
              ps.vz = 0;
            }
          }
        }
      }

      // Check Laser & Sweeper Hazard Collisions -> Safe Respawn at Latest Checkpoint!
      let hitHazard = false;
      for (const lz of LASERS) {
        if (
          Math.abs(ps.x - lz.x) < lz.w / 2 &&
          Math.abs(ps.z - lz.z) < 0.42 &&
          ps.y < lz.y + 0.32 &&
          ps.y + 1.6 > lz.y - 0.25
        ) {
          hitHazard = true;
          break;
        }
      }

      // Sweeper collision
      if (!hitHazard && Math.hypot(ps.x - SWEEPER.x, ps.z - SWEEPER.z) < SWEEPER.length / 2 + 0.35) {
        if (ps.y < SWEEPER.y + 0.35 && ps.y + 1.5 > SWEEPER.y - 0.2) {
          // Point-to-segment distance in XZ
          const cosA = Math.cos(-sweeperAngle);
          const sinA = Math.sin(-sweeperAngle);
          const relX = ps.x - SWEEPER.x;
          const relZ = ps.z - SWEEPER.z;
          const localX = relX * cosA - relZ * sinA;
          const localZ = relX * sinA + relZ * cosA;
          if (Math.abs(localX) < SWEEPER.length / 2 && Math.abs(localZ) < 0.42) {
            hitHazard = true;
          }
        }
      }

      // Fall off mountain below active CP level - 7
      const respawnCp = pr.activeCpIndex >= 0 ? PLATFORMS.find((pl) => pl.cpIndex === pr.activeCpIndex) : PLATFORMS[0];
      const minSafeY = (respawnCp ? respawnCp.y : 0) - 6.5;
      if (hitHazard || ps.y < minSafeY) {
        const targetPlat = respawnCp || PLATFORMS[0];
        ps.x = targetPlat.x;
        ps.y = targetPlat.y + 0.6;
        ps.z = targetPlat.z;
        ps.vx = 0;
        ps.vy = 0;
        ps.vz = 0;
        playMarioBumpSound(!pr.soundEnabled);
        onRespawnToast(
          hitHazard ? "Terkena Laser Obby! Kembali ke Checkpoint." : "Terjatuh! Kembali ke Checkpoint."
        );
      }

      // Collectible Coins Check
      for (const coin of INITIAL_COINS) {
        if (!pr.collectedCoinIds.includes(coin.id)) {
          if (Math.hypot(ps.x - coin.x, ps.y + 0.9 - coin.y, ps.z - coin.z) < 1.25) {
            onCollectCoin(coin);
          }
        }
      }

      // Nearby Career Station Check (for [E] Prompt)
      let nearSt = null;
      for (let i = 0; i < careerStations.length; i++) {
        const cpPlat = PLATFORMS.find((pl) => pl.cpIndex === i);
        if (cpPlat && Math.hypot(ps.x - cpPlat.x, ps.z - cpPlat.z) < 3.9 && Math.abs(ps.y - cpPlat.y) < 1.5) {
          nearSt = careerStations[i];
          break;
        }
      }
      if (nearStationIdRef.current !== (nearSt?.id || null)) {
        nearStationIdRef.current = nearSt?.id || null;
        onNearStationChange(nearSt);
      }

      // Nearby Summit Flagpole Check
      const distToFlag = Math.hypot(ps.x - FLAGPOLE_POS[0], ps.z - FLAGPOLE_POS[2]);
      const isNearFlag = distToFlag < 4.5 && Math.abs(ps.y - SUMMIT_Y) < 2.0;
      if (nearFlagRef.current !== isNearFlag) {
        nearFlagRef.current = isNearFlag;
        onNearFlagChange(isNearFlag);
      }
    }

    ps.prevPlatPos = platLivePos;

    // 3. Apply Transform & Animation State to Avatar Mesh (Zero React re-renders!)
    if (avatarMeshRef.current) {
      avatarMeshRef.current.position.set(ps.x, ps.y, ps.z);
      avatarMeshRef.current.rotation.y = ps.rotY;
    }
    const horizSpeed = Math.hypot(ps.vx, ps.vz);
    if (ps.grounded && horizSpeed > 0.6) {
      avatarAnimRef.current.runPhase += dt * 13;
    }
    avatarAnimRef.current.grounded = ps.grounded;
    avatarAnimRef.current.speed = horizSpeed;
    avatarAnimRef.current.celebrating = pr.flagRaised;

    // 4. Smooth Third-Person Roblox Camera Tracking
    const lookTarget = new THREE.Vector3(ps.x, ps.y + 1.55, ps.z);
    const dist = camDistRef.current;
    const pitch = camPitchRef.current;
    const yaw = camYawRef.current;
    const desiredCamPos = new THREE.Vector3(
      lookTarget.x + Math.sin(yaw) * Math.cos(pitch) * dist,
      lookTarget.y + Math.sin(pitch) * dist,
      lookTarget.z + Math.cos(yaw) * Math.cos(pitch) * dist
    );
    state.camera.position.lerp(desiredCamPos, Math.min(1, dt * 10));
    state.camera.lookAt(lookTarget);
  });

  return (
    <>
      <ambientLight intensity={1.35} />
      <directionalLight position={[22, 36, 18]} intensity={1.6} castShadow />
      <hemisphereLight args={["#bae6fd", "#4ade80", 0.7]} />

      <MountainScenery />

      {/* Render All Mountain Platforms & Checkpoints */}
      {PLATFORMS.map((p) => {
        const isCp = p.kind === "cp";
        const st = isCp ? careerStations[p.cpIndex] : null;
        const isReached = st && discoveredIds.includes(st.id);

        return (
          <group
            key={p.id}
            ref={(el) => {
              if (p.kind === "moving" && el) movingPlatMeshRefs.current[p.id] = el;
            }}
            position={[p.x, p.y - p.h / 2, p.z]}
          >
            {/* Main Roblox Block */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[p.w, p.h, p.d]} />
              <meshStandardMaterial
                color={isCp ? (isReached ? "#bbf7d0" : "#f1f5f9") : p.color}
                roughness={0.55}
              />
            </mesh>

            {/* Neon Rim / JumpPad Ring */}
            {p.kind === "jumppad" && (
              <mesh position={[0, p.h / 2 + 0.08, 0]}>
                <cylinderGeometry args={[1.5, 1.6, 0.16, 20]} />
                <meshStandardMaterial color="#06b6d4" emissive="#22d3ee" emissiveIntensity={0.85} />
              </mesh>
            )}

            {/* Roblox Checkpoint Pad + Floating Career Beacon */}
            {isCp && st && (
              <group position={[0, p.h / 2, 0]}>
                <mesh position={[0, 0.06, 0]}>
                  <boxGeometry args={[3.4, 0.12, 3.4]} />
                  <meshStandardMaterial
                    color={isReached ? "#22c55e" : st.badgeColor}
                    emissive={isReached ? "#16a34a" : st.badgeColor}
                    emissiveIntensity={0.45}
                  />
                </mesh>
                {/* Checkpoint Arch Pole */}
                <mesh position={[2.8, 1.5, -2.5]}>
                  <boxGeometry args={[0.24, 3.0, 0.24]} />
                  <meshStandardMaterial color="#111827" />
                </mesh>
                <mesh position={[2.8, 2.75, -2.5]}>
                  <boxGeometry args={[0.9, 0.7, 0.9]} />
                  <meshStandardMaterial
                    color={isReached ? "#22c55e" : "#ffe34d"}
                    emissive={isReached ? "#22c55e" : "#f59e0b"}
                    emissiveIntensity={0.5}
                  />
                </mesh>

                <Html position={[0, 3.2, 0]} center distanceFactor={15}>
                  <div className={`gm-building-marker ${isReached ? "is-reached" : ""}`}>
                    <span className="gm-marker-badge">CP {st.cpNum}</span>
                    <span className="gm-marker-title">
                      {st.emoji} {st.shortName} {isReached ? "✔" : ""}
                    </span>
                  </div>
                </Html>
              </group>
            )}
          </group>
        );
      })}

      {/* Neon Red Laser Hazards */}
      {LASERS.map((lz) => (
        <mesh key={lz.id} position={[lz.x, lz.y, lz.z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[lz.r, lz.r, lz.w, 12]} />
          <meshStandardMaterial color="#ef4444" emissive="#ff1e42" emissiveIntensity={1.2} />
        </mesh>
      ))}

      {/* Spinning Roblox Sweeper Bar */}
      <group ref={sweeperRef} position={[SWEEPER.x, SWEEPER.y, SWEEPER.z]}>
        <mesh>
          <cylinderGeometry args={[0.35, 0.35, 0.8, 16]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, SWEEPER.length, 14]} />
          <meshStandardMaterial color="#facc15" emissive="#f59e0b" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Collectible Golden Roblox Coins */}
      {INITIAL_COINS.map((c) => {
        if (collectedCoinIds.includes(c.id)) return null;
        return (
          <Float key={c.id} speed={3} rotationIntensity={1.5} floatIntensity={0.5}>
            <mesh position={[c.x, c.y, c.z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.42, 0.42, 0.14, 18]} />
              <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={0.55} />
            </mesh>
          </Float>
        );
      })}

      {/* Summit Bendera Merah Putih Flagpole */}
      <SummitRedWhiteFlagpole flagProgressRef={flagProgressRef} />

      {/* Blocky Roblox Allisa Avatar */}
      <RobloxAllisaAvatar meshRef={avatarMeshRef} animRef={avatarAnimRef} />
    </>
  );
}

// ============================================================
// 3. MAIN GAME MODE CONTAINER & HUD
// ============================================================
export default function GameMode() {
  const careerStations = useMemo(() => {
    return STATION_ORDER_IDS.map((id) => {
      const exp = experiences.find((e) => e.id === id);
      const style = CP_STYLES[id];
      if (!exp || !style) return null;
      return {
        ...exp,
        cpNum: style.cpNum,
        shortName: style.shortName,
        badgeColor: style.color,
      };
    }).filter(Boolean);
  }, []);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeCpIndex, setActiveCpIndex] = useState(-1);
  const [activeCareerLocation, setActiveCareerLocation] = useState(null);
  const [nearbyStation, setNearbyStation] = useState(null);
  const [nearFlagpole, setNearFlagpole] = useState(false);
  const [flagRaised, setFlagRaised] = useState(false);
  const [summitVictoryOpen, setSummitVictoryOpen] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [altitudeMeters, setAltitudeMeters] = useState(0);

  const [collectedCoinIds, setCollectedCoinIds] = useState([]);
  const [discoveredIds, setDiscoveredIds] = useState(() => {
    try {
      const saved = localStorage.getItem("allisa_roblox_discovered_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [unlockedAchievements, setUnlockedAchievements] = useState(() => {
    try {
      const saved = localStorage.getItem("allisa_roblox_achievements_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const keysRef = useRef({ forward: false, backward: false, left: false, right: false });
  const playerStateRef = useRef({
    x: 0,
    y: 0,
    z: 22,
    vx: 0,
    vy: 0,
    vz: 0,
    rotY: Math.PI, // Facing -Z up the mountain
    grounded: true,
    coyoteTimer: 0,
    jumpBuffer: 0,
    standingPlatId: "base",
    prevPlatPos: null,
  });
  const soundEnabledRef = useRef(soundEnabled);
  const achievementsRef = useRef(unlockedAchievements);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);
  useEffect(() => {
    achievementsRef.current = unlockedAchievements;
  }, [unlockedAchievements]);

  // Update altitude readout gently every 180ms without causing 60fps re-renders
  useEffect(() => {
    if (!hasStarted) return;
    const id = window.setInterval(() => {
      const y = Math.max(0, playerStateRef.current.y);
      const mdpl = Math.min(2250, Math.round((y / SUMMIT_Y) * 2250));
      setAltitudeMeters(mdpl);
    }, 180);
    return () => window.clearInterval(id);
  }, [hasStarted]);

  const showToast = useCallback((title, badge, icon = "⛰️") => {
    setToastMessage({ title, badge, icon });
    window.setTimeout(() => {
      setToastMessage((prev) => (prev?.title === title ? null : prev));
    }, 3200);
  }, []);

  const unlockAchievement = useCallback(
    (achId) => {
      if (achievementsRef.current.includes(achId)) return;
      const ach = ACHIEVEMENTS_CONFIG.find((a) => a.id === achId);
      if (!ach) return;
      const updated = [...achievementsRef.current, achId];
      achievementsRef.current = updated;
      setUnlockedAchievements(updated);
      try {
        localStorage.setItem("allisa_roblox_achievements_v1", JSON.stringify(updated));
      } catch {}
      playAchievementSound(!soundEnabledRef.current);
      showToast(`Achievement: ${ach.title}`, ach.desc, ach.icon);
    },
    [showToast]
  );

  const handleReachCheckpoint = useCallback(
    (cpIndex, station, shouldAutoOpen) => {
      setActiveCpIndex((prev) => Math.max(prev, cpIndex));

      setDiscoveredIds((prev) => {
        if (prev.includes(station.id)) return prev;
        const updated = [...prev, station.id];
        try {
          localStorage.setItem("allisa_roblox_discovered_v1", JSON.stringify(updated));
        } catch {}
        playDiscoverySound(!soundEnabledRef.current);
        if (updated.length >= 1) unlockAchievement("first_cp");
        if (updated.length >= 3) unlockAchievement("halfway");
        if (updated.length >= careerStations.length) unlockAchievement("all_cp");
        return updated;
      });

      if (shouldAutoOpen) {
        setActiveCareerLocation(station);
      }
    },
    [careerStations.length, unlockAchievement]
  );

  const handleCollectCoin = useCallback(
    (coin) => {
      setCollectedCoinIds((prev) => {
        if (prev.includes(coin.id)) return prev;
        const updated = [...prev, coin.id];
        playMarioCoinSound(!soundEnabledRef.current);
        if (updated.length >= 8) unlockAchievement("coin_hunter");
        return updated;
      });
    },
    [unlockAchievement]
  );

  const handleHoistFlag = useCallback(() => {
    if (flagRaised) {
      setSummitVictoryOpen(true);
      return;
    }
    setFlagRaised(true);
    playMarioFlagSound(!soundEnabledRef.current);
    unlockAchievement("summit_flag");
    showToast("Bendera Merah Putih Berkibar di Puncak! 🇮🇩", "SUMMIT REACHED!", "🏔️");
    window.setTimeout(() => {
      setSummitVictoryOpen(true);
    }, 1500);
  }, [flagRaised, showToast, unlockAchievement]);

  const handleRespawnAtCheckpoint = useCallback(() => {
    playClickSound(!soundEnabled);
    const cpPlat =
      activeCpIndex >= 0
        ? PLATFORMS.find((p) => p.cpIndex === activeCpIndex)
        : PLATFORMS[0];
    const target = cpPlat || PLATFORMS[0];
    const ps = playerStateRef.current;
    ps.x = target.x;
    ps.y = target.y + 0.5;
    ps.z = target.z;
    ps.vx = 0;
    ps.vy = 0;
    ps.vz = 0;
    showToast(`Respawn di ${cpPlat ? `CP ${activeCpIndex + 1}` : "Base Camp"}!`, "RESPAWN", "🔄");
  }, [activeCpIndex, showToast, soundEnabled]);

  const handleRestartMount = useCallback(() => {
    playClickSound(!soundEnabled);
    const ps = playerStateRef.current;
    ps.x = 0;
    ps.y = 0;
    ps.z = 22;
    ps.vx = 0;
    ps.vy = 0;
    ps.vz = 0;
    ps.rotY = Math.PI;
    ps.grounded = true;
    setActiveCpIndex(-1);
    setCollectedCoinIds([]);
    setDiscoveredIds([]);
    setUnlockedAchievements([]);
    setFlagRaised(false);
    setSummitVictoryOpen(false);
    setActiveCareerLocation(null);
    setShowMapModal(false);
    setIsPaused(false);
    setAltitudeMeters(0);
    try {
      localStorage.removeItem("allisa_roblox_discovered_v1");
      localStorage.removeItem("allisa_roblox_achievements_v1");
    } catch {}
    showToast("Mulai pendakian ulang dari Base Camp!", "NEW EXPEDITION", "🥾");
  }, [showToast, soundEnabled]);

  const handleExitGame = useCallback(() => {
    playClickSound(!soundEnabled);
    window.dispatchEvent(new CustomEvent("exitGameMode"));
  }, [soundEnabled]);

  // Keyboard Controls
  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();

      if (e.key === "Escape") {
        if (activeCareerLocation) {
          setActiveCareerLocation(null);
        } else if (showMapModal) {
          setShowMapModal(false);
        } else if (summitVictoryOpen) {
          setSummitVictoryOpen(false);
        } else if (hasStarted) {
          setIsPaused((prev) => !prev);
        }
        return;
      }

      if (!hasStarted || isPaused || activeCareerLocation || showMapModal || summitVictoryOpen) {
        return;
      }

      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) {
        e.preventDefault();
      }

      if (k === "w" || k === "arrowup") keysRef.current.forward = true;
      if (k === "s" || k === "arrowdown") keysRef.current.backward = true;
      if (k === "a" || k === "arrowleft") keysRef.current.left = true;
      if (k === "d" || k === "arrowright") keysRef.current.right = true;

      if (k === " " && !e.repeat) {
        playerStateRef.current.jumpBuffer = 0.14;
      }

      if (k === "e" || k === "enter") {
        if (nearFlagpole) {
          handleHoistFlag();
        } else if (nearbyStation) {
          playDiscoverySound(!soundEnabled);
          setActiveCareerLocation(nearbyStation);
        }
      }
    };

    const onKeyUp = (e) => {
      const k = e.key.toLowerCase();
      if (k === "w" || k === "arrowup") keysRef.current.forward = false;
      if (k === "s" || k === "arrowdown") keysRef.current.backward = false;
      if (k === "a" || k === "arrowleft") keysRef.current.left = false;
      if (k === "d" || k === "arrowright") keysRef.current.right = false;
    };

    const onBlur = () => {
      keysRef.current = { forward: false, backward: false, left: false, right: false };
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [
    hasStarted,
    isPaused,
    activeCareerLocation,
    showMapModal,
    summitVictoryOpen,
    nearFlagpole,
    nearbyStation,
    soundEnabled,
    handleHoistFlag,
  ]);

  const hasModalOpen = Boolean(activeCareerLocation || showMapModal || summitVictoryOpen);

  return (
    <div className="gm-adventure-container">
      {/* 3D ROBLOX MOUNT OBBY CANVAS */}
      <Canvas shadows camera={{ position: [0, 6, 33], fov: 50 }} className="gm-canvas-viewport">
        <color attach="background" args={["#7dd3fc"]} />
        <fog attach="fog" args={["#bae6fd", 42, 130]} />
        <Suspense fallback={null}>
          <RobloxObbyScene
            hasStarted={hasStarted}
            isPaused={isPaused}
            hasModalOpen={hasModalOpen}
            careerStations={careerStations}
            activeCpIndex={activeCpIndex}
            discoveredIds={discoveredIds}
            collectedCoinIds={collectedCoinIds}
            flagRaised={flagRaised}
            soundEnabled={soundEnabled}
            keysRef={keysRef}
            playerStateRef={playerStateRef}
            onReachCheckpoint={handleReachCheckpoint}
            onCollectCoin={handleCollectCoin}
            onNearStationChange={setNearbyStation}
            onNearFlagChange={setNearFlagpole}
            onRespawnToast={(msg) => showToast(msg, "OBBY RESPAWN", "⚠️")}
          />
        </Suspense>
      </Canvas>

      {/* ================= TOP ROBLOX OBBY HUD ================= */}
      {hasStarted && (
        <header className="gm-hud-top">
          <div className="gm-hud-profile-pill">
            <div className="gm-hud-chibi-badge">⛰️</div>
            <div className="gm-hud-profile-info">
              <span className="gm-hud-name">Mount Allisa Obby</span>
              <span className="gm-hud-quest-label">{altitudeMeters.toLocaleString()} / 2,250 MDPL</span>
            </div>
          </div>

          <div className="gm-hud-center-tracker">
            <div className="gm-hud-stat-item" title="Career Checkpoints Unlocked">
              <span className="gm-hud-stat-icon">🚩</span>
              <span>CP {discoveredIds.length} / {careerStations.length}</span>
            </div>
            <div className="gm-hud-stat-item" title="Golden Coins Collected">
              <span className="gm-hud-stat-icon">🪙</span>
              <span>{collectedCoinIds.length} / {INITIAL_COINS.length}</span>
            </div>
          </div>

          <div className="gm-hud-actions-group">
            <button
              type="button"
              className="gm-icon-btn"
              onClick={handleRespawnAtCheckpoint}
              title="Respawn ke Checkpoint Terakhir"
              aria-label="Respawn"
            >
              <RotateCcw size={18} />
            </button>

            <button
              type="button"
              className="gm-icon-btn"
              onClick={() => {
                playClickSound(!soundEnabled);
                setShowMapModal(true);
              }}
              title="Daftar Checkpoint & Teleport"
              aria-label="Checkpoints Map"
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
              title="Pause & Achievements"
              aria-label="Pause"
            >
              <Pause size={18} />
            </button>

            <button
              type="button"
              className="gm-exit-pill-btn"
              onClick={handleExitGame}
              title="Keluar ke Mode Baca Portofolio"
            >
              <span>Mode Baca</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </header>
      )}

      {/* ================= SUMMIT FLAG INTERACTION PROMPT ================= */}
      {hasStarted && nearFlagpole && !hasModalOpen && !isPaused && (
        <div
          className="gm-proximity-prompt gm-summit-prompt"
          onClick={handleHoistFlag}
          role="button"
          tabIndex={0}
        >
          <span className="gm-proximity-key">[E]</span>
          <span className="gm-proximity-text">
            {flagRaised ? "🇮🇩 Lihat Kemenangan Summit!" : "🇮🇩 Kibarkan Bendera Merah Putih!"}
          </span>
        </div>
      )}

      {/* ================= CHECKPOINT INTERACTION PROMPT ================= */}
      {hasStarted && !nearFlagpole && nearbyStation && !hasModalOpen && !isPaused && (
        <div
          className="gm-proximity-prompt"
          onClick={() => {
            playDiscoverySound(!soundEnabled);
            setActiveCareerLocation(nearbyStation);
          }}
          role="button"
          tabIndex={0}
        >
          <span className="gm-proximity-key">[E]</span>
          <span className="gm-proximity-text">
            CP {nearbyStation.cpNum}: {nearbyStation.shortName} ({nearbyStation.role}) ↗
          </span>
        </div>
      )}

      {/* ================= DESKTOP BOTTOM CONTROLS HINT ================= */}
      {hasStarted && !isPaused && (
        <div className="gm-hud-bottom-hint">
          <span>🧗 Jalan: <span className="gm-hint-tag">W A S D</span> / <span className="gm-hint-tag">Panah</span></span>
          <span>• Lompat: <span className="gm-hint-tag">Spasi</span></span>
          <span>• Putar Kamera: <span className="gm-hint-tag">Drag Mouse</span></span>
          <span>• Buka CP / Kibarkan Bendera: <span className="gm-hint-tag">E</span></span>
        </div>
      )}

      {/* ================= MOBILE / TOUCH ON-SCREEN ROBLOX CONTROLS ================= */}
      {hasStarted && !hasModalOpen && !isPaused && (
        <div className="gm-mobile-controls-wrap">
          <div className="gm-dpad-container">
            <button
              type="button"
              className="gm-dpad-btn gm-dpad-up"
              onTouchStart={(e) => { e.preventDefault(); keysRef.current.forward = true; }}
              onTouchEnd={(e) => { e.preventDefault(); keysRef.current.forward = false; }}
              onMouseDown={() => (keysRef.current.forward = true)}
              onMouseUp={() => (keysRef.current.forward = false)}
              onMouseLeave={() => (keysRef.current.forward = false)}
              aria-label="Maju"
            >
              ▲
            </button>
            <button
              type="button"
              className="gm-dpad-btn gm-dpad-left"
              onTouchStart={(e) => { e.preventDefault(); keysRef.current.left = true; }}
              onTouchEnd={(e) => { e.preventDefault(); keysRef.current.left = false; }}
              onMouseDown={() => (keysRef.current.left = true)}
              onMouseUp={() => (keysRef.current.left = false)}
              onMouseLeave={() => (keysRef.current.left = false)}
              aria-label="Kiri"
            >
              ◀
            </button>
            <div className="gm-dpad-center">🥾</div>
            <button
              type="button"
              className="gm-dpad-btn gm-dpad-down"
              onTouchStart={(e) => { e.preventDefault(); keysRef.current.backward = true; }}
              onTouchEnd={(e) => { e.preventDefault(); keysRef.current.backward = false; }}
              onMouseDown={() => (keysRef.current.backward = true)}
              onMouseUp={() => (keysRef.current.backward = false)}
              onMouseLeave={() => (keysRef.current.backward = false)}
              aria-label="Mundur"
            >
              ▼
            </button>
            <button
              type="button"
              className="gm-dpad-btn gm-dpad-right"
              onTouchStart={(e) => { e.preventDefault(); keysRef.current.right = true; }}
              onTouchEnd={(e) => { e.preventDefault(); keysRef.current.right = false; }}
              onMouseDown={() => (keysRef.current.right = true)}
              onMouseUp={() => (keysRef.current.right = false)}
              onMouseLeave={() => (keysRef.current.right = false)}
              aria-label="Kanan"
            >
              ▶
            </button>
          </div>

          <div className="gm-mobile-actions">
            {nearFlagpole && (
              <button
                type="button"
                className="gm-mobile-action-btn gm-interact-btn"
                onClick={handleHoistFlag}
              >
                <span>🇮🇩 FLAG</span>
              </button>
            )}
            {!nearFlagpole && nearbyStation && (
              <button
                type="button"
                className="gm-mobile-action-btn gm-interact-btn"
                onClick={() => {
                  playDiscoverySound(!soundEnabled);
                  setActiveCareerLocation(nearbyStation);
                }}
              >
                <span>OPEN CP</span>
              </button>
            )}
            <button
              type="button"
              className="gm-mobile-action-btn gm-jump-btn"
              onTouchStart={(e) => {
                e.preventDefault();
                playerStateRef.current.jumpBuffer = 0.14;
              }}
              onMouseDown={() => {
                playerStateRef.current.jumpBuffer = 0.14;
              }}
            >
              <span>JUMP</span>
            </button>
          </div>
        </div>
      )}

      {/* ================= TOAST BANNER ================= */}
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

      {/* ================= START SCREEN ================= */}
      {!hasStarted && (
        <div className="gm-start-overlay">
          <div className="gm-start-card">
            <span className="gm-start-badge">
              <Sparkles size={14} className="text-amber-600" />
              ROBLOX MOUNT OBBY EDITION
            </span>

            <h1 className="gm-start-title">Mount Allisa Summit</h1>
            <h2 className="gm-start-subtitle">Mendaki Rintangan &amp; Jelajahi Riwayat Karier ⛰️🇮🇩</h2>

            <div className="gm-start-speech-box">
              <div className="gm-speech-avatar">🧗‍♀️</div>
              <p className="gm-start-speech-text">
                &ldquo;Yuk daki puncak Gunung Allisa! Lewati rintangan obby, buka riwayat kerjaku di setiap Checkpoint (CP 1–6), dan kibarkan Bendera Merah Putih di puncak!&rdquo;
              </p>
            </div>

            <div className="gm-controls-guide-grid">
              <div className="gm-control-chip">
                <span className="gm-control-key">WASD / Panah</span>
                <span>Jalan &amp; Daki</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">Spasi / Drag</span>
                <span>Lompat &amp; Kamera</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">CP &amp; Puncak</span>
                <span>Riwayat &amp; Bendera 🇮🇩</span>
              </div>
            </div>

            <div className="gm-start-actions">
              <button
                type="button"
                className="gm-btn-primary"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setHasStarted(true);
                  showToast("Ayo mendaki menuju Checkpoint 1!", "BASE CAMP", "🥾");
                }}
              >
                <span>Mulai Mendaki</span>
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

      {/* ================= CHECKPOINT CAREER MODAL ================= */}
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
              aria-label="Tutup"
            >
              ✕
            </button>

            <span
              className="gm-card-header-badge"
              style={{ background: activeCareerLocation.badgeColor }}
            >
              CHECKPOINT #{activeCareerLocation.cpNum} • {activeCareerLocation.shortName}
            </span>

            <div className="gm-card-header-row">
              <div className="gm-card-icon-box">{activeCareerLocation.emoji}</div>
              <div>
                <h3 className="gm-card-title">{activeCareerLocation.role}</h3>
                <div className="gm-card-org">{activeCareerLocation.place}</div>
                <div className="gm-card-period">📅 {activeCareerLocation.period}</div>
              </div>
            </div>

            <div className="gm-card-desc-box">
              <p className="gm-card-desc-text">{activeCareerLocation.description}</p>
            </div>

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

            {activeCareerLocation.photos && activeCareerLocation.photos.length > 0 && (
              <>
                <div className="gm-card-section-title">
                  <BookOpen size={15} className="text-blue-600" />
                  <span>Documentation Photos</span>
                </div>
                <div className="gm-card-photos-grid">
                  {activeCareerLocation.photos.map((photo, i) => (
                    <img
                      key={i}
                      src={photo.src}
                      alt={photo.caption || activeCareerLocation.place}
                      className="gm-card-photo-img"
                    />
                  ))}
                </div>
              </>
            )}

            <div className="gm-card-actions">
              <a
                href="https://github.com/AllisaFadya"
                target="_blank"
                rel="noopener noreferrer"
                className="gm-btn-primary text-sm py-2.5 flex-1 inline-flex items-center justify-center gap-2"
              >
                <GithubIcon size={16} />
                <span>GitHub Profile ↗</span>
              </a>

              <button
                type="button"
                className="gm-btn-secondary py-2.5 flex-1"
                onClick={() => setActiveCareerLocation(null)}
              >
                Lanjut Mendaki 🧗‍♀️
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= CHECKPOINT MAP & TELEPORT MODAL ================= */}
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
              <h3 className="gm-map-title">🗺️ Jalur Pendakian &amp; Checkpoint</h3>
              <p className="text-xs text-gray-600 font-medium mt-1">
                Pilih Checkpoint untuk teleport langsung ke posisi tersebut &amp; melihat riwayat kerja!
              </p>
            </div>

            <div className="gm-map-locations-list">
              {careerStations.map((st, idx) => {
                const isDiscovered = discoveredIds.includes(st.id);
                const cpPlat = PLATFORMS.find((pl) => pl.cpIndex === idx);
                return (
                  <div
                    key={st.id}
                    className={`gm-map-loc-item ${!isDiscovered ? "is-locked" : ""}`}
                    onClick={() => {
                      playClickSound(!soundEnabled);
                      if (cpPlat) {
                        const ps = playerStateRef.current;
                        ps.x = cpPlat.x;
                        ps.y = cpPlat.y + 0.4;
                        ps.z = cpPlat.z;
                        ps.vx = 0;
                        ps.vy = 0;
                        ps.vz = 0;
                      }
                      setShowMapModal(false);
                      handleReachCheckpoint(idx, st, true);
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{st.emoji}</span>
                      <div>
                        <div className="font-bold text-sm text-slate-900">
                          CP {st.cpNum} · {st.role}
                        </div>
                        <div className="text-xs text-gray-500 font-medium">
                          {st.place} ({st.period})
                        </div>
                      </div>
                    </div>

                    <div>
                      {isDiscovered ? (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-400">
                          Tercapai ✔
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-400">
                          Teleport 🚀
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Quick Teleport to Summit Peak */}
              <div
                className="gm-map-loc-item"
                style={{ background: "#fef9c3" }}
                onClick={() => {
                  playClickSound(!soundEnabled);
                  const ps = playerStateRef.current;
                  ps.x = 0;
                  ps.y = SUMMIT_Y + 0.4;
                  ps.z = SUMMIT_Z + 2.5;
                  ps.vx = 0;
                  ps.vy = 0;
                  ps.vz = 0;
                  setShowMapModal(false);
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🇮🇩</span>
                  <div>
                    <div className="font-bold text-sm text-slate-900">
                      PUNCAK SUMMIT · 2,250 MDPL
                    </div>
                    <div className="text-xs text-gray-600 font-medium">
                      Kibarkan Bendera Merah Putih di puncak!
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-red-700 bg-red-100 px-2.5 py-0.5 rounded-full border border-red-400">
                  Summit 🏔️
                </span>
              </div>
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

      {/* ================= SUMMIT VICTORY MODAL (REPLAY OR EXIT) ================= */}
      {summitVictoryOpen && (
        <div
          className="gm-career-modal-backdrop"
          onClick={() => setSummitVictoryOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="gm-pause-card" onClick={(e) => e.stopPropagation()}>
            <div className="text-5xl mb-2">🇮🇩🏔️🎉</div>
            <h3 className="gm-pause-title">SUMMIT BERHASIL!</h3>
            <p className="text-sm font-bold text-slate-700 mb-4">
              Selamat! Bendera Merah Putih berhasil berkibar di Puncak Gunung Allisa (2,250 MDPL)!
            </p>

            <div className="grid grid-cols-3 gap-2 mb-5">
              <div className="gm-control-chip">
                <span className="gm-control-key">ALTITUDE</span>
                <span>2,250 MDPL</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">CHECKPOINT</span>
                <span>{discoveredIds.length} / {careerStations.length}</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">KOIN</span>
                <span>{collectedCoinIds.length} / {INITIAL_COINS.length}</span>
              </div>
            </div>

            <div className="gm-pause-menu-list">
              <button
                type="button"
                className="gm-pause-btn"
                onClick={() => {
                  setSummitVictoryOpen(false);
                  setShowMapModal(true);
                }}
              >
                <Flag size={16} />
                <span>Lihat Semua Riwayat Checkpoint</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn"
                onClick={handleRestartMount}
              >
                <RotateCcw size={16} />
                <span>Ulangi Pendakian dari Awal</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn danger"
                onClick={handleExitGame}
              >
                <Mountain size={16} />
                <span>Keluar ke Mode Baca 📖</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= PAUSE & ACHIEVEMENTS MODAL ================= */}
      {isPaused && (
        <div className="gm-career-modal-backdrop" role="dialog" aria-modal="true">
          <div className="gm-pause-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="gm-pause-title">⏸️ Pendakian Dijeda</h3>

            <div className="gm-achievements-drawer">
              <div className="text-xs font-black uppercase text-amber-600 mb-2 flex items-center gap-1.5">
                <Trophy size={14} />
                <span>Achievements ({unlockedAchievements.length} / {ACHIEVEMENTS_CONFIG.length})</span>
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
                <span>Lanjutkan Pendakian</span>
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
                <span>Daftar Checkpoint &amp; Teleport</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn danger"
                onClick={handleRestartMount}
              >
                <RotateCcw size={16} />
                <span>Ulangi Pendakian</span>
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
