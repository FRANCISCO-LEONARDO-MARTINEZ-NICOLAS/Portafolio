import { useEffect, useRef, useState } from 'react';
import { Code2, ExternalLink, X, BookOpen, Network } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { GithubIcon } from '../components/BrandIcons';
import { profile } from '../data/profile';
import { projects, type Project } from '../data/projects';

const CaseStudyModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>('a[href], button:not([disabled])');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  return (
  <div
    ref={dialogRef}
    role="dialog"
    aria-modal="true"
    aria-label={`Caso de estudio ${project.title}`}
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    onClick={onClose}
  >
    <div
      className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-white/10 p-5">
        <h3 className="pr-4 text-lg font-bold">{project.title}</h3>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Cerrar" className="rounded-full border border-white/10 p-2 text-muted hover:text-white">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="space-y-4 overflow-y-auto p-5">
        {project.caseStudy?.map((s) => (
          <div key={s.title} className={`rounded-xl border p-4 ${s.featured ? 'border-purple-400/40 bg-purple-500/10' : 'border-white/10 bg-black/20'}`}>
            <h4 className="mb-2 text-sm font-bold text-accent">{s.title}</h4>
            <p className="whitespace-pre-line text-sm leading-relaxed text-muted">{s.content}</p>
            {s.links && (
              <ul className="mt-3 space-y-3">
                {s.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-200 underline decoration-purple-300/40 underline-offset-4 hover:text-white">
                      {link.title} <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    {link.description && <p className="mt-1 text-sm leading-relaxed text-muted">{link.description}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        {project.demoNote && (
          <p className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-muted">
            {project.demoNote}
          </p>
        )}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.gallery.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded-xl border border-white/10">
              <img src={img.src} alt={img.alt} loading="lazy" className="w-full object-cover" />
              <figcaption className="p-3 text-xs text-muted">{img.description}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  </div>
  );
};

export const Projects = () => {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="proyectos" className="mx-auto max-w-page px-5 py-16">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold md:text-3xl">
        <Code2 className="h-6 w-6 text-accent" /> Últimos proyectos
      </h2>

      <div className="space-y-6">
        {projects.map((p) => (
          <Reveal key={p.title} direction="up">
            <article className="grid gap-5 rounded-2xl border border-white/10 bg-surface p-4 text-left transition hover:border-white/20 md:grid-cols-2 md:p-5">
              <div className="group overflow-hidden rounded-xl shadow-lg shadow-black/40">
                {p.cover ? (
                  <img
                    src={p.cover}
                    alt={`Captura de ${p.title}`}
                    loading="lazy"
                    className="h-full max-h-64 w-full object-cover transition duration-500 group-hover:scale-105 md:max-h-none"
                  />
                ) : (
                  <div className="flex min-h-48 h-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-purple-950 via-surface to-black p-6 text-center">
                    <Network className="h-14 w-14 text-purple-300" aria-hidden="true" />
                    <span className="text-sm font-semibold uppercase tracking-wider text-purple-200">Microservicios · Java</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col">
                <h3 className="text-xl font-bold">{p.title}</h3>
                {p.subtitle && <p className="mt-2 text-sm text-purple-200">{p.subtitle}</p>}

                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">Desarrollado con:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>

                <div className="mt-5 flex flex-wrap gap-2 md:mt-auto md:pt-5">
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-4 py-1.5 text-sm font-semibold text-black transition hover:border-yellow-300 hover:bg-yellow-300"
                    >
                      <ExternalLink className="h-4 w-4" /> {p.demoLabel ?? 'Demo'}
                    </a>
                  )}
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="pill !px-4 !py-1.5">
                      <GithubIcon /> {p.githubLabel ?? 'GitHub'}
                    </a>
                  )}
                  {p.caseStudy && (
                    <button type="button" onClick={() => setOpen(p)} className="pill !px-4 !py-1.5">
                      <BookOpen className="h-4 w-4" /> {p.caseStudyLabel ?? 'Caso de estudio'}
                    </button>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill">
          Ver más proyectos
        </a>
      </div>

      {open && <CaseStudyModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
};
