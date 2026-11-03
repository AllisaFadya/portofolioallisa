import React, { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";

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
    note: "Tambahkan foto suasana kerja, dokumentasi tutorial, atau kegiatan koordinasi tim.",
  },
  {
    id: "shopee",
    period: "Sebelum PT Indo Techno Medic",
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
    note: "Kamu bisa menambahkan dokumentasi atau ilustrasi yang relevan dengan pengalaman customer service.",
  },
  {
    id: "freelance",
    period: "Des 2024 — 2025",
    role: "Freelance Research Assistant / Data Analyst",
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
    note: "Tambahkan screenshot notebook, grafik, atau ringkasan hasil analisis.",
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
    note: "Tambahkan foto kegiatan pelayanan, acara kampus, atau dokumentasi tracer study.",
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
    note: "Tambahkan screenshot aplikasi, desain antarmuka, atau dokumentasi kegiatan magang.",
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
    desc: "Aplikasi manajemen rental kamera berbasis web untuk membantu staf mengelola operasional rental, data pelanggan, inventaris, dan transaksi.",
    tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
    details:
      "Web-based rental management system yang dirancang untuk mendukung proses operasional rental kamera. Sistem mencakup pengelolaan pelanggan, inventaris, pemesanan, penyewaan, dan transaksi.",
    highlights: [
      "Rental operations",
      "Customer management",
      "Inventory & transactions",
    ],
  },
  {
    id: "bpjs",
    no: "02",
    title: "BPJS Ketenagakerjaan Tolitoli",
    category: "Company Landing Page",
    group: "web",
    icon: "🌐",
    tone: "pink",
    desc: "Landing page responsif untuk menyampaikan informasi layanan BPJS Ketenagakerjaan dan memudahkan akses informasi bagi masyarakat.",
    tags: ["Native PHP", "HTML", "CSS", "JavaScript"],
    details:
      "A responsive company landing page developed to provide information about BPJS Ketenagakerjaan services and facilitate public access to relevant information.",
    highlights: ["Responsive layout", "Public information", "Service overview"],
  },
  {
    id: "magang",
    no: "03",
    title: "Sistem Informasi Pengelolaan Peserta Magang",
    category: "Information System",
    group: "web",
    icon: "🗂️",
    tone: "lilac",
    desc: "Sistem informasi berbasis web untuk mengelola peserta magang, data administrasi, dan informasi terkait kegiatan magang secara terpusat.",
    tags: ["CodeIgniter 3", "PHP", "MySQL"],
    details:
      "A web-based information system designed to manage internship participants, administrative data, and internship-related information in a centralized system.",
    highlights: [
      "Internship participant data",
      "Administrative records",
      "Centralized information",
    ],
  },
  {
    id: "spk",
    no: "04",
    title: "Sistem Informasi Prioritas Pembangunan Infrastruktur",
    category: "Decision Support System",
    group: "research",
    icon: "🏗️",
    tone: "yellow",
    desc: "Sistem pendukung keputusan untuk menentukan prioritas pembangunan infrastruktur desa menggunakan metode AHP dan Weighted Product.",
    tags: ["CodeIgniter 3", "PHP", "MySQL", "AHP", "Weighted Product"],
    details:
      "Project tugas akhir berupa Sistem Pendukung Keputusan Prioritas Pembangunan Infrastruktur Desa dengan kombinasi metode Analytical Hierarchy Process (AHP) dan Weighted Product (WP).",
    highlights: [
      "Decision support system",
      "AHP weighting",
      "Weighted Product ranking",
    ],
  },
  {
    id: "finance",
    no: "05",
    title: "Personal Finance Management Web",
    category: "Web Application",
    group: "web",
    icon: "💳",
    tone: "mint",
    desc: "Aplikasi web pencatatan keuangan pribadi untuk membantu pengguna mengelola catatan pemasukan dan pengeluaran.",
    tags: ["Laravel", "PHP", "MySQL"],
    details:
      "A web-based personal finance record system designed to help users keep track of their financial records.",
    highlights: [
      "Income records",
      "Expense records",
      "Personal finance tracking",
    ],
  },
  {
    id: "analysis",
    no: "06",
    title: "Data Analysis Collection",
    category: "Data Analysis",
    group: "data",
    icon: "📈",
    tone: "blue",
    desc: "Eksplorasi data dengan beberapa pendekatan, termasuk smoothing, prevalensi stunting, clustering, Decision Tree, Apriori, dan forecasting.",
    tags: ["Python", "R", "Statistics", "Data Visualization"],
    details:
      "Kumpulan latihan dan project analisis data yang mencakup smoothing, analisis prevalensi stunting, clustering, Decision Tree, algoritma asosiasi Apriori, dan forecasting.",
    highlights: [
      "Smoothing",
      "Clustering",
      "Decision Tree & Apriori",
      "Forecasting",
    ],
  },
  {
    id: "scraping",
    no: "07",
    title: "Data Analysis & Web Scraping",
    category: "Data Collection",
    group: "data",
    icon: "🔎",
    tone: "pink",
    desc: "Pengumpulan data menggunakan Python dari situs gratis: scraping Twitter 4.000+ tweet, 300+ tweet, dan 9.000+ data berita.",
    tags: ["Python", "Web Scraping", "Data Cleaning"],
    details:
      "Beberapa project analisis data melibatkan proses web scraping menggunakan Python dari sumber gratis. Portofolio mencatat scraping Twitter dengan dataset 4.000+ tweet dan 300+ tweet, serta news web scraping sebanyak 9.000+ data.",
    highlights: [
      "Twitter scraping · 4,000+ tweets",
      "Twitter scraping · 300+ tweets",
      "News scraping · 9,000+ records",
    ],
  },
  {
    id: "ocr",
    no: "08",
    title: "Aksara Bali OCR",
    category: "Research & Data",
    group: "research",
    icon: "🔠",
    tone: "lilac",
    desc: "Riset untuk mendeteksi dan mengonversi Aksara Bali menggunakan Optical Character Recognition (OCR), VGG16, dan dataset open-source.",
    tags: ["Python", "OCR", "VGG16", "Data Analysis"],
    details:
      "Riset akademik untuk mendeteksi dan mengonversi Aksara Bali menggunakan Optical Character Recognition (OCR), arsitektur VGG16, dan dataset open-source.",
    highlights: [
      "Optical Character Recognition",
      "VGG16 architecture",
      "Open-source dataset",
    ],
  },
  {
    id: "psych",
    no: "09",
    title: "Eksperimen Psikologi Web",
    category: "Web Experiment",
    group: "web",
    icon: "🧠",
    tone: "yellow",
    desc: "Aplikasi web untuk mengukur akurasi deteksi typo dan waktu respons pada eksperimen proofreading, dengan output log untuk analisis.",
    tags: ["JavaScript", "jsPsych", "CSV"],
    details:
      "Aplikasi web eksperimen proofreading untuk mengukur akurasi deteksi typo dan waktu respons, serta menghasilkan log yang dapat digunakan untuk analisis.",
    highlights: [
      "Proofreading experiment",
      "Response-time measurement",
      "CSV output",
    ],
  },
  {
    id: "simrs",
    no: "10",
    title: "SIMRS Support & QA",
    category: "IT Application Support",
    group: "support",
    icon: "🩺",
    tone: "mint",
    desc: "Pengalaman mendukung penggunaan SIMRS melalui penanganan kendala, koordinasi teknis, dokumentasi, dan pengujian.",
    tags: ["Helpdesk", "QA", "SIMRS", "Documentation"],
    details:
      "Pengalaman mendukung penggunaan Sistem Informasi Manajemen Rumah Sakit melalui penanganan kendala, koordinasi dengan tim teknis, dokumentasi tindak lanjut, dan pengujian.",
    highlights: [
      "Issue triage & follow-up",
      "Coordination with technical team",
      "Documentation & testing",
    ],
  },
];

const skillSets = [
  {
    icon: "⌘",
    tone: "blue",
    title: "Web Development",
    desc: "Membangun aplikasi web dan mengembangkan fitur sesuai kebutuhan pengguna.",
    tags: ["PHP", "Laravel", "CodeIgniter 3", "JavaScript", "HTML", "CSS"],
  },
  {
    icon: "▤",
    tone: "pink",
    title: "Database",
    desc: "Mengelola struktur data dan melakukan pengecekan data untuk kebutuhan aplikasi.",
    tags: ["MySQL", "Database Analysis", "CRUD"],
  },
  {
    icon: "◫",
    tone: "yellow",
    title: "Data Analysis",
    desc: "Mengumpulkan, membersihkan, mengolah, dan memvisualisasikan data.",
    tags: ["Python", "R", "Excel", "Scraping"],
  },
  {
    icon: "✳",
    tone: "lilac",
    title: "IT Application Support",
    desc: "Menganalisis kendala aplikasi, membantu pengguna, dan berkoordinasi dengan tim teknis.",
    tags: ["Helpdesk", "Troubleshooting", "SIMRS"],
  },
  {
    icon: "◇",
    tone: "mint",
    title: "QA & Documentation",
    desc: "Mendukung pengujian fitur, pencatatan temuan, dan dokumentasi tindak lanjut.",
    tags: ["QA Testing", "Git", "Reporting"],
  },
  {
    icon: "✎",
    tone: "blue",
    title: "UI & Collaboration",
    desc: "Menyusun tampilan yang mudah dipahami serta berkomunikasi dengan pengguna dan tim.",
    tags: ["UI Design", "Figma", "Teamwork"],
  },
];

const PROFILE_KEY = "allisa-portfolio-profile-v1";
const careerKey = (id) => `allisa-portfolio-career-${id}-v1`;
const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};
const writeStore = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const max = 1000;
        const ratio = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({
          src: canvas.toDataURL("image/jpeg", 0.78),
          caption: file.name.replace(/\.[^.]+$/, ""),
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="section-heading reveal">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function FlowerCursor() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.matchMedia("(pointer:fine)").matches) return;
    const move = (event) => {
      node.style.left = `${event.clientX}px`;
      node.style.top = `${event.clientY}px`;
      node.style.opacity = "1";
    };
    const over = (event) => {
      if (event.target.closest("a, button, label, input, textarea"))
        node.classList.add("is-hover");
    };
    const out = (event) => {
      if (event.target.closest("a, button, label, input, textarea"))
        node.classList.remove("is-hover");
    };
    const leave = () => {
      node.style.opacity = "0";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);
  return (
    <div className="cursor-flower" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g fill="#F3ABC6" stroke="#D9789F" strokeWidth="1.2">
          <ellipse cx="20" cy="9" rx="5.8" ry="8" />
          <ellipse
            cx="20"
            cy="9"
            rx="5.8"
            ry="8"
            transform="rotate(72 20 20)"
          />
          <ellipse
            cx="20"
            cy="9"
            rx="5.8"
            ry="8"
            transform="rotate(144 20 20)"
          />
          <ellipse
            cx="20"
            cy="9"
            rx="5.8"
            ry="8"
            transform="rotate(216 20 20)"
          />
          <ellipse
            cx="20"
            cy="9"
            rx="5.8"
            ry="8"
            transform="rotate(288 20 20)"
          />
        </g>
        <circle
          cx="20"
          cy="20"
          r="5"
          fill="#F4DFA0"
          stroke="#D9789F"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profilePhotos, setProfilePhotos] = useState(() =>
    readStore(PROFILE_KEY, []),
  );
  const [profileIndex, setProfileIndex] = useState(0);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [careerPhotos, setCareerPhotos] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");
  const profileInput = useRef(null);
  const progressRef = useRef(null);
  const toastTimer = useRef(null);

  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (project) => filter === "all" || project.group === filter,
      ),
    [filter],
  );
  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2800);
  };

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current)
        progressRef.current.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    const observe = () => {
      const items = document.querySelectorAll(".reveal:not(.visible)");
      if (!("IntersectionObserver" in window)) {
        items.forEach((item) => item.classList.add("visible"));
        return;
      }
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          }),
        { threshold: 0.12 },
      );
      items.forEach((item) => observer.observe(item));
      return observer;
    };
    const observer = observe();
    return () => observer?.disconnect();
  }, [filter, selectedExperience, selectedProject]);

  useEffect(() => {
    if (selectedExperience)
      setCareerPhotos(readStore(careerKey(selectedExperience.id), []));
    else setCareerPhotos([]);
  }, [selectedExperience]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedExperience(null);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const addProfilePhotos = async (event) => {
    const files = [...event.target.files]
      .filter((file) => file.type.startsWith("image/"))
      .slice(0, 5 - profilePhotos.length);
    if (!files.length) {
      showToast("Maksimal 5 foto profil.");
      return;
    }
    try {
      const added = await Promise.all(files.map(compressImage));
      const updated = [...profilePhotos, ...added].slice(0, 5);
      setProfilePhotos(updated);
      setProfileIndex(Math.max(0, updated.length - added.length));
      if (!writeStore(PROFILE_KEY, updated))
        showToast("Penyimpanan browser penuh. Coba foto yang lebih kecil.");
      else showToast("Foto profil berhasil ditambahkan ✿");
    } catch {
      showToast("Foto tidak bisa dibaca. Coba file gambar lain.");
    }
    event.target.value = "";
  };

  const addCareerPhotos = async (event) => {
    if (!selectedExperience) return;
    const files = [...event.target.files]
      .filter((file) => file.type.startsWith("image/"))
      .slice(0, 8 - careerPhotos.length);
    if (!files.length) {
      showToast("Maksimal 8 foto untuk tiap pengalaman.");
      return;
    }
    try {
      const added = await Promise.all(files.map(compressImage));
      const updated = [...careerPhotos, ...added].slice(0, 8);
      setCareerPhotos(updated);
      if (!writeStore(careerKey(selectedExperience.id), updated))
        showToast("Penyimpanan browser penuh. Coba foto yang lebih kecil.");
      else showToast("Dokumentasi berhasil ditambahkan ✿");
    } catch {
      showToast("Foto tidak bisa dibaca. Coba file lain.");
    }
    event.target.value = "";
  };

  const handleContact = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `Nama: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:allisafdy16@gmail.com?subject=${subject}&body=${body}`;
    showToast("Aplikasi email sedang dibuka.");
  };

  const currentPhoto = profilePhotos[profileIndex];
  const navClose = () => setMenuOpen(false);

  return (
    <>
      <div className="progress" ref={progressRef}></div>
      <FlowerCursor />
      <div className="nav-wrap">
        <nav className="nav" aria-label="Navigasi utama">
          <a className="brand" href="#home" onClick={navClose}>
            <span className="brand-mark">✿</span> allisa's portfolio
          </a>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Tutup ✕" : "Menu ☰"}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={navClose}>
              About
            </a>
            <a href="#skills" onClick={navClose}>
              Skills
            </a>
            <a href="#experience" onClick={navClose}>
              Experience
            </a>
            <a href="#projects" onClick={navClose}>
              Projects
            </a>
            <a href="#education" onClick={navClose}>
              Education
            </a>
            <a className="nav-hello" href="#contact" onClick={navClose}>
              Say hello ↗
            </a>
          </div>
        </nav>
      </div>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow">
              <i className="eyebrow-dot"></i> Portfolio · 2026
            </span>
            <h1>
              <span className="hello">Hi, I'm</span>
              <span className="name">Allisa.</span>
            </h1>
            <p className="hero-desc">
              Informatics graduate who enjoys building web applications,
              exploring data, and solving day-to-day technical problems. I love
              turning ideas into useful, thoughtful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                Explore my work <span>↗</span>
              </a>
              <a className="btn btn-soft" href="#about">
                Get to know me <span>☺</span>
              </a>
              <a
                className="btn btn-soft"
                href="/assets/Portofolio-Allisa-2026.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Portfolio PDF ↗
              </a>
            </div>
            <div className="hero-meta">
              <span>
                🎓 <b>Informatics Graduate</b>
              </span>
              <span>⌘ Web · Data · IT Support</span>
              <span>📍 Indonesia</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-halo"></div>
            <span className="tiny-flower flower-one">✿</span>
            <span className="tiny-flower flower-two">✿</span>
            <div className="upload-tag">♡ a little space for you</div>
            <div className="portrait-card">
              <div className="portrait-inner">
                {!currentPhoto && (
                  <div className="portrait-placeholder">
                    <div className="initials">AF</div>
                    <strong>Let's add your photo!</strong>
                    <small>
                      Upload up to 5 photos to make this portfolio feel more
                      like you.
                    </small>
                    <label className="upload-inline" htmlFor="profileUpload">
                      ＋ Add photo
                    </label>
                  </div>
                )}
                {currentPhoto && (
                  <img
                    className="portrait-real"
                    style={{ display: "block" }}
                    src={currentPhoto.src}
                    alt="Foto profil Allisa"
                  />
                )}
                <div className="portrait-caption">
                  {currentPhoto?.caption || "a little bit of me ✿"}
                </div>
              </div>
              <div className="portrait-controls">
                <button
                  className="round-btn"
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() =>
                    setProfileIndex((index) =>
                      profilePhotos.length
                        ? (index - 1 + profilePhotos.length) %
                          profilePhotos.length
                        : 0,
                    )
                  }
                >
                  ‹
                </button>
                <span className="portrait-count">
                  {profilePhotos.length
                    ? `${profileIndex + 1} / ${profilePhotos.length}`
                    : "0 / 0"}
                </span>
                <button
                  className="round-btn"
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() =>
                    setProfileIndex((index) =>
                      profilePhotos.length
                        ? (index + 1) % profilePhotos.length
                        : 0,
                    )
                  }
                >
                  ›
                </button>
              </div>
            </div>
            <div className="float-tag">curious mind, always ✧</div>
            <input
              ref={profileInput}
              id="profileUpload"
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={addProfilePhotos}
            />
            {profilePhotos.length < 5 && (
              <button
                className="add-photo-shortcut"
                type="button"
                onClick={() => profileInput.current?.click()}
              >
                ＋ Add / change photo
              </button>
            )}
          </div>
        </section>

        <div className="strip" aria-label="Bidang minat">
          <div className="strip-track">
            <span>
              WEB DEVELOPMENT <i>✿</i> DATA EXPLORATION <i>✿</i> APPLICATION
              SUPPORT <i>✿</i> PROBLEM SOLVING <i>✿</i> CREATIVE THINKING{" "}
              <i>✿</i>
            </span>
            <span>
              WEB DEVELOPMENT <i>✿</i> DATA EXPLORATION <i>✿</i> APPLICATION
              SUPPORT <i>✿</i> PROBLEM SOLVING <i>✿</i> CREATIVE THINKING{" "}
              <i>✿</i>
            </span>
          </div>
        </div>

        <section className="section about-section" id="about">
          <div className="section-inner">
            <SectionHeading
              label="A little introduction"
              title="A person behind the pixels."
              subtitle="A little story about my background, interests, and the things I enjoy working on."
            />
            <div className="about-grid">
              <div className="about-visual reveal">
                <span className="note-chip a">that's me ✿</span>
                <div className="about-monogram">AF</div>
                <span className="note-chip b">always learning ↗</span>
              </div>
              <div className="about-copy reveal">
                <h3>Hi, nice to meet you!</h3>
                <p>
                  Saya lulusan S1 Informatika Universitas Ahmad Dahlan. Saya
                  memiliki pengalaman mengembangkan aplikasi web menggunakan
                  Laravel dan CodeIgniter, serta bekerja di bidang IT
                  Application Support.
                </p>
                <p>
                  Dalam pekerjaan, saya terbiasa membantu troubleshooting
                  aplikasi, melakukan QA testing, menganalisis database, dan
                  berkoordinasi dengan developer untuk mendukung peningkatan
                  aplikasi. Saya juga tertarik pada pengolahan data dan desain
                  antarmuka.
                </p>
                <p>
                  Saya senang mempelajari hal baru, merapikan informasi yang
                  kompleks, dan mencari cara agar teknologi bisa membantu
                  pekerjaan sehari-hari menjadi lebih mudah.
                </p>
                <div className="fact-list">
                  <span className="fact">
                    <b>✦</b> S1 Informatika
                  </span>
                  <span className="fact">
                    <b>✦</b> IPK 3,88 / 4,00
                  </span>
                  <span className="fact">
                    <b>✦</b> Curious learner
                  </span>
                  <span className="fact">
                    <b>✦</b> Indonesia
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-inner">
            <SectionHeading
              label="Tools in my toolbox"
              title="Things I can work with."
              subtitle="Beberapa kemampuan dan tools yang pernah saya pelajari maupun gunakan dalam project dan pekerjaan."
            />
            <div className="skills-grid">
              {skillSets.map((skill) => (
                <article className="skill-card reveal" key={skill.title}>
                  <div className={`skill-icon ${skill.tone}`}>{skill.icon}</div>
                  <h3>{skill.title}</h3>
                  <p>{skill.desc}</p>
                  <div className="chips">
                    {skill.tags.map((tag) => (
                      <span className="chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-inner">
            <SectionHeading
              label="The journey so far"
              title="My experience trail."
              subtitle="Setiap pengalaman punya cerita dan pelajaran tersendiri. Klik ikon atau tombol di tiap bagian untuk membuka dokumentasi."
            />
            <div className="timeline">
              {experiences.map((item) => (
                <article className="timeline-item reveal" key={item.id}>
                  <button
                    className="timeline-icon"
                    type="button"
                    onClick={() => setSelectedExperience(item)}
                    aria-label={`Buka dokumentasi ${item.place}`}
                  >
                    {item.emoji}
                  </button>
                  <div className="timeline-card">
                    <span className="timeline-period">{item.period}</span>
                    <h3>{item.role}</h3>
                    <span className="timeline-place">{item.place}</span>
                    <p>{item.description}</p>
                    <button
                      className="text-btn"
                      type="button"
                      onClick={() => setSelectedExperience(item)}
                    >
                      Lihat cerita & dokumentasi <span>↗</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-inner">
            <SectionHeading
              label="My learning chapter"
              title="Education."
              subtitle="Tempat saya membangun fondasi pengetahuan dan pengalaman."
            />
            <div className="education-grid">
              <article className="education-card reveal">
                <div className="education-icon">🎓</div>
                <div>
                  <span className="education-period">2020 — 2024</span>
                  <h3>Universitas Ahmad Dahlan</h3>
                  <p>S1 Informatika · IPK 3,88 / 4,00</p>
                </div>
              </article>
              <article className="education-card reveal">
                <div className="education-icon">📚</div>
                <div>
                  <span className="education-period">2016 — 2019</span>
                  <h3>MAN 2 Kebumen</h3>
                  <p>Jurusan IPA</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-inner">
            <SectionHeading
              label="Made with curiosity"
              title="Selected projects."
              subtitle="Beberapa project pengembangan web, riset, dan pengolahan data yang pernah saya kerjakan atau pelajari."
            />
            <div className="filter-row">
              {[
                { id: "all", label: "All work" },
                { id: "web", label: "Web development" },
                { id: "data", label: "Data" },
                { id: "research", label: "Research" },
                { id: "support", label: "IT support" },
              ].map((item) => (
                <button
                  className={`filter-btn ${filter === item.id ? "active" : ""}`}
                  type="button"
                  key={item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project) => (
                <article className="project-card reveal" key={project.id}>
                  <div className={`project-cover ${project.tone}`}>
                    <span className="project-index">PROJECT {project.no}</span>
                    <div className="cover-symbol">{project.icon}</div>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="project-bottom">
                      <div className="chips">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span className="chip" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        className="project-more"
                        type="button"
                        onClick={() => setSelectedProject(project)}
                      >
                        Details ↗
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-card reveal">
            <span className="section-label">One last thing...</span>
            <h2>
              Let's make something
              <br />
              good together. <span style={{ color: "var(--pink)" }}>✿</span>
            </h2>
            <p>
              Punya kesempatan, ide project, atau sekadar ingin menyapa? Feel
              free to send me a message. I would love to hear from you!
            </p>
            <form className="contact-form" onSubmit={handleContact}>
              <label>
                Nama kamu
                <input
                  name="name"
                  type="text"
                  placeholder="Tulis nama kamu..."
                  required
                />
              </label>
              <label>
                Email kamu
                <input
                  name="email"
                  type="email"
                  placeholder="nama@email.com"
                  required
                />
              </label>
              <label className="full">
                Subject
                <input
                  name="subject"
                  type="text"
                  placeholder="Mau ngobrol tentang apa?"
                  required
                />
              </label>
              <label className="full">
                Pesan
                <textarea
                  name="message"
                  placeholder="Tulis pesanmu di sini..."
                  required
                />
              </label>
              <button className="btn" type="submit">
                Kirim pesan ke Allisa ↗
              </button>
            </form>
            <p className="contact-note">
              Tombol kirim akan membuka aplikasi email dengan pesan yang sudah
              disiapkan (tanpa backend tambahan).
            </p>
            <div className="contact-links">
              <a className="contact-link" href="mailto:allisafdy16@gmail.com">
                ✉ allisafdy16@gmail.com
              </a>
              <a
                className="contact-link"
                href="https://wa.me/6281328437511"
                target="_blank"
                rel="noreferrer"
              >
                ☏ +62 813-2843-7511
              </a>
              <a
                className="contact-link"
                href="https://instagram.com/from_allisa"
                target="_blank"
                rel="noreferrer"
              >
                ◎ @from_allisa
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        Designed with <span>♡</span>, curiosity, and a little flower energy. ©{" "}
        {new Date().getFullYear()} Allisa Fadya Chairani.
      </footer>

      {(selectedExperience || selectedProject) && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => {
            setSelectedExperience(null);
            setSelectedProject(null);
          }}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                {selectedExperience ? (
                  <>
                    <span className="modal-kicker">
                      Career memory · {selectedExperience.emoji}
                    </span>
                    <h3>{selectedExperience.place}</h3>
                    <div className="modal-sub">
                      {selectedExperience.role} · {selectedExperience.period}
                    </div>
                  </>
                ) : (
                  <>
                    <span className="modal-kicker">
                      Project {selectedProject.no} · {selectedProject.category}
                    </span>
                    <h3>{selectedProject.title}</h3>
                    <div className="modal-sub">
                      {selectedProject.tags.join(" · ")}
                    </div>
                  </>
                )}
              </div>
              <button
                className="close-btn"
                type="button"
                aria-label="Tutup"
                onClick={() => {
                  setSelectedExperience(null);
                  setSelectedProject(null);
                }}
              >
                ✕
              </button>
            </div>
            {selectedExperience ? (
              <>
                <p className="modal-description">
                  {selectedExperience.description}
                </p>
                <div className="modal-highlights">
                  {selectedExperience.highlights.map((item) => (
                    <span className="highlight" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <h4 className="gallery-title">My moments & documentation</h4>
                <div className="gallery-grid">
                  {careerPhotos.length ? (
                    careerPhotos.map((photo, index) => (
                      <figure
                        className="gallery-photo"
                        key={`${photo.caption}-${index}`}
                      >
                        <img src={photo.src} alt={photo.caption} />
                        <figcaption>{photo.caption}</figcaption>
                      </figure>
                    ))
                  ) : (
                    <div className="gallery-empty">
                      Belum ada foto untuk bagian ini.
                      <br />
                      Tambahkan dokumentasi kerja, foto kegiatan, screenshot
                      project, atau hasil pekerjaanmu di sini.
                    </div>
                  )}
                </div>
                <div className="modal-actions">
                  <label className="upload-inline" htmlFor="careerUpload">
                    ＋ Tambah foto dokumentasi
                  </label>
                  <input
                    id="careerUpload"
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={addCareerPhotos}
                  />
                </div>
                <p className="modal-note">
                  {selectedExperience.note} Foto yang kamu tambahkan disimpan di
                  browser perangkat ini. Untuk menampilkannya secara online,
                  masukkan foto ke folder project website sebelum
                  dipublikasikan.
                </p>
              </>
            ) : (
              <>
                <p className="modal-description">{selectedProject.details}</p>
                <div className="modal-highlights">
                  {selectedProject.highlights.map((item) => (
                    <span className="highlight" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <p className="modal-note">
                  Detail teknologi dan deskripsi mengikuti informasi yang
                  tersedia pada materi portofolio. Tambahkan tautan repository
                  atau demo pada data project di App.jsx saat sudah siap
                  dibagikan.
                </p>
              </>
            )}
          </section>
        </div>
      )}
      <div
        className={`toast ${toast ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </>
  );
}
