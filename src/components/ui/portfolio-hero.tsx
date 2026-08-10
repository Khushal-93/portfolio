import React, { useState, useEffect, useRef, useMemo } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

// ─── BlurText animation component ────────────────────────────────────────────
interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  className?: string;
  style?: React.CSSProperties;
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  animateBy = "words",
  direction = "top",
  className = "",
  style,
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const segments = useMemo(
    () => (animateBy === "words" ? text.split(" ") : text.split("")),
    [text, animateBy]
  );

  return (
    <p ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {segments.map((segment, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            filter: inView ? "blur(0px)" : "blur(10px)",
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translateY(0)"
              : `translateY(${direction === "top" ? "-20px" : "20px"})`,
            transition: `all 0.55s ease-out ${i * delay}ms`,
          }}
        >
          {segment}
          {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
};

// ─── Nav items ───────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "HOME",         href: "#hero",         highlight: true },
  { label: "ABOUT",        href: "#about" },
  { label: "SKILLS",       href: "#skills" },
  { label: "EXPERIENCE",   href: "#experience" },
  { label: "SERVICES",     href: "#services" },
  { label: "PROJECTS",     href: "#projects" },
  { label: "TESTIMONIALS", href: "#testimonials" },
  { label: "CONTACT",      href: "#contact" },
];

const LIME = "#C3E41D";

// ─── Main Component ──────────────────────────────────────────────────────────
export interface PortfolioHeroProps {
  firstName?: string;   // line 1 of huge display name
  lastName?: string;    // line 2 of huge display name
  tagline?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  /** signature letter shown in centre of nav */
  initial?: string;
}

const PortfolioHero: React.FC<PortfolioHeroProps> = ({
  firstName  = "KHUSHAL",
  lastName   = "CHOUDHARY",
  tagline    = "Designing human experiences in code.",
  avatarSrc  = "/avatar.jpg",
  avatarAlt  = "Khushal Gorkharam Choudhary",
  initial    = "K",
}) => {
  const [isDark, setIsDark]       = useState(true);
  const [menuOpen, setMenuOpen]   = useState(false);
  const menuRef   = useRef<HTMLDivElement>(null);
  const btnRef    = useRef<HTMLButtonElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        menuOpen &&
        menuRef.current &&
        btnRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !btnRef.current.contains(e.target as Node)
      )
        setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const bg    = isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)";
  const color = isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: bg, color }}
    >
      {/* ── HEADER / NAV ─────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-5">
        <nav className="flex items-center justify-between max-w-screen-2xl mx-auto">

          {/* Hamburger + Dropdown */}
          <div className="relative">
            <button
              ref={btnRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 transition-colors duration-300 z-50 text-neutral-500 hover:text-black dark:hover:text-white cursor-pointer"
            >
              {menuOpen
                ? <X className="w-8 h-8 transition-colors duration-300" strokeWidth={2} />
                : <Menu className="w-8 h-8 transition-colors duration-300" strokeWidth={2} />
              }
            </button>

            {menuOpen && (
              <div
                ref={menuRef}
                className="absolute top-full left-0 w-52 md:w-60 shadow-2xl mt-2 ml-3 p-4 rounded-xl z-[100] transition-colors duration-300"
                style={{
                  backgroundColor: isDark ? "hsl(0 0% 5%)" : "hsl(0 0% 98%)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
                  backdropFilter: "blur(16px)",
                }}
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="block text-lg font-bold tracking-tight py-1.5 px-2 rounded-md transition-all duration-200 cursor-pointer"
                    style={{
                      color: item.highlight ? LIME : color,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = LIME;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = item.highlight ? LIME : color;
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Signature */}
          <div
            className="text-4xl select-none"
            style={{
              color,
              fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
            }}
          >
            {initial}
          </div>

          {/* Theme Toggle Button (for Hero Landing Page) */}
          <button
            type="button"
            onClick={toggleTheme}
            className="relative w-16 h-8 rounded-full hover:opacity-80 transition-opacity cursor-pointer"
            style={{ backgroundColor: isDark ? "hsl(0 0% 15%)" : "hsl(0 0% 90%)" }}
            aria-label="Toggle theme"
          >
            <div
              className="absolute top-1 left-1 w-6 h-6 rounded-full transition-transform duration-300 shadow-md"
              style={{
                backgroundColor: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                transform: isDark ? "translateX(2rem)" : "translateX(0)",
              }}
            />
          </button>
        </nav>
      </header>

      {/* ── HERO BODY ─────────────────────────────────────────────── */}
      <main className="relative flex-1 flex flex-col min-h-screen">

        {/* Centered Main Name - Always Perfectly Centered */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4 pointer-events-none select-none">
          <div className="relative text-center">
            {/* Line 1 */}
            <div>
              <BlurText
                text={firstName}
                delay={80}
                animateBy="letters"
                direction="top"
                className="font-bold text-[18vw] sm:text-[18vw] md:text-[17vw] lg:text-[16vw] xl:text-[15vw] leading-[0.78] tracking-tighter uppercase justify-center whitespace-nowrap"
                style={{ color: LIME, fontFamily: "'Fira Code', monospace" }}
              />
            </div>
            {/* Line 2 */}
            <div>
              <BlurText
                text={lastName}
                delay={80}
                animateBy="letters"
                direction="top"
                className="font-bold text-[18vw] sm:text-[18vw] md:text-[17vw] lg:text-[16vw] xl:text-[15vw] leading-[0.78] tracking-tighter uppercase justify-center whitespace-nowrap"
                style={{ color: LIME, fontFamily: "'Fira Code', monospace" }}
              />
            </div>

            {/* Profile Picture / 3D Avatar */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto">
              <div
                className="rounded-full overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-110 cursor-pointer"
                style={{
                  width: "clamp(56px, 9vw, 130px)",
                  height: "clamp(95px, 15vw, 220px)",
                  boxShadow: `0 0 0 3px ${LIME}66, 0 20px 60px rgba(0,0,0,0.7)`,
                }}
              >
                <img
                  src={avatarSrc}
                  alt={avatarAlt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tagline - Proper Distance Below Hero */}
        <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 lg:bottom-32 xl:bottom-36 left-1/2 -translate-x-1/2 w-full px-6">
          <div className="flex justify-center">
            <BlurText
              text={tagline}
              delay={150}
              animateBy="words"
              direction="top"
              className="text-[15px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-center transition-colors duration-300 text-neutral-500 hover:text-black dark:hover:text-white"
              style={{ fontFamily: "'Antic', sans-serif" }}
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          onClick={(e) => handleNavClick(e, "#about")}
          className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 transition-colors duration-300 text-neutral-500 hover:text-black dark:hover:text-white cursor-pointer"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-5 h-5 md:w-8 md:h-8 transition-colors duration-300" />
        </a>
      </main>
    </section>
  );
};

export default PortfolioHero;
