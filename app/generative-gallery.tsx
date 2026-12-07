'use client';

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';

export type GalleryItem = {
  label: string;
  style: string;
};

type Artwork = {
  title: string;
  source: string;
};

const ARTWORKS: Artwork[] = [
  {
    title: 'Particle Typography',
    source: `function particleTypography(ctx, w, h, t) {
  ctx.fillStyle = '#00E5FF';
  for (let i = 0; i < 260; i++) {
    const orbit = i * 2.399;
    const x = w * (.5 + .24 * Math.cos(orbit + t));
    const y = h * (.5 + .28 * Math.sin(orbit * 1.7 - t));
    ctx.beginPath();
    ctx.arc(x, y, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
}`,
  },
  {
    title: 'Particle Heart',
    source: `function particleHeart(ctx, w, h, t) {
  ctx.strokeStyle = '#FF3D81';
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const a = i / 160 * Math.PI * 2;
    const x = 16 * Math.sin(a) ** 3;
    const y = -(13 * Math.cos(a) - 5 * Math.cos(2*a)
      - 2 * Math.cos(3*a) - Math.cos(4*a));
    ctx.lineTo(w/2 + x*w/44, h/2 + y*h/44);
  }
  ctx.stroke();
}`,
  },
  {
    title: 'Morphing Star',
    source: `function morphingStar(ctx, w, h, t) {
  const sides = 7;
  ctx.rotate(t * .25);
  for (let layer = 0; layer < 3; layer++) {
    ctx.beginPath();
    for (let i = 0; i <= sides * 2; i++) {
      const a = i / (sides * 2) * Math.PI * 2;
      const r = i % 2 ? w*.11 : w*.24;
      ctx.lineTo(w/2 + Math.cos(a)*r,
                 h/2 + Math.sin(a)*r);
    }
    ctx.stroke();
  }
}`,
  },
  {
    title: 'Particle Signature',
    source: `function particleSignature(ctx, w, h, t) {
  const progress = (t * .18) % 1.2;
  ctx.beginPath();
  ctx.moveTo(w*.12, h*.58);
  ctx.bezierCurveTo(w*.28,h*.18,w*.38,h*.82,w*.56,h*.42);
  ctx.bezierCurveTo(w*.68,h*.1,w*.78,h*.72,w*.88,h*.34);
  ctx.stroke();
}`,
  },
  {
    title: 'Galaxy Spiral',
    source: `function galaxySpiral(ctx, w, h, t) {
  for (let i = 0; i < 420; i++) {
    const arm = i % 3 * Math.PI * 2 / 3;
    const r = (i / 420) * w*.35;
    const a = arm + r/w*10 + t*.12;
    ctx.fillRect(w/2 + Math.cos(a)*r,
                 h/2 + Math.sin(a)*r*.7, 1.2, 1.2);
  }
}`,
  },
  {
    title: 'Liquid Waves',
    source: `function liquidWaves(ctx, w, h, t) {
  for (let layer = 0; layer < 5; layer++) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const y = h*(.35+layer*.07)
        + Math.sin(x*.018+t*.8+layer)*13
        + Math.sin(x*.041-t*.5)*5;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}`,
  },
  {
    title: 'Morphing Cube',
    source: `function morphingCube(ctx, w, h, t) {
  const s = w*.16, ax = t*.55, ay = t*.38;
  const pts = [[-1,-1,-1],[1,-1,-1],...,
               [1,1,1],[-1,1,1]].map(p => {
    return [w/2+p[0]*s*Math.cos(ax), h/2+p[1]*s];
  });
}`,
  },
  {
    title: 'Supernova',
    source: `function supernova(ctx, w, h, t) {
  const cycle = (t*.55) % 1;
  for (let i = 0; i < 180; i++) {
    const a = i * 2.399;
    const r = w*.34 * (1-Math.abs(cycle*2-1))
      * (.25 + (i%7)/7);
    ctx.arc(w/2+Math.cos(a)*r,
            h/2+Math.sin(a)*r, 1.2, 0, Math.PI*2);
  }
}`,
  },
  {
    title: 'Infinity Loop',
    source: `function infinityLoop(ctx, w, h, t) {
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const a = i/260 * Math.PI*2;
    const denom = 1 + Math.sin(a)**2;
    const x = w/2 + w*.29*Math.cos(a)/denom;
    const y = h/2 + h*.22*Math.sin(a)*Math.cos(a)/denom;
    ctx.lineTo(x,y);
  }
  ctx.stroke();
}`,
  },
  {
    title: 'Digital Fingerprint',
    source: `function digitalFingerprint(ctx, w, h, t) {
  ctx.beginPath();
  for (let ring = 1; ring < 8; ring++) {
    ctx.ellipse(w/2,h/2,w*.31*(ring/8),
                h*.38*(ring/8),t*.04,0,Math.PI*2);
  }
  ctx.stroke();
}`,
  },
  {
    title: 'Orbiting Planets',
    source: `function orbitingPlanets(ctx, w, h, t) {
  ctx.arc(w/2,h/2,w*.045,0,Math.PI*2);
  for (let i=0;i<4;i++) {
    const a=t*(.25+i*.08)+i*.9;
    ctx.ellipse(w/2,h/2,w*(.18+i*.06),
                h*(.12+i*.03),-.25,0,Math.PI*2);
  }
}`,
  },
  {
    title: 'Morphing Sculpture',
    source: `function morphingSculpture(ctx, w, h, t) {
  const points = Array.from({length:42},(_,i)=>{
    const a=i*2.399+t*.16;
    const r=w*.16*(.55+.45*Math.sin(i*.7+t));
    return [w/2+Math.cos(a)*r*(1+.3*Math.cos(t*.3)),
            h/2+Math.sin(a)*r];
  });
  ctx.beginPath();
  points.forEach(p=>ctx.lineTo(...p));
  ctx.closePath();
  ctx.stroke();
}`,
  },
];

function drawArtwork(
  ctx: CanvasRenderingContext2D,
  index: number,
  width: number,
  height: number,
  time: number,
) {
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const glow = (color: string, blur = 10) => {
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
  };

  switch (index) {
    case 0: {
      glow('#00E5FF', 8);
      ctx.fillStyle = '#F8FAFC';
      const cx = width * 0.5;
      const cy = height * 0.5;
      ctx.font = `900 ${Math.max(18, width * 0.16)}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = 0.22 + 0.12 * Math.sin(time * 1.5);
      ctx.fillText('TRIPLE D', cx, cy);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#00E5FF';
      for (let i = 0; i < 300; i++) {
        const seed = i * 2.399;
        const band = i % 3 === 0 ? 0.26 : i % 3 === 1 ? 0.38 : 0.48;
        const angle = seed + time * (0.12 + (i % 5) * 0.012);
        const px = cx + Math.cos(angle) * width * band * (0.55 + 0.45 * Math.sin(seed));
        const py = cy + Math.sin(angle * 1.7) * height * band * 0.28;
        ctx.globalAlpha = 0.35 + (i % 7) * 0.08;
        ctx.beginPath();
        ctx.arc(px, py, 0.7 + (i % 3) * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 1: {
      glow('#FF3D81', 9);
      ctx.strokeStyle = '#FF3D81';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i <= 180; i++) {
        const a = i / 180 * Math.PI * 2;
        const pulse = 1 + Math.sin(time * 2) * 0.035;
        const x = 16 * Math.sin(a) ** 3;
        const y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
        const px = width / 2 + x * width * 0.018 * pulse;
        const py = height / 2 + y * height * 0.018 * pulse;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = '#FFF1F5';
      for (let i = 0; i < 90; i++) {
        const a = (i / 90 * Math.PI * 2 + time * 0.22) % (Math.PI * 2);
        const x = 16 * Math.sin(a) ** 3;
        const y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
        ctx.globalAlpha = 0.45 + (i % 4) * 0.12;
        ctx.beginPath();
        ctx.arc(width / 2 + x * width * 0.018, height / 2 + y * height * 0.018, 1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 2: {
      ctx.translate(width / 2, height / 2);
      ctx.rotate(time * 0.12);
      const sides = 7;
      for (let layer = 0; layer < 3; layer++) {
        ctx.save();
        ctx.rotate(time * (layer % 2 ? -0.16 : 0.22) + layer * 0.5);
        const radius = Math.min(width, height) * (0.13 + layer * 0.055 + Math.sin(time + layer) * 0.012);
        ctx.strokeStyle = ['#FEF3C7', '#FACC15', '#F97316'][layer];
        ctx.lineWidth = 1.2;
        glow(ctx.strokeStyle, 7);
        ctx.beginPath();
        for (let i = 0; i <= sides * 2; i++) {
          const a = i / (sides * 2) * Math.PI * 2;
          const r = i % 2 ? radius * 0.42 : radius;
          i === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      break;
    }
    case 3: {
      glow('#10B981', 8);
      ctx.strokeStyle = '#6EE7B7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width * 0.1, height * 0.58);
      ctx.bezierCurveTo(width * 0.28, height * 0.16, width * 0.38, height * 0.82, width * 0.56, height * 0.42);
      ctx.bezierCurveTo(width * 0.68, height * 0.08, width * 0.78, height * 0.72, width * 0.9, height * 0.34);
      ctx.setLineDash([250 * ((time * 0.18) % 1.2), 500]);
      ctx.lineDashOffset = -250 * ((time * 0.18) % 1.2);
      ctx.stroke();
      ctx.setLineDash([]);
      const progress = ((time * 0.18) % 1.2) / 1.2;
      const px = width * (0.1 + 0.8 * progress);
      const py = height * (0.58 + Math.sin(progress * Math.PI * 3) * 0.18);
      ctx.fillStyle = '#ECFDF5';
      ctx.beginPath();
      ctx.arc(px, py, 2.8, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 18; i++) {
        ctx.globalAlpha = 1 - i / 18;
        ctx.beginPath();
        ctx.arc(px - i * 2.2, py - Math.sin(progress * 8 - i * 0.2) * 5, 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 4: {
      const cx = width / 2;
      const cy = height / 2;
      glow('#8B5CF6', 7);
      ctx.fillStyle = '#C4B5FD';
      for (let i = 0; i < 460; i++) {
        const arm = i % 3 * (Math.PI * 2 / 3);
        const r = (i / 460) * Math.min(width, height) * 0.38;
        const angle = arm + r * 0.018 + time * 0.12;
        const jitter = Math.sin(i * 12.31) * 2;
        ctx.globalAlpha = 0.35 + (i % 9) * 0.07;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(angle) * r + jitter, cy + Math.sin(angle) * r * 0.68, 0.45 + (i % 4) * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      const pulse = 5 + Math.sin(time * 2) * 2;
      glow('#60A5FA', 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, cy, pulse, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 5: {
      const colors = ['#CFFAFE', '#22D3EE', '#14B8A6', '#0284C7', '#22D3EE'];
      for (let layer = 0; layer < 5; layer++) {
        glow(colors[layer], 8);
        ctx.strokeStyle = colors[layer];
        ctx.lineWidth = 1.2 + layer * 0.22;
        ctx.globalAlpha = 0.55 + layer * 0.08;
        ctx.beginPath();
        for (let x = -2; x <= width + 2; x += 3) {
          const y = height * (0.32 + layer * 0.085)
            + Math.sin(x * 0.018 + time * 0.8 + layer * 0.7) * 14
            + Math.sin(x * 0.041 - time * 0.5) * 5;
          x === -2 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 6: {
      const cx = width / 2;
      const cy = height / 2;
      const s = Math.min(width, height) * 0.15;
      const ax = time * 0.55;
      const ay = time * 0.38;
      const vertices = [
        [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
        [-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],
      ].map(([x, y, z]) => {
        const x1 = x * Math.cos(ax) - z * Math.sin(ax);
        const z1 = x * Math.sin(ax) + z * Math.cos(ax);
        const y1 = y * Math.cos(ay) - z1 * Math.sin(ay);
        const z2 = y * Math.sin(ay) + z1 * Math.cos(ay);
        const scale = 1 + z2 * 0.12;
        return [cx + x1 * s * scale, cy + y1 * s * scale];
      });
      const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      glow('#FB923C', 9);
      edges.forEach(([a, b], i) => {
        ctx.strokeStyle = i < 4 ? '#FBBF24' : i < 8 ? '#F43F5E' : '#FB923C';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(vertices[a][0], vertices[a][1]);
        ctx.lineTo(vertices[b][0], vertices[b][1]);
        ctx.stroke();
      });
      ctx.fillStyle = '#FFF7ED';
      vertices.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }
    case 7: {
      const cx = width / 2;
      const cy = height / 2;
      const cycle = (time * 0.55) % 1;
      const burst = 1 - Math.abs(cycle * 2 - 1);
      glow('#06B6D4', 12);
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.arc(cx, cy, 3 + burst * 5, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 180; i++) {
        const seed = i * 2.399;
        const speed = 0.25 + (i % 9) / 9;
        const r = Math.min(width, height) * 0.34 * burst * speed;
        const curve = Math.sin(seed * 3 + time) * 0.08;
        const px = cx + Math.cos(seed + curve) * r;
        const py = cy + Math.sin(seed + curve) * r;
        ctx.fillStyle = i % 3 === 0 ? '#3B82F6' : i % 3 === 1 ? '#06B6D4' : '#6366F1';
        ctx.globalAlpha = 0.35 + burst * 0.65;
        ctx.beginPath();
        ctx.arc(px, py, 0.6 + (i % 4) * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 8: {
      glow('#EC4899', 10);
      ctx.strokeStyle = '#A855F7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 300; i++) {
        const a = i / 300 * Math.PI * 2;
        const denominator = 1 + Math.sin(a) ** 2;
        const scale = 1 + Math.sin(time * 1.1) * 0.05;
        const px = width / 2 + width * 0.29 * Math.cos(a) / denominator * scale;
        const py = height / 2 + height * 0.22 * Math.sin(a) * Math.cos(a) / denominator * scale;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = '#F5F3FF';
      for (let i = 0; i < 14; i++) {
        const a = i / 14 * Math.PI * 2 + time * 0.7;
        const denominator = 1 + Math.sin(a) ** 2;
        const px = width / 2 + width * 0.29 * Math.cos(a) / denominator;
        const py = height / 2 + height * 0.22 * Math.sin(a) * Math.cos(a) / denominator;
        ctx.beginPath();
        ctx.arc(px, py, i % 3 === 0 ? 2 : 1, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 9: {
      glow('#4ADE80', 7);
      ctx.strokeStyle = '#A3E635';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let ring = 1; ring < 9; ring++) {
        ctx.ellipse(
          width / 2,
          height / 2,
          width * 0.31 * (ring / 9),
          height * 0.39 * (ring / 9),
          Math.sin(time * 0.2) * 0.06,
          0,
          Math.PI * 2,
        );
      }
      ctx.stroke();
      ctx.strokeStyle = '#059669';
      ctx.beginPath();
      for (let i = 0; i < 7; i++) {
        const y = height * (0.24 + i * 0.08);
        ctx.moveTo(width * 0.34, y);
        ctx.bezierCurveTo(width * 0.42, y - 18, width * 0.58, y + 18, width * 0.66, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#ECFCCB';
      for (let i = 0; i < 20; i++) {
        const ring = 2 + (i % 6);
        const angle = i * 2.399 + time * 0.35;
        ctx.beginPath();
        ctx.arc(width / 2 + Math.cos(angle) * width * 0.031 * ring, height / 2 + Math.sin(angle) * height * 0.047 * ring, 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 10: {
      const cx = width / 2;
      const cy = height / 2;
      glow('#38BDF8', 12);
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(width, height) * 0.055, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(139,92,246,.58)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, width * (0.16 + i * 0.065), height * (0.11 + i * 0.045), -0.25, 0, Math.PI * 2);
        ctx.stroke();
      }
      const planets = [
        { r: 0.16, speed: 0.42, size: 4, color: '#38BDF8' },
        { r: 0.225, speed: -0.27, size: 5, color: '#FB7185' },
        { r: 0.29, speed: 0.18, size: 6, color: '#8B5CF6' },
      ];
      planets.forEach((planet, i) => {
        const angle = time * planet.speed + i * 2.1;
        const px = cx + Math.cos(angle) * width * planet.r;
        const py = cy + Math.sin(angle) * height * (0.11 + i * 0.045);
        glow(planet.color, 8);
        ctx.fillStyle = planet.color;
        ctx.beginPath();
        ctx.arc(px, py, planet.size, 0, Math.PI * 2);
        ctx.fill();
        if (i === 1) {
          ctx.beginPath();
          ctx.arc(px + Math.cos(time * 1.4) * 8, py + Math.sin(time * 1.4) * 8, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      break;
    }
    case 11: {
      const cx = width / 2;
      const cy = height / 2;
      const points: [number, number][] = [];
      glow('#38BDF8', 8);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#2DD4BF';
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 42; i++) {
        const angle = i * 2.399 + time * 0.16;
        const radius = Math.min(width, height) * 0.16 * (0.55 + 0.45 * Math.sin(i * 0.7 + time));
        const twist = 1 + 0.3 * Math.cos(time * 0.3);
        const px = cx + Math.cos(angle) * radius * twist;
        const py = cy + Math.sin(angle) * radius;
        points.push([px, py]);
        ctx.globalAlpha = 0.5 + (i % 5) * 0.1;
        ctx.beginPath();
        ctx.arc(px, py, 0.8 + (i % 3) * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      points.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
      ctx.closePath();
      ctx.stroke();
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = '#E879F9';
      ctx.beginPath();
      points.forEach(([x, y], i) => {
        if (i % 3 === 0) ctx.lineTo(cx + (x - cx) * 0.48, cy + (y - cy) * 0.48);
      });
      ctx.stroke();
      ctx.globalAlpha = 1;
      break;
    }
  }

  ctx.restore();
}

export function GenerativeArtwork({
  index,
  label,
}: {
  index: number;
  label: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const holdTimerRef = useRef<number | null>(null);
  const holdTriggeredRef = useRef(false);
  const suppressTouchClickRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    let frame = 0;
    let start = performance.now();

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && frame === 0) frame = requestAnimationFrame(render);
    }, { rootMargin: '100px' });
    observer.observe(canvas);

    const render = (now: number) => {
      frame = 0;
      if (!visible || paused || revealed) {
        if (reduceMotion.matches) return;
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawArtwork(context, index, width, height, (now - start) / 1000);
      frame = requestAnimationFrame(render);
    };

    if (reduceMotion.matches) {
      drawArtwork(context, index, canvas.clientWidth || 360, canvas.clientHeight || 240, 2);
    } else {
      frame = requestAnimationFrame(render);
    }

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [index, paused, revealed]);

  const reveal = () => setRevealed(true);
  const conceal = () => setRevealed(false);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'touch') return;
    holdTriggeredRef.current = false;
    suppressTouchClickRef.current = false;
    holdTimerRef.current = window.setTimeout(() => {
      holdTriggeredRef.current = true;
      reveal();
    }, 180);
  };

  const handlePointerUp = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (holdTriggeredRef.current) {
      suppressTouchClickRef.current = true;
      holdTriggeredRef.current = false;
      conceal();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setRevealed((current) => !current);
    } else if (event.key === 'Escape') {
      conceal();
    }
  };

  const title = ARTWORKS[index]?.title || label;

  return (
    <div
      className={`gallery-art generative-artwork${revealed ? ' is-code-revealed' : ''}`}
      tabIndex={0}
      role="button"
      aria-label={`${title}. ${revealed ? 'Hide' : 'Reveal'} source code`}
      aria-expanded={revealed}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          setPaused(true);
          reveal();
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          setPaused(false);
          conceal();
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={(event) => {
        if (event.detail === 0) return;
        if (suppressTouchClickRef.current) {
          suppressTouchClickRef.current = false;
          return;
        }
        setRevealed((current) => !current);
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => {
        setPaused(false);
        conceal();
      }}
      onKeyDown={handleKeyDown}
    >
      <canvas ref={canvasRef} className="generative-canvas" aria-hidden="true" />
      <span className="gallery-art-index">{String(index + 1).padStart(2, '0')}</span>
      <span className="gallery-art-label">{label}</span>
      <div className="art-code-overlay" aria-hidden={!revealed}>
        <div className="art-code-header">
          <span>{title}</span>
          <b>TSX</b>
        </div>
        <pre><code>{ARTWORKS[index].source}</code></pre>
        <button
          type="button"
          className="art-code-close"
          onClick={(event) => {
            event.stopPropagation();
            conceal();
            setPaused(false);
          }}
        >
          Return to artwork
        </button>
      </div>
    </div>
  );
}
