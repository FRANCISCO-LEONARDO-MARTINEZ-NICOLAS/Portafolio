import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { profile } from '../data/profile';

const COLLAPSE_DISTANCE = 380;
const END_SCALE_X = 0.12;
const END_SCALE_Y = 0.1;

export const Hero = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const [dockOffset, setDockOffset] = useState({ x: 0, y: 0 });

  useLayoutEffect(() => {
    const content = contentRef.current;
    const portrait = portraitRef.current;
    const dock = document.getElementById('profile-dock-avatar');
    const measureDockOffset = () => {
      const section = sectionRef.current;

      if (!section || !content || !portrait || !dock) return;

      const sectionBounds = section.getBoundingClientRect();
      const dockBounds = dock.getBoundingClientRect();
      const contentTop = sectionBounds.top + window.scrollY + content.offsetTop;
      const contentCenterX = sectionBounds.left + content.offsetLeft + content.offsetWidth / 2;
      const portraitCenterOffsetY = portrait.offsetTop + portrait.offsetHeight / 2;

      setDockOffset({
        x: dockBounds.left + dockBounds.width / 2 - contentCenterX,
        y:
          dockBounds.top +
          dockBounds.height / 2 -
          (contentTop - COLLAPSE_DISTANCE + portraitCenterOffsetY * END_SCALE_Y),
      });
    };

    measureDockOffset();
    const observer = new ResizeObserver(measureDockOffset);
    if (content) observer.observe(content);
    if (portrait) observer.observe(portrait);
    if (dock) observer.observe(dock);
    window.addEventListener('resize', measureDockOffset);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureDockOffset);
    };
  }, []);

  const x = useTransform(scrollY, [0, COLLAPSE_DISTANCE], [0, dockOffset.x]);
  const y = useTransform(scrollY, [0, COLLAPSE_DISTANCE], [0, dockOffset.y]);
  const scaleX = useTransform(scrollY, [0, COLLAPSE_DISTANCE], [1, END_SCALE_X]);
  const scaleY = useTransform(scrollY, [0, COLLAPSE_DISTANCE], [1, END_SCALE_Y]);
  const rotateX = useTransform(scrollY, [0, COLLAPSE_DISTANCE], [0, 14]);
  const opacity = useTransform(scrollY, [0, COLLAPSE_DISTANCE], [1, 0]);

  const collapse = reduce ? {} : { x, y, scaleX, scaleY, rotateX, opacity };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative mx-auto flex max-w-page flex-col items-center px-5 pt-8 pb-16 text-center"
    >
      <motion.div
        ref={contentRef}
        style={{ ...collapse, transformPerspective: 900, transformOrigin: 'top center', willChange: 'transform, opacity' }}
        className="flex flex-col items-center"
      >
        <img
          ref={portraitRef}
          src={profile.portrait}
          alt={`Retrato de ${profile.name}`}
          className="hero-photo -mb-6 w-64 select-none sm:w-80"
          draggable={false}
        />

        <h1 className="relative text-3xl font-bold tracking-tight md:text-5xl">
          Hola <span aria-hidden="true">👋</span> soy {profile.name}
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          {profile.headline} <span className="font-semibold text-accent">{profile.specialty}</span>. De {profile.location} 🇲🇽
        </p>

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
      </motion.div>
    </section>
  );
};
