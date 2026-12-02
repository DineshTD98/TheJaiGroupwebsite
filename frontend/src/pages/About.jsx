import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSelector from "../components/LanguageSelector.jsx";
import { navCopy, aboutCopy } from "../data/translations.js";
import "./About.css";

export default function About() {
  const containerRef = useRef(null);
  const { locale, t } = useLanguage();
  const nav = navCopy[locale] || navCopy.en;
  const copy = aboutCopy[locale] || aboutCopy.en;

  useEffect(() => {
    window.scrollTo(0, 0);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const Lenis = window.Lenis;
    const NS = "http://www.w3.org/2000/svg";
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    let lenis = null;

    const yearEl = document.getElementById("aboutYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();



    /* ============ Smooth scroll (Lenis) ============ */
    if (!reduceMotion && typeof Lenis !== "undefined") {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      if (hasGSAP) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => {
          if (lenis) {
            lenis.raf(t);
            requestAnimationFrame(raf);
          }
        };
        requestAnimationFrame(raf);
      }
    }

    const handleAnchorClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(t, { offset: -70 });
      } else {
        t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    /* ============ Header ============ */
    const header = document.getElementById("aboutHeader");
    const menuBtn = document.getElementById("aboutMenuBtn");
    const nav = document.getElementById("aboutNav");
    let lastY = 0;
    const onScroll = () => {
      if (!header) return;
      const y = window.scrollY;
      header.classList.toggle("solid", y > 20);
      header.classList.toggle("hide", y > 300 && y > lastY && !nav?.classList.contains("open"));
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const handleMenuBtnClick = () => {
      if (!menuBtn || !nav) return;
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    };
    menuBtn?.addEventListener("click", handleMenuBtnClick);

    const handleNavClick = (e) => {
      if (e.target.tagName === "A" && nav && menuBtn) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    };
    nav?.addEventListener("click", handleNavClick);

    /* ============ Page trail ============ */
    const trail = {
      svg: document.getElementById("aboutTrail"),
      path: document.getElementById("aboutTrailPath"),
      mask: document.getElementById("aboutTrailMaskPath"),
      miles: document.getElementById("aboutTrailMiles"),
      lens: [],
      ys: [],
      len: 0,
    };

    function buildTrail() {
      if (!trail.svg || !trail.path || !trail.mask || !trail.miles) return;
      const doc = document.documentElement,
        H = doc.scrollHeight,
        W = doc.clientWidth;
      trail.svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      trail.svg.style.height = H + "px";
      const pad = parseFloat(getComputedStyle(doc).getPropertyValue("--pad")) || Math.min(80, Math.max(20, W * 0.05));
      const x = Math.max(16, pad * 0.45),
        sway = Math.min(pad * 0.35, 26);
      const pts = [...document.querySelectorAll(".about-page [data-milestone]")].map((s) => {
        const r = s.getBoundingClientRect();
        const h = s.querySelector("h1, h2");
        const top = (h ? h.getBoundingClientRect().top : r.top) + window.scrollY + 14;
        return { x, y: top };
      });
      if (pts.length < 2) return;
      let d = `M${pts[0].x},${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1],
          b = pts[i],
          dy = b.y - a.y,
          s = i % 2 ? sway : -sway;
        d += ` C${a.x + s},${a.y + dy * 0.35} ${b.x - s},${a.y + dy * 0.65} ${b.x},${b.y}`;
      }
      trail.path.setAttribute("d", d);
      trail.mask.setAttribute("d", d);
      trail.len = trail.path.getTotalLength();
      trail.mask.style.strokeDasharray = trail.len;
      trail.ys = pts.map((p) => p.y);
      trail.lens = [0];
      let mi = 1;
      for (let l = 4; l <= trail.len && mi < pts.length; l += 4) {
        const p = trail.path.getPointAtLength(l);
        if (p.y >= pts[mi].y - 1) {
          trail.lens.push(l);
          mi++;
        }
      }
      while (trail.lens.length < pts.length) trail.lens.push(trail.len);
      trail.miles.innerHTML = "";
      pts.forEach((p) => {
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", p.x);
        c.setAttribute("cy", p.y);
        c.setAttribute("r", 7);
        c.setAttribute("class", "milestone");
        trail.miles.appendChild(c);
      });
      updateTrail();
    }

    function updateTrail() {
      if (!trail.len || !trail.mask || !trail.miles) return;
      const target = window.scrollY + window.innerHeight * 0.62;
      let L = trail.len;
      if (reduceMotion) L = trail.len;
      else if (target <= trail.ys[0]) L = 0;
      else
        for (let i = 1; i < trail.ys.length; i++) {
          if (target < trail.ys[i]) {
            const f = (target - trail.ys[i - 1]) / (trail.ys[i] - trail.ys[i - 1]);
            L = trail.lens[i - 1] + f * (trail.lens[i] - trail.lens[i - 1]);
            break;
          }
        }
      trail.mask.style.strokeDashoffset = trail.len - L;
      [...trail.miles.children].forEach((c, i) => c.classList.toggle("on", L >= trail.lens[i] - 2));
    }
    window.addEventListener("scroll", updateTrail, { passive: true });

    /* ============ Hero route: India to Latin America ============ */
    const heroRouteEl = document.getElementById("aboutHeroRoute");
    const heroMaskPathEl = document.getElementById("aboutHeroMaskPath");
    const heroDotEl = document.getElementById("aboutHeroDot");

    if (heroRouteEl && heroMaskPathEl && heroDotEl) {
      const hrLen = heroRouteEl.getTotalLength();
      heroMaskPathEl.style.strokeDasharray = hrLen;
      const drawHero = (p) => {
        heroMaskPathEl.style.strokeDashoffset = hrLen * (1 - p);
        const pt = heroRouteEl.getPointAtLength(hrLen * p);
        heroDotEl.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      };

      if (reduceMotion) {
        drawHero(1);
      } else {
        drawHero(0);
        const t0 = performance.now() + 400,
          dur = 2400;
        const runHero = (now) => {
          const p = clamp((now - t0) / dur, 0, 1),
            e = 1 - Math.pow(1 - p, 3);
          drawHero(e);
          if (p < 1) requestAnimationFrame(runHero);
        };
        requestAnimationFrame(runHero);
      }
    }

    /* ============ Belief word by word ============ */
    const beliefEl = document.getElementById("aboutBeliefLine");
    let beliefWords = [];
    if (beliefEl) {
      const text = beliefEl.textContent.trim();
      beliefEl.innerHTML = text
        .split(/\s+/)
        .map((w) => `<span class="w">${w}</span>`)
        .join(" ");
      beliefWords = [...beliefEl.querySelectorAll(".w")];
    }
    const revealWords = (list, p) => {
      const n = Math.round(p * list.length);
      list.forEach((w, i) => (w.style.opacity = i < n ? 1 : 0.15));
    };

    /* ============ Drawn connectors ============ */
    const drawGroups = [...document.querySelectorAll(".about-page [data-draw]")].map((sec) => {
      const paths = [...sec.querySelectorAll(".draw")];
      paths.forEach((p) => {
        const L = p.getTotalLength();
        p.dataset.len = L;
        p.style.strokeDasharray = L;
        p.style.strokeDashoffset = L;
      });
      return { sec, paths };
    });
    const setGroup = (g, p) => g.paths.forEach((el) => (el.style.strokeDashoffset = el.dataset.len * (1 - p)));

    /* ============ GSAP ScrollTrigger ============ */
    if (hasGSAP && !reduceMotion) {
      gsap.registerPlugin(ScrollTrigger);

      if (beliefEl) {
        ScrollTrigger.create({
          trigger: "#aboutBeliefLine",
          start: "top 85%",
          end: "bottom 45%",
          scrub: true,
          onUpdate: (s) => revealWords(beliefWords, s.progress),
        });
      }

      gsap.from(".about-page .rule", {
        scaleX: 0,
        ease: "none",
        scrollTrigger: { trigger: "#aboutWho", start: "top 70%", end: "top 30%", scrub: true },
      });

      drawGroups.forEach((g) =>
        ScrollTrigger.create({
          trigger: g.sec,
          start: "top 70%",
          end: "center 50%",
          scrub: true,
          onUpdate: (s) => setGroup(g, s.progress),
        })
      );




      ScrollTrigger.addEventListener("refresh", buildTrail);
    } else {
      revealWords(beliefWords, 1);
      drawGroups.forEach((g) => setGroup(g, 1));
    }

    const handleWindowResize = () => {
      buildTrail();
      if (hasGSAP) ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleWindowResize);
    buildTrail();

    // Cleanup on unmount
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", updateTrail);
      window.removeEventListener("resize", handleWindowResize);
      menuBtn?.removeEventListener("click", handleMenuBtnClick);
      nav?.removeEventListener("click", handleNavClick);
      if (lenis) {
        try {
          lenis.destroy();
        } catch {
          // ignore
        }
      }
      if (hasGSAP) {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      }
    };
  }, []);

  return (
    <div className="about-page" ref={containerRef}>
      {/* Reusable symbols */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="about-s-pyramid" viewBox="0 0 400 300">
            <rect className="sil" x="0" y="260" width="400" height="40" />
            <rect className="sil" x="30" y="220" width="340" height="40" />
            <rect className="sil" x="60" y="180" width="280" height="40" />
            <rect className="sil" x="90" y="140" width="220" height="40" />
            <rect className="sil" x="120" y="100" width="160" height="40" />
            <rect className="sil" x="150" y="50" width="100" height="50" />
            <rect className="sil-hi" x="185" y="70" width="30" height="30" opacity=".9" />
            <g className="sil-hi" opacity=".55">
              <rect x="176" y="100" width="48" height="200" />
            </g>
            <g className="sil" opacity=".9">
              <rect x="180" y="100" width="40" height="200" />
            </g>
          </symbol>
          <symbol id="about-s-peaks" viewBox="0 0 500 300">
            <path
              className="sil"
              d="M0,300 C40,220 80,120 150,100 C200,90 220,200 250,230 C280,170 330,40 380,40 C430,40 460,160 500,300 Z"
            />
            <path className="sil-line" d="M150,100 L380,40" strokeDasharray="4 8" style={{ strokeWidth: 2 }} />
          </symbol>
          <symbol id="about-s-gopuram" viewBox="0 0 240 400">
            <rect className="sil" x="20" y="300" width="200" height="100" />
            <path
              className="sil"
              d="M30,300 H210 L200,255 H40 Z M45,252 H195 L185,210 H55 Z M60,207 H180 L170,165 H70 Z M75,162 H165 L155,120 H85 Z M90,117 H150 L142,80 H98 Z"
            />
            <path className="sil" d="M92,80 Q120,40 148,80 Z" />
            <g className="sil">
              <circle cx="104" cy="60" r="5" />
              <circle cx="120" cy="50" r="6" />
              <circle cx="136" cy="60" r="5" />
              <rect x="118" y="34" width="4" height="16" />
            </g>
            <path className="sil-hi" d="M95,400 V350 Q120,320 145,350 V400 Z" />
          </symbol>
          <symbol id="about-s-palm" viewBox="0 0 160 300">
            <path className="sil" d="M76,300 Q66,200 86,110 L94,112 Q80,200 90,300 Z" />
            <path
              className="sil"
              d="M90,108 Q40,70 4,118 Q46,92 90,114 Z M90,108 Q140,70 156,120 Q130,90 92,114 Z M90,106 Q70,40 30,30 Q70,60 88,110 Z M92,106 Q110,40 150,40 Q110,62 94,110 Z M90,104 Q92,50 80,10 Q100,50 96,106 Z"
            />
          </symbol>
          <symbol id="about-s-lotus" viewBox="0 0 200 120">
            <path className="sil-line" d="M100,10 C122,40 122,82 100,112 C78,82 78,40 100,10 Z" />
            <path className="sil-line" d="M100,112 C70,100 46,70 46,36 C72,46 92,74 100,112 Z" />
            <path className="sil-line" d="M100,112 C130,100 154,70 154,36 C128,46 108,74 100,112 Z" />
            <path className="sil-line" d="M100,112 C64,114 26,98 8,70 C40,68 78,84 100,112 Z" />
            <path className="sil-line" d="M100,112 C136,114 174,98 192,70 C160,68 122,84 100,112 Z" />
          </symbol>
          <pattern id="about-p-waves" width="120" height="44" patternUnits="userSpaceOnUse">
            <rect width="120" height="44" fill="#ffffff" />
            <path d="M0,22 C20,4 40,4 60,22 S100,40 120,22 V44 H0 Z" fill="#e2e2e2" />
          </pattern>
        </defs>
      </svg>

      <svg id="aboutTrail" aria-hidden="true">
        <defs>
          <mask id="aboutTrailMask" maskUnits="userSpaceOnUse">
            <path id="aboutTrailMaskPath" fill="none" stroke="#fff" strokeWidth="16" />
          </mask>
        </defs>
        <path
          id="aboutTrailPath"
          fill="none"
          stroke="#FA6426"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="1 11"
          mask="url(#aboutTrailMask)"
        />
        <g id="aboutTrailMiles" />
      </svg>

      <header className="site-header" id="aboutHeader">
        <Link className="logo" to="/" aria-label="The Jai Group home">
          <b>The Jai Group</b>
          <small>{nav.tagline}</small>
        </Link>
        <nav className="nav" id="aboutNav" aria-label="Main">
          <Link to="/">{nav.home}</Link>
          <Link to="/about-us" aria-current="page">{nav.about}</Link>
          <Link to="/services">{nav.services}</Link>
          <Link to="/our-presence">{nav.ourPresence}</Link>
          <Link to="/blog">{nav.blog}</Link>
          <Link to="/our-team">{nav.ourTeam}</Link>
          <Link to="/contact-us">{nav.contactUs}</Link>
        </nav>
        <button className="menu-btn" id="aboutMenuBtn" aria-expanded="false" aria-controls="aboutNav">
          {nav.menu}
        </button>
        <LanguageSelector />
      </header>

      <main id="top">
        {/* PAGE HERO */}
        <section className="page-hero" data-milestone="">
          <div className="wrap page-hero-grid">
            <div>
              <p className="crumbs">
                <a href="/">Home</a> / <span>About Us</span>
              </p>
              <h1>
                <span className="line">
                  <span>A boutique international</span>
                </span>
                <span className="line">
                  <span>growth advisory firm.</span>
                </span>
              </h1>
              <p className="lede">
                We are a business services firm that focuses on serving emerging market multinationals. To enhance the
                competitive advantage of our clients, we offer a wide range of business services all connected with one
                theme: globalization.
              </p>
            </div>
            <svg id="heroScene" viewBox="0 0 800 420" aria-hidden="true">
              <rect x="0" y="330" width="300" height="90" fill="#f2f2f2" />
              <rect x="300" y="330" width="220" height="90" fill="url(#about-p-waves)" />
              <rect x="520" y="330" width="280" height="90" fill="#f2f2f2" />
              <line x1="0" y1="330" x2="800" y2="330" stroke="#d6d6d6" strokeWidth="2" />
              <circle cx="410" cy="320" r="70" fill="#FA6426" opacity=".12" />
              <use href="#about-s-palm" x="10" y="200" width="70" height="130" />
              <use href="#about-s-gopuram" x="80" y="140" width="114" height="190" />
              <use href="#about-s-lotus" x="200" y="282" width="80" height="48" />
              <use href="#about-s-peaks" x="520" y="230" width="160" height="100" />
              <use href="#about-s-pyramid" x="660" y="230" width="130" height="100" />
              <path
                id="aboutHeroRouteBase"
                d="M137,120 C250,10 560,10 725,205"
                fill="none"
                stroke="#e3e3e3"
                strokeWidth="3"
                strokeDasharray="2 10"
                strokeLinecap="round"
              />
              <path
                id="aboutHeroRoute"
                d="M137,120 C250,10 560,10 725,205"
                fill="none"
                stroke="#FA6426"
                strokeWidth="3.5"
                strokeDasharray="2 10"
                strokeLinecap="round"
                mask="url(#aboutHeroMask)"
              />
              <mask id="aboutHeroMask" maskUnits="userSpaceOnUse">
                <path id="aboutHeroMaskPath" d="M137,120 C250,10 560,10 725,205" fill="none" stroke="#fff" strokeWidth="12" />
              </mask>
              <circle cx="137" cy="120" r="7" fill="#FA6426" />
              <g id="aboutHeroDot">
                <circle r="13" fill="#FA6426" opacity=".2" />
                <circle r="7" fill="#FA6426" stroke="#fff" strokeWidth="3" />
              </g>
              <text x="137" y="400" fontFamily="Tinos, serif" fontSize="20" fill="#9a9a9a" textAnchor="middle">
                India
              </text>
              <text x="660" y="400" fontFamily="Tinos, serif" fontSize="20" fill="#9a9a9a" textAnchor="middle">
                Latin America
              </text>
            </svg>
          </div>
          <div className="wrap">
            <div className="hero-rule" />
          </div>
        </section>

        {/* BELIEF / QUOTE */}
        <section className="belief" data-milestone="">
          <div className="wrap">
            <p className="kicker">What we believe</p>
            <blockquote className="belief-quote">
              <svg className="quote-icon" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                <path d="M18.8 14.8c-2.4 1.4-4.2 3.8-4.8 6.6 1-.5 2.1-.8 3.3-.8 3.7 0 6.7 3 6.7 6.7s-3 6.7-6.7 6.7c-4.4 0-7.3-3.6-7.3-8.7 0-6.4 4.3-11.8 10-13.8l-1.2 3.3zm18 0c-2.4 1.4-4.2 3.8-4.8 6.6 1-.5 2.1-.8 3.3-.8 3.7 0 6.7 3 6.7 6.7s-3 6.7-6.7 6.7c-4.4 0-7.3-3.6-7.3-8.7 0-6.4 4.3-11.8 10-13.8l-1.2 3.3z" />
              </svg>
              <p className="big quote-text" id="aboutBeliefLine">
                We firmly believe that international access brings competitive advantage, not just globally but also in one’s
                core markets, by adding to size, resources, technology, customers, and valuable experience.
              </p>
              <footer className="quote-author">The Jai Group Philosophy</footer>
            </blockquote>
          </div>
        </section>


        {/* WHO WE ARE */}
        <section className="section" id="aboutWho" data-milestone="">
          <div className="wrap story-grid">
            <div className="story-side">
              <p className="kicker">Who we are</p>
              <h2>About Us</h2>
              <span className="rule" />
            </div>
            <div className="story-body">
              <p className="first">
                The Jai Group will help your company to maximize returns while minimizing risks, design innovative
                go-to-market approaches, and create the vision that will drive the internationalization effort.
              </p>
              <p>
                We are a 21st-century firm that smartly leverages technology and global connections so that our lean structure
                can deliver more than our larger competitors while keeping our costs and overhead low. Our lean structure also
                allows us to maintain high-quality standards and staff more experienced people for our projects.
              </p>
            </div>
          </div>
        </section>

        {/* BIG-FIRM RIGOR, BOUTIQUE PRACTICALITY */}
        <section className="section blend" data-milestone="" data-draw="">
          <div className="wrap">
            <p className="kicker">Built for emerging markets</p>
            <h2>The rigor of a large consultancy, the practicality of a boutique.</h2>
            <p className="intro">
              With a presence in Brazil, Mexico and India, The Jai Group combines the rigor and professionalism of its
              larger competitors with the practicality and value approach its core clients demand.
            </p>
            <div className="blend-grid">
              <article className="blend-card">
                <span className="tag">Rigor</span>
                <h3>Big-firm training</h3>
                <p>
                  Our principals and senior managers had successful careers in world-renowned management consultancies,
                  where they learnt the consulting skills they use today to serve emerging market multinationals.
                </p>
              </article>
              <div className="blend-join" aria-hidden="true">
                <svg viewBox="0 0 96 96">
                  <path className="draw" d="M36,22 a26,26 0 1,0 0.01,0" />
                  <path className="draw" d="M60,22 a26,26 0 1,0 0.01,0" style={{ stroke: "#bdbdbd" }} />
                  <path d="M48,26.5 a26,26 0 0,1 0,43 a26,26 0 0,1 0,-43 Z" fill="#FA6426" opacity=".25" />
                </svg>
              </div>
              <article className="blend-card">
                <span className="tag">Practicality</span>
                <h3>Boutique freedom</h3>
                <p>
                  They chose to serve those clients from within a more flexible, entrepreneurial and emerging-markets-friendly
                  environment, combining professional rigor with the practicality and value approach our core clients demand.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="section values-sec" data-milestone="">
          <div className="wrap values-grid">
            <div className="values">
              <p className="kicker">What guides us</p>
              <h2>Our Values</h2>
              <ul>
                <li>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M8,40 H16 V30 H24 V20 H32 V10 H40" fill="none" stroke="#FA6426" strokeWidth="3" />
                  </svg>
                  <div>
                    <h3>Practicality and Focus</h3>
                    <p>
                      Focus on the practical needs of entrepreneurs: All our analyses are results-focused. At the same
                      time, we know what will best serve our clients’ needs and will always conform to their requirements.
                    </p>
                  </div>
                </li>
                <li>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <g fill="#bdbdbd">
                      <circle cx="12" cy="24" r="3" />
                      <circle cx="36" cy="24" r="3" />
                      <circle cx="24" cy="12" r="3" />
                      <circle cx="24" cy="36" r="3" />
                    </g>
                    <path
                      d="M12,24 Q24,4 36,24 Q24,44 12,24 Z M24,12 Q44,24 24,36 Q4,24 24,12 Z"
                      fill="none"
                      stroke="#FA6426"
                      strokeWidth="2"
                    />
                  </svg>
                  <div>
                    <h3>Mutual Respect for All Our Stakeholders</h3>
                    <p>
                      We value and respect all our stakeholders, including our employees and partners, so as to create an
                      organization with which everybody wants to work.
                    </p>
                  </div>
                </li>
                <li>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <rect x="10" y="10" width="28" height="28" fill="none" stroke="#bdbdbd" strokeWidth="2" />
                    <path d="M24,6 L42,24 L24,42 L6,24 Z" fill="none" stroke="#FA6426" strokeWidth="2" />
                    <circle cx="24" cy="24" r="3" fill="#FA6426" />
                  </svg>
                  <div>
                    <h3>End Product Quality</h3>
                    <p>
                      Analytical rigor with a high degree of objectivity: We do not make recommendations that are not
                      clearly thought-out and backed by facts and rigorous analysis.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta" id="contact" data-milestone="">
          <div className="wrap">
            <p className="kicker" style={{ color: "#fff", opacity: 0.85 }}>
              Contact Us
            </p>
            <h2>We help you build your international growth.</h2>
            <div className="contact-row">
              <a className="btn" href="mailto:info@thejaigroup.com">
                Email us
              </a>
              <a className="contact-mail" href="mailto:info@thejaigroup.com">
                info@thejaigroup.com
              </a>
            </div>
            <ul className="contact-offices">
              <li>Chennai, India</li>
              <li>São Paulo, Brazil</li>
              <li>Mexico City, Mexico</li>
              <li>Silicon Valley, USA</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a className="logo" href="/">
                <b>The Jai Group</b>
                <small>We help you build your international growth</small>
              </a>
              <p style={{ margin: "20px 0 0" }}>
                <a href="mailto:info@thejaigroup.com">info@thejaigroup.com</a>
              </p>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="/about-us/">About Us</a>
                </li>
                <li>
                  <a href="/services/">Services</a>
                </li>
                <li>
                  <a href="/our-presence">Our Presence</a>
                </li>
                <li>
                  <a href="/#accelerator">LATAM Accelerator</a>
                </li>
                <li>
                  <a href="/blog/">Blog</a>
                </li>
                <li>
                  <a href="/our-team/">Our Team</a>
                </li>
                <li>
                  <a href="/contact-us">Contact Us</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Permanent Offices</h4>
              <ul>
                <li>Chennai, India</li>
                <li>São Paulo, Brazil</li>
                <li>Mexico City, Mexico</li>
                <li>Silicon Valley, USA</li>
              </ul>
            </div>
            <div>
              <h4>Partner Network</h4>
              <ul>
                <li>South America</li>
                <li>Central America</li>
                <li>Caribbean</li>
                <li>Turkey</li>
                <li>South Africa</li>
              </ul>
            </div>
          </div>
          <div className="footer-meta">
            <span>© <span id="aboutYear"></span> The Jai Group</span>
            <a href="#contact" style={{ textDecoration: "none" }}>
              Contact Us
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
