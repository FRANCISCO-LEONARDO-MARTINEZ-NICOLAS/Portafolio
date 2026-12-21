import { useEffect, useState } from 'react';
import { useRef } from 'react';
import { profile } from '../data/profile';

const links = [
  { href: '#top', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contactar' },
];

type NavbarProps = {
  onOpenProfile: () => void;
  profileOpen: boolean;
};

export const Navbar = ({ onOpenProfile, profileOpen }: NavbarProps) => {
  const [active, setActive] = useState('#top');
  const [profileAttention, setProfileAttention] = useState(false);
  const attentionSeen = useRef(false);
  const attentionTimer = useRef<number | null>(null);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const onScroll = () => {
      let current = '#top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = `#${id}`;
      }
      setActive(current);

      const hasCollapsedHero = window.scrollY >= 350;
      if (hasCollapsedHero && !attentionSeen.current) {
        attentionSeen.current = true;
        setProfileAttention(true);
        if (attentionTimer.current) window.clearTimeout(attentionTimer.current);
        attentionTimer.current = window.setTimeout(() => setProfileAttention(false), 2200);
      } else if (window.scrollY < 250) {
        attentionSeen.current = false;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (attentionTimer.current) window.clearTimeout(attentionTimer.current);
    };
  }, []);

  return (
    <header className="sticky top-4 z-50 mx-auto flex w-full max-w-page justify-center px-4">
      <div className="flex max-w-full items-center gap-1 rounded-full border border-white/10 bg-black/50 p-1.5 backdrop-blur-md md:gap-3 md:border-0 md:bg-transparent md:p-0">
        <button
          id="profile-dock"
          type="button"
          onClick={onOpenProfile}
          aria-label={`Abrir perfil de ${profile.name}`}
          aria-controls="profile-drawer"
          aria-expanded={profileOpen}
          className={`profile-dock-button inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 md:h-auto md:w-auto md:gap-2 md:justify-start md:border md:border-white/10 md:bg-black/50 md:py-1.5 md:pl-1.5 md:pr-4 ${profileAttention ? 'profile-dock-attention' : ''}`}
        >
          <img
            id="profile-dock-avatar"
            src={profile.portrait}
            alt=""
            aria-hidden="true"
            className="h-9 w-9 shrink-0 rounded-full object-cover object-top md:border md:border-white/15"
          />
          <span className="sr-only md:not-sr-only md:truncate md:text-sm md:font-medium md:text-white">
            {profile.name}
          </span>
        </button>
        <nav
          aria-label="Navegación principal"
          className="nav-scrollbar-hidden flex min-w-0 max-w-full items-center gap-1 overflow-x-auto rounded-full px-1 py-0 md:border md:border-white/10 md:bg-black/50 md:px-2 md:py-1.5 md:backdrop-blur-md"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-medium transition sm:px-3 sm:text-sm md:px-4 ${
                active === l.href ? 'bg-white/10 text-white' : 'text-muted hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
