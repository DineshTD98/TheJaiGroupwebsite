import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSelector from "../components/LanguageSelector.jsx";
import { homeCopy, navCopy } from "../data/translations.js";
import "./Home.css";

export default function Home() {
  const containerRef = useRef(null);
  const { locale, setLocale, t } = useLanguage();
  const copy = homeCopy[locale] || homeCopy.en;
  const nav = navCopy[locale] || navCopy.en;

  useEffect(() => {
    window.__thejaigroup_setLocale = setLocale;
    return () => {
      delete window.__thejaigroup_setLocale;
    };
  }, [setLocale]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const Lenis = window.Lenis;
    const Globe = window.Globe;
    const topojson = window.topojson;
    const NS = "http://www.w3.org/2000/svg";
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    let lenis = null;
    let globe = null;
    let active = null;
    let hovered = null;
    let resumeTimer = null;
    let resizeObs = null;
    let intersectObs = null;

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ============ Kolam generator (pulli kolam lattice) ============ */
    function buildKolam(svg, cols, rows, gap, off) {
      if (!svg) return [];
      svg.innerHTML = "";
      const u = gap / 2,
        W = cols * 2,
        H = rows * 2,
        r = 0.62,
        k = 0.75;
      const P = (x, y) => `${(off - u + x * u).toFixed(1)},${(off - u + y * u).toFixed(1)}`;
      const bounces = [];
      let x = 1,
        y = 0,
        dx = 1,
        dy = 1,
        guard = 0;
      bounces.push({ x, y, din: [1, -1], dout: [1, 1], n: [0, -1] });
      while (guard++ < 2000) {
        const tx = dx > 0 ? W - x : x,
          ty = dy > 0 ? H - y : y,
          t = Math.min(tx, ty);
        x += dx * t;
        y += dy * t;
        const din = [dx, dy];
        let n;
        if (tx < ty) {
          n = [dx > 0 ? 1 : -1, 0];
          dx = -dx;
        } else {
          n = [0, dy > 0 ? 1 : -1];
          dy = -dy;
        }
        if (x === 1 && y === 0) break;
        bounces.push({ x, y, din, dout: [dx, dy], n });
      }
      const b0 = bounces[0];
      let d = `M${P(b0.x + b0.dout[0] * r, b0.y + b0.dout[1] * r)}`;
      for (let i = 1; i <= bounces.length; i++) {
        const b = bounces[i % bounces.length];
        d += ` L${P(b.x - b.din[0] * r, b.y - b.din[1] * r)} Q${P(b.x + b.n[0] * k, b.y + b.n[1] * k)} ${P(b.x + b.dout[0] * r, b.y + b.dout[1] * r)}`;
      }
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d + " Z");
      p.setAttribute("class", "kl k-line");
      svg.appendChild(p);
      for (let j = 0; j < rows; j++) {
        for (let c = 0; c < cols; c++) {
          const dot = document.createElementNS(NS, "circle");
          dot.setAttribute("cx", off + c * gap);
          dot.setAttribute("cy", off + j * gap);
          dot.setAttribute("r", 4);
          dot.setAttribute("class", "kd k-dot");
          svg.appendChild(dot);
        }
      }
      const L = p.getTotalLength();
      p.style.strokeDasharray = L;
      p.style.strokeDashoffset = L;
      p.dataset.len = L;
      return [p];
    }

    const kolamEl = document.getElementById("kolam");
    const kolamPaths = kolamEl ? buildKolam(kolamEl, 7, 5, 60, 40) : [];
    const setDraw = (paths, p) => paths.forEach((el) => (el.style.strokeDashoffset = el.dataset.len * (1 - p)));

    /* Reveal page immediately without any loading screen */
    document.body.classList.remove("loading");
    document.body.classList.add("revealed");
    if (kolamPaths.length) setDraw(kolamPaths, 1);
    if (hasGSAP) ScrollTrigger.refresh();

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
    const header = document.getElementById("header");
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");
    let lastY = 0;
    const onScroll = () => {
      if (!header) return;
      const y = window.scrollY;
      header.classList.toggle("solid", y > 20);
      header.classList.toggle("hide", y > 300 && y > lastY && !(nav && nav.classList.contains("open")));
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const handleMenuBtnClick = () => {
      if (!menuBtn || !nav) return;
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
    };
    menuBtn?.addEventListener("click", handleMenuBtnClick);

    const handleNavClick = (e) => {
      if (e.target.tagName === "A" && nav && menuBtn) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", false);
      }
    };
    nav?.addEventListener("click", handleNavClick);

    /* ============ Page trail ============ */
    const trail = {
      svg: document.getElementById("trail"),
      path: document.getElementById("trailPath"),
      mask: document.getElementById("trailMaskPath"),
      miles: document.getElementById("trailMiles"),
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
      const pts = [...document.querySelectorAll("[data-milestone]")].map((s) => {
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

    /* ============ Journey panorama ============ */
    const J = {
      sec: document.getElementById("journey"),
      sticky: document.querySelector(".journey-sticky"),
      svg: document.getElementById("panorama"),
      far: document.getElementById("far"),
      route: document.getElementById("routePath"),
      mask: document.getElementById("routeMaskPath"),
      trav: document.getElementById("traveller"),
      pins: [...document.querySelectorAll("#panorama .pin")],
      phrases: [...document.querySelectorAll(".journey-copy .ph")],
      len: 0,
      pinLens: [],
      scale: 1,
      w: 0,
    };

    function sizeJourney() {
      if (!J.svg || !J.sticky) return;
      const h = J.svg.getBoundingClientRect().height || J.sticky.clientHeight * 0.76;
      J.scale = h / 1000;
      J.w = 3600 * J.scale;
      J.svg.style.width = J.w + "px";
    }

    function updateJourney(p) {
      if (!J.mask || !J.route || !J.trav || !J.svg || !J.far || !J.sticky) return;
      const L = J.len * clamp(p, 0, 1);
      J.mask.style.strokeDashoffset = J.len - L;
      const pt = J.route.getPointAtLength(L);
      J.trav.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      const vw = J.sticky.clientWidth;
      const camX = clamp(pt.x * J.scale - vw * 0.5, 0, Math.max(0, J.w - vw));
      J.svg.style.transform = `translate3d(${-camX}px,0,0)`;
      J.far.setAttribute("transform", `translate(${-(camX / J.scale) * 0.35} 0)`);
      J.pins.forEach((pin, i) => {
        const on = L >= J.pinLens[i] - 4;
        pin.classList.toggle("on", on);
        if (J.phrases[i]) J.phrases[i].classList.toggle("on", on);
      });
    }

    if (J.route && J.mask) {
      J.len = J.route.getTotalLength();
      J.mask.style.strokeDasharray = J.len;
      J.pinLens = J.pins.map((pin) => {
        const tx = +pin.dataset.x,
          ty = +pin.dataset.y;
        let best = 0,
          bd = Infinity;
        for (let l = 0; l <= J.len; l += 6) {
          const p = J.route.getPointAtLength(l);
          const dd = (p.x - tx) ** 2 + (p.y - ty) ** 2;
          if (dd < bd) {
            bd = dd;
            best = l;
          }
        }
        return best;
      });
      sizeJourney();
      if (reduceMotion && J.sticky && J.svg) {
        J.sticky.scrollLeft = 0;
        J.svg.style.transform = "none";
        updateJourney(1);
        J.svg.style.transform = "none";
      }
    }

    /* ============ Scroll-linked scenes ============ */
    const splitWords = (id) => {
      const el = document.getElementById(id);
      if (!el) return [];
      el.innerHTML = el.textContent
        .trim()
        .split(/\s+/)
        .map((w) => `<span class="w">${w}</span>`)
        .join(" ");
      return [...el.querySelectorAll(".w")];
    };
    const words = document.getElementById("bigLine") ? splitWords("bigLine") : [];
    const missionWords = document.getElementById("missionLine") ? splitWords("missionLine") : [];
    const revealWords = (list, p) => {
      const n = Math.round(p * list.length);
      list.forEach((w, i) => (w.style.opacity = i < n ? 1 : 0.16));
    };

    /* ============ Client logos ============ */
    const DEFAULT_CLIENTS = [
      { name: "TVS", file: "/logos/tvs.png" },
      { name: "Vale", file: "/logos/vale.png" },
      { name: "SunCoke", file: "/logos/suncoke.png" },
      { name: "Torrent", file: "/logos/torrent.png" },
      { name: "Bharat Petroleum", file: "/logos/bharat.png" },
      { name: "Royal Enfield", file: "/logos/royal.png" },
      { name: "Aditya Birla Group", file: "/logos/adityabirla.jpeg" },
      { name: "Alpargatas", file: "/logos/alpargatas.jpeg" },
      { name: "CHS", file: "/logos/chs.jpeg" },
      { name: "Engevix", file: "/logos/engevix.jpeg" },
      { name: "Santa Luzia", file: "/logos/santaluzia.jpeg" },
      { name: "FCC", file: "/logos/fcc.jpeg" },
      { name: "Promon", file: "/logos/promon.jpeg" },
    ];

    async function renderClients() {
      const section = document.querySelector(".clients"),
        track = document.getElementById("logoTrack");
      if (!track || !section) return;
      track.innerHTML = "";
      let list = DEFAULT_CLIENTS;
      try {
        const r = await fetch("/logos/clients.json", { cache: "no-store" });
        if (r.ok) list = await r.json();
      } catch {
        // fallback to default list
      }
      const ok = (
        await Promise.all(
          list.map(
            (c) =>
              new Promise((res) => {
                const img = new Image();
                img.onload = () => res(c);
                img.onerror = () => res(null);
                img.src = c.file;
              })
          )
        )
      ).filter(Boolean);
      if (!ok.length) {
        section.hidden = true;
        if (hasGSAP) ScrollTrigger.refresh();
        return;
      }
      section.hidden = false;
      const copies = Math.max(2, Math.ceil(12 / ok.length) * 2);
      for (let i = 0; i < copies; i++) {
        ok.forEach((c) => {
          const box = document.createElement("div");
          box.className = "client";
          const img = document.createElement("img");
          img.src = c.file;
          img.alt = i ? "" : c.name;
          img.loading = "lazy";
          if (i) box.setAttribute("aria-hidden", "true");
          box.appendChild(img);
          track.appendChild(box);
        });
      }
      if (hasGSAP) ScrollTrigger.refresh();
      buildTrail();
    }
    renderClients();

    /* ============ Line drawings that connect on scroll ============ */
    const drawGroups = [...document.querySelectorAll("[data-draw]")].map((sec) => {
      const paths = [...sec.querySelectorAll(".draw")];
      paths.forEach((p) => {
        const L = p.getTotalLength();
        p.dataset.len = L;
        p.style.opacity = 1;
      });
      return { sec, paths };
    });
    const setGroup = (g, p) =>
      g.paths.forEach((el) => {
        if (el.getAttribute("stroke-dasharray") || el.getAttribute("strokeDasharray")) {
          el.style.opacity = clamp((p - 0.2) * 2, 0.6, 1);
        } else {
          el.style.strokeDashoffset = el.dataset.len * (1 - p);
        }
      });

    if (hasGSAP && !reduceMotion) {
      gsap.registerPlugin(ScrollTrigger);

      // Journey: route draws, camera follows the traveller
      if (J.sec) {
        ScrollTrigger.create({
          trigger: J.sec,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (s) => updateJourney(s.progress),
        });
        updateJourney(0);
      }

      // Hero globe drifts back as the journey arrives
      gsap.to(".hero-globe", {
        yPercent: 18,
        scale: 0.9,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      // About / Mission
      if (document.getElementById("missionLine")) {
        ScrollTrigger.create({
          trigger: "#missionLine",
          start: "top 85%",
          end: "bottom 50%",
          scrub: true,
          onUpdate: (s) => revealWords(missionWords, s.progress),
        });
      }

      drawGroups.forEach((g) =>
        ScrollTrigger.create({
          trigger: g.sec,
          start: "top 75%",
          end: "center 45%",
          scrub: true,
          onUpdate: (s) => setGroup(g, s.progress),
        })
      );





      ScrollTrigger.addEventListener("refreshInit", sizeJourney);
      ScrollTrigger.addEventListener("refresh", buildTrail);
    } else {
      setDraw(kolamPaths, 1);
      words.forEach((w) => (w.style.opacity = 1));
      missionWords.forEach((w) => (w.style.opacity = 1));
      drawGroups.forEach((g) => setGroup(g, 1));
      if (!reduceMotion && J.sec) {
        const run = () => {
          const r = J.sec.getBoundingClientRect();
          updateJourney(clamp(-r.top / (r.height - window.innerHeight), 0, 1));
        };
        window.addEventListener("scroll", run, { passive: true });
        run();
      }
    }

    const handleWindowResize = () => {
      sizeJourney();
      buildTrail();
    };
    window.addEventListener("resize", handleWindowResize);
    window.addEventListener("load", buildTrail);
    if (document.fonts) document.fonts.ready.then(buildTrail);
    buildTrail();

    /* ============ Globe initialization ============ */
    const PLACES = [
      { key: "us", name: "United States", id: "840", type: "office", lat: 39.5, lng: -98.4 },
      { key: "mx", name: "Mexico", id: "484", type: "office", lat: 23.6, lng: -102.5 },
      { key: "br", name: "Brazil", id: "076", type: "office", lat: -12.5, lng: -50.5 },
      { key: "in", name: "India", id: "356", type: "office", lat: 21.5, lng: 79.0 },
      { key: "es", name: "Spain", id: "724", type: "office", lat: 40.4, lng: -3.7 },
    ];
    const NETPOINTS = {
      co: { lat: 4.3, lng: -73.5 },
      gt: { lat: 15.6, lng: -90.3 },
      tr: { lat: 39.0, lng: 35.2 },
      za: { lat: -29.5, lng: 24.5 },
    };
    const ARCS = [
      ["in", "br"],
      ["in", "mx"],
      ["in", "co"],
      ["in", "gt"],
      ["us", "mx"],
      ["us", "br"],
      ["us", "in"],
      ["mx", "br"],
      ["tr", "in"],
      ["za", "in"],
    ];
    const CORRIDOR = new Set(["in-br", "in-mx", "in-co", "in-gt"]);
    const byKey = Object.fromEntries(PLACES.map((p) => [p.key, p]));
    const ARC_PT = Object.assign({}, byKey, NETPOINTS);
    const byId = Object.fromEntries(PLACES.map((p) => [p.id, p]));

    const REGIONS = {
      sa: {
        name: "South America",
        lat: -18,
        lng: -60,
        alt: 1.9,
        ids: ["032", "068", "076", "152", "170", "218", "328", "600", "604", "740", "858", "862"],
      },
      ca: {
        name: "Central America",
        lat: 14,
        lng: -86,
        alt: 1.15,
        ids: ["084", "188", "222", "320", "340", "558", "591"],
      },
      car: {
        name: "Caribbean",
        lat: 18,
        lng: -72,
        alt: 1.2,
        ids: [
          "028", "044", "052", "192", "212", "214", "308", "332", "388", "659", "662", "670", "780", "630", "533",
          "531", "136", "796", "092", "850", "535", "534", "660", "500", "652", "663",
        ],
      },
      tr: { name: "Turkey", lat: 39, lng: 35.2, alt: 1.7, ids: ["792"] },
      za: { name: "South Africa", lat: -29.5, lng: 24.5, alt: 1.7, ids: ["710"] },
    };

    const ISLANDS = [
      ["028", "Antigua and Barbuda", 17.28, -61.79],
      ["052", "Barbados", 13.18, -59.56],
      ["212", "Dominica", 15.44, -61.36],
      ["308", "Grenada", 12.12, -61.68],
      ["659", "St Kitts and Nevis", 17.26, -62.69],
      ["662", "Saint Lucia", 13.89, -60.97],
      ["670", "St Vincent and the Grenadines", 13.23, -61.2],
      ["533", "Aruba", 12.52, -69.98],
      ["531", "Curaçao", 12.2, -68.97],
      ["136", "Cayman Islands", 19.43, -80.91],
      ["796", "Turks and Caicos Islands", 21.83, -71.97],
      ["092", "British Virgin Islands", 18.53, -64.47],
      ["850", "US Virgin Islands", 17.96, -64.8],
      ["534", "Sint Maarten", 18.05, -63.06],
      ["660", "Anguilla", 18.22, -63.07],
      ["500", "Montserrat", 16.74, -62.19],
      ["652", "St Barthélemy", 17.9, -62.84],
    ].map(([id, name, lat, lng]) => ({ id, name, lat, lng, region: "car" }));

    const COMBOS = { cac: { name: "Central America & Caribbean", lat: 16, lng: -78, alt: 1.45, parts: ["ca", "car"] } };
    const regionOf = {};
    Object.entries(REGIONS).forEach(([k, r]) => {
      r.ids.forEach((id) => {
        regionOf[id] = k;
      });
    });

    const REGION_LABELS = Object.entries(REGIONS).map(([k, r]) => ({ key: k, name: r.name, lat: r.lat, lng: r.lng, type: "region" }));
    const saLabel = REGION_LABELS.find((l) => l.key === "sa");
    if (saLabel) { saLabel.lat = -27; saLabel.lng = -63; }
    const carLabel = REGION_LABELS.find((l) => l.key === "car");
    if (carLabel) { carLabel.lat = 21.5; carLabel.lng = -66; }
    const caLabel = REGION_LABELS.find((l) => l.key === "ca");
    if (caLabel) { caLabel.lat = 10.5; caLabel.lng = -90; }

    const C = {
      land: "#CCCCCC",
      landSide: "rgba(170,170,170,.6)",
      stroke: "#ffffff",
      office: "#FA6426",
      officeHi: "#FD620E",
      officeSide: "rgba(250,100,38,.6)",
      net: "#FBB494",
      netHi: "#F98F5E",
      netSide: "rgba(251,180,148,.6)",
    };

    const regionActive = (r) => r && (active === r || hovered === r || (COMBOS[active] && COMBOS[active].parts.includes(r)));
    const isHi = (p) => p && (p.key === active || p.key === hovered || regionActive(regionOf[p.id]));
    const capColor = (d) => {
      const p = byId[d.id],
        r = regionOf[d.id];
      if (p) return isHi(p) ? C.officeHi : C.office;
      if (r) return regionActive(r) ? C.netHi : C.net;
      return C.land;
    };
    const sideColor = (d) => {
      if (byId[d.id]) return C.officeSide;
      return regionOf[d.id] ? C.netSide : C.landSide;
    };
    const altitude = (d) => {
      const p = byId[d.id],
        r = regionOf[d.id];
      if (p) return isHi(p) ? 0.075 : 0.035;
      if (r) return regionActive(r) ? 0.05 : 0.014;
      return 0.006;
    };
    const tip = (d) => {
      const p = byId[d.id],
        r = regionOf[d.id];
      if (p) return `<div class="gtip"><strong>${p.name}</strong><span>Permanent Office</span></div>`;
      if (r)
        return `<div class="gtip"><strong>${d.properties.name}</strong><span>Partner Network${REGIONS[r].ids.length > 1 ? " · " + REGIONS[r].name : ""}</span></div>`;
      return "";
    };

    const islandColor = (d) => (regionActive(d.region) ? C.netHi : C.net);
    const islandAlt = (d) => (regionActive(d.region) ? 0.05 : 0.016);

    function refresh() {
      if (globe) {
        globe.polygonAltitude(altitude).polygonCapColor(capColor).pointColor(islandColor).pointAltitude(islandAlt);
      }
      document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.key === active));
      document.querySelectorAll(".sign").forEach((s) => s.setAttribute("aria-pressed", s.dataset.region === active));
    }

    function focusPlace(key, force) {
      active = !force && active === key ? null : key;
      refresh();
      if (!globe) return;
      const ctr = globe.controls();
      ctr.autoRotate = false;
      clearTimeout(resumeTimer);
      if (active) {
        const t = byKey[key] || REGIONS[key] || COMBOS[key];
        globe.pointOfView({ lat: t.lat, lng: t.lng, altitude: t.alt || 1.8 }, reduceMotion ? 0 : 1400);
      }
      if (!reduceMotion)
        resumeTimer = setTimeout(() => {
          ctr.autoRotate = true;
        }, 8000);
    }

    const signBtns = document.querySelectorAll(".sign");
    const handleSignClick = (e) => focusPlace(e.currentTarget.dataset.region);
    signBtns.forEach((s) => s.addEventListener("click", handleSignClick));

    const makeChip = (wrap, key, type, name) => {
      const b = document.createElement("button");
      b.className = "chip";
      b.type = "button";
      b.dataset.key = key;
      b.dataset.type = type;
      b.textContent = name;
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        focusPlace(key);
        if (key === "br") {
          window.__thejaigroup_setLocale?.("pt");
        } else if (key === "es") {
          window.__thejaigroup_setLocale?.("es");
        }
      });
      b.addEventListener("mouseenter", () => {
        hovered = key;
        refresh();
      });
      b.addEventListener("mouseleave", () => {
        hovered = null;
        refresh();
      });
      wrap.appendChild(b);
    };

    const chipsOffice = document.getElementById("chips-office");
    const chipsNetwork = document.getElementById("chips-network");
    if (chipsOffice) {
      chipsOffice.innerHTML = "";
      PLACES.forEach((p) => makeChip(chipsOffice, p.key, "office", p.name));
    }
    if (chipsNetwork) {
      chipsNetwork.innerHTML = "";
      Object.entries(REGIONS).forEach(([k, r]) => makeChip(chipsNetwork, k, "network", r.name));
    }

    /* Partner Network buttons in Our Presence fly the globe to that region */
    const gotoBtns = document.querySelectorAll("[data-goto]");
    const handleGotoClick = (e) => {
      const key = e.currentTarget.dataset.goto;
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }
      setTimeout(() => focusPlace(key, true), reduceMotion ? 0 : 900);
    };
    gotoBtns.forEach((b) => b.addEventListener("click", handleGotoClick));

    /* Services accordion */
    const capBtns = document.querySelectorAll(".cap button");
    const handleCapClick = (e) => {
      const btn = e.currentTarget;
      const cap = btn.parentElement;
      const open = !cap.classList.contains("open");
      document.querySelectorAll(".cap").forEach((c) => {
        c.classList.remove("open");
        c.querySelector("button")?.setAttribute("aria-expanded", false);
      });
      if (open) {
        cap.classList.add("open");
        btn.setAttribute("aria-expanded", true);
      }
      if (hasGSAP) setTimeout(() => ScrollTrigger.refresh(), 550);
    };
    capBtns.forEach((btn) => btn.addEventListener("click", handleCapClick));

    async function initGlobe() {
      const el = document.getElementById("globe");
      const status = document.getElementById("status");
      if (!el) return;
      el.innerHTML = "";

      const fail = (msg) => {
        if (status) status.textContent = msg;
      };

      if (typeof Globe === "undefined" || typeof topojson === "undefined") {
        return fail("The globe couldn’t load. Check your internet connection and reload — it uses libraries from cdn.jsdelivr.net.");
      }

      let features;
      try {
        let res = await fetch("/countries-110m.json");
        if (!res.ok) {
          res = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json");
        }
        if (!res.ok) throw new Error(res.status);
        const topo = await res.json();
        features = topojson.feature(topo, topo.objects.countries).features.filter((f) => f.properties.name !== "Antarctica");
      } catch {
        return fail("The map data couldn’t load. Check your internet connection and reload the page.");
      }

      const arcs = ARCS.map(([a, b]) => ({
        startLat: ARC_PT[a].lat,
        startLng: ARC_PT[a].lng,
        endLat: ARC_PT[b].lat,
        endLng: ARC_PT[b].lng,
        partner: !byKey[a] || !byKey[b],
        corridor: CORRIDOR.has(a + "-" + b),
      }));

      globe = Globe({ rendererConfig: { antialias: true, alpha: true } })(el)
        .backgroundColor("rgba(0,0,0,0)")
        .showAtmosphere(true)
        .atmosphereColor("#d9d9d9")
        .atmosphereAltitude(0.14)
        .polygonsData(features)
        .polygonCapColor(capColor)
        .polygonSideColor(sideColor)
        .polygonStrokeColor(() => C.stroke)
        .polygonAltitude(altitude)
        .polygonsTransitionDuration(reduceMotion ? 0 : 450)
        .polygonLabel(tip)
        .onPolygonHover((d) => {
          const p = d && byId[d.id],
            r = d && regionOf[d.id];
          const h = p ? p.key : r || null;
          if (h !== hovered) {
            hovered = h;
            refresh();
          }
          el.style.cursor = h ? "pointer" : "grab";
        })
        .onPolygonClick((d) => {
          const p = byId[d.id],
            r = regionOf[d.id];
          if (p) {
            focusPlace(p.key);
            if (p.key === "br") {
              window.__thejaigroup_setLocale?.("pt");
            } else if (p.key === "es") {
              window.__thejaigroup_setLocale?.("es");
            }
          } else if (r) {
            focusPlace(r);
          }
          if (d.id === "076" || d.properties?.name === "Brazil") {
            window.__thejaigroup_setLocale?.("pt");
          } else if (d.id === "724" || d.properties?.name === "Spain") {
            window.__thejaigroup_setLocale?.("es");
          }
        })
        .pointsData(ISLANDS)
        .pointLat("lat")
        .pointLng("lng")
        .pointColor(islandColor)
        .pointAltitude(islandAlt)
        .pointRadius(0.32)
        .pointResolution(12)
        .pointsTransitionDuration(reduceMotion ? 0 : 450)
        .pointLabel((d) => `<div class="gtip"><strong>${d.name}</strong><span>Partner Network · Caribbean</span></div>`)
        .onPointClick(() => focusPlace("car"))
        .onPointHover((d) => {
          const h = d ? "car" : null;
          if (h !== hovered) {
            hovered = h;
            refresh();
          }
          el.style.cursor = d ? "pointer" : "grab";
        })
        .arcsData(arcs)
        .arcColor((d) =>
          d.corridor
            ? ["rgba(250,100,38,.5)", "rgba(253,98,14,1)"]
            : d.partner
            ? ["rgba(251,180,148,.2)", "rgba(249,143,94,.85)"]
            : ["rgba(250,100,38,.15)", "rgba(250,100,38,.6)"]
        )
        .arcStroke((d) => (d.corridor ? 0.9 : d.partner ? 0.3 : 0.4))
        .arcAltitudeAutoScale(0.42)
        .arcDashLength(reduceMotion ? 1 : 0.45)
        .arcDashGap(reduceMotion ? 0 : 0.25)
        .arcDashInitialGap(() => Math.random())
        .arcDashAnimateTime(reduceMotion ? 0 : 3200)
        .ringsData(reduceMotion ? [] : PLACES.filter((p) => p.type === "office"))
        .ringColor(() => (t) => `rgba(250,100,38,${1 - t})`)
        .ringMaxRadius(4.5)
        .ringPropagationSpeed(2.2)
        .ringRepeatPeriod(1400)
        .ringAltitude(0.04)
        .labelsData(PLACES.concat(REGION_LABELS))
        .labelLat("lat")
        .labelLng("lng")
        .labelText("name")
        .labelSize((d) => (d.type === "office" ? 1.35 : d.type === "region" ? 0.95 : 1.05))
        .labelColor((d) => (d.type === "region" ? "rgba(232,119,34,.95)" : "#333333"))
        .labelDotRadius((d) => (d.type === "office" ? 0.45 : d.type === "region" ? 0 : 0.32))
        .labelAltitude(0.085)
        .labelResolution(3)
        .onLabelClick((d) => focusPlace(d.key));

      const mat = globe.globeMaterial();
      mat.color.set("#f4f4f4");
      if (mat.emissive) mat.emissive.set("#dedede");
      mat.shininess = 2;

      const ctr = globe.controls();
      ctr.enableZoom = false;
      ctr.autoRotate = !reduceMotion;
      ctr.autoRotateSpeed = 0.45;
      ctr.addEventListener("start", () => {
        ctr.autoRotate = false;
        clearTimeout(resumeTimer);
      });
      ctr.addEventListener("end", () => {
        if (!reduceMotion)
          resumeTimer = setTimeout(() => {
            ctr.autoRotate = true;
          }, 6000);
      });
      globe.pointOfView({ lat: 4, lng: -58, altitude: 2.3 }, 0);

      const size = () => {
        if (!el || !el.parentElement) return;
        const r = el.parentElement.getBoundingClientRect();
        globe.width(r.width).height(r.height);
      };
      size();

      resizeObs = new ResizeObserver(size);
      if (el.parentElement) resizeObs.observe(el.parentElement);

      intersectObs = new IntersectionObserver(([e]) => (e.isIntersecting ? globe.resumeAnimation() : globe.pauseAnimation()));
      if (el.parentElement) intersectObs.observe(el.parentElement);

      if (status) status.hidden = true;
      el.classList.add("ready");
    }

    initGlobe();

    // Cleanup on unmount
    return () => {
      document.body.classList.remove("loading", "revealed");
      if (resumeTimer) clearTimeout(resumeTimer);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", updateTrail);
      window.removeEventListener("resize", handleWindowResize);
      menuBtn?.removeEventListener("click", handleMenuBtnClick);
      nav?.removeEventListener("click", handleNavClick);
      signBtns.forEach((s) => s.removeEventListener("click", handleSignClick));
      gotoBtns.forEach((b) => b.removeEventListener("click", handleGotoClick));
      capBtns.forEach((btn) => btn.removeEventListener("click", handleCapClick));
      if (resizeObs) resizeObs.disconnect();
      if (intersectObs) intersectObs.disconnect();
      if (lenis) {
        try {
          lenis.destroy();
        } catch {
          // ignore cleanup error
        }
      }
      if (hasGSAP) {
        try {
          ScrollTrigger.getAll().forEach((t) => t.kill());
        } catch {
          // ignore cleanup error
        }
      }
      if (globe && typeof globe._destructor === "function") {
        try {
          globe._destructor();
        } catch {
          // ignore cleanup error
        }
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="home-container">
      {/* Reusable symbols: Latin America + India */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          {/* Mesoamerican step pyramid (Mexico / Guatemala) */}
          <symbol id="s-pyramid" viewBox="0 0 400 300">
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
          {/* Rio granite peaks (Brazil) */}
          <symbol id="s-peaks" viewBox="0 0 500 300">
            <path
              className="sil"
              d="M0,300 C40,220 80,120 150,100 C200,90 220,200 250,230 C280,170 330,40 380,40 C430,40 460,160 500,300 Z"
            />
            <path className="sil-line" d="M150,100 L380,40" strokeDasharray="4 8" style={{ strokeWidth: 2 }} />
          </symbol>
          {/* South Indian temple gopuram (Tamil Nadu) */}
          <symbol id="s-gopuram" viewBox="0 0 240 400">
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
          {/* Coconut palm (coastal India and Brazil) */}
          <symbol id="s-palm" viewBox="0 0 160 300">
            <path className="sil" d="M76,300 Q66,200 86,110 L94,112 Q80,200 90,300 Z" />
            <path
              className="sil"
              d="M90,108 Q40,70 4,118 Q46,92 90,114 Z M90,108 Q140,70 156,120 Q130,90 92,114 Z M90,106 Q70,40 30,30 Q70,60 88,110 Z M92,106 Q110,40 150,40 Q110,62 94,110 Z M90,104 Q92,50 80,10 Q100,50 96,106 Z"
            />
          </symbol>
          {/* Lotus */}
          <symbol id="s-lotus" viewBox="0 0 200 120">
            <path className="sil-line" d="M100,10 C122,40 122,82 100,112 C78,82 78,40 100,10 Z" />
            <path className="sil-line" d="M100,112 C70,100 46,70 46,36 C72,46 92,74 100,112 Z" />
            <path className="sil-line" d="M100,112 C130,100 154,70 154,36 C128,46 108,74 100,112 Z" />
            <path className="sil-line" d="M100,112 C64,114 26,98 8,70 C40,68 78,84 100,112 Z" />
            <path className="sil-line" d="M100,112 C136,114 174,98 192,70 C160,68 122,84 100,112 Z" />
          </symbol>
          {/* Copacabana wave pavement (Brazil) */}
          <pattern id="p-waves" width="120" height="44" patternUnits="userSpaceOnUse">
            <rect width="120" height="44" fill="#ffffff" />
            <path d="M0,22 C20,4 40,4 60,22 S100,40 120,22 V44 H0 Z" fill="#e2e2e2" />
          </pattern>
          {/* Stepped fret / greca (Mesoamerica) */}
          <pattern id="p-greca" width="96" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M0,42 H14 V31 H26 V20 H38 V6 H78 V36 H54 V20 H66"
              fill="none"
              stroke="#FA6426"
              strokeWidth="3"
              strokeLinecap="square"
            />
            <path d="M66,42 H96" fill="none" stroke="#FA6426" strokeWidth="3" />
          </pattern>
        </defs>
      </svg>

      <svg id="trail" aria-hidden="true">
        <defs>
          <mask id="trailMask" maskUnits="userSpaceOnUse">
            <path id="trailMaskPath" fill="none" stroke="#fff" strokeWidth="16" />
          </mask>
        </defs>
        <path
          id="trailPath"
          fill="none"
          stroke="#FA6426"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="1 11"
          mask="url(#trailMask)"
        />
        <g id="trailMiles" />
      </svg>

      <header className="site-header" id="header">
        <Link className="logo" to="/" aria-label="The Jai Group home">
          <b>The Jai Group</b>
          <small>{nav.tagline}</small>
        </Link>
        <nav className="nav" id="nav" aria-label="Main">
          <a href="#top" aria-current="page">
            {nav.home}
          </a>
          <Link to="/about-us">{nav.about}</Link>
          <Link to="/services">{nav.services}</Link>
          <Link to="/our-presence">{nav.ourPresence}</Link>
          <Link to="/blog">{nav.blog}</Link>
          <Link to="/our-team">{nav.ourTeam}</Link>
          <Link to="/contact-us">{nav.contactUs}</Link>
        </nav>
        <button className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav">
          {nav.menu}
        </button>
        <LanguageSelector />
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero" data-milestone="">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>
                <span className="line">
                  <span>{copy.heroTitle1}</span>
                </span>
                <span className="line">
                  <span>{copy.heroTitle2}</span>
                </span>
                <span className="line">
                  <span>{copy.heroTitle3}</span>
                </span>
              </h1>
              <p className="lede">
                {copy.heroLede}
              </p>
              <div className="ctas">
                <a className="btn btn-primary" href="#contact">
                  {copy.ctaContact}
                </a>
                <a className="btn btn-ghost" href="#journey">
                  {copy.ctaJourney}
                </a>
              </div>
              <div className="signpost" role="group" aria-label="Find a region on the globe">
                <p>{copy.whereToGrow}</p>
                <span className="post" aria-hidden="true" />
                <button className="sign" type="button" data-region="sa" aria-pressed="false">
                  {copy.southAmerica}
                </button>
                <button className="sign" type="button" data-region="cac" aria-pressed="false">
                  {copy.centralAmericaCarib}
                </button>
                <button className="sign left" type="button" data-region="in" aria-pressed="false">
                  {copy.india}
                </button>
                <button className="sign left" type="button" data-region="us" aria-pressed="false">
                  {copy.unitedStates}
                </button>
              </div>
            </div>
            <div
              className="hero-globe"
              aria-label="Interactive 3D globe showing The Jai Group permanent offices and partner network"
            >
              <div id="globe" />
              <div className="status" id="status">
                {copy.loadingMap}
              </div>
              <div className="globe-legend">
                <div className="legend-row">
                  <b>
                    <i className="sw office" />
                    {copy.permOffices}
                  </b>
                  <span id="chips-office" className="legend-row" />
                </div>
                <div className="legend-row">
                  <b>
                    <i className="sw network" />
                    {copy.partnerNetwork}
                  </b>
                  <span id="chips-network" className="legend-row" />
                </div>
              </div>
            </div>
          </div>
          <div className="stats">
            <ul>
              {copy.stats.map((st, sIdx) => (
                <li key={sIdx}>
                  <strong>{st.num}</strong>
                  <span>{st.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CLIENTS */}
        <section className="clients" aria-labelledby="clientsTitle">
          <div className="wrap clients-head">
            <h2 id="clientsTitle">{copy.clients}</h2>
          </div>
          <div className="logo-strip">
            <div className="logo-track" id="logoTrack" />
          </div>
        </section>

        {/* JOURNEY: India → Latin America */}
        <section className="journey" id="journey" aria-label="Our main corridor: from India to Latin America">
          <div className="journey-sticky">
            <div className="journey-copy">
              <p className="kicker">From India to Latin America</p>
              <p className="say">
                We have helped several Latin American, US, and Indian companies to{" "}
                <span className="ph" data-i="0">
                  explore new regions
                </span>
                ,{" "}
                <span className="ph" data-i="1">
                  discover opportunities
                </span>
                ,{" "}
                <span className="ph" data-i="2">
                  set up base
                </span>
                ,{" "}
                <span className="ph" data-i="3">
                  build businesses
                </span>
                , and{" "}
                <span className="ph" data-i="4">
                  scale-up local operations
                </span>
                .
              </p>
            </div>
            <div className="journey-hint" aria-hidden="true">
              <i />
              Scroll to travel
            </div>

            <svg id="panorama" viewBox="0 0 3600 1000" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
              <defs>
                <mask id="routeMask" maskUnits="userSpaceOnUse" x="0" y="0" width="3600" height="1000">
                  <path
                    id="routeMaskPath"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="24"
                    d="M80,600 C180,520 240,470 300,470 S650,330 850,340 S1300,230 1600,270 S2150,430 2300,430 S2500,390 2650,400 S3050,420 3230,420 S3450,480 3520,560"
                  />
                </mask>
              </defs>

              {/* scenery is drawn Americas-left, then mirrored so India sits on the left */}
              <g transform="translate(3600 0) scale(-1 1)">
                <g id="far">
                  <circle cx="1680" cy="700" r="170" fill="#FA6426" opacity=".12" />
                  <circle cx="1680" cy="700" r="110" fill="#FA6426" opacity=".14" />
                  <path
                    d="M0,760 L0,600 L120,470 L200,540 L300,420 L420,520 L520,380 L640,500 L760,430 L880,560 L1000,500 L1150,620 L1300,700 L1300,760 Z"
                    fill="#eeeeee"
                  />
                  <path d="M2050,760 Q2200,600 2400,640 T2800,600 T3200,620 T3600,580 V760 Z" fill="#eeeeee" />
                </g>
                <rect x="0" y="760" width="1320" height="240" fill="#f2f2f2" />
                <rect x="1100" y="760" width="220" height="240" fill="url(#p-waves)" />
                <rect x="1320" y="760" width="730" height="240" fill="url(#p-waves)" />
                <path d="M1370,762 Q1440,700 1520,722 Q1580,736 1610,762 Z" fill="#e4e4e4" />
                <use href="#s-palm" x="1450" y="610" width="80" height="140" style={{ "--sil": "#c9c9c9" }} />
                <path d="M1650,762 Q1690,738 1730,762 Z" fill="#e4e4e4" />
                <rect x="2050" y="760" width="1550" height="240" fill="#f2f2f2" />
                <line x1="0" y1="760" x2="3600" y2="760" stroke="#d6d6d6" strokeWidth="2" />
                <use href="#s-pyramid" x="170" y="460" width="400" height="300" />
                <use href="#s-palm" x="620" y="560" width="110" height="200" style={{ "--sil": "#c9c9c9" }} />
                <use href="#s-peaks" x="760" y="460" width="500" height="300" style={{ "--sil": "#c8c8c8", "--sil-line": "#FA6426" }} />
                <use href="#s-palm" x="2120" y="470" width="160" height="290" />
                <use href="#s-gopuram" x="2642" y="400" width="216" height="360" />
                <use href="#s-palm" x="2930" y="520" width="130" height="240" style={{ "--sil": "#c9c9c9" }} />
                <use href="#s-palm" x="3020" y="490" width="150" height="270" />
                <use href="#s-lotus" x="3200" y="640" width="200" height="120" />
                <g transform="translate(2420 820)" fill="none" stroke="#FA6426" strokeWidth="2" opacity=".7">
                  <g fill="#bdbdbd" stroke="none">
                    <circle cx="0" cy="40" r="4" />
                    <circle cx="40" cy="40" r="4" />
                    <circle cx="80" cy="40" r="4" />
                    <circle cx="40" cy="0" r="4" />
                    <circle cx="40" cy="80" r="4" />
                  </g>
                  <path d="M20,40 Q40,10 60,40 Q40,70 20,40 Z M40,20 Q70,40 40,60 Q10,40 40,20 Z" />
                  <circle cx="40" cy="40" r="56" />
                </g>
              </g>

              <text x="160" y="900" fontFamily="Tinos, serif" fontSize="40" fill="#b8b8b8">
                India
              </text>
              <text x="3440" y="900" fontFamily="Tinos, serif" fontSize="40" fill="#b8b8b8" textAnchor="end">
                Latin America
              </text>
              <text
                x="2110"
                y="850"
                fontFamily="Tinos, serif"
                fontSize="32"
                fontStyle="italic"
                fill="#9a9a9a"
                stroke="#fff"
                strokeWidth="8"
                paintOrder="stroke"
                textAnchor="middle"
              >
                Caribbean
              </text>
              <text
                x="3020"
                y="900"
                fontFamily="Tinos, serif"
                fontSize="30"
                fontStyle="italic"
                fill="#c4c4c4"
                textAnchor="middle"
              >
                Central America
              </text>

              <path
                id="routeBase"
                d="M80,600 C180,520 240,470 300,470 S650,330 850,340 S1300,230 1600,270 S2150,430 2300,430 S2500,390 2650,400 S3050,420 3230,420 S3450,480 3520,560"
                fill="none"
                stroke="#e3e3e3"
                strokeWidth="3"
                strokeDasharray="2 14"
                strokeLinecap="round"
              />
              <path
                id="routePath"
                d="M80,600 C180,520 240,470 300,470 S650,330 850,340 S1300,230 1600,270 S2150,430 2300,430 S2500,390 2650,400 S3050,420 3230,420 S3450,480 3520,560"
                fill="none"
                stroke="#FA6426"
                strokeWidth="6"
                strokeDasharray="2 16"
                strokeLinecap="round"
                mask="url(#routeMask)"
              />

              <g className="pin" data-x="300" data-y="470">
                <circle className="ring" cx="300" cy="470" r="12" />
                <circle className="dot" cx="300" cy="470" r="12" />
                <text x="300" y="428">
                  Explore new regions
                </text>
              </g>
              <g className="pin" data-x="850" data-y="340">
                <circle className="ring" cx="850" cy="340" r="12" />
                <circle className="dot" cx="850" cy="340" r="12" />
                <text x="850" y="298">
                  Discover opportunities
                </text>
              </g>
              <g className="pin" data-x="2300" data-y="430">
                <circle className="ring" cx="2300" cy="430" r="12" />
                <circle className="dot" cx="2300" cy="430" r="12" />
                <text x="2300" y="388">
                  Set up base
                </text>
              </g>
              <g className="pin" data-x="2650" data-y="400">
                <circle className="ring" cx="2650" cy="400" r="12" />
                <circle className="dot" cx="2650" cy="400" r="12" />
                <text x="2650" y="358">
                  Build businesses
                </text>
              </g>
              <g className="pin" data-x="3230" data-y="420">
                <circle className="ring" cx="3230" cy="420" r="12" />
                <circle className="dot" cx="3230" cy="420" r="12" />
                <text x="3230" y="378">
                  Scale-up local operations
                </text>
              </g>

              <g id="traveller">
                <circle r="22" fill="#FA6426" opacity=".18" />
                <circle r="11" fill="#FA6426" stroke="#fff" strokeWidth="4" />
              </g>
            </svg>
          </div>
        </section>

        {/* MISSION */}
        <section className="mission" data-milestone="">
          <div className="wrap">
            <p className="kicker">Our mission</p>
            <p className="big" id="missionLine">
              Our mission is to help clients grow by leveraging globalization, independent of their starting point.
            </p>
            <p className="sub">
              The Jai Group is a boutique international growth advisory firm based in the Americas and India with the mission
              to help companies of all sizes build and sustain businesses using access to international markets, resources, and
              technologies.
            </p>
          </div>
        </section>

        {/* HOW WE WORK: consultants, managers, deal makers */}
        <section className="section" id="how" data-milestone="" data-draw="">
          <div className="wrap roles-grid">
            <div className="roles-intro">
              <p className="kicker">How we work</p>
              <h2>Consultants, managers and deal makers.</h2>
              <p>
                The Jai Group sees its work as facilitating the engagement of capital and technology with resources and
                markets. Whether consulting or acting as managers or doing deals, The Jai Group provides access to markets,
                resources, technology and capital.
              </p>
              <p>We act as a one stop shop for all business issues connected with globalization.</p>
            </div>
            <svg id="accessMap" viewBox="0 0 520 420" aria-label="The Jai Group connects markets, resources, technology and capital">
              <path className="draw" d="M260,210 C200,150 150,110 110,90" />
              <path className="draw" d="M260,210 C320,150 370,110 410,90" />
              <path className="draw" d="M260,210 C200,270 150,310 110,330" />
              <path className="draw" d="M260,210 C320,270 370,310 410,330" />
              <path
                className="draw"
                d="M110,90 Q260,10 410,90 Q500,210 410,330 Q260,410 110,330 Q20,210 110,90"
                strokeDasharray="2 10"
                style={{ strokeWidth: 3 }}
              />
              <g className="node">
                <circle cx="110" cy="90" r="54" />
                <text x="110" y="96">
                  Markets
                </text>
              </g>
              <g className="node">
                <circle cx="410" cy="90" r="54" />
                <text x="410" y="96">
                  Resources
                </text>
              </g>
              <g className="node">
                <circle cx="110" cy="330" r="54" />
                <text x="110" y="337">
                  Technology
                </text>
              </g>
              <g className="node">
                <circle cx="410" cy="330" r="54" />
                <text x="410" y="337">
                  Capital
                </text>
              </g>
              <g className="hub">
                <circle cx="260" cy="210" r="62" />
                <text x="260" y="204">
                  The Jai
                </text>
                <text x="260" y="228">
                  Group
                </text>
              </g>
            </svg>
            <ul className="roles">
              {copy.roles.map((r, rIdx) => (
                <li key={rIdx}>
                  <span className="tag">{r.tag}</span>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* LATAM ACCELERATOR */}
        <section className="section accel" id="accelerator" data-milestone="">
          <div className="wrap accel-grid accel-single">
            <div>
              <p className="kicker">{copy.accelKicker}</p>
              <h2>{copy.accelTitle}</h2>
              <p className="lead">{copy.accelDesc}</p>
              <p className="note">{copy.accelNote}</p>
              <a className="btn btn-primary" href="/latam_accelerator/">
                {copy.accelCta}
              </a>
            </div>
          </div>
        </section>

        {/* CORRIDOR */}
        <section className="section corridor" id="presence" data-milestone="" data-draw="">
          <div className="wrap">
            <div className="corridor-head">
              <p className="kicker">{copy.corridorKicker}</p>
              <h2>{copy.corridorTitle}</h2>
              <p>{copy.corridorDesc}</p>
            </div>
            <div className="corridor-grid">
              <svg className="bridge" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
                <path
                  className="draw"
                  d="M250,40 C380,4 620,4 750,40"
                  stroke="#FA6426"
                  strokeWidth="2.5"
                  strokeDasharray="4 6"
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                />
              </svg>
              <span className="bridge-label" aria-hidden="true">
                India ⇄ Latin America
              </span>
              <article className="panel india">
                <h3>{copy.indiaHeading}</h3>
                <p className="place">Chennai</p>
                <p>{copy.indiaDesc}</p>
                <div className="sub-office">
                  <h4>{copy.indiaSubHeading}</h4>
                  <p>{copy.indiaSubDesc}</p>
                </div>
                <svg className="land" viewBox="0 0 300 200" aria-hidden="true">
                  <use href="#s-palm" x="0" y="70" width="70" height="130" />
                  <use href="#s-gopuram" x="80" y="0" width="120" height="200" />
                  <use href="#s-lotus" x="200" y="140" width="100" height="60" />
                </svg>
              </article>
              <article className="panel latam">
                <h3>{copy.latamHeading}</h3>
                <p className="place">{copy.latamPlace}</p>
                <p>{copy.latamDesc}</p>
                <div className="sub-office">
                  <h4>{copy.latamSubHeading}</h4>
                  <p>{copy.latamSubDesc}</p>
                </div>
                <svg className="land" viewBox="0 0 300 200" aria-hidden="true">
                  <use href="#s-pyramid" x="0" y="80" width="160" height="120" />
                  <use href="#s-peaks" x="150" y="100" width="150" height="100" />
                </svg>
              </article>
            </div>
            <ul className="offices-row">
              <li>
                <strong>Chennai</strong>
                <span>India</span>
              </li>
              <li>
                <strong>São Paulo</strong>
                <span>Brazil</span>
              </li>
              <li>
                <strong>Mexico City</strong>
                <span>Mexico</span>
              </li>
              <li>
                <strong>Silicon Valley</strong>
                <span>California, since 2015</span>
              </li>
            </ul>
            <div className="pnet">
              <div className="network-head">
                <h3>
                  <i className="sw network" />
                  Partner Network
                </h3>
                <p>
                  Beyond our permanent offices, our connections, partners and market presence reach across Latin America,
                  Central America and the Caribbean, with partners in Turkey and South Africa.
                </p>
              </div>
              <ul className="network-list">
                <li>
                  <button type="button" data-goto="sa">
                    <strong>South America</strong>
                    <span>Argentina to Venezuela</span>
                  </button>
                </li>
                <li>
                  <button type="button" data-goto="ca">
                    <strong>Central America</strong>
                    <span>Guatemala to Panama</span>
                  </button>
                </li>
                <li>
                  <button type="button" data-goto="car">
                    <strong>Caribbean</strong>
                    <span>Cuba to Trinidad and Tobago</span>
                  </button>
                </li>
                <li>
                  <button type="button" data-goto="tr">
                    <strong>Turkey</strong>
                    <span>Europe and the Middle East</span>
                  </button>
                </li>
                <li>
                  <button type="button" data-goto="za">
                    <strong>South Africa</strong>
                    <span>Africa</span>
                  </button>
                </li>
              </ul>
            </div>
            <div style={{ textAlign: "center", marginTop: "40px" }}>
              <a href="/our-presence" className="btn btn-primary" style={{ padding: "16px 32px", fontSize: "14px" }}>
                Explore Detailed Regional Hubs &amp; Global Footprint →
              </a>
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
              <Link className="logo" to="/">
                <b>The Jai Group</b>
                <small>{nav.tagline}</small>
              </Link>
              <p style={{ margin: "20px 0 0" }}>
                <a href="mailto:info@thejaigroup.com">info@thejaigroup.com</a>
              </p>
            </div>
            <div>
              <h4>{t("common", "company", "Company")}</h4>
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
                  <a href="#accelerator">LATAM Accelerator</a>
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
              <h4>{copy.permOffices}</h4>
              <ul>
                <li>Chennai, India</li>
                <li>São Paulo, Brazil</li>
                <li>Mexico City, Mexico</li>
                <li>Silicon Valley, USA</li>
              </ul>
            </div>
            <div>
              <h4>{copy.partnerNetwork}</h4>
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
            <span>© <span id="year"></span> The Jai Group. {t("common", "rights", "All rights reserved.")}</span>
            <a href="#contact" style={{ textDecoration: "none" }}>
              {nav.contactUs}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
