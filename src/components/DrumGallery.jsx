import { useEffect, useMemo, useRef, useState } from "react";

const SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261119_114114_a64c89f4-eb85-4b22-a317-d87931718097.png";
const SW = 3312;
const SH = 2480;
const SEAMS_X = [0, 830, 1651, 2480, 3312];
const SEAMS_Y = [0, 823, 1645, 2480];
const INSET = 10;
const TILE_ORDER = [2, 1, 4, 3, 5, 6, 7, 8, 9, 10, 11, 12];

const R = 698;
const D = 1510;
const STEP = 30;
const PX_PER_STEP = 329;
const OMEGA = 8.5;
const REST = 34.35;
const LOAD_OFFSET = 60;
const AUTO_SPEED = 10; // gradus/sekund: bo'sh turganda avtomatik aylanish
const SCROLL_DEG = 900; // bo'lim bo'ylab sahifa scroll qilinganda aylanish burchagi
const MAX_DT = 0.064;
const SUBSTEP = 0.004;

const TILES = TILE_ORDER.map((tile) => {
  const idx = tile - 1;
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  const x0 = SEAMS_X[col] + INSET;
  const x1 = SEAMS_X[col + 1] - INSET;
  const y0 = SEAMS_Y[row] + INSET;
  const y1 = SEAMS_Y[row + 1] - INSET;
  const fw = x1 - x0;
  const fh = y1 - y0;
  return {
    tile,
    imgStyle: {
      width: `${(SW / fw) * 100}%`,
      height: `${(SH / fh) * 100}%`,
      left: `${(-x0 / fw) * 100}%`,
      top: `${(-y0 / fh) * 100}%`,
    },
  };
});

function layoutFor(w, h) {
  const k = Math.min(h / 900, (w * 0.3) / 282);
  return { k: Math.max(k, 0.01), cx: w / 2, cy: h / 2 };
}

function sheetWidthFor(k) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.ceil((282 * k * dpr * 4 * 1.25) / 200) * 200;
  return Math.min(3312, Math.max(1600, w));
}

export default function DrumGallery() {
  const outerRef = useRef(null);
  const containerRef = useRef(null);
  const drumRef = useRef(null);
  const faceRefs = useRef([]);
  const kRef = useRef(1);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  const [size, setSize] = useState({ w: 0, h: 0 });
  const [reduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const { k, cx, cy } = useMemo(() => layoutFor(size.w, size.h), [size]);
  const sheetW = useMemo(() => sheetWidthFor(k), [k]);
  const imgSrc = useMemo(
    () =>
      `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(
        SRC
      )}&w=${sheetW}&q=85`,
    [sheetW]
  );

  const motion = useRef({
    angle: reduced ? REST : REST - LOAD_OFFSET,
    target: REST,
    vel: 0,
    dragging: false,
    autoDeg: 0,
    pointerId: null,
    lastY: 0,
    lastT: 0,
    dragVel: 0,
    lastMove: 0,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    kRef.current = k;
  }, [k]);

  // Sahifa scroll qilinganda drum aylanadi (bo'lim ichida)
  useEffect(() => {
    const outer = outerRef.current;
    const m = motion.current;
    if (!outer) return;

    const onScroll = () => {
      const rect = outer.getBoundingClientRect();
      const total = outer.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      if (m.dragging) return;
      m.target = REST + progress * SCROLL_DEG + m.autoDeg;
      if (reduced) {
        m.angle = m.target;
        m.vel = 0;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  // Animatsiya, sudrash va klaviatura
  useEffect(() => {
    const el = containerRef.current;
    const m = motion.current;
    if (!el) return;

    const degPerPx = () => STEP / (PX_PER_STEP * kRef.current);

    const render = () => {
      if (drumRef.current) {
        drumRef.current.style.transform = `translateZ(${-R * kRef.current}px) rotateX(${m.angle}deg)`;
      }
      for (let i = 0; i < 12; i++) {
        const face = faceRefs.current[i];
        if (!face) continue;
        const th = ((m.angle - STEP * i) * Math.PI) / 180;
        face.style.transform = Math.cos(th) * (D + R) <= R ? "scaleY(-1)" : "";
      }
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    let running = false;
    let lastIdx = -1;

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, MAX_DT);
      last = now;

      if (!reduced && !m.dragging) {
        const d = AUTO_SPEED * dt;
        m.autoDeg += d;
        m.target += d;
      }

      if (!reduced && !m.dragging) {
        const n = Math.max(1, Math.ceil(dt / SUBSTEP));
        const h = dt / n;
        for (let j = 0; j < n; j++) {
          const acc = OMEGA * OMEGA * (m.target - m.angle) - 2 * OMEGA * m.vel;
          m.vel += acc * h;
          m.angle += m.vel * h;
        }
        if (Math.abs(m.target - m.angle) < 0.0005 && Math.abs(m.vel) < 0.01) {
          m.angle = m.target;
          m.vel = 0;
        }
      }

      render();
      // Oldindagi (to'g'ri ko'ringan) rasm indeksini hisoblaymiz
      const idx = ((Math.round(m.angle / STEP) % 12) + 12) % 12;
      if (idx !== lastIdx) {
        lastIdx = idx;
        setActive(idx);
      }
      if (visible) raf = requestAnimationFrame(frame);
      else running = false;
    };

    // Ekranda ko'rinmasa animatsiya to'xtaydi, qayta ko'ringanda davom etadi
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
      },
      { rootMargin: "100px" }
    );
    io.observe(el);
    start();

    const onPointerDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest && e.target.closest("a")) return;
      m.dragging = true;
      setTouched(true);
      m.pointerId = e.pointerId;
      el.setPointerCapture(e.pointerId);
      m.target = m.angle;
      m.vel = 0;
      m.lastY = e.clientY;
      m.lastT = performance.now();
      m.dragVel = 0;
      m.lastMove = 0;
    };

    const onPointerMove = (e) => {
      if (!m.dragging || e.pointerId !== m.pointerId) return;
      const now = performance.now();
      const dy = e.clientY - m.lastY;
      const dpp = degPerPx();
      m.angle -= dy * dpp;
      const dt = (now - m.lastT) / 1000;
      if (dt > 0) {
        m.dragVel = 0.7 * ((-dy * dpp) / dt) + 0.3 * m.dragVel;
      }
      m.lastY = e.clientY;
      m.lastT = now;
      m.lastMove = now;
    };

    const endDrag = (e) => {
      if (!m.dragging || e.pointerId !== m.pointerId) return;
      m.dragging = false;
      m.pointerId = null;
      if (reduced) {
        m.target = m.angle;
        m.vel = 0;
        return;
      }
      if (performance.now() - m.lastMove < 90) {
        m.vel = m.dragVel;
        m.target = m.angle + (m.dragVel * 2) / OMEGA;
      } else {
        m.vel = 0;
        m.target = m.angle;
      }
    };

    const onKeyDown = (e) => {
      let step = 0;
      switch (e.key) {
        case "ArrowDown":
        case "PageDown":
        case " ":
          step = STEP;
          break;
        case "ArrowUp":
        case "PageUp":
          step = -STEP;
          break;
        default:
          return;
      }
      e.preventDefault();
      setTouched(true);
      m.target += step;
      if (reduced) m.angle = m.target;
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("keydown", onKeyDown);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("keydown", onKeyDown);
    };
  }, [reduced]);

  const S = 282 * k;

  return (
    <section ref={outerRef} className="relative h-[300svh] w-full bg-[#F5F0E8]">
      <div
        ref={containerRef}
        tabIndex={0}
        role="group"
        aria-label="Rasmlar galereyasi. Sahifani aylantiring yoki sudrang"
        className="sticky top-0 h-[100svh] min-h-[560px] w-full overflow-hidden touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F97316]/60"
      >
        <div
          className="absolute h-0 w-0"
          style={{ left: cx, top: cy, perspective: D * k }}
        >
          <div
            ref={drumRef}
            className="absolute left-0 top-0 h-0 w-0 [transform-style:preserve-3d]"
          >
            {TILES.map(({ tile, imgStyle }, i) => (
              <div
                key={tile}
                className="absolute [transform-style:flat]"
                style={{
                  width: S,
                  height: S,
                  left: -S / 2,
                  top: -S / 2,
                  transform: `rotateX(${-STEP * i}deg) translateZ(${R * k}px)`,
                }}
              >
                <div
                  ref={(el) => {
                    faceRefs.current[i] = el;
                  }}
                  className="absolute inset-0 overflow-hidden bg-[#B9AEA2]"
                >
                  <img
                    src={imgSrc}
                    alt=""
                    draggable={false}
                    crossOrigin="anonymous"
                    className="absolute max-w-none pointer-events-none"
                    style={imgStyle}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute right-5 sm:right-14 top-1/2 -translate-y-1/2 z-10 flex flex-col items-end gap-6 text-right">
          <div key={active} className="drum-caption flex flex-col items-end">
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0F3D2E]/55">
              Kolleksiya
            </p>
            <p className="mt-2 font-black leading-none text-[#0F3D2E] text-5xl sm:text-7xl tabular-nums">
              <span className="text-[#F97316]">{String(active + 1).padStart(2, "0")}</span>
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-[#0F3D2E]/40 tabular-nums">
              / 12
            </p>
          </div>

          <div className="relative h-36 sm:h-48 w-[3px] overflow-hidden rounded-full bg-[#0F3D2E]/15">
            <div
              className="absolute inset-x-0 bottom-0 rounded-full bg-[#F97316] transition-[height] duration-500 ease-out"
              style={{ height: `${((active + 1) / 12) * 100}%` }}
            />
          </div>

          <p
            className={`max-w-[140px] text-[11px] leading-snug text-[#0F3D2E]/55 transition-opacity duration-700 ${
              touched ? "opacity-0" : "opacity-100"
            }`}
          >
            Sudrang yoki klaviatura bilan aylantiring
          </p>
        </div>
      </div>
    </section>
  );
}