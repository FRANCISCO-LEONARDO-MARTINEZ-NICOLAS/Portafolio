import { Mail } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';

export const Contact = () => (
  <section id="contacto" className="mx-auto max-w-page px-5 py-16">
    <Reveal direction="up">
      <h2 className="text-center text-2xl font-bold md:text-3xl">Contacto</h2>
      <p className="mx-auto mt-3 max-w-md text-center text-muted">
  Disponible para integrarme a tu equipo de desarrollo. Hablemos de cómo puedo sumar.  </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={`mailto:${profile.email}`} className="pill"><Mail className="h-4 w-4" /> {profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill"><LinkedinIcon /> LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill"><GithubIcon /> GitHub</a>
      </div>
    </Reveal>

    <footer className="mt-16 border-t border-white/10 pt-6 text-center text-sm text-zinc-500">
    {new Date().getFullYear()} {profile.fullName}
    </footer>
  </section>
);
