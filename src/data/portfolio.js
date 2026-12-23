export const myProfilePhotos = [
  { src: "/photo/all8.jpeg", caption: "Allisa Fadya ✿" },
  { src: "/photo/all1.jpeg", caption: "Curious mind, always learning ✿" },
  { src: "/photo/all2.jpeg", caption: "A little moment of Allisa 💻" },
];

export const education = [
  {
    id: "uad",
    period: "2020 — 2024",
    degree: "S1 Informatics",
    place: "Universitas Ahmad Dahlan",
    emoji: "🎓",
    description:
      "Graduated with GPA 3.88/4.00. Studied software engineering, relational database management, information systems, and quantitative data analysis. Undergraduate thesis: Village Infrastructure Priority Decision Support System using AHP and Weighted Product.",
    highlights: ["Informatics", "GPA 3.88 / 4.00", "AHP & Weighted Product"],
    photos: [
      { src: "/photo/all3.jpeg", caption: "Moments during university at UAD" },
      { src: "/photo/all4.jpeg", caption: "Campus memories & graduation" },
    ],
  },
  {
    id: "man",
    period: "2016 — 2019",
    degree: "Natural Sciences (IPA)",
    place: "MAN 2 Kebumen",
    emoji: "📚",
    description:
      "Completed secondary education majoring in Natural Sciences with strong academic honors in mathematics and physics.",
    highlights: ["Natural Sciences", "Mathematics & Logic"],
    photos: [],
  },
];

export const experiences = [
  {
    id: "itm",
    period: "2026 — Present",
    role: "Helpdesk",
    place: "PT Indo Techno Medic",
    emoji: "🩺",
    description:
      "Providing application support for SIMRS (Hospital Management Information System) by handling user inquiries, receiving and documenting technical issues and feature requests from hospitals, coordinating with development teams for troubleshooting and resolution, and monitoring issue progress to ensure timely follow-up and effective communication.",
    highlights: [
      "SIMRS application support & user assistance",
      "Issue tracking, classification & prioritization",
      "Technical coordination & developer follow-up",
      "Hospital client communication",
      "Documentation & user guidance",
    ],
    photos: [],
  },
  {
    id: "shopee",
    period: "Nov 2025 — Jan 2026",
    role: "Live Chat Customer Support",
    place: "Shopee Indonesia",
    emoji: "💬",
    description:
      "Assisted e-commerce sellers via real-time live chat support, addressing seller operations inquiries, troubleshooting store logistics, and escalating platform concerns.",
    highlights: [
      "Live chat customer support",
      "E-commerce seller assistance",
      "Professional written communication",
      "Rapid problem resolution",
    ],
    photos: [
      { src: "/photo/all6.jpeg", caption: "Shopee Indonesia Workspace" },
      { src: "/photo/all7.jpeg", caption: "Team collaboration at Shopee" },
      { src: "/photo/shopee1.jpeg", caption: "Working at Shopee" },
    ],
  },
  {
    id: "freelance",
    period: "Dec 2024 — Present",
    role: "Freelance Data Analyst & Web Developer",
    place: "Remote / Project-based",
    emoji: "📊",
    description:
      "Engineered data pipelines for scraping, cleaning, exploratory data analysis, and predictive modeling using Python, R, and Excel for academic and business client projects.",
    highlights: [
      "Data collection & cleaning",
      "Python, R, Excel analysis",
      "Interactive data visualization",
      "Comprehensive research reporting",
    ],
    photos: [],
  },
  {
    id: "bimawa",
    period: "Jun 2022 — Jul 2024",
    role: "Student Services & Tracer Study Staff",
    place: "BIMAWA — Universitas Ahmad Dahlan",
    emoji: "🎓",
    description:
      "Supported undergraduate students and alumni inquiries in-person and digitally, organized university tracer study surveys, and synthesized survey datasets into executive reports.",
    highlights: [
      "Student & alumni customer service",
      "Tracer study survey management & follow-up",
      "Administrative support & data management",
      "Google Sheets & Microsoft Excel",
      "Data processing, recap & reporting",
      "Communication & service coordination",
    ],
    photos: [
      { src: "/photo/ts1.jpeg", caption: "BIMAWA Student Services Activities" },
      { src: "/photo/ts2.jpeg", caption: "Tracer Study & Team Collaboration" },
    ],
  },
  {
    id: "diskominfo",
    period: "Aug — Dec 2023",
    role: "IT Intern Web Developer",
    place: "Dinas Komunikasi dan Informatika Kab. Kebumen",
    emoji: "🏢",
    description:
      "Developed web applications using CodeIgniter 3 and MySQL, designed clean user interfaces, and digitized official departmental archival records.",
    highlights: [
      "Full-stack web development",
      "HTML, CSS, JavaScript, PHP",
      "CodeIgniter 3 framework",
      "Digital document classification",
    ],
    photos: [
      { src: "/photo/all5.jpeg", caption: "Internship at Diskominfo Kebumen" },
    ],
  },
  {
    id: "jayadigital",
    period: "Mar — Aug 2023",
    role: "UI Designer",
    place: "Jaya Digital, Central Kalimantan",
    emoji: "🎨",
    description:
      "Created brand identities and user interface designs tailored to client goals by analyzing visual references, drafting wireframes, and building layouts aligned with business processes.",
    highlights: [
      "Designed team logos and client brand logos",
      "Analyzed UI design references aligned with client preferences",
      "Created structured wireframes for key user flows",
      "Built UI layouts based on established business processes",
    ],
    photos: [],
  },
];

export const projects = [
  {
    id: "katalog-lensakita",
    no: "01",
    title: "Lensa Kita Public Catalog Bridge",
    category: "Web Application",
    group: "web",
    icon: "📸",
    tone: "teal",
    desc: "Real-time public rental catalog bridged directly with the Lensa Kita admin database.",
    tags: ["HTML5", "Tailwind CSS", "JavaScript", "Native PHP", "MySQL"],
    details:
      "A responsive public-facing camera & lens rental catalog built with HTML5, Tailwind CSS, and Vanilla JavaScript, connected via a Native PHP API bridge (`bridge/api/katalog.php`) to the Laravel admin MySQL database for live unit stock, schedule availability checks, and multi-unit booking carts.",
    highlights: [
      "Real-time PHP API bridge syncing stock with Admin database",
      "Interactive rental schedule & duration checker",
      "Multi-unit booking cart & live availability badges",
    ],
    photos: [
      { src: "/photo/katalog1.png", caption: "Lensa Kita Catalog — Real-Time Unit Showcase" },
      { src: "/photo/katalog2.png", caption: "Lensa Kita Catalog — Schedule & Booking Flow" },
    ],
    github: "https://github.com/AllisaFadya",
  },
  {
    id: "lensa",
    no: "02",
    title: "Lensa Kita",
    category: "Web Application",
    group: "web",
    icon: "📷",
    tone: "blue",
    desc: "Rental & Admin Management Web Application built with Laravel.",
    tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
    details:
      "A comprehensive web-based rental management system designed to support staff in managing camera equipment rentals, customer verification, inventory availability, and transaction reporting.",
    highlights: [
      "Rental operations & scheduling",
      "Customer & inventory management",
      "Automated transaction receipts",
    ],
    photos: [
      { src: "/photo/lensakita1.png", caption: "Lensa Kita - Dashboard" },
      { src: "/photo/lensakita21.png", caption: "Lensa Kita - Rental Form" },
    ],
    github: "https://github.com/AllisaFadya",
  },
  {
    id: "ocr",
    no: "03",
    title: "Sistem Klasifikasi Aksara Bali",
    category: "Deep Learning Web App",
    group: "research",
    icon: "🔠",
    tone: "yellow",
    desc: "Interactive Flask web app integrating TensorFlow/Keras SavedModel for real-time Balinese script classification.",
    tags: ["Python", "Flask", "TensorFlow/Keras", "HTML/CSS", "JavaScript", "Matplotlib", "Git LFS"],
    details:
      "SistemAksara — Deep Learning-Based Balinese Script Image Recognition Web App. An interactive web application to detect and classify Balinese script characters from user-uploaded images. Built with Python and Flask using a modular architecture (Application Factory & Blueprints), it bridges an HTML/CSS/JavaScript frontend with a TensorFlow/Keras SavedModel for real-time predictions and Matplotlib result visualizations.",
    highlights: [
      "Flask web app integrating TensorFlow/Keras SavedModel for real-time Balinese script classification",
      "Modular backend using Flask Blueprints (routes, utils, templates) separating routing, image preprocessing & inference",
      "Matplotlib prediction visualization & Git LFS management for large model weight files",
    ],
    photos: [
      { src: "/photo/aksara0.png", caption: "SistemAksara — Web Interface" },
      { src: "/photo/aksara1.png", caption: "SistemAksara — Classification Result" },
      { src: "/photo/aksara2.png", caption: "SistemAksara — Matplotlib Visualization" },
    ],
    github: "https://github.com/AllisaFadya",
  },
  {
    id: "bpjs",
    no: "04",
    title: "BPJS Ketenagakerjaan Tolitoli",
    category: "Company Landing Page",
    group: "web",
    icon: "🌐",
    tone: "red",
    desc: "Responsive landing page to present BPJS Ketenagakerjaan public services and programs.",
    tags: ["Native PHP", "HTML", "CSS", "JavaScript"],
    details:
      "A responsive company landing page developed to communicate social security employment programs, public information, and service access for BPJS Ketenagakerjaan Tolitoli branch.",
    highlights: ["Responsive layout", "Public service information", "Interactive inquiry access"],
    photos: [
      { src: "/photo/srikandi1.png", caption: "BPJS Ketenagakerjaan Tolitoli" },
      { src: "/photo/srikandi2.png", caption: "BPJS Ketenagakerjaan Tolitoli" },
    ],
    github: "https://github.com/AllisaFadya",
  },
  {
    id: "analysis",
    no: "05",
    title: "Data Analysis Collection",
    category: "Data Analysis",
    group: "data",
    icon: "📈",
    tone: "blue",
    desc: "Exploratory data analysis covering smoothing, clustering, and association rules.",
    tags: ["Python", "R", "Statistics", "Data Visualization"],
    details:
      "A rich collection of data science projects and statistical experiments encompassing data smoothing, stunting prevalence clustering, Apriori association analysis, and time-series forecasting.",
    highlights: [
      "Data smoothing & anomaly filtering",
      "K-Means clustering & validation",
      "Apriori rule mining & forecasting",
    ],
    photos: [
      { src: "/photo/Clustering.png", caption: "Clustering" },
      { src: "/photo/decision tree.png", caption: "Decission Tree" },
      { src: "/photo/Forecasting.png", caption: "Forecasting" },
      { src: "/photo/Smoothing.png", caption: "Smoothing" },
      { src: "/photo/PREVALENCE OF STUNTING.png", caption: "Prevalence of Stunting" },
    ],
    github: "https://github.com/AllisaFadya",
  },
  {
    id: "scraping",
    no: "06",
    title: "Data Analysis & Web Scraping",
    category: "Data Collection",
    group: "data",
    icon: "🔎",
    tone: "red",
    desc: "Data collection pipelines using Python scraping Twitter and public news articles.",
    tags: ["Python", "Web Scraping", "BeautifulSoup", "Data Cleaning"],
    details:
      "Automated web scraping pipelines collecting thousands of social media tweets and online news articles for sentiment analysis and NLP preprocessing experiments.",
    highlights: [
      "Twitter scraping · 4,000+ tweets",
      "News scraping · 9,000+ records",
      "Regex & text cleaning pipelines",
    ],
    photos: [],
    github: "https://github.com/AllisaFadya",
  },
  {
    id: "spk",
    no: "07",
    title: "Sistem Prioritas Infrastruktur",
    category: "Decision Support System",
    group: "research",
    icon: "🏗️",
    tone: "yellow",
    desc: "Decision support system for village infrastructure priorities using AHP & WP.",
    tags: ["CodeIgniter 3", "PHP", "MySQL", "AHP", "Weighted Product"],
    details:
      "An academic undergraduate thesis project implementing Analytical Hierarchy Process (AHP) for criteria weighting and Weighted Product (WP) for ranking village infrastructure proposals objectively.",
    highlights: [
      "AHP criteria weighting engine",
      "Weighted Product ranking algorithm",
      "Visual priority comparison reports",
    ],
    photos: [
      { src: "/photo/spk2.png", caption: "" },
    ],
    github: "https://github.com/AllisaFadya",
  },
  {
    id: "magang",
    no: "08",
    title: "Sistem Informasi Magang",
    category: "Information System",
    group: "web",
    icon: "🗂️",
    tone: "green",
    desc: "Centralized web information system for managing internship participants.",
    tags: ["CodeIgniter 3", "PHP", "MySQL", "Bootstrap"],
    details:
      "A web-based information system designed to manage internship applicants, schedule placements, track periodic evaluations, and maintain administrative records in one centralized database.",
    highlights: [
      "Internship participant data",
      "Administrative record tracking",
      "Evaluation & reporting module",
    ],
    photos: [
      { src: "/photo/magang2.png", caption: "" },
      { src: "/photo/magang6.png", caption: "" },
      { src: "/photo/magang4.png", caption: "" },
      { src: "/photo/magang5.png", caption: "" },
    ],
    github: "https://github.com/AllisaFadya",
  },
];

export const skillSets = [
  {
    id: "web",
    avatar: "💻",
    image: "",
    tone: "kazama",
    title: "Web Developer",
    character: "Kazama's Precision",
    desc: "Developing responsive and dynamic web applications using modern frontend and backend technologies, frameworks, and database management.",
    tags: [
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind",
      "Laravel",
      "CodeIgniter",
    ],
    power: "95",
  },
  {
    id: "creative",
    avatar: "🎨",
    image: "",
    tone: "shin",
    title: "UI/UX",
    character: "Shinchan's Creativity",
    desc: "Creating intuitive, user-friendly, and visually appealing interfaces with a focus on user experience, responsive design, and modern design principles.",
    tags: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "User Research",
    ],
    power: "92",
  },
  {
    id: "data",
    avatar: "📊",
    image: "",
    tone: "bo",
    title: "Data Analyst",
    character: "Bo-chan's Analytical",
    desc: "Collecting, scraping, cleaning, and analyzing data using various analytical methods to uncover meaningful insights, identify patterns, and create interactive visualizations for data-driven decision making.",
    tags: [
      "Python",
      "Web Scraping",
      "Statistical Methods",
      "Power BI",
    ],
    power: "86",
  },
  {
    id: "support",
    avatar: "🎧",
    image: "",
    tone: "nene",
    title: "Customer Support Specialis",
    character: "Nene's Care",
    desc: "Providing excellent customer support through live chat communication and technical assistance. Experienced in handling customer inquiries, troubleshooting technical issues, resolving incidents, and ensuring user satisfaction.",
    tags: [

      "Troubleshooting",
      "Problem Solving",
      "Communication Skills"
    ],
    power: "90",
  },
];

export const PAJAMA_SHAPES = [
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

const EXPERIENCE_ID_TRANSLATIONS = {
  itm: {
    period: "2026 — Sekarang",
    role: "Helpdesk",
    place: "PT Indo Techno Medic",
    description:
      "Memberikan dukungan aplikasi SIMRS (Sistem Informasi Manajemen Rumah Sakit) dengan menangani pertanyaan pengguna, menerima dan mendokumentasikan kendala teknis serta permintaan fitur dari rumah sakit, berkoordinasi dengan tim pengembang untuk troubleshooting dan penyelesaian, serta memantau progres penanganan agar tindak lanjut tepat waktu dan komunikatif.",
    highlights: [
      "Dukungan aplikasi SIMRS & pendampingan pengguna",
      "Pelacakan, klasifikasi & prioritas kendala",
      "Koordinasi teknis & tindak lanjut developer",
      "Komunikasi dengan klien rumah sakit",
      "Dokumentasi & panduan pengguna",
    ],
  },
  shopee: {
    period: "Nov 2025 — Jan 2026",
    role: "Live Chat Customer Support",
    place: "Shopee Indonesia",
    description:
      "Membantu penjual e-commerce melalui layanan live chat secara real-time, menjawab pertanyaan operasional toko, menangani kendala logistik, serta melakukan eskalasi isu platform.",
    highlights: [
      "Layanan pelanggan via live chat",
      "Pendampingan penjual e-commerce",
      "Komunikasi tertulis yang profesional",
      "Penyelesaian masalah secara cepat",
    ],
    photoCaptions: [
      "Ruang Kerja Shopee Indonesia",
      "Kolaborasi tim di Shopee",
      "Aktivitas kerja di Shopee",
    ],
  },
  freelance: {
    period: "Des 2024 — Sekarang",
    role: "Freelance Data Analyst & Web Developer",
    place: "Remote / Berbasis Proyek",
    description:
      "Membangun alur kerja data untuk web scraping, pembersihan data, analisis data eksploratif (EDA), serta pemodelan prediktif menggunakan Python, R, dan Excel untuk proyek akademik maupun klien bisnis.",
    highlights: [
      "Pengumpulan & pembersihan data",
      "Analisis dengan Python, R & Excel",
      "Visualisasi data interaktif",
      "Laporan riset yang komprehensif",
    ],
  },
  bimawa: {
    period: "Jun 2022 — Jul 2024",
    role: "Staf Layanan Mahasiswa & Tracer Study",
    place: "BIMAWA — Universitas Ahmad Dahlan",
    description:
      "Mendukung layanan pertanyaan mahasiswa dan alumni secara langsung maupun digital, mengelola survei tracer study universitas, serta mengolah data survei menjadi laporan eksekutif.",
    highlights: [
      "Layanan mahasiswa & alumni",
      "Pengelolaan & tindak lanjut survei tracer study",
      "Dukungan administrasi & pengelolaan data",
      "Google Sheets & Microsoft Excel",
      "Pengolahan data, rekap & pelaporan",
      "Komunikasi & koordinasi layanan",
    ],
    photoCaptions: [
      "Kegiatan Layanan Mahasiswa BIMAWA",
      "Tracer Study & Kolaborasi Tim",
    ],
  },
  diskominfo: {
    period: "Agu — Des 2023",
    role: "IT Intern Web Developer",
    place: "Dinas Komunikasi dan Informatika Kab. Kebumen",
    description:
      "Mengembangkan aplikasi web menggunakan CodeIgniter 3 dan MySQL, merancang antarmuka pengguna yang rapi, serta mendigitalisasi arsip dokumen dinas.",
    highlights: [
      "Pengembangan web full-stack",
      "HTML, CSS, JavaScript, PHP",
      "Framework CodeIgniter 3",
      "Klasifikasi dokumen digital",
    ],
    photoCaptions: ["Magang di Diskominfo Kebumen"],
  },
  jayadigital: {
    period: "Mar — Agu 2023",
    role: "UI Designer",
    place: "Jaya Digital, Kalimantan Tengah",
    description:
      "Merancang identitas merek dan desain antarmuka (UI) sesuai kebutuhan klien dengan menganalisis referensi visual, menyusun wireframe, serta membangun layout yang selaras dengan proses bisnis.",
    highlights: [
      "Membuat desain logo tim dan logo klien",
      "Menganalisis referensi UI design sesuai keinginan klien",
      "Menyusun wireframe terstruktur untuk alur pengguna utama",
      "Membuat layout UI berdasarkan proses bisnis yang telah dibuat",
    ],
  },
};

const PROJECT_ID_TRANSLATIONS = {
  "katalog-lensakita": {
    title: "Lensa Kita Public Catalog Bridge",
    category: "Aplikasi Web",
    desc: "Katalog sewa publik real-time yang terhubung langsung dengan database admin Lensa Kita.",
    details:
      "Katalog penyewaan kamera & lensa responsif yang dibangun dengan HTML5, Tailwind CSS, dan Vanilla JavaScript, terhubung melalui API bridge Native PHP (`bridge/api/katalog.php`) ke database MySQL admin Laravel untuk sinkronisasi stok unit langsung, cek jadwal ketersediaan, serta keranjang booking multi-unit.",
    highlights: [
      "API bridge PHP real-time yang menyinkronkan stok dengan database Admin",
      "Pengecek jadwal & durasi sewa interaktif",
      "Keranjang booking multi-unit & lencana ketersediaan langsung",
    ],
    photoCaptions: [
      "Katalog Lensa Kita — Tampilan Unit Real-Time",
      "Katalog Lensa Kita — Alur Jadwal & Booking",
    ],
  },
  lensa: {
    title: "Lensa Kita",
    category: "Aplikasi Web",
    desc: "Aplikasi Web Manajemen Sewa & Admin yang dibangun menggunakan Laravel.",
    details:
      "Sistem manajemen penyewaan berbasis web yang dirancang untuk membantu staf mengelola sewa perlengkapan kamera, verifikasi pelanggan, ketersediaan inventaris, dan pelaporan transaksi.",
    highlights: [
      "Operasional penyewaan & penjadwalan",
      "Manajemen pelanggan & inventaris",
      "Bukti transaksi otomatis",
    ],
    photoCaptions: [
      "Lensa Kita - Dashboard",
      "Lensa Kita - Formulir Sewa",
    ],
  },
  ocr: {
    title: "Sistem Klasifikasi Aksara Bali",
    category: "Aplikasi Web Deep Learning",
    desc: "Aplikasi web Flask interaktif yang mengintegrasikan model TensorFlow/Keras SavedModel untuk klasifikasi aksara Bali secara real-time.",
    details:
      "SistemAksara — Web Pengenalan Citra Aksara Bali Berbasis Deep Learning. Aplikasi web interaktif untuk mendeteksi dan mengklasifikasikan karakter Aksara Bali dari unggahan gambar pengguna. Dibangun menggunakan Python dan Flask dengan arsitektur modular (Application Factory dan Blueprints), menghubungkan antarmuka HTML/CSS/JavaScript dengan model TensorFlow/Keras SavedModel untuk prediksi real-time dan visualisasi hasil (Matplotlib).",
    highlights: [
      "Aplikasi web Flask yang mengintegrasikan TensorFlow/Keras SavedModel untuk klasifikasi Aksara Bali real-time",
      "Backend modular dengan Flask Blueprints (routes, utils, templates) untuk memisahkan routing, pra-pemrosesan citra, dan inferensi",
      "Visualisasi prediksi Matplotlib & pengelolaan bobot model berukuran besar menggunakan Git LFS",
    ],
    photoCaptions: [
      "SistemAksara — Antarmuka Web",
      "SistemAksara — Hasil Klasifikasi",
      "SistemAksara — Visualisasi Matplotlib",
    ],
  },
  bpjs: {
    title: "BPJS Ketenagakerjaan Tolitoli",
    category: "Landing Page Perusahaan",
    desc: "Landing page responsif untuk menyajikan layanan publik dan program BPJS Ketenagakerjaan.",
    details:
      "Landing page perusahaan responsif yang dikembangkan untuk menyampaikan program jaminan sosial ketenagakerjaan, informasi publik, serta akses layanan bagi cabang BPJS Ketenagakerjaan Tolitoli.",
    highlights: [
      "Tata letak responsif",
      "Informasi layanan publik",
      "Akses informasi interaktif",
    ],
    photoCaptions: [
      "BPJS Ketenagakerjaan Tolitoli",
      "BPJS Ketenagakerjaan Tolitoli",
    ],
  },
  analysis: {
    title: "Data Analysis Collection",
    category: "Analisis Data",
    desc: "Analisis data eksploratif mencakup smoothing, clustering, dan association rules.",
    details:
      "Kumpulan proyek data science dan eksperimen statistik meliputi data smoothing, klasterisasi prevalensi stunting, analisis asosiasi Apriori, dan peramalan deret waktu (forecasting).",
    highlights: [
      "Data smoothing & penyaringan anomali",
      "Klasterisasi K-Means & validasi",
      "Apriori rule mining & forecasting",
    ],
    photoCaptions: [
      "Klasterisasi (Clustering)",
      "Decision Tree",
      "Peramalan (Forecasting)",
      "Smoothing",
      "Prevalensi Stunting",
    ],
  },
  scraping: {
    title: "Data Analysis & Web Scraping",
    category: "Pengumpulan Data",
    desc: "Alur pengumpulan data dengan Python melalui scraping Twitter dan artikel berita publik.",
    details:
      "Pipeline web scraping otomatis untuk mengumpulkan ribuan cuitan media sosial dan artikel berita daring guna eksperimen analisis sentimen dan prapemrosesan NLP.",
    highlights: [
      "Scraping Twitter · 4.000+ tweet",
      "Scraping Berita · 9.000+ data",
      "Alur Regex & pembersihan teks",
    ],
  },
  spk: {
    title: "Sistem Prioritas Infrastruktur",
    category: "Sistem Pendukung Keputusan",
    desc: "Sistem pendukung keputusan prioritas infrastruktur desa menggunakan metode AHP & WP.",
    details:
      "Proyek skripsi sarjana yang mengimplementasikan Analytical Hierarchy Process (AHP) untuk pembobotan kriteria dan Weighted Product (WP) untuk pemeringkatan usulan infrastruktur desa secara objektif.",
    highlights: [
      "Mesin pembobotan kriteria AHP",
      "Algoritma pemeringkatan Weighted Product",
      "Laporan perbandingan prioritas visual",
    ],
  },
  magang: {
    title: "Sistem Informasi Magang",
    category: "Sistem Informasi",
    desc: "Sistem informasi web terpusat untuk mengelola peserta magang.",
    details:
      "Sistem informasi berbasis web yang dirancang untuk mengelola pendaftar magang, penjadwalan penempatan, pelacakan evaluasi berkala, serta pencatatan administrasi dalam satu basis data terpusat.",
    highlights: [
      "Data peserta magang",
      "Pelacakan berkas administrasi",
      "Modul evaluasi & pelaporan",
    ],
  },
};

function mergeLocalizedItem(item, tr) {
  if (!tr) return item;
  const photos = tr.photoCaptions
    ? (item.photos || []).map((p, idx) => ({
        ...p,
        caption: tr.photoCaptions[idx] ?? p.caption,
      }))
    : item.photos;

  const { photoCaptions: _omit, ...restTr } = tr;
  return {
    ...item,
    ...restTr,
    photos,
  };
}

/** Returns career experiences localized to `"en"` or `"id"`. */
export function getExperiences(lang = "en") {
  if (lang !== "id") return experiences;
  return experiences.map((exp) =>
    mergeLocalizedItem(exp, EXPERIENCE_ID_TRANSLATIONS[exp.id])
  );
}

/** Returns portfolio projects localized to `"en"` or `"id"`. */
export function getProjects(lang = "en") {
  if (lang !== "id") return projects;
  return projects.map((proj) =>
    mergeLocalizedItem(proj, PROJECT_ID_TRANSLATIONS[proj.id])
  );
}
