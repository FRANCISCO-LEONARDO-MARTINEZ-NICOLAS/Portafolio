import { useCallback, useEffect, useRef, useState } from 'react';
import { Home, Layers, Mail, Pin, PinOff, Send, User, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { profile } from '../data/profile';

const EDGE = 24; // px del borde que activan el panel
const CLOSE_DIST = 380; // px de distancia al borde a partir de los que se cierra

type Side = 'left' | 'right';

/** Estado del panel lateral: se abre al acercar el cursor a un borde y se cierra al alejarse (salvo que esté fijado). */
export function useEdgeDrawer() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<Side>('left');
  const [pinned, setPinned] = useState(false);
  const live = useRef({ open, side, pinned });
  live.current = { open, side, pinned };

  useEffect(() => {
    // Solo con mouse: en táctil se abre desde el botón "Perfil" de la barra
    const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const onMove = (e: MouseEvent) => {
      if (!hasMouse || e.buttons !== 0) return; // no abrir mientras se arrastra algo
      const { open, side, pinned } = live.current;
      const w = document.documentElement.clientWidth;
      if (!open) {
        if (e.clientX <= EDGE) { setSide('left'); setOpen(true); }
        else if (e.clientX >= w - EDGE) { setSide('right'); setOpen(true); }
      } else if (!pinned) {
        const dist = side === 'left' ? e.clientX : w - e.clientX;
        if (dist > CLOSE_DIST) setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); setPinned(false); }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const openPinned = useCallback(() => { setSide('left'); setPinned(true); setOpen(true); }, []);
  const close = useCallback(() => { setOpen(false); setPinned(false); }, []);
  const togglePin = useCallback(() => setPinned((p) => !p), []);

  return { open, side, pinned, openPinned, close, togglePin };
}

type DrawerState = ReturnType<typeof useEdgeDrawer>;

const modules = [
  { href: '#top', label: 'Inicio', icon: Home },
  { href: '#sobre-mi', label: 'Sobre mí', icon: User },
  { href: '#proyectos', label: 'Últimos proyectos', icon: Layers },
  { href: '#contacto', label: 'Contactar', icon: Send },
];

const ContactRow = ({ href, icon, label, value }: { href: string; icon: React.ReactNode; label: string; value: string }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel="noopener noreferrer"
    className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white/5"
  >
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-purple-300">
      {icon}
    </span>
    <span className="min-w-0">
      <span className="block text-sm font-medium text-white">{label}</span>
      <span className="block truncate text-xs text-muted">{value}</span>
    </span>
  </a>
);

const pretty = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export const EdgeDrawer = ({ open, side, pinned, close, togglePin }: DrawerState) => (
  <>
    {/* En pantallas chicas, un fondo oscuro para cerrar al tocar fuera */}
    {open && <div aria-hidden="true" className="fixed inset-0 z-[55] bg-black/50 md:hidden" onClick={close} />}

    <aside
      id="profile-drawer"
      aria-label="Perfil y módulos"
      aria-hidden={!open}
      inert={!open}
      className={`fixed bottom-3 top-3 z-[60] flex w-[320px] max-w-[85vw] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0c0916]/90 shadow-2xl shadow-black/60 backdrop-blur-xl transition duration-300 ease-out ${
        side === 'left' ? 'left-3' : 'right-3'
      } ${
        open
          ? 'translate-x-0 opacity-100'
          : `pointer-events-none opacity-0 ${side === 'left' ? '-translate-x-[110%]' : 'translate-x-[110%]'}`
      }`}
    >
      {/* Barra superior: fijar y cerrar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">Perfil</span>
        <div className="flex items-center gap-1">
          <button
            onClick={togglePin}
            title={pinned ? 'Soltar panel' : 'Fijar panel'}
            aria-label={pinned ? 'Soltar panel' : 'Fijar panel'}
            aria-pressed={pinned}
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-white/10 ${pinned ? 'text-purple-300' : 'text-muted hover:text-white'}`}
          >
            {pinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
          </button>
          <button
            onClick={close}
            title="Cerrar panel"
            aria-label="Cerrar panel"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        {/* Identidad */}
        <div className="flex items-center gap-3">
          <img
            src={profile.portrait}
            alt={profile.name}
            className="h-14 w-14 rounded-full border border-white/15 object-cover object-top"
          />
          <div className="min-w-0">
            <p className="truncate font-semibold text-white">{profile.name}</p>
            <p className="text-sm text-muted">Full-Stack · Arquitectura</p>
          </div>
        </div>

        {/* Disponibilidad */}
        {profile.available && (
          <div className="flex items-center gap-3 rounded-xl border border-ok/30 bg-ok/10 px-4 py-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ok" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Disponible para trabajar</p>
              <p className="text-xs text-muted">{profile.location}</p>
            </div>
          </div>
        )}

        {/* Contacto */}
        <div>
          <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Contacto</p>
          <ContactRow href={`mailto:${profile.email}`} icon={<Mail className="h-4 w-4" />} label="Correo" value={profile.email} />
          {profile.linkedin && (
            <ContactRow href={profile.linkedin} icon={<LinkedinIcon />} label="LinkedIn" value={pretty(profile.linkedin)} />
          )}
          <ContactRow href={profile.github} icon={<GithubIcon />} label="GitHub" value={pretty(profile.github)} />
        </div>

        {/* Módulos */}
        <nav aria-label="Módulos del portafolio">
          <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Módulos</p>
          {modules.map((m) => (
            <a
              key={m.href}
              href={m.href}
              onClick={() => { if (!pinned) close(); }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-white"
            >
              <m.icon className="h-4 w-4 text-purple-300" />
              {m.label}
            </a>
          ))}
        </nav>
      </div>

    </aside>
  </>
);
