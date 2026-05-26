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
  useMotionTemplate,
  MotionValue,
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

// ─── Motion Variants ─────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};
const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};
const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0 } },
};
const staggerItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};
const staggerItemX: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};
const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

// ─── Magnetic Button ─────────────────────────────────────────
function MagneticButton({ children, className, href, onClick }:
  { children: ReactNode; className?: string; href?: string; onClick?: () => void }) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  };
  const handleMouseLeave = () => {
    animate(x, 0, { type: "spring", stiffness: 300, damping: 20 });
    animate(y, 0, { type: "spring", stiffness: 300, damping: 20 });
  };

  const Tag = href ? motion.a : motion.button;
  return (
    <Tag
      ref={ref as any}
      href={href}
      onClick={onClick}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={className}
    >
      {children}
    </Tag>
  );
}

// ─── CountUp ─────────────────────────────────────────────────
function useCountUp(target: number, suffix = "") {
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const inViewRef = useRef(null);
  const isInView = useInView(inViewRef, { once: true, amount: 0.2 });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.floor(v));
  useEffect(() => {
    if (isInView) { const c = animate(mv, target, { duration: 2.2, ease: "easeOut" }); return c.stop; }
  }, [isInView, mv, target]);
  useEffect(() => {
    const u = rounded.on("change", (v) => { if (spanRef.current) spanRef.current.textContent = `${v}${suffix}`; });
    return u;
  }, [rounded, suffix]);
  return { ref: spanRef, inViewRef };
}

// ─── Parallax ─────────────────────────────────────────────────
function useParallax(scrollY: MotionValue<number>, factor: number) {
  return useTransform(scrollY, [0, 1000], [0, factor * 1000]);
}

// ─── Lotus SVG ───────────────────────────────────────────────
function Lotus({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-25">
        {[
          { d: "M100 15C88 34 76 55 73 77C69 101 80 123 100 135C120 123 131 101 127 77C124 55 112 34 100 15Z", delay: 0 },
          { d: "M59 45C57 64 57 83 63 98C71 117 86 130 100 135C113 130 129 117 137 98C143 83 143 64 141 45C125 46 114 50 100 58C86 50 75 46 59 45Z", delay: 0.4 },
          { d: "M43 92C49 111 60 127 74 136C82 141 91 144 100 145C109 144 118 141 126 136C140 127 151 111 157 92C141 92 126 95 113 101C108 104 103 107 100 110C97 107 92 104 87 101C74 95 59 92 43 92Z", delay: 0.8 },
        ].map((p, i) => (
          <motion.path key={i} d={p.d} stroke="#D4A96A" strokeWidth="1" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, ease: "easeInOut", delay: p.delay }}
          />
        ))}
      </svg>
    </div>
  );
}

// ─── Section Label ────────────────────────────────────────────
function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={staggerItem} className="inline-flex items-center gap-3 mb-5">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-8 bg-[#D4A96A] origin-left"
      />
      <span className="text-[#D4A96A] text-[10px] sm:text-xs tracking-[0.3em] uppercase font-medium">{children}</span>
    </motion.div>
  );
}

// ─── ImageFrame ──────────────────────────────────────────────
function ImageFrame({ src, alt, className = "", imgClassName = "object-cover", overlay, priority = false }:
  { src: string; alt: string; className?: string; imgClassName?: string; overlay?: ReactNode; priority?: boolean }) {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={`relative overflow-hidden group ${className}`}
    >
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async"
        className={`h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${imgClassName}`} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/50 via-transparent to-transparent" />
      {overlay}
    </motion.div>
  );
}

// ─── Animated Line Divider ─────────────────────────────────────
function LineDivider() {
  return (
    <div className="relative h-px overflow-hidden">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="origin-left h-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(212,169,106,0.4), rgba(212,169,106,0.7), rgba(212,169,106,0.4), transparent)" }}
      />
    </div>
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
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#1A0E07]/95 backdrop-blur-xl shadow-xl shadow-[#2C1A0E]/30 border-b border-[#D4A96A]/10"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8 sm:py-4">
          <a href="#hero" className="flex items-center gap-3 group shrink-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="relative"
            >
              <img src={images.logo} alt="โลโก้"
                className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-2xl object-cover ring-1 ring-[#D4A96A]/30 group-hover:ring-[#D4A96A]/60 transition-all" />
            </motion.div>
            <div className="hidden sm:block">
              <p className="text-xs sm:text-sm font-semibold text-white leading-tight tracking-tight">โรงเรียนฐิติพันธุ์สอนนวดไทยสปา</p>
              <p className="text-[10px] sm:text-[11px] text-[#D4A96A]/70 tracking-wide">โพธิ์ มาสซาจโคราช</p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
                className="text-sm text-[#F0E8DC]/60 hover:text-[#D4A96A] transition-colors duration-200 tracking-wide relative group"
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-px bg-[#D4A96A] origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <MagneticButton
              href="tel:0981857268"
              className="hidden sm:flex items-center gap-2 rounded-full bg-[#D4A96A] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#2C1A0E] hover:bg-[#D4A96A]/90 transition-all hover:shadow-lg hover:shadow-[#D4A96A]/20"
            >
              <PhoneIcon />
              098-185-7268
            </MagneticButton>

            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.93 }}
              className="lg:hidden flex flex-col gap-[5px] p-2.5 rounded-xl text-white"
              aria-label="เมนู"
            >
              <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7 : 0 }} className="block w-5 h-0.5 bg-current" />
              <motion.span animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }} className="block w-3.5 h-0.5 bg-current" />
              <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7 : 0 }} className="block w-5 h-0.5 bg-current" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[60px] z-40 bg-[#1A0E07]/98 backdrop-blur-xl border-b border-[#D4A96A]/10 overflow-hidden"
          >
            <div className="py-4 px-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  className="flex items-center gap-3 py-3.5 text-[15px] text-[#F0E8DC]/70 hover:text-[#D4A96A] border-b border-[#D4A96A]/8 last:border-0 transition-colors"
                >
                  <span className="w-1 h-1 rounded-full bg-[#D4A96A]/40" />
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="tel:0981857268"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.4 }}
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#D4A96A] py-3.5 text-sm font-semibold text-[#2C1A0E]"
              >
                <PhoneIcon />
                โทรเลย: 098-185-7268
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Scroll Progress ──────────────────────────────────────────
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 35, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px]"
      style={{ scaleX, transformOrigin: "left", background: "linear-gradient(90deg, #D4A96A, #E8C07A, #A0714F)" } as any}
    />
  );
}

// ─── Icon Components ──────────────────────────────────────────
function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function ArrowRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill={filled ? "#D4A96A" : "none"} stroke="#D4A96A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

// ─── Course Data ──────────────────────────────────────────────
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
      "คู่มือดูแลเท้าและบริการลูกค้า",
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
    tag: "แนะนำ",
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

  const { scrollY } = useScroll();
  const heroBgY = useParallax(scrollY, -0.15);
  const heroY = useParallax(scrollY, -0.08);

  return (
    <div className="min-h-screen text-[#F0E8DC] font-sans overflow-x-hidden" style={{ background: "#0F0906" }}>
      <style>{`
        :root {
          --gold: #D4A96A;
          --gold-light: #E8C07A;
          --gold-dark: #A0714F;
          --brown-deep: #2C1A0E;
          --brown-mid: #5C3D2E;
          --cream: #F0E8DC;
          --cream-dim: #C4B49E;
          --bg: #0F0906;
          --bg-card: #1A0E07;
        }
        html { scroll-behavior: smooth; }
        body { font-family: 'Noto Serif Thai', 'Sarabun', system-ui, sans-serif; background: var(--bg); -webkit-tap-highlight-color: transparent; }
        .font-display { font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif; }
        .font-body { font-family: 'Sarabun', system-ui, sans-serif; }
        .grain::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.35;
          mix-blend-mode: overlay;
          z-index: 0;
        }
        ::selection { background: rgba(212,169,106,0.3); color: #F0E8DC; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0F0906; }
        ::-webkit-scrollbar-thumb { background: #5C3D2E; border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: #D4A96A; }
        @media (max-width: 640px) {
          .font-display { letter-spacing: -0.01em; }
        }
      `}</style>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Sarabun:wght@300;400;500;600;700&family=Noto+Serif+Thai:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      <ScrollProgress />
      <SiteHeader />

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grain">
        <motion.div className="absolute inset-0" style={{ y: heroBgY }}>
          <img src={images.ambiance} alt="" aria-hidden className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F0906] via-[#0F0906]/85 to-[#2C1A0E]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_50%,rgba(212,169,106,0.06),transparent)]" />
        </motion.div>

        {/* Animated circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.12 + i * 0.04, 1], opacity: [0.03, 0.07, 0.03] }}
              transition={{ duration: 7 + i * 2, repeat: Infinity, delay: i * 1.8, ease: "easeInOut" }}
              className="absolute rounded-full border border-[#D4A96A]"
              style={{
                width: `${280 + i * 180}px`, height: `${280 + i * 180}px`,
                right: `-${40 + i * 50}px`, top: `${18 + i * 5}%`,
                transform: "translate(50%, -50%)",
              }}
            />
          ))}
        </div>

        <motion.div style={{ y: heroY }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20 w-full">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left content */}
            <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 sm:space-y-7">
              <SectionLabel>โคราช · ประสบการณ์ 25+ ปี</SectionLabel>

              <motion.h1
                variants={staggerItem}
                className="font-display text-[2.4rem] sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] text-white font-light"
              >
                เปิดโอกาสใหม่<br />
                <motion.span
                  className="text-[#D4A96A] inline-block"
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  ให้ชีวิต…
                </motion.span>
              </motion.h1>

              <motion.p variants={staggerItem} className="text-base sm:text-lg lg:text-xl text-[#D4A96A]/80 font-light tracking-wide">
                อาชีพพนักงานนวด · ใช้ได้ทั้งในไทยและต่างประเทศ
              </motion.p>

              <motion.p variants={staggerItem} className="text-[#C4B49E] text-sm sm:text-base leading-relaxed max-w-md font-body">
                ในยุคที่ผู้คนให้ความสำคัญกับสุขภาพมากขึ้น อาชีพนวดจึงไม่ใช่แค่งานบริการธรรมดาอีกต่อไป เราเปิดสอนโดยมืออาชีพที่มีประสบการณ์และเครือข่ายระดับนานาชาติ
              </motion.p>

              <motion.div variants={staggerItem} className="flex flex-wrap gap-3 sm:gap-4 pt-1">
                <MagneticButton
                  href="#courses"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4A96A] px-6 sm:px-8 py-3 sm:py-3.5 text-sm font-semibold text-[#2C1A0E] hover:bg-[#E8C07A] transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A96A]/20 touch-manipulation"
                >
                  ดูหลักสูตรทั้งหมด
                  <ArrowRightIcon size={15} />
                </MagneticButton>
                <MagneticButton
                  href="tel:0981857268"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4A96A]/30 px-6 sm:px-8 py-3 sm:py-3.5 text-sm font-medium text-[#D4A96A] hover:bg-[#D4A96A]/10 transition-all duration-300 touch-manipulation"
                >
                  โทรสอบถามฟรี
                </MagneticButton>
              </motion.div>

              {/* Trust row */}
              <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
                {[
                  { num: "25+", label: "ปีประสบการณ์" },
                  { num: "5", label: "สาขา" },
                  { num: "12+", label: "ปีต่างประเทศ" },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center gap-2">
                    {i > 0 && <div className="w-px h-6 bg-[#D4A96A]/20" />}
                    <div>
                      <p className="font-display text-lg sm:text-xl text-[#D4A96A] font-light leading-none">{stat.num}</p>
                      <p className="text-[10px] text-[#C4B49E]/60 font-body mt-0.5">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right images — desktop only */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="relative hidden lg:block"
            >
              <Lotus className="absolute -top-16 -left-12 w-56 h-56 pointer-events-none" />

              <div className="relative">
                <ImageFrame
                  src={images.heroWelcome}
                  alt="ยินดีต้อนรับ"
                  priority
                  className="aspect-[3/4] max-h-[540px] rounded-3xl ring-1 ring-[#D4A96A]/15"
                  imgClassName="object-cover"
                  overlay={
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1, duration: 0.7 }}
                      className="absolute bottom-5 left-5 right-5"
                    >
                      <div className="rounded-2xl bg-[#0F0906]/80 backdrop-blur-md border border-[#D4A96A]/15 px-5 py-4">
                        <p className="text-[#D4A96A] text-[10px] tracking-widest uppercase mb-0.5">โรงเรียนฐิติพันธุ์</p>
                        <p className="text-white text-sm font-medium">มาตรฐานวิชาชีพ · เชื่อถือได้</p>
                      </div>
                    </motion.div>
                  }
                />

                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -bottom-8 -left-10 w-44 rounded-2xl overflow-hidden ring-2 ring-[#0F0906] shadow-2xl"
                >
                  <ImageFrame src={images.heroTraining} alt="การฝึก" className="aspect-square" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] sm:text-[10px] text-[#D4A96A]/50 tracking-[0.3em] uppercase">เลื่อนดู</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-7 sm:h-9 bg-gradient-to-b from-[#D4A96A]/50 to-transparent"
          />
        </motion.div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          WHY LEARN
      ══════════════════════════════════════════ */}
      <section id="why" className="py-20 sm:py-28 lg:py-32 relative overflow-hidden" style={{ background: "#120A04" }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(212,169,106,0.04),transparent)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <SectionLabel>เหตุผลที่ควรเรียน</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-5xl font-light text-white mb-4 sm:mb-5">
              ทำไม "อาชีพนวด" ถึงน่าเรียน<br />
              <span className="text-[#D4A96A]">ในปัจจุบัน?</span>
            </motion.h2>
            <motion.p variants={staggerItem} className="text-[#C4B49E] text-sm sm:text-base font-body leading-relaxed">
              สายงานสปาและสุขภาพเติบโตต่อเนื่อง รองรับตลาดงานทั้งในและต่างประเทศ
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              { number: "80+", label: "ประเทศที่ต้องการนักนวด", title: "ความต้องการสูง", desc: "สายงานสปาและสุขภาพเป็นที่ต้องการทั่วโลก โดยเฉพาะออสเตรเลีย ยุโรป และตะวันออกกลาง" },
              { number: "3×", label: "รายได้เทียบงานทั่วไป", title: "ต่อยอดอาชีพหลายทาง", desc: "ร้านนวด โรงแรม สปา หรือเปิดกิจการของตัวเอง รวมถึงงานนอกสถานที่" },
              { number: "∞", label: "โอกาสเติบโต", title: "สร้างรายได้มั่นคง", desc: "มีโอกาสสร้างรายได้จากค่าจ้าง ทิป และรายได้ส่วนตัวในระยะยาว" },
              { number: "100%", label: "ฝึกงานจริง", title: "ช่วยดูแลและส่งต่อ", desc: "ได้ช่วยผ่อนคลายอาการปวดเมื่อย ลดความเครียด สร้างความสุขให้ผู้อื่น" },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative bg-[#1A0E07] rounded-2xl sm:rounded-3xl border border-[#D4A96A]/10 hover:border-[#D4A96A]/30 p-6 sm:p-7 overflow-hidden transition-colors duration-300 cursor-default"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#D4A96A]/5 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="relative z-10">
                  <div className="mb-4">
                    <span className="font-display text-3xl sm:text-4xl text-[#D4A96A] font-light">{card.number}</span>
                    <p className="text-[10px] text-[#D4A96A]/60 tracking-wide mt-0.5 font-body">{card.label}</p>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2">{card.title}</h3>
                  <p className="text-[#C4B49E] text-xs leading-relaxed font-body">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          STRENGTHS
      ══════════════════════════════════════════ */}
      <section id="strengths" className="py-20 sm:py-28 lg:py-32 relative overflow-hidden grain" style={{ background: "#0F0906" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left */}
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6 sm:space-y-8">
              <div>
                <SectionLabel>จุดเด่น</SectionLabel>
                <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-5xl font-light text-white leading-tight">
                  ทำไมต้องเลือก<br />
                  <span className="text-[#D4A96A]">โรงเรียนฐิติพันธุ์</span>
                </motion.h2>
              </div>

              <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                {[
                  { num: "01", title: "ครูผู้สอนประสบการณ์กว่า 25 ปี", desc: "เรียนรู้จากผู้เชี่ยวชาญที่ผ่านงานจริงมาอย่างยาวนาน" },
                  { num: "02", title: "ผู้บริหารมีร้านนวด 5 สาขาในโคราช", desc: "โพธิ์ มาสซาจโคราช — มาตรฐานจริง ไม่ใช่แค่ทฤษฎี" },
                  { num: "03", title: "รางวัลการันตีคุณภาพ", desc: "Wellness Center & นวดไทยพรีเมี่ยม รับรองโดยหน่วยงานที่เชื่อถือได้" },
                  { num: "04", title: "ฝึกงานจริงในร้านนวดของสถาบัน", desc: "ไม่ใช่แค่ฝึกกันเอง แต่ได้สัมผัสลูกค้าจริง ในสภาพแวดล้อมจริง" },
                  { num: "05", title: "ที่ปรึกษาต่างประเทศ 12 ปี ออสเตรเลีย", desc: "มีเส้นทางให้คุณไปทำงานต่างประเทศจริง ไม่ใช่แค่พูด" },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    variants={staggerItemX}
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="flex items-start gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-[#D4A96A]/10 hover:border-[#D4A96A]/25 bg-[#1A0E07] transition-colors duration-300 cursor-default"
                  >
                    <span className="font-display text-[#D4A96A]/40 text-sm font-light shrink-0 mt-0.5 w-6">{item.num}</span>
                    <div>
                      <p className="text-white text-sm font-semibold mb-1">{item.title}</p>
                      <p className="text-[#C4B49E] text-xs leading-relaxed font-body">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right */}
            <div className="space-y-5 sm:space-y-6">
              {/* Stats */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative bg-[#1A0E07] rounded-2xl sm:rounded-3xl border border-[#D4A96A]/15 p-6 sm:p-8 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-8 pointer-events-none">
                  <img src={images.brandBodhi} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[#1A0E07]/85" />
                </div>
                <div className="relative z-10">
                  <p className="text-[#D4A96A] text-[10px] tracking-widest uppercase mb-1.5 font-body">ตัวเลขจริง · ไม่ได้แต่ง</p>
                  <h3 className="font-display text-xl sm:text-2xl text-white font-light mb-6">สะท้อนประสบการณ์จริง</h3>
                  <div className="grid grid-cols-2 gap-5 sm:gap-6">
                    {[
                      { ref: exp.ref, inViewRef: exp.inViewRef, init: "0+", label: "ปีประสบการณ์การสอน" },
                      { ref: branches.ref, inViewRef: branches.inViewRef, init: "0", label: "สาขาร้านนวด" },
                      { ref: courses.ref, inViewRef: courses.inViewRef, init: "0", label: "หลักสูตรที่เปิดสอน" },
                      { ref: abroad.ref, inViewRef: abroad.inViewRef, init: "0", label: "ปีประสบการณ์ต่างประเทศ" },
                    ].map((stat, i) => (
                      <div key={i} ref={stat.inViewRef} className="text-center">
                        <span ref={stat.ref} className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#D4A96A] font-light">{stat.init}</span>
                        <p className="text-[#C4B49E] text-xs mt-1.5 sm:mt-2 font-body">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <ImageFrame
                src={images.schoolWelcome}
                alt="บรรยากาศโรงเรียน"
                className="aspect-video rounded-2xl sm:rounded-3xl ring-1 ring-[#D4A96A]/10"
                overlay={
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-white text-sm font-medium">บรรยากาศการเรียนการสอน</p>
                    <p className="text-[#C4B49E] text-xs mt-0.5 font-body">สภาพแวดล้อมจริง · เรียนได้ทุกวัน</p>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          COURSES
      ══════════════════════════════════════════ */}
      <section id="courses" className="py-20 sm:py-28 lg:py-32 relative" style={{ background: "#120A04" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <SectionLabel>หลักสูตร</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-5xl font-light text-white mb-4 sm:mb-5">
              เลือกเรียนตาม<span className="text-[#D4A96A]">เป้าหมายของคุณ</span>
            </motion.h2>
            <motion.p variants={staggerItem} className="text-[#C4B49E] text-sm sm:text-base font-body leading-relaxed">
              ทุกหลักสูตรสอนอย่างใกล้ชิด ฝึกปฏิบัติจริง และมีใบรับรองมาตรฐานวิชาชีพ
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {courseCards.map((course, i) => (
              <motion.div
                key={course.title}
                variants={staggerItem}
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border transition-colors duration-500 ${
                  course.best
                    ? "border-[#D4A96A]/50 shadow-2xl shadow-[#D4A96A]/8"
                    : "border-[#D4A96A]/10 hover:border-[#D4A96A]/25"
                }`}
                style={{ background: "#1A0E07" }}
              >
                {course.best && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="absolute top-4 right-4 z-20"
                  >
                    <span className="rounded-full bg-[#D4A96A] text-[#2C1A0E] text-[9px] px-3 py-1 font-bold tracking-wider uppercase">
                      คุ้มที่สุด
                    </span>
                  </motion.div>
                )}

                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${course.color} to-transparent`} />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="text-[9px] tracking-widest uppercase text-[#D4A96A]/90 bg-[#0F0906]/65 rounded-full px-2.5 py-1 backdrop-blur-sm font-body">
                      {course.tag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6 gap-4">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl text-white font-medium mb-1">{course.title}</h3>
                    <p className="text-[#D4A96A]/70 text-[10px] tracking-wide uppercase font-body">{course.hours}</p>
                  </div>

                  <ul className="space-y-2.5 flex-1">
                    {course.details.map((d) => (
                      <li key={d} className="flex gap-2.5 items-start">
                        <span className="mt-1 shrink-0 w-3.5 h-3.5 rounded-full bg-[#D4A96A]/15 flex items-center justify-center text-[#D4A96A]">
                          <CheckIcon />
                        </span>
                        <span className="text-[#C4B49E] text-xs leading-relaxed font-body">{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-[#D4A96A]/10">
                    <motion.a
                      href="#contact"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className={`w-full flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all duration-300 touch-manipulation ${
                        course.best
                          ? "bg-[#D4A96A] text-[#2C1A0E] hover:bg-[#E8C07A]"
                          : "border border-[#D4A96A]/30 text-[#D4A96A] hover:bg-[#D4A96A]/10"
                      }`}
                    >
                      สอบถามราคา
                      <ArrowRightIcon size={13} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          WHO IS THIS FOR
      ══════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 lg:py-32 relative overflow-hidden" style={{ background: "#0F0906" }}>
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-8 pointer-events-none hidden lg:block">
          <img src={images.heroTraining} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F0906] to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
            <SectionLabel>เหมาะสำหรับ</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-5xl font-light text-white mb-10 sm:mb-12 max-w-xl">
              หลักสูตรนี้<span className="text-[#D4A96A]">เหมาะสำหรับ…</span>
            </motion.h2>

            <motion.div
              variants={staggerFast}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 max-w-4xl"
            >
              {[
                { num: "01", text: "ผู้ต้องการมีอาชีพมั่นคงและรายได้ดี" },
                { num: "02", text: "ผู้ที่อยากเปิดร้านนวดของตัวเอง" },
                { num: "03", text: "ผู้ที่อยากทำงานทั้งในไทยและต่างประเทศ" },
                { num: "04", text: "ผู้ที่ไม่มีพื้นฐานมาก่อน ก็เรียนได้" },
                { num: "05", text: "เรียนได้ทุกเพศ ทุกวัย ทุกอาชีพ" },
                { num: "06", text: "ผู้ที่ต้องการเพิ่มทักษะและรายได้เสริม" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  whileHover={{ scale: 1.02, borderColor: "rgba(212,169,106,0.35)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="flex items-center gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-[#D4A96A]/10 bg-[#1A0E07] cursor-default touch-manipulation"
                >
                  <span className="font-display text-[#D4A96A]/35 text-xs font-light shrink-0">{item.num}</span>
                  <p className="text-[#C4B49E] text-sm font-body">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          GALLERY
      ══════════════════════════════════════════ */}
      <section id="gallery" className="py-20 sm:py-28 lg:py-32" style={{ background: "#120A04" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-10 sm:mb-12">
            <SectionLabel>บรรยากาศและภาพรวม</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-white">
              ชมบรรยากาศ<span className="text-[#D4A96A]">สถาบัน</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {[
              { src: images.courseThai, alt: "นวดไทย", span: "col-span-2 row-span-2", aspect: "aspect-square" },
              { src: images.courseAroma, alt: "นวดน้ำมัน", span: "", aspect: "aspect-square" },
              { src: images.courseFoot, alt: "นวดเท้า", span: "", aspect: "aspect-square" },
              { src: images.courseHerbal, alt: "สมุนไพร", span: "", aspect: "aspect-square" },
              { src: images.ambiance, alt: "บรรยากาศ", span: "", aspect: "aspect-square" },
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.93 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.02, zIndex: 10 }}
                className={`relative overflow-hidden rounded-xl sm:rounded-2xl group cursor-pointer ${img.span} ${img.aspect}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-[#0F0906]/65 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.p
                  className="absolute bottom-3 left-3 text-white text-xs font-medium font-body"
                  initial={{ opacity: 0, y: 6 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {img.alt}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 lg:py-32 relative overflow-hidden" style={{ background: "#0F0906" }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(212,169,106,0.03),transparent)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-10 sm:mb-12">
            <SectionLabel>เสียงจากศิษย์เก่า</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-white">
              ผลลัพธ์จาก<span className="text-[#D4A96A]">นักเรียนจริง</span>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-5 sm:gap-6 md:grid-cols-3"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="bg-[#1A0E07] rounded-2xl sm:rounded-3xl border border-[#D4A96A]/10 hover:border-[#D4A96A]/25 p-6 sm:p-7 space-y-4 transition-colors duration-300 cursor-default"
              >
                <div className="flex gap-0.5">
                  {[...Array(t.stars)].map((_, j) => (
                    <StarIcon key={j} filled />
                  ))}
                </div>
                <p className="text-[#C4B49E] text-sm leading-relaxed font-body italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-[#D4A96A]/10">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#D4A96A]/15 border border-[#D4A96A]/25 flex items-center justify-center font-display text-[#D4A96A] text-base shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-[#D4A96A]/55 text-xs font-body">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════ */}
      <section id="contact" className="py-20 sm:py-28 lg:py-32 relative grain" style={{ background: "#120A04" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-7 sm:space-y-8"
            >
              <div>
                <SectionLabel>ติดต่อสอบถาม</SectionLabel>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-white mb-3">
                  พร้อมเริ่มต้น<br /><span className="text-[#D4A96A]">อนาคตใหม่?</span>
                </h2>
                <p className="text-[#C4B49E] text-sm font-body">ติดต่อเราได้ตลอดเวลา ทีมงานยินดีให้คำปรึกษาฟรีโดยไม่มีข้อผูกมัด</p>
              </div>

              <div className="space-y-3">
                {[
                  { icon: <PhoneIcon />, label: "โทรศัพท์ & Line", value: "098-185-7268", href: "tel:0981857268", cta: "โทรเลย" },
                  { icon: <MapPinIcon />, label: "ที่ตั้ง", value: "โซนหลังเดอะมอลล์โคราช", href: "#", cta: "ดูแผนที่" },
                  { icon: <ClockIcon />, label: "เวลาทำการ", value: "จันทร์–อาทิตย์ 09:00–18:00", href: "#", cta: null },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="flex items-center gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-[#D4A96A]/10 bg-[#1A0E07]"
                  >
                    <span className="text-[#D4A96A] shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#D4A96A]/55 text-[10px] tracking-wide uppercase mb-0.5 font-body">{item.label}</p>
                      <p className="text-white text-sm font-medium truncate">{item.value}</p>
                    </div>
                    {item.cta && (
                      <a
                        href={item.href}
                        className="shrink-0 text-xs text-[#D4A96A] border border-[#D4A96A]/25 rounded-full px-3.5 py-1.5 hover:bg-[#D4A96A]/10 transition-colors touch-manipulation"
                      >
                        {item.cta}
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <MagneticButton
                  href="tel:0981857268"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-[#D4A96A] px-6 py-3.5 text-sm font-semibold text-[#2C1A0E] hover:bg-[#E8C07A] transition-all hover:shadow-xl hover:shadow-[#D4A96A]/20 touch-manipulation"
                >
                  <PhoneIcon />
                  โทรเลย
                </MagneticButton>
                <MagneticButton
                  href="https://line.me/ti/p/~0981857268"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full border border-[#D4A96A]/30 px-6 py-3.5 text-sm font-medium text-[#D4A96A] hover:bg-[#D4A96A]/10 transition-all touch-manipulation"
                >
                  Line
                </MagneticButton>
              </div>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 sm:space-y-5"
            >
              {/* Map */}
              <div className="bg-[#1A0E07] rounded-2xl sm:rounded-3xl border border-[#D4A96A]/15 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10px] text-[#D4A96A]/55 tracking-widest uppercase font-body">แผนที่</p>
                    <p className="text-white text-sm font-medium">โซนหลังเดอะมอลล์โคราช</p>
                  </div>
                </div>
                <div className="h-44 sm:h-52 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#2C1A0E]/40 via-[#1A0E07] to-[#2C1A0E]/20 border border-dashed border-[#D4A96A]/15 flex flex-col items-center justify-center gap-3">
                  <MapPinIcon />
                  <p className="text-[#C4B49E] text-sm text-center font-body">
                    ใส่ Google Maps iFrame ที่นี่<br />
                    <span className="text-[#D4A96A]/45 text-xs">แทนที่ด้วยลิงก์ตำแหน่งจริง</span>
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#D4A96A] border border-[#D4A96A]/25 rounded-full px-4 py-1.5 hover:bg-[#D4A96A]/10 transition-colors touch-manipulation"
                  >
                    เปิด Google Maps
                  </a>
                </div>
              </div>

              {/* Quick inquiry */}
              
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════ */}
      <section className="relative py-16 sm:py-20 overflow-hidden" style={{ background: "#2C1A0E" }}>
        <div className="absolute inset-0">
          <img src={images.brandBodhi} alt="" className="h-full w-full object-cover opacity-12" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C1A0E] via-[#2C1A0E]/92 to-[#2C1A0E]" />
        </div>
        <Lotus className="absolute right-0 top-0 w-64 sm:w-80 h-64 sm:h-80 opacity-15 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 sm:space-y-6"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mx-auto w-12 h-px bg-[#D4A96A]/50 origin-center"
            />
            <p className="text-[#D4A96A] text-[10px] sm:text-xs tracking-[0.4em] uppercase font-body">อนาคตที่ดีเริ่มต้นจากการตัดสินใจ</p>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-light text-white">
              พร้อมเปลี่ยนชีวิต<br />
              <span className="text-[#D4A96A]">เพียงก้าวแรก</span>
            </h2>
            <p className="text-[#C4B49E] text-sm max-w-md mx-auto font-body">
              โทรหาเราวันนี้ รับคำปรึกษาฟรี ไม่มีข้อผูกมัด
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-2">
              <MagneticButton
                href="tel:0981857268"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D4A96A] px-8 sm:px-10 py-4 text-sm sm:text-base font-bold text-[#2C1A0E] hover:bg-[#E8C07A] transition-all shadow-2xl shadow-[#D4A96A]/20 touch-manipulation"
              >
                <PhoneIcon />
                โทร 098-185-7268
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer style={{ background: "#0A0603" }} className="border-t border-[#D4A96A]/10 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 pb-8 sm:pb-10 border-b border-[#D4A96A]/10">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <img src={images.logo} alt="โลโก้"
                  className="h-12 sm:h-14 w-12 sm:w-14 rounded-2xl object-cover ring-1 ring-[#D4A96A]/20 shrink-0" />
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">โรงเรียนฐิติพันธุ์สอนนวดไทยสปา</p>
                  <p className="text-[#D4A96A]/45 text-xs mt-1 font-body">Thitipun Thai Spa Massage School</p>
                  <p className="text-[#D4A96A]/45 text-xs font-body">โพธิ์ มาสซาจโคราช</p>
                </div>
              </div>
              <p className="text-[#C4B49E]/55 text-xs font-body leading-relaxed">
                อนาคตที่ดีเริ่มต้นจากการกล้าตัดสินใจเพียงครั้งเดียว
              </p>
            </div>

            {/* Nav */}
            <div>
              <p className="text-[#D4A96A] text-[10px] tracking-widest uppercase mb-4 font-body">เมนู</p>
              <div className="space-y-2.5 sm:space-y-3">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href}
                    className="block text-sm text-[#C4B49E]/55 hover:text-[#D4A96A] transition-colors font-body py-0.5">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[#D4A96A] text-[10px] tracking-widest uppercase mb-4 font-body">ติดต่อ</p>
              <div className="space-y-3">
                <a href="tel:0981857268" className="flex items-center gap-2.5 text-sm text-[#C4B49E] hover:text-[#D4A96A] transition-colors font-body touch-manipulation">
                  <span className="text-[#D4A96A]/60"><PhoneIcon /></span>
                  098-185-7268
                </a>
                <p className="flex items-center gap-2.5 text-sm text-[#C4B49E]/55 font-body">
                  <span className="text-[#D4A96A]/40"><MapPinIcon /></span>
                  หลังเดอะมอลล์โคราช
                </p>
                <p className="flex items-center gap-2.5 text-sm text-[#C4B49E]/55 font-body">
                  <span className="text-[#D4A96A]/40"><ClockIcon /></span>
                  จ–อา 09:00–18:00
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-[#C4B49E]/35 font-body">
            <p>© {new Date().getFullYear()} Thitipun Thai Spa Massage School. All rights reserved.</p>
            <div className="flex items-center gap-1.5">
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-[#D4A96A]/50"
              />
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
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-8 sm:py-10"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 18 }}
        className="w-12 h-12 rounded-full bg-[#D4A96A]/15 border border-[#D4A96A]/30 flex items-center justify-center mx-auto mb-4 text-[#D4A96A]"
      >
        <CheckIcon />
      </motion.div>
      <p className="text-white font-semibold mb-1.5">ส่งข้อมูลเรียบร้อย</p>
      <p className="text-[#C4B49E] text-sm font-body">เจ้าหน้าที่จะติดต่อกลับเร็วๆ นี้</p>
    </motion.div>
  );

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-3"
    >
      {[
        { type: "text", placeholder: "ชื่อ-นามสกุล", key: "name", value: form.name },
        { type: "tel", placeholder: "เบอร์โทรศัพท์", key: "phone", value: form.phone },
      ].map((field) => (
        <motion.input
          key={field.key}
          variants={staggerItem}
          type={field.type}
          placeholder={field.placeholder}
          value={field.value}
          onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
          className="w-full bg-[#0F0906] border border-[#D4A96A]/15 rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#C4B49E]/35 focus:outline-none focus:border-[#D4A96A]/40 transition-colors font-body touch-manipulation"
        />
      ))}
      <motion.select
        variants={staggerItem}
        value={form.course}
        onChange={(e) => setForm({ ...form, course: e.target.value })}
        className="w-full bg-[#0F0906] border border-[#D4A96A]/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#D4A96A]/40 transition-colors font-body appearance-none touch-manipulation"
      >
        <option value="" style={{ background: "#0F0906" }}>สนใจหลักสูตรใด?</option>
        <option value="thai" style={{ background: "#0F0906" }}>นวดไทยเพื่อสุขภาพ</option>
        <option value="foot" style={{ background: "#0F0906" }}>นวดเท้าเพื่อสุขภาพ</option>
        <option value="aroma" style={{ background: "#0F0906" }}>นวดน้ำมันอโรมา</option>
        <option value="package" style={{ background: "#0F0906" }}>แพ็กเกจครบ 3 หลักสูตร</option>
      </motion.select>
      <motion.div variants={staggerItem}>
        <MagneticButton
          onClick={() => { if (form.name && form.phone) setSent(true); }}
          className="w-full rounded-xl bg-[#D4A96A] py-3.5 text-sm font-bold text-[#2C1A0E] hover:bg-[#E8C07A] transition-colors touch-manipulation"
        >
          ส่งข้อมูล
        </MagneticButton>
      </motion.div>
      <motion.p variants={staggerItem} className="text-center text-[10px] text-[#C4B49E]/35 font-body">
        ข้อมูลของคุณจะถูกเก็บเป็นความลับ
      </motion.p>
    </motion.div>
  );
}