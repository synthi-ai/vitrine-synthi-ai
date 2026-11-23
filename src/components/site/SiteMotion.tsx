'use client';

import { useEffect, useRef } from 'react';
import { PAL, hexToRgb } from '@/content/site';

/**
 * Moteur d'animations du site, porté depuis la classe DCLogic du prototype.
 * Ne rend aucun DOM : il scanne la page après montage (et après chaque rendu,
 * pour les éléments ajoutés par les changements d'onglet) et attache :
 *  - le réseau de particules du hero (canvas[data-net]) ;
 *  - l'art génératif (canvas[data-art]) ;
 *  - l'apparition au scroll ([data-reveal]) ;
 *  - les animations ponctuelles (data-scan/box/pulse/float/spin/line/chartline/orb) ;
 *  - le parallaxe de la vidéo hero ([data-heroimg]).
 * Tout est désactivé si prefers-reduced-motion ou motion=false (contenu visible).
 */

type Pt = { x: number; y: number; vx: number; vy: number; r: number };
type Net = { c: HTMLCanvasElement; ctx: CanvasRenderingContext2D; mx: number; my: number; pts: Pt[]; W?: number; H?: number };
type Blob = { ox: number; oy: number; sp: number; ph: number; r: number; col: [number, number, number] };
type Art = { c: HTMLCanvasElement; ctx: CanvasRenderingContext2D; W: number; H: number; pal: [number, number, number][]; blobs: Blob[]; nodes: { x: number; y: number; ph: number }[]; vis: boolean };

export default function SiteMotion({ motion = true }: { motion?: boolean }) {
  const ran = useRef(false);
  const reduceRef = useRef(false);
  const netRef = useRef<Net | null>(null);
  const artsRef = useRef<Map<HTMLCanvasElement, Art>>(new Map());
  const artIORef = useRef<IntersectionObserver | null>(null);
  const revRef = useRef<IntersectionObserver | null>(null);
  const rafRef = useRef(0);

  // Montage : réseau de particules, boucle rAF, resize, scroll (parallaxe hero).
  useEffect(() => {
    const reduce = motion === false || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reduceRef.current = reduce;

    // --- Réseau de particules (hero) ---
    const initNet = () => {
      const c = document.querySelector<HTMLCanvasElement>('[data-net]');
      if (!c) return;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      const net: Net = { c, ctx, mx: -9999, my: -9999, pts: [] };
      netRef.current = net;
      const sec = c.parentElement!;
      sec.addEventListener('mousemove', (e) => {
        const r = c.getBoundingClientRect();
        net.mx = e.clientX - r.left;
        net.my = e.clientY - r.top;
      });
      sec.addEventListener('mouseleave', () => { net.mx = net.my = -9999; });
      sizeNet();
    };
    const sizeNet = () => {
      const n = netRef.current;
      if (!n) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = n.c.clientWidth;
      const H = n.c.clientHeight;
      n.c.width = W * dpr; n.c.height = H * dpr;
      n.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      n.W = W; n.H = H;
      const N = Math.round(Math.min(110, (W * H) / 14000));
      n.pts = Array.from({ length: N }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.8 + 0.8 }));
    };
    const drawNet = () => {
      const n = netRef.current;
      if (!n || !n.W || !n.H) return;
      if (window.scrollY > n.H) return;
      const { ctx, W, H, pts, mx, my } = n;
      ctx.clearRect(0, 0, W, H);
      const D = 140;
      for (const p of pts) {
        if (!reduceRef.current) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < 160 && d > 0) { p.x += (dx / d) * 0.8; p.y += (dy / d) * 0.8; }
      }
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < D) {
            ctx.strokeStyle = `rgba(21,86,240,${(1 - d / D) * 0.22})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      for (const p of pts) {
        const near = Math.hypot(p.x - mx, p.y - my) < 200;
        ctx.fillStyle = near ? '#12C7F0' : 'rgba(21,86,240,0.55)';
        ctx.beginPath(); ctx.arc(p.x, p.y, near ? p.r + 1 : p.r, 0, Math.PI * 2); ctx.fill();
      }
    };

    // --- Art génératif (vignettes) ---
    const drawArt = (a: Art, t: number) => {
      const { ctx, W, H, pal, blobs, nodes } = a;
      const tt = reduceRef.current ? 0 : t;
      const [br, bg, bb] = pal[2];
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgb(${br},${bg},${bb})`; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (const b of blobs) {
        const x = (b.ox + Math.sin(tt * b.sp + b.ph) * 0.28) * W;
        const y = (b.oy + Math.cos(tt * b.sp * 1.3 + b.ph) * 0.28) * H;
        const R = b.r * W;
        const g = ctx.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, `rgba(${b.col[0]},${b.col[1]},${b.col[2]},0.7)`);
        g.addColorStop(1, `rgba(${b.col[0]},${b.col[1]},${b.col[2]},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      ctx.globalCompositeOperation = 'source-over';
      const P = nodes.map((n) => [(n.x + Math.sin(tt * 0.0003 + n.ph) * 0.04) * W, (n.y + Math.cos(tt * 0.00025 + n.ph) * 0.04) * H] as [number, number]);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 0.5;
      for (let i = 0; i < P.length; i++)
        for (let j = i + 1; j < P.length; j++) {
          const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]);
          if (d < W * 0.38) { ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke(); }
        }
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (const p of P) { ctx.beginPath(); ctx.arc(p[0], p[1], 1.1, 0, 6.28); ctx.fill(); }
    };

    artIORef.current = new IntersectionObserver(
      (es) => es.forEach((e) => { const a = artsRef.current.get(e.target as HTMLCanvasElement); if (a) a.vis = e.isIntersecting; }),
      { rootMargin: '100px' }
    );

    initNet();

    const loop = (t: number) => {
      rafRef.current = requestAnimationFrame(loop);
      drawNet();
      artsRef.current.forEach((a) => a.vis && drawArt(a, t));
    };
    rafRef.current = requestAnimationFrame(loop);

    const onResize = () => sizeNet();
    window.addEventListener('resize', onResize);

    let tk = false;
    const headerFx = () => {
      const f = document.querySelector<HTMLElement>('[data-heroimg]');
      if (f && !reduceRef.current && f.parentElement) {
        const r = f.parentElement.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.9)));
        f.style.width = 88 + 12 * p + '%';
        f.style.borderRadius = 28 * (1 - p) + 'px';
      }
    };
    const onScroll = () => {
      if (tk) return;
      tk = true;
      requestAnimationFrame(() => { tk = false; headerFx(); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Orbe de la section recherche
    let orbAnim: Animation | null = null;
    if (!reduce) {
      const orb = document.querySelector<HTMLElement>('[data-orb]');
      if (orb) orbAnim = orb.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-8%,10%)' }, { transform: 'translate(0,0)' }], { duration: 16000, iterations: Infinity, easing: 'ease-in-out' });
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      artIORef.current?.disconnect();
      revRef.current?.disconnect();
      orbAnim?.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion]);

  // Après chaque rendu : enregistrer les nouveaux canvas d'art, câbler les reveals
  // et les animations ponctuelles (idempotent grâce aux drapeaux dataset).
  useEffect(() => {
    const reduce = reduceRef.current;

    // Art génératif : enregistrer les canvas non encore connus
    const registerArts = () => {
      const io = artIORef.current;
      if (!io) return;
      document.querySelectorAll<HTMLCanvasElement>('canvas[data-art]').forEach((c) => {
        if (artsRef.current.has(c)) return;
        const idx = (+(c.dataset.art || 0) || 0) % PAL.length;
        const pal = PAL[idx].map(hexToRgb) as [number, number, number][];
        const W = 160, H = 120; c.width = W; c.height = H;
        let s = idx * 977 + 13;
        const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
        const blobs: Blob[] = Array.from({ length: 4 }, (_, i) => ({ ox: rnd(), oy: rnd(), sp: 0.00008 + rnd() * 0.00012, ph: rnd() * 6.28, r: 0.45 + rnd() * 0.35, col: pal[i % 2] }));
        const nodes = Array.from({ length: 9 }, () => ({ x: rnd(), y: rnd(), ph: rnd() * 6.28 }));
        artsRef.current.set(c, { c, ctx: c.getContext('2d')!, W, H, pal, blobs, nodes, vis: false });
        io.observe(c);
      });
    };
    registerArts();

    // Apparition au scroll
    if (!revRef.current) {
      revRef.current = new IntersectionObserver(
        (es) => es.forEach((e) => {
          if (!e.isIntersecting) return;
          revRef.current!.unobserve(e.target);
          (e.target as HTMLElement).style.opacity = '1';
          (e.target as HTMLElement).style.transform = 'none';
        }),
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );
    }
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (el.dataset.wired) return;
      el.dataset.wired = '1';
      if (reduce) return;
      const d = +(el.dataset.reveal || 0) || 0;
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      el.style.transition = `opacity 1s cubic-bezier(.2,.7,.2,1) ${d * 90}ms, transform 1.1s cubic-bezier(.2,.7,.2,1) ${d * 90}ms`;
      revRef.current!.observe(el);
    });

    if (reduce) return;

    const once = (sel: string, fn: (el: HTMLElement) => void) =>
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => { if (el.dataset.m) return; el.dataset.m = '1'; fn(el); });

    once('[data-scan]', (el) => el.animate([{ left: '0%' }, { left: '100%' }], { duration: 5000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }));
    once('[data-box]', (b) => {
      const i = +(b.dataset.box || 0);
      b.animate([{ opacity: 0, transform: 'scale(1.15)' }, { opacity: 1, transform: 'scale(1)', offset: 0.08 }, { opacity: 1, offset: 0.8 }, { opacity: 0, offset: 1 }], { duration: 6000, delay: 500 + i * 650, iterations: Infinity, fill: 'both', easing: 'cubic-bezier(.2,.7,.2,1)' });
    });
    once('[data-pulse]', (p) => p.animate([{ boxShadow: '0 0 0 0 rgba(18,199,240,.7)' }, { boxShadow: '0 0 0 9px rgba(18,199,240,0)' }], { duration: 1700, iterations: Infinity }));
    once('[data-float]', (el) => el.animate([{ translate: '0 0' }, { translate: '0 -10px' }, { translate: '0 0' }], { duration: 5000, iterations: Infinity, easing: 'ease-in-out' }));
    once('[data-spin]', (el) => el.animate([{ filter: 'drop-shadow(0 0 0 rgba(18,199,240,0))' }, { filter: 'drop-shadow(0 0 18px rgba(18,199,240,0.6))' }, { filter: 'drop-shadow(0 0 0 rgba(18,199,240,0))' }], { duration: 4000, iterations: Infinity }));
    once('[data-line]', (el) => {
      const i = +(el.dataset.line || 0);
      el.animate([{ opacity: 0, transform: 'translateY(10px)', filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 700, delay: 200 + i * 450, fill: 'both', easing: 'cubic-bezier(.2,.7,.2,1)' });
    });
    once('[data-chartline]', (el) => {
      const path = el as unknown as SVGPathElement;
      const L = path.getTotalLength();
      path.style.strokeDasharray = String(L);
      path.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 1400, delay: el.dataset.chartline === '2' ? 1300 : 100, fill: 'both', easing: 'cubic-bezier(.2,.7,.2,1)' });
    });
  });

  return null;
}
