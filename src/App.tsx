import { useEffect, useRef, useState, ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  Variants,
  useScroll,
  useSpring,
  AnimatePresence,
} from "framer-motion";

import logo from "./assets/logo.jpeg";
import heroWelcome from "./assets/welcome_sawaddee.jpeg";
import heroTraining from "./assets/knead.jpeg";
import brandBodhi from "./assets/3d609377-9266-4ab5-a652-c46b72419447.jpeg";
import schoolWelcome from "./assets/welcome.jpeg";
import courseThai from "./assets/kneadhead.jpeg";
import courseFoot from "./assets/knead1.jpeg";
import courseAroma from "./assets/kneadback.jpeg";
import courseHerbal from "./assets/aroma.jpeg";
import ambiance from "./assets/flower.jpeg";

const images = {
  logo, heroWelcome, heroTraining, ambiance, brandBodhi,
  courseThai, courseFoot, courseAroma, courseHerbal, schoolWelcome,
};

// ─── Variants ────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};
const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const staggerItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

// ─── CountUp ─────────────────────────────────────────────────
function useCountUp(target: number, suffix = "") {
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const inViewRef = useRef(null);
  const isInView = useInView(inViewRef, { once: true, amount: 0.2 });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.floor(v));
  useEffect(() => {
    if (isInView) { const c = animate(mv, target, { duration: 2, ease: "easeOut" }); return c.stop; }
  }, [isInView, mv, target]);
  useEffect(() => {
    const u = rounded.on("change", (v) => { if (spanRef.current) spanRef.current.textContent = `${v}${suffix}`; });
    return u;
  }, [rounded, suffix]);
  return { ref: spanRef, inViewRef };
}

// ─── Lotus SVG ───────────────────────────────────────────────
function Lotus({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-30">
        {[0, 0.3, 0.6].map((d, i) => (
          <motion.path key={i}
            d={i === 0 ? "M100 15C88 34 76 55 73 77C69 101 80 123 100 135C120 123 131 101 127 77C124 55 112 34 100 15Z"
              : i === 1 ? "M59 45C57 64 57 83 63 98C71 117 86 130 100 135C113 130 129 117 137 98C143 83 143 64 141 45C125 46 114 50 100 58C86 50 75 46 59 45Z"
              : "M43 92C49 111 60 127 74 136C82 141 91 144 100 145C109 144 118 141 126 136C140 127 151 111 157 92C141 92 126 95 113 101C108 104 103 107 100 110C97 107 92 104 87 101C74 95 59 92 43 92Z"}
            stroke="#D4A96A" strokeWidth="1.2" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.5, ease: "easeInOut", delay: d }}
          />
        ))}
      </svg>
    </div>
  );
}

// ─── ImageFrame ──────────────────────────────────────────────
function ImageFrame({ src, alt, className = "", imgClassName = "object-cover", overlay, priority = false }:
  { src: string; alt: string; className?: string; imgClassName?: string; overlay?: ReactNode; priority?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden ${className}`}
    >
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async"
        className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${imgClassName}`} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/50 via-transparent to-transparent" />
      {overlay}
    </motion.div>
  );
}

// ─── Header ──────────────────────────────────────────────────
const navLinks = [
  { href: "#why", label: "ทำไมต้องเรียน" },
  { href: "#strengths", label: "จุดเด่น" },
  { href: "#courses", label: "หลักสูตร" },
  { href: "#gallery", label: "ผลงาน" },
  { href: "#contact", label: "ติดต่อ" },
];

function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#1A0E07]/95 backdrop-blur-xl shadow-xl shadow-[#2C1A0E]/30 border-b border-[#D4A96A]/10" : "bg-transparent"}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative">
              <img src={images.logo} alt="โลโก้"
                className="h-11 w-11 shrink-0 rounded-2xl object-cover ring-1 ring-[#D4A96A]/30 group-hover:ring-[#D4A96A]/60 transition-all" />
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-[#D4A96A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-white leading-tight tracking-tight">โรงเรียนฐิติพันธุ์สอนนวดไทยสปา</p>
              <p className="text-[11px] text-[#D4A96A]/70 tracking-wide">โพธิ์ มาสซาจโคราช</p>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                className="text-sm text-[#F0E8DC]/60 hover:text-[#D4A96A] transition-colors duration-200 tracking-wide">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="tel:0981857268"
              className="hidden sm:flex items-center gap-2 rounded-full bg-[#D4A96A] px-5 py-2.5 text-sm font-semibold text-[#2C1A0E] hover:bg-[#D4A96A]/90 transition-all hover:shadow-lg hover:shadow-[#D4A96A]/20 active:scale-95">
              <span className="text-base">📞</span> 098-185-7268
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 rounded-xl text-white" aria-label="เมนู">
              <span className={`block w-6 h-0.5 bg-current transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-4 h-0.5 bg-current transition-all ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-current transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[72px] z-40 bg-[#1A0E07]/98 backdrop-blur-xl border-b border-[#D4A96A]/10 py-4 px-5">
            {navLinks.map((link, i) => (
              <motion.a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className="block py-3 text-base text-[#F0E8DC]/70 hover:text-[#D4A96A] border-b border-[#D4A96A]/10 last:border-0">
                {link.label}
              </motion.a>
            ))}
            <motion.a href="tel:0981857268" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#D4A96A] py-3 text-sm font-semibold text-[#2C1A0E]">
              📞 โทรเลย: 098-185-7268
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-gradient-to-r from-[#D4A96A] via-[#E8C07A] to-[#A0714F]" />
  );
}

// ─── Course Cards ─────────────────────────────────────────────
const courseCards = [
  {
    title: "นวดไทยเพื่อสุขภาพ",
    hours: "150 ชั่วโมง",
    tag: "หลักสูตรหลัก",
    image: images.courseThai,
    imageAlt: "การฝึกนวดไทย",
    color: "from-[#5C3D2E]/80",
    details: [
      "ท่านวดไทยมาตรฐาน & การจัดท่าที่ถูกต้อง",
      "กดจุดและการยืดเหยียดอย่างปลอดภัย",
      "ฝึกงานจริงในร้านนวดของสถาบัน",
      "ใบรับรองมาตรฐานวิชาชีพ",
    ],
    best: false,
  },
  {
    title: "นวดเท้าเพื่อสุขภาพ",
    hours: "เฉพาะทาง",
    tag: "ยอดนิยม",
    image: images.courseFoot,
    imageAlt: "การฝึกนวดเท้า",
    color: "from-[#3D2A1E]/80",
    details: [
      "เทคนิคการนวดเท้าและกดจุดฝ่าเท้า",
      "จัดท่าทางเพื่อลดการบาดเจ็บระยะยาว",
      "คู่มือแนวทางดูแลเท้าและบริการลูกค้า",
      "ใบรับรองมาตรฐานวิชาชีพ",
    ],
    best: false,
  },
  {
    title: "นวดน้ำมันอโรมา",
    hours: "ผ่อนคลายเชิงลึก",
    tag: "พรีเมี่ยม",
    image: images.courseAroma,
    imageAlt: "การนวดน้ำมัน",
    color: "from-[#4A3020]/80",
    details: [
      "พื้นฐานนวดน้ำมันและจังหวะการไหลของมือ",
      "การเลือกใช้น้ำมันอย่างถูกวิธี",
      "จัดชุดอุปกรณ์และมาตรฐานบริการ",
      "ใบรับรองมาตรฐานวิชาชีพ",
    ],
    best: false,
  },
  {
    title: "แพ็กเกจครบ 3 หลักสูตร",
    hours: "สุดคุ้ม",
    tag: "⭐ แนะนำ",
    image: images.courseHerbal,
    imageAlt: "แพ็กเกจครบชุด",
    color: "from-[#8B5E3C]/80",
    details: [
      "นวดไทย + นวดเท้า + นวดน้ำมัน ครบ",
      "ที่ปรึกษาเส้นทางงานในไทยและต่างประเทศ",
      "ใบรับรองครบทุกหลักสูตร",
      "ชุดคำแนะนำเริ่มต้นอาชีพมืออาชีพ",
    ],
    best: true,
  },
];

// ─── Testimonials ─────────────────────────────────────────────
const testimonials = [
  {
    name: "คุณสมหญิง วิไล",
    role: "ทำงานอยู่ออสเตรเลีย 3 ปี",
    text: "จากที่ไม่เคยนวดเป็นเลย มาเรียนที่นี่แค่ 3 เดือน ปัจจุบันทำงานในสปาที่ซิดนีย์ รายได้ดีมาก ขอบคุณครูมากๆ ค่ะ",
    avatar: "ส",
    stars: 5,
  },
  {
    name: "คุณณัฐพล ศรีสุวรรณ",
    role: "เจ้าของร้านนวด 2 สาขาในโคราช",
    text: "เรียนจบแล้วได้ทั้งทักษะและ Connection สามารถเปิดร้านได้เลยโดยมีครูให้คำปรึกษาตลอด ดีที่สุดในโคราชครับ",
    avatar: "ณ",
    stars: 5,
  },
  {
    name: "คุณพิมพ์ใจ ดวงดี",
    role: "ทำงานในโรงแรม 5 ดาว กรุงเทพ",
    text: "ครูสอนละเอียดและใส่ใจมากค่ะ ได้ฝึกงานจริงในร้านนวดของสถาบัน ทำให้มีความมั่นใจเมื่อออกไปทำงานจริง",
    avatar: "พ",
    stars: 5,
  },
];

// ─── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const exp = useCountUp(25, "+");
  const branches = useCountUp(5);
  const courses = useCountUp(3);
  const abroad = useCountUp(12);

  return (
    <div className="min-h-screen text-[#F0E8DC] font-sans overflow-x-hidden" style={{ background: "#0F0906" }}>
      <style>{`
        :root {
          --gold: #D4A96A;
          --gold-light: #E8C07A;
          --gold-dark: #A0714F;
          --brown-deep: #2C1A0E;
          --brown-mid: #5C3D2E;
          --brown-light: #8C6B50;
          --cream: #F0E8DC;
          --cream-dim: #C4B49E;
          --bg: #0F0906;
          --bg-card: #1A0E07;
          --bg-surface: #221508;
        }
        html { scroll-behavior: smooth; }
        body { font-family: 'Noto Serif Thai', 'Sarabun', system-ui, sans-serif; background: var(--bg); }
        .font-display { font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif; }
        .font-body { font-family: 'Sarabun', system-ui, sans-serif; }
        .text-gold { color: var(--gold); }
        .bg-gold { background: var(--gold); }
        .border-gold { border-color: var(--gold); }
        .grain::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.35;
          mix-blend-mode: overlay;
        }
        .shimmer {
          background: linear-gradient(105deg, transparent 40%, rgba(212,169,106,0.15) 50%, transparent 60%);
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .glow-gold { box-shadow: 0 0 40px rgba(212,169,106,0.15), 0 0 80px rgba(212,169,106,0.06); }
        .section-divider {
          background: linear-gradient(90deg, transparent, rgba(212,169,106,0.3), rgba(212,169,106,0.6), rgba(212,169,106,0.3), transparent);
          height: 1px;
        }
        .star { color: #D4A96A; }
        ::selection { background: rgba(212,169,106,0.3); color: #F0E8DC; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0F0906; }
        ::-webkit-scrollbar-thumb { background: #5C3D2E; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #D4A96A; }
      `}</style>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Sarabun:wght@300;400;500;600;700&family=Noto+Serif+Thai:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      <ScrollProgress />
      <SiteHeader />

      {/* ══════════════════════════════════════════
          🔶 HERO
      ══════════════════════════════════════════ */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grain">
        {/* BG Image */}
        <div className="absolute inset-0">
          <img src={images.ambiance} alt="" aria-hidden className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F0906] via-[#0F0906]/80 to-[#2C1A0E]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_50%,rgba(212,169,106,0.07),transparent)]" />
        </div>

        {/* Animated circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div key={i}
              animate={{ scale: [1, 1.15, 1], opacity: [0.04, 0.08, 0.04] }}
              transition={{ duration: 6 + i * 2, repeat: Infinity, delay: i * 1.5, ease: "easeInOut" }}
              className="absolute rounded-full border border-[#D4A96A]"
              style={{
                width: `${300 + i * 200}px`, height: `${300 + i * 200}px`,
                right: `-${50 + i * 60}px`, top: `${20 + i * 5}%`,
                transform: "translate(50%, -50%)",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-7">
              <motion.div variants={staggerItem} className="inline-flex items-center gap-2.5">
                <div className="h-px w-8 bg-[#D4A96A]" />
                <span className="text-[#D4A96A] text-xs tracking-[0.3em] uppercase font-medium">โคราช · ประสบการณ์ 25+ ปี</span>
              </motion.div>

              <motion.h1 variants={staggerItem} className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] text-white font-light">
                เปิดโอกาสใหม่<br />
                <span className="text-[#D4A96A]">ให้ชีวิต…</span>
              </motion.h1>

              <motion.p variants={staggerItem} className="text-lg sm:text-xl text-[#D4A96A]/80 font-light tracking-wide">
                อาชีพพนักงานนวด · ใช้ได้ทั้งในไทยและต่างประเทศ
              </motion.p>

              <motion.p variants={staggerItem} className="text-[#C4B49E] text-base leading-relaxed max-w-md font-body">
                ในยุคที่ผู้คนให้ความสำคัญกับสุขภาพมากขึ้น อาชีพนวดจึงไม่ใช่แค่งานบริการธรรมดาอีกต่อไป เราเปิดสอนโดยมืออาชีพที่มีประสบการณ์และเครือข่ายระดับนานาชาติ
              </motion.p>

              <motion.div variants={staggerItem} className="flex flex-wrap gap-4 pt-2">
                <a href="#courses"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4A96A] px-8 py-3.5 text-sm font-semibold text-[#2C1A0E] hover:bg-[#E8C07A] transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A96A]/25 active:scale-95">
                  ดูหลักสูตรทั้งหมด
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
                <a href="tel:0981857268"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4A96A]/30 px-8 py-3.5 text-sm font-medium text-[#D4A96A] hover:bg-[#D4A96A]/10 transition-all duration-300">
                  โทรสอบถามฟรี
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-5 pt-4">
                {[
                  { icon: "🏆", label: "รางวัลการันตี" },
                  { icon: "👩‍🎓", label: "นักเรียนกว่า 500+ คน" },
                  { icon: "🌏", label: "ทำงานต่างประเทศได้" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-2">
                    <span className="text-lg">{b.icon}</span>
                    <span className="text-xs text-[#C4B49E] tracking-wide">{b.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right - Images */}
            <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }} className="relative hidden lg:block">
              <Lotus className="absolute -top-16 -left-12 w-64 h-64 pointer-events-none" />

              <div className="relative">
                <ImageFrame src={images.heroWelcome} alt="ยินดีต้อนรับ" priority
                  className="aspect-[3/4] max-h-[560px] rounded-3xl ring-1 ring-[#D4A96A]/15 glow-gold"
                  overlay={
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="rounded-2xl bg-[#0F0906]/75 backdrop-blur-md border border-[#D4A96A]/15 px-5 py-4">
                        <p className="text-[#D4A96A] text-xs tracking-widest uppercase mb-1">โรงเรียนฐิติพันธุ์</p>
                        <p className="text-white text-sm font-medium">เรียนรู้จากมืออาชีพ ฝึกงานจริง</p>
                      </div>
                    </div>
                  } />

                {/* Float card */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.7 }}
                  className="absolute -bottom-8 -left-10 w-48 rounded-2xl overflow-hidden ring-2 ring-[#0F0906] shadow-2xl">
                  <ImageFrame src={images.heroTraining} alt="การฝึก" className="aspect-square" />
                </motion.div>

                {/* Stats float */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.7 }}
                  className="absolute top-8 -right-8 bg-[#1A0E07]/90 backdrop-blur-md border border-[#D4A96A]/20 rounded-2xl px-5 py-4 text-center glow-gold">
                  <p className="font-display text-4xl text-[#D4A96A] font-light">25+</p>
                  <p className="text-xs text-[#C4B49E] mt-1">ปีประสบการณ์</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] text-[#D4A96A]/50 tracking-[0.3em] uppercase">เลื่อนดู</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-[#D4A96A]/50 to-transparent" />
        </motion.div>
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* ══════════════════════════════════════════
          🔶 WHY LEARN
      ══════════════════════════════════════════ */}
      <motion.section id="why" variants={fadeUp} initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} className="py-24 sm:py-32 relative overflow-hidden" style={{ background: "#120A04" }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(212,169,106,0.04),transparent)]" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-16">
            <motion.p variants={staggerItem} className="text-[#D4A96A] text-xs tracking-[0.3em] uppercase mb-4">เหตุผลที่ควรเรียน</motion.p>
            <motion.h2 variants={staggerItem} className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-5">
              ทำไม "อาชีพนวด" ถึงน่าเรียน<br />
              <span className="text-[#D4A96A]">ในปัจจุบัน?</span>
            </motion.h2>
            <motion.p variants={staggerItem} className="text-[#C4B49E] font-body leading-relaxed">
              สายงานสปาและสุขภาพเติบโตต่อเนื่อง รองรับตลาดงานทั้งในและต่างประเทศ
            </motion.p>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
            className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🌍", number: "80+", label: "ประเทศที่ต้องการนักนวด", title: "ความต้องการสูง", desc: "สายงานสปาและสุขภาพเป็นที่ต้องการทั่วโลก โดยเฉพาะออสเตรเลีย ยุโรป และตะวันออกกลาง" },
              { icon: "💼", number: "3x", label: "รายได้เทียบงานทั่วไป", title: "ต่อยอดอาชีพหลายทาง", desc: "ร้านนวด โรงแรม สปา หรือเปิดกิจการของตัวเอง รวมถึงงานนอกสถานที่" },
              { icon: "💰", number: "∞", label: "โอกาสเติบโต", title: "สร้างรายได้มั่นคง", desc: "มีโอกาสสร้างรายได้จากค่าจ้าง ทิป และรายได้ส่วนตัวในระยะยาว" },
              { icon: "🤝", number: "100%", label: "ฝึกงานจริง", title: "ช่วยดูแลและส่งต่อ", desc: "ได้ช่วยผ่อนคลายอาการปวดเมื่อย ลดความเครียด สร้างความสุขให้ผู้อื่น" },
            ].map((card, i) => (
              <motion.div key={card.title} variants={staggerItem}
                whileHover={{ y: -8, borderColor: "rgba(212,169,106,0.4)" }}
                className="group relative bg-[#1A0E07] rounded-3xl border border-[#D4A96A]/10 p-7 overflow-hidden transition-all duration-300 cursor-default">
                <div className="absolute inset-0 bg-gradient-to-br from-[#D4A96A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="text-3xl mb-5">{card.icon}</div>
                  <div className="mb-4">
                    <span className="font-display text-3xl text-[#D4A96A] font-light">{card.number}</span>
                    <p className="text-[10px] text-[#D4A96A]/60 tracking-wide mt-0.5">{card.label}</p>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2">{card.title}</h3>
                  <p className="text-[#C4B49E] text-xs leading-relaxed font-body">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════
          🔶 STRENGTHS
      ══════════════════════════════════════════ */}
      <motion.section id="strengths" variants={fadeUp} initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} className="py-24 sm:py-32 relative overflow-hidden grain" style={{ background: "#0F0906" }}>

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-8">
              <div>
                <motion.p variants={staggerItem} className="text-[#D4A96A] text-xs tracking-[0.3em] uppercase mb-4">จุดเด่น</motion.p>
                <motion.h2 variants={staggerItem} className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
                  ทำไมต้องเลือก<br />
                  <span className="text-[#D4A96A]">โรงเรียนฐิติพันธุ์</span>
                </motion.h2>
              </div>

              <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
                {[
                  { icon: "👩‍🏫", title: "ครูผู้สอนประสบการณ์กว่า 25 ปี", desc: "เรียนรู้จากผู้เชี่ยวชาญที่ผ่านงานจริงมาอย่างยาวนาน" },
                  { icon: "🏪", title: "ผู้บริหารมีร้านนวด 5 สาขาในโคราช", desc: "โพธิ์ มาสซาจโคราช — มาตรฐานจริง ไม่ใช่แค่ทฤษฎี" },
                  { icon: "🏆", title: "รางวัลการันตีคุณภาพ", desc: "Wellness Center & นวดไทยพรีเมี่ยม รับรองโดยหน่วยงานที่เชื่อถือได้" },
                  { icon: "💪", title: "ฝึกงานจริงในร้านนวดของสถาบัน", desc: "ไม่ใช่แค่ฝึกกันเอง แต่ได้สัมผัสลูกค้าจริง ในสภาพแวดล้อมจริง" },
                  { icon: "✈️", title: "ที่ปรึกษาต่างประเทศ 12 ปี ออสเตรเลีย", desc: "มีเส้นทางให้คุณไปทำงานต่างประเทศจริง ไม่ใช่แค่พูด" },
                ].map((item, i) => (
                  <motion.div key={item.title} variants={staggerItem}
                    whileHover={{ x: 8, borderColor: "rgba(212,169,106,0.3)" }}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-[#D4A96A]/10 bg-[#1A0E07] transition-all duration-300 group cursor-default">
                    <div className="text-2xl shrink-0 mt-0.5 group-hover:scale-110 transition-transform">{item.icon}</div>
                    <div>
                      <p className="text-white text-sm font-semibold mb-1">{item.title}</p>
                      <p className="text-[#C4B49E] text-xs leading-relaxed font-body">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right */}
            <div className="space-y-6">
              {/* Stats grid */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="relative bg-[#1A0E07] rounded-3xl border border-[#D4A96A]/15 p-8 overflow-hidden glow-gold">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <img src={images.brandBodhi} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[#1A0E07]/80" />
                </div>
                <div className="relative z-10">
                  <p className="text-[#D4A96A] text-xs tracking-widest uppercase mb-2">ตัวเลขจริง · ไม่ได้แต่ง</p>
                  <h3 className="font-display text-2xl text-white font-light mb-6">สะท้อนประสบการณ์จริง</h3>
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { ref: exp.ref, inViewRef: exp.inViewRef, init: "0+", label: "ปีประสบการณ์การสอน" },
                      { ref: branches.ref, inViewRef: branches.inViewRef, init: "0", label: "สาขาร้านนวด" },
                      { ref: courses.ref, inViewRef: courses.inViewRef, init: "0", label: "หลักสูตรที่เปิดสอน" },
                      { ref: abroad.ref, inViewRef: abroad.inViewRef, init: "0", label: "ปีประสบการณ์ต่างประเทศ" },
                    ].map((stat, i) => (
                      <div key={i} ref={stat.inViewRef} className="text-center">
                        <div className="relative inline-block">
                          <span ref={stat.ref} className="font-display text-4xl sm:text-5xl text-[#D4A96A] font-light">{stat.init}</span>
                        </div>
                        <p className="text-[#C4B49E] text-xs mt-2 font-body">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Image */}
              <ImageFrame src={images.schoolWelcome} alt="บรรยากาศโรงเรียน"
                className="aspect-video rounded-3xl ring-1 ring-[#D4A96A]/10"
                overlay={
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-white text-sm font-medium">บรรยากาศการเรียนการสอน</p>
                    <p className="text-[#C4B49E] text-xs">สภาพแวดล้อมจริง · เรียนได้ทุกวัน</p>
                  </div>
                } />
            </div>
          </div>
        </div>
      </motion.section>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════
          🔶 COURSES
      ══════════════════════════════════════════ */}
      <motion.section id="courses" variants={fadeUp} initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} className="py-24 sm:py-32 relative" style={{ background: "#120A04" }}>

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[#D4A96A] text-xs tracking-[0.3em] uppercase mb-4">หลักสูตร</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-5">
              เลือกเรียนตาม<span className="text-[#D4A96A]">เป้าหมายของคุณ</span>
            </h2>
            <p className="text-[#C4B49E] font-body leading-relaxed">ทุกหลักสูตรสอนอย่างใกล้ชิด ฝึกปฏิบัติจริง และมีใบรับรองมาตรฐานวิชาชีพ</p>
          </div>

          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {courseCards.map((course) => (
              <motion.div key={course.title} variants={staggerItem}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-500 ${course.best ? "border-[#D4A96A]/50 shadow-2xl shadow-[#D4A96A]/10" : "border-[#D4A96A]/10 hover:border-[#D4A96A]/25"}`}
                style={{ background: "#1A0E07" }}>

                {course.best && (
                  <div className="absolute top-4 right-4 z-20">
                    <span className="rounded-full bg-[#D4A96A] text-[#2C1A0E] text-[10px] px-3 py-1 font-bold tracking-wider uppercase">
                      ⭐ คุ้มที่สุด
                    </span>
                  </div>
                )}

                <div className="relative h-48 overflow-hidden">
                  <img src={course.image} alt={course.imageAlt} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${course.color} to-transparent`} />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] tracking-widest uppercase text-[#D4A96A]/80 bg-[#0F0906]/60 rounded-full px-3 py-1 backdrop-blur-sm">
                      {course.tag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-6 gap-4">
                  <div>
                    <h3 className="font-display text-xl text-white font-medium mb-1">{course.title}</h3>
                    <p className="text-[#D4A96A]/70 text-xs tracking-wide uppercase">{course.hours}</p>
                  </div>

                  <ul className="space-y-2.5 flex-1">
                    {course.details.map((d) => (
                      <li key={d} className="flex gap-3 items-start">
                        <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-[#D4A96A]/60" />
                        <span className="text-[#C4B49E] text-xs leading-relaxed font-body">{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-[#D4A96A]/10">
                    <a href="#contact"
                      className={`w-full flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all duration-300 ${course.best
                        ? "bg-[#D4A96A] text-[#2C1A0E] hover:bg-[#E8C07A]"
                        : "border border-[#D4A96A]/30 text-[#D4A96A] hover:bg-[#D4A96A]/10"}`}>
                      สอบถามราคา
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════
          🔶 WHO IS THIS FOR
      ══════════════════════════════════════════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden" style={{ background: "#0F0906" }}>
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
          <img src={images.heroTraining} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F0906] to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
            <motion.p variants={staggerItem} className="text-[#D4A96A] text-xs tracking-[0.3em] uppercase mb-4">เหมาะสำหรับ</motion.p>
            <motion.h2 variants={staggerItem} className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-12 max-w-xl">
              หลักสูตรนี้<span className="text-[#D4A96A]">เหมาะสำหรับ…</span>
            </motion.h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
              {[
                { icon: "🎯", text: "ผู้ต้องการมีอาชีพมั่นคงและรายได้ดี" },
                { icon: "🏪", text: "ผู้ที่อยากเปิดร้านนวดของตัวเอง" },
                { icon: "🌏", text: "ผู้ที่อยากทำงานทั้งในไทยและต่างประเทศ" },
                { icon: "🆕", text: "ผู้ที่ไม่มีพื้นฐานมาก่อน ก็เรียนได้" },
                { icon: "👨‍👩‍👧", text: "เรียนได้ทุกเพศ ทุกวัย ทุกอาชีพ" },
                { icon: "⚡", text: "ผู้ที่ต้องการเพิ่มทักษะและรายได้เสริม" },
              ].map((item, i) => (
                <motion.div key={i} variants={staggerItem}
                  whileHover={{ scale: 1.03, borderColor: "rgba(212,169,106,0.4)" }}
                  className="flex items-center gap-4 p-5 rounded-2xl border border-[#D4A96A]/10 bg-[#1A0E07] transition-all duration-300 cursor-default">
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <p className="text-[#C4B49E] text-sm font-body">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════
          🔶 GALLERY / ATMOSPHERE
      ══════════════════════════════════════════ */}
      <motion.section id="gallery" variants={fadeUp} initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} className="py-24 sm:py-32" style={{ background: "#120A04" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-[#D4A96A] text-xs tracking-[0.3em] uppercase mb-4">บรรยากาศและภาพรวม</p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white">
              ชมบรรยากาศ<span className="text-[#D4A96A]">สถาบัน</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { src: images.courseThai, alt: "นวดไทย", span: "col-span-2 row-span-2", aspect: "aspect-square" },
              { src: images.courseAroma, alt: "นวดน้ำมัน", span: "", aspect: "aspect-square" },
              { src: images.courseFoot, alt: "นวดเท้า", span: "", aspect: "aspect-square" },
              { src: images.courseHerbal, alt: "สมุนไพร", span: "", aspect: "aspect-square" },
              { src: images.ambiance, alt: "บรรยากาศ", span: "", aspect: "aspect-square" },
            ].map((img, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.03, zIndex: 10 }}
                className={`relative overflow-hidden rounded-2xl group ${img.span} ${img.aspect} cursor-pointer`}>
                <img src={img.src} alt={img.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0906]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="absolute bottom-3 left-3 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">{img.alt}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════
          🔶 TESTIMONIALS
      ══════════════════════════════════════════ */}
      <motion.section variants={fadeUp} initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} className="py-24 sm:py-32 relative overflow-hidden" style={{ background: "#0F0906" }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(212,169,106,0.03),transparent)]" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="text-center mb-12">
            <p className="text-[#D4A96A] text-xs tracking-[0.3em] uppercase mb-4">เสียงจากศิษย์เก่า</p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white">
              ผลลัพธ์จาก<span className="text-[#D4A96A]">นักเรียนจริง</span>
            </h2>
          </div>

          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={staggerItem}
                whileHover={{ y: -6, borderColor: "rgba(212,169,106,0.3)" }}
                className="bg-[#1A0E07] rounded-3xl border border-[#D4A96A]/10 p-7 space-y-4 transition-all duration-300 cursor-default">
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, j) => (
                    <span key={j} className="star text-sm">★</span>
                  ))}
                </div>
                <p className="text-[#C4B49E] text-sm leading-relaxed font-body italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-[#D4A96A]/10">
                  <div className="w-10 h-10 rounded-full bg-[#D4A96A]/20 border border-[#D4A96A]/30 flex items-center justify-center font-display text-[#D4A96A] text-lg">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-[#D4A96A]/60 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════
          🔶 CONTACT
      ══════════════════════════════════════════ */}
      <motion.section id="contact" variants={fadeUp} initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} className="py-24 sm:py-32 relative grain" style={{ background: "#120A04" }}>

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="space-y-8">
              <div>
                <p className="text-[#D4A96A] text-xs tracking-[0.3em] uppercase mb-4">ติดต่อสอบถาม</p>
                <h2 className="font-display text-3xl sm:text-4xl font-light text-white mb-3">
                  พร้อมเริ่มต้น<br /><span className="text-[#D4A96A]">อนาคตใหม่?</span>
                </h2>
                <p className="text-[#C4B49E] font-body">ติดต่อเราได้ตลอดเวลา ทีมงานยินดีให้คำปรึกษาฟรีโดยไม่มีข้อผูกมัด</p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: "📞", label: "โทรศัพท์ & Line", value: "098-185-7268", href: "tel:0981857268", cta: "โทรเลย" },
                  { icon: "📍", label: "ที่ตั้ง", value: "โซนหลังเดอะมอลล์โคราช", href: "#", cta: "ดูแผนที่" },
                  { icon: "🕐", label: "เวลาทำการ", value: "จันทร์–อาทิตย์ 09:00–18:00", href: "#", cta: null },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 p-5 rounded-2xl border border-[#D4A96A]/10 bg-[#1A0E07]">
                    <span className="text-2xl shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#D4A96A]/60 text-xs tracking-wide uppercase mb-0.5">{item.label}</p>
                      <p className="text-white text-sm font-medium truncate">{item.value}</p>
                    </div>
                    {item.cta && (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                        className="shrink-0 text-xs text-[#D4A96A] border border-[#D4A96A]/30 rounded-full px-4 py-1.5 hover:bg-[#D4A96A]/10 transition-colors">
                        {item.cta}
                      </a>
                    )}
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} href="tel:0981857268"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-[#D4A96A] px-7 py-3.5 text-sm font-semibold text-[#2C1A0E] hover:bg-[#E8C07A] transition-all hover:shadow-xl hover:shadow-[#D4A96A]/20">
                  📞 โทรเลย
                </motion.a>
                <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  href="https://line.me/ti/p/~0981857268" target="_blank" rel="noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full border border-[#D4A96A]/30 px-7 py-3.5 text-sm font-medium text-[#D4A96A] hover:bg-[#D4A96A]/10 transition-all">
                  💬 Line
                </motion.a>
              </div>
            </motion.div>

            {/* Right — Map placeholder + Quick form */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="space-y-5">

              {/* Map placeholder */}
              <div className="bg-[#1A0E07] rounded-3xl border border-[#D4A96A]/15 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10px] text-[#D4A96A]/60 tracking-widest uppercase">แผนที่</p>
                    <p className="text-white text-sm font-medium">โซนหลังเดอะมอลล์โคราช</p>
                  </div>
                  <span className="text-[10px] bg-[#D4A96A]/10 text-[#D4A96A] px-3 py-1 rounded-full border border-[#D4A96A]/20">
                    แผนที่
                  </span>
                </div>
                <div className="h-52 rounded-2xl bg-gradient-to-br from-[#2C1A0E]/40 via-[#1A0E07] to-[#2C1A0E]/20 border border-dashed border-[#D4A96A]/15 flex flex-col items-center justify-center gap-3">
                  <div className="text-3xl">🗺️</div>
                  <p className="text-[#C4B49E] text-sm text-center font-body">
                    ใส่ Google Maps iFrame ที่นี่<br />
                    <span className="text-[#D4A96A]/50 text-xs">แทนที่ด้วยลิงก์ตำแหน่งจริง</span>
                  </p>
                  <a href="https://maps.google.com" target="_blank" rel="noreferrer"
                    className="text-xs text-[#D4A96A] border border-[#D4A96A]/25 rounded-full px-4 py-1.5 hover:bg-[#D4A96A]/10 transition-colors">
                    เปิด Google Maps →
                  </a>
                </div>
              </div>

              {/* Quick inquiry */}
              <div className="bg-[#1A0E07] rounded-3xl border border-[#D4A96A]/15 p-6">
                <p className="text-[#D4A96A] text-xs tracking-widest uppercase mb-4">ฝากข้อความ</p>
                <QuickForm />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ══════════════════════════════════════════
          🔶 CTA BANNER
      ══════════════════════════════════════════ */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#2C1A0E" }}>
        <div className="absolute inset-0">
          <img src={images.brandBodhi} alt="" className="h-full w-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C1A0E] via-[#2C1A0E]/90 to-[#2C1A0E]" />
        </div>
        <Lotus className="absolute right-0 top-0 w-80 h-80 opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-6">
            <p className="text-[#D4A96A] text-xs tracking-[0.4em] uppercase">อนาคตที่ดีเริ่มต้นจากการตัดสินใจ</p>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-white">
              พร้อมเปลี่ยนชีวิต<br />
              <span className="text-[#D4A96A]">เพียงก้าวแรก</span>
            </h2>
            <p className="text-[#C4B49E] max-w-md mx-auto font-body">
              โทรหาเราวันนี้ รับคำปรึกษาฟรี ไม่มีข้อผูกมัด
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href="tel:0981857268"
                className="inline-flex items-center gap-3 rounded-full bg-[#D4A96A] px-9 py-4 text-base font-bold text-[#2C1A0E] hover:bg-[#E8C07A] transition-all shadow-2xl shadow-[#D4A96A]/20">
                📞 โทร 098-185-7268
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          🔶 FOOTER
      ══════════════════════════════════════════ */}
      <footer style={{ background: "#0A0603" }} className="border-t border-[#D4A96A]/10 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-10 border-b border-[#D4A96A]/10">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <img src={images.logo} alt="โลโก้"
                  className="h-14 w-14 rounded-2xl object-cover ring-1 ring-[#D4A96A]/20 shrink-0" />
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">โรงเรียนฐิติพันธุ์สอนนวดไทยสปา</p>
                  <p className="text-[#D4A96A]/50 text-xs mt-1">Thitipun Thai Spa Massage School</p>
                  <p className="text-[#D4A96A]/50 text-xs">โพธิ์ มาสซาจโคราช</p>
                </div>
              </div>
              <p className="text-[#C4B49E]/60 text-xs font-body leading-relaxed">
                อนาคตที่ดีเริ่มต้นจากการกล้าตัดสินใจเพียงครั้งเดียว
              </p>
            </div>

            {/* Nav */}
            <div>
              <p className="text-[#D4A96A] text-xs tracking-widest uppercase mb-4">เมนู</p>
              <div className="space-y-2.5">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href}
                    className="block text-sm text-[#C4B49E]/60 hover:text-[#D4A96A] transition-colors font-body">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[#D4A96A] text-xs tracking-widest uppercase mb-4">ติดต่อ</p>
              <div className="space-y-3">
                <a href="tel:0981857268" className="flex items-center gap-2 text-sm text-[#C4B49E] hover:text-[#D4A96A] transition-colors font-body">
                  <span>📞</span> 098-185-7268
                </a>
                <p className="flex items-center gap-2 text-sm text-[#C4B49E]/60 font-body">
                  <span>📍</span> หลังเดอะมอลล์โคราช
                </p>
                <p className="flex items-center gap-2 text-sm text-[#C4B49E]/60 font-body">
                  <span>🕐</span> จ–อา 09:00–18:00
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C4B49E]/40 font-body">
            <p>© {new Date().getFullYear()} Thitipun Thai Spa Massage School. All rights reserved.</p>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A96A]/60 animate-pulse" />
              <span>ยินดีให้คำปรึกษาฟรีทุกวัน</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Quick Form ───────────────────────────────────────────────
function QuickForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", course: "" });

  if (sent) return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
      <div className="text-4xl mb-3">✅</div>
      <p className="text-white font-semibold mb-1">ส่งข้อมูลเรียบร้อย</p>
      <p className="text-[#C4B49E] text-sm font-body">เจ้าหน้าที่จะติดต่อกลับเร็วๆ นี้</p>
    </motion.div>
  );

  return (
    <div className="space-y-3">
      <input type="text" placeholder="ชื่อ-นามสกุล" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full bg-[#0F0906] border border-[#D4A96A]/15 rounded-xl px-4 py-3 text-sm text-white placeholder-[#C4B49E]/40 focus:outline-none focus:border-[#D4A96A]/40 transition-colors font-body" />
      <input type="tel" placeholder="เบอร์โทรศัพท์" value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        className="w-full bg-[#0F0906] border border-[#D4A96A]/15 rounded-xl px-4 py-3 text-sm text-white placeholder-[#C4B49E]/40 focus:outline-none focus:border-[#D4A96A]/40 transition-colors font-body" />
      <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}
        className="w-full bg-[#0F0906] border border-[#D4A96A]/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4A96A]/40 transition-colors font-body appearance-none">
        <option value="" style={{ background: "#0F0906" }}>สนใจหลักสูตรใด?</option>
        <option value="thai" style={{ background: "#0F0906" }}>นวดไทยเพื่อสุขภาพ</option>
        <option value="foot" style={{ background: "#0F0906" }}>นวดเท้าเพื่อสุขภาพ</option>
        <option value="aroma" style={{ background: "#0F0906" }}>นวดน้ำมันอโรมา</option>
        <option value="package" style={{ background: "#0F0906" }}>แพ็กเกจครบ 3 หลักสูตร</option>
      </select>
      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
        onClick={() => { if (form.name && form.phone) setSent(true); }}
        className="w-full rounded-xl bg-[#D4A96A] py-3.5 text-sm font-bold text-[#2C1A0E] hover:bg-[#E8C07A] transition-colors">
        ส่งข้อมูล →
      </motion.button>
      <p className="text-center text-[10px] text-[#C4B49E]/40 font-body">ข้อมูลของคุณจะถูกเก็บเป็นความลับ</p>
    </div>
  );
}