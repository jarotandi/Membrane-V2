import React, { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "6282143863146";
const CONTACT_NAME = "Nizar";
const WHATSAPP_TEXT = encodeURIComponent(
  `Hallo ${CONTACT_NAME}, Saya ingin konsultasi terkait konsep atap membran, Mohon info paket dan prosesnya`
);
const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;

const ASSET_BASE = "/assets/membrane/projects";
const COMPANY_PROFILE_URL = `${ASSET_BASE}/compro-glamping-Bali-2024.pdf`;

const heroImage = {
  src: `${ASSET_BASE}/hero-riverfront-membrane.jpg`,
  alt: "Referensi proyek atap membrane dan tensile canopy untuk resort outdoor",
};

const painPoints = [
  {
    title: "Area outdoor panas & cepat kosong",
    text: "Tamu atau pelanggan sulit betah di area terbuka jika tidak ada peneduh yang nyaman.",
  },
  {
    title: "Saat hujan, area tidak bisa dipakai",
    text: "Kapasitas tempat duduk, drop-off, parkir, atau pool deck jadi tidak maksimal sepanjang hari.",
  },
  {
    title: "Bangunan terlihat biasa saja",
    text: "Atap biasa sering tidak memberi karakter visual yang kuat untuk bisnis hospitality dan komersial.",
  },
  {
    title: "Butuh solusi cepat & fleksibel",
    text: "Pemilik proyek perlu struktur yang ringan, bisa mengikuti bentuk site, dan tetap terlihat premium.",
  },
];

const solutions = [
  {
    title: "Desain Ikonik",
    text: "Bentuk lengkung dan tarikan membrane membuat area terlihat modern, ringan, dan mudah dikenali.",
    icon: "✦",
  },
  {
    title: "Teduh & Siap Pakai",
    text: "Area outdoor menjadi lebih nyaman untuk makan, menunggu, parkir, bersantai, atau aktivitas komersial.",
    icon: "☂",
  },
  {
    title: "Bentang Lebih Luas",
    text: "Tensile membrane cocok untuk area luas dengan kebutuhan ruang lapang dan minim gangguan kolom.",
    icon: "↔",
  },
  {
    title: "Design & Build",
    text: "Satu alur kerja dari konsultasi, desain, struktur, fabrikasi, hingga instalasi di lapangan.",
    icon: "✓",
  },
];

const services = [
  {
    step: "01",
    title: "Survey & Pengukuran",
    text: "Cek ukuran area, akses, kondisi site, titik kolom, arah matahari, aliran air, dan kebutuhan fungsi.",
  },
  {
    step: "02",
    title: "Konsep Bentuk & Struktur",
    text: "Menentukan bentuk membrane, tinggi struktur, tarikan, frame baja, dan layout yang paling efisien.",
  },
  {
    step: "03",
    title: "Fabrikasi",
    text: "Pengerjaan rangka, sambungan, sistem tensioning, serta persiapan panel membrane sesuai gambar kerja.",
  },
  {
    step: "04",
    title: "Instalasi & Finishing",
    text: "Pemasangan di lokasi, penarikan membrane, pengecekan detail, dan serah terima hasil pekerjaan.",
  },
];

const applications = [
  "Cafe & restoran outdoor",
  "Resort, villa & glamping",
  "Pool deck & lounge area",
  "Carport & drop-off lobby",
  "Area parkir komersial",
  "Rooftop, courtyard & terrace",
  "Fasilitas publik & event space",
  "Sekolah, kampus & sport area",
];

const selectedProjects = [
  {
    title: "Riverfront Membrane Resort",
    category: "Hospitality / Nature Resort",
    image: `${ASSET_BASE}/hero-riverfront-membrane.jpg`,
    text: "Visual atap membrane yang menyatu dengan lanskap alam, cocok untuk resort, cafe tepi sungai, dan destination venue.",
  },
  {
    title: "Resort Cluster Canopy System",
    category: "Resort / Glamping Development",
    image: `${ASSET_BASE}/project-resort-grid.jpg`,
    text: "Tampilan aerial membantu calon klien memahami skala proyek dan repetisi unit membrane pada area resort.",
  },
  {
    title: "Eco Resort Tensile Roof",
    category: "Eco Tourism / Mountain Resort",
    image: `${ASSET_BASE}/project-eco-resort.jpg`,
    text: "Cocok sebagai referensi untuk area wisata, villa, dan hospitality yang membutuhkan karakter natural-premium.",
  },
  {
    title: "Hillside Resort Canopy",
    category: "Landscape / Destination Stay",
    image: `${ASSET_BASE}/project-hillside-resort.jpg`,
    text: "Menunjukkan potensi membrane sebagai elemen arsitektur ringan pada kontur dan lanskap terbuka.",
  },
  {
    title: "View Deck Membrane Experience",
    category: "Deck / Viewpoint / Lounge",
    image: `${ASSET_BASE}/project-view-deck.jpg`,
    text: "Referensi untuk deck, viewpoint, area santai, dan ruang komersial yang mengandalkan view sebagai nilai jual.",
  },
  {
    title: "Dome Interior Membrane",
    category: "Interior Tensile / Premium Stay",
    image: `${ASSET_BASE}/project-dome-interior.jpg`,
    text: "Memperlihatkan kualitas pengalaman ruang dari dalam: terang, lapang, dan berkarakter.",
  },
  {
    title: "Luxury Tent Canopy Detail",
    category: "Guest Experience / Hospitality",
    image: `${ASSET_BASE}/project-luxury-tent.jpg`,
    text: "Gambar interior memperkuat persepsi kenyamanan dan nilai premium dari proyek membrane/tenda resort.",
  },
  {
    title: "Poolside Tensile Tent",
    category: "Pool Deck / Resort Lounge",
    image: `${ASSET_BASE}/project-poolside-tent.jpg`,
    text: "Sangat relevan untuk hotel, resort, beach club, pool club, dan area hospitality outdoor.",
  },
];

const packages = [
  {
    title: "Survey & Estimasi Awal",
    subtitle: "Untuk pemilik lokasi yang ingin tahu kemungkinan desain dan kisaran biaya.",
    items: ["Review foto/video lokasi", "Arahan ukuran & fungsi", "Rekomendasi konsep", "Budget range awal"],
  },
  {
    title: "Design & Build Membrane",
    subtitle: "Paket lengkap untuk proyek baru dari gambar konsep sampai pemasangan.",
    items: ["Desain bentuk", "Struktur pendukung", "Fabrikasi", "Instalasi & finishing"],
  },
  {
    title: "Commercial Outdoor Upgrade",
    subtitle: "Untuk bisnis yang ingin menambah area teduh dan menaikkan nilai visual tempat.",
    items: ["Cafe / restoran", "Pool deck", "Drop-off", "Area parkir"],
  },
];

const faqs = [
  {
    q: "Apakah bisa minta estimasi dari foto lokasi dulu?",
    a: "Bisa. Kirim foto/video lokasi, ukuran perkiraan, kota proyek, dan fungsi area. Tim akan bantu arahkan konsep dan estimasi awal sebelum survey detail.",
  },
  {
    q: "Apakah atap membrane cocok untuk cafe dan resort?",
    a: "Cocok. Atap membrane kuat secara visual untuk hospitality karena membuat outdoor space lebih teduh, fotogenik, dan punya karakter arsitektur yang berbeda.",
  },
  {
    q: "Apa yang paling mempengaruhi harga?",
    a: "Ukuran area, bentuk membrane, tinggi struktur, jenis material, struktur baja, akses lokasi, kondisi pondasi, dan tingkat kesulitan instalasi.",
  },
  {
    q: "Kenapa gambar yang tampil tidak semua dari compro?",
    a: "Karena landing page ini difokuskan untuk menjual. Yang ditampilkan hanya gambar yang paling merepresentasikan proyek, skala pekerjaan, dan pengalaman ruang agar halaman lebih profesional dan tidak ramai.",
  },
];

function getWhatsAppLink() {
  return WA_LINK;
}

function runSmokeTests() {
  console.assert(selectedProjects.length === 8, "Portfolio harus berisi 8 gambar proyek terpilih.");
  console.assert(packages.length === 3, "Paket penawaran harus berisi 3 paket utama.");
  console.assert(getWhatsAppLink().includes("6282143863146"), "Nomor WA harus mengarah ke Nizar.");
  console.assert(selectedProjects.every((item) => item.image.includes("/assets/membrane/projects/")), "Semua portfolio harus memakai asset project.");
  console.assert(COMPANY_PROFILE_URL.endsWith(".pdf"), "Company profile harus mengarah ke file PDF.");
}

if (typeof window !== "undefined") {
  runSmokeTests();
}

function Icon({ children, className = "" }) {
  return <span className={`inline-flex items-center justify-center font-black ${className}`}>{children}</span>;
}

function AssetImage({ src, alt, className = "", loading = "lazy" }) {
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={`h-full w-full object-cover ${className}`}
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  );
}

function SectionLabel({ children, dark = false }) {
  return (
    <span
      className={`mb-4 inline-flex rounded-full px-4 py-2 text-sm font-semibold ring-1 ${
        dark ? "bg-white/10 text-emerald-200 ring-white/15" : "bg-emerald-50 text-emerald-700 ring-emerald-100"
      }`}
    >
      {children}
    </span>
  );
}

function CTAButton({ children, href = WA_LINK, variant = "dark", target, rel }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-xl";
  const styles =
    variant === "light"
      ? "bg-white text-slate-950 shadow-lg shadow-black/20"
      : "bg-slate-950 text-white shadow-lg shadow-slate-900/20";

  return (
    <a href={href} target={target} rel={rel} className={`${base} ${styles}`}>
      {children}
      <Icon>→</Icon>
    </a>
  );
}

function FAQItem({ item, open, onClick }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <button type="button" onClick={onClick} className="flex w-full items-center justify-between gap-4 text-left">
        <span className="font-semibold text-slate-950">{item.q}</span>
        <Icon className={`${open ? "rotate-180" : ""} transition`}>⌄</Icon>
      </button>
      {open && <p className="mt-3 text-sm leading-7 text-slate-600">{item.a}</p>}
    </div>
  );
}

export default function MembraneSalesLandingPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 opacity-35">
            <AssetImage src={heroImage.src} alt={heroImage.alt} loading="eager" />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.28),transparent_34%),radial-gradient(circle_at_80%_10%,rgba(251,191,36,0.18),transparent_32%),linear-gradient(135deg,#020617_0%,rgba(15,23,42,.9)_52%,rgba(6,78,59,.88)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-50 to-transparent" />
        </div>

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 lg:px-8">
          <a href="#top" className="text-white">
            <div className="text-sm font-black tracking-[0.22em]">MEMBRANE CONTRACTOR</div>
            <div className="text-xs text-white/60">Atap Membrane • Tensile Canopy • Design & Build</div>
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/80 md:flex">
            <a href="#solusi" className="hover:text-white">Solusi</a>
            <a href="#aplikasi" className="hover:text-white">Aplikasi</a>
            <a href="#portfolio" className="hover:text-white">Portfolio</a>
            <a href="#company-profile" className="hover:text-white">Company Profile</a>
            <a href="#proses" className="hover:text-white">Proses</a>
          </div>
          <a href={WA_LINK} className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg md:inline-flex">
            Survei Sekarang
          </a>
        </nav>

        <div id="top" className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-28 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-36 lg:pt-20">
          <div>
            <SectionLabel dark>Kontraktor Atap Membrane Profesional</SectionLabel>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">
              Buat Area Outdoor Lebih Teduh, Premium, dan Siap Dipakai Sepanjang Hari.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Kami bantu desain dan pemasangan atap membrane untuk cafe, resort, villa, glamping, carport, pool deck, area parkir, dan ruang outdoor komersial — dari survey sampai instalasi.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CTAButton variant="light">Konsultasi & Survei Lokasi</CTAButton>
              <CTAButton href="#portfolio" variant="dark">Lihat Referensi Proyek</CTAButton>
              <a
                href={COMPANY_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-xl"
              >
                Company Profile
                <span className="text-xs text-white/65">PC/laptop</span>
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 text-white">
              {["Design & Build", "Estetik Premium", "Survei & Estimasi Cepat"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur">
                  <Icon className="mb-2 text-emerald-300">✓</Icon>
                  <div className="text-sm font-semibold">{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
              <div className="relative h-[560px] overflow-hidden rounded-[1.5rem] bg-white">
                <AssetImage src={heroImage.src} alt={heroImage.alt} loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/92 p-6 shadow-xl backdrop-blur">
                  <p className="text-sm font-bold text-emerald-700">Tensile Membrane Outdoor Solution</p>
                  <h3 className="mt-2 text-2xl font-black text-slate-950">Solusi peneduh yang juga menjadi elemen desain utama.</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">Cocok untuk bisnis yang ingin area outdoor lebih nyaman, fotogenik, dan punya nilai jual.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Masalah yang Diselesaikan</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">Ruang outdoor yang bagus seharusnya menghasilkan fungsi dan nilai jual.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Atap membrane bukan hanya penutup. Ia bisa mengubah area kosong menjadi ruang komersial yang nyaman, menarik, dan siap dipakai.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-700">!</div>
              <h3 className="text-xl font-black">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="solusi" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div>
            <SectionLabel>Solusi</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Atap membrane memberi fungsi, karakter, dan pengalaman ruang.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Tensile membrane banyak dipakai untuk canopy terbuka, hospitality, outdoor dining, entrance, pool deck, sport area, dan ruang publik karena ringan, fleksibel bentuk, serta kuat secara visual.
            </p>
            <div className="mt-8">
              <CTAButton>Minta Rekomendasi Desain</CTAButton>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {solutions.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-emerald-700">
                  <Icon>{item.icon}</Icon>
                </div>
                <h3 className="text-xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="aplikasi" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>Aplikasi Proyek</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Cocok untuk kebutuhan bisnis dan properti outdoor.</h2>
          </div>
          <CTAButton>Diskusi Kebutuhan Proyek</CTAButton>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {applications.map((item) => (
            <div key={item} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <Icon className="mb-3 text-emerald-700">✓</Icon>
              <p className="font-bold text-slate-800">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="portfolio" className="overflow-hidden bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <SectionLabel dark>Referensi Proyek Terpilih</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Gambar yang ditampilkan hanya yang paling merepresentasikan proyek.</h2>
            <p className="mt-5 text-lg leading-8 text-white/70">
              Saya kurasi gambar dari compro agar landing page terlihat lebih profesional, tidak terlalu ramai, dan tetap fokus menjual jasa atap membrane/tensile canopy.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {selectedProjects.map((item, index) => (
              <article key={item.title} className="overflow-hidden rounded-[2rem] bg-white/10 ring-1 ring-white/15 transition hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative h-[350px] bg-slate-900">
                  <AssetImage src={item.image} alt={item.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/10 to-transparent" />
                  <div className="absolute left-6 top-6 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                    0{index + 1}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <p className="text-sm font-bold text-emerald-200">{item.category}</p>
                    <h3 className="mt-2 text-3xl font-black">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/72">{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="company-profile" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div>
            <SectionLabel>Company Profile</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Informasi lengkap proyek dan referensi tersedia dalam company profile.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Company profile berisi gambaran layanan, visual referensi, dan portfolio atap membrane/tensile canopy untuk membantu proses presentasi dan pengambilan keputusan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href={COMPANY_PROFILE_URL} target="_blank" rel="noreferrer">
                Buka Company Profile
              </CTAButton>
              <a href={WA_LINK} className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50">
                Minta dikirim via WhatsApp
              </a>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-7 shadow-sm">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">PDF Company Profile</p>
                <h3 className="mt-3 text-3xl font-black text-slate-950">Compro Glamping Bali 2024</h3>
              </div>
              <div className="rounded-2xl bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">PDF</div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {["Referensi visual", "Portfolio proyek", "Materi presentasi"].map((item) => (
                <div key={item} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                  <Icon className="mb-3 text-emerald-700">✓</Icon>
                  <p className="text-sm font-bold text-slate-800">{item}</p>
                </div>
              ))}
            </div>
            <p className="mt-7 rounded-2xl bg-amber-50 p-4 text-sm font-semibold leading-6 text-amber-900 ring-1 ring-amber-100">
              Catatan: file company profile tersedia dan paling nyaman dibuka melalui PC atau laptop.
            </p>
          </div>
        </div>
      </section>

      <section id="proses" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Proses Kerja</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">Alur kerja jelas dari konsultasi sampai terpasang.</h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {services.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
              <div className="text-sm font-black text-emerald-700">{item.step}</div>
              <h3 className="mt-4 text-2xl font-black">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Paket Penawaran</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Pilih pintu masuk yang paling sesuai dengan tahap proyek.</h2>
            </div>
            <CTAButton>Minta Penawaran</CTAButton>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div key={pkg.title} className="flex min-h-[320px] flex-col rounded-3xl border border-slate-200 bg-slate-50 p-7">
                <h3 className="text-2xl font-black">{pkg.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{pkg.subtitle}</p>
                <div className="mt-6 space-y-3">
                  {pkg.items.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-slate-700">
                      <Icon className="mt-0.5 text-emerald-600">✓</Icon>
                      {item}
                    </div>
                  ))}
                </div>
                <a href={WA_LINK} className="mt-auto pt-8 text-sm font-bold text-emerald-700">Konsultasi Sekarang →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">Pertanyaan umum sebelum membuat atap membrane.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Section ini membantu calon klien memahami proses, estimasi, dan alasan gambar yang ditampilkan sudah dikurasi.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((item, index) => (
            <FAQItem key={item.q} item={item} open={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl md:p-14">
          <div className="absolute inset-0 opacity-25">
            <AssetImage src={selectedProjects[1].image} alt="Project atap membrane" />
          </div>
          <div className="absolute inset-0 bg-slate-950/78" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="max-w-3xl text-4xl font-black tracking-tight md:text-5xl">Kirim foto lokasi, kami bantu arahkan konsep atap membrane yang paling cocok.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                Sertakan ukuran perkiraan, fungsi area, kota proyek, dan target tampilan. Nizar akan bantu arahkan langkah awal dan estimasi.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <CTAButton variant="light">Konsultasi Sekarang</CTAButton>
              <a href="tel:+6282143863146" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
                <Icon>☎</Icon> Nizar • 0821 4386 3146
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-slate-500 md:flex-row md:items-center">
          <div>
            <div className="font-black tracking-[0.2em] text-slate-950">MEMBRANE CONTRACTOR</div>
            <div className="mt-1">Atap Membrane • Tensile Canopy • Design & Build</div>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#solusi" className="hover:text-slate-950">Solusi</a>
            <a href="#aplikasi" className="hover:text-slate-950">Aplikasi</a>
            <a href="#portfolio" className="hover:text-slate-950">Portfolio</a>
            <a href="#proses" className="hover:text-slate-950">Proses</a>
          </div>
          <div>© {year} Membrane Contractor. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
