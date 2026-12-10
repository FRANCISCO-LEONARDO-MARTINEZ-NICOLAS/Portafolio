import { User } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { profile, skillGroups, experience } from '../data/profile';

export const About = () => (
  <section id="sobre-mi" className="mx-auto max-w-page px-5 py-16">
    <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold md:text-3xl">
      <User className="h-6 w-6 text-accent" /> Sobre mí
    </h2>

    <div className="grid items-start gap-8 md:grid-cols-[1.4fr_1fr]">
      <Reveal direction="up">
        <div className="space-y-4 leading-relaxed">
          <p>
            Soy pasante de la Licenciatura en Ciencias de la Informática en <span className="font-semibold text-white">UPIICSA, IPN</span>. Me
            enfoco en construir arquitecturas sólidas, escalables y seguras, desde la capa de datos hasta la lógica de negocio y la interfaz.
          </p>
          <p>
            Me gusta entender el problema antes de escribir código: levanto requerimientos, modelo los datos, diseño servicios y los llevo
            a producción con contenedores y la nube. Así lo hice en <span className="text-accent">SIGCAO</span>, un sistema clínico con microservicios.
          </p>

          <ul className="space-y-3 pt-2">
            {experience.map((e) => (
              <li key={e.place} className="rounded-xl border border-white/10 bg-surface p-4">
                <p className="font-semibold text-white">{e.role} <span className="font-normal text-muted">· {e.place}</span></p>
                <p className="mt-1 text-sm text-muted">{e.detail}</p>
              </li>
            ))}
          </ul>

          <div className="space-y-3 pt-4">
            {skillGroups.map((g) => (
              <div key={g.label}>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">{g.label}</p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span key={i} className="tag">{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal direction="up" delay={0.1}>
        <div className="relative mx-auto w-full max-w-xs md:max-w-none">
          <div aria-hidden="true" className="absolute inset-0 -z-0 scale-90 rounded-full bg-purple-600/30 blur-3xl" />
          <img
            src={profile.secondaryPhoto}
            alt={`Foto de ${profile.name}`}
            loading="lazy"
            className="about-photo relative aspect-[4/5] w-full object-cover"
          />
        </div>
      </Reveal>
    </div>
  </section>
);
