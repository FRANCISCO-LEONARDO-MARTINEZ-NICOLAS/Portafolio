import { useEffect, useRef, useState } from 'react';
import { LayoutTemplate, Server, Database, Cpu, Sparkles, type LucideIcon } from 'lucide-react';
import { skillGroups } from '../data/profile';

const ICONS: Record<string, LucideIcon> = {
  Frontend: LayoutTemplate,
  Backend: Server,
  Datos: Database,
  Herramientas: Cpu,
  IA: Sparkles,
};

// Parámetros del carrusel
const CARD = 136; // ancho y alto de cada tarjeta (px)
const GAP = 24; // separación entre tarjetas (px)
const SPEED = 14; // grados por segundo en modo "drift"
const DEPTH_FADE = 0.55; // qué tanto se desvanecen las tarjetas lejanas
const TILT = -5; // inclinación del anillo (grados)
const PERSPECTIVE = 1800;
const MIN_CARDS = 10; // mínimo de tarjetas en el anillo (si hay pocas, se repiten)

export const SkillsCarousel = () => {
  const [active, setActive] = useState(skillGroups[0].label);

  const group = skillGroups.find((g) => g.label === active) ?? skillGroups[0];
  const base = group.items.map((it) => ({ name: it.name, logos: it.logos, group: group.label }));
  const copies = Math.max(1, Math.ceil(MIN_CARDS / base.length));
  const items = Array.from({ length: copies }, () => base).flat();
  const n = items.length;
  const step = 360 / n;
  const radius = Math.round((CARD + GAP) / 2 / Math.tan(Math.PI / n));

  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const s = useRef({ angle: 0, vel: 0, dragging: false, hover: false, lastX: 0, lastT: 0 });

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const apply = () => {
      const { angle } = s.current;
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
      }
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const c = Math.cos(((i * step + angle) * Math.PI) / 180);
        const t = (c + 1) / 2;
        el.style.opacity = String(Math.max(0, 1 - (1 - t) * DEPTH_FADE * 2));
      });
    };

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const st = s.current;
      if (!st.dragging) {
        if (Math.abs(st.vel) > 1) {
          st.angle += st.vel * dt;
          st.vel *= Math.pow(0.05, dt); // fricción
        } else {
          st.vel = 0;
          if (!st.hover && !reduce) st.angle -= SPEED * dt;
        }
      }
      apply();
      raf = requestAnimationFrame(tick);
    };

    apply();
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, radius, step]);

  const select = (label: string) => {
    if (label === active) return;
    s.current.angle = 0;
    s.current.vel = 0;
    setActive(label);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(s.current, { dragging: true, vel: 0, lastX: e.clientX, lastT: performance.now() });
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const st = s.current;
    if (!st.dragging) return;
    const now = performance.now();
    const dx = e.clientX - st.lastX;
    const dAngle = dx * 0.3;
    st.angle += dAngle;
    const dt = Math.max((now - st.lastT) / 1000, 0.001);
    st.vel = Math.max(-300, Math.min(300, dAngle / dt));
    st.lastX = e.clientX;
    st.lastT = now;
  };
  const onPointerUp = () => {
    s.current.dragging = false;
  };

  return (
    <div>
      <div role="tablist" aria-label="Categorías de habilidades" className="mb-2 flex flex-wrap justify-center gap-2">
        {skillGroups.map((g) => {
          const Icon = ICONS[g.label] ?? Sparkles;
          const on = g.label === active;
          return (
            <button
              key={g.label}
              role="tab"
              aria-selected={on}
              onClick={() => select(g.label)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                on
                  ? 'border-purple-400/60 bg-purple-500/20 text-white'
                  : 'border-white/10 bg-surface text-muted hover:border-white/30 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" /> {g.label}
            </button>
          );
        })}
      </div>

      <ul className="sr-only">
        {group.items.map((it) => (
          <li key={it.name}>{group.label}: {it.name}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="relative h-[320px] w-full cursor-grab select-none overflow-hidden active:cursor-grabbing"
        style={{
          perspective: PERSPECTIVE,
          touchAction: 'pan-y',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 14%, black 86%, transparent)',
          maskImage: 'linear-gradient(to right, transparent, black 14%, black 86%, transparent)',
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerEnter={() => { s.current.hover = true; }}
        onPointerLeave={() => { s.current.hover = false; s.current.dragging = false; }}
      >
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: `rotateX(${TILT}deg)` }}>
          <div
            ref={ringRef}
            className="absolute left-1/2 top-1/2 h-0 w-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {items.map((it, i) => {
              const Icon = ICONS[it.group] ?? Sparkles;
              const logos = it.logos;
              return (
                <div
                  key={`${active}-${i}`}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className="absolute flex flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface text-center shadow-lg shadow-black/50"
                  style={{
                    width: CARD,
                    height: CARD,
                    left: -CARD / 2,
                    top: -CARD / 2,
                    backfaceVisibility: 'hidden',
                    transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
                  }}
                >
                  {logos ? (
                    <span className="flex h-12 items-center justify-center gap-1 rounded-lg bg-white p-1">
                      {logos.map((logo) => (
                        <img
                          key={logo}
                          src={`${import.meta.env.BASE_URL}${logo.replace(/^\//, '')}`}
                          alt=""
                          draggable={false}
                          className={`${logos.length > 1 ? 'w-7' : 'w-10'} h-10 object-contain`}
                        />
                      ))}
                    </span>
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/15 text-purple-300">
                      <Icon className="h-5 w-5" />
                    </span>
                  )}
                  <span className="px-2 text-sm font-semibold leading-tight text-white">{it.name}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted">{it.group}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
