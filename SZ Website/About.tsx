Here is your complete, updated **`About.tsx`** with the **View certificate** link inside the **MSME Certificate** card updated to `/udyam-certificate.pdf` (`target="_blank" rel="noopener noreferrer"`). Everything else—including your styling, layout, and the 7 updated `carouselItems`—is unchanged.

### Steps to apply in GitHub

1. On your open **`About.tsx`** tab, click the **pencil (Edit)** icon in the top-right corner of the code viewer.
2. Click inside the code box, press **Ctrl + A** (or **Cmd + A**), and paste the code below.
3. Click **Commit changes...** → **Commit directly to `main`**, wait about a minute for GitHub Actions to finish, and hard-refresh your live site (**Ctrl + Shift + R** / **Cmd + Shift + R**).

```tsx
import { useEffect, useRef, useState } from "react";
import { ArrowRight, HeartHandshake, Lightbulb, ShieldCheck, Target, UsersRound } from "lucide-react";
import { Link } from "wouter";
import AtlasSash from "./AtlasSash";
import ParticleDrift from "./ParticleDrift";

const values = [
  { icon: HeartHandshake, title: "People-first", text: "We create better outcomes for employers and candidates by listening to both sides of the opportunity." },
  { icon: Target, title: "Built for impact", text: "Our work is practical, measurable, and designed to improve hiring, skills, and workforce continuity." },
  { icon: ShieldCheck, title: "Transparent & reliable", text: "We show up with professional service delivery, clear communication, and compliance-aware processes." },
  { icon: Lightbulb, title: "Always learning", text: "We help people keep growing through upskilling, mentorship, project work, and real-world exposure." },
];

function TypeoutValueCard({ value, index, active }: { value: typeof values[number]; index: number; active: boolean }) {
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (!active) return;
    let cursor = 0;
    let interval: number | undefined;
    const delay = window.setTimeout(() => {
      interval = window.setInterval(() => {
        cursor += 1;
        setTypedText(value.text.slice(0, cursor));
        if (cursor >= value.text.length && interval) window.clearInterval(interval);
      }, 18);
    }, index * 180 + 260);
    return () => { window.clearTimeout(delay); if (interval) window.clearInterval(interval); };
  }, [active, index, value.text]);

  return <article className={`value-card social-value-card ${active ? "social-value-card-visible" : ""}`}><div className="social-card-title"><span className="social-status-dot" /> {value.title}</div><p className="social-card-body">{typedText}<span className="typing-cursor" aria-hidden="true" /></p></article>;
}

const impactStats = [
  { target: 5, suffix: "+", label: "Companies supported", detail: "Trusted workforce partner" },
  { target: 10, suffix: "+", label: "Vendor partners", detail: "A growing delivery network" },
  { target: 500, suffix: "+", label: "Employees sourced", detail: "Every quarter" },
  { target: 4, suffix: "", label: "States in INDIA", detail: "Local expertise, national ambition" },
];

function AnimatedStat({ target, suffix, label, detail, index, active }: { target: number; suffix: string; label: string; detail: string; index: number; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const delay = window.setTimeout(() => {
      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / 1050, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, index * 140);
    return () => { window.clearTimeout(delay); window.cancelAnimationFrame(frame); };
  }, [active, index, target]);

  return <article className={`history-card impact-stat-card ${active ? "impact-stat-card-visible" : ""}`}><div className="history-card-top"><span>0{index + 1}</span></div><div className="impact-stat-number" aria-label={`${target}${suffix} ${label}`}>{value}{suffix}</div><h3>{label}</h3><p>{detail}</p></article>;
}

const foundingMembers = [
  { name: "B Swetha", role: "Designated Partner" },
  { name: "Y Vineeth Kumar", role: "Designated Partner" },
];

const corporateTeam = [
  { name: "", role: "" },
  { name: "", role: "" },
];

const leaders = [
  { name: "", role: "" },
];

const carouselItems = [
  {
    src: "/my-card-1.png",
    title: "State-Rooted Operations",
    alt: "Government of Andhra Pradesh regional reference",
    sub: "Grounded in Andhra Pradesh with regional workforce familiarity.",
  },
  {
    src: "/my-card-2.png",
    title: "Tax & Statutory Alignment",
    alt: "Income Tax Department compliance reference",
    sub: "Operates within standard Indian tax and reporting frameworks.",
  },
  {
    src: "/my-card-3.png",
    title: "LLP Registration & Governance",
    alt: "Ministry of Corporate Affairs LLP governance",
    sub: "Registered LLP entity under the Ministry of Corporate Affairs.",
  },
  {
    src: "/my-card-4.png",
    title: "Provident Fund Readiness",
    alt: "EPFO provident fund compliance",
    sub: "Aligned with Employees' Provident Fund statutory processes.",
  },
  {
    src: "/my-card-5.png",
    title: "Employee Health Coverage Alignment",
    alt: "ESIC social security alignment",
    sub: "Familiar with ESIC social security and compliance workflows.",
  },
  {
    src: "/my-card-6.jpg",
    title: "GST Registered — 37AFZFS2451K1Z6",
    alt: "GST registration 37AFZFS2451K1Z6",
    sub: "Registered for Goods and Services Tax on staffing and HR services.",
  },
  {
    src: "/my-card-7.png",
    title: "Udyam-Registered Micro Enterprise",
    alt: "MSME Udyam registration UDYAM-AP-23-0094171",
    sub: "Certified under Udyam (UDYAM-AP-23-0094171) with MSME credentials.",
  },
];

export default function About() {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLElement>(null);
  const [valuesVisible, setValuesVisible] = useState(false);
  const valuesRef = useRef<HTMLElement>(null);
  const carouselRowRef = useRef<HTMLUListElement>(null);

  const atlasFrameRef = useRef<HTMLDivElement>(null);
  const [atlasSize, setAtlasSize] = useState(468);

  const scrollCarousel = (dir: number) => {
    const row = carouselRowRef.current;
    if (!row) return;
    row.scrollBy({ left: dir * row.clientWidth * 0.9, behavior: "smooth" });
  };

  useEffect(() => {
    const frame = atlasFrameRef.current;
    if (!frame) return;

    const updateAtlasSize = () => {
      const frameWidth = frame.clientWidth;
      if (frameWidth > 0) {
        setAtlasSize(Math.round(frameWidth * 0.9));
      }
    };

    updateAtlasSize();
    const observer = new ResizeObserver(updateAtlasSize);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = statsRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStatsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.28 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = valuesRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setValuesVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <section 
        className="page-hero page-hero-about" 
        style={{ 
          position: "relative", 
          overflow: "hidden", 
          isolation: "isolate" 
        }}
      >
        <div 
          style={{ 
            position: "absolute", 
            top: 0, 
            left: 0, 
            width: "100%", 
            height: "100%", 
            zIndex: 1, 
            pointerEvents: "auto" 
          }}
        >
          <ParticleDrift />
        </div>

        <div 
          className="container page-hero-inner" 
          style={{ 
            position: "relative", 
            zIndex: 2, 
            pointerEvents: "none" 
          }}
        >
          <div className="eyebrow eyebrow-light" style={{ pointerEvents: "auto" }}>
            <span className="eyebrow-dot" /> About StaffzoneSolutions
          </div>
          <h1 style={{ pointerEvents: "auto" }}>
            Better work starts<br /><em>with the right people.</em>
          </h1>
          <p style={{ pointerEvents: "auto" }}>
            Based in Andhra Pradesh, we connect organisations and professionals across India through trusted staffing, HR solutions, and career-building opportunities.
          </p>
        </div>
      </section>

      <section className="section story-section">
        <div className="container story-grid">
          <div className="story-image-wrap">
            <div
              ref={atlasFrameRef}
              className="story-atlas-frame"
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "520px",
                aspectRatio: "1 / 1",
                marginInline: "auto",
                overflow: "hidden",
                borderRadius: "50%",
                background: "radial-gradient(circle at 50% 42%, #073764 0%, #021b35 58%, #010b19 100%)",
                border: "1px solid rgba(2, 227, 244, 0.45)",
                boxShadow: "0 0 42px rgba(2, 227, 244, 0.14)",
              }}
            >
              <AtlasSash
                text="StaffzoneSolutions was created to help organisations hire with confidence and help individuals access the skills, experience, and opportunities they need to succeed."
                background="transparent"
                stars={3}
                font={{
                  fontFamily: "Inter",
                  fontWeight: 500,
                  fontSize: 22,
                  lineHeight: "1.25em",
                  letterSpacing: "0em",
                }}
                textColor="#02E3F4"
                ring={{ lines: 4, radius: 110, tilt: 38, damping: 5, drift: 1.3 }}
                size={atlasSize}
                look={{ clouds: 4, lights: 4, atmosphere: "#02E3F4" }}
                sun={{ source: "cursor", angle: 155, daylight: 70 }}
                drag={true}
                hover={3}
                speed={2}
                style={{ width: "100%", height: "100%" }}
              />
            </div>
            <div className="image-note">
              <span>01</span>
              <span>People before process</span>
            </div>
          </div>
          <div className="story-copy">
            <div className="section-kicker">Our story</div>
            <h2 className="section-heading">Local expertise.<br /><span>National ambition.</span></h2>
            <p className="body-large">StaffzoneSolutions was created to help organisations hire with confidence and help individuals access the skills, experience, and opportunities they need to succeed.</p>
            <p>From recruitment and payroll to campus drives, internships, project placements, and career guidance, we bring employers and talent closer together. Our Andhra Pradesh roots keep us grounded in local relationships, while our reach helps us serve teams and professionals across the country.</p>
          </div>
        </div>
      </section>

      <section className="section compliance-section">
        <div className="container">
          <div className="section-kicker">Business credentials</div>
          <div className="compliance-intro">
            <h2 className="section-heading">Built on trust.<br /><span>Registered to deliver.</span></h2>
            <p className="body-large">Our statutory registrations and MSME certification reflect the professional foundation behind every employer and candidate relationship.</p>
          </div>
          <div className="compliance-grid">
            <article className="compliance-card">
              <span className="compliance-label">GST Registration Number</span>
              <strong>GST Registration Number: 37AFZFS2451K1Z6</strong>
              <p>Staffzone Solutions LLP is registered to provide professional staffing and HR services.</p>
            </article>
            <article className="compliance-card compliance-certificate">
              <span className="compliance-label">MSME Certificate</span>
              <strong>Udyam Registration: UDYAM-AP-23-0094171</strong>
              <p>Micro enterprise registration under the Ministry of Micro, Small & Medium Enterprises.</p>
              <a href="/udyam-certificate.pdf" target="_blank" rel="noopener noreferrer" className="button button-outline">
                View certificate <ArrowRight size={16} />
              </a>
            </article>
          </div>

          <style>{`
            .car-09,
            .car-09 *,
            .car-09 *::before,
            .car-09 *::after {
              box-sizing: border-box;
              margin: 0;
              padding: 0;
            }
            .car-09 {
              --accent: #02e3f4;
              --tile-w: clamp(250px, 31vw, 340px);
              --tile-h: clamp(210px, 24vw, 260px);
              width: 100%;
              padding: 20px 0 0;
              background: transparent;
              display: flex;
              flex-direction: column;
              justify-content: center;
            }
            .car-09__wrap {
              position: relative;
            }
            .car-09__edge {
              -webkit-mask: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent);
              mask: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent);
            }
            .car-09__row {
              list-style: none;
              display: flex;
              align-items: stretch;
              gap: 12px;
              overflow-x: auto;
              scroll-snap-type: x proximity;
              scroll-behavior: smooth;
              padding: 34px 16px;
              scrollbar-width: none;
            }
            .car-09__row::-webkit-scrollbar {
              display: none;
            }
            .car-09__row:focus-visible {
              outline: none;
            }
            .car-09__tile {
              flex: 0 0 var(--tile-w);
              scroll-snap-align: start;
              position: relative;
              transition: transform .32s cubic-bezier(.2,.8,.2,1);
              transform-origin: center center;
            }
            .car-09__tile a {
              display: block;
              position: relative;
              height: 100%;
              border-radius: 10px;
              overflow: hidden;
              text-decoration: none;
              background: rgba(11, 27, 51, 0.04);
              border: 1px solid rgba(11, 27, 51, 0.12);
              box-shadow: none;
            }
            .car-09__tile a:focus-visible {
              outline: 2px solid var(--accent);
              outline-offset: 2px;
            }
            .car-09__thumb {
              display: flex;
              align-items: center;
              justify-content: center;
              position: relative;
              width: 100%;
              height: var(--tile-h);
              padding: 8px;
              overflow: hidden;
              background: transparent;
            }
            .car-09__thumb img {
              width: 100%;
              height: 100%;
              object-fit: contain;
              object-position: center;
              border-radius: 6px;
              display: block;
            }
            .car-09__tile:hover,
            .car-09__tile:focus-within {
              transform: scale(1.16);
              z-index: 3;
            }
            .car-09__tile:hover:first-child,
            .car-09__tile:focus-within:first-child {
              transform-origin: left center;
              transform: scale(1.16) translateX(2%);
            }
            .car-09__tile:hover:last-child,
            .car-09__tile:focus-within:last-child {
              transform-origin: right center;
              transform: scale(1.16) translateX(-2%);
            }
            .car-09__meta {
              position: absolute;
              left: 0;
              right: 0;
              bottom: 0;
              padding: 28px 12px 10px;
              display: flex;
              flex-direction: column;
              gap: 2px;
              background: linear-gradient(transparent, rgba(11, 27, 51, 0.82) 55%, rgba(11, 27, 51, 0.95));
              opacity: 0;
              transition: opacity .28s ease .06s;
              pointer-events: none;
            }
            .car-09__title {
              font-size: 14px;
              font-weight: 700;
              color: #fff;
              letter-spacing: -0.01em;
              line-height: 1.2;
            }
            .car-09__sub {
              font-size: 10.5px;
              font-weight: 600;
              color: rgba(255,255,255,.78);
              letter-spacing: 0.02em;
            }
            .car-09__tile:hover .car-09__meta,
            .car-09__tile:focus-within .car-09__meta {
              opacity: 1;
            }
            .car-09__nav {
              position: absolute;
              top: 34px;
              z-index: 4;
              width: 38px;
              height: calc(100% - 68px);
              display: flex;
              align-items: center;
              justify-content: center;
              background: rgba(11, 27, 51, 0.55);
              color: #fff;
              border: 0;
              border-radius: 6px;
              padding: 0;
              cursor: pointer;
              font: inherit;
              opacity: 0;
              transition: opacity .2s, background .2s;
            }
            .car-09__nav--prev { left: 0; }
            .car-09__nav--next { right: 0; }
            .car-09__wrap:hover .car-09__nav,
            .car-09__wrap:focus-within .car-09__nav {
              opacity: 1;
            }
            .car-09__nav:hover {
              background: rgba(11, 27, 51, 0.85);
            }
            .car-09__nav:focus-visible {
              opacity: 1;
              outline: 2px solid var(--accent);
              outline-offset: -4px;
            }
            @media (max-width: 640px) {
              .car-09 {
                --tile-w: clamp(210px, 68vw, 270px);
                --tile-h: 195px;
              }
              .car-09__nav {
                display: none;
              }
            }
            @media (prefers-reduced-motion: reduce) {
              .car-09__tile,
              .car-09__meta,
              .car-09__row,
              .car-09__nav {
                transition: none;
                scroll-behavior: auto;
              }
            }
          `}</style>

          <div className="car-09" style={{ marginTop: "32px" }} aria-label="Business credentials and highlights">
            <div className="car-09__wrap">
              <button
                type="button"
                className="car-09__nav car-09__nav--prev"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll row left"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="car-09__edge">
                <ul ref={carouselRowRef} className="car-09__row" tabIndex={0} role="group" aria-label="Scrollable business credentials">
                  {carouselItems.map((item) => (
                    <li className="car-09__tile" key={item.title}>
                      <a href="#/" title={item.sub} aria-label={item.alt}>
                        <span className="car-09__thumb">
                          <img src={item.src} alt={item.alt} />
                        </span>
                        <span className="car-09__meta">
                          <span className="car-09__title">{item.title}</span>
                          <span className="car-09__sub">{item.sub}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                className="car-09__nav car-09__nav--next"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll row right"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section ref={valuesRef} className={`section values-section social-values-section ${valuesVisible ? "social-values-visible" : ""}`}><div className="container"><div className="section-kicker">What guides us</div><div className="values-intro"><h2 className="section-heading">Our values are not<br /><span>wallpaper.</span></h2><p className="body-large">They shape how we listen, how we advise, and how we measure the work we put into the world.</p></div><div className="values-grid">{values.map((value, index) => <TypeoutValueCard value={value} index={index} active={valuesVisible} key={value.title} />)}</div></div></section>

      <section ref={statsRef} className={`section timeline-section impact-section ${statsVisible ? "impact-section-visible" : ""}`}><div className="container history-grid"><div className="history-intro"><div className="section-kicker">A little history</div><h2 className="section-heading">Growing with<br /><span>the people.</span></h2><p className="body-large">From a shared idea to an LLP with a growing South India footprint, our journey has always been shaped by relationships, reliability, and the people we support.</p></div><div className="history-cards impact-stats-grid">{impactStats.map((stat, index) => <AnimatedStat key={stat.label} {...stat} index={index} active={statsVisible} />)}</div></div></section>

      <section className="section team-section"><div className="container"><div className="section-header-row"><div><div className="section-kicker">The people behind it</div><h2 className="section-heading">The team behind<br /><span>the opportunity.</span></h2></div><UsersRound className="section-header-icon" size={34} /></div><div className="team-group"><div className="team-group-heading"><span>01</span><h3>Founding Members</h3><p>Leadership and direction for StaffzoneSolutions LLP.</p></div><div className="team-grid team-grid-two">{foundingMembers.map((member) => <div className="team-card" key={member.name}><div className="team-meta"><span className="team-role-label">Founding Member</span><h3>{member.name}</h3><p>{member.role}</p></div></div>)}</div></div><div className="team-group"><div className="team-group-heading"><span>02</span><h3>Key Managerial Personnel (KMP)</h3><p>Operational leadership supporting our organisation and partners.</p></div><div className="team-grid team-grid-two">{corporateTeam.map((member) => <div className="team-card" key={member.name}><div className="team-meta"><span className="team-role-label">KMP</span><h3>{member.name}</h3><p>{member.role}</p></div></div>)}</div></div><div className="team-group"><div className="team-group-heading"><span>03</span><h3>Leaders</h3><p>Focused leaders helping employers and talent move forward.</p></div><div className="team-grid team-grid-two">{leaders.map((member) => <div className="team-card" key={member.name}><div className="team-meta"><span className="team-role-label">Leader</span><h3>{member.name}</h3><p>{member.role}</p></div></div>)}</div></div></div></section>

      <section className="cta-section"><div className="container cta-inner"><div className="cta-mark"><UsersRound size={24} /></div><div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Work with us</div><h2>Let&apos;s build something<br /><em>worth being part of.</em></h2></div><Link href="/contact" className="button button-accent cta-button">Get in touch <ArrowRight size={17} /></Link></div></section>
    </div>
  );
}

```
