import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, Cloud, Code2, Copy, Database, Download, Gauge,
  Github, GraduationCap, LayoutTemplate, Linkedin, Mail, MapPin, Menu, Paperclip, Phone, Plus, Server, Sparkles, X,
} from 'lucide-react';
import {
  profile, stats, marquee, skills, experience, projectFilters, projects, publications, education, services, process, faqs,
} from './data.js';

const icons = { server: Server, sparkles: Sparkles, cloud: Cloud, database: Database, layout: LayoutTemplate, code: Code2, gauge: Gauge };
const nav = [['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Projects'], ['services', 'Freelance'], ['contact', 'Contact']];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/* ---------- global interaction effects (client only) ---------- */
function useGlobalEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;

    // Reveal-on-scroll
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

    if (reduce || !fine) return () => io.disconnect();

    // Spotlight, tilt and magnetic hover
    const onMove = (ev) => {
      const spot = ev.target.closest?.('.spot');
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${ev.clientX - r.left}px`);
        spot.style.setProperty('--my', `${ev.clientY - r.top}px`);
        if (spot.classList.contains('tilt')) {
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          spot.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
        }
      }
      const mag = ev.target.closest?.('.magnetic');
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.transform = `translate(${(ev.clientX - r.left - r.width / 2) * 0.18}px, ${(ev.clientY - r.top - r.height / 2) * 0.28}px)`;
      }
    };
    const onOut = (ev) => {
      const t = ev.target.closest?.('.tilt, .magnetic');
      if (t && !t.contains(ev.relatedTarget)) t.style.transform = '';
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });

    // Soft cursor glow
    const glow = document.querySelector('.cursor-glow');
    let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty, raf;
    const track = (e) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      if (glow) glow.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', track, { passive: true });
    loop();

    return () => {
      io.disconnect();
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      window.removeEventListener('pointermove', track);
      cancelAnimationFrame(raf);
    };
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
  return [active, scrolled];
}

/* ---------- small components ---------- */
function RotatingRole() {
  const [i, setI] = useState(0);
  const [text, setText] = useState(profile.roles[0]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let n = 0, phase = 'hold', ticks = 0, idx = 0;
    const id = setInterval(() => {
      const word = profile.roles[idx];
      if (phase === 'hold') { if (++ticks > 38) { phase = 'del'; ticks = 0; } return; }
      if (phase === 'del') {
        n = Math.max(0, (n || word.length) - 1); setText(word.slice(0, n));
        if (n === 0) { idx = (idx + 1) % profile.roles.length; setI(idx); phase = 'type'; }
        return;
      }
      const next = profile.roles[idx]; n += 1; setText(next.slice(0, n));
      if (n >= next.length) { phase = 'hold'; }
    }, 45);
    return () => clearInterval(id);
  }, []);
  return <span className="role-rotator" aria-label={profile.roles.join(', ')} data-i={i}><span aria-hidden="true">{text}</span><i className="caret" aria-hidden="true" /></span>;
}

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1400;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <strong ref={ref}>{n}{suffix}</strong>;
}

function SectionHead({ kicker, title, accent, intro, id }) {
  return (
    <div className="section-head" data-reveal>
      <span className="kicker"><span className="kicker-dot" />{kicker}</span>
      <h2 id={id}>{title} <em>{accent}</em></h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };
  return <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">{copied ? <Check size={16} /> : <Copy size={16} />}<span className="toast" data-show={copied}>Copied!</span></button>;
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41"/>
    </svg>
  );
}

const enquiryTypes = ['Web application / API', 'AI / LLM integration', 'Cloud & DevOps (Azure / AWS)', 'Modernization / performance', 'Full-time job opportunity', 'Something else'];
const budgets = ['Not sure yet', 'Under ₹50,000 / $600', '₹50,000 – ₹2,00,000 / $600 – $2,500', '₹2,00,000+ / $2,500+', 'Hourly / ongoing'];

// Builds the enquiry email from the form so the visitor can send it to Akash
// from Gmail, Outlook, their mail app, or by copying it.
function buildDraft(fd) {
  const name = String(fd.get('name') || '').trim();
  const subject = `Project enquiry from ${name || 'your portfolio'} — ${fd.get('type')}`;
  const body = [
    'Hi Akash,',
    '',
    String(fd.get('message') || '').trim(),
    '',
    '---',
    `Name: ${name}`,
    `Email: ${String(fd.get('email') || '').trim()}`,
    `What I need: ${fd.get('type')}`,
    `Budget: ${fd.get('budget')}`,
    '',
    'Sent from akash-murumkar portfolio',
  ].join('\n');
  const to = profile.email;
  const q = (v) => encodeURIComponent(v);
  return {
    to, subject, body,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}&su=${q(subject)}&body=${q(body)}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${q(to)}&subject=${q(subject)}&body=${q(body)}`,
    mailto: `mailto:${to}?subject=${q(subject)}&body=${q(body)}`,
  };
}

const MAX_FILE_MB = 8;
const FILE_TYPES = '.pdf,.doc,.docx,.txt,.rtf,.ppt,.pptx,.xls,.xlsx,.csv,.png,.jpg,.jpeg,.zip';

function EnquiryForm() {
  const [state, setState] = useState('idle'); // idle | sending | sent | draft
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const fileRef = useRef(null);

  const pickFile = (e) => {
    const f = e.target.files?.[0] || null;
    setFileError('');
    if (f && f.size > MAX_FILE_MB * 1024 * 1024) {
      setFileError(`That file is larger than ${MAX_FILE_MB} MB. Please share a link in the details instead.`);
      e.target.value = ''; setFile(null); return;
    }
    setFile(f);
  };
  const clearFile = () => { if (fileRef.current) fileRef.current.value = ''; setFile(null); setFileError(''); };

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState('sending');
    try {
      // 1) Main path: Netlify Forms saves the enquiry (and file) and emails it to Akash.
      const res = await fetch('/', { method: 'POST', body: fd });
      if (!res.ok) throw new Error(String(res.status));
      form.reset(); setFile(null);
      setState('sent');
    } catch {
      // 2) Backup: Netlify unreachable, so give the visitor a ready-made email to send.
      setDraft(buildDraft(fd)); setCopied(false);
      setState('draft');
    }
  };
  const copyDraft = async () => {
    const text = `To: ${draft.to}\nSubject: ${draft.subject}\n\n${draft.body}`;
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* ignore */ }
  };
  const reset = () => { setState('idle'); setDraft(null); setFile(null); };

  if (state === 'sent') {
    return (
      <div className="enquiry draft" role="status">
        <div className="draft-head">
          <span className="c-icon"><Check size={20} /></span>
          <div>
            <h3>Thanks — your enquiry has been sent!</h3>
            <p>I'll reply within 24 hours. For anything urgent, message me on <a href={profile.whatsapp} target="_blank" rel="noopener">WhatsApp</a>.</p>
          </div>
        </div>
        <button type="button" className="link-btn" onClick={reset}>← Send another enquiry</button>
      </div>
    );
  }

  if (state === 'draft' && draft) {
    return (
      <div className="enquiry draft" role="status">
        <div className="draft-head">
          <span className="c-icon"><Mail size={20} /></span>
          <div>
            <h3>Almost there — send it by email</h3>
            <p>The form couldn't send right now, so I've written the email for you. Choose how to send it:</p>
          </div>
        </div>
        <div className="draft-actions">
          <a className="btn btn-primary" href={draft.gmail} target="_blank" rel="noopener"><Mail size={16} /> Send with Gmail</a>
          <a className="btn btn-ghost" href={draft.outlook} target="_blank" rel="noopener">Outlook</a>
          <a className="btn btn-ghost" href={draft.mailto}>Mail app</a>
        </div>
        <div className="draft-preview">
          <div className="draft-meta"><span>To</span><strong>{draft.to}</strong></div>
          <div className="draft-meta"><span>Subject</span><strong>{draft.subject}</strong></div>
          <pre>{draft.body}</pre>
          <button type="button" className="btn btn-ghost btn-sm draft-copy" onClick={copyDraft}>{copied ? <><Check size={15} /> Copied — paste into any email</> : <><Copy size={15} /> Copy email</>}</button>
        </div>
        <p className="form-note"><Paperclip size={13} /> {file ? <>Remember to attach <strong>{file.name}</strong> before sending.</> : 'Have a brief or documents? Attach them in your email before sending.'}</p>
        <button type="button" className="link-btn" onClick={() => setState('idle')}>← Edit details</button>
      </div>
    );
  }

  return (
    <form className="enquiry spot" name="project-enquiry" method="POST" encType="multipart/form-data" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit}>
      <input type="hidden" name="form-name" value="project-enquiry" />
      <p className="hp" aria-hidden="true"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <h3>Tell me about your project</h3>
      <div className="field-row">
        <label className="field"><span>Your name</span><input name="name" required autoComplete="name" placeholder="Jane Doe" /></label>
        <label className="field"><span>Your email</span><input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" /></label>
      </div>
      <div className="field-row">
        <label className="field"><span>What do you need?</span>
          <select name="type" defaultValue={enquiryTypes[0]}>{enquiryTypes.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label className="field"><span>Budget</span>
          <select name="budget" defaultValue={budgets[0]}>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
        </label>
      </div>
      <label className="field"><span>Project details</span><textarea name="message" required rows={3} placeholder="What are you building, what's the timeline, and how can I help?" /></label>
      <div className="field">
        <span>Attach a brief or requirements <em className="opt">optional</em></span>
        <label className={`file-drop ${file ? 'has-file' : ''}`}>
          <input ref={fileRef} type="file" name="attachment" accept={FILE_TYPES} onChange={pickFile} />
          <Paperclip size={17} />
          <span className="file-text">{file ? file.name : `PDF, Word, Excel, images or ZIP — up to ${MAX_FILE_MB} MB`}</span>
          {file && <button type="button" className="file-clear" onClick={(e) => { e.preventDefault(); clearFile(); }} aria-label="Remove attachment"><X size={15} /></button>}
        </label>
        {fileError && <p className="form-error" role="alert">{fileError}</p>}
      </div>
      <button className="btn btn-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : <>Send enquiry <ArrowUpRight size={17} /></>}</button>
      <p className="form-note">Free consultation · Reply within 24 hours · Your details are only used to reply to you.</p>
    </form>
  );
}

/* ---------- sections ---------- */
function Header() {
  const [open, setOpen] = useState(false);
  const [active, scrolled] = useActiveSection();
  const close = () => setOpen(false);
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="progress" aria-hidden="true" />
      <div className="header-inner">
        <a className="brand" href="#home" onClick={close} aria-label="Akash Murumkar — home">
          <span className="brand-mark">AM</span><span className="brand-name">Akash Murumkar</span>
        </a>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Primary">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={close} className={active === id ? 'active' : ''}>{label}</a>)}
        </nav>
        <div className="header-cta">
          <a className="btn btn-sm btn-primary magnetic" href="#contact">Hire me <ArrowUpRight size={15} /></a>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="status-pill hero-in" style={{ '--d': 0 }}><span className="pulse" /> Open to work · Full-time & freelance</div>
        <h1 id="hero-title" className="hero-title">
          <span className="line"><span className="hero-in" style={{ '--d': 1 }}>Hi, I'm Akash Murumkar —</span></span>
          <span className="line"><span className="hero-in big" style={{ '--d': 2 }}>I architect <em>scalable</em></span></span>
          <span className="line"><span className="hero-in big" style={{ '--d': 3 }}>software & AI solutions.</span></span>
        </h1>
        <p className="hero-role hero-in" style={{ '--d': 4 }}><RotatingRole /> <span className="muted">based in Pune, India</span></p>
        <p className="hero-lead hero-in" style={{ '--d': 5 }}>
          Senior .NET Developer and Solution Architect with <strong>4+ years</strong> designing and building cloud-native web applications, APIs and AI-powered products — with <strong>C#, .NET, ASP.NET Core, React and Microsoft Azure</strong> — and hands-on with <strong>Java, Spring Boot and AWS</strong> when a project needs it.
        </p>
        <div className="hero-actions hero-in" style={{ '--d': 6 }}>
          <a className="btn btn-primary magnetic" href="#contact">Hire me for your project <ArrowRight size={17} /></a>
          <a className="btn btn-ghost btn-wa magnetic" href={profile.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon size={17} /> Chat on WhatsApp</a>
        </div>
        <div className="hero-social hero-in" style={{ '--d': 7 }}>
          <a href={profile.linkedin} target="_blank" rel="noopener me" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
          <a href={profile.github} target="_blank" rel="noopener me" aria-label="GitHub profile"><Github size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email Akash"><Mail size={18} /></a>
          <span className="muted"><MapPin size={14} /> {profile.workModes}</span>
        </div>
      </div>

      <div className="hero-visual hero-in" style={{ '--d': 2 }}>
        <div className="photo-ring">
          <div className="photo-glow" />
          <picture>
            <source srcSet={profile.photo} type="image/webp" />
            <img src="/images/akash-murumkar.jpg" alt="Akash Murumkar, Senior .NET Developer and Solution Architect in Pune" width="720" height="720" fetchPriority="high" />
          </picture>
        </div>
        <div className="exp-badge"><strong>4+</strong><span>years of<br />experience</span></div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to about section"><span className="mouse"><i /></span><ArrowDown size={14} /></a>
    </section>
  );
}

function Marquee() {
  const row = marquee.map((m) => <span key={m}>{m}<i>✦</i></span>);
  return (
    <div className="marquee" aria-label="Technologies">
      <div className="marquee-track"><div>{row}</div><div aria-hidden="true">{row}</div></div>
    </div>
  );
}

function About() {
  return (
    <section className="wrap section" id="about" aria-labelledby="about-title">
      <SectionHead id="about-title" kicker="01 — About me" title="Architect at heart," accent="engineer by craft." />
      <div className="about-grid">
        <div className="about-copy" data-reveal>
          <p className="lead">{profile.summary}</p>
          <p>I care about the boring things that make software last: clean architecture, readable code, good tests, caching that actually helps and APIs other developers enjoy using. I enjoy turning fuzzy business requirements into clear system designs — then writing the code to ship them.</p>
          <div className="about-tags">
            <span><MapPin size={14} /> {profile.location}</span>
            <span><GraduationCap size={14} /> B.Tech Computer Engineering</span>
            <span><BookOpen size={14} /> 2 AI research publications</span>
          </div>
        </div>
        <div className="stats" data-reveal style={{ '--d': 1 }}>
          {stats.map((s) => <div className="stat spot" key={s.label}><Counter value={s.value} suffix={s.suffix} /><span>{s.label}</span></div>)}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="wrap section" id="skills" aria-labelledby="skills-title">
      <SectionHead id="skills-title" kicker="02 — Tech stack" title="Tools I use to" accent="ship reliable software." intro=".NET-first full stack engineering: C# and ASP.NET Core backends, React frontends, Azure and AWS cloud, Java/Spring Boot when needed, and AI from any provider." />
      <div className="bento">
        {skills.map((g, i) => {
          const Icon = icons[g.icon];
          return (
            <article className={`bento-card spot ${g.wide ? 'wide' : ''}`} key={g.title} data-reveal style={{ '--d': i }}>
              <div className="bento-icon"><Icon size={20} /></div>
              <h3>{g.title}</h3>
              <ul className="chips">{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="wrap section" id="experience" aria-labelledby="exp-title">
      <SectionHead id="exp-title" kicker="03 — Experience" title="Where I've" accent="made an impact." />
      <div className="timeline">
        <div className="timeline-rail" aria-hidden="true"><span /></div>
        {experience.map((c) => (
          <article className="t-company" key={c.company} data-reveal>
            <div className="t-dot" aria-hidden="true" />
            <header className="t-head">
              <div><h3>{c.company}</h3><span className="muted">{c.place}</span></div>
              <span className="t-span">{c.span}</span>
            </header>
            <div className="t-roles">
              {c.roles.map((r) => (
                <div className="t-role spot" key={r.title}>
                  <div className="t-role-head"><h4>{r.title}</h4><span>{r.dates}</span></div>
                  <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((p) => filter === 'All' || p.category === filter);
  const choose = (f) => {
    if (f === filter) return;
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(() => flushSync(() => setFilter(f)));
    } else setFilter(f);
  };
  return (
    <section className="wrap section" id="projects" aria-labelledby="projects-title">
      <SectionHead id="projects-title" kicker="04 — Selected work" title="Products I've" accent="helped build." intro="Professional projects delivered with my teams. Descriptions cover my contributions; no confidential code or assets are shared." />
      <div className="filters" role="tablist" aria-label="Filter projects" data-reveal>
        {projectFilters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'on' : ''} onClick={() => choose(f)}>
            {f}<span>{f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}</span>
          </button>
        ))}
      </div>
      <div className="projects" data-reveal>
        {shown.map((p, i) => (
          <article className={`project spot tilt accent-${p.accent}`} key={p.name} style={{ viewTransitionName: `p-${slug(p.name)}` }}>
            <div className="project-top">
              <span className="project-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="project-co">{p.company}</span>
            </div>
            <h3>{p.name}</h3>
            <p className="project-tag">{p.tagline}</p>
            <p>{p.summary}</p>
            <ul className="project-points">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            <ul className="chips small">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Research() {
  return (
    <section className="wrap section" id="research" aria-labelledby="research-title">
      <SectionHead id="research-title" kicker="05 — Research & education" title="Published work &" accent="foundations." />
      <div className="research-grid">
        {publications.map((p, i) => (
          <article className="paper spot" key={p.title} data-reveal style={{ '--d': i }}>
            <div className="paper-icon"><BookOpen size={18} /></div>
            <span className="paper-date">{p.date}</span>
            <h3>{p.title}</h3>
            <p className="paper-venue">{p.venue}</p>
            <p className="muted">{p.summary}</p>
          </article>
        ))}
        <article className="paper edu spot" data-reveal style={{ '--d': 2 }}>
          <div className="paper-icon"><GraduationCap size={18} /></div>
          <span className="paper-date">{education.dates}</span>
          <h3>{education.degree}</h3>
          <p className="paper-venue">{education.school}</p>
          <p className="grade">{education.grade}</p>
        </article>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="wrap section" id="services" aria-labelledby="services-title">
      <SectionHead id="services-title" kicker="06 — Freelance services" title="Need a .NET developer" accent="for your project?" intro="I help startups and businesses in India and worldwide build, modernize and scale web applications. Remote-friendly, clear communication, on-time delivery." />
      <div className="services">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <article className="service spot" key={s.title} data-reveal style={{ '--d': i }}>
              <div className="service-icon"><Icon size={22} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="chips small">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          );
        })}
      </div>
      <ol className="process" data-reveal>
        {process.map((p) => <li key={p.step}><span>{p.step}</span><h4>{p.title}</h4><p>{p.text}</p></li>)}
      </ol>
      <div className="hire-band" data-reveal>
        <div>
          <h3>Have a project in mind?</h3>
          <p>Get a free consultation and quote within 24 hours. Fixed-price or hourly, remote worldwide.</p>
        </div>
        <div className="hire-band-actions">
          <a className="btn btn-primary magnetic" href="#contact">Send project details <ArrowRight size={17} /></a>
          <a className="btn btn-ghost btn-wa magnetic" href={profile.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon size={17} /> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="wrap section faq-section" id="faq" aria-labelledby="faq-title">
      <SectionHead id="faq-title" kicker="07 — FAQ" title="Good to" accent="know." />
      <div className="faq" data-reveal>
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary><h3>{f.q}</h3><Plus size={18} /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div data-reveal>
          <span className="kicker"><span className="kicker-dot" />08 — Hire me</span>
          <h2 id="contact-title" className="contact-title">Have a project or role? <em>Let's talk.</em></h2>
          <p className="section-intro">Freelance clients: share your project in the form or message me on WhatsApp. Recruiters: email or LinkedIn works best. I reply within 24 hours.</p>
          <div className="contact-links">
            <a className="contact-row spot wa-row" href={profile.whatsapp} target="_blank" rel="noopener"><span className="c-icon"><WhatsAppIcon size={18} /></span><span><small>WhatsApp · fastest reply</small><strong>{profile.phone}</strong></span><ArrowUpRight size={16} /></a>
            <div className="contact-row spot">
              <span className="c-icon"><Mail size={18} /></span>
              <a href={`mailto:${profile.email}?subject=Project%20enquiry%20for%20Akash%20Murumkar`}><small>Email</small><strong>{profile.email}</strong></a>
              <CopyEmail />
            </div>
            <a className="contact-row spot" href={profile.linkedin} target="_blank" rel="noopener me"><span className="c-icon"><Linkedin size={18} /></span><span><small>LinkedIn</small><strong>Message me</strong></span><ArrowUpRight size={16} /></a>
            <a className="contact-row spot" href={`tel:${profile.phoneHref}`}><span className="c-icon"><Phone size={18} /></span><span><small>Call</small><strong>{profile.phone}</strong></span><ArrowUpRight size={16} /></a>
          </div>
          <p className="contact-extra"><a href={profile.github} target="_blank" rel="noopener me"><Github size={15} /> GitHub</a><a href={profile.resume} target="_blank" rel="noopener"><Download size={15} /> Resume (PDF)</a></p>
        </div>
        <div data-reveal style={{ '--d': 1 }}><EnquiryForm /></div>
      </div>
    </section>
  );
}

export default function App() {
  useGlobalEffects();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="bg" aria-hidden="true"><div className="aurora a1" /><div className="aurora a2" /><div className="grid-lines" /><div className="grain" /></div>
      <div className="cursor-glow" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Research />
        <Services />
        <Faq />
        <Contact />
      </main>
      <a className="wa-float" href={profile.whatsapp} target="_blank" rel="noopener" aria-label="Chat with Akash on WhatsApp"><WhatsAppIcon size={26} /><span>Chat on WhatsApp</span></a>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} Akash Murumkar · Senior .NET Developer & Solution Architect · Pune, India</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
