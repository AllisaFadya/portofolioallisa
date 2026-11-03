import React, { useEffect, useMemo, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Center, OrbitControls } from "@react-three/drei";

// ======================================================
// FOTO PROFIL — otomatis berganti setiap 3 detik
// ======================================================
const myProfilePhotos = [
  { src: "/photo/all1.jpeg", caption: "Curious mind, always learning ✿" },
  { src: "/photo/all2.jpeg", caption: "A little moment of Allisa 💻" },
];

// ======================================================
// RIWAYAT PENDIDIKAN
// Foto pendidikan: all3.jpg dan all4.jpg
// ======================================================
const education = [
  {
    id: "uad",
    period: "2020 — 2024",
    degree: "S1 Informatika",
    place: "Universitas Ahmad Dahlan",
    emoji: "🎓",
    description:
      "Mempelajari pengembangan perangkat lunak, pengolahan data, sistem informasi, dan dasar-dasar teknologi. Menyelesaikan tugas akhir berupa sistem pendukung keputusan prioritas pembangunan infrastruktur desa menggunakan metode AHP dan Weighted Product.",
    highlights: ["Informatika", "IPK 3.88 / 4.00", "AHP & Weighted Product"],
    photos: [
      { src: "/photo/all3.jpeg", caption: "Momen selama kuliah di UAD" },
      { src: "/photo/all4.jpeg", caption: "Kenangan masa perkuliahan" },
    ],
  },
  {
    id: "man",
    period: "2016 — 2019",
    degree: "Jurusan IPA",
    place: "MAN 2 Kebumen",
    emoji: "📚",
    description:
      "Menempuh pendidikan menengah atas dengan peminatan Ilmu Pengetahuan Alam.",
    highlights: ["Ilmu Pengetahuan Alam"],
    photos: [],
  },
];

// ======================================================
// PENGALAMAN KERJA
// Foto Shopee: all6.jpg dan all7.jpg
// Foto magang Kominfo: all5.jpg
// ======================================================
const experiences = [
  {
    id: "itm",
    period: "2026 — Sekarang",
    role: "Helpdesk",
    place: "PT Indo Techno Medic",
    emoji: "🩺",
    description:
      "Membantu menangani kendala dan permintaan pengguna SIMRS, melakukan pencatatan pekerjaan, koordinasi dengan tim teknis, serta menindaklanjuti penyelesaian masalah.",
    highlights: [
      "SIMRS application support",
      "Troubleshooting & follow-up",
      "Koordinasi tim teknis",
      "Dokumentasi dan QA",
    ],
    photos: [],
  },
  {
    id: "shopee",
    period: "Nov 2025 — Jan 2026",
    role: "Live Chat Customer Service",
    place: "Shopee Indonesia",
    emoji: "💬",
    description:
      "Membantu seller melalui layanan live chat, menjawab pertanyaan, memberikan informasi, dan membantu menindaklanjuti kendala selama menggunakan platform.",
    highlights: [
      "Live chat support",
      "Seller assistance",
      "Komunikasi tertulis",
      "Problem handling",
    ],
    photos: [
      { src: "/photo/all6.jpeg", caption: "Dokumentasi Shopee Indonesia" },
      { src: "/photo/all7.jpeg", caption: "Kenangan bersama tim Shopee" },
    ],
  },
  {
    id: "freelance",
    period: "Des 2024 — 2025",
    role: "Freelance Data Analyst",
    place: "Project-based",
    emoji: "📊",
    description:
      "Mendukung pengumpulan, pembersihan, pengolahan, dan visualisasi data menggunakan Python, R, dan Excel untuk kebutuhan analisis dan pelaporan.",
    highlights: [
      "Data collection & cleaning",
      "Python, R, Excel",
      "Data visualization",
      "Research reporting",
    ],
    photos: [],
  },
  {
    id: "bimawa",
    period: "Jun 2022 — Jul 2024",
    role: "Staff Pelayanan Kemahasiswaan",
    place: "BIMAWA — Universitas Ahmad Dahlan",
    emoji: "🎓",
    description:
      "Melayani kebutuhan mahasiswa dan alumni melalui layanan langsung maupun daring, membantu tindak lanjut tracer study, serta menyusun rekap data dan laporan.",
    highlights: [
      "Student & alumni service",
      "Tracer study follow-up",
      "Google Sheets / Excel",
      "Data recap & reporting",
    ],
    photos: [],
  },
  {
    id: "diskominfo",
    period: "Agu — Des 2023",
    role: "IT Intern",
    place: "Dinas Komunikasi dan Informatika Kabupaten Kebumen",
    emoji: "🏢",
    description:
      "Mendukung pengembangan aplikasi web, desain antarmuka, serta digitalisasi dan klasifikasi arsip dokumen.",
    highlights: [
      "Web development",
      "HTML, CSS, JavaScript",
      "CodeIgniter 3",
      "Digitalisasi arsip",
    ],
    photos: [
      { src: "/photo/all5.jpeg", caption: "Dokumentasi magang Kominfo" },
    ],
  },
];

const projects = [
  {
    id: "lensa",
    no: "01",
    title: "Lensa Kita",
    category: "Web Application",
    group: "web",
    icon: "📷",
    tone: "blue",
    desc: "Aplikasi manajemen rental kamera berbasis web untuk membantu staf mengelola operasional rental.",
    tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
    details:
      "Web-based rental management system yang dirancang untuk mendukung proses operasional rental kamera.",
    highlights: [
      "Rental operations",
      "Customer management",
      "Inventory & transactions",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "bpjs",
    no: "02",
    title: "BPJS Ketenagakerjaan Tolitoli",
    category: "Company Landing Page",
    group: "web",
    icon: "🌐",
    tone: "red",
    desc: "Landing page responsif untuk menyampaikan informasi layanan BPJS Ketenagakerjaan.",
    tags: ["Native PHP", "HTML", "CSS", "JavaScript"],
    details:
      "A responsive company landing page developed to provide information about BPJS Ketenagakerjaan services.",
    highlights: ["Responsive layout", "Public information", "Service overview"],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "magang",
    no: "03",
    title: "Sistem Informasi Pengelolaan Peserta Magang",
    category: "Information System",
    group: "web",
    icon: "🗂️",
    tone: "green",
    desc: "Sistem informasi berbasis web untuk mengelola peserta magang secara terpusat.",
    tags: ["CodeIgniter 3", "PHP", "MySQL"],
    details:
      "A web-based information system designed to manage internship participants and administrative data.",
    highlights: [
      "Internship participant data",
      "Administrative records",
      "Centralized information",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "spk",
    no: "04",
    title: "Sistem Prioritas Infrastruktur",
    category: "Decision Support System",
    group: "research",
    icon: "🏗️",
    tone: "yellow",
    desc: "Sistem pendukung keputusan pembangunan infrastruktur desa menggunakan AHP dan WP.",
    tags: ["CodeIgniter 3", "PHP", "MySQL", "AHP", "Weighted Product"],
    details:
      "Project tugas akhir berupa Sistem Pendukung Keputusan Prioritas Pembangunan Infrastruktur Desa.",
    highlights: [
      "Decision support system",
      "AHP weighting",
      "Weighted Product ranking",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "finance",
    no: "05",
    title: "Personal Finance Management",
    category: "Web Application",
    group: "web",
    icon: "💳",
    tone: "green",
    desc: "Aplikasi web pencatatan keuangan pribadi.",
    tags: ["Laravel", "PHP", "MySQL"],
    details:
      "A web-based personal finance record system designed to help users keep track of their financial records.",
    highlights: [
      "Income records",
      "Expense records",
      "Personal finance tracking",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "analysis",
    no: "06",
    title: "Data Analysis Collection",
    category: "Data Analysis",
    group: "data",
    icon: "📈",
    tone: "blue",
    desc: "Eksplorasi data dengan beberapa pendekatan, termasuk smoothing, clustering, Apriori, dan lainnya.",
    tags: ["Python", "R", "Statistics", "Data Visualization"],
    details:
      "Kumpulan latihan dan project analisis data yang mencakup smoothing, prevalensi stunting, clustering.",
    highlights: [
      "Smoothing",
      "Clustering",
      "Decision Tree & Apriori",
      "Forecasting",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "scraping",
    no: "07",
    title: "Data Analysis & Web Scraping",
    category: "Data Collection",
    group: "data",
    icon: "🔎",
    tone: "red",
    desc: "Pengumpulan data menggunakan Python dari situs gratis: scraping Twitter dan berita.",
    tags: ["Python", "Web Scraping", "Data Cleaning"],
    details:
      "Beberapa project analisis data melibatkan proses web scraping menggunakan Python dari sumber gratis.",
    highlights: [
      "Twitter scraping · 4,000+ tweets",
      "News scraping · 9,000+ records",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "ocr",
    no: "08",
    title: "Aksara Bali OCR",
    category: "Research & Data",
    group: "research",
    icon: "🔠",
    tone: "yellow",
    desc: "Riset mendeteksi Aksara Bali menggunakan OCR dan VGG16.",
    tags: ["Python", "OCR", "VGG16", "Data Analysis"],
    details:
      "Riset akademik untuk mendeteksi dan mengonversi Aksara Bali menggunakan OCR dan VGG16.",
    highlights: [
      "Optical Character Recognition",
      "VGG16 architecture",
      "Open-source dataset",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "psych",
    no: "09",
    title: "Eksperimen Psikologi Web",
    category: "Web Experiment",
    group: "web",
    icon: "🧠",
    tone: "blue",
    desc: "Aplikasi web mengukur akurasi deteksi typo pada eksperimen proofreading.",
    tags: ["JavaScript", "jsPsych", "CSV"],
    details:
      "Aplikasi web eksperimen proofreading untuk mengukur akurasi deteksi typo dan waktu respons.",
    highlights: [
      "Proofreading experiment",
      "Response-time measurement",
      "CSV output",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
  {
    id: "simrs",
    no: "10",
    title: "SIMRS Support & QA",
    category: "IT Application Support",
    group: "support",
    icon: "🩺",
    tone: "green",
    desc: "Pengalaman mendukung penggunaan SIMRS melalui penanganan kendala, dokumentasi, dan pengujian.",
    tags: ["Helpdesk", "QA", "SIMRS", "Documentation"],
    details:
      "Pengalaman mendukung penggunaan Sistem Informasi Manajemen Rumah Sakit melalui penanganan kendala.",
    highlights: [
      "Issue triage & follow-up",
      "Coordination with technical team",
      "Documentation & testing",
    ],
    photos: [], // Tambahkan screenshot: [{ src: "/photo/nama-file.png", caption: "Dashboard" }]
    github: "", // Isi URL repository GitHub jika tersedia
  },
];

// Kartu skill: desain trading card modern dengan aksen Shinchan.
// Ganti image: "/photo/nama-file.jpg" ketika ilustrasi custom sudah siap.
const skillSets = [
  {
    id: "web",
    avatar: "💻",
    image: "",
    tone: "kazama",
    title: "Web Development",
    character: "Kazama's Precision",
    desc: "Membangun aplikasi web dan mengelola struktur database secara rapi dan presisi.",
    tags: ["PHP", "Laravel", "React", "MySQL"],
    power: "88",
  },
  {
    id: "creative",
    avatar: "🥔",
    image: "",
    tone: "shin",
    title: "UI & Creativity",
    character: "Shinchan's Creativity",
    desc: "Menyusun tampilan antarmuka yang unik, mudah dipahami, dan interaktif.",
    tags: ["JavaScript", "Tailwind CSS", "Bootstrap", "Vite"],
    power: "92",
  },
  {
    id: "data",
    avatar: "🧠",
    image: "",
    tone: "bo",
    title: "Data Analysis",
    character: "Bo-chan's Focus",
    desc: "Mengumpulkan, membersihkan, mengolah, dan memvisualisasikan data.",
    tags: ["Python", "R", "Excel", "Data Processing"],
    power: "86",
  },
  {
    id: "support",
    avatar: "🐶",
    image: "",
    tone: "nene",
    title: "Support & QA",
    character: "Nene's Attention",
    desc: "Menganalisis kendala aplikasi, menguji fitur, dan membantu pengguna dengan sabar.",
    tags: ["Helpdesk", "QA Testing", "cPanel", "Git"],
    power: "90",
  },
];

// ======================================================
// BACKGROUND PIYAMA — opacity dibuat lebih lembut
// ======================================================
const PAJAMA_SHAPES = [
  { type: "circle", top: "4%", left: "6%", rot: 12 },
  { type: "triangle", top: "7%", left: "78%", rot: -18 },
  { type: "square", top: "14%", left: "44%", rot: 32 },
  { type: "triangle", top: "22%", left: "3%", rot: 45 },
  { type: "circle", top: "20%", left: "91%", rot: -10 },
  { type: "circle", top: "32%", left: "18%", rot: 8 },
  { type: "square", top: "35%", left: "83%", rot: -25 },
  { type: "triangle", top: "45%", left: "48%", rot: 14 },
  { type: "square", top: "52%", left: "5%", rot: 22 },
  { type: "circle", top: "58%", left: "68%", rot: -15 },
  { type: "triangle", top: "56%", left: "94%", rot: -40 },
  { type: "circle", top: "69%", left: "21%", rot: 20 },
  { type: "square", top: "76%", left: "88%", rot: 38 },
  { type: "triangle", top: "82%", left: "53%", rot: -12 },
  { type: "triangle", top: "89%", left: "4%", rot: 28 },
  { type: "square", top: "95%", left: "26%", rot: -32 },
  { type: "circle", top: "94%", left: "79%", rot: 5 },
];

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

// ======================================================
// MODEL 3D ACTION KAMEN
// ======================================================
function ActionKamenModel({ hovered, onTriggerSound, onLeave }) {
  const { scene } = useGLTF("/shinchan_disfraz_v2_1b.glb");
  const modelRef = useRef();

  useFrame((state, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * (hovered ? 3.5 : 0.8);
      modelRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
    }
  });

  return (
    <group
      ref={modelRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        onTriggerSound();
      }}
      onPointerOut={onLeave}
      onClick={(e) => {
        e.stopPropagation();
        onTriggerSound();
      }}
    >
      <Center>
        <primitive object={scene} scale={hovered ? 0.15 : 0.135} />
      </Center>
    </group>
  );
}

useGLTF.preload("/shinchan_disfraz_v2_1b.glb");

function ActionKamenSide({ onNotify }) {
  const [hovered, setHovered] = useState(false);
  const audioRef = useRef(null);

  const playActionSound = () => {
    setHovered(true);
    try {
      if (!audioRef.current) {
        audioRef.current = new Audio("/action-kamen.mp3");
        audioRef.current.volume = 0.85;
      }
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        onNotify?.(
          "Klik karakter 3D untuk mengaktifkan suara Action Kamen! 🦸‍♂️",
        );
      });
    } catch (e) {
      console.error("Audio error:", e);
    }
  };

  return (
    <div className="hero-3d-slot">
      <div className="hero-3d-shadow" aria-hidden="true" />
      <div className="hero-3d-canvas-bleed">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ alpha: true }}>
          <ambientLight intensity={1.8} />
          <directionalLight position={[5, 8, 5]} intensity={2.5} />
          <Suspense fallback={null}>
            <ActionKamenModel
              hovered={hovered}
              onTriggerSound={playActionSound}
              onLeave={() => setHovered(false)}
            />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </div>
    </div>
  );
}

// ======================================================
// CSS
// ======================================================
const SHINCHAN_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Quicksand:wght@500;600;700&display=swap');

  :root {
    --kamen-blue: #1E22CE;
    --kamen-red: #ED1C24;
    --kamen-green: #22B14C;
    --kamen-yellow: #EAF028;
    --kamen-cream: #F5E8C7;
    --bg-pajama: #FFFEFA;
    --soft-blue: #E6E8FF;
    --soft-red: #FFE6E8;
    --soft-green: #E3FBE8;
    --soft-yellow: #FCFCE1;
    --font-heading: 'Fredoka', cursive;
    --font-body: 'Quicksand', sans-serif;
    --comic-shadow: 6px 6px 0px #000;
    --comic-border: 4px solid #000;
  }

  @media (pointer: fine) {
    body, a, button, input, textarea, label, canvas {
      cursor: url('/shinchan.cur'), auto !important;
    }
  }

  * { box-sizing: border-box; margin: 0; padding: 0; scroll-behavior: smooth; }
  body { background: var(--bg-pajama); font-family: var(--font-body); color: #000; overflow-x: hidden; line-height: 1.6; }
  h1, h2, h3, h4, .font-comic { font-family: var(--font-heading); font-weight: 600; }

  .pajama-bg { position: fixed; inset: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 0; overflow: hidden; }
  .pajama-shape { position: absolute; opacity: 0.18; filter: drop-shadow(1px 1px 0 rgba(0,0,0,.03)); }

  .comic-panel { background: #fff; border: var(--comic-border); border-radius: 20px; box-shadow: var(--comic-shadow); padding: 32px; margin-bottom: 40px; }
  .nav-wrap { position: fixed; top: 20px; left: 0; width: 100%; z-index: 100; display: flex; justify-content: center; padding: 0 20px; }
  .nav { background: #fff; border: var(--comic-border); border-radius: 50px; padding: 10px 26px; display: flex; gap: 22px; align-items: center; box-shadow: 4px 4px 0 #000; }
  .nav a { text-decoration: none; color: #000; font-weight: 700; transition: color .2s; }
  .nav a:hover { color: var(--kamen-red); }
  .container { max-width: 1180px; margin: 0 auto; padding: 120px 20px 60px; position: relative; z-index: 2; }

  .hero-outer-wrapper { display: grid; grid-template-columns: 1fr 310px; gap: 20px; align-items: center; margin-bottom: 40px; position: relative; }
  .hero-grid { display: grid; grid-template-columns: 1fr 270px; gap: 32px; align-items: center; margin-bottom: 0; position: relative; z-index: 2; border-top: 10px solid var(--kamen-blue); }
  .hero-3d-slot { width: 100%; height: 450px; position: relative; display: flex; align-items: center; justify-content: center; z-index: 5; overflow: visible; }
  .hero-3d-canvas-bleed { width: 520px; height: 560px; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: auto; z-index: 2; }
  .hero-3d-shadow { position: absolute; width: 170px; height: 28px; left: 50%; bottom: 24px; transform: translateX(-50%); border-radius: 50%; background: rgba(0,0,0,.48); filter: blur(12px); animation: kamen-shadow 2.5s ease-in-out infinite; z-index: 1; }
  @keyframes kamen-shadow { 0%,100% { transform: translateX(-50%) scale(.82); opacity:.38; } 50% { transform: translateX(-50%) scale(1.08); opacity:.58; } }

  .eyebrow { background: var(--kamen-yellow); color: #000; padding: 5px 14px; border-radius: 20px; border: 2.5px solid #000; box-shadow: 2px 2px 0 #000; font-weight: 700; font-size: 14px; display: inline-block; margin-bottom: 16px; }
  .hero-title { font-size: 3.2rem; line-height: 1.1; margin-bottom: 20px; color: var(--kamen-blue); text-shadow: 2px 2px 0 #fff, 4px 4px 0 #000; }
  .btn { display: inline-block; padding: 12px 22px; border: var(--comic-border); border-radius: 12px; font-family: var(--font-heading); text-decoration: none; color: #000; font-size: 1.05rem; box-shadow: 4px 4px 0 #000; transition: all .2s; background: #fff; cursor: pointer; }
  .btn:active { transform: translate(4px,4px); box-shadow: 0 0 0 #000; }
  .btn-chocobi { background: var(--kamen-red); color: var(--kamen-yellow); }
  .btn-chocobi:hover { background: var(--kamen-yellow); color: var(--kamen-red); }
  .btn-shiro { background: #fff; color: #000; }
  .btn-shiro:hover { background: var(--kamen-green); color: #fff; }
  .actions { display: flex; gap: 14px; margin-top: 26px; flex-wrap: wrap; }

  .portrait-card { border: var(--comic-border); border-radius: 16px; background: var(--kamen-green); color: #fff; padding: 12px; box-shadow: var(--comic-shadow); text-align: center; }
  .portrait-inner { background: #fff; color: #000; border: 3px solid #000; border-radius: 10px; height: 280px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; position: relative; }
  .portrait-inner img { width: 100%; height: 100%; object-fit: cover; animation: photo-in .55s ease; }
  @keyframes photo-in { from { opacity: .25; transform: scale(1.04); } to { opacity: 1; transform: scale(1); } }
  .portrait-controls { display: flex; justify-content: center; align-items: center; margin-top: 12px; font-weight: bold; }
  .round-btn { background: var(--kamen-yellow); color: #000; border: 2.5px solid #000; border-radius: 50%; width: 36px; height: 36px; font-weight: bold; font-size: 1.2rem; display: flex; align-items: center; justify-content: center; box-shadow: 2px 2px 0 #000; }
  .photo-dots { display:flex; justify-content:center; gap:6px; margin-top:10px; }
  .photo-dot { width:7px; height:7px; border-radius:50%; background:rgba(255,255,255,.45); border:1px solid #000; }
  .photo-dot.active { background:var(--kamen-yellow); }

  .section-title { font-size: 2.5rem; margin-bottom: 10px; color: var(--kamen-blue); text-shadow: 2px 2px 0 #fff; }
  .section-subtitle { font-weight: 600; max-width: 760px; }
  .education-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:22px; margin-top:28px; }
  .education-card { background:#fff; border:var(--comic-border); border-radius:16px; box-shadow:4px 4px 0 #000; overflow:hidden; }
  .education-top { padding:22px; background:var(--soft-blue); border-bottom:3px solid #000; }
  .education-card:nth-child(2) .education-top { background:var(--soft-yellow); }
  .education-period { font-size:.82rem; font-weight:700; color:var(--kamen-blue); }
  .education-body { padding:20px; }
  .education-photos { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin-top:18px; }
  .photo-preview { position:relative; display:block; height:138px; border:2px solid #000; border-radius:11px; overflow:hidden; background:#eee; box-shadow:3px 3px 0 #000; transition:transform .22s ease, box-shadow .22s ease; }
  .photo-preview img { width:100%; height:100%; display:block; object-fit:cover; filter:blur(5px) brightness(.82); transform:scale(1.06); transition:filter .25s ease, transform .25s ease; }
  .photo-preview span { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); white-space:nowrap; padding:6px 11px; border:2px solid #000; border-radius:20px; background:var(--kamen-yellow); color:#000; font-size:.75rem; font-weight:800; box-shadow:2px 2px 0 #000; transition:opacity .2s ease; }
  .photo-preview:hover, .photo-preview:focus-visible, .photo-preview:active { z-index:4; transform:translateY(-7px) scale(1.045); box-shadow:6px 8px 0 #000; outline:none; }
  .photo-preview:hover img, .photo-preview:focus-visible img, .photo-preview:active img { filter:blur(0) brightness(1); transform:scale(1); }
  .photo-preview:hover span, .photo-preview:focus-visible span, .photo-preview:active span { opacity:0; }
  .timeline-photos { display:flex; gap:12px; flex-wrap:wrap; margin-top:16px; }
  .timeline-photos .photo-preview { width:132px; height:108px; }

  .timeline { display:flex; flex-direction:column; gap:20px; margin-top:30px; }
  .timeline-item { display:grid; grid-template-columns:54px 1fr; gap:20px; align-items:start; }
  .timeline-icon { width:54px; height:54px; border-radius:50%; border:3px solid #000; background:var(--kamen-yellow); display:flex; align-items:center; justify-content:center; font-size:1.5rem; box-shadow:3px 3px 0 #000; cursor:pointer; }
  .timeline-card { background:#fff; border:var(--comic-border); border-left:10px solid var(--kamen-blue); padding:20px; border-radius:16px; box-shadow:4px 4px 0 #000; }

  /* Flip skill cards */
  .skills-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:22px; margin-top:30px; }
  .skill-card-wrap { height:310px; perspective:1000px; cursor:pointer; }
  .skill-card-inner { position:relative; width:100%; height:100%; transform-style:preserve-3d; transition:transform .7s cubic-bezier(.2,.7,.2,1); }
  .skill-card-wrap.flipped .skill-card-inner { transform:rotateY(180deg); }
  .skill-face { position:absolute; inset:0; backface-visibility:hidden; border:var(--comic-border); border-radius:18px; box-shadow:5px 5px 0 #000; overflow:hidden; padding:20px; display:flex; flex-direction:column; }
  .skill-front { background:#fff; }
  .skill-card-wrap.kazama .skill-front, .skill-card-wrap.kazama .skill-back { background:var(--soft-blue); border-top:9px solid var(--kamen-blue); }
  .skill-card-wrap.shin .skill-front, .skill-card-wrap.shin .skill-back { background:var(--soft-red); border-top:9px solid var(--kamen-red); }
  .skill-card-wrap.bo .skill-front, .skill-card-wrap.bo .skill-back { background:var(--soft-yellow); border-top:9px solid #E4C600; }
  .skill-card-wrap.nene .skill-front, .skill-card-wrap.nene .skill-back { background:var(--soft-green); border-top:9px solid var(--kamen-green); }
  .skill-back { transform:rotateY(180deg); justify-content:center; }
  .skill-art { height:130px; border:2px solid #000; border-radius:12px; background:rgba(255,255,255,.72); display:flex; align-items:center; justify-content:center; font-size:4rem; margin-bottom:14px; position:relative; overflow:hidden; }
  .skill-art img { width:100%; height:100%; object-fit:cover; }
  .skill-type { font-size:.7rem; font-weight:700; letter-spacing:1px; text-transform:uppercase; }
  .skill-name { font-size:1.25rem; margin:4px 0; }
  .skill-hint { margin-top:auto; font-size:.75rem; font-weight:700; opacity:.7; }
  .skill-power { display:flex; justify-content:space-between; align-items:center; border-bottom:2px dashed rgba(0,0,0,.35); padding-bottom:10px; margin-bottom:12px; }
  .skill-tags { display:flex; flex-wrap:wrap; gap:6px; }
  .skill-tag { background:#fff; border:1.5px solid #000; border-radius:7px; padding:4px 7px; font-size:.72rem; font-weight:700; }
  .skill-card-wrap:hover { transform:translateY(-3px); }
  .skill-card-wrap { transition:transform .2s; }

  .projects-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:24px; }
  .filter-row { display:flex; gap:12px; margin:30px 0; flex-wrap:wrap; }
  .filter-btn { padding:8px 18px; border:2.5px solid #000; border-radius:20px; background:#fff; font-family:var(--font-heading); box-shadow:3px 3px 0 #000; cursor:pointer; }
  .filter-btn.active { background:var(--kamen-blue); color:var(--kamen-yellow); }
  .project-flip { height:360px; perspective:1100px; cursor:pointer; outline:none; }
  .project-flip-inner { position:relative; width:100%; height:100%; transform-style:preserve-3d; transition:transform .7s cubic-bezier(.2,.7,.2,1); }
  .project-flip.flipped .project-flip-inner { transform:rotateY(180deg); }
  .project-face { position:absolute; inset:0; display:flex; flex-direction:column; background:#fff; border:var(--comic-border); border-radius:16px; overflow:hidden; box-shadow:4px 4px 0 #000; backface-visibility:hidden; }
  .project-face-back { transform:rotateY(180deg); padding:22px; background:var(--soft-blue); border-top:9px solid var(--kamen-blue); }
  .project-face-front .project-cover { height:125px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:3rem; border-bottom:4px solid #000; }
  .project-cover.blue { background:var(--kamen-blue); color:#fff; }
  .project-cover.red { background:var(--kamen-red); color:#fff; }
  .project-cover.green { background:var(--kamen-green); color:#fff; }
  .project-cover.yellow { background:var(--kamen-yellow); color:#000; }
  .project-content { padding:18px; flex:1; display:flex; flex-direction:column; }
  .project-flip:hover { transform:translateY(-4px); }
  .project-flip:focus-visible { outline:3px dashed var(--kamen-red); outline-offset:6px; border-radius:16px; }
  .project-flip-hint { margin-top:auto; padding-top:12px; font-size:.76rem; font-weight:800; opacity:.7; }
  .chips { display:flex; gap:8px; flex-wrap:wrap; margin-top:auto; padding-top:16px; }
  .chip { background:var(--kamen-cream); border:1.5px solid #000; padding:4px 10px; border-radius:8px; font-size:.8rem; font-weight:bold; }

  .modal-backdrop { position:fixed; inset:0; background:rgba(0,0,0,.6); z-index:10000; display:flex; align-items:center; justify-content:center; padding:20px; }
  .modal { background:#fff; border:var(--comic-border); border-radius:16px; box-shadow:10px 10px 0 #000; width:100%; max-width:600px; max-height:90vh; overflow-y:auto; padding:30px; position:relative; }
  .close-btn { position:absolute; top:20px; right:20px; background:var(--kamen-red); color:#fff; border:2px solid #000; border-radius:50%; width:40px; height:40px; font-family:var(--font-heading); box-shadow:2px 2px 0 #000; cursor:pointer; }
  .toast { position:fixed; bottom:-100px; left:50%; transform:translateX(-50%); background:#000; color:#fff; padding:12px 24px; border-radius:30px; font-weight:bold; transition:bottom .3s; z-index:10001; }
  .toast.show { bottom:30px; }

  @media (max-width:1024px) {
    .hero-outer-wrapper { grid-template-columns:1fr; }
    .hero-3d-slot { height:380px; }
    .hero-3d-canvas-bleed { width:100%; height:420px; }
    .hero-3d-shadow { bottom:12px; }
  }
  @media (max-width:768px) {
    .hero-grid { grid-template-columns:1fr; }
    .nav { font-size:.82rem; padding:8px 13px; gap:10px; flex-wrap:wrap; justify-content:center; }
    .hero-title { font-size:2.5rem; }
    .comic-panel { padding:22px; }
    .section-title { font-size:2rem; }
    .timeline-item { grid-template-columns:42px 1fr; gap:12px; }
    .timeline-icon { width:42px; height:42px; font-size:1.2rem; }
    .skill-card-wrap { height:300px; }
    .project-flip { height:380px; }
  }
  @media (prefers-reduced-motion:reduce) {
    *, *::before, *::after { scroll-behavior:auto !important; animation-duration:.01ms !important; transition-duration:.01ms !important; }
  }
`;

// ======================================================
// APP
// ======================================================
export default function App() {
  const [profileIndex, setProfileIndex] = useState(0);
  const [selectedEducation, setSelectedEducation] = useState(null);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");
  const [flippedSkills, setFlippedSkills] = useState({});
  const [flippedProjects, setFlippedProjects] = useState({});

  const toastTimer = useRef(null);
  const visibleProjects = useMemo(
    () => projects.filter((p) => filter === "all" || p.group === filter),
    [filter],
  );

  // Foto otomatis berganti tiap 3 detik dan mengulang dari awal.
  useEffect(() => {
    if (myProfilePhotos.length <= 1) return;
    const photoTimer = window.setInterval(() => {
      setProfileIndex((i) => (i + 1) % myProfilePhotos.length);
    }, 3000);
    return () => window.clearInterval(photoTimer);
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2800);
  };

  useEffect(() => {
    const closeOnEscape = (e) => {
      if (e.key === "Escape") {
        setSelectedExperience(null);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const handleContact = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `Halo, saya ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:allisafdy16@gmail.com?subject=${subject}&body=${body}`;
    showToast("Membuka aplikasi email... ✉️");
  };

  const currentPhoto = myProfilePhotos[profileIndex] || null;

  return (
    <>
      <style>{SHINCHAN_STYLES}</style>
      <PajamaBackground />

      <div className="nav-wrap">
        <nav className="nav">
          <a href="#home">⭐ Allisa's Portfolio</a>
          <a href="#education">Education</a>
          <a href="#experience">Journey</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>

      <div className="container">
        {/* HERO */}
        <div className="hero-outer-wrapper" id="home">
          <section className="comic-panel hero-grid">
            <div>
              <span className="eyebrow">Allisa's Little Universe</span>
              <h1 className="hero-title">
                Halo Semuanya!
                <br />
                Saya Allisa.
              </h1>
              <p
                style={{
                  fontSize: "1.08rem",
                  fontWeight: 600,
                  marginBottom: 20,
                  lineHeight: 1.75,
                }}
              >
                Web developer dan data analyst yang suka bikin aplikasi,
                mengolah data, dan beresin error. Siap menjalankan misi
                baru—Action Kamen style! ✨
              </p>
              <div className="actions">
                <a className="btn btn-chocobi" href="#projects">
                  Lihat Kotak Proyekku 🧸
                </a>
                <a className="btn btn-shiro" href="#about">
                  Kenalan Yuk! 🐶
                </a>
              </div>
            </div>

            <div className="portrait-card">
              <div className="portrait-inner">
                {currentPhoto ? (
                  <img
                    key={currentPhoto.src}
                    src={currentPhoto.src}
                    alt={currentPhoto.caption}
                  />
                ) : (
                  <div style={{ padding: 20, textAlign: "center" }}>
                    <h3 className="font-comic">AF</h3>
                    <p style={{ fontSize: ".8rem", margin: "10px 0" }}>
                      Belum ada foto yang dimasukkan.
                    </p>
                  </div>
                )}
              </div>
              {currentPhoto && (
                <p
                  style={{
                    fontSize: ".82rem",
                    marginTop: 10,
                    fontWeight: "bold",
                  }}
                >
                  {currentPhoto.caption}
                </p>
              )}
            </div>
          </section>
          <ActionKamenSide onNotify={showToast} />
        </div>

        {/* EDUCATION */}
        <section id="education" style={{ marginTop: 80 }}>
          <h2 className="section-title">School & Study Adventure 🎓</h2>
          <p className="section-subtitle">
            Perjalanan belajar yang jadi bekal untuk petualangan berikutnya.
          </p>
          <div className="education-grid">
            {education.map((edu) => (
              <article className="education-card" key={edu.id}>
                <div className="education-top">
                  <span className="education-period">{edu.period}</span>
                  <h3 style={{ fontSize: "1.35rem", marginTop: 5 }}>
                    {edu.degree}
                  </h3>
                  <strong>{edu.place}</strong>
                </div>
                <div className="education-body">
                  <p>{edu.description}</p>
                  <div className="chips" style={{ marginTop: 12 }}>
                    {edu.highlights.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  {edu.photos.length > 0 && (
                    <button
                      className="btn btn-chocobi"
                      style={{
                        padding: "7px 13px",
                        fontSize: ".85rem",
                        marginTop: 16,
                      }}
                      onClick={() => setSelectedEducation(edu)}
                    >
                      Lihat Dokumentasi 📸
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" style={{ marginTop: 80 }}>
          <h2 className="section-title">Perjalanan Allisa 🚴‍♀️</h2>
          <p className="section-subtitle">
            Buku harian pengalaman kerja dan berbagai misi yang pernah dijalani.
          </p>
          <div className="timeline">
            {experiences.map((exp) => (
              <article className="timeline-item" key={exp.id}>
                <button
                  className="timeline-icon"
                  onClick={() => setSelectedExperience(exp)}
                  title="Buka Kenangan"
                >
                  {exp.emoji}
                </button>
                <div className="timeline-card">
                  <span
                    style={{
                      fontSize: ".8rem",
                      fontWeight: "bold",
                      color: "var(--kamen-blue)",
                    }}
                  >
                    {exp.period}
                  </span>
                  <h3 className="font-comic">{exp.role}</h3>
                  <strong style={{ fontSize: ".9rem" }}>{exp.place}</strong>
                  <p style={{ margin: "10px 0", fontSize: ".95rem" }}>
                    {exp.description}
                  </p>
                  {exp.photos.length > 0 && (
                    <button
                      className="btn btn-chocobi"
                      style={{ padding: "6px 12px", fontSize: ".85rem" }}
                      onClick={() => setSelectedExperience(exp)}
                    >
                      Lihat Dokumentasi 📸
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ marginTop: 80 }}>
          <h2 className="section-title">Kotak Proyekku 🧸</h2>
          <p className="section-subtitle">
            Kumpulan karya web, analisis data, dan riset yang pernah aku
            kerjakan.
          </p>
          <div className="filter-row">
            {[
              { id: "all", label: "Semua Proyek" },
              { id: "web", label: "Web Dev" },
              { id: "data", label: "Data" },
              { id: "research", label: "Riset" },
              { id: "support", label: "Support" },
            ].map((f) => (
              <button
                key={f.id}
                className={`filter-btn ${filter === f.id ? "active" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project) => {
              const isFlipped = !!flippedProjects[project.id];
              const flipCard = () =>
                setFlippedProjects((prev) => ({
                  ...prev,
                  [project.id]: !prev[project.id],
                }));
              return (
                <div
                  className={`project-flip ${isFlipped ? "flipped" : ""}`}
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${project.title}, klik untuk membalik kartu`}
                  aria-pressed={isFlipped}
                  onClick={flipCard}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      flipCard();
                    }
                  }}
                >
                  <div className="project-flip-inner">
                    <article className="project-face project-face-front">
                      <div className={`project-cover ${project.tone}`}>
                        {project.icon}
                      </div>
                      <div className="project-content">
                        <span
                          style={{
                            fontSize: ".78rem",
                            fontWeight: "bold",
                            color: "var(--kamen-red)",
                          }}
                        >
                          PROJECT {project.no} · {project.category}
                        </span>
                        <h3
                          className="font-comic"
                          style={{ margin: "5px 0 8px" }}
                        >
                          {project.title}
                        </h3>
                        <p style={{ fontSize: ".88rem", flex: 1 }}>
                          {project.desc}
                        </p>
                        <div className="chips">
                          {project.tags.slice(0, 2).map((tag) => (
                            <span className="chip" key={tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="project-flip-hint">
                          Klik kartu untuk lihat detail ↻
                        </span>
                      </div>
                    </article>
                    <article className="project-face project-face-back">
                      <span
                        style={{
                          fontSize: ".76rem",
                          fontWeight: 800,
                          letterSpacing: 1,
                        }}
                      >
                        PROJECT DETAILS · {project.no}
                      </span>
                      <h3
                        className="font-comic"
                        style={{ fontSize: "1.35rem", margin: "10px 0" }}
                      >
                        {project.title}
                      </h3>
                      <p style={{ fontSize: ".88rem", lineHeight: 1.6 }}>
                        {project.details}
                      </p>
                      {project.highlights?.length > 0 && (
                        <ul
                          style={{
                            paddingLeft: 20,
                            marginTop: 10,
                            fontSize: ".78rem",
                            lineHeight: 1.5,
                          }}
                        >
                          {project.highlights.slice(0, 3).map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {project.photos?.length > 0 ? (
                        <div
                          style={{
                            display: "flex",
                            gap: 7,
                            overflowX: "auto",
                            marginTop: 8,
                          }}
                        >
                          {project.photos.slice(0, 3).map((photo) => (
                            <img
                              key={photo.src}
                              src={photo.src}
                              alt={
                                photo.caption || `Screenshot ${project.title}`
                              }
                              draggable={false}
                              onContextMenu={(e) => e.preventDefault()}
                              style={{
                                width: 82,
                                height: 58,
                                flexShrink: 0,
                                objectFit: "cover",
                                border: "2px solid #000",
                                borderRadius: 7,
                                userSelect: "none",
                              }}
                            />
                          ))}
                        </div>
                      ) : (
                        <p
                          style={{
                            fontSize: ".72rem",
                            marginTop: 8,
                            opacity: 0.7,
                          }}
                        >
                          🖼️ Screenshot proyek bisa ditambahkan nanti.
                        </p>
                      )}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8,
                          marginTop: "auto",
                        }}
                      >
                        <div
                          className="chips"
                          style={{ marginTop: 0, paddingTop: 8 }}
                        >
                          {project.tags.slice(0, 3).map((tag) => (
                            <span className="chip" key={tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`GitHub ${project.title}`}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              color: "#111",
                              fontSize: "1.35rem",
                              textDecoration: "none",
                            }}
                          >
                            ⌘
                          </a>
                        ) : (
                          <span
                            title="Link GitHub bisa ditambahkan nanti"
                            style={{ fontSize: "1.2rem", opacity: 0.35 }}
                          >
                            ⌘
                          </span>
                        )}
                      </div>
                      <span className="project-flip-hint">
                        Klik untuk kembali ↻
                      </span>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SKILLS — sebelum surat kontak */}
        <section id="skills" style={{ marginTop: 80 }}>
          <h2 className="section-title">My Skill Cards! ✨</h2>
          <p className="section-subtitle">
            Klik kartu untuk membaliknya dan melihat skill di balik setiap
            karakter.
          </p>
          <div className="skills-grid">
            {skillSets.map((skill) => {
              const isFlipped = !!flippedSkills[skill.id];
              return (
                <div
                  key={skill.id}
                  className={`skill-card-wrap ${skill.tone} ${isFlipped ? "flipped" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${skill.title}, klik untuk membalik kartu`}
                  aria-pressed={isFlipped}
                  onClick={() =>
                    setFlippedSkills((prev) => ({
                      ...prev,
                      [skill.id]: !prev[skill.id],
                    }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setFlippedSkills((prev) => ({
                        ...prev,
                        [skill.id]: !prev[skill.id],
                      }));
                    }
                  }}
                >
                  <div className="skill-card-inner">
                    <div className="skill-face skill-front">
                      <div className="skill-art">
                        {skill.image ? (
                          <img src={skill.image} alt={skill.character} />
                        ) : (
                          skill.avatar
                        )}
                      </div>
                      <span className="skill-type">ALLISA'S SKILL CARD</span>
                      <h3 className="skill-name">{skill.title}</h3>
                      <p style={{ fontSize: ".82rem", fontWeight: 600 }}>
                        {skill.character}
                      </p>
                      <span className="skill-hint">Tap to flip ↻</span>
                    </div>
                    <div className="skill-face skill-back">
                      <div className="skill-power">
                        <strong>{skill.title}</strong>
                        <span>POWER {skill.power}</span>
                      </div>
                      <p
                        style={{
                          fontSize: ".86rem",
                          fontWeight: 600,
                          marginBottom: 14,
                        }}
                      >
                        {skill.desc}
                      </p>
                      <div className="skill-tags">
                        {skill.tags.map((tag) => (
                          <span className="skill-tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="skill-hint">Tap to return ↻</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ marginTop: 80 }}>
          <div
            className="comic-panel"
            style={{
              backgroundImage:
                "linear-gradient(transparent 90%, var(--soft-blue) 10%)",
              backgroundSize: "100% 30px",
              borderTop: "10px solid var(--kamen-green)",
            }}
          >
            <h2 className="section-title">Surat untuk Misae & Hiroshi ✉️</h2>
            <p style={{ marginBottom: 20, fontWeight: 600 }}>
              Punya tawaran project atau mau ngobrol? Titip surat lewat Shiro
              ya!
            </p>
            <form
              onSubmit={handleContact}
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              <input
                type="text"
                name="name"
                placeholder="Nama Pengirim..."
                required
                style={inputStyle}
              />
              <input
                type="email"
                name="email"
                placeholder="Email kamu..."
                required
                style={inputStyle}
              />
              <input
                type="text"
                name="subject"
                placeholder="Judul pesan..."
                required
                style={inputStyle}
              />
              <textarea
                name="message"
                placeholder="Tulis pesanmu pakai krayon merah di sini..."
                required
                rows="4"
                style={inputStyle}
              />
              <button
                type="submit"
                className="btn btn-chocobi"
                style={{ alignSelf: "flex-start" }}
              >
                Shiro, Kirim! 🐕💨
              </button>
            </form>
          </div>
        </section>

        <footer
          style={{
            textAlign: "center",
            marginTop: 40,
            paddingBottom: 20,
            fontWeight: "bold",
          }}
        >
          Designed with ♡ and a little Chocobi energy. ©{" "}
          {new Date().getFullYear()} Allisa.
        </footer>
      </div>

      {/* MODAL */}
      {(selectedEducation || selectedExperience || selectedProject) && (
        <div
          className="modal-backdrop"
          onClick={() => {
            setSelectedEducation(null);
            setSelectedExperience(null);
            setSelectedProject(null);
          }}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => {
                setSelectedEducation(null);
                setSelectedExperience(null);
                setSelectedProject(null);
              }}
            >
              ✕
            </button>
            {selectedEducation ? (
              <>
                <span className="eyebrow">
                  Dokumentasi Pendidikan · {selectedEducation.emoji}
                </span>
                <h2 className="font-comic" style={{ marginTop: 10 }}>
                  {selectedEducation.place}
                </h2>
                <p>
                  <strong>{selectedEducation.degree}</strong> (
                  {selectedEducation.period})
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                    gap: 12,
                    marginTop: 20,
                  }}
                >
                  {selectedEducation.photos.map((photo, i) => (
                    <div
                      key={i}
                      style={{
                        border: "2px solid #000",
                        borderRadius: 9,
                        overflow: "hidden",
                        background: "#fff",
                      }}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        title={photo.caption}
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                        style={{
                          width: "100%",
                          height: 190,
                          objectFit: "cover",
                          display: "block",
                          userSelect: "none",
                        }}
                      />
                      <p
                        style={{
                          padding: 8,
                          fontSize: ".8rem",
                          fontWeight: 700,
                        }}
                      >
                        {photo.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : selectedExperience ? (
              <>
                <span className="eyebrow">
                  Album Kenangan · {selectedExperience.emoji}
                </span>
                <h2 className="font-comic" style={{ marginTop: 10 }}>
                  {selectedExperience.place}
                </h2>
                <p>
                  <strong>{selectedExperience.role}</strong> (
                  {selectedExperience.period})
                </p>
                <p style={{ margin: "20px 0" }}>
                  {selectedExperience.description}
                </p>
                <h4 className="font-comic" style={{ marginBottom: 10 }}>
                  Foto Dokumentasi
                </h4>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
                    gap: 10,
                  }}
                >
                  {selectedExperience.photos?.length > 0 ? (
                    selectedExperience.photos.map((photo, i) => (
                      <div
                        key={i}
                        style={{
                          border: "2px solid #000",
                          borderRadius: 8,
                          overflow: "hidden",
                        }}
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption || "Dokumentasi"}
                          title={photo.caption}
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          style={{
                            width: "100%",
                            height: 150,
                            objectFit: "cover",
                            display: "block",
                            userSelect: "none",
                          }}
                        />
                        <p
                          style={{
                            padding: 6,
                            fontSize: ".78rem",
                            fontWeight: 700,
                          }}
                        >
                          {photo.caption}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div
                      style={{
                        gridColumn: "1 / -1",
                        padding: 20,
                        textAlign: "center",
                        border: "2px dashed #000",
                        borderRadius: 8,
                      }}
                    >
                      Belum ada foto untuk bagian ini.
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <span className="eyebrow">Project {selectedProject.no}</span>
                <h2 className="font-comic" style={{ margin: "10px 0" }}>
                  {selectedProject.title}
                </h2>
                <div className="chips" style={{ marginBottom: 20 }}>
                  {selectedProject.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <p>{selectedProject.details}</p>
              </>
            )}
          </div>
        </div>
      )}

      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "2px dashed #000",
  fontFamily: "inherit",
  fontSize: "1rem",
  background: "#fff",
};
