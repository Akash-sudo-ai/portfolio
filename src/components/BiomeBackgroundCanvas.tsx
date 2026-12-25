import { useEffect, useRef } from 'react';
import { STAGES } from '../data/portfolioData';

interface Rgb {
  r: number;
  g: number;
  b: number;
}

interface BiomePalette {
  top: Rgb;
  mid: Rgb;
  bottom: Rgb;
  accent: Rgb;
  glow: Rgb;
}

const BIOME_PALETTES: BiomePalette[] = [
  // 0: Eclipse Horizon (Hero)
  {
    top: { r: 7, g: 5, b: 11 },
    mid: { r: 15, g: 9, b: 20 },
    bottom: { r: 24, g: 11, b: 19 },
    accent: { r: 180, g: 30, b: 47 },
    glow: { r: 229, g: 178, b: 93 },
  },
  // 1: Sunken Vault Ruins (Worlds)
  {
    top: { r: 10, g: 7, b: 15 },
    mid: { r: 22, g: 11, b: 20 },
    bottom: { r: 34, g: 14, b: 22 },
    accent: { r: 214, g: 45, b: 64 },
    glow: { r: 229, g: 178, b: 93 },
  },
  // 2: Clockwork Sanctum (Arcade)
  {
    top: { r: 7, g: 7, b: 16 },
    mid: { r: 15, g: 14, b: 30 },
    bottom: { r: 22, g: 18, b: 38 },
    accent: { r: 229, g: 178, b: 93 },
    glow: { r: 180, g: 30, b: 47 },
  },
  // 3: Candlelit Scriptorium (About)
  {
    top: { r: 12, g: 8, b: 14 },
    mid: { r: 25, g: 15, b: 20 },
    bottom: { r: 36, g: 20, b: 22 },
    accent: { r: 229, g: 178, b: 93 },
    glow: { r: 230, g: 57, b: 76 },
  },
  // 4: Obsidian Forge (Skills)
  {
    top: { r: 8, g: 6, b: 14 },
    mid: { r: 21, g: 10, b: 18 },
    bottom: { r: 38, g: 14, b: 18 },
    accent: { r: 230, g: 57, b: 76 },
    glow: { r: 229, g: 178, b: 93 },
  },
  // 5: Twilight Bastion (Contact)
  {
    top: { r: 9, g: 6, b: 15 },
    mid: { r: 28, g: 12, b: 22 },
    bottom: { r: 58, g: 21, b: 26 },
    accent: { r: 229, g: 178, b: 93 },
    glow: { r: 230, g: 57, b: 76 },
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(a: Rgb, b: Rgb, t: number): Rgb {
  return {
    r: Math.round(lerp(a.r, b.r, t)),
    g: Math.round(lerp(a.g, b.g, t)),
    b: Math.round(lerp(a.b, b.b, t)),
  };
}

function rgbStr(c: Rgb, alpha = 1): string {
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
}

/**
 * Fixed low-resolution 16-bit pixel-art world canvas that smoothly shifts
 * through six distinct gothic parallax biomes as the visitor scrolls down.
 * Subtle, atmospheric, and rendered consistently on both desktop and mobile.
 */
export function BiomeBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lw = 380;
    let lh = 220;

    const syncSize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pxScale = vw < 640 ? 2.4 : 3.2;
      lw = Math.max(160, Math.min(480, Math.round(vw / pxScale)));
      lh = Math.max(180, Math.min(340, Math.round(vh / pxScale)));
      canvas.width = lw;
      canvas.height = lh;
      ctx.imageSmoothingEnabled = false;
    };
    syncSize();

    // Precompute exact section anchors in document space for smooth biome transitions
    let sectionCenters: number[] = [];
    const measureSections = () => {
      const docH = Math.max(
        window.innerHeight,
        document.documentElement.scrollHeight
      );
      sectionCenters = STAGES.map((stage, idx) => {
        if (idx === 0) return 0;
        const el = document.getElementById(stage.id);
        if (!el) return (idx / (STAGES.length - 1)) * (docH - window.innerHeight);
        return Math.max(0, el.offsetTop - window.innerHeight * 0.2);
      });
    };
    measureSections();

    const getBiomeCoord = (scrollY: number): number => {
      if (sectionCenters.length < 2) return 0;
      const lastIdx = sectionCenters.length - 1;
      if (scrollY <= sectionCenters[0]) return 0;
      if (scrollY >= sectionCenters[lastIdx]) return lastIdx;

      for (let i = 0; i < lastIdx; i++) {
        const a = sectionCenters[i];
        const b = sectionCenters[i + 1];
        if (scrollY >= a && scrollY <= b) {
          const span = Math.max(1, b - a);
          return i + (scrollY - a) / span;
        }
      }
      return lastIdx;
    };

    const drawPixelGear = (
      cx: number,
      cy: number,
      radius: number,
      angle: number,
      color: string
    ) => {
      const teeth = Math.max(6, Math.round(radius * 0.48));
      ctx.save();
      ctx.translate(Math.round(cx), Math.round(cy));
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, radius - 2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(3, radius * 0.45), 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = color;
      for (let i = 0; i < teeth; i++) {
        const a = angle + (Math.PI * 2 * i) / teeth;
        const tx = Math.round(Math.cos(a) * (radius + 1));
        const ty = Math.round(Math.sin(a) * (radius + 1));
        ctx.fillRect(tx - 1, ty - 1, 3, 3);
      }

      // Cross spokes
      for (let i = 0; i < 4; i++) {
        const a = angle + (Math.PI * i) / 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(
          Math.round(Math.cos(a) * (radius - 2)),
          Math.round(Math.sin(a) * (radius - 2))
        );
        ctx.stroke();
      }
      ctx.restore();
    };

    // --- Individual Biome Layers (drawn subtly around flanks & horizon) ---
    const drawBiomeVaults = (weight: number, scrollY: number, t: number) => {
      if (weight <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = weight;

      const shift = (scrollY * 0.04) % 44;

      // Towering side ruin arches flanking viewport edges
      ctx.fillStyle = 'rgba(44, 24, 42, 0.55)';
      const colW = Math.max(18, Math.round(lw * 0.075));
      ctx.fillRect(0, 0, colW, lh);
      ctx.fillRect(lw - colW, 0, colW, lh);

      // Carved stone ledges drifting vertically
      ctx.fillStyle = 'rgba(92, 42, 62, 0.35)';
      for (let y = -shift; y < lh + 44; y += 44) {
        const ry = Math.round(y);
        ctx.fillRect(0, ry, colW + 10, 4);
        ctx.fillRect(lw - colW - 10, ry + 18, colW + 10, 4);
      }

      // Hanging chain silhouettes along outer third
      const chainSway = prefersReduced ? 0 : Math.round(Math.sin(t * 1.1) * 1.2);
      ctx.fillStyle = 'rgba(130, 56, 78, 0.28)';
      const chainPositions = [Math.round(lw * 0.14), Math.round(lw * 0.86)];
      for (const cx of chainPositions) {
        for (let cy = 0; cy < lh * 0.65; cy += 5) {
          ctx.fillRect(cx + (cy > lh * 0.25 ? chainSway : 0), cy, 1, 3);
        }
      }

      // Distant lower broken archway horizon
      const base = Math.round(lh - 26 - ((scrollY * 0.025) % 16));
      ctx.fillStyle = 'rgba(32, 16, 30, 0.6)';
      for (let x = 0; x < lw; x += 48) {
        ctx.fillRect(x + 8, base, 10, 48);
        ctx.fillRect(x + 18, base - 4, 20, 4);
      }

      ctx.restore();
    };

    const drawBiomeClockwork = (weight: number, scrollY: number, t: number) => {
      if (weight <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = weight;

      const rot = prefersReduced ? 0 : t * 0.22 + scrollY * 0.0012;

      // Subtle concentric drafting circles anchored off-center
      ctx.strokeStyle = 'rgba(229, 178, 93, 0.11)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(Math.round(lw * 0.12), Math.round(lh * 0.36), Math.round(lh * 0.32), 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(230, 57, 76, 0.1)';
      ctx.beginPath();
      ctx.arc(Math.round(lw * 0.88), Math.round(lh * 0.62), Math.round(lh * 0.28), 0, Math.PI * 2);
      ctx.stroke();

      // Interlocking pixel gears along the flanks
      drawPixelGear(lw * 0.09, lh * 0.28, 26, rot, 'rgba(229, 178, 93, 0.24)');
      drawPixelGear(lw * 0.18, lh * 0.43, 15, -rot * 1.6, 'rgba(180, 30, 47, 0.24)');

      drawPixelGear(lw * 0.91, lh * 0.64, 28, -rot * 0.9, 'rgba(229, 178, 93, 0.22)');
      drawPixelGear(lw * 0.82, lh * 0.5, 14, rot * 1.8, 'rgba(180, 30, 47, 0.22)');

      // Faint floating monolith markers drifting gently
      ctx.fillStyle = 'rgba(229, 178, 93, 0.14)';
      const floatY = prefersReduced ? 0 : Math.sin(t * 1.2) * 3;
      ctx.fillRect(Math.round(lw * 0.06), Math.round(lh * 0.72 + floatY), 4, 18);
      ctx.fillRect(Math.round(lw * 0.94), Math.round(lh * 0.22 - floatY), 4, 16);

      ctx.restore();
    };

    const drawBiomeScriptorium = (weight: number, scrollY: number, t: number) => {
      if (weight <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = weight;

      const shift = (scrollY * 0.03) % 36;

      // Diagonal warm golden window light shafts
      ctx.fillStyle = 'rgba(229, 178, 93, 0.075)';
      ctx.beginPath();
      ctx.moveTo(lw * 0.08, 0);
      ctx.lineTo(lw * 0.24, 0);
      ctx.lineTo(lw * 0.46, lh);
      ctx.lineTo(lw * 0.24, lh);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(lw * 0.72, 0);
      ctx.lineTo(lw * 0.84, 0);
      ctx.lineTo(lw * 0.98, lh);
      ctx.lineTo(lw * 0.8, lh);
      ctx.closePath();
      ctx.fill();

      // Vaulted bookshelf alcove silhouettes at outer edges
      const shelfW = Math.max(16, Math.round(lw * 0.07));
      ctx.fillStyle = 'rgba(40, 22, 32, 0.55)';
      ctx.fillRect(0, 0, shelfW, lh);
      ctx.fillRect(lw - shelfW, 0, shelfW, lh);

      ctx.fillStyle = 'rgba(130, 86, 48, 0.26)';
      for (let y = -shift; y < lh + 36; y += 22) {
        ctx.fillRect(0, Math.round(y), shelfW, 2);
        ctx.fillRect(lw - shelfW, Math.round(y + 10), shelfW, 2);
      }

      // Soft warm floating candle specks
      for (let i = 0; i < 6; i++) {
        const px = (i % 2 === 0 ? 0.1 : 0.9) * lw + Math.sin(t + i) * 6;
        const py = ((i * 37 + lh - (prefersReduced ? 0 : t * 4)) % lh);
        ctx.fillStyle = 'rgba(255, 220, 145, 0.42)';
        ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
      }

      ctx.restore();
    };

    const drawBiomeForge = (weight: number, scrollY: number, t: number) => {
      if (weight <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = weight;

      const shift = (scrollY * 0.03) % 24;

      // Subdued rising warm forge glow along bottom horizon
      const g = ctx.createLinearGradient(0, lh * 0.62, 0, lh);
      g.addColorStop(0, 'rgba(180, 30, 47, 0)');
      g.addColorStop(1, 'rgba(230, 57, 76, 0.24)');
      ctx.fillStyle = g;
      ctx.fillRect(0, lh * 0.62, lw, lh * 0.38);

      // Bastion pillar silhouettes flanking sides
      ctx.fillStyle = 'rgba(30, 16, 26, 0.65)';
      const pOffsets = [0.04, 0.14, 0.86, 0.94];
      for (let i = 0; i < pOffsets.length; i++) {
        const px = Math.round(lw * pOffsets[i]);
        const pw = i === 1 || i === 2 ? 7 : 10;
        ctx.fillRect(px - Math.round(pw / 2), Math.round(shift * 0.5) - 10, pw, lh + 20);
        // Subtle ember rune band
        const runeY = Math.round(lh * (0.35 + (i % 2) * 0.25) + (prefersReduced ? 0 : Math.sin(t * 2 + i) * 2));
        ctx.fillStyle = 'rgba(229, 178, 93, 0.32)';
        ctx.fillRect(px - 2, runeY, 4, 2);
        ctx.fillStyle = 'rgba(30, 16, 26, 0.65)';
      }

      // Stepped distant forge battlements
      ctx.fillStyle = 'rgba(20, 10, 18, 0.55)';
      for (let x = 0; x < lw; x += 28) {
        ctx.fillRect(x, lh - 14, 16, 14);
        ctx.fillRect(x + 16, lh - 9, 12, 9);
      }

      ctx.restore();
    };

    const drawBiomeTwilightRidge = (weight: number, t: number) => {
      if (weight <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = weight;

      // Subdued golden-crimson dusk sun crest on the distant horizon
      const sunX = Math.round(lw * 0.5);
      const sunY = Math.round(lh * 0.78);
      const pulse = prefersReduced ? 0 : Math.sin(t * 1.1) * 2;
      ctx.fillStyle = 'rgba(229, 178, 93, 0.16)';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 44 + pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(230, 57, 76, 0.24)';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 22 + pulse * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Far pixel mountain ridge
      ctx.fillStyle = 'rgba(36, 16, 28, 0.68)';
      ctx.beginPath();
      ctx.moveTo(0, lh);
      for (let x = 0; x <= lw + 12; x += 12) {
        const ridge =
          Math.sin(x * 0.025) * 16 +
          Math.cos(x * 0.06) * 8 +
          Math.abs((x % 48) - 24) * 0.3;
        ctx.lineTo(x, Math.round(lh * 0.74 - ridge));
      }
      ctx.lineTo(lw, lh);
      ctx.closePath();
      ctx.fill();

      // Near dark obsidian ridge
      ctx.fillStyle = 'rgba(15, 8, 18, 0.78)';
      ctx.beginPath();
      ctx.moveTo(0, lh);
      for (let x = 0; x <= lw + 10; x += 10) {
        const ridge = Math.cos(x * 0.032 + 1.2) * 12 + Math.sin(x * 0.07) * 5;
        ctx.lineTo(x, Math.round(lh * 0.86 - ridge));
      }
      ctx.lineTo(lw, lh);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const drawSubtleStars = (t: number, opacity: number) => {
      if (opacity <= 0.01) return;
      ctx.save();
      for (let i = 0; i < 22; i++) {
        const sx = Math.round(((i * 73) % 97) * 0.01 * lw);
        const sy = Math.round(((i * 41) % 64) * 0.01 * lh);
        const twinkle = prefersReduced
          ? 0.5
          : 0.3 + 0.5 * Math.abs(Math.sin(t * 1.3 + i * 1.7));
        ctx.globalAlpha = opacity * twinkle;
        ctx.fillStyle = i % 3 === 0 ? '#e5b25d' : '#f5efe9';
        ctx.fillRect(sx, sy, 1, 1);
      }
      ctx.restore();
    };

    let rafId = 0;
    let lastTs = performance.now();
    let time = 0;

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      if (!prefersReduced) time += dt;

      const scrollY = window.scrollY;
      const coord = getBiomeCoord(scrollY);
      const baseIdx = Math.min(BIOME_PALETTES.length - 2, Math.floor(coord));
      const frac = Math.min(1, Math.max(0, coord - baseIdx));

      const pA = BIOME_PALETTES[baseIdx];
      const pB = BIOME_PALETTES[baseIdx + 1];

      const topC = lerpRgb(pA.top, pB.top, frac);
      const midC = lerpRgb(pA.mid, pB.mid, frac);
      const botC = lerpRgb(pA.bottom, pB.bottom, frac);

      // Smoothly interpolated full-viewport pixel sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, lh);
      skyGrad.addColorStop(0, rgbStr(topC));
      skyGrad.addColorStop(0.55, rgbStr(midC));
      skyGrad.addColorStop(1, rgbStr(botC));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, lw, lh);

      // Compute smooth triangle blend weights per biome (softened for editorial readability)
      const weightFor = (idx: number) => Math.max(0, 1 - Math.abs(coord - idx));

      drawSubtleStars(time, Math.max(weightFor(0), weightFor(2) * 0.5, weightFor(5) * 0.72) * 0.7);
      drawBiomeVaults(weightFor(1) * 0.72, scrollY, time);
      drawBiomeClockwork(weightFor(2) * 0.72, scrollY, time);
      drawBiomeScriptorium(weightFor(3) * 0.72, scrollY, time);
      drawBiomeForge(weightFor(4) * 0.72, scrollY, time);
      drawBiomeTwilightRidge(weightFor(5) * 0.72, time);

      // Soft center readability scrim keeping middle prose ultra-clear
      const vignette = ctx.createRadialGradient(
        lw * 0.5,
        lh * 0.5,
        lw * 0.16,
        lw * 0.5,
        lh * 0.5,
        lw * 0.72
      );
      vignette.addColorStop(0, 'rgba(9, 8, 12, 0.48)');
      vignette.addColorStop(1, 'rgba(9, 8, 12, 0.08)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, lw, lh);

      rafId = window.requestAnimationFrame(render);
    };

    // Re-measure when layout expands/collapses (e.g., filtering projects/skills)
    const resizeObs = new ResizeObserver(() => {
      syncSize();
      measureSections();
    });
    resizeObs.observe(document.body);

    window.addEventListener('resize', syncSize, { passive: true });
    window.addEventListener('resize', measureSections, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('resize', measureSections);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pixel-art pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
