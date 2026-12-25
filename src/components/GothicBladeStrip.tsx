import { useEffect, useRef, useState } from 'react';
import { retroAudio } from '../utils/retroAudio';

interface CapeNode {
  x: number;
  y: number;
}

interface Sigil {
  id: number;
  x: number;
  y: number;
  baseY: number;
  phase: number;
  spawnAnim: number;
  hue: 'crimson' | 'gold';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Afterimage {
  x: number;
  y: number;
  facing: 1 | -1;
  alpha: number;
}

interface SlashState {
  active: boolean;
  step: 1 | 2 | 3;
  timer: number;
  duration: number;
  x: number;
  y: number;
  facing: 1 | -1;
  hitIds: Set<number>;
}

interface AshMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

const LOGICAL_H = 128;
const GROUND_Y = 102;

/**
 * Full-width dark gothic 16-bit pixel-art interactive sword-slash chapter strip.
 * Authentic low-resolution pixel canvas scaled crisp with image-rendering: pixelated.
 */
export function GothicBladeStrip() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cleaved, setCleaved] = useState(0);
  const [interacted, setInteracted] = useState(false);

  const simTriggerSlashRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let logicalW = 480;
    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const pixelScale = rect.width < 640 ? 2 : 2.5;
      logicalW = Math.max(220, Math.round(rect.width / pixelScale));
      canvas.width = logicalW;
      canvas.height = LOGICAL_H;
      ctx.imageSmoothingEnabled = false;
    };
    syncSize();

    // Simulation state (mutable ref-free closure -> zero per-frame React re-renders)
    const knight = {
      x: logicalW * 0.42,
      y: GROUND_Y,
      vx: 0,
      vy: 0,
      facing: 1 as 1 | -1,
      targetX: null as number | null,
      pointerActive: false,
      runCycle: 0,
      idlePhase: 0,
      comboStep: 0 as 0 | 1 | 2 | 3,
      comboWindow: 0,
      queuedSlash: false,
      lungeVx: 0,
    };

    const keys = { left: false, right: false };

    const cape: CapeNode[] = Array.from({ length: 6 }, (_, i) => ({
      x: knight.x - i * 3,
      y: GROUND_Y - 16 + i * 2,
    }));

    let slash: SlashState = {
      active: false,
      step: 1,
      timer: 0,
      duration: 0.22,
      x: knight.x,
      y: knight.y - 12,
      facing: 1,
      hitIds: new Set<number>(),
    };

    let nextSigilId = 1;
    const sigils: Sigil[] = [];
    const particles: Particle[] = [];
    const shockwaves: Shockwave[] = [];
    const afterimages: Afterimage[] = [];
    const ash: AshMote[] = Array.from({ length: 28 }, () => ({
      x: Math.random() * logicalW,
      y: Math.random() * (GROUND_Y + 12),
      vx: 0.1 + Math.random() * 0.24,
      vy: -0.08 - Math.random() * 0.22,
      size: Math.random() > 0.72 ? 2 : 1,
      color: Math.random() > 0.45 ? '#e6394c' : '#e5b25d',
    }));

    let time = 0;
    let hitstop = 0;
    let shakePower = 0;
    let brazierFlare = 0;
    let spawnCooldown = 0.6;
    let cleavedCount = 0;

    const spawnSigil = (customX?: number) => {
      if (sigils.length >= 4) return;
      const margin = 48;
      let sx = customX ?? margin + Math.random() * Math.max(60, logicalW - margin * 2);
      if (customX === undefined && Math.abs(sx - knight.x) < 42) {
        sx = knight.x > logicalW * 0.5 ? knight.x - 75 : knight.x + 75;
      }
      sx = Math.max(margin, Math.min(logicalW - margin, sx));
      const sy = 50 + Math.random() * 34;

      sigils.push({
        id: nextSigilId++,
        x: sx,
        y: sy,
        baseY: sy,
        phase: Math.random() * Math.PI * 2,
        spawnAnim: 0,
        hue: Math.random() > 0.4 ? 'crimson' : 'gold',
      });
    };

    // Seed initial ornate sigils flanking the knight
    spawnSigil(logicalW * 0.68);
    spawnSigil(logicalW * 0.24);
    if (logicalW > 380) spawnSigil(logicalW * 0.82);

    const addBurst = (
      x: number,
      y: number,
      count: number,
      colors: string[],
      speedMax: number,
      gravity = 0.14
    ) => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.4 + Math.random() * speedMax;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.8,
          life: 0,
          maxLife: 0.28 + Math.random() * 0.42,
          size: Math.random() > 0.55 ? 2 : 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          gravity,
        });
      }
    };

    const startSlash = () => {
      setInteracted(true);
      if (slash.active) {
        if (slash.timer > slash.duration * 0.35) {
          knight.queuedSlash = true;
        }
        return;
      }

      const nextStep: 1 | 2 | 3 =
        knight.comboWindow > 0
          ? (((knight.comboStep % 3) + 1) as 1 | 2 | 3)
          : 1;

      knight.comboStep = nextStep;
      knight.comboWindow = 0.55;
      knight.queuedSlash = false;

      const durations: Record<1 | 2 | 3, number> = {
        1: 0.2,
        2: 0.2,
        3: 0.28,
      };

      slash = {
        active: true,
        step: nextStep,
        timer: 0,
        duration: durations[nextStep],
        x: knight.x,
        y: knight.y - 12,
        facing: knight.facing,
        hitIds: new Set<number>(),
      };

      // Tactile forward lunge & aerial hop on finisher
      knight.lungeVx = knight.facing * (nextStep === 3 ? 135 : 68);
      if (nextStep === 2 && knight.y >= GROUND_Y) {
        knight.vy = -52;
      } else if (nextStep === 3 && knight.y >= GROUND_Y) {
        knight.vy = -86;
      }

      if (nextStep === 3) {
        afterimages.push({ x: knight.x, y: knight.y, facing: knight.facing, alpha: 0.65 });
      }

      // Ground slash dust kick
      addBurst(
        knight.x - knight.facing * 4,
        GROUND_Y - 1,
        nextStep === 3 ? 8 : 4,
        ['#6a5870', '#a9959e', '#e5b25d'],
        1.1,
        0.04
      );

      retroAudio.play(
        nextStep === 1 ? 'slash1' : nextStep === 2 ? 'slash2' : 'slash3'
      );
    };

    simTriggerSlashRef.current = startSlash;

    const getPointerLogicalX = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      return ((clientX - rect.left) / Math.max(1, rect.width)) * logicalW;
    };

    const onPointerMove = (e: PointerEvent) => {
      knight.targetX = Math.max(22, Math.min(logicalW - 22, getPointerLogicalX(e.clientX)));
      knight.pointerActive = true;
    };

    const onPointerLeave = () => {
      knight.pointerActive = false;
      knight.targetX = null;
    };

    const onPointerDown = (e: PointerEvent) => {
      const lx = Math.max(22, Math.min(logicalW - 22, getPointerLogicalX(e.clientX)));
      if (Math.abs(lx - knight.x) > 4) {
        knight.facing = lx > knight.x ? 1 : -1;
      }
      knight.targetX = lx;
      startSlash();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        keys.left = true;
        knight.pointerActive = false;
        knight.targetX = null;
        setInteracted(true);
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        keys.right = true;
        knight.pointerActive = false;
        knight.targetX = null;
        setInteracted(true);
      } else if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        startSlash();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    };

    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    container.addEventListener('keydown', onKeyDown);
    container.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', syncSize, { passive: true });

    // --- Pixel Drawing Helpers ---
    const drawBrazier = (bx: number, by: number, t: number, flare: number) => {
      const px = Math.round(bx);
      const py = Math.round(by);

      // Warm flickering radial light pool (pixel-stepped rings)
      const flicker = Math.sin(t * 9 + bx) * 2 + flare * 16;
      const outerR = 34 + flicker;
      const innerR = 16 + flicker * 0.5;
      ctx.fillStyle = `rgba(180, 30, 47, ${0.12 + flare * 0.14})`;
      ctx.beginPath();
      ctx.arc(px, py - 10, outerR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(229, 178, 93, ${0.14 + flare * 0.18})`;
      ctx.beginPath();
      ctx.arc(px, py - 11, innerR, 0, Math.PI * 2);
      ctx.fill();

      // Iron pedestal
      ctx.fillStyle = '#1b1422';
      ctx.fillRect(px - 3, py - 9, 6, 9);
      ctx.fillRect(px - 5, py - 2, 10, 2);
      ctx.fillStyle = '#3d2e47';
      ctx.fillRect(px - 6, py - 11, 12, 3);
      ctx.fillRect(px - 4, py - 8, 2, 6);

      // Coals
      ctx.fillStyle = '#991827';
      ctx.fillRect(px - 4, py - 12, 8, 2);

      // Multi-frame flickering flame tongues
      const f1 = Math.round(Math.sin(t * 14 + bx) * 1.5);
      const f2 = Math.round(Math.cos(t * 11 + bx * 0.7) * 1.5);
      const hBoost = Math.round(flare * 6);

      ctx.fillStyle = '#e6394c';
      ctx.fillRect(px - 3, py - 17 - hBoost + f1, 6, 6 + hBoost);
      ctx.fillRect(px - 2, py - 21 - hBoost + f2, 3, 4);
      ctx.fillStyle = '#e5b25d';
      ctx.fillRect(px - 2, py - 16 - Math.round(hBoost * 0.6) + f2, 4, 5);
      ctx.fillStyle = '#fff2cf';
      ctx.fillRect(px - 1, py - 14, 2, 3);
    };

    const drawGothicBackdrop = (camOffset: number) => {
      // Deep obsidian-plum vaulted gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      bgGrad.addColorStop(0, '#07050c');
      bgGrad.addColorStop(0.55, '#120b18');
      bgGrad.addColorStop(1, '#1d101c');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, logicalW, LOGICAL_H);

      // Subtle distant crimson moon glow on right side
      const moonX = Math.round(logicalW * 0.74 - camOffset * 0.08);
      ctx.fillStyle = 'rgba(180, 30, 47, 0.14)';
      ctx.beginPath();
      ctx.arc(moonX, 34, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6f1827';
      ctx.beginPath();
      ctx.arc(moonX, 34, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#120b18';
      ctx.beginPath();
      ctx.arc(moonX + 3, 32, 9, 0, Math.PI * 2);
      ctx.fill();

      // Distant parallax spires & ruins
      const spireSpacing = 66;
      const farShift = ((camOffset * 0.18) % spireSpacing + spireSpacing) % spireSpacing;
      ctx.fillStyle = '#160e1e';
      for (let x = -spireSpacing; x < logicalW + spireSpacing; x += spireSpacing) {
        const sx = Math.round(x - farShift);
        ctx.fillRect(sx, 54, 18, 48);
        ctx.fillRect(sx + 4, 42, 10, 12);
        ctx.fillRect(sx + 7, 30, 4, 12);
        // Tiny warm lit slit window
        ctx.fillStyle = 'rgba(229, 178, 93, 0.35)';
        ctx.fillRect(sx + 8, 60, 2, 5);
        ctx.fillStyle = '#160e1e';
      }

      // Midground gothic colonnade arches
      const archSpacing = 84;
      const midShift = ((camOffset * 0.35) % archSpacing + archSpacing) % archSpacing;
      for (let x = -archSpacing; x < logicalW + archSpacing; x += archSpacing) {
        const ax = Math.round(x - midShift);
        // Stone pillar
        ctx.fillStyle = '#1f1629';
        ctx.fillRect(ax, 12, 12, GROUND_Y - 12);
        ctx.fillStyle = '#2d213b';
        ctx.fillRect(ax, 12, 2, GROUND_Y - 12);
        ctx.fillStyle = '#0e0914';
        ctx.fillRect(ax + 10, 12, 2, GROUND_Y - 12);

        // Arch rib connecting to next pillar
        ctx.fillStyle = '#1c1324';
        ctx.fillRect(ax + 12, 14, archSpacing - 12, 5);
        ctx.fillRect(ax + 12, 19, 12, 6);
        ctx.fillRect(ax + archSpacing - 12, 19, 12, 6);
        ctx.fillRect(ax + 12, 25, 5, 5);
        ctx.fillRect(ax + archSpacing - 5, 25, 5, 5);

        // Subtle hanging chain silhouette
        const sway = Math.round(Math.sin(time * 1.4 + x * 0.05) * 1.2);
        ctx.fillStyle = '#2b1e36';
        for (let cy = 19; cy < 52; cy += 4) {
          ctx.fillRect(ax + 42 + (cy > 32 ? sway : 0), cy, 1, 2);
        }
      }

      // Low drifting cavern mist ribbon
      ctx.fillStyle = 'rgba(130, 82, 120, 0.08)';
      ctx.fillRect(0, GROUND_Y - 16, logicalW, 16);

      // Flickering courtyard braziers
      const brazierSpacing = Math.max(130, Math.round(logicalW / 3));
      for (let bx = Math.round(brazierSpacing * 0.5); bx < logicalW - 24; bx += brazierSpacing) {
        drawBrazier(bx, GROUND_Y, time, brazierFlare);
      }

      // Ground carved flagstone courtyard
      ctx.fillStyle = '#0a070f';
      ctx.fillRect(0, GROUND_Y, logicalW, LOGICAL_H - GROUND_Y);

      // Top stone curb bevel
      ctx.fillStyle = '#473652';
      ctx.fillRect(0, GROUND_Y, logicalW, 1);
      ctx.fillStyle = '#281e30';
      ctx.fillRect(0, GROUND_Y + 1, logicalW, 3);

      // Individual flagstones
      for (let gx = 0; gx < logicalW; gx += 20) {
        ctx.fillStyle = (gx / 20) % 2 === 0 ? '#1b1424' : '#16101e';
        ctx.fillRect(gx + 1, GROUND_Y + 4, 18, 8);
        ctx.fillStyle = '#2f233b';
        ctx.fillRect(gx + 1, GROUND_Y + 4, 18, 1);
        ctx.fillStyle = '#110c17';
        ctx.fillRect(gx + 1, GROUND_Y + 14, 18, 10);
      }
    };

    const drawKnight = (
      x: number,
      y: number,
      facing: 1 | -1,
      alpha = 1,
      silhouetteOnly = false
    ) => {
      const rx = Math.round(x);
      const ry = Math.round(y);
      const moving = Math.abs(knight.vx) > 6 && knight.y >= GROUND_Y - 1;
      const breath = Math.round(Math.sin(knight.idlePhase * 2.5) * 0.6);
      const stride = moving ? Math.round(Math.sin(knight.runCycle) * 2.6) : 0;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Ground contact shadow
      if (!silhouetteOnly) {
        const shadowScale = Math.max(0.5, 1 - (GROUND_Y - y) / 48);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
        ctx.fillRect(
          Math.round(rx - 8 * shadowScale),
          GROUND_Y - 1,
          Math.round(16 * shadowScale),
          2
        );
      }

      // Multi-segment trailing crimson cape
      if (!silhouetteOnly) {
        for (let i = 0; i < cape.length - 1; i++) {
          const n = cape[i];
          const w = 3 + i;
          ctx.fillStyle = i < 2 ? '#8e1626' : i < 4 ? '#b41e2f' : '#d62f43';
          ctx.fillRect(Math.round(n.x - w / 2), Math.round(n.y), w, 3);
        }
      }

      // Flip body cleanly by facing direction
      ctx.translate(rx, ry);
      ctx.scale(facing, 1);

      // Boots / legs
      ctx.fillStyle = silhouetteOnly ? '#e6394c' : '#2a2030';
      ctx.fillRect(-3 - stride, -5, 3, 5);
      ctx.fillRect(1 + stride, -5, 3, 5);
      ctx.fillStyle = silhouetteOnly ? '#e5b25d' : '#6f616b';
      ctx.fillRect(-3 - stride, -1, 3, 1);
      ctx.fillRect(1 + stride, -1, 3, 1);

      // Torso armor & gothic surcoat
      ctx.fillStyle = silhouetteOnly ? '#e6394c' : '#1b1420';
      ctx.fillRect(-5, -15 + breath, 10, 10);
      ctx.fillStyle = silhouetteOnly ? '#e6394c' : '#574957';
      ctx.fillRect(-4, -14 + breath, 8, 7);
      ctx.fillStyle = silhouetteOnly ? '#fff2cf' : '#c9c0be';
      ctx.fillRect(-2, -14 + breath, 5, 4);
      // Crimson chest sash
      ctx.fillStyle = '#b41e2f';
      ctx.fillRect(-4, -10 + breath, 8, 2);
      ctx.fillStyle = '#e5b25d';
      ctx.fillRect(1, -10 + breath, 2, 2);

      // Helmet & visor slit
      ctx.fillStyle = silhouetteOnly ? '#e6394c' : '#3a2f42';
      ctx.fillRect(-4, -22 + breath, 8, 7);
      ctx.fillStyle = silhouetteOnly ? '#fff2cf' : '#d9d0cd';
      ctx.fillRect(-3, -22 + breath, 6, 4);
      // Visor glow
      ctx.fillStyle = '#0d0911';
      ctx.fillRect(-1, -19 + breath, 5, 2);
      ctx.fillStyle = '#e5b25d';
      ctx.fillRect(2, -19 + breath, 2, 1);
      // Horned crest / plume
      ctx.fillStyle = '#e6394c';
      ctx.fillRect(-5, -24 + breath, 5, 2);
      ctx.fillRect(-7, -23 + breath, 3, 2);
      ctx.fillStyle = '#fff2cf';
      ctx.fillRect(-2, -25 + breath, 2, 2);

      // Broadsword resting on shoulder when not actively slashing
      if (!slash.active && !silhouetteOnly) {
        ctx.fillStyle = '#e5b25d';
        ctx.fillRect(3, -12 + breath, 2, 4); // crossguard
        ctx.fillStyle = '#d7d1d6';
        ctx.fillRect(5, -13 + breath, 12, 2); // blade
        ctx.fillStyle = '#fff7e8';
        ctx.fillRect(6, -13 + breath, 10, 1); // edge glint
        ctx.fillRect(17, -12 + breath, 2, 1); // tip
      }

      ctx.restore();
    };

    const drawSlashArc = (s: SlashState) => {
      const p = s.timer / s.duration;
      const alpha = Math.max(0, 1 - Math.pow(p, 1.55));
      const cx = Math.round(s.x);
      const cy = Math.round(s.y);
      const radius = s.step === 3 ? 34 : 26;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s.facing, 1);

      let startAngle = -1.15;
      let endAngle = 1.05;
      if (s.step === 2) {
        startAngle = 1.05;
        endAngle = -1.35;
      } else if (s.step === 3) {
        startAngle = -1.55;
        endAngle = 1.3;
      }

      const sweep = startAngle + (endAngle - startAngle) * Math.min(1, p * 1.45);

      // Outer crimson crescent bloom
      ctx.globalAlpha = alpha * 0.88;
      ctx.strokeStyle = '#b41e2f';
      ctx.lineWidth = s.step === 3 ? 11 : 8;
      ctx.beginPath();
      ctx.arc(0, 0, radius - 2, startAngle, sweep, s.step === 2);
      ctx.stroke();

      // Mid vivid scarlet band
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#e6394c';
      ctx.lineWidth = s.step === 3 ? 6 : 4;
      ctx.beginPath();
      ctx.arc(0, 0, radius, startAngle, sweep, s.step === 2);
      ctx.stroke();

      // Razor ivory/gold edge glint
      ctx.strokeStyle = s.step === 3 ? '#fff0c4' : '#fff6ee';
      ctx.lineWidth = s.step === 3 ? 2.5 : 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, radius + 2, startAngle + (sweep - startAngle) * 0.2, sweep, s.step === 2);
      ctx.stroke();

      // Extended gold inner arc on combo finisher
      if (s.step === 3) {
        ctx.globalAlpha = alpha * 0.8;
        ctx.strokeStyle = '#e5b25d';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(2, 0, radius - 9, startAngle, sweep, false);
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawSigil = (sig: Sigil) => {
      const sx = Math.round(sig.x);
      const sy = Math.round(sig.y);
      const scale = Math.min(1, sig.spawnAnim);
      const main = sig.hue === 'gold' ? '#e5b25d' : '#e6394c';
      const core = sig.hue === 'gold' ? '#fff6d6' : '#ffd8dc';
      const glow =
        sig.hue === 'gold'
          ? 'rgba(229, 178, 93, 0.22)'
          : 'rgba(230, 57, 76, 0.24)';

      ctx.save();
      ctx.globalAlpha = scale;

      // Soft aura
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sx, sy, 12, 0, Math.PI * 2);
      ctx.fill();

      // Ornate pixel diamond frame
      ctx.fillStyle = '#1b0f1e';
      ctx.fillRect(sx - 4, sy - 6, 8, 12);
      ctx.fillRect(sx - 6, sy - 3, 12, 6);

      ctx.fillStyle = main;
      ctx.fillRect(sx - 1, sy - 8, 2, 16);
      ctx.fillRect(sx - 7, sy - 1, 14, 2);
      ctx.fillRect(sx - 4, sy - 4, 8, 8);

      // Inner luminous crystal core
      ctx.fillStyle = core;
      ctx.fillRect(sx - 2, sy - 2, 4, 4);

      // Orbiting rune mote
      const ox = Math.round(sx + Math.cos(time * 3 + sig.phase) * 9);
      const oy = Math.round(sy + Math.sin(time * 3 + sig.phase) * 5);
      ctx.fillStyle = '#fff2cf';
      ctx.fillRect(ox, oy, 1, 1);

      ctx.restore();
    };

    // --- Main Fixed-Timestep Loop ---
    let lastTs = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const rawDt = (now - lastTs) / 1000;
      lastTs = now;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));

      if (hitstop > 0) {
        hitstop -= dt;
      } else {
        time += dt;
        knight.idlePhase += dt;
        brazierFlare = Math.max(0, brazierFlare - dt * 2.4);
        shakePower = Math.max(0, shakePower - dt * 18);

        if (knight.comboWindow > 0) {
          knight.comboWindow -= dt;
        } else if (!slash.active) {
          knight.comboStep = 0;
        }

        // Horizontal movement (keyboard or pointer glide)
        let desiredVx = 0;
        if (keys.left) desiredVx = -115;
        else if (keys.right) desiredVx = 115;
        else if (knight.targetX !== null) {
          const diff = knight.targetX - knight.x;
          if (Math.abs(diff) > 3) {
            desiredVx = Math.max(-130, Math.min(130, diff * 4.2));
          }
        }

        knight.vx = knight.vx * 0.78 + desiredVx * 0.22 + knight.lungeVx * 0.35;
        knight.lungeVx *= Math.pow(0.002, dt);

        if (Math.abs(knight.vx) > 8 && !slash.active) {
          knight.facing = knight.vx > 0 ? 1 : -1;
        }

        knight.x += knight.vx * dt;
        knight.x = Math.max(20, Math.min(logicalW - 20, knight.x));

        // Vertical hop physics
        if (knight.y < GROUND_Y || knight.vy < 0) {
          knight.vy += 320 * dt;
          knight.y += knight.vy * dt;
          if (knight.y >= GROUND_Y) {
            knight.y = GROUND_Y;
            if (knight.vy > 35) {
              addBurst(knight.x, GROUND_Y - 1, 5, ['#66536d', '#c2b5ba'], 0.8, 0.04);
            }
            knight.vy = 0;
          }
        }

        if (Math.abs(knight.vx) > 12 && knight.y >= GROUND_Y - 1) {
          knight.runCycle += dt * 14;
        }

        // Update trailing cape chain physics
        cape[0].x = knight.x - knight.facing * 4;
        cape[0].y = knight.y - 15;
        for (let i = 1; i < cape.length; i++) {
          const prev = cape[i - 1];
          const curr = cape[i];
          const wind = Math.sin(time * 4.2 - i * 0.7) * 0.35 - knight.facing * 0.9;
          curr.x += (prev.x + wind * 2.2 - knight.vx * 0.015 - curr.x) * 0.36;
          curr.y += (prev.y + 2.4 - curr.y) * 0.34;
        }

        // Update active slash & check sigil hitboxes
        if (slash.active) {
          slash.timer += dt;
          slash.x = knight.x;
          slash.y = knight.y - 12;

          const hitReach = slash.step === 3 ? 44 : 36;
          const hitCenterX = slash.x + slash.facing * (hitReach * 0.55);
          const hitCenterY = slash.y;

          for (let i = sigils.length - 1; i >= 0; i--) {
            const sig = sigils[i];
            if (slash.hitIds.has(sig.id)) continue;

            const dx = sig.x - hitCenterX;
            const dy = sig.y - hitCenterY;
            const dist = Math.hypot(dx, dy);

            if (dist < hitReach * 0.72) {
              slash.hitIds.add(sig.id);
              sigils.splice(i, 1);

              cleavedCount += 1;
              setCleaved(cleavedCount);

              hitstop = prefersReduced ? 0 : 0.045;
              shakePower = prefersReduced ? 0 : slash.step === 3 ? 3.6 : 2.2;
              brazierFlare = 1;

              shockwaves.push({
                x: sig.x,
                y: sig.y,
                r: 2,
                maxR: slash.step === 3 ? 28 : 20,
                life: 0,
                maxLife: 0.28,
                color: sig.hue === 'gold' ? '#e5b25d' : '#e6394c',
              });

              addBurst(
                sig.x,
                sig.y,
                16,
                sig.hue === 'gold'
                  ? ['#fff6d6', '#e5b25d', '#e6394c']
                  : ['#ffd8dc', '#e6394c', '#e5b25d'],
                2.8,
                0.14
              );

              retroAudio.play('shatter');
            }
          }

          if (slash.timer >= slash.duration) {
            slash.active = false;
            if (knight.queuedSlash) {
              startSlash();
            }
          }
        }

        // Sigil spawning & gentle levitation
        spawnCooldown -= dt;
        if (spawnCooldown <= 0 && sigils.length < 3) {
          spawnSigil();
          spawnCooldown = 1.6 + Math.random() * 1.4;
        }
        for (const sig of sigils) {
          sig.spawnAnim = Math.min(1, sig.spawnAnim + dt * 3.5);
          sig.y = sig.baseY + Math.sin(time * 2.1 + sig.phase) * 4;
        }

        // Afterimages fade
        for (let i = afterimages.length - 1; i >= 0; i--) {
          afterimages[i].alpha -= dt * 3.6;
          if (afterimages[i].alpha <= 0) afterimages.splice(i, 1);
        }

        // Shockwaves
        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.life += dt;
          sw.r = (sw.life / sw.maxLife) * sw.maxR;
          if (sw.life >= sw.maxLife) shockwaves.splice(i, 1);
        }

        // Particles with stone bounce
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += dt;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          if (p.y >= GROUND_Y - 1 && p.vy > 0) {
            p.y = GROUND_Y - 1;
            p.vy *= -0.35;
            p.vx *= 0.65;
          }
          if (p.life >= p.maxLife) particles.splice(i, 1);
        }

        // Ambient ash motes
        for (const a of ash) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.y < -4 || a.x > logicalW + 4) {
            a.x = Math.random() * logicalW;
            a.y = GROUND_Y + Math.random() * 14;
          }
        }
      }

      // --- Render Frame ---
      ctx.save();
      if (shakePower > 0.1 && !prefersReduced) {
        const sx = Math.round((Math.random() - 0.5) * shakePower * 2);
        const sy = Math.round((Math.random() - 0.5) * shakePower * 2);
        ctx.translate(sx, sy);
      }

      drawGothicBackdrop(knight.x - logicalW * 0.5);

      // Ambient ash motes
      for (const a of ash) {
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = a.color;
        ctx.fillRect(Math.round(a.x), Math.round(a.y), a.size, a.size);
      }
      ctx.globalAlpha = 1;

      // Floating ember sigils
      for (const sig of sigils) drawSigil(sig);

      // Afterimages
      for (const img of afterimages) {
        drawKnight(img.x, img.y, img.facing, img.alpha * 0.5, true);
      }

      // Cloaked swordsman
      drawKnight(knight.x, knight.y, knight.facing);

      // Active crescent slash arc
      if (slash.active) drawSlashArc(slash);

      // Shockwaves
      for (const sw of shockwaves) {
        ctx.globalAlpha = Math.max(0, 1 - sw.life / sw.maxLife);
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(Math.round(sw.x), Math.round(sw.y), Math.round(sw.r), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Spark & shard particles
      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;

      ctx.restore();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('keydown', onKeyDown);
      container.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', syncSize);
    };
  }, []);

  return (
    <section
      aria-label="Interactive gothic sword-slash courtyard scene"
      className="relative w-full overflow-hidden border-y border-[#231e2a] bg-[#07050c]"
    >
      <div
        ref={containerRef}
        tabIndex={0}
        role="application"
        aria-label="Interactive courtyard canvas: move pointer or A/D keys to move, click or press Space to slash ember sigils"
        className="relative h-[220px] w-full cursor-crosshair select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d6ad6e] sm:h-[260px]"
      >
        <canvas
          ref={canvasRef}
          className="pixel-art block h-full w-full"
        />

        {/* Subtle edge vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09080c]/70 via-transparent to-[#09080c]/70"
        />
        <div
          aria-hidden="true"
          className="crt-overlay pointer-events-none absolute inset-0"
        />

        {/* Quiet corner hints */}
        <div className="pointer-events-none absolute top-3.5 right-6 left-6 flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-[#b4a9b1]">
            {interacted
              ? '3-hit combo · Click or Space'
              : 'Move cursor · Click to slash'}
          </p>

          <p className="font-mono text-[11px] text-[#d6ad6e] tabular-nums">
            Sigils cleaved: {String(cleaved).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  );
}
