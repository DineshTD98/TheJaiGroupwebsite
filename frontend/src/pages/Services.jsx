import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSelector from "../components/LanguageSelector.jsx";
import { navCopy, homeCopy, commonCopy } from "../data/translations.js";
import { servicesPageCopy, homeExtraCopy } from "../data/pageTranslations.js";
import "./Services.css";

const SECTORS = [
  {
    name: "Automotive & Manufacturing",
    icon: '<path d="M6,42 L13,28 Q15,24 20,24 H40 Q44,24 47,28 L54,36 H58 V44 H6 Z"/><circle cx="18" cy="45" r="6"/><circle cx="46" cy="45" r="6"/><path d="M16,32 H48"/>',
    lead: "From our Trichy base, a hub for automotive and manufacturing, and through projects in Mexico’s automotive sector, we help manufacturers find partners, suppliers and customers across the corridor.",
    tags: ["Market entry", "Supplier and partner search", "Distributor set-up", "Local operations"],
    corridors: ["India ⇄ Mexico", "India ⇄ Brazil"],
  },
  {
    name: "Pharmaceuticals & Life Sciences",
    icon: '<rect x="10" y="22" width="44" height="20" rx="10" transform="rotate(-35 32 32)"/><path d="M26,23 L38,41"/><path d="M48,8 V20 M42,14 H54"/>',
    lead: "Our work in Mexico has largely focused on pharmaceuticals and life sciences. We help companies read the regulatory landscape, size the market and find the right distribution partners.",
    tags: ["Regulatory landscape", "Market sizing", "Distribution partners", "Entry strategy"],
    corridors: ["India ⇄ Mexico", "India ⇄ Latin America"],
  },
  {
    name: "Semiconductors & Electronics",
    icon: '<rect x="18" y="18" width="28" height="28" rx="3"/><rect x="26" y="26" width="12" height="12"/><path d="M24,10 V18 M32,10 V18 M40,10 V18 M24,46 V54 M32,46 V54 M40,46 V54 M10,24 H18 M10,32 H18 M10,40 H18 M46,24 H54 M46,32 H54 M46,40 H54"/>',
    lead: "We support ecosystem strategy for chipmakers, equipment companies and their partners: mapping India’s emerging semiconductor ecosystem, assessing local suppliers and connecting global firms with the right Indian stakeholders.",
    tags: ["Ecosystem mapping", "Stakeholder mapping", "Supplier assessment", "Partner introductions"],
    corridors: ["United States ⇄ India"],
  },
  {
    name: "Technology & Edge AI",
    icon: '<circle cx="32" cy="32" r="7"/><circle cx="12" cy="14" r="4"/><circle cx="52" cy="14" r="4"/><circle cx="12" cy="50" r="4"/><circle cx="52" cy="50" r="4"/><path d="M15,17 L27,27 M49,17 L37,27 M15,47 L27,37 M49,47 L37,37"/>',
    lead: "Much of our Silicon Valley work helps technology companies build a global presence in emerging markets, including business development for edge AI use cases and the partner consortia that bring them to market.",
    tags: ["Use-case development", "Consortium models", "Go-to-market", "Business development"],
    corridors: ["United States ⇄ India", "United States ⇄ Latin America"],
  },
  {
    name: "Fintech & Financial Services",
    icon: '<rect x="8" y="18" width="40" height="28" rx="4"/><path d="M8,26 H48 M14,38 H24"/><path d="M38,52 L50,40 L56,46 M50,40 V48 M50,40 H42"/>',
    lead: "We help Indian fintech and financial-technology platforms take proven products to banks and enterprises in Latin America, from positioning and partner pitches to local partnerships.",
    tags: ["Market positioning", "Partner pitches", "Local partnerships", "Regulatory overview"],
    corridors: ["India → Latin America"],
  },
  {
    name: "Energy, Mining & Infrastructure",
    icon: '<path d="M32,6 L20,58 M32,6 L44,58 M24,40 H40 M22,50 H42 M27,22 H37 M14,22 H50"/><path d="M50,8 L44,20 H52 L46,32"/>',
    lead: "India’s burgeoning energy and infrastructure needs and Latin America’s strength in mining and natural resources make this a natural corridor for trade, technology and investment.",
    tags: ["Opportunity scans", "Trade and deal facilitation", "Partner search", "Market intelligence"],
    corridors: ["India ⇄ Brazil", "India ⇄ Latin America"],
  },
  {
    name: "Aerospace & Precision Engineering",
    icon: '<path d="M6,36 L26,30 L36,10 L42,12 L38,30 L56,26 L58,32 L38,38 L42,52 L36,54 L28,40 L8,42 Z"/>',
    lead: "We assess precision manufacturers, including aerospace suppliers, as candidates for global high-tech supply chains, and help them meet the expectations of international buyers.",
    tags: ["Capability assessment", "Supplier shortlisting", "Buyer introductions"],
    corridors: ["India → Global supply chains"],
  },
  {
    name: "Venture Capital & Investors",
    icon: '<path d="M10,54 H54"/><rect x="14" y="40" width="8" height="14"/><rect x="28" y="30" width="8" height="24"/><rect x="42" y="18" width="8" height="36"/><path d="M12,30 L26,18 L36,24 L52,8 M44,8 H52 V16"/>',
    lead: "We connect emerging-market capital with opportunities, and support investors and their portfolios with market intelligence and the industry events that bring ecosystems together.",
    tags: ["Deal sourcing", "Market intelligence", "Industry events", "Portfolio expansion"],
    corridors: ["India ⇄ United States", "India ⇄ Latin America"],
  },
];

export default function Services() {
  const containerRef = useRef(null);
  const { locale } = useLanguage();
  const nav = navCopy[locale] || navCopy.en;
  const copy = servicesPageCopy[locale] || servicesPageCopy.en;
  const home = homeCopy[locale] || homeCopy.en;
  const homeExtra = homeExtraCopy[locale] || homeExtraCopy.en;
  const common = commonCopy[locale] || commonCopy.en;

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
    let animFrameIds = [];

    const yearEl = document.getElementById("servicesYear");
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
            const id = requestAnimationFrame(raf);
            animFrameIds.push(id);
          }
        };
        const id = requestAnimationFrame(raf);
        animFrameIds.push(id);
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
    const header = document.getElementById("servicesHeader");
    const menuBtn = document.getElementById("servicesMenuBtn");
    const nav = document.getElementById("servicesNav");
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
      svg: document.getElementById("servicesTrail"),
      path: document.getElementById("servicesTrailPath"),
      mask: document.getElementById("servicesTrailMaskPath"),
      miles: document.getElementById("servicesTrailMiles"),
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
      const pts = [...document.querySelectorAll(".services-page [data-milestone]")].map((s) => {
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

    /* ============ Hero: halftone dots, route with traveller, pointer parallax ============ */
    const dotsGroup = document.getElementById("mapDots");
    if (dotsGroup) {
      let h = "";
      for (let x = 14; x < 520; x += 18) {
        for (let y = 14; y < 420; y += 18) {
          const d = Math.hypot(x - 300, y - 210) / 300;
          if (d < 1 && Math.random() > d * 0.9) {
            h += `<circle cx="${x}" cy="${y}" r="${(1.2 + (1 - d) * 1.6).toFixed(1)}"/>`;
          }
        }
      }
      dotsGroup.innerHTML = h;
    }

    const sr = {
      path: document.getElementById("svcRoute"),
      mask: document.getElementById("svcMaskPath"),
      trav: document.getElementById("svcTraveller"),
      nodes: [...document.querySelectorAll(".services-page .svc-node")],
    };

    if (sr.path && sr.mask && sr.trav) {
      sr.len = sr.path.getTotalLength();
      sr.mask.style.strokeDasharray = sr.len;
      sr.at = sr.nodes.map((n) => {
        const c = n.querySelector(".dot");
        const tx = +c.getAttribute("cx");
        const ty = +c.getAttribute("cy");
        let best = 0,
          bd = Infinity;
        for (let l = 0; l <= sr.len; l += 3) {
          const p = sr.path.getPointAtLength(l);
          const d = (p.x - tx) ** 2 + (p.y - ty) ** 2;
          if (d < bd) {
            bd = d;
            best = l;
          }
        }
        return best;
      });

      const drawSvc = (p) => {
        const L = sr.len * p;
        sr.mask.style.strokeDashoffset = sr.len - L;
        const pt = sr.path.getPointAtLength(L);
        sr.trav.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        sr.nodes.forEach((n, i) => n.classList.toggle("on", L >= sr.at[i] - 2));
      };

      if (reduceMotion) {
        drawSvc(1);
      } else {
        drawSvc(0);
        const t0 = performance.now() + 400,
          dur = 2500;
        function run(now) {
          const p = clamp((now - t0) / dur, 0, 1);
          drawSvc(1 - Math.pow(1 - p, 3));
          if (p < 1) {
            const id = requestAnimationFrame(run);
            animFrameIds.push(id);
          }
        }
        const id = requestAnimationFrame(run);
        animFrameIds.push(id);

        const wrap = document.getElementById("svcMapWrap");
        const onPointerMove = (e) => {
          if (!wrap) return;
          const dx = e.clientX / window.innerWidth - 0.5,
            dy = e.clientY / window.innerHeight - 0.5;
          wrap.style.transform = `translate3d(${dx * -18}px, ${dy * -12}px, 0) rotate(${dx * -1.2}deg)`;
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        // Magnetic button
        document.querySelectorAll(".services-page .magnet").forEach((b) => {
          b.addEventListener("pointermove", (e) => {
            const r = b.getBoundingClientRect();
            b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
          });
          b.addEventListener("pointerleave", () => {
            b.style.transform = "";
          });
        });
      }
    }

    /* ============ Corridor mini-map for sector panel ============ */
    const CORR_NODES = {
      us: { x: 62, y: 46, label: "United States" },
      mx: { x: 74, y: 86, label: "Mexico" },
      la: { x: 104, y: 120, label: "Latin America" },
      br: { x: 132, y: 144, label: "Brazil" },
      gl: { x: 196, y: 26, label: "Global" },
      in: { x: 262, y: 84, label: "India" },
    };
    const CORR_KEYS = {
      India: "in",
      Mexico: "mx",
      Brazil: "br",
      "Latin America": "la",
      "United States": "us",
      "Global supply chains": "gl",
    };

    const corrDotsEl = document.getElementById("corrDots");
    const corrNodesEl = document.getElementById("corrNodes");
    if (corrDotsEl && corrNodesEl) {
      let h = "";
      for (let x = 8; x < 320; x += 12) {
        for (let y = 8; y < 170; y += 12) {
          const am = ((x - 90) / 55) ** 2 + ((y - 90) / 80) ** 2 < 1;
          const ind = ((x - 262) / 34) ** 2 + ((y - 92) / 40) ** 2 < 1;
          if (am || ind) h += `<circle class="cd" cx="${x}" cy="${y}" r="2.2"/>`;
        }
      }
      corrDotsEl.innerHTML = h;
      corrNodesEl.innerHTML = Object.entries(CORR_NODES)
        .map(
          ([k, n]) =>
            `<g class="node" data-k="${k}"><circle cx="${n.x}" cy="${n.y}" r="5"/><text x="${
              n.x + (k === "in" ? -8 : 9)
            }" y="${n.y + 4}" ${k === "in" ? 'text-anchor="end"' : ""}>${n.label}</text></g>`
        )
        .join("");
    }

    function drawCorridors(list) {
      const arcs = document.getElementById("corrArcs");
      if (!arcs) return;
      arcs.innerHTML = "";
      const hot = new Set();
      list.forEach((c, idx) => {
        const two = c.includes("⇄");
        const parts = c.split(/\s*[⇄→]\s*/);
        const a = CORR_KEYS[parts[0]],
          b = CORR_KEYS[parts[1]];
        if (!a || !b) return;
        hot.add(a);
        hot.add(b);
        const A = CORR_NODES[a],
          B = CORR_NODES[b],
          mx = (A.x + B.x) / 2,
          my = Math.min(A.y, B.y) - 40 - idx * 10;
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", `M${A.x},${A.y} Q${mx},${my} ${B.x},${B.y}`);
        p.setAttribute("class", "arc");
        arcs.appendChild(p);
        const L = p.getTotalLength();
        if (reduceMotion) return;
        p.style.strokeDasharray = L;
        p.style.strokeDashoffset = L;
        p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], {
          duration: 900,
          delay: 150 + idx * 180,
          easing: "cubic-bezier(.2,.7,.2,1)",
          fill: "forwards",
        }).onfinish = () => {
          p.getAnimations().forEach((an) => an.cancel());
          p.style.strokeDasharray = "";
          p.style.strokeDashoffset = "";
          p.classList.add("flow");
          if (two) p.classList.add("two");
        };
      });
      document
        .querySelectorAll(".services-page #corrNodes .node")
        .forEach((n) => n.classList.toggle("hot", hot.has(n.dataset.k)));
    }

    /* ============ Sector Expertise ============ */
    const sectorListEl = document.getElementById("sectorList");
    const iconEl = document.getElementById("sectorIcon");
    const titleEl = document.getElementById("sectorTitle");
    const leadEl = document.getElementById("sectorLead");
    const tagsEl = document.getElementById("sectorTags");
    const corEl = document.getElementById("sectorCorridors");
    const panelEl = document.getElementById("sectorPanel");

    let currentSector = -1;
    let autoSector = { on: true, t0: 0, dur: 6500, inView: false };

    if (sectorListEl && panelEl) {
      sectorListEl.innerHTML = "";
      const tabs = SECTORS.map((s, i) => {
        const b = document.createElement("button");
        b.className = "sector-tab";
        b.type = "button";
        b.setAttribute("role", "tab");
        b.id = "sector-tab-" + i;
        b.setAttribute("aria-controls", "sectorPanel");
        b.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${s.icon}</svg><span>${s.name}</span><i aria-hidden="true"></i>`;
        b.addEventListener("click", () => showSector(i));
        b.addEventListener("keydown", (e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const n = (i + (e.key === "ArrowDown" ? 1 : -1) + SECTORS.length) % SECTORS.length;
            tabs[n].focus();
            showSector(n);
          }
        });
        sectorListEl.appendChild(b);
        return b;
      });

      function stopAuto() {
        autoSector.on = false;
        sectorListEl.classList.remove("auto");
      }
      sectorListEl.addEventListener("pointerdown", stopAuto);
      sectorListEl.addEventListener("keydown", stopAuto);

      function showSector(i) {
        if (i === currentSector) return;
        currentSector = i;
        autoSector.t0 = performance.now();
        const s = SECTORS[i];
        tabs.forEach((t, j) => {
          t.setAttribute("aria-selected", j === i);
          t.tabIndex = j === i ? 0 : -1;
        });
        panelEl.setAttribute("aria-labelledby", "sector-tab-" + i);
        if (iconEl) iconEl.innerHTML = s.icon;
        if (titleEl) titleEl.textContent = s.name;
        if (leadEl) leadEl.textContent = s.lead;
        if (tagsEl) tagsEl.innerHTML = s.tags.map((t) => `<span>${t}</span>`).join("");
        if (corEl) corEl.innerHTML = s.corridors.map((c) => `<span>${c}</span>`).join("");

        [iconEl, titleEl, leadEl, tagsEl, corEl].forEach((el, k) => {
          if (!el) return;
          el.classList.remove("fade");
          void el.offsetWidth;
          el.style.animationDelay = k * 0.05 + "s";
          el.classList.add("fade");
        });

        drawCorridors(s.corridors);

        if (!reduceMotion && iconEl) {
          iconEl.querySelectorAll("*").forEach((el) => {
            const L = el.getTotalLength ? el.getTotalLength() : 0;
            if (!L) return;
            el.style.strokeDasharray = L;
            el.style.strokeDashoffset = L;
            el.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], {
              duration: 900,
              easing: "cubic-bezier(.2,.7,.2,1)",
              fill: "forwards",
            });
          });
        }
      }

      if (!reduceMotion) {
        const observer = new IntersectionObserver(
          ([e]) => {
            autoSector.inView = e.isIntersecting;
            if (e.isIntersecting) autoSector.t0 = performance.now();
          },
          { threshold: 0.35 }
        );
        observer.observe(panelEl);

        function sectorTick(now) {
          if (autoSector.on) {
            const t = autoSector.inView ? (now - autoSector.t0) / autoSector.dur : 0;
            const tab = tabs[currentSector];
            if (tab) tab.style.setProperty("--p", Math.min(100, t * 100) + "%");
            if (t >= 1) showSector((currentSector + 1) % SECTORS.length);
          }
          const id = requestAnimationFrame(sectorTick);
          animFrameIds.push(id);
        }
        const id = requestAnimationFrame(sectorTick);
        animFrameIds.push(id);
      } else {
        stopAuto();
      }

      showSector(0);
    }

    /* ============ GSAP Scroll Scenes ============ */
    if (hasGSAP && !reduceMotion) {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.addEventListener("refresh", buildTrail);
      setTimeout(() => ScrollTrigger.refresh(), 300);
    }

    window.addEventListener("resize", buildTrail);
    window.addEventListener("load", buildTrail);
    document.fonts?.ready?.then(buildTrail);
    buildTrail();

    /* ============ Cleanup on unmount ============ */
    return () => {
      animFrameIds.forEach((id) => cancelAnimationFrame(id));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", updateTrail);
      window.removeEventListener("resize", buildTrail);
      window.removeEventListener("load", buildTrail);
      document.removeEventListener("click", handleAnchorClick);
      menuBtn?.removeEventListener("click", handleMenuBtnClick);
      nav?.removeEventListener("click", handleNavClick);
      if (hasGSAP) {
        ScrollTrigger.removeEventListener("refresh", buildTrail);
      }
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);

  return (
    <div className="services-page" ref={containerRef}>
      {/* Reusable SVG Symbols */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="s-lotus" viewBox="0 0 200 120">
            <path className="sil-line" d="M100,10 C122,40 122,82 100,112 C78,82 78,40 100,10 Z" />
            <path className="sil-line" d="M100,112 C70,100 46,70 46,36 C72,46 92,74 100,112 Z" />
            <path className="sil-line" d="M100,112 C130,100 154,70 154,36 C128,46 108,74 100,112 Z" />
            <path className="sil-line" d="M100,112 C64,114 26,98 8,70 C40,68 78,84 100,112 Z" />
            <path className="sil-line" d="M100,112 C136,114 174,98 192,70 C160,68 122,84 100,112 Z" />
          </symbol>
        </defs>
      </svg>

      {/* Trail */}
      <svg id="servicesTrail" aria-hidden="true">
        <defs>
          <mask id="servicesTrailMask" maskUnits="userSpaceOnUse">
            <path id="servicesTrailMaskPath" fill="none" stroke="#fff" strokeWidth="16" />
          </mask>
        </defs>
        <path
          id="servicesTrailPath"
          fill="none"
          stroke="#FA6426"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="1 11"
          mask="url(#servicesTrailMask)"
        />
        <g id="servicesTrailMiles" />
      </svg>

      {/* Header */}
      <header className="site-header" id="servicesHeader">
        <Link className="logo" to="/" aria-label="The Jai Group home">
          <b>The Jai Group</b>
          <small>{nav.tagline}</small>
        </Link>
        <nav className="nav" id="servicesNav" aria-label="Main">
          <Link to="/">{nav.home}</Link>
          <Link to="/about-us">{nav.about}</Link>
          <Link to="/services" aria-current="page">
            {nav.services}
          </Link>
          <Link to="/our-presence">{nav.ourPresence}</Link>
          <Link to="/blog">{nav.blog}</Link>
          <Link to="/our-team">{nav.ourTeam}</Link>
          <Link to="/contact-us">{nav.contactUs}</Link>
        </nav>
        <button className="menu-btn" id="servicesMenuBtn" aria-expanded="false" aria-controls="servicesNav">
          {nav.menu}
        </button>
        <LanguageSelector />
      </header>

      <main id="top">
        {/* Page Hero */}
        <section className="page-hero svc-hero" data-milestone="">
          <div className="wrap page-hero-grid">
            <div>
              <p className="crumbs">
                <Link to="/">{nav.home}</Link> / <span>{nav.services}</span>
              </p>
              <h1>
                <span className="line">
                  <span>{copy.heroLine1}</span>
                </span>
                <span className="line">
                  <span>{copy.heroLine2}</span>
                </span>
              </h1>
              <p className="lede">{copy.heroLede}</p>
              <div className="hero-ctas" style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "24px" }}>
                <a className="btn btn-primary magnet" href="#services">
                  {copy.ctaServices}
                </a>
                <a className="btn btn-ghost magnet" href="#sectors">
                  {copy.ctaSectors}
                </a>
              </div>
            </div>
            <div className="svc-map-wrap" id="svcMapWrap">
              <svg id="svcMap" viewBox="0 0 520 420" aria-hidden="true">
                <g className="map-dots" id="mapDots" />
                <path
                  id="svcRouteBase"
                  d="M60,360 C120,300 90,240 150,215 S270,250 300,190 S250,90 330,70 S470,120 460,40"
                  fill="none"
                  stroke="#e3e3e3"
                  strokeWidth="3"
                  strokeDasharray="2 10"
                  strokeLinecap="round"
                />
                <mask id="svcMask" maskUnits="userSpaceOnUse">
                  <path
                    id="svcMaskPath"
                    d="M60,360 C120,300 90,240 150,215 S270,250 300,190 S250,90 330,70 S470,120 460,40"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="14"
                  />
                </mask>
                <path
                  id="svcRoute"
                  d="M60,360 C120,300 90,240 150,215 S270,250 300,190 S250,90 330,70 S470,120 460,40"
                  fill="none"
                  stroke="#FA6426"
                  strokeWidth="3.5"
                  strokeDasharray="2 10"
                  strokeLinecap="round"
                  mask="url(#svcMask)"
                />
                <g className="svc-node">
                  <circle className="ping" cx="60" cy="360" r="9" />
                  <circle className="dot" cx="60" cy="360" r="9" />
                  <text x="80" y="388">
                    Opportunity Scan
                  </text>
                </g>
                <g className="svc-node">
                  <circle className="ping" cx="150" cy="215" r="9" />
                  <circle className="dot" cx="150" cy="215" r="9" />
                  <text x="168" y="208">
                    Strategy
                  </text>
                </g>
                <g className="svc-node">
                  <circle className="ping" cx="300" cy="190" r="9" />
                  <circle className="dot" cx="300" cy="190" r="9" />
                  <text x="318" y="210">
                    Market Entry
                  </text>
                </g>
                <g className="svc-node">
                  <circle className="ping" cx="330" cy="70" r="9" />
                  <circle className="dot" cx="330" cy="70" r="9" />
                  <text x="314" y="77" textAnchor="end">
                    M&amp;A and Alliances
                  </text>
                </g>
                <g className="svc-node">
                  <circle className="ping" cx="460" cy="40" r="11" />
                  <circle className="dot" cx="460" cy="40" r="11" />
                  <text x="446" y="24" textAnchor="end">
                    Local operations
                  </text>
                </g>
                <g id="svcTraveller">
                  <circle r="16" fill="#FA6426" opacity="0.18" />
                  <circle r="7" fill="#FA6426" stroke="#fff" strokeWidth="3" />
                </g>
                <g className="hero-motifs" transform="translate(0 0)">
                  <use href="#s-lotus" x="380" y="330" width="90" height="54" style={{ "--sil-line": "#FA6426" }} />
                </g>
              </svg>
            </div>
          </div>
          <div className="wrap">
            <div className="hero-rule" />
          </div>
        </section>

        {/* Core Services: Individual Solutions for Companies */}
        <section className="section services-stages-sec" id="services" data-milestone="" aria-labelledby="svcTitle">
          <div className="wrap">
            <div className="services-stages-head">
              <div>
                <p className="kicker">{copy.whatWeDoKicker}</p>
                <h2 id="svcTitle" className="reveal-h">
                  <span>{copy.whatWeDoTitle}</span>
                </h2>
              </div>
              <p className="services-stages-sub">{copy.whatWeDoSub}</p>
            </div>

            <div className="services-stages-grid">
              {/* Capability 01 */}
              <Link to="/services/emerging-markets" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">Market Intelligence</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="27" cy="27" r="17" />
                    <path d="M10,27 H44 M27,10 C19,18 19,36 27,44 M27,10 C35,18 35,36 27,44" />
                    <path d="M40,40 L55,55" />
                  </svg>
                </div>
                <h3>Workshops</h3>
                <p>In-person, interactive market-intelligence workshops for companies exploring a new market.</p>
                <div className="tags">
                  <span>Market intelligence</span>
                  <span>Interactive</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Explore Details</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>

              {/* Capability 02 */}
              <Link to="/services/strategy-consulting" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">Strategy &amp; Advisory</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="28" cy="36" r="20" />
                    <circle cx="28" cy="36" r="12" />
                    <circle cx="28" cy="36" r="4" />
                    <path d="M28,36 L54,10 M46,10 H54 V18" />
                  </svg>
                </div>
                <h3>Guided Visits</h3>
                <p>
                  Accompanied visits to specific countries (for example, Mexico or Brazil) for top management weighing
                  an investment, with meetings arranged for a first-hand view of the market.
                </p>
                <div className="tags">
                  <span>Senior management</span>
                  <span>Meetings arranged</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Explore Details</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>

              {/* Capability 03 */}
              <Link to="/services/market-entry" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">Market Entry</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <path d="M30,8 H54 V56 H30" />
                    <path d="M8,32 H40 M30,22 L40,32 L30,42" />
                    <circle cx="47" cy="33" r="2" />
                  </svg>
                </div>
                <h3>Contract Management</h3>
                <p>Managing commercial contracts and partner relationships in the target market.</p>
                <div className="tags">
                  <span>Commercial contracts</span>
                  <span>Partner relationships</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Explore Details</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>

              {/* Capability 04 */}
              <Link to="/services/strategic-alliances" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">Cross-Border Deals</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="24" cy="32" r="16" />
                    <circle cx="40" cy="32" r="16" />
                    <path d="M4,12 L14,20 M60,12 L50,20 M4,52 L14,44 M60,52 L50,44" />
                  </svg>
                </div>
                <h3>M&amp;A Advisory</h3>
                <p>Support with identifying, structuring and executing mergers and acquisitions.</p>
                <div className="tags">
                  <span>Target identification</span>
                  <span>Structuring</span>
                  <span>Execution</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Explore Details</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>

              {/* Capability 05 */}
              <Link to="/services/contract-management" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">Local Operations</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <path d="M8,56 H56 M14,56 V22 H34 V56 M34,30 H50 V56" />
                    <path d="M20,30 H28 M20,38 H28 M20,46 H28 M40,38 H44 M40,46 H44" />
                    <path d="M24,22 V8 L36,12 L24,16" />
                  </svg>
                </div>
                <h3>Deep-Tech Use Cases &amp; Pilots</h3>
                <p>
                  Defining use cases for new technologies, then setting up and running pilots with local partners.
                </p>
                <div className="tags">
                  <span>Use-case design</span>
                  <span>Local pilots</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Explore Details</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>

              {/* Capability 06 */}
              <Link to="/services/digital-marketing" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">Demand Generation</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <path d="M8,26 V38 H16 L36,50 V14 L16,26 Z" />
                    <path d="M44,24 C48,28 48,36 44,40 M50,18 C58,26 58,38 50,46" />
                    <path d="M16,38 L20,54 H26 L23,40" />
                  </svg>
                </div>
                <h3>Growth &amp; Scaling</h3>
                <p>Scaling up operations after a successful pilot or market entry.</p>
                <div className="tags">
                  <span>Scale-up</span>
                  <span>Operations</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Explore Details</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>

              {/* Capability 07 */}
              <Link to="/contact-us" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">Capital Raising</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <path d="M10,54 H54" />
                    <rect x="14" y="40" width="8" height="14" />
                    <rect x="28" y="30" width="8" height="24" />
                    <rect x="42" y="18" width="8" height="36" />
                    <path d="M12,30 L26,18 L36,24 L52,8 M44,8 H52 V16" />
                  </svg>
                </div>
                <h3>Funding Advisory</h3>
                <p>Fundraising support, including investor outreach and business plan development.</p>
                <div className="tags">
                  <span>Investor outreach</span>
                  <span>Business plans</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Discuss Funding</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>

              {/* Capability 08 */}
              <Link to="/services/digital-marketing" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">Latin America</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="22" />
                    <path d="M10,32 H54 M32,10 C22,22 22,42 32,54 M32,10 C42,22 42,42 32,54" />
                  </svg>
                </div>
                <h3>Digital Marketing Support in Latin America</h3>
                <p>Digital marketing support in Latin America.</p>
                <div className="tags">
                  <span>Regional marketing</span>
                  <span>Digital growth</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Explore Details</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>

              {/* Secondary/on-request service */}
              <Link to="/services/strategy-consulting" className="stage-card">
                <div className="stage-card-top">
                  <span className="service-badge">On request</span>
                  <svg className="stage-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="28" cy="36" r="20" />
                    <circle cx="28" cy="36" r="12" />
                    <circle cx="28" cy="36" r="4" />
                    <path d="M28,36 L54,10 M46,10 H54 V18" />
                  </svg>
                </div>
                <h3>Strategy Consulting</h3>
                <p>Available as a secondary or on-request service for tailored international growth strategy.</p>
                <div className="tags">
                  <span>Secondary service</span>
                  <span>On request</span>
                </div>
                <div className="stage-card-link-action">
                  <span>Explore Details</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Sector Expertise: Industries where the corridor creates real opportunity */}
        <section className="section sectors" id="sectors" data-milestone="">
          <div className="wrap">
            <div className="sectors-head">
              <div>
                <p className="kicker">{copy.sectorsKicker}</p>
                <h2 className="reveal-h">
                  <span>{copy.sectorsTitle}</span>
                </h2>
              </div>
              <p>{copy.sectorsSub}</p>
            </div>
            <div className="sector-grid">
              <div className="sector-list auto" role="tablist" aria-label="Sectors" id="sectorList">
                {SECTORS.map((s, i) => (
                  <button
                    key={s.name}
                    className={`sector-tab ${i === 0 ? "active" : ""}`}
                    type="button"
                    role="tab"
                    id={`sector-tab-${i}`}
                    aria-controls="sectorPanel"
                    aria-selected={i === 0}
                  >
                    <svg viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.icon }} />
                    <span>{s.name}</span>
                    <i aria-hidden="true" />
                  </button>
                ))}
              </div>
              <div className="sector-panel" id="sectorPanel" role="tabpanel" aria-live="polite">
                <div className="panel-top">
                  <svg className="sector-icon" id="sectorIcon" viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SECTORS[0].icon }} />
                  <svg className="corr-map" id="corrMap" viewBox="0 0 320 170" aria-hidden="true">
                    <g id="corrDots" />
                    <g id="corrArcs" />
                    <g id="corrNodes" />
                  </svg>
                </div>
                <h3 id="sectorTitle">{SECTORS[0].name}</h3>
                <p className="sector-lead" id="sectorLead">{SECTORS[0].lead}</p>
                <p className="sector-label">How we help</p>
                <div className="tags" id="sectorTags">
                  {SECTORS[0].tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <p className="sector-label">Corridors</p>
                <div className="corridors" id="sectorCorridors">
                  {SECTORS[0].corridors.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta" id="contact" data-milestone="">
          <div className="wrap">
            <p className="kicker" style={{ color: "#fff", opacity: 0.85 }}>
              {homeExtra.ctaKicker}
            </p>
            <h2>{copy.ctaTitle}</h2>
            <div className="contact-row">
              <a className="btn" href="mailto:info@thejaigroup.com">
                {homeExtra.ctaEmailBtn}
              </a>
              <a className="contact-mail" href="mailto:info@thejaigroup.com">
                info@thejaigroup.com
              </a>
            </div>
            <ul className="contact-offices">
              <li>Trichy, India</li>
              <li>São Paulo, Brazil</li>
              <li>Mérida, Mexico</li>
              <li>Querétaro, Mexico</li>
              <li>Silicon Valley, USA</li>
            </ul>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Link className="logo" to="/">
                <b>The Jai Group</b>
                <small>{nav.tagline}</small>
              </Link>
              <p style={{ margin: "20px 0 0" }}>
                <a href="mailto:info@thejaigroup.com">info@thejaigroup.com</a>
              </p>
            </div>
            <div>
              <h4>{common.company}</h4>
              <ul>
                <li>
                  <Link to="/about-us">{nav.about}</Link>
                </li>
                <li>
                  <Link to="/services">{nav.services}</Link>
                </li>
                <li>
                  <Link to="/our-presence">{nav.ourPresence}</Link>
                </li>
                <li>
                  <a href="/#accelerator">LATAM Accelerator</a>
                </li>
                <li>
                  <Link to="/blog">{nav.blog}</Link>
                </li>
                <li>
                  <Link to="/our-team">{nav.ourTeam}</Link>
                </li>
                <li>
                  <Link to="/contact-us">{nav.contactUs}</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4>{home.permOffices}</h4>
              <ul>
                <li>Trichy, India</li>
                <li>São Paulo, Brazil</li>
                <li>Mérida, Mexico</li>
                <li>Querétaro, Mexico</li>
                <li>Silicon Valley, USA</li>
              </ul>
            </div>
            <div>
              <h4>{home.partnerNetwork}</h4>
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
            <span>© <span id="servicesYear"></span> The Jai Group. {common.rights}</span>
            <a href="#contact" style={{ textDecoration: "none" }}>
              {nav.contactUs}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
