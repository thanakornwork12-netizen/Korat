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
  MotionValue,
  useReducedMotion,
} from "framer-motion";

import logo from "./assets/logo.jpeg";
import heroWelcome from "./assets/welcome_sawaddee.jpeg";
import heroTraining from "./assets/knead.jpeg";
import schoolWelcome from "./assets/welcome.jpeg";
import courseThai from "./assets/kneadhead.jpeg";
import courseFoot from "./assets/knead1.jpeg";
import courseAroma from "./assets/kneadback.jpeg";
import courseHerbal from "./assets/aroma.jpeg";
import ambiance from "./assets/flower.jpeg";
import heroPanelBackground from "./assets/background.png";

const images = {
  logo, heroWelcome, heroTraining, ambiance,
  courseThai, courseFoot, courseAroma, courseHerbal, schoolWelcome,
};

// ─── Page Transition Wrapper ──────────────────────────────────
const pageVariants: Variants = {
  initial: { opacity: 0 },
  enter: {
    opacity: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], when: "beforeChildren" },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

// ─── Motion Variants ─────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 56 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] } },
};
const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};
const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0 } },
};
const staggerItem: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};
const staggerItemX: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};
const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

// ─── Cursor Glow ──────────────────────────────────────────────
function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 200);
      y.set(e.clientY - 200);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-[999] w-[400px] h-[400px] rounded-full"
      style={{
        x, y,
        background: "radial-gradient(circle, rgba(212,169,106,0.07) 0%, transparent 70%)",
        mixBlendMode: "multiply",
      }}
    />
  );
}

// ─── Magnetic Button ─────────────────────────────────────────
function MagneticButton({ children, className, href, onClick }:
  { children: ReactNode; className?: string; href?: string; onClick?: () => void }) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.38);
    y.set((e.clientY - cy) * 0.38);
  };
  const handleMouseEnter = () => {
    animate(scale, 1.04, { type: "spring", stiffness: 400, damping: 20 });
  };
  const handleMouseLeave = () => {
    animate(x, 0, { type: "spring", stiffness: 350, damping: 22 });
    animate(y, 0, { type: "spring", stiffness: 350, damping: 22 });
    animate(scale, 1, { type: "spring", stiffness: 400, damping: 20 });
  };

  const Tag = href ? motion.a : motion.button;
  return (
    <Tag
      ref={ref as any}
      href={href}
      onClick={onClick}
      style={{ x, y, scale }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.94 }}
      className={className}
    >
      {children}
    </Tag>
  );
}

// ─── Tilt Card ────────────────────────────────────────────────
function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const brightness = useMotionValue(1);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 8);
    rotateY.set((px - 0.5) * 8);
    brightness.set(1 + (px - 0.5) * 0.08);
  };
  const handleMouseLeave = () => {
    animate(rotateX, 0, { type: "spring", stiffness: 300, damping: 25 });
    animate(rotateY, 0, { type: "spring", stiffness: 300, damping: 25 });
    animate(brightness, 1, { type: "spring", stiffness: 300, damping: 25 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        filter: useTransform(brightness, (b) => `brightness(${b})`),
        transformStyle: "preserve-3d",
        perspective: 800,
      }}
      className={className}
    >
      {children}
    </motion.div>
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
    if (isInView) { const c = animate(mv, target, { duration: 2.4, ease: "easeOut" }); return c.stop; }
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
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {[
          { d: "M100 15C88 34 76 55 73 77C69 101 80 123 100 135C120 123 131 101 127 77C124 55 112 34 100 15Z", delay: 0 },
          { d: "M59 45C57 64 57 83 63 98C71 117 86 130 100 135C113 130 129 117 137 98C143 83 143 64 141 45C125 46 114 50 100 58C86 50 75 46 59 45Z", delay: 0.4 },
          { d: "M43 92C49 111 60 127 74 136C82 141 91 144 100 145C109 144 118 141 126 136C140 127 151 111 157 92C141 92 126 95 113 101C108 104 103 107 100 110C97 107 92 104 87 101C74 95 59 92 43 92Z", delay: 0.8 },
        ].map((p, i) => (
          <motion.path key={i} d={p.d} stroke="#D4A96A" strokeWidth="1.2" fill="rgba(212,169,106,0.08)"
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
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-10 bg-[#B8924A] origin-left"
      />
      <span className="text-[#B8924A] text-[10px] sm:text-xs tracking-[0.32em] uppercase font-semibold">{children}</span>
    </motion.div>
  );
}

// ─── ImageFrame ──────────────────────────────────────────────
function ImageFrame({
  src, alt, className = "", imgClassName = "object-cover",
  overlay, priority = false, overlayStrength = "medium",
}: {
  src: string; alt: string; className?: string; imgClassName?: string;
  overlay?: ReactNode; priority?: boolean; overlayStrength?: "light" | "medium" | "strong";
}) {
  const overlayClasses = {
    light: "from-[#1A0E06]/55 via-[#1A0E06]/20 to-transparent",
    medium: "from-[#1A0E06]/75 via-[#1A0E06]/30 to-transparent",
    strong: "from-[#0A0503]/90 via-[#0A0503]/50 to-transparent",
  };

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={`relative overflow-hidden group shadow-2xl shadow-[#2C1A0E]/20 ring-1 ring-[#2C1A0E]/15 ${className}`}
    >
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async"
        className={`h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${imgClassName}`} />
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${overlayClasses[overlayStrength]}`} />
      {overlay}
    </motion.div>
  );
}

// ─── Animated Line Divider ─────────────────────────────────────
function LineDivider() {
  return (
    <div className="relative h-px overflow-hidden my-0">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        className="origin-left h-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(180,130,70,0.5), rgba(180,130,70,0.85), rgba(180,130,70,0.5), transparent)" }}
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
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/92 backdrop-blur-2xl shadow-xl shadow-[#2C1A0E]/8 border-b border-[#C4934A]/20"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-4">
          <a href="#hero" className="flex items-center gap-3 group shrink-0">
            <motion.div whileHover={{ scale: 1.06, rotate: 2 }} whileTap={{ scale: 0.96 }} className="relative">
              <img src={images.logo} alt="โลโก้"
                className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-2xl object-cover ring-2 ring-[#C4934A]/30 group-hover:ring-[#C4934A]/70 transition-all shadow-md shadow-[#C4934A]/15" />
            </motion.div>
            <div className="hidden sm:block">
              <p className="text-xs sm:text-sm font-bold leading-tight tracking-tight text-[#2C1A0E]">โรงเรียนฐิติพันธุ์สอนนวดไทยสปา</p>
              <p className="text-[10px] sm:text-[11px] tracking-wide text-[#7A5C40] font-medium">โพธิ์ มาสซาจโคราช</p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
                whileHover={{ y: -1 }}
                className={`text-sm tracking-wide relative group transition-colors duration-200 font-medium ${
                  activeSection === link.href.slice(1) ? "text-[#B8924A]" : "text-[#3B2415]/80 hover:text-[#8B5E30]"
                }`}
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-[1.5px] bg-[#C4934A] origin-left rounded-full"
                  initial={{ scaleX: activeSection === link.href.slice(1) ? 1 : 0 }}
                  animate={{ scaleX: activeSection === link.href.slice(1) ? 1 : 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.28 }}
                />
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <MagneticButton
              href="tel:0981857268"
              className="hidden sm:flex items-center gap-2 rounded-full bg-[#C4934A] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#A0714F] transition-all shadow-lg shadow-[#C4934A]/30 hover:shadow-[#C4934A]/45"
            >
              <PhoneIcon />
              098-185-7268
            </MagneticButton>

            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.92 }}
              className="lg:hidden flex flex-col gap-[5px] p-2.5 rounded-xl text-[#3B2415]"
              aria-label="เมนู"
            >
              <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7 : 0 }} className="block w-5 h-0.5 bg-current rounded-full" />
              <motion.span animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }} className="block w-3.5 h-0.5 bg-current rounded-full" />
              <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7 : 0 }} className="block w-5 h-0.5 bg-current rounded-full" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[60px] z-40 bg-white/96 backdrop-blur-2xl border-b border-[#C4934A]/20 overflow-hidden shadow-2xl shadow-[#2C1A0E]/10"
          >
            <div className="py-4 px-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.38 }}
                  className="flex items-center gap-3 py-3.5 text-[15px] text-[#3B2415]/80 hover:text-[#8B5E30] border-b border-[#C4934A]/15 last:border-0 transition-colors font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C4934A]/50" />
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="tel:0981857268"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.4 }}
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#C4934A] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#C4934A]/30"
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
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 38, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px]"
      style={{ scaleX, transformOrigin: "left", background: "linear-gradient(90deg, #B8924A, #D4A96A, #E8C07A, #C4934A)" } as any}
    />
  );
}

// ─── Icon Components ──────────────────────────────────────────
function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function ArrowRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill={filled ? "#C4934A" : "none"} stroke="#C4934A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
    name: "PattyTree",
    role: "ทำงานอยู่ออสเตรเลีย 3 ปี",
    text: "จากที่ไม่เคยนวดเป็นเลย มาเรียนที่นี่แค่ 3 เดือน ปัจจุบันทำงานในสปาที่ซิดนีย์ รายได้ดีมาก ขอบคุณครูมากๆ ค่ะ",
    avatar: "ส",
    stars: 5,
  },
  {
    name: "Anurak",
    role: "เจ้าของร้านนวด 2 สาขาในโคราช",
    text: "เรียนจบแล้วได้ทั้งทักษะและ Connection สามารถเปิดร้านได้เลยโดยมีครูให้คำปรึกษาตลอด ดีที่สุดในโคราชครับ",
    avatar: "ณ",
    stars: 5,
  },
  {
    name: "Thanakorn",
    role: "ทำงานในโรงแรม 5 ดาว กรุงเทพ",
    text: "ครูสอนละเอียดและใส่ใจมากครับ ได้ฝึกงานจริงในร้านนวดของสถาบัน ทำให้มีความมั่นใจเมื่อออกไปทำงานจริง",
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
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="min-h-screen font-sans overflow-x-hidden bg-white text-[#2C1A0E]"
    >
      <style>{`
        :root {
          --gold: #C4934A;
          --gold-light: #D4A96A;
          --gold-dark: #8B5E30;
          --brown-deep: #1A0E06;
          --brown-mid: #4A2E18;
          --cream: #FDF7F1;
          --ink: #2C1A0E;
          --ink-soft: #4A2E18;
          --ink-muted: #6B4530;
          --ink-dim: #8B6545;
        }
        html { scroll-behavior: smooth; }
        body { 
          font-family: 'Noto Serif Thai', 'Sarabun', system-ui, sans-serif; 
          background: #fff; 
          color: var(--ink); 
          -webkit-tap-highlight-color: transparent;
        }
        .font-display { font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif; }
        .font-body { font-family: 'Sarabun', system-ui, sans-serif; }
        .grain::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.3;
          mix-blend-mode: multiply;
          z-index: 0;
        }
        ::selection { background: rgba(196,147,74,0.28); color: #1A0E06; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #FFFFFF; }
        ::-webkit-scrollbar-thumb { background: #6B4530; border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: #C4934A; }

        /* ── Image contrast boost ── */
        img {
          filter: contrast(1.06) saturate(1.05);
        }
        /* Cards: strong shadow on white bg */
        .card-shadow {
          box-shadow: 0 4px 24px rgba(44,26,14,0.10), 0 1px 4px rgba(44,26,14,0.07);
          transition: box-shadow 0.3s ease;
        }
        .card-shadow:hover {
          box-shadow: 0 12px 40px rgba(44,26,14,0.16), 0 2px 8px rgba(44,26,14,0.09);
        }
        @media (max-width: 640px) {
          .font-display { letter-spacing: -0.01em; }
        }
      `}</style>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Sarabun:wght@300;400;500;600;700&family=Noto+Serif+Thai:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      <CursorGlow />
      <ScrollProgress />
      <SiteHeader />

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grain">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroBgY }}>
          <img
            src={heroPanelBackground}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: "contrast(1.12) saturate(1.08)" }}
          />
          {/* Stronger overlay for white-bg context */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-[#FDF4EB]/60 to-[#EDD5B0]/45 sm:from-white/88 sm:via-[#FDF4EB]/55 sm:to-[#EDD5B0]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_22%_35%,rgba(140,90,40,0.20),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_52%_at_80%_68%,rgba(196,147,74,0.18),transparent)]" />
        </motion.div>

        {/* Animated deco circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.12 + i * 0.04, 1], opacity: [0.06, 0.12, 0.06] }}
              transition={{ duration: 7 + i * 2, repeat: Infinity, delay: i * 1.8, ease: "easeInOut" }}
              className="absolute rounded-full border-2 border-[#C4934A]"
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
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="relative overflow-hidden rounded-3xl border-2 border-[#C4934A]/25 bg-white/88 backdrop-blur-md px-5 sm:px-8 py-7 sm:py-9 card-shadow"
            >
              {/* Inner glow */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FFF9F2] via-white to-[#FAF0E2]/70" />
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4934A]/40 to-transparent rounded-t-3xl" />

              <div className="relative z-10 space-y-6 sm:space-y-7">
                <SectionLabel>โคราช · ประสบการณ์ 25+ ปี</SectionLabel>

                <motion.h1
                  variants={staggerItem}
                  className="font-display text-[2.5rem] sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.07] text-[#1A0E06] font-light"
                >
                  เปิดโอกาสใหม่<br />
                  <motion.span
                    className="text-[#8B5E30] inline-block font-medium"
                    animate={{ opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    ให้ชีวิต…
                  </motion.span>
                </motion.h1>

                <motion.p variants={staggerItem} className="text-base sm:text-lg lg:text-xl text-[#4A2E18] font-semibold tracking-wide">
                  อาชีพพนักงานนวด · ใช้ได้ทั้งในไทยและต่างประเทศ
                </motion.p>

                <motion.p variants={staggerItem} className="text-[#5A3A20] text-sm sm:text-base leading-relaxed max-w-md font-body">
                  ในยุคที่ผู้คนให้ความสำคัญกับสุขภาพมากขึ้น อาชีพนวดจึงไม่ใช่แค่งานบริการธรรมดาอีกต่อไป เราเปิดสอนโดยมืออาชีพที่มีประสบการณ์และเครือข่ายระดับนานาชาติ
                </motion.p>

                <motion.div variants={staggerItem} className="flex flex-wrap gap-3 sm:gap-4 pt-1">
                  <MagneticButton
                    href="#courses"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C4934A] px-6 sm:px-8 py-3 sm:py-3.5 text-sm font-bold text-white hover:bg-[#A0714F] transition-all duration-300 shadow-xl shadow-[#C4934A]/35 hover:shadow-[#C4934A]/50 touch-manipulation"
                  >
                    ดูหลักสูตรทั้งหมด
                    <ArrowRightIcon size={15} />
                  </MagneticButton>
                  <MagneticButton
                    href="tel:0981857268"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#8B5E30]/50 px-6 sm:px-8 py-3 sm:py-3.5 text-sm font-semibold text-[#5A3A20] hover:bg-[#8B5E30]/10 hover:border-[#8B5E30]/80 transition-all duration-300 touch-manipulation"
                  >
                    โทรสอบถามฟรี
                  </MagneticButton>
                </motion.div>

                {/* Trust row */}
                <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 border-t border-[#C4934A]/20 mt-2">
                  {[
                    { num: "25+", label: "ปีประสบการณ์" },
                    { num: "5", label: "สาขา" },
                    { num: "12+", label: "ปีต่างประเทศ" },
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      {i > 0 && <div className="w-px h-7 bg-[#C4934A]/30" />}
                      <div>
                        <p className="font-display text-xl sm:text-2xl text-[#8B5E30] font-medium leading-none">{stat.num}</p>
                        <p className="text-[10px] text-[#7A5C40] font-body mt-0.5 font-medium">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* Right image — desktop */}
            <motion.div
              initial={{ opacity: 0, x: 55, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="relative isolate hidden lg:block"
            >
              <TiltCard className="rounded-3xl overflow-hidden">
                <ImageFrame
                  src={images.heroWelcome}
                  alt="ยินดีต้อนรับ"
                  priority
                  overlayStrength="light"
                  className="aspect-[3/4] max-h-[540px] rounded-3xl ring-2 ring-[#C4934A]/20"
                  imgClassName="object-cover"
                />
              </TiltCard>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1.1, type: "spring", stiffness: 250, damping: 18 }}
                className="absolute -bottom-5 -left-6 bg-white rounded-2xl px-5 py-4 card-shadow border border-[#C4934A]/20"
              >
                <p className="text-[10px] text-[#8B6545] font-body font-medium uppercase tracking-wider">ประสบการณ์</p>
                <p className="font-display text-2xl text-[#8B5E30] font-medium">25+ ปี</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] sm:text-[10px] text-[#8B5E30]/60 tracking-[0.3em] uppercase font-medium">เลื่อนดู</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 sm:h-10 bg-gradient-to-b from-[#C4934A]/60 to-transparent"
          />
        </motion.div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          WHY LEARN
      ══════════════════════════════════════════ */}
      <section id="why" className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -top-28 -left-28 w-80 h-80 rounded-full bg-[#C4934A]/12 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <SectionLabel>เหตุผลที่ควรเรียน</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-5xl font-light text-[#1A0E06] mb-4 sm:mb-5">
              ทำไม "อาชีพนวด" ถึงน่าเรียน<br />
              <span className="text-[#8B5E30] font-medium">ในปัจจุบัน?</span>
            </motion.h2>
            <motion.p variants={staggerItem} className="text-[#5A3A20] text-sm sm:text-base font-body leading-relaxed font-medium">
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
              <TiltCard key={card.title}>
                <motion.div
                  variants={staggerItem}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative bg-white rounded-2xl sm:rounded-3xl border-2 border-[#1A0E06]/10 hover:border-[#C4934A]/50 p-6 sm:p-7 overflow-hidden transition-colors duration-300 cursor-default card-shadow"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[#C4934A]/10 via-[#D4A96A]/6 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.35 }}
                  />
                  {/* Top accent line */}
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl bg-gradient-to-r from-[#C4934A] via-[#D4A96A] to-[#C4934A]"
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileHover={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="relative z-10">
                    <div className="mb-4">
                      <span className="font-display text-3xl sm:text-4xl text-[#8B5E30] font-medium">{card.number}</span>
                      <p className="text-[10px] text-[#7A5C40] tracking-wide mt-0.5 font-body font-semibold uppercase">{card.label}</p>
                    </div>
                    <h3 className="text-[#1A0E06] font-bold text-sm mb-2">{card.title}</h3>
                    <p className="text-[#5A3A20] text-xs leading-relaxed font-body">{card.desc}</p>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </motion.div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          STRENGTHS
      ══════════════════════════════════════════ */}
      <section id="strengths" className="py-20 sm:py-28 lg:py-32 relative overflow-hidden grain bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left */}
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6 sm:space-y-8">
              <div>
                <SectionLabel>จุดเด่น</SectionLabel>
                <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-5xl font-light text-[#1A0E06] leading-tight">
                  ทำไมต้องเลือก<br />
                  <span className="text-[#8B5E30] font-medium">โรงเรียนฐิติพันธุ์</span>
                </motion.h2>
              </div>

              <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                {[
                  { num: "01", title: "ครูผู้สอนประสบการณ์กว่า 25 ปี", desc: "เรียนรู้จากผู้เชี่ยวชาญที่ผ่านงานจริงมาอย่างยาวนาน" },
                  { num: "02", title: "ผู้บริหารมีร้านนวด 5 สาขาในโคราช", desc: "โพธิ์ มาสซาจโคราช — มาตรฐานจริง ไม่ใช่แค่ทฤษฎี" },
                  { num: "03", title: "รางวัลการันตีคุณภาพ", desc: "Wellness Center & นวดไทยพรีเมี่ยม รับรองโดยหน่วยงานที่เชื่อถือได้" },
                  { num: "04", title: "ฝึกงานจริงในร้านนวดของสถาบัน", desc: "ไม่ใช่แค่ฝึกกันเอง แต่ได้สัมผัสลูกค้าจริง ในสภาพแวดล้อมจริง" },
                  { num: "05", title: "ที่ปรึกษาต่างประเทศ 12 ปี ออสเตรเลีย", desc: "มีเส้นทางให้คุณไปทำงานต่างประเทศจริง ไม่ใช่แค่พูด" },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    variants={staggerItemX}
                    whileHover={{ x: 8, backgroundColor: "rgba(196,147,74,0.04)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="flex items-start gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-[#1A0E06]/10 hover:border-[#C4934A]/45 bg-white transition-colors duration-300 cursor-default card-shadow"
                  >
                    <span className="font-display text-[#C4934A] text-sm font-medium shrink-0 mt-0.5 w-6">{item.num}</span>
                    <div>
                      <p className="text-[#1A0E06] text-sm font-bold mb-1">{item.title}</p>
                      <p className="text-[#5A3A20] text-xs leading-relaxed font-body">{item.desc}</p>
                    </div>
                    <motion.div
                      className="ml-auto shrink-0 opacity-0 text-[#C4934A]"
                      whileHover={{ opacity: 1, x: 0 }}
                      initial={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRightIcon size={14} />
                    </motion.div>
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
                className="relative bg-white rounded-2xl sm:rounded-3xl border-2 border-[#C4934A]/25 p-6 sm:p-8 overflow-hidden card-shadow"
              >
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_65%_at_20%_15%,rgba(196,147,74,0.12),transparent)]" />
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C4934A] via-[#D4A96A] to-transparent rounded-t-3xl" />
                <div className="relative z-10">
                  <p className="text-[#8B5E30] text-[10px] tracking-widest uppercase mb-1.5 font-body font-bold">ตัวเลขจริง · ไม่ได้แต่ง</p>
                  <h3 className="font-display text-xl sm:text-2xl text-[#1A0E06] font-light mb-6">สะท้อนประสบการณ์จริง</h3>
                  <div className="grid grid-cols-2 gap-5 sm:gap-6">
                    {[
                      { ref: exp.ref, inViewRef: exp.inViewRef, init: "0+", label: "ปีประสบการณ์การสอน" },
                      { ref: branches.ref, inViewRef: branches.inViewRef, init: "0", label: "สาขาร้านนวด" },
                      { ref: courses.ref, inViewRef: courses.inViewRef, init: "0", label: "หลักสูตรที่เปิดสอน" },
                      { ref: abroad.ref, inViewRef: abroad.inViewRef, init: "0", label: "ปีประสบการณ์ต่างประเทศ" },
                    ].map((stat, i) => (
                      <motion.div
                        key={i}
                        ref={stat.inViewRef}
                        className="text-center p-3 rounded-xl bg-[#FAF0E2]/60 border border-[#C4934A]/15"
                        whileHover={{ scale: 1.04 }}
                        transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      >
                        <span ref={stat.ref} className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#8B5E30] font-medium">{stat.init}</span>
                        <p className="text-[#5A3A20] text-xs mt-1.5 sm:mt-2 font-body font-medium">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <ImageFrame
                src={images.schoolWelcome}
                alt="บรรยากาศโรงเรียน"
                overlayStrength="medium"
                className="aspect-video rounded-2xl sm:rounded-3xl ring-2 ring-[#C4934A]/15"
                overlay={
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-white text-sm font-bold">บรรยากาศการเรียนการสอน</p>
                    <p className="text-white/90 text-xs mt-0.5 font-body">สภาพแวดล้อมจริง · เรียนได้ทุกวัน</p>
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
      <section id="courses" className="py-20 sm:py-28 lg:py-32 relative bg-white">
        <div className="pointer-events-none absolute -bottom-28 -right-28 w-80 h-80 rounded-full bg-[#8B5E30]/10 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <SectionLabel>หลักสูตร</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-5xl font-light text-[#1A0E06] mb-4 sm:mb-5">
              เลือกเรียนตาม<span className="text-[#8B5E30] font-medium">เป้าหมายของคุณ</span>
            </motion.h2>
            <motion.p variants={staggerItem} className="text-[#5A3A20] text-sm sm:text-base font-body leading-relaxed font-medium">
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
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border-2 transition-all duration-500 card-shadow ${
                  course.best
                    ? "border-[#C4934A]/60 shadow-2xl shadow-[#C4934A]/15"
                    : "border-[#1A0E06]/12 hover:border-[#C4934A]/40"
                }`}
                style={{ background: "#FFFFFF" }}
              >
                {course.best && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.75, y: -5 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                    className="absolute top-4 right-4 z-20"
                  >
                    <span className="rounded-full bg-[#C4934A] text-white text-[9px] px-3 py-1 font-bold tracking-wider uppercase shadow-lg shadow-[#C4934A]/30">
                      คุ้มที่สุด
                    </span>
                  </motion.div>
                )}

                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    style={{ filter: "contrast(1.1) saturate(1.06)" }}
                  />
                  {/* Strong gradient overlay on course images */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0503]/70 via-[#0A0503]/20 to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="text-[9px] tracking-widest uppercase text-white bg-[#1A0E06]/70 rounded-full px-2.5 py-1 backdrop-blur-sm font-body font-bold ring-1 ring-white/20">
                      {course.tag}
                    </span>
                  </div>
                  {/* Image title overlay */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <p className="text-white font-bold text-sm font-display drop-shadow-md">{course.title}</p>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6 gap-4">
                  <p className="text-[#8B5E30] text-[10px] tracking-wide uppercase font-body font-bold">{course.hours}</p>

                  <ul className="space-y-2.5 flex-1">
                    {course.details.map((d) => (
                      <li key={d} className="flex gap-2.5 items-start">
                        <span className="mt-1 shrink-0 w-3.5 h-3.5 rounded-full bg-[#C4934A]/20 flex items-center justify-center text-[#8B5E30]">
                          <CheckIcon />
                        </span>
                        <span className="text-[#4A2E18] text-xs leading-relaxed font-body font-medium">{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t-2 border-[#C4934A]/15">
                    <motion.a
                      href="#contact"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className={`w-full flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition-all duration-300 touch-manipulation ${
                        course.best
                          ? "bg-[#C4934A] text-white hover:bg-[#A0714F] shadow-lg shadow-[#C4934A]/30"
                          : "border-2 border-[#C4934A]/40 text-[#8B5E30] hover:bg-[#C4934A]/10 hover:border-[#C4934A]/70"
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
      <section className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
            <SectionLabel>เหมาะสำหรับ</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-5xl font-light text-[#1A0E06] mb-10 sm:mb-12 max-w-xl">
              หลักสูตรนี้<span className="text-[#8B5E30] font-medium">เหมาะสำหรับ…</span>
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
                  whileHover={{ scale: 1.03, borderColor: "rgba(196,147,74,0.55)", backgroundColor: "rgba(196,147,74,0.04)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="flex items-center gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-[#1A0E06]/10 bg-white cursor-default touch-manipulation card-shadow"
                >
                  <span className="font-display text-[#C4934A] text-sm font-medium shrink-0">{item.num}</span>
                  <p className="text-[#3B2415] text-sm font-body font-semibold">{item.text}</p>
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
      <section id="gallery" className="py-20 sm:py-28 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-10 sm:mb-12">
            <SectionLabel>บรรยากาศและภาพรวม</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-[#1A0E06]">
              ชมบรรยากาศ<span className="text-[#8B5E30] font-medium">สถาบัน</span>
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
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: i * 0.09, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.025, zIndex: 10 }}
                className={`relative overflow-hidden rounded-xl sm:rounded-2xl group cursor-pointer ring-1 ring-[#1A0E06]/12 hover:ring-[#C4934A]/40 transition-all ${img.span} ${img.aspect}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  style={{ filter: "contrast(1.1) saturate(1.08)" }}
                />
                {/* Always-visible bottom gradient on gallery images */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0503]/60 via-[#0A0503]/15 to-transparent" />
                {/* Label always visible */}
                <p className="absolute bottom-3 left-3 text-white text-xs font-bold font-body drop-shadow-md">
                  {img.alt}
                </p>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0503]/75 via-[#0A0503]/30 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.28 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-10 sm:mb-12">
            <SectionLabel>เสียงจากศิษย์เก่า</SectionLabel>
            <motion.h2 variants={staggerItem} className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-[#1A0E06]">
              ผลลัพธ์จาก<span className="text-[#8B5E30] font-medium">นักเรียนจริง</span>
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
              <TiltCard key={i}>
                <motion.div
                  variants={staggerItem}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#1A0E06]/10 hover:border-[#C4934A]/40 p-6 sm:p-7 space-y-4 transition-colors duration-300 cursor-default card-shadow h-full"
                >
                  <div className="flex gap-1">
                    {[...Array(t.stars)].map((_, j) => (
                      <motion.div
                        key={j}
                        initial={{ scale: 0, rotate: -20 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * j + i * 0.1, type: "spring", stiffness: 350 }}
                      >
                        <StarIcon filled />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-[#3B2415] text-sm leading-relaxed font-body font-medium italic">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-2 border-t-2 border-[#C4934A]/15">
                    <div className="w-10 h-10 rounded-full bg-[#C4934A]/15 border-2 border-[#C4934A]/35 flex items-center justify-center font-display text-[#8B5E30] text-base font-medium shrink-0">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-[#1A0E06] text-sm font-bold">{t.name}</p>
                      <p className="text-[#6B4530] text-xs font-body font-medium">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </motion.div>
        </div>
      </section>

      <LineDivider />

      {/* ══════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════ */}
      <section id="contact" className="py-20 sm:py-28 lg:py-32 relative grain bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-7 sm:space-y-8"
            >
              <div>
                <SectionLabel>ติดต่อสอบถาม</SectionLabel>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-[#1A0E06] mb-3">
                  พร้อมเริ่มต้น<br /><span className="text-[#8B5E30] font-medium">อนาคตใหม่?</span>
                </h2>
                <p className="text-[#5A3A20] text-sm font-body font-medium">ติดต่อเราได้ตลอดเวลา ทีมงานยินดีให้คำปรึกษาฟรีโดยไม่มีข้อผูกมัด</p>
              </div>

              <div className="space-y-3">
                {[
                  { icon: <PhoneIcon />, label: "โทรศัพท์ & Line", value: "098-185-7268", href: "tel:0981857268", cta: "โทรเลย" },
                  { icon: <MapPinIcon />, label: "ที่ตั้ง", value: "โซนหลังเดอะมอลล์โคราช", href: "#", cta: "ดูแผนที่" },
                  { icon: <ClockIcon />, label: "เวลาทำการ", value: "จันทร์–อาทิตย์ 09:00–18:00", href: "#", cta: null },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ x: 5, borderColor: "rgba(196,147,74,0.45)", backgroundColor: "rgba(196,147,74,0.03)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="flex items-center gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-[#1A0E06]/10 bg-white card-shadow"
                  >
                    <span className="text-[#C4934A] shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#8B6545] text-[10px] tracking-wide uppercase mb-0.5 font-body font-bold">{item.label}</p>
                      <p className="text-[#1A0E06] text-sm font-bold truncate">{item.value}</p>
                    </div>
                    {item.cta && (
                      <a
                        href={item.href}
                        className="shrink-0 text-xs text-[#8B5E30] border-2 border-[#C4934A]/35 rounded-full px-3.5 py-1.5 hover:bg-[#C4934A]/12 hover:border-[#C4934A]/70 transition-colors font-semibold touch-manipulation"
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
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-[#C4934A] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#A0714F] transition-all shadow-xl shadow-[#C4934A]/30 hover:shadow-[#C4934A]/50 touch-manipulation"
                >
                  <PhoneIcon />
                  โทรเลย
                </MagneticButton>
                <MagneticButton
                  href="https://line.me/ti/p/~0981857268"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#C4934A]/45 px-6 py-3.5 text-sm font-bold text-[#8B5E30] hover:bg-[#C4934A]/10 hover:border-[#C4934A]/80 transition-all touch-manipulation"
                >
                  Line
                </MagneticButton>
              </div>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 sm:space-y-5"
            >
              <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#1A0E06]/10 p-5 card-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10px] text-[#8B6545] tracking-widest uppercase font-body font-bold">แผนที่</p>
                    <p className="text-[#1A0E06] text-sm font-bold">โซนหลังเดอะมอลล์โคราช</p>
                  </div>
                </div>
                <div className="h-44 sm:h-52 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#FAF0E2] via-white to-[#F5E8D5] border-2 border-dashed border-[#C4934A]/35 flex flex-col items-center justify-center gap-3">
                  <span className="text-[#C4934A]"><MapPinIcon /></span>
                  <p className="text-[#4A2E18] text-sm text-center font-body font-semibold">
                    ใส่ Google Maps iFrame ที่นี่<br />
                    <span className="text-[#8B6545] text-xs font-normal">แทนที่ด้วยลิงก์ตำแหน่งจริง</span>
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#8B5E30] border-2 border-[#C4934A]/35 rounded-full px-4 py-1.5 hover:bg-[#C4934A]/12 transition-colors font-bold touch-manipulation"
                  >
                    เปิด Google Maps
                  </a>
                </div>
              </div>

              {/* Quick form */}
              <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#C4934A]/25 p-5 sm:p-6 card-shadow">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C4934A] to-transparent rounded-t-3xl" />
                <p className="text-[10px] text-[#8B5E30] tracking-widest uppercase font-body font-bold mb-1">ลงทะเบียนสอบถาม</p>
                <p className="text-[#1A0E06] text-sm font-bold mb-4">กรอกข้อมูล รับคำปรึกษาฟรี</p>
                <QuickForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════ */}
      <section className="relative py-16 sm:py-20 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#C4934A]/15 blur-3xl" />
          <div className="absolute -bottom-28 -left-28 w-[520px] h-[520px] rounded-full bg-[#8B5E30]/12 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative px-2 sm:px-4 py-8 sm:py-10 border-2 border-[#C4934A]/20 rounded-3xl bg-white/60 backdrop-blur-sm card-shadow"
          >
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#C4934A]/60 to-transparent rounded-t-3xl" />
            <motion.div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C4934A]/10 blur-3xl"
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <Lotus className="absolute -right-2 top-1/2 w-44 sm:w-56 h-44 sm:h-56 opacity-20 pointer-events-none -translate-y-1/2" />

            <div className="relative text-center space-y-5 sm:space-y-6">
              <p className="text-[#8B6545] text-[10px] sm:text-xs tracking-[0.4em] uppercase font-body font-bold">
                อนาคตที่ดีเริ่มต้นจากการตัดสินใจ
              </p>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-light text-[#1A0E06]">
                พร้อมเปลี่ยนชีวิต<br />
                <span className="text-[#8B5E30] font-medium">เพียงก้าวแรก</span>
              </h2>
              <p className="text-[#5A3A20] text-sm max-w-md mx-auto font-body font-medium">
                โทรหาเราวันนี้ รับคำปรึกษาฟรี ไม่มีข้อผูกมัด
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-2">
                <MagneticButton
                  href="tel:0981857268"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#C4934A] px-8 sm:px-10 py-4 text-sm sm:text-base font-bold text-white hover:bg-[#A0714F] transition-all shadow-2xl shadow-[#C4934A]/30 touch-manipulation"
                >
                  <PhoneIcon />
                  โทร 098-185-7268
                </MagneticButton>
                <MagneticButton
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#8B5E30]/40 bg-white px-7 sm:px-8 py-3.5 text-sm font-bold text-[#5A3A20] hover:bg-[#8B5E30]/8 hover:border-[#8B5E30]/70 transition-all touch-manipulation"
                >
                  ขอคำปรึกษา
                  <ArrowRightIcon size={14} />
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <div className="relative -mb-1 bg-white">
        <svg viewBox="0 0 1440 140" className="w-full h-16 sm:h-24" preserveAspectRatio="none">
          <path fill="#6B3F1E" d="M0,70 C240,120 480,20 720,70 C960,120 1200,20 1440,70 L1440,140 L0,140 Z" />
        </svg>
      </div>
      <footer style={{ background: "#6B3F1E" }} className="py-10 sm:py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 pb-8 sm:pb-10 border-b border-white/20">
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <img src={images.logo} alt="โลโก้"
                  className="h-12 sm:h-14 w-12 sm:w-14 rounded-2xl object-cover ring-2 ring-[#D4A96A]/30 shrink-0" />
                <div>
                  <p className="text-white font-bold text-sm leading-tight">โรงเรียนฐิติพันธุ์สอนนวดไทยสปา</p>
                  <p className="text-white/80 text-xs mt-1 font-body">Thitipun Thai Spa Massage School</p>
                  <p className="text-white/75 text-xs font-body">โพธิ์ มาสซาจโคราช</p>
                </div>
              </div>
              <p className="text-white/85 text-xs font-body leading-relaxed">อนาคตที่ดีเริ่มต้นจากการกล้าตัดสินใจเพียงครั้งเดียว</p>
            </div>

            <div>
              <p className="text-white/90 text-[10px] tracking-widest uppercase mb-4 font-body font-bold">เมนู</p>
              <div className="space-y-2.5 sm:space-y-3">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    whileHover={{ x: 4, color: "#F6E6D1" }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="block text-sm text-white/80 font-body font-medium py-0.5"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-white/90 text-[10px] tracking-widest uppercase mb-4 font-body font-bold">ติดต่อ</p>
              <div className="space-y-3">
                <a href="tel:0981857268" className="flex items-center gap-2.5 text-sm text-white/85 hover:text-white transition-colors font-body font-medium touch-manipulation">
                  <span><PhoneIcon /></span>098-185-7268
                </a>
                <p className="flex items-center gap-2.5 text-sm text-white/80 font-body font-medium">
                  <span><MapPinIcon /></span>หลังเดอะมอลล์โคราช
                </p>
                <p className="flex items-center gap-2.5 text-sm text-white/80 font-body font-medium">
                  <span><ClockIcon /></span>จ–อา 09:00–18:00
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-white/70 font-body font-medium">
            <p>© {new Date().getFullYear()} Thitipun Thai Spa Massage School. All rights reserved.</p>
            <div className="flex items-center gap-1.5">
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-[#D4A96A]"
              />
              <span>ยินดีให้คำปรึกษาฟรีทุกวัน</span>
            </div>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}

// ─── Quick Form ───────────────────────────────────────────────
function QuickForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", course: "" });
  const [focused, setFocused] = useState<string | null>(null);

  if (sent) return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-8 sm:py-10"
    >
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 280, damping: 16 }}
        className="w-14 h-14 rounded-full bg-[#C4934A]/18 border-2 border-[#C4934A]/45 flex items-center justify-center mx-auto mb-4 text-[#8B5E30]"
      >
        <CheckIcon />
      </motion.div>
      <p className="text-[#1A0E06] font-bold mb-1.5">ส่งข้อมูลเรียบร้อย</p>
      <p className="text-[#5A3A20] text-sm font-body font-medium">เจ้าหน้าที่จะติดต่อกลับเร็วๆ นี้</p>
    </motion.div>
  );

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-3">
      {[
        { type: "text", placeholder: "ชื่อ-นามสกุล", key: "name", value: form.name },
        { type: "tel", placeholder: "เบอร์โทรศัพท์", key: "phone", value: form.phone },
      ].map((field) => (
        <motion.div key={field.key} variants={staggerItem} className="relative">
          <input
            type={field.type}
            placeholder={field.placeholder}
            value={field.value}
            onFocus={() => setFocused(field.key)}
            onBlur={() => setFocused(null)}
            onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
            className="w-full bg-white border-2 border-[#1A0E06]/15 rounded-xl px-4 py-3.5 text-sm text-[#1A0E06] placeholder-[#8B6545]/60 focus:outline-none focus:border-[#C4934A]/70 transition-all font-body font-medium touch-manipulation"
            style={{ boxShadow: focused === field.key ? "0 0 0 4px rgba(196,147,74,0.12)" : "none" }}
          />
        </motion.div>
      ))}
      <motion.div variants={staggerItem} className="relative">
        <select
          value={form.course}
          onFocus={() => setFocused("course")}
          onBlur={() => setFocused(null)}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          className="w-full bg-white border-2 border-[#1A0E06]/15 rounded-xl px-4 py-3.5 text-sm text-[#1A0E06] focus:outline-none focus:border-[#C4934A]/70 transition-all font-body font-medium appearance-none touch-manipulation"
          style={{ boxShadow: focused === "course" ? "0 0 0 4px rgba(196,147,74,0.12)" : "none" }}
        >
          <option value="" style={{ color: "#8B6545" }}>สนใจหลักสูตรใด?</option>
          <option value="thai">นวดไทยเพื่อสุขภาพ</option>
          <option value="foot">นวดเท้าเพื่อสุขภาพ</option>
          <option value="aroma">นวดน้ำมันอโรมา</option>
          <option value="package">แพ็กเกจครบ 3 หลักสูตร</option>
        </select>
      </motion.div>
      <motion.div variants={staggerItem}>
        <MagneticButton
          onClick={() => { if (form.name && form.phone) setSent(true); }}
          className="w-full rounded-xl bg-[#C4934A] py-3.5 text-sm font-bold text-white hover:bg-[#A0714F] transition-colors shadow-lg shadow-[#C4934A]/25 touch-manipulation"
        >
          ส่งข้อมูล
        </MagneticButton>
      </motion.div>
      <motion.p variants={staggerItem} className="text-center text-[10px] text-[#8B6545] font-body font-medium">
        ข้อมูลของคุณจะถูกเก็บเป็นความลับ
      </motion.p>
    </motion.div>
  );
}