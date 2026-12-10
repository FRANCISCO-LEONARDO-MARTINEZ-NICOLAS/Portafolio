import { FileText } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { profile } from '../data/profile';

export const Hero = () => (
  <section id="top" className="mx-auto flex max-w-page flex-col items-center px-5 pt-8 pb-16 text-center">
    <Reveal direction="none" className="flex justify-center">
      <img
        src={profile.portrait}
        alt={`Retrato de ${profile.name}`}
        className="fade-mask w-56 select-none object-cover md:w-64"
        draggable={false}
      />
    </Reveal>

    <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
      Hola <span aria-hidden="true">👋</span> soy {profile.name}
    </h1>

    <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
      {profile.headline} <span className="font-semibold text-accent">{profile.specialty}</span>. De {profile.location} 🇲🇽
    </p>

    {profile.available && (
      <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-ok/40 bg-black/40 px-4 py-1.5 text-sm text-emerald-100">
        <span className="h-2 w-2 rounded-full bg-ok" />
        Disponible para trabajar
      </span>
    )}

    <div className="mt-6 flex flex-wrap justify-center gap-3">
      <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="pill">
        <FileText className="h-4 w-4" /> Curriculum
      </a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill">
        <GithubIcon /> Github
      </a>
      {profile.linkedin && (
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill">
          <LinkedinIcon /> Linkedin
        </a>
      )}
    </div>
  </section>
);
