import { useEffect, useState } from 'react';

const links = [
  { href: '#top', label: 'Inicio' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#contacto', label: 'Contactar' },
];

export const Navbar = () => {
  const [active, setActive] = useState('#top');

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const onScroll = () => {
      let current = '#top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = `#${id}`;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Principal"
        className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-black/50 px-2 py-1.5 backdrop-blur-md"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition sm:px-4 ${
              active === l.href ? 'bg-white/10 text-white' : 'text-muted hover:text-white'
            }`}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
};
