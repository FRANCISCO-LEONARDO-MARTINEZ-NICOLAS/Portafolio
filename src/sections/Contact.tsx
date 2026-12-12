import { useState } from 'react';
import { Mail, Phone, MessageCircle, Send } from 'lucide-react';
import emailjs from 'emailjs-com';
import { Reveal } from '../components/Reveal';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';

const inputCls =
  'w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-white/30';

export const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setResult(null);
    try {
      await emailjs.send(
        'service_4wo4sa8',
        'template_9ru9m9f',
        { from_name: form.name, from_email: form.email, message: form.message },
        '-mlQEqZ7KLxcMPNo1',
      );
      setResult('¡Mensaje enviado! Te responderé pronto.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setResult('No se pudo enviar. Intenta de nuevo o escríbeme por correo.');
    } finally {
      setSending(false);
    }
  };

  const whatsapp = () => {
    const text = encodeURIComponent('Hola Francisco, vi tu portafolio y me gustaría platicar contigo.');
    window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <section id="contacto" className="mx-auto max-w-page px-5 py-16">
      <Reveal direction="up">
        <h2 className="text-center text-2xl font-bold md:text-3xl">¿Hablamos?</h2>
        <p className="mx-auto mt-3 max-w-md text-center text-muted">
          Estoy buscando mi siguiente oportunidad como desarrollador. Escríbeme y con gusto platicamos.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="pill"><Mail className="h-4 w-4" /> {profile.email}</a>
          <a href={profile.phoneHref} className="pill"><Phone className="h-4 w-4" /> {profile.phone}</a>
          <button onClick={whatsapp} className="pill"><MessageCircle className="h-4 w-4" /> WhatsApp</button>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill"><LinkedinIcon /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill"><GithubIcon /> GitHub</a>
        </div>

        <form onSubmit={onSubmit} className="mx-auto mt-10 max-w-lg space-y-4 rounded-2xl border border-white/10 bg-surface p-5 md:p-6">
          <input className={inputCls} name="name" value={form.name} onChange={onChange} required placeholder="Tu nombre" aria-label="Nombre" />
          <input className={inputCls} type="email" name="email" value={form.email} onChange={onChange} required placeholder="tu@email.com" aria-label="Correo" />
          <textarea className={`${inputCls} resize-none`} name="message" rows={4} value={form.message} onChange={onChange} required placeholder="Tu mensaje" aria-label="Mensaje" />
          <button type="submit" disabled={sending} className="pill w-full justify-center disabled:opacity-60">
            <Send className="h-4 w-4" /> {sending ? 'Enviando...' : 'Enviar mensaje'}
          </button>
          {result && <p className="text-center text-sm text-emerald-300" role="status">{result}</p>}
        </form>
      </Reveal>

      <footer className="mt-16 border-t border-white/10 pt-6 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} {profile.fullName}
      </footer>
    </section>
  );
};
