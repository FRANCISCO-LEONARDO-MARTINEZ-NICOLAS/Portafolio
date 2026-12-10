import { useState } from 'react';
import { Code2, ExternalLink, X, BookOpen } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { GithubIcon } from '../components/BrandIcons';
import { profile } from '../data/profile';
import { projects, type Project } from '../data/projects';

const CaseStudyModal = ({ project, onClose }: { project: Project; onClose: () => void }) => (
  <div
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
        <button onClick={onClose} aria-label="Cerrar" className="rounded-full border border-white/10 p-2 text-muted hover:text-white">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="space-y-4 overflow-y-auto p-5">
        {project.caseStudy?.map((s) => (
          <div key={s.title} className="rounded-xl border border-white/10 bg-black/20 p-4">
            <h4 className="mb-2 text-sm font-bold text-accent">{s.title}</h4>
            <p className="whitespace-pre-line text-sm leading-relaxed text-muted">{s.content}</p>
          </div>
        ))}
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
                <img
                  src={p.cover}
                  alt={`Captura de ${p.title}`}
                  loading="lazy"
                  className="h-full max-h-64 w-full object-cover transition duration-500 group-hover:scale-105 md:max-h-none"
                />
              </div>

              <div className="flex flex-col">
                <h3 className="text-xl font-bold">{p.title}</h3>

                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">Desarrollado con:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>

                <div className="mt-5 flex flex-wrap gap-2 md:mt-auto md:pt-5">
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="pill !px-4 !py-1.5">
                      <GithubIcon /> GitHub
                    </a>
                  )}
                  {p.demoUrl && (
                    <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="pill !px-4 !py-1.5">
                      <ExternalLink className="h-4 w-4" /> Demo
                    </a>
                  )}
                  {p.caseStudy && (
                    <button onClick={() => setOpen(p)} className="pill !px-4 !py-1.5">
                      <BookOpen className="h-4 w-4" /> Caso de estudio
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
