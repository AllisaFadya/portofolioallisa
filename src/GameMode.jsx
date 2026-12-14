// ============================================================
//  GameMode.jsx — "Mount Allisa Summit — Scenic Mountain Climb"
//  - Cute Anime Girl Hiker Character (Allisa) with Expressive Eyes & Bow
//  - Scenic Mountain Vistas: Turquoise River Crossing, Molten Lava Crater,
//    Flower Meadows, Waterfall, Pine Forest, Snow Peak
//  - Camera Toggle: 3rd Person <-> 1st Person ("Lihat dari Mata") [V]
//  - Emote / Dance Selector ("Joget-Joget"): 4 Fun Animations [1-4]
//  - Career Checkpoints (Pos 1 - Pos 6) Dismissible via Keyboard
//  - Summit Merah Putih Flagpole Ceremony + Replay / Exit
// ============================================================

import React, { useRef, useState, useEffect, useCallback, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Sky, Sparkles, Float } from "@react-three/drei";
import * as THREE from "three";
import { getExperiences } from "./data/portfolio";
import { useLanguage } from "./context/languageContext";
import { GAME_TRANSLATIONS } from "./data/translations";
import GithubIcon from "./components/GithubIcon";
import {
  playMarioJumpSound,
  playMarioCoinSound,
  playMarioBumpSound,
  playMarioFlagSound,
  playDiscoverySound,
  playAchievementSound,
  playClickSound,
} from "./utils/audio";
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Trophy,
  Pause,
  Play,
  Compass,
  ArrowRight,
  CheckCircle,
  BookOpen,
  Flag,
  Mountain,
  Eye,
} from "lucide-react";
import "./GameMode.css";

// ============================================================
// 1. MOUNTAIN TRAIL CONFIGURATION & CHECKPOINTS
// ============================================================
const GRAVITY = -26;
const JUMP_VY = 12.6;
const RUN_SPEED = 9.0;
const SUMMIT_Z = -135.5;
const SUMMIT_Y = 22.8;
const FLAGPOLE_POS = [0, SUMMIT_Y, -138.8];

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

const DANCE_EMOTES = [
  { id: "pargoy", label: "Joget Asik", icon: "💃", keyHint: "1" },
  { id: "wave", label: "Happy Wave", icon: "🙌", keyHint: "2" },
  { id: "spin", label: "Idol Spin", icon: "🌀", keyHint: "3" },
  { id: "salute", label: "Hormat", icon: "🫡", keyHint: "4" },
];

// Trail Platforms including River Crossing & Lava Crater Crossing
const TRAIL_NODES = [
  // Base Camp Flower Meadow
  { id: "base", x: 0, y: 0, z: 22, w: 11.0, d: 10.0, h: 6.0, kind: "base" },

  // River Crossing (Turquoise Mountain River at z = 11.5, y = -0.35)
  { id: "s1_1", x: -1.2, y: 0.45, z: 14.2, w: 4.4, d: 3.8, h: 4.0, kind: "riverstone" },
  { id: "s1_2", x: 1.5, y: 0.9, z: 9.8, w: 4.4, d: 3.8, h: 4.5, kind: "riverstone" },
  { id: "s1_3", x: 0.2, y: 1.8, z: 4.5, w: 5.2, d: 4.4, h: 6.5, kind: "dirt" },
  { id: "cp_0", x: 0, y: 2.8, z: -3.2, w: 8.4, d: 7.4, h: 8.0, kind: "cp", cpIndex: 0 },

  // Pos 1 -> Pos 2 (Lush Pine Forest Boulders)
  { id: "s2_1", x: -2.0, y: 3.7, z: -9.8, w: 4.6, d: 4.2, h: 8.5, kind: "boulder" },
  { id: "s2_2", x: 1.8, y: 4.6, z: -15.0, w: 4.6, d: 4.2, h: 9.0, kind: "boulder" },
  { id: "s2_3", x: -0.6, y: 5.5, z: -20.4, w: 4.6, d: 4.2, h: 9.5, kind: "boulder" },
  { id: "cp_1", x: 1.5, y: 6.4, z: -27.2, w: 8.4, d: 7.4, h: 10.0, kind: "cp", cpIndex: 1 },

  // Pos 2 -> Pos 3 (Timber Mountain Stairs & Waterfall View)
  { id: "s3_1", x: 1.5, y: 7.3, z: -33.6, w: 5.2, d: 4.0, h: 10.5, kind: "timber" },
  { id: "s3_2", x: 0.0, y: 8.2, z: -38.8, w: 5.2, d: 4.0, h: 11.0, kind: "timber" },
  { id: "s3_3", x: -2.0, y: 9.1, z: -44.0, w: 5.2, d: 4.0, h: 11.5, kind: "timber" },
  { id: "cp_2", x: -2.2, y: 10.0, z: -51.0, w: 8.4, d: 7.4, h: 12.0, kind: "cp", cpIndex: 2 },

  // Pos 3 -> Pos 4 (Volcanic Lava River Crossing at z = -63.5, y = 10.1)
  { id: "s4_1", x: -0.5, y: 11.1, z: -57.6, w: 4.8, d: 4.0, h: 6.0, kind: "obsidian" },
  { id: "s4_2", x: 2.2, y: 11.9, z: -63.2, w: 4.6, d: 4.0, h: 6.5, kind: "obsidian" },
  { id: "s4_3", x: -0.6, y: 12.8, z: -68.8, w: 4.8, d: 4.0, h: 7.0, kind: "obsidian" },
  { id: "cp_3", x: -1.5, y: 13.8, z: -75.6, w: 8.4, d: 7.4, h: 14.0, kind: "cp", cpIndex: 3 },

  // Pos 4 -> Pos 5 (Cloudy Flower Ridge & Fallen Log)
  { id: "s5_1", x: -3.2, y: 14.7, z: -82.2, w: 4.8, d: 4.2, h: 14.5, kind: "boulder" },
  { id: "s5_2", x: 0.0, y: 15.6, z: -87.6, w: 4.8, d: 4.2, h: 15.0, kind: "log" },
  { id: "s5_3", x: 2.4, y: 16.5, z: -93.0, w: 4.8, d: 4.2, h: 15.5, kind: "boulder" },
  { id: "cp_4", x: 2.0, y: 17.5, z: -100.0, w: 8.4, d: 7.4, h: 16.0, kind: "cp", cpIndex: 4 },

  // Pos 5 -> Pos 6 -> FINAL SUMMIT PEAK
  { id: "s6_1", x: 0.0, y: 18.5, z: -106.8, w: 5.0, d: 4.2, h: 16.5, kind: "volcanic" },
  { id: "s6_2", x: 0.0, y: 19.5, z: -112.2, w: 5.0, d: 4.2, h: 17.0, kind: "volcanic" },
  { id: "cp_5", x: 0.0, y: 20.5, z: -119.4, w: 8.6, d: 7.4, h: 17.5, kind: "cp", cpIndex: 5 },
  { id: "s6_3", x: 0.0, y: 21.6, z: -126.2, w: 6.0, d: 4.2, h: 18.0, kind: "volcanic" },
  { id: "summit", x: 0.0, y: SUMMIT_Y, z: SUMMIT_Z, w: 14.5, d: 13.5, h: 20.0, kind: "summit" },
];

// Hazard Zones (River water & Volcanic Lava)
const RIVER_ZONE = { zMin: 6.8, zMax: 16.8, yLevel: -0.35 };
const LAVA_ZONE = { zMin: -71.5, zMax: -55.2, yLevel: 10.1 };

const TRAIL_TOKENS = [
  { id: "t1", x: -1.2, y: 1.5, z: 14.2 },
  { id: "t2", x: 1.5, y: 1.95, z: 9.8 },
  { id: "t3", x: -2.0, y: 4.75, z: -9.8 },
  { id: "t4", x: 1.8, y: 5.65, z: -15.0 },
  { id: "t5", x: 1.5, y: 8.35, z: -33.6 },
  { id: "t6", x: -2.0, y: 10.15, z: -44.0 },
  { id: "t7", x: -0.5, y: 12.15, z: -57.6 },
  { id: "t8", x: 2.2, y: 12.95, z: -63.2 },
  { id: "t9", x: -3.2, y: 15.75, z: -82.2 },
  { id: "t10", x: 2.4, y: 17.55, z: -93.0 },
  { id: "t11", x: 0.0, y: 20.55, z: -112.2 },
  { id: "t12", x: 0.0, y: 22.65, z: -126.2 },
];

const ACHIEVEMENTS_CONFIG = [
  { id: "first_cp", title: "Penyeberang Sungai!", desc: "Seberangi sungai & capai Pos 1", icon: "🌊" },
  { id: "halfway", title: "Penakluk Lava!", desc: "Seberangi aliran lava gunung & capai Pos 4", icon: "🌋" },
  { id: "all_cp", title: "Jejak Karier Lengkap", desc: "Buka seluruh Pos 1 – Pos 6 riwayat kerja", icon: "🚩" },
  { id: "token_hunter", title: "Kolektor Jejak", desc: "Kumpulkan 8+ Lencana Pendakian", icon: "🏅" },
  { id: "summit_flag", title: "Sang Penakluk Puncak!", desc: "Kibarkan Bendera Merah Putih di Puncak", icon: "🇮🇩" },
];

// ============================================================
// 2. CUTE ANIME-STYLED GIRL HIKER CHARACTER (ALLISA)
// ============================================================
function CuteGirlHikerAvatar({ meshRef, animRef }) {
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const bodyGroupRef = useRef();
  const headGroupRef = useRef();

  useFrame(() => {
    const anim = animRef.current;
    if (!leftArmRef.current || !rightArmRef.current || !leftLegRef.current || !rightLegRef.current || !bodyGroupRef.current) {
      return;
    }

    const t = performance.now() * 0.001;
    // Reset extra dance transforms cleanly
    bodyGroupRef.current.rotation.set(0, 0, 0);
    if (headGroupRef.current) headGroupRef.current.rotation.set(0, 0, 0);

    if (anim.celebrating) {
      leftArmRef.current.rotation.set(-2.5 + Math.sin(t * 7) * 0.25, 0, 0.2);
      rightArmRef.current.rotation.set(-2.5 - Math.sin(t * 7) * 0.25, 0, -0.2);
      leftLegRef.current.rotation.x = 0;
      rightLegRef.current.rotation.x = 0;
      bodyGroupRef.current.position.y = Math.abs(Math.sin(t * 7)) * 0.14;
      return;
    }

    // Selected Dance / Emote Animations!
    if (anim.dance) {
      if (anim.dance === "pargoy") {
        // Joget Asik: Cheerful hip sway + alternating hands!
        const beat = t * 7.5;
        bodyGroupRef.current.position.y = Math.abs(Math.sin(beat)) * 0.12;
        bodyGroupRef.current.rotation.z = Math.sin(beat * 0.5) * 0.14;
        bodyGroupRef.current.rotation.y = Math.sin(beat * 0.5) * 0.28;
        leftArmRef.current.rotation.set(-1.3 + Math.sin(beat) * 0.65, 0, 0.45);
        rightArmRef.current.rotation.set(-1.3 - Math.sin(beat) * 0.65, 0, -0.45);
        leftLegRef.current.rotation.x = Math.sin(beat * 0.5) * 0.22;
        rightLegRef.current.rotation.x = -Math.sin(beat * 0.5) * 0.22;
        if (headGroupRef.current) headGroupRef.current.rotation.z = -Math.sin(beat * 0.5) * 0.16;
        return;
      }
      if (anim.dance === "wave") {
        // Happy Wave & Bounce!
        const beat = t * 8.0;
        bodyGroupRef.current.position.y = Math.abs(Math.sin(beat)) * 0.18;
        leftArmRef.current.rotation.set(-2.6, 0, 0.35 + Math.sin(beat) * 0.35);
        rightArmRef.current.rotation.set(-2.6, 0, -0.35 - Math.sin(beat) * 0.35);
        leftLegRef.current.rotation.x = Math.sin(beat) * 0.18;
        rightLegRef.current.rotation.x = -Math.sin(beat) * 0.18;
        return;
      }
      if (anim.dance === "spin") {
        // Adorable 360 Idol Twirl!
        bodyGroupRef.current.rotation.y = (t * 5.2) % (Math.PI * 2);
        bodyGroupRef.current.position.y = Math.abs(Math.sin(t * 6)) * 0.1;
        leftArmRef.current.rotation.set(-0.3, 0, 1.15);
        rightArmRef.current.rotation.set(-0.3, 0, -1.15);
        leftLegRef.current.rotation.x = 0.15;
        rightLegRef.current.rotation.x = -0.15;
        return;
      }
      if (anim.dance === "salute") {
        // Proud Summit Salute!
        bodyGroupRef.current.position.y = Math.sin(t * 3) * 0.02;
        rightArmRef.current.rotation.set(-2.25, 0, 0.45);
        leftArmRef.current.rotation.set(0.1, 0, 0.12);
        leftLegRef.current.rotation.x = 0;
        rightLegRef.current.rotation.x = 0;
        return;
      }
    }

    if (!anim.grounded) {
      leftArmRef.current.rotation.set(-1.55, 0, 0.28);
      rightArmRef.current.rotation.set(-1.55, 0, -0.28);
      leftLegRef.current.rotation.x = 0.45;
      rightLegRef.current.rotation.x = -0.35;
      bodyGroupRef.current.position.y = 0;
    } else if (anim.speed > 0.5) {
      const swing = Math.sin(anim.runPhase) * 0.65;
      leftArmRef.current.rotation.set(swing * 0.8, 0, 0.15);
      rightArmRef.current.rotation.set(-swing * 0.8, 0, -0.15);
      leftLegRef.current.rotation.x = -swing;
      rightLegRef.current.rotation.x = swing;
      bodyGroupRef.current.position.y = Math.abs(Math.sin(anim.runPhase)) * 0.065;
    } else {
      leftArmRef.current.rotation.set(leftArmRef.current.rotation.x * 0.82, 0, 0.14);
      rightArmRef.current.rotation.set(rightArmRef.current.rotation.x * 0.82, 0, -0.14);
      leftLegRef.current.rotation.x *= 0.82;
      rightLegRef.current.rotation.x *= 0.82;
      bodyGroupRef.current.position.y = Math.sin(t * 2.5) * 0.02;
    }
  });

  return (
    <group ref={meshRef} position={[0, 0, 22]}>
      {/* Ground Contact Shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[0.42, 24]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.25} />
      </mesh>

      <group ref={bodyGroupRef}>
        {/* Cute Legs + White Socks + Berry Pink Sneakers */}
        <group ref={leftLegRef} position={[-0.13, 0.72, 0]}>
          <mesh position={[0, -0.28, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.36, 8, 14]} />
            <meshStandardMaterial color="#f5d0b5" roughness={0.65} />
          </mesh>
          {/* Cute Knee Sock */}
          <mesh position={[0, -0.48, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.088, 0.22, 12]} />
            <meshStandardMaterial color="#ffffff" roughness={0.8} />
          </mesh>
          {/* Pastel Pink Trail Shoe */}
          <mesh position={[0, -0.63, 0.04]} castShadow>
            <capsuleGeometry args={[0.095, 0.12, 8, 12]} />
            <meshStandardMaterial color="#ec4899" roughness={0.6} />
          </mesh>
        </group>

        <group ref={rightLegRef} position={[0.13, 0.72, 0]}>
          <mesh position={[0, -0.28, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.36, 8, 14]} />
            <meshStandardMaterial color="#f5d0b5" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.48, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.088, 0.22, 12]} />
            <meshStandardMaterial color="#ffffff" roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.63, 0.04]} castShadow>
            <capsuleGeometry args={[0.095, 0.12, 8, 12]} />
            <meshStandardMaterial color="#ec4899" roughness={0.6} />
          </mesh>
        </group>

        {/* Cute Flared Adventure Pleated Skirt */}
        <mesh position={[0, 0.78, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.34, 0.34, 18]} />
          <meshStandardMaterial color="#334155" roughness={0.75} />
        </mesh>

        {/* Cute Coral-Pink Hoodie Jacket */}
        <mesh position={[0, 1.08, 0]} castShadow>
          <capsuleGeometry args={[0.21, 0.32, 10, 18]} />
          <meshStandardMaterial color="#fb7185" roughness={0.65} />
        </mesh>

        {/* Fluffy Cream Scarf Collar */}
        <mesh position={[0, 1.36, 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.15, 0.055, 10, 20]} />
          <meshStandardMaterial color="#fffbeb" roughness={0.85} />
        </mesh>

        {/* Cute Pastel Yellow Mini Backpack with Star Charm */}
        <group position={[0, 1.08, -0.24]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.17, 0.28, 8, 16]} />
            <meshStandardMaterial color="#fde047" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.02, -0.17]} castShadow>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshStandardMaterial color="#f43f5e" emissive="#fb7185" emissiveIntensity={0.2} />
          </mesh>
        </group>

        {/* Cute Slender Arms */}
        <group ref={leftArmRef} position={[-0.26, 1.28, 0]}>
          <mesh position={[-0.02, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.068, 0.3, 8, 14]} />
            <meshStandardMaterial color="#fda4af" roughness={0.65} />
          </mesh>
          <mesh position={[-0.02, -0.4, 0]} castShadow>
            <sphereGeometry args={[0.072, 12, 12]} />
            <meshStandardMaterial color="#fde0c8" roughness={0.6} />
          </mesh>
        </group>

        <group ref={rightArmRef} position={[0.26, 1.28, 0]}>
          <mesh position={[0.02, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.068, 0.3, 8, 14]} />
            <meshStandardMaterial color="#fda4af" roughness={0.65} />
          </mesh>
          <mesh position={[0.02, -0.4, 0]} castShadow>
            <sphereGeometry args={[0.072, 12, 12]} />
            <meshStandardMaterial color="#fde0c8" roughness={0.6} />
          </mesh>
        </group>

        {/* Cute Anime-Proportioned Girl Head + Pastel Hijab & Ribbon */}
        <group ref={headGroupRef} position={[0, 1.66, 0.02]}>
          {/* Draped Pastel Cream Hijab Hood */}
          <mesh position={[0, 0.02, -0.025]} castShadow>
            <sphereGeometry args={[0.29, 24, 24]} />
            <meshStandardMaterial color="#fff1f2" roughness={0.8} />
          </mesh>
          {/* Hijab shoulder drape */}
          <mesh position={[0, -0.2, -0.04]} castShadow>
            <cylinderGeometry args={[0.24, 0.29, 0.2, 18]} />
            <meshStandardMaterial color="#ffe4e6" roughness={0.8} />
          </mesh>

          {/* Soft Cute Face */}
          <mesh position={[0, -0.01, 0.075]} castShadow>
            <sphereGeometry args={[0.235, 24, 24]} />
            <meshStandardMaterial color="#fde0c8" roughness={0.55} />
          </mesh>

          {/* Big Sparkly Anime Eyes */}
          {[-0.082, 0.082].map((ex, idx) => (
            <group key={idx} position={[ex, 0.015, 0.285]}>
              {/* White sclera */}
              <mesh>
                <sphereGeometry args={[0.044, 12, 12]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              {/* Dark brown/indigo iris */}
              <mesh position={[0, -0.004, 0.022]}>
                <sphereGeometry args={[0.032, 12, 12]} />
                <meshBasicMaterial color="#1e1b4b" />
              </mesh>
              {/* Sparkly anime eye catchlight */}
              <mesh position={[0.012, 0.014, 0.044]}>
                <sphereGeometry args={[0.011, 8, 8]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>
          ))}

          {/* Rosy Pink Blush Cheeks */}
          <mesh position={[-0.14, -0.045, 0.255]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color="#fda4af" transparent opacity={0.75} />
          </mesh>
          <mesh position={[0.14, -0.045, 0.255]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color="#fda4af" transparent opacity={0.75} />
          </mesh>

          {/* Cute Little Smile */}
          <mesh position={[0, -0.085, 0.295]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.03, 0.008, 6, 12, Math.PI]} />
            <meshBasicMaterial color="#be123c" />
          </mesh>

          {/* Cute Pink Ribbon Bow Accent on Hijab Side */}
          <group position={[0.24, 0.16, 0.08]} rotation={[0, -0.3, -0.4]}>
            <mesh position={[-0.055, 0, 0]}>
              <coneGeometry args={[0.055, 0.11, 6]} />
              <meshStandardMaterial color="#f43f5e" />
            </mesh>
            <mesh position={[0.055, 0, 0]} rotation={[0, 0, Math.PI]}>
              <coneGeometry args={[0.055, 0.11, 6]} />
              <meshStandardMaterial color="#f43f5e" />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.032, 8, 8]} />
              <meshStandardMaterial color="#ffe34d" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

// ============================================================
// 3. SCENIC FOREST TREES, RIVER, WATERFALL, FLOWERS & LAVA CRATER
// ============================================================
function RealisticPineTree({ position, scale = 1, variant = 0 }) {
  const leafColors = ["#14532d", "#166534", "#15803d", "#1e4620"];
  const c1 = leafColors[variant % leafColors.length];
  const c2 = leafColors[(variant + 1) % leafColors.length];

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.34, 3.0, 10]} />
        <meshStandardMaterial color="#451a03" roughness={0.95} />
      </mesh>
      <mesh position={[0, 2.7, 0]} castShadow receiveShadow>
        <coneGeometry args={[1.65, 2.3, 9]} />
        <meshStandardMaterial color={c1} roughness={0.88} flatShading />
      </mesh>
      <mesh position={[0, 3.9, 0]} castShadow receiveShadow>
        <coneGeometry args={[1.3, 2.1, 9]} />
        <meshStandardMaterial color={c2} roughness={0.88} flatShading />
      </mesh>
      <mesh position={[0, 5.0, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.9, 1.8, 9]} />
        <meshStandardMaterial color={c1} roughness={0.88} flatShading />
      </mesh>
    </group>
  );
}

function WildFlowerPatch({ position, color = "#f472b6" }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.28, 6]} />
        <meshStandardMaterial color="#15803d" />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

function AnimatedWaterAndLava() {
  const riverRef = useRef();
  const lavaRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (riverRef.current) {
      riverRef.current.position.y = RIVER_ZONE.yLevel + Math.sin(t * 2.2) * 0.03;
    }
    if (lavaRef.current) {
      lavaRef.current.material.emissiveIntensity = 1.05 + Math.sin(t * 3.5) * 0.25;
    }
  });

  return (
    <group>
      {/* 1. CRYSTAL TURQUOISE RIVER CROSSING (between Base Camp & Pos 1) */}
      <mesh ref={riverRef} position={[0, RIVER_ZONE.yLevel, 11.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[64, 10.2]} />
        <meshStandardMaterial color="#06b6d4" emissive="#0284c7" emissiveIntensity={0.22} roughness={0.18} metalness={0.15} transparent opacity={0.88} />
      </mesh>
      {/* River Waterfall Cascade on Left Cliff */}
      <mesh position={[-17, 3.8, 11.8]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[2.2, 9.5, 4.4]} />
        <meshStandardMaterial color="#67e8f9" emissive="#06b6d4" emissiveIntensity={0.35} transparent opacity={0.82} />
      </mesh>

      {/* 2. GLOWING VOLCANIC LAVA CRATER CROSSING (between Pos 3 & Pos 4) */}
      <mesh ref={lavaRef} position={[0, LAVA_ZONE.yLevel, -63.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[58, 16.5]} />
        <meshStandardMaterial color="#ea580c" emissive="#ff3b00" emissiveIntensity={1.15} roughness={0.4} />
      </mesh>
      {/* Volcanic Lava Glow Light & Floating Embers */}
      <pointLight position={[0, LAVA_ZONE.yLevel + 3, -63.4]} intensity={2.2} distance={24} color="#ff5500" />
      <Sparkles count={35} scale={[16, 4, 14]} position={[0, LAVA_ZONE.yLevel + 2.2, -63.4]} size={3} speed={0.8} color="#fb923c" />
    </group>
  );
}

function ScenicMountainWorld() {
  // Place tall trees neatly on outer flanks (|x| >= 9.2) so they NEVER block the camera path!
  const forestTrees = useMemo(() => {
    const list = [];
    for (let i = 0; i < 24; i++) {
      const z = 28 - i * 6.5;
      const slopeY = Math.max(-0.8, (22 - z) * 0.145) - 1.0;
      const leftX = -9.5 - ((i * 29) % 12);
      const rightX = 9.5 + ((i * 43) % 12);
      list.push({ pos: [leftX, slopeY, z], scale: 0.95 + (i % 4) * 0.22, variant: i });
      list.push({ pos: [rightX, slopeY, z - 2.2], scale: 1.0 + ((i + 2) % 4) * 0.2, variant: i + 1 });
      if (i < 16 && i % 2 === 0) {
        list.push({ pos: [leftX - 8, slopeY - 1.2, z + 1.2], scale: 1.45, variant: i + 2 });
        list.push({ pos: [rightX + 8, slopeY - 1.2, z - 1.2], scale: 1.5, variant: i + 3 });
      }
    }
    return list;
  }, []);

  const flowers = useMemo(
    () => [
      [-3.5, 0, 24.5, "#f472b6"],
      [-4.2, 0, 20.5, "#fde047"],
      [3.8, 0, 23.8, "#c084fc"],
      [4.4, 0, 19.8, "#fb7185"],
      [-2.5, 2.8, -1.5, "#f472b6"],
      [2.8, 2.8, -5.0, "#fde047"],
      [-3.0, 17.5, -98.5, "#c084fc"],
      [3.2, 17.5, -101.8, "#f472b6"],
    ],
    []
  );

  const scenicClouds = useMemo(
    () => [
      [-18, 16, 4],
      [18, 18, -28],
      [-22, 24, -64],
      [22, 26, -96],
      [-18, 29, -126],
      [18, 30, -144],
    ],
    []
  );

  return (
    <group>
      {/* Valley Meadow Floor */}
      <mesh position={[0, -4.5, 24]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[160, 80]} />
        <meshStandardMaterial color="#15803d" roughness={0.95} />
      </mesh>

      {/* Main Sloped Mountain Body */}
      <mesh position={[0, 1.8, -58]} rotation={[-0.145, 0, 0]} receiveShadow>
        <boxGeometry args={[48, 18, 195]} />
        <meshStandardMaterial color="#365314" roughness={0.95} />
      </mesh>

      {/* Dramatic Flanking Mountain Peaks */}
      <mesh position={[-30, 8, -58]} rotation={[0.1, 0.2, -0.45]} receiveShadow>
        <coneGeometry args={[28, 50, 7]} />
        <meshStandardMaterial color="#1e3a2f" roughness={0.95} flatShading />
      </mesh>
      <mesh position={[31, 9, -68]} rotation={[0.1, -0.2, 0.42]} receiveShadow>
        <coneGeometry args={[30, 52, 7]} />
        <meshStandardMaterial color="#274c35" roughness={0.95} flatShading />
      </mesh>

      {/* Snow-Capped Majestic Backdrop Summit */}
      <mesh position={[0, 12, -164]} receiveShadow>
        <coneGeometry args={[40, 54, 8]} />
        <meshStandardMaterial color="#475569" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0, 32, -164]}>
        <coneGeometry args={[13, 16, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.85} flatShading />
      </mesh>

      <AnimatedWaterAndLava />

      {/* Dense Scenic Forest Trees */}
      {forestTrees.map((t, idx) => (
        <RealisticPineTree key={idx} position={t.pos} scale={t.scale} variant={t.variant} />
      ))}

      {/* Wildflowers on Base Camp & Ridges */}
      {flowers.map(([x, y, z, col], i) => (
        <WildFlowerPatch key={i} position={[x, y, z]} color={col} />
      ))}

      {/* Floating Fluffy Clouds */}
      {scenicClouds.map(([x, y, z], i) => (
        <Float key={i} speed={1.1} floatIntensity={0.8}>
          <group position={[x, y, z]}>
            <mesh>
              <sphereGeometry args={[2.6, 12, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.95} />
            </mesh>
            <mesh position={[2.2, -0.3, 0.4]}>
              <sphereGeometry args={[2.0, 12, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.95} />
            </mesh>
            <mesh position={[-2.1, -0.4, -0.3]}>
              <sphereGeometry args={[1.9, 12, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.95} />
            </mesh>
          </group>
        </Float>
      ))}

      <Sparkles count={45} scale={[24, 10, 40]} position={[0, SUMMIT_Y + 2, SUMMIT_Z]} size={2.2} speed={0.4} opacity={0.5} color="#ffffff" />
    </group>
  );
}

// ============================================================
// 4. SUMMIT FLAGPOLE (BENDERA MERAH PUTIH)
// ============================================================
function SummitRedWhiteFlagpole({ flagProgressRef, summitLabel }) {
  const flagGroupRef = useRef();
  const topClothRef = useRef();
  const bottomClothRef = useRef();

  useFrame((state) => {
    const prog = flagProgressRef.current;
    const t = state.clock.elapsedTime;
    if (flagGroupRef.current) {
      const targetY = 1.2 + prog * 5.2;
      flagGroupRef.current.position.y += (targetY - flagGroupRef.current.position.y) * 0.12;
    }
    if (topClothRef.current && bottomClothRef.current) {
      const wave = Math.sin(t * 6.0) * (0.07 + prog * 0.11);
      topClothRef.current.rotation.y = wave;
      bottomClothRef.current.rotation.y = wave;
    }
  });

  return (
    <group position={FLAGPOLE_POS}>
      <mesh position={[0, 0.35, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.45, 1.75, 0.7, 8]} />
        <meshStandardMaterial color="#64748b" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0, 3.9, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.12, 7.2, 16]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.65} roughness={0.25} />
      </mesh>
      <mesh position={[0, 7.6, 0]}>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color="#facc15" metalness={0.5} roughness={0.25} />
      </mesh>

      <group ref={flagGroupRef} position={[0, 1.2, 0]}>
        <mesh ref={topClothRef} position={[1.45, 0.45, 0]} castShadow>
          <boxGeometry args={[2.8, 0.9, 0.06]} />
          <meshStandardMaterial color="#dc2626" roughness={0.65} />
        </mesh>
        <mesh ref={bottomClothRef} position={[1.45, -0.45, 0]} castShadow>
          <boxGeometry args={[2.8, 0.9, 0.06]} />
          <meshStandardMaterial color="#ffffff" roughness={0.65} />
        </mesh>
      </group>

      <Html position={[0, 8.4, 0]} center distanceFactor={14}>
        <div className="gm-building-marker">
          <span className="gm-marker-badge">2,250 MDPL</span>
          <span className="gm-marker-title">🇮🇩 {summitLabel}</span>
        </div>
      </Html>
    </group>
  );
}

// ============================================================
// 5. TRAIL PLATFORM VISUALS (River Stones, Obsidian, Logs, Pos)
// ============================================================
function TrailPlatformMesh({ node, station, isReached, posLabel }) {
  const materialProps = useMemo(() => {
    switch (node.kind) {
      case "base":
        return { baseColor: "#3f6212", topColor: "#65a30d", rough: 0.92 };
      case "riverstone":
        return { baseColor: "#475569", topColor: "#94a3b8", rough: 0.78 };
      case "obsidian":
        return { baseColor: "#1e1b4b", topColor: "#334155", rough: 0.82 };
      case "dirt":
        return { baseColor: "#57534e", topColor: "#78350f", rough: 0.95 };
      case "log":
        return { baseColor: "#451a03", topColor: "#78350f", rough: 0.92 };
      case "timber":
        return { baseColor: "#57534e", topColor: "#92400e", rough: 0.9 };
      case "boulder":
        return { baseColor: "#475569", topColor: "#64748b", rough: 0.95 };
      case "volcanic":
        return { baseColor: "#334155", topColor: "#475569", rough: 0.95 };
      case "summit":
        return { baseColor: "#475569", topColor: "#e2e8f0", rough: 0.88 };
      case "cp":
        return {
          baseColor: "#475569",
          topColor: isReached ? "#86efac" : "#f1f5f9",
          rough: 0.85,
        };
      default:
        return { baseColor: "#57534e", topColor: "#78716c", rough: 0.92 };
    }
  }, [node.kind, isReached]);

  return (
    <group position={[node.x, node.y, node.z]}>
      <mesh position={[0, -node.h / 2 - 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[node.w * 0.92, node.h, node.d * 0.92]} />
        <meshStandardMaterial color={materialProps.baseColor} roughness={materialProps.rough} />
      </mesh>

      {node.kind === "log" ? (
        <mesh position={[0, -0.14, 0]} rotation={[0, 0, Math.PI / 2]} receiveShadow castShadow>
          <cylinderGeometry args={[0.32, 0.34, node.w, 12]} />
          <meshStandardMaterial color="#78350f" roughness={0.92} />
        </mesh>
      ) : node.kind === "boulder" || node.kind === "riverstone" || node.kind === "obsidian" ? (
        <mesh position={[0, -0.16, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[node.w * 0.52, node.w * 0.58, 0.36, 7]} />
          <meshStandardMaterial color={materialProps.topColor} roughness={materialProps.rough} flatShading />
        </mesh>
      ) : (
        <mesh position={[0, -0.14, 0]} receiveShadow castShadow>
          <boxGeometry args={[node.w, 0.28, node.d]} />
          <meshStandardMaterial color={materialProps.topColor} roughness={materialProps.rough} />
        </mesh>
      )}

      {/* Glowing Rim around Obsidian Stones over Lava */}
      {node.kind === "obsidian" && (
        <mesh position={[0, -0.36, 0]}>
          <cylinderGeometry args={[node.w * 0.54, node.w * 0.56, 0.08, 7]} />
          <meshStandardMaterial color="#ea580c" emissive="#ff4500" emissiveIntensity={0.85} />
        </mesh>
      )}

      {node.kind === "timber" && (
        <>
          <mesh position={[-node.w / 2 + 0.25, 0.45, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.1, 0.9, 8]} />
            <meshStandardMaterial color="#451a03" roughness={0.9} />
          </mesh>
          <mesh position={[node.w / 2 - 0.25, 0.45, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.1, 0.9, 8]} />
            <meshStandardMaterial color="#451a03" roughness={0.9} />
          </mesh>
        </>
      )}

      {/* Checkpoint Pos Pad & Wooden Sign */}
      {node.kind === "cp" && station && (
        <group position={[0, 0, 0]}>
          <mesh position={[0, 0.02, 0]} receiveShadow>
            <cylinderGeometry args={[1.6, 1.75, 0.08, 16]} />
            <meshStandardMaterial
              color={isReached ? "#22c55e" : station.badgeColor}
              emissive={isReached ? "#16a34a" : station.badgeColor}
              emissiveIntensity={0.35}
              roughness={0.6}
            />
          </mesh>

          <group position={[2.8, 0, -2.2]}>
            <mesh position={[0, 1.35, 0]} castShadow>
              <cylinderGeometry args={[0.11, 0.13, 2.7, 10]} />
              <meshStandardMaterial color="#451a03" roughness={0.9} />
            </mesh>
            <mesh position={[-0.45, 2.35, 0]} castShadow>
              <boxGeometry args={[1.1, 0.52, 0.14]} />
              <meshStandardMaterial color={isReached ? "#22c55e" : "#facc15"} roughness={0.6} />
            </mesh>
          </group>

          <Html position={[0, 3.0, 0]} center distanceFactor={15}>
            <div className={`gm-building-marker ${isReached ? "is-reached" : ""}`}>
              <span className="gm-marker-badge">{posLabel} {station.cpNum}</span>
              <span className="gm-marker-title">
                {station.emoji} {station.shortName} {isReached ? "✔" : ""}
              </span>
            </div>
          </Html>
        </group>
      )}
    </group>
  );
}

// ============================================================
// 6. MAIN 3D MOUNTAIN SCENE (3RD-PERSON & 1ST-PERSON POV)
// ============================================================
function MountainClimbScene({
  hasStarted,
  isPaused,
  hasModalOpen,
  careerStations,
  activeCpIndex,
  discoveredIds,
  collectedCoinIds,
  flagRaised,
  firstPerson,
  activeDance,
  soundEnabled,
  keysRef,
  playerStateRef,
  onReachCheckpoint,
  onCollectCoin,
  onNearStationChange,
  onNearFlagChange,
  onRespawnToast,
  onCancelDance,
  hudCopy,
}) {
  const { gl } = useThree();
  const avatarMeshRef = useRef();
  const avatarAnimRef = useRef({
    grounded: true,
    speed: 0,
    runPhase: 0,
    celebrating: false,
    dance: null,
  });
  const flagProgressRef = useRef(flagRaised ? 1 : 0);

  const camYawRef = useRef(0);
  const camPitchRef = useRef(0.32);
  const camDistRef = useRef(10.5);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  const propsRef = useRef({
    hasStarted,
    isPaused,
    hasModalOpen,
    activeCpIndex,
    discoveredIds,
    collectedCoinIds,
    flagRaised,
    firstPerson,
    activeDance,
    soundEnabled,
  });

  const nearStationIdRef = useRef(null);
  const nearFlagRef = useRef(false);
  const autoOpenedCpRef = useRef(new Set());

  useEffect(() => {
    propsRef.current = {
      hasStarted,
      isPaused,
      hasModalOpen,
      activeCpIndex,
      discoveredIds,
      collectedCoinIds,
      flagRaised,
      firstPerson,
      activeDance,
      soundEnabled,
    };
    flagProgressRef.current = flagRaised ? 1 : 0;
    if (discoveredIds.length === 0) {
      autoOpenedCpRef.current.clear();
    }
  }, [
    hasStarted,
    isPaused,
    hasModalOpen,
    activeCpIndex,
    discoveredIds,
    collectedCoinIds,
    flagRaised,
    firstPerson,
    activeDance,
    soundEnabled,
  ]);

  // Camera drag (rotates view freely in both 3rd person & 1st person "eye" mode!)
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
      camYawRef.current -= dx * 0.006;
      const minPitch = propsRef.current.firstPerson ? -0.55 : 0.1;
      const maxPitch = propsRef.current.firstPerson ? 0.65 : 1.0;
      camPitchRef.current = Math.max(minPitch, Math.min(maxPitch, camPitchRef.current + dy * 0.0045));
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    const onWheel = (e) => {
      camDistRef.current = Math.max(5.5, Math.min(18, camDistRef.current + e.deltaY * 0.005));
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
    const pr = propsRef.current;
    const ps = playerStateRef.current;

    if (pr.hasStarted && !pr.isPaused && !pr.hasModalOpen) {
      const k = keysRef.current;
      const forwardInput = (k.forward ? 1 : 0) - (k.backward ? 1 : 0);
      const strafeInput = (k.right ? 1 : 0) - (k.left ? 1 : 0);

      // Moving cancels dance animation smoothly
      if ((forwardInput !== 0 || strafeInput !== 0 || ps.jumpBuffer > 0) && pr.activeDance) {
        onCancelDance();
      }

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
        let diff = targetRot - ps.rotY;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ps.rotY += diff * Math.min(1, dt * 14);
      }

      const targetVx = moveX * RUN_SPEED;
      const targetVz = moveZ * RUN_SPEED;
      const accel = ps.grounded ? 16 : 9;
      ps.vx += (targetVx - ps.vx) * Math.min(1, dt * accel);
      ps.vz += (targetVz - ps.vz) * Math.min(1, dt * accel);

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
        playMarioJumpSound(!pr.soundEnabled);
      }

      ps.vy = Math.max(-28, ps.vy + GRAVITY * dt);

      const prevY = ps.y;
      ps.x += ps.vx * dt;
      ps.z += ps.vz * dt;
      ps.y += ps.vy * dt;
      ps.grounded = false;

      const padRadius = 0.4;
      for (const n of TRAIL_NODES) {
        const halfW = n.w / 2 + padRadius;
        const halfD = n.d / 2 + padRadius;
        const topY = n.y;
        const bottomY = n.y - n.h;

        if (Math.abs(ps.x - n.x) <= halfW && Math.abs(ps.z - n.z) <= halfD) {
          if (ps.vy <= 0 && prevY >= topY - 0.55 && ps.y <= topY + 0.08) {
            ps.y = topY;
            ps.vy = 0;
            ps.grounded = true;

            if (n.kind === "cp" && typeof n.cpIndex === "number") {
              const st = careerStations[n.cpIndex];
              if (st) {
                const isNew = !pr.discoveredIds.includes(st.id);
                const shouldAutoOpen = isNew && !autoOpenedCpRef.current.has(st.id);
                if (shouldAutoOpen) {
                  autoOpenedCpRef.current.add(st.id);
                }
                onReachCheckpoint(n.cpIndex, st, shouldAutoOpen);
              }
            }
          } else if (ps.y + 1.65 > bottomY && ps.y < topY - 0.35) {
            const overlapX = halfW - Math.abs(ps.x - n.x);
            const overlapZ = halfD - Math.abs(ps.z - n.z);
            if (overlapX < overlapZ) {
              ps.x += ps.x > n.x ? overlapX : -overlapX;
              ps.vx = 0;
            } else {
              ps.z += ps.z > n.z ? overlapZ : -overlapZ;
              ps.vz = 0;
            }
          }
        }
      }

      // Check River Hazard, Lava Crater Hazard, or Fall Respawn
      const fellInRiver =
        ps.z >= RIVER_ZONE.zMin && ps.z <= RIVER_ZONE.zMax && ps.y < RIVER_ZONE.yLevel + 0.2;
      const fellInLava =
        ps.z >= LAVA_ZONE.zMin && ps.z <= LAVA_ZONE.zMax && ps.y < LAVA_ZONE.yLevel + 0.35;

      const respawnCp =
        pr.activeCpIndex >= 0 ? TRAIL_NODES.find((pl) => pl.cpIndex === pr.activeCpIndex) : TRAIL_NODES[0];
      const minSafeY = (respawnCp ? respawnCp.y : 0) - 5.8;

      if (fellInRiver || fellInLava || ps.y < minSafeY) {
        const target = respawnCp || TRAIL_NODES[0];
        ps.x = target.x;
        ps.y = target.y + 0.5;
        ps.z = target.z;
        ps.vx = 0;
        ps.vy = 0;
        ps.vz = 0;
        playMarioBumpSound(!pr.soundEnabled);
        if (fellInLava) {
          onRespawnToast(hudCopy.fellLavaMsg);
        } else if (fellInRiver) {
          onRespawnToast(hudCopy.fellWaterMsg);
        } else {
          onRespawnToast(hudCopy.fellSlopeMsg);
        }
      }

      // Collectible Tokens
      for (const tk of TRAIL_TOKENS) {
        if (!pr.collectedCoinIds.includes(tk.id)) {
          if (Math.hypot(ps.x - tk.x, ps.y + 0.9 - tk.y, ps.z - tk.z) < 1.25) {
            onCollectCoin(tk);
          }
        }
      }

      // Nearby Pos Check
      let nearSt = null;
      for (let i = 0; i < careerStations.length; i++) {
        const cpNode = TRAIL_NODES.find((pl) => pl.cpIndex === i);
        if (cpNode && Math.hypot(ps.x - cpNode.x, ps.z - cpNode.z) < 4.1 && Math.abs(ps.y - cpNode.y) < 1.5) {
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
      const isNearFlag = distToFlag < 4.8 && Math.abs(ps.y - SUMMIT_Y) < 2.0;
      if (nearFlagRef.current !== isNearFlag) {
        nearFlagRef.current = isNearFlag;
        onNearFlagChange(isNearFlag);
      }
    }

    // Apply Transform & Dance/Movement State to Girl Avatar
    if (avatarMeshRef.current) {
      avatarMeshRef.current.position.set(ps.x, ps.y, ps.z);
      avatarMeshRef.current.rotation.y = ps.rotY;
      avatarMeshRef.current.visible = !pr.firstPerson;
    }
    const horizSpeed = Math.hypot(ps.vx, ps.vz);
    if (ps.grounded && horizSpeed > 0.5) {
      avatarAnimRef.current.runPhase += dt * 12;
    }
    avatarAnimRef.current.grounded = ps.grounded;
    avatarAnimRef.current.speed = horizSpeed;
    avatarAnimRef.current.celebrating = pr.flagRaised;
    avatarAnimRef.current.dance = pr.activeDance;

    // Camera Mode: 1st Person ("Lihat dari Mata") vs 3rd Person
    const yaw = camYawRef.current;
    const pitch = camPitchRef.current;

    if (pr.firstPerson) {
      const eyePos = new THREE.Vector3(ps.x, ps.y + 1.68, ps.z);
      const lookDir = new THREE.Vector3(
        -Math.sin(yaw) * Math.cos(pitch),
        -Math.sin(pitch),
        -Math.cos(yaw) * Math.cos(pitch)
      );
      state.camera.position.lerp(eyePos, Math.min(1, dt * 18));
      state.camera.lookAt(eyePos.clone().add(lookDir.multiplyScalar(10)));
    } else {
      const lookTarget = new THREE.Vector3(ps.x, ps.y + 1.45, ps.z);
      const dist = camDistRef.current;
      const desiredCamPos = new THREE.Vector3(
        lookTarget.x + Math.sin(yaw) * Math.cos(pitch) * dist,
        lookTarget.y + Math.sin(pitch) * dist,
        lookTarget.z + Math.cos(yaw) * Math.cos(pitch) * dist
      );
      state.camera.position.lerp(desiredCamPos, Math.min(1, dt * 10));
      state.camera.lookAt(lookTarget);
    }
  });

  return (
    <>
      <Sky sunPosition={[45, 26, -90]} turbidity={3.5} rayleigh={1.1} mieCoefficient={0.005} mieDirectionalG={0.8} />
      <ambientLight intensity={1.0} />
      <directionalLight position={[28, 42, -20]} intensity={1.75} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <hemisphereLight args={["#bae6fd", "#365314", 0.65]} />

      <ScenicMountainWorld />

      {TRAIL_NODES.map((node) => {
        const isCp = node.kind === "cp";
        const st = isCp ? careerStations[node.cpIndex] : null;
        const isReached = st && discoveredIds.includes(st.id);
        return (
          <TrailPlatformMesh
            key={node.id}
            node={node}
            station={st}
            isReached={isReached}
            posLabel={hudCopy.posLabel}
          />
        );
      })}

      {/* Base Camp Welcome Wooden Signpost */}
      <group position={[-4.2, 0, 20.5]}>
        <mesh position={[0, 1.1, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 2.2, 8]} />
          <meshStandardMaterial color="#451a03" />
        </mesh>
        <Html position={[0, 2.4, 0]} center distanceFactor={14}>
          <div className="gm-building-marker">
            <span className="gm-marker-badge">START</span>
            <span className="gm-marker-title">🥾 {hudCopy.baseCampTitle}</span>
          </div>
        </Html>
      </group>

      {TRAIL_TOKENS.map((tk) => {
        if (collectedCoinIds.includes(tk.id)) return null;
        return (
          <mesh key={tk.id} position={[tk.x, tk.y, tk.z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.12, 18]} />
            <meshStandardMaterial color="#facc15" emissive="#d97706" emissiveIntensity={0.45} metalness={0.35} roughness={0.3} />
          </mesh>
        );
      })}

      <SummitRedWhiteFlagpole
        flagProgressRef={flagProgressRef}
        summitLabel={hudCopy.summitTitle}
      />
      <CuteGirlHikerAvatar meshRef={avatarMeshRef} animRef={avatarAnimRef} />
    </>
  );
}

// ============================================================
// 7. MAIN GAME MODE WRAPPER, HUD, POV SWITCHER & DANCE PICKER
// ============================================================
export default function GameMode() {
  const { lang } = useLanguage();
  const gt = GAME_TRANSLATIONS[lang] || GAME_TRANSLATIONS.en;

  const careerStations = useMemo(() => {
    const localizedExps = getExperiences(lang);
    return STATION_ORDER_IDS.map((id) => {
      const exp = localizedExps.find((e) => e.id === id);
      const style = CP_STYLES[id];
      if (!exp || !style) return null;
      return {
        ...exp,
        cpNum: style.cpNum,
        shortName: style.shortName,
        badgeColor: style.color,
      };
    }).filter(Boolean);
  }, [lang]);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [firstPerson, setFirstPerson] = useState(false);
  const [activeDance, setActiveDance] = useState(null);
  const [activeCpIndex, setActiveCpIndex] = useState(-1);
  const [activeCareerLocationId, setActiveCareerLocationId] = useState(null);
  const [nearbyStationId, setNearbyStationId] = useState(null);
  const [nearFlagpole, setNearFlagpole] = useState(false);
  const [flagRaised, setFlagRaised] = useState(false);
  const [summitVictoryOpen, setSummitVictoryOpen] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [altitudeMeters, setAltitudeMeters] = useState(0);

  const activeCareerLocation = useMemo(
    () =>
      activeCareerLocationId
        ? careerStations.find((s) => s.id === activeCareerLocationId) || null
        : null,
    [careerStations, activeCareerLocationId]
  );

  const nearbyStation = useMemo(
    () =>
      nearbyStationId
        ? careerStations.find((s) => s.id === nearbyStationId) || null
        : null,
    [careerStations, nearbyStationId]
  );

  const [collectedCoinIds, setCollectedCoinIds] = useState([]);
  const [discoveredIds, setDiscoveredIds] = useState(() => {
    try {
      const saved = localStorage.getItem("allisa_mount_discovered_v2");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [unlockedAchievements, setUnlockedAchievements] = useState(() => {
    try {
      const saved = localStorage.getItem("allisa_mount_achievements_v2");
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
    rotY: Math.PI,
    grounded: true,
    coyoteTimer: 0,
    jumpBuffer: 0,
  });
  const soundEnabledRef = useRef(soundEnabled);
  const achievementsRef = useRef(unlockedAchievements);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);
  useEffect(() => {
    achievementsRef.current = unlockedAchievements;
  }, [unlockedAchievements]);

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
      const achCopy = gt.achievements[achId] || ach;
      const updated = [...achievementsRef.current, achId];
      achievementsRef.current = updated;
      setUnlockedAchievements(updated);
      try {
        localStorage.setItem("allisa_mount_achievements_v2", JSON.stringify(updated));
      } catch {}
      playAchievementSound(!soundEnabledRef.current);
      showToast(`Achievement: ${achCopy.title}`, achCopy.desc, ach.icon);
    },
    [gt.achievements, showToast]
  );

  const handleSelectDance = useCallback(
    (danceId) => {
      playClickSound(!soundEnabled);
      setActiveDance((prev) => {
        const next = prev === danceId ? null : danceId;
        if (next && firstPerson) {
          // Switch cleanly to 3rd person so player can watch Allisa dance!
          setFirstPerson(false);
        }
        return next;
      });
    },
    [firstPerson, soundEnabled]
  );

  const handleCancelDance = useCallback(() => {
    setActiveDance(null);
  }, []);

  const handleReachCheckpoint = useCallback(
    (cpIndex, station, shouldAutoOpen) => {
      setActiveCpIndex((prev) => Math.max(prev, cpIndex));

      setDiscoveredIds((prev) => {
        if (prev.includes(station.id)) return prev;
        const updated = [...prev, station.id];
        try {
          localStorage.setItem("allisa_mount_discovered_v2", JSON.stringify(updated));
        } catch {}
        playDiscoverySound(!soundEnabledRef.current);
        if (updated.length >= 1) unlockAchievement("first_cp");
        if (updated.length >= 4) unlockAchievement("halfway");
        if (updated.length >= careerStations.length) unlockAchievement("all_cp");
        return updated;
      });

      if (shouldAutoOpen) {
        keysRef.current = { forward: false, backward: false, left: false, right: false };
        setActiveCareerLocationId(station.id);
      }
    },
    [careerStations.length, unlockAchievement]
  );

  const handleCollectCoin = useCallback(
    (token) => {
      setCollectedCoinIds((prev) => {
        if (prev.includes(token.id)) return prev;
        const updated = [...prev, token.id];
        playMarioCoinSound(!soundEnabledRef.current);
        if (updated.length >= 8) unlockAchievement("token_hunter");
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
    setFirstPerson(false);
    playMarioFlagSound(!soundEnabledRef.current);
    unlockAchievement("summit_flag");
    showToast(gt.hud.flagHoistedToast, gt.hud.flagHoistedBadge, "🏔️");
    window.setTimeout(() => {
      setSummitVictoryOpen(true);
    }, 1500);
  }, [flagRaised, gt.hud.flagHoistedBadge, gt.hud.flagHoistedToast, showToast, unlockAchievement]);

  const handleRespawnAtCheckpoint = useCallback(() => {
    playClickSound(!soundEnabled);
    const cpNode =
      activeCpIndex >= 0
        ? TRAIL_NODES.find((p) => p.cpIndex === activeCpIndex)
        : TRAIL_NODES[0];
    const target = cpNode || TRAIL_NODES[0];
    const ps = playerStateRef.current;
    ps.x = target.x;
    ps.y = target.y + 0.45;
    ps.z = target.z;
    ps.vx = 0;
    ps.vy = 0;
    ps.vz = 0;
    const cpLabel = cpNode ? `${gt.mapModal.posPrefix}${activeCpIndex + 1}` : gt.hud.baseCamp;
    showToast(gt.hud.respawnToast(cpLabel), gt.hud.respawnBadge, "🔄");
  }, [activeCpIndex, gt.hud, gt.mapModal.posPrefix, showToast, soundEnabled]);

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
    setActiveDance(null);
    setSummitVictoryOpen(false);
    setActiveCareerLocationId(null);
    setShowMapModal(false);
    setIsPaused(false);
    setAltitudeMeters(0);
    try {
      localStorage.removeItem("allisa_mount_discovered_v2");
      localStorage.removeItem("allisa_mount_achievements_v2");
    } catch {}
    showToast(gt.hud.restartToast, gt.hud.restartBadge, "🥾");
  }, [gt.hud.restartBadge, gt.hud.restartToast, showToast, soundEnabled]);

  const handleExitGame = useCallback(() => {
    playClickSound(!soundEnabled);
    window.dispatchEvent(new CustomEvent("exitGameMode"));
  }, [soundEnabled]);

  // Keyboard Controls (WASD/Arrows, Space jump, V camera mode, 1-4 Dance emotes, E/Space/Enter/Esc modal dismiss)
  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();

      if (activeCareerLocationId) {
        if (k === "escape" || k === " " || k === "enter" || k === "e") {
          e.preventDefault();
          playClickSound(!soundEnabled);
          setActiveCareerLocationId(null);
        }
        return;
      }

      if (e.key === "Escape") {
        if (showMapModal) {
          setShowMapModal(false);
        } else if (summitVictoryOpen) {
          setSummitVictoryOpen(false);
        } else if (hasStarted) {
          setIsPaused((prev) => !prev);
        }
        return;
      }

      if (!hasStarted || isPaused || showMapModal || summitVictoryOpen) {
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

      // Toggle 1st Person ("Lihat dari Mata") vs 3rd Person
      if (k === "v" && !e.repeat) {
        playClickSound(!soundEnabled);
        setFirstPerson((prev) => {
          const next = !prev;
          showToast(
            next ? gt.hud.povOnToast : gt.hud.povOffToast,
            gt.hud.povToastBadge,
            "👁️"
          );
          return next;
        });
      }

      // Dance Emote Hotkeys 1 - 4
      if (["1", "2", "3", "4"].includes(k) && !e.repeat) {
        const idx = parseInt(k, 10) - 1;
        const emote = DANCE_EMOTES[idx];
        if (emote) handleSelectDance(emote.id);
      }

      if ((k === "e" || k === "enter") && !e.repeat) {
        if (nearFlagpole) {
          handleHoistFlag();
        } else if (nearbyStation) {
          playDiscoverySound(!soundEnabled);
          keysRef.current = { forward: false, backward: false, left: false, right: false };
          setActiveCareerLocationId(nearbyStation.id);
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
    activeCareerLocationId,
    showMapModal,
    summitVictoryOpen,
    nearFlagpole,
    nearbyStation,
    soundEnabled,
    gt.hud.povOffToast,
    gt.hud.povOnToast,
    gt.hud.povToastBadge,
    handleHoistFlag,
    handleSelectDance,
    showToast,
  ]);

  const hasModalOpen = Boolean(activeCareerLocationId || showMapModal || summitVictoryOpen);

  return (
    <div className="gm-adventure-container">
      {/* 3D MOUNTAIN CANVAS */}
      <Canvas shadows camera={{ position: [0, 6, 33], fov: 52 }} className="gm-canvas-viewport">
        <fog attach="fog" args={["#d8f3ff", 52, 155]} />
        <Suspense fallback={null}>
          <MountainClimbScene
            hasStarted={hasStarted}
            isPaused={isPaused}
            hasModalOpen={hasModalOpen}
            careerStations={careerStations}
            activeCpIndex={activeCpIndex}
            discoveredIds={discoveredIds}
            collectedCoinIds={collectedCoinIds}
            flagRaised={flagRaised}
            firstPerson={firstPerson}
            activeDance={activeDance}
            soundEnabled={soundEnabled}
            keysRef={keysRef}
            playerStateRef={playerStateRef}
            onReachCheckpoint={handleReachCheckpoint}
            onCollectCoin={handleCollectCoin}
            onNearStationChange={(st) => setNearbyStationId(st?.id || null)}
            onNearFlagChange={setNearFlagpole}
            onRespawnToast={(msg) => showToast(msg, gt.hud.respawnHazardBadge, "⚠️")}
            onCancelDance={handleCancelDance}
            hudCopy={gt.hud}
          />
        </Suspense>
      </Canvas>

      {/* Subtle First-Person Center Crosshair Dot */}
      {hasStarted && firstPerson && !hasModalOpen && !isPaused && (
        <div className="gm-fp-crosshair" aria-hidden="true" />
      )}

      {/* ================= TOP MOUNTAIN EXPEDITION HUD ================= */}
      {hasStarted && (
        <header className="gm-hud-top">
          <div className="gm-hud-profile-pill">
            <div className="gm-hud-chibi-badge">👧🏻</div>
            <div className="gm-hud-profile-info">
              <span className="gm-hud-name">Mount Allisa</span>
              <span className="gm-hud-quest-label">{altitudeMeters.toLocaleString()} / 2,250 MDPL</span>
            </div>
          </div>

          <div className="gm-hud-center-tracker">
            <div className="gm-hud-stat-item" title={gt.hud.cpTitle}>
              <span className="gm-hud-stat-icon">🚩</span>
              <span>{gt.hud.posLabel} {discoveredIds.length} / {careerStations.length}</span>
            </div>
            <div className="gm-hud-stat-item" title={gt.hud.badgeTitle}>
              <span className="gm-hud-stat-icon">🏅</span>
              <span>{collectedCoinIds.length} / {TRAIL_TOKENS.length}</span>
            </div>
          </div>

          <div className="gm-hud-actions-group">
            {/* Camera POV Switcher: 1st Person ("Dari Mata") vs 3rd Person */}
            <button
              type="button"
              className={`gm-pov-btn ${firstPerson ? "is-fp" : ""}`}
              onClick={() => {
                playClickSound(!soundEnabled);
                setFirstPerson((prev) => !prev);
              }}
              title={gt.hud.povTitle}
            >
              <Eye size={16} />
              <span className="hidden sm:inline">{firstPerson ? gt.hud.povEye : gt.hud.povThird}</span>
            </button>

            <button
              type="button"
              className="gm-icon-btn"
              onClick={handleRespawnAtCheckpoint}
              title={gt.hud.respawnTitle}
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
              title={gt.hud.mapTitle}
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
              title={gt.hud.pauseTitle}
              aria-label="Pause"
            >
              <Pause size={18} />
            </button>

            <button
              type="button"
              className="gm-exit-pill-btn"
              onClick={handleExitGame}
              title={gt.hud.readModeTitle}
            >
              <span>{gt.hud.readModeBtn}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </header>
      )}

      {/* ================= DANCE / JOGET EMOTE PICKER BAR ================= */}
      {hasStarted && !hasModalOpen && !isPaused && (
        <div className="gm-dance-bar" aria-label={gt.hud.danceLabel}>
          <span className="gm-dance-label hidden sm:inline">{gt.hud.danceLabel}</span>
          {DANCE_EMOTES.map((em) => {
            const label = gt.emotes[em.id] || em.label;
            return (
              <button
                key={em.id}
                type="button"
                className={`gm-dance-btn ${activeDance === em.id ? "active" : ""}`}
                onClick={() => handleSelectDance(em.id)}
                title={`${label} (${gt.hud.emoteKeyPrefix} ${em.keyHint})`}
              >
                <span>{em.icon}</span>
                <span className="hidden md:inline">{label}</span>
              </button>
            );
          })}
        </div>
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
            {flagRaised ? gt.hud.viewVictoryPrompt : gt.hud.hoistFlagPrompt}
          </span>
        </div>
      )}

      {/* ================= CHECKPOINT INTERACTION PROMPT ================= */}
      {hasStarted && !nearFlagpole && nearbyStation && !hasModalOpen && !isPaused && (
        <div
          className="gm-proximity-prompt"
          onClick={() => {
            playDiscoverySound(!soundEnabled);
            setActiveCareerLocationId(nearbyStation.id);
          }}
          role="button"
          tabIndex={0}
        >
          <span className="gm-proximity-key">[E]</span>
          <span className="gm-proximity-text">
            {gt.mapModal.posPrefix}{nearbyStation.cpNum}: {nearbyStation.shortName} ({nearbyStation.role}) ↗
          </span>
        </div>
      )}

      {/* ================= DESKTOP BOTTOM CONTROLS HINT ================= */}
      {hasStarted && !isPaused && (
        <div className="gm-hud-bottom-hint">
          <span><span className="gm-hint-tag">WASD</span> {gt.hud.hintWalk}</span>
          <span><span className="gm-hint-tag">{gt.careerModal.spaceKey}</span> {gt.hud.hintJump}</span>
          <span><span className="gm-hint-tag">V</span> {gt.hud.hintEye}</span>
          <span><span className="gm-hint-tag">1-4</span> {gt.hud.hintDance}</span>
        </div>
      )}

      {/* ================= MOBILE / TOUCH ON-SCREEN CONTROLS ================= */}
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
            <div className="gm-dpad-center">👧🏻</div>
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
                <span>{gt.hud.mobileFlag}</span>
              </button>
            )}
            {!nearFlagpole && nearbyStation && (
              <button
                type="button"
                className="gm-mobile-action-btn gm-interact-btn"
                onClick={() => {
                  playDiscoverySound(!soundEnabled);
                  setActiveCareerLocationId(nearbyStation.id);
                }}
              >
                <span>{gt.hud.mobilePos}</span>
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
              <span>{gt.hud.mobileJump}</span>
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
              <Mountain size={14} className="text-red-600" />
              {gt.start.badge}
            </span>

            <h1 className="gm-start-title">{gt.start.title}</h1>
            <h2 className="gm-start-subtitle">{gt.start.subtitle}</h2>

            <div className="gm-start-speech-box">
              <div className="gm-speech-avatar">👧🏻</div>
              <p className="gm-start-speech-text">
                {gt.start.speech}
              </p>
            </div>

            <div className="gm-controls-guide-grid">
              <div className="gm-control-chip">
                <span className="gm-control-key">{gt.start.keyWasd}</span>
                <span>{gt.start.actWasd}</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">{gt.start.keyV}</span>
                <span>{gt.start.actV}</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">{gt.start.keyDance}</span>
                <span>{gt.start.actDance}</span>
              </div>
            </div>

            <div className="gm-start-actions">
              <button
                type="button"
                className="gm-btn-primary"
                onClick={() => {
                  playClickSound(!soundEnabled);
                  setHasStarted(true);
                  showToast(gt.hud.startToast, gt.hud.startToastBadge, "🌊");
                }}
              >
                <span>{gt.start.startBtn}</span>
                <Play size={18} fill="#ffffff" />
              </button>

              <button
                type="button"
                className="gm-btn-secondary"
                onClick={handleExitGame}
              >
                {gt.start.readBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= CHECKPOINT CAREER MODAL (KEYBOARD DISMISSABLE) ================= */}
      {activeCareerLocation && (
        <div
          className="gm-career-modal-backdrop"
          onClick={() => setActiveCareerLocationId(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="gm-career-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gm-card-close-btn"
              onClick={() => setActiveCareerLocationId(null)}
              aria-label={gt.careerModal.closeLabel}
            >
              ✕
            </button>

            <span
              className="gm-card-header-badge"
              style={{ background: activeCareerLocation.badgeColor }}
            >
              {gt.careerModal.badgePrefix}{activeCareerLocation.cpNum} • {activeCareerLocation.shortName}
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
              <span>{gt.careerModal.respTitle}</span>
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
                  <span>{gt.careerModal.photosTitle}</span>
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

            <div className="text-center mt-3">
              <span className="inline-block text-[11px] font-bold text-slate-600 bg-amber-100 border border-black/30 rounded-full px-3 py-1">
                {gt.careerModal.kbdHintBefore}
                <strong>{gt.careerModal.spaceKey}</strong>, <strong>Enter</strong>, <strong>E</strong>, {gt.careerModal.orText} <strong>Esc</strong>
                {gt.careerModal.kbdHintMiddle}
              </span>
            </div>

            <div className="gm-card-actions">
              <a
                href="https://github.com/AllisaFadya"
                target="_blank"
                rel="noopener noreferrer"
                className="gm-btn-primary text-sm py-2.5 flex-1 inline-flex items-center justify-center gap-2"
              >
                <GithubIcon size={16} />
                <span>{gt.careerModal.githubBtn}</span>
              </a>

              <button
                type="button"
                className="gm-btn-secondary py-2.5 flex-1"
                onClick={() => setActiveCareerLocationId(null)}
              >
                {gt.careerModal.continueBtn}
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
              <h3 className="gm-map-title inline-flex items-center justify-center gap-2">
                <Compass size={22} />
                <span>{gt.mapModal.title}</span>
              </h3>
              <p className="text-xs text-gray-600 font-medium mt-1">
                {gt.mapModal.subtitle}
              </p>
            </div>

            <div className="gm-map-locations-list">
              {careerStations.map((st, idx) => {
                const isDiscovered = discoveredIds.includes(st.id);
                const cpNode = TRAIL_NODES.find((pl) => pl.cpIndex === idx);
                return (
                  <div
                    key={st.id}
                    className={`gm-map-loc-item ${!isDiscovered ? "is-locked" : ""}`}
                    onClick={() => {
                      playClickSound(!soundEnabled);
                      if (cpNode) {
                        const ps = playerStateRef.current;
                        ps.x = cpNode.x;
                        ps.y = cpNode.y + 0.4;
                        ps.z = cpNode.z;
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
                          {gt.mapModal.posPrefix}{st.cpNum} · {st.role}
                        </div>
                        <div className="text-xs text-gray-500 font-medium">
                          {st.place} ({st.period})
                        </div>
                      </div>
                    </div>

                    <div>
                      {isDiscovered ? (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-400">
                          {gt.mapModal.reached}
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-400">
                          {gt.mapModal.goPos}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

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
                      {gt.mapModal.summitTitle}
                    </div>
                    <div className="text-xs text-gray-600 font-medium">
                      {gt.mapModal.summitDesc}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-red-700 bg-red-100 px-2.5 py-0.5 rounded-full border border-red-400">
                  {gt.mapModal.summitBadge}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="gm-btn-secondary w-full py-2.5"
              onClick={() => setShowMapModal(false)}
            >
              {gt.mapModal.closeBtn}
            </button>
          </div>
        </div>
      )}

      {/* ================= SUMMIT VICTORY MODAL ================= */}
      {summitVictoryOpen && (
        <div
          className="gm-career-modal-backdrop"
          onClick={() => setSummitVictoryOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="gm-pause-card" onClick={(e) => e.stopPropagation()}>
            <div className="text-5xl mb-2">🇮🇩🏔️🎉</div>
            <h3 className="gm-pause-title">{gt.victoryModal.title}</h3>
            <p className="text-sm font-bold text-slate-700 mb-4">
              {gt.victoryModal.desc}
            </p>

            <div className="grid grid-cols-3 gap-2 mb-5">
              <div className="gm-control-chip">
                <span className="gm-control-key">{gt.victoryModal.altLabel}</span>
                <span>2,250 MDPL</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">{gt.victoryModal.posLabel}</span>
                <span>{discoveredIds.length} / {careerStations.length}</span>
              </div>
              <div className="gm-control-chip">
                <span className="gm-control-key">{gt.victoryModal.badgeLabel}</span>
                <span>{collectedCoinIds.length} / {TRAIL_TOKENS.length}</span>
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
                <span>{gt.victoryModal.viewPostsBtn}</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn"
                onClick={handleRestartMount}
              >
                <RotateCcw size={16} />
                <span>{gt.victoryModal.restartBtn}</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn danger"
                onClick={handleExitGame}
              >
                <Mountain size={16} />
                <span>{gt.victoryModal.exitBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= PAUSE & ACHIEVEMENTS MODAL ================= */}
      {isPaused && (
        <div className="gm-career-modal-backdrop" role="dialog" aria-modal="true">
          <div className="gm-pause-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="gm-pause-title">{gt.pauseModal.title}</h3>

            <div className="gm-achievements-drawer">
              <div className="text-xs font-black uppercase text-amber-600 mb-2 flex items-center gap-1.5">
                <Trophy size={14} />
                <span>{gt.pauseModal.achievementsTitle} ({unlockedAchievements.length} / {ACHIEVEMENTS_CONFIG.length})</span>
              </div>
              {ACHIEVEMENTS_CONFIG.map((ach) => {
                const isUnlocked = unlockedAchievements.includes(ach.id);
                const achCopy = gt.achievements[ach.id] || ach;
                return (
                  <div
                    key={ach.id}
                    className={`gm-achieve-row ${isUnlocked ? "unlocked" : "locked"}`}
                  >
                    <span className="gm-achieve-icon">{ach.icon}</span>
                    <div>
                      <div className="font-bold text-xs text-slate-900">{achCopy.title}</div>
                      <div className="text-[11px] text-gray-500 font-medium">{achCopy.desc}</div>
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
                <span>{gt.pauseModal.resumeBtn}</span>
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
                <span>{gt.pauseModal.mapBtn}</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn danger"
                onClick={handleRestartMount}
              >
                <RotateCcw size={16} />
                <span>{gt.pauseModal.restartBtn}</span>
              </button>

              <button
                type="button"
                className="gm-pause-btn"
                onClick={handleExitGame}
              >
                <span>{gt.pauseModal.exitBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
