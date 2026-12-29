import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import PortfolioBackground from "./components/PortfolioBackground";
import ProjectCard from "./components/ProjectCard";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Globe2,
  Layers3,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { projects } from "./projects";
import SocialHero from "./components/SocialHero";
import WhatsApp from "./components/WhatsApp";
import {
  categoryLabels,
  languageNames,
  translations,
  type Language,
} from "./translations";

const categories = [
  "All Projects",
  "Web App",
  "Frontend",
  "Landing Page",
  "Full Stack",
  // "E-commerce",
] as const;
export const social = {
  github: "https://github.com/yehudahason",
  linkedin: "https://www.linkedin.com/in/yehuda-hason-974aa62ab/",
  email: "yehudaxt@gmail.com",
};

const skills = [
  "React",
  "TypeScript",
  "JavaScript",
  "Next.js",
  "Tailwind CSS",
  "HTML & CSS",
  "Go",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Supabase",
  "Git",
  "Docker",
  "Figma",
  "Vps",
  "Linux",
  "Codex",
  "Wordpress",
];
export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem("portfolio-language") === "he" ? "he" : "en";
    } catch {
      return "en";
    }
  });
  const copy = translations[language];
  const nextLanguage = language === "en" ? "he" : "en";
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      return saved
        ? saved === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return true;
    }
  });
  const [category, setCategory] =
    useState<(typeof categories)[number]>("All Projects");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    const desktopQuery = window.matchMedia("(min-width: 721px)");
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onMediaChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onMediaChange);
    };
  }, [mobileOpen]);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "he" ? "rtl" : "ltr";
    document.title = copy.pageTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", copy.pageDescription(projects.length));
    try {
      localStorage.setItem("portfolio-language", language);
    } catch {}
  }, [language, copy]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (category === "All Projects" || p.category === category) &&
          [
            p.title,
            p.description,
            p.he.title,
            p.he.description,
            p.stack.join(" "),
          ]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase().trim()),
      ),
    [category, query],
  );
  const displayed =
    showAll || category !== "All Projects" || query
      ? filtered
      : filtered.slice(0, 6);
  function selectCategory(c: (typeof categories)[number]) {
    setCategory(c);
    setShowAll(false);
  }
  function closeMobile() {
    setMobileOpen(false);
  }
  return (
    <div className="site-shell">
      <a href="#home" className="skip-link">
        {copy.skipToContent}
      </a>
      <PortfolioBackground dark={dark} />
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#home" onClick={closeMobile}>
            {/* <span className="brand-symbol">
              Y<span>.</span>
            </span> */}
            {copy.portfolio && (
              <span className="brand-separator" aria-hidden="true" />
            )}
            <span className="brand-label">
              {copy.name}
              {copy.portfolio && (
                <>
                  <br />
                  {copy.portfolio}
                </>
              )}
            </span>
          </a>
          <nav aria-label={copy.mainNav}>
            <ul
              id="main-nav-list"
              className={`nav-links ${mobileOpen ? "nav-open" : ""}`}
            >
              <li>
                <a onClick={closeMobile} href="#home">
                  {copy.home}
                </a>
              </li>
              <li>
                <a onClick={closeMobile} href="#work">
                  {copy.projects}
                </a>
              </li>
              <li>
                <a onClick={closeMobile} href="#about">
                  {copy.about}
                </a>
              </li>
              <li>
                <a onClick={closeMobile} href="#contact">
                  {copy.contact}
                </a>
              </li>
            </ul>
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="language-toggle"
              aria-label={copy.switchLanguage(languageNames[nextLanguage])}
              onClick={() => setLanguage(nextLanguage)}
            >
              <span lang={nextLanguage}>{languageNames[nextLanguage]}</span>
            </button>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? copy.switchToLight : copy.switchToDark}
              title={dark ? copy.lightMode : copy.darkMode}
            >
              {dark ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
            <a href="#contact" className="nav-contact">
              {copy.letsTalk} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              ref={menuToggleRef}
              type="button"
              className="menu-toggle"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={copy.toggleMenu}
              aria-expanded={mobileOpen}
              aria-controls="main-nav-list"
            >
              {mobileOpen ? (
                <X size={23} aria-hidden="true" />
              ) : (
                <Menu size={23} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="home" tabIndex={-1}>
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" aria-hidden="true" />{" "}
              {copy.available}
            </div>
            <h1>
              {copy.heroStart}
              <br />
              <span>{copy.heroAccent}</span>
              <br />
              {copy.heroEnd}
              <span className="period">.</span>
            </h1>
            <p className="hero-intro">
              {copy.greeting} <strong>{copy.firstName}</strong> {copy.intro}
            </p>
            <div className="hero-buttons">
              <a href="#work" className="primary-btn">
                {copy.explore} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="#about" className="secondary-btn">
                {copy.moreAbout} <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
            <SocialHero language={language} />
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-glow" />
            <div className="visual-card code-card" dir="ltr">
              <div className="code-card-head">
                <span className="code-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>developer.tsx</span>
                <Code2 size={15} />
              </div>
              <div className="code-lines">
                <div>
                  <em>const</em> developer = {"{"}
                </div>
                <div className="indent">
                  name:{" "}
                  <strong>
                    '<bdi>{copy.name}</bdi>'
                  </strong>
                  ,
                </div>
                <div className="indent">
                  role:{" "}
                  <strong>
                    '<bdi>{copy.role}</bdi>'
                  </strong>
                  ,
                </div>
                <div className="indent">
                  passion:{" "}
                  <strong>
                    '<bdi>{copy.passion}</bdi>'
                  </strong>
                  ,
                </div>
                {/* <div className="indent">
                  projects: <b>40</b>,
                </div> */}
                <div>
                  <span>{"}"}</span>;
                </div>
                <div className="code-spacer" />
                <div>
                  <em>developer</em>.build(
                  <strong>
                    '<bdi>{copy.awesome}</bdi>'
                  </strong>
                  );
                </div>
              </div>
            </div>
            <div className="float-chip top-chip">
              <span className="chip-icon">
                <Globe2 size={19} />
              </span>
              {/* <span>
                
                <small>Built & launched</small>
              </span> */}
            </div>
            <div className="float-chip bottom-chip">
              <span className="chip-icon check-icon">
                <Check size={18} />
              </span>
              <span>
                <strong>{copy.responsive}</strong>
                <small>{copy.everyScreen}</small>
              </span>
            </div>
          </div>
        </section>

        <section className="stats-wrap">
          <div className="container stats">
            {/* <div>
              <p>Projects delivered</p>
            </div> */}
            <span className="stat-separator" aria-hidden="true" />
            <div>
              <strong dir="ltr">
                {skills.length}
                <span>+</span>
              </strong>
              <p>{copy.technologies}</p>
            </div>
            <span className="stat-separator" aria-hidden="true" />
            <div>
              <strong dir="ltr">
                100<span>%</span>
              </strong>
              <p>{copy.craft}</p>
            </div>
            <span className="stat-separator" aria-hidden="true" />
            <div>
              <strong>∞</strong>
              <p>{copy.ideas}</p>
            </div>
          </div>
        </section>

        <section id="work" className="section work-section container">
          <div className="section-kicker">
            <span>01 / {copy.selectedWork}</span>
            <span className="section-line" aria-hidden="true" />
          </div>
          <div className="section-heading">
            <div>
              <h2>
                {copy.latestStart} <span>{copy.latestAccent}</span>
              </h2>
              <p>{copy.workDescription}</p>
            </div>
            <div className="project-count">
              <Layers3 size={19} aria-hidden="true" />
              {copy.projectCount(projects.length)}
            </div>
          </div>
          <div className="work-toolbar">
            <div
              className="filters"
              role="group"
              aria-label={copy.projectCategory}
            >
              {categories.map((c) => (
                <button
                  type="button"
                  className={category === c ? "active" : ""}
                  aria-pressed={category === c}
                  onClick={() => selectCategory(c)}
                  key={c}
                >
                  {categoryLabels[language][c]}
                </button>
              ))}
            </div>
            <label className="search-box">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                dir={query ? "auto" : undefined}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchProjects}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {filtered.length ? copy.resultsCount(filtered.length) : copy.noProjects}
          </p>
          {displayed.length ? (
            <div className="projects-grid">
              {displayed.map((p) => (
                <ProjectCard key={p.id} project={p} language={language} />
              ))}
            </div>
          ) : (
            <div className="empty-state">{copy.noProjects}</div>
          )}
          {!showAll &&
            category === "All Projects" &&
            !query &&
            filtered.length > 6 && (
              <button
                type="button"
                className="view-all"
                onClick={() => setShowAll(true)}
              >
                {copy.viewAll(projects.length)}{" "}
                <ArrowRight
                  className="directional-icon"
                  size={19}
                  aria-hidden="true"
                />
              </button>
            )}
          {showAll && category === "All Projects" && !query && (
            <button
              type="button"
              className="view-all"
              onClick={() => {
                setShowAll(false);
                const reducedMotion = window.matchMedia(
                  "(prefers-reduced-motion: reduce)",
                ).matches;
                document.getElementById("work")?.scrollIntoView({
                  behavior: reducedMotion ? "auto" : "smooth",
                });
              }}
            >
              {copy.showLess}{" "}
              <ArrowDown className="rotate-180" size={18} aria-hidden="true" />
            </button>
          )}
        </section>

        <section id="about" className="about-section">
          <div className="container">
            <div className="section-kicker">
              <span>02 / {copy.aboutMe}</span>
              <span className="section-line" aria-hidden="true" />
            </div>
            <div className="about-grid">
              <div>
                <h2>
                  {copy.aboutTitle}
                  <br />
                  <span>{copy.aboutAccent}</span>
                </h2>
                <div className="about-decoration" dir="ltr" aria-hidden="true">
                  <span>&lt;/&gt;</span>
                </div>
              </div>
              <div className="about-copy">
                <p>{copy.aboutFirst}</p>
                <p>{copy.aboutSecond}</p>
                <h3>{copy.toolbox}</h3>
                <div className="skills">
                  {skills.map((skill) => (
                    <span key={skill} dir="ltr" lang="en">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section container">
          <div className="contact-panel">
            <div className="contact-glow" aria-hidden="true" />
            <div className="section-kicker">03 / {copy.getInTouch}</div>
            <h2>
              {copy.contactStart}
              <br />
              {copy.contactMiddle && `${copy.contactMiddle} `}
              <em>{copy.contactAccent}</em>
            </h2>
            <p>{copy.contactDescription}</p>
            <a href={`mailto:${social.email}`} className="primary-btn">
              {copy.emailMe} <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <div className="contact-bottom">
              <span>{copy.contactTagline}</span>
              <SocialHero language={language} />
            </div>
          </div>
        </section>
      </main>
      <footer className="footer container">
        <div className="footer-brand">
          {/* <span>
            Y<span>.</span>
          </span> */}
          {copy.designed && <small>{copy.designed}</small>}
        </div>
        <p>
          <bdi dir="ltr">© {new Date().getFullYear()}</bdi> {copy.name}.{" "}
          {copy.rightsReserved}
        </p>
        <div className="footer-links">
          <a href="#home">
            {copy.backToTop} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
      <WhatsApp padding={2} language={language} />
    </div>
  );
}
