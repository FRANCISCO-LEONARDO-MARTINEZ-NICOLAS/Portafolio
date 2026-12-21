import { User } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SkillsCarousel } from '../components/SkillsCarousel';
import { profile, experience } from '../data/profile';

export const About = () => (
  <section id="sobre-mi" className="mx-auto max-w-page px-5 py-16">
    <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold md:text-3xl">
      <User className="h-6 w-6 text-accent" /> Sobre mí
    </h2>

    <Reveal direction="up">
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="mx-auto w-full max-w-xs md:max-w-none">
          <img
            src={profile.secondaryPhoto}
            alt={`Foto de ${profile.name}`}
            loading="lazy"
            className="about-photo aspect-[4/5] w-full border border-white/10 object-cover object-top shadow-lg shadow-black/40"
          />
        </div>
        <div className="space-y-5 text-base leading-relaxed">
          <p>
            Soy egresado de la <span className="font-semibold text-white">Licenciatura en Ciencias de la Informática</span> por{' '}
            <span className="font-semibold text-white">UPIICSA (IPN)</span>, enfocado en el desarrollo de software{' '}
            <span className="font-semibold text-accent">Backend y Full-Stack</span>. Trabajo principalmente con{' '}
            <span className="font-semibold text-white">C#, .NET, React, TypeScript</span> y bases de datos relacionales (
            <span className="font-semibold text-white">SQL Server, MariaDB/MySQL y PostgreSQL</span>), aplicando buenas prácticas y
            arquitecturas como <span className="font-semibold text-white">Hexagonal y N-Capas</span> para construir APIs REST y aplicaciones
            web escalables.
          </p>

          <p>
            A lo largo de mi experiencia en desarrollo empresarial y proyectos propios, he trabajado en el modelado de bases de datos,
            implementación de seguridad y autenticación, y construcción de soluciones completas de principio a fin. Me gusta entender la
            lógica detrás de cada tecnología y planear bien la arquitectura antes de escribir la primera línea de código.
          </p>
        </div>
      </div>
    </Reveal>
    <Reveal direction="up" delay={0.1}>
      <div className="mt-5 space-y-5 text-base leading-relaxed">
        <p>
          Además de la programación, cuento con experiencia práctica en <span className="font-semibold text-white">carpintería</span>,
          diseñando y construyendo muebles a medida; un oficio que complementa mi perfil técnico al reforzar la planeación, la precisión y
          la resolución estructurada de problemas. También continúo fortaleciendo mi nivel de inglés en el{' '}
          <span className="font-semibold text-white">CELEX del IPN</span> para trabajar con documentación técnica y entornos profesionales.
        </p>

        <p>
          Fuera del código, disfruto experimentar con proyectos de <span className="font-semibold text-white">electrónica</span>, leer y
          pasar el rato con videojuegos, actividades que mantienen activa mi curiosidad y creatividad.
        </p>

        <ul className="grid gap-3 pt-2 md:grid-cols-3">
          {experience.map((e) => (
            <li key={e.place} className="rounded-xl border border-white/10 bg-surface p-4">
              <p className="font-semibold text-white">{e.role}</p>
              <p className="text-sm text-muted">{e.place}</p>
              <p className="mt-2 text-sm text-muted">{e.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>

    <div className="mt-16">
      <h3 className="mb-2 text-xl font-bold md:text-2xl">Lo que conozco</h3>
      <p className="mb-4 text-sm text-muted">Tecnologías con las que he trabajado. Arrastra para girar.</p>
      <Reveal direction="up">
        <SkillsCarousel />
      </Reveal>
    </div>
  </section>
);
