import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiExternalLink, HiCode, HiX, HiChip, HiArrowLeft, HiArrowRight, HiBriefcase, HiCheckCircle } from 'react-icons/hi';
import { mediaUrl } from '../api.js';

/* ─── Category config ──────────────────────────────────────────── */
const CATEGORIES = ['all', 'frontend', 'backend', 'fullstack'];
const catLabel = { all: 'All', frontend: 'Frontend', backend: 'Backend', fullstack: 'Full Stack' };

/* ─── Work-type config (personal vs. professional) ─────────────── */
const TYPES = ['all', 'professional', 'personal'];
const typeLabel = { all: 'All Work', professional: 'Professional', personal: 'Personal' };

const catAccent = {
  fullstack: { bg: 'bg-violet-500', text: 'text-violet-600 dark:text-violet-300' },
  frontend:  { bg: 'bg-sky-500',    text: 'text-sky-600 dark:text-sky-300'       },
  backend:   { bg: 'bg-amber-500',  text: 'text-amber-600 dark:text-amber-300'   },
};
const getAccent = (cat) => catAccent[cat] ?? catAccent.fullstack;

/* ─── Project Card ─────────────────────────────────────────────── */
const ProjectCard = ({ project, isActive, onClick }) => {
  const accent  = getAccent(project.category);
  const initial = project.title.charAt(0).toUpperCase();
  const isPro   = project.type === 'professional';

  return (
    <motion.div
      data-card
      onClick={() => onClick(project)}
      animate={{
        scale:   isActive ? 1 : 0.9,
        opacity: isActive ? 1 : 0.4,
        y:       isActive ? 0 : 8,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      whileHover={isActive ? { y: -6 } : { opacity: 0.7 }}
      className={`
        relative flex-shrink-0 w-[min(300px,calc(100vw-4.5rem))] sm:w-[360px] cursor-pointer rounded-2xl
        border select-none overflow-hidden
        ${isActive
          ? 'border-teal-500/70 bg-white dark:bg-[#16233f] shadow-xl shadow-teal-500/10 dark:shadow-black/40 z-10'
          : 'border-gray-200 dark:border-white/8 bg-white dark:bg-[#101b33]'}
      `}
    >
      {/* Accent bar — only on the focused card */}
      <div
        className={`absolute top-0 left-0 right-0 h-[3px] ${accent.bg} transition-opacity duration-300`}
        style={{ opacity: isActive ? 1 : 0 }}
      />

      <div className="p-6 flex flex-col h-full min-h-[250px]">
        {/* Header row: category + work type */}
        <div className="flex items-center gap-2 mb-4">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${accent.bg} text-white`}>
            {catLabel[project.category]}
          </span>
          {isPro && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-widest border border-teal-500/40 text-teal-600 dark:text-teal-400 bg-teal-500/5">
              <HiBriefcase size={11} /> Work
            </span>
          )}
        </div>

        {/* Title first — it's what people scan for */}
        <h3 className="text-lg font-black text-gray-900 dark:text-white leading-snug mb-2">
          {project.title}
        </h3>

        {/* Company line for professional work */}
        {isPro && project.company && (
          <p className="text-[11px] font-bold text-gray-400 dark:text-white/35 mb-3 tracking-wide">
            {project.company}{project.role ? ` · ${project.role}` : ''}
          </p>
        )}

        <p className="text-[13px] text-gray-600 dark:text-white/60 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Top features — the substance of the card */}
        {project.features?.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {project.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-start gap-2 text-[12px] text-gray-500 dark:text-white/45 leading-snug">
                <span className={`mt-[6px] w-1 h-1 rounded-full flex-shrink-0 ${accent.bg}`} />
                <span className="truncate">{f}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Footer: stack */}
        <div className="flex items-center gap-3 mt-5 pt-4 border-t border-gray-100 dark:border-white/8">
          <div className={`w-9 h-9 rounded-lg ${accent.bg} flex items-center justify-center text-white font-black text-sm flex-shrink-0`}>
            {initial}
          </div>
          <p className={`text-[11px] font-semibold truncate ${accent.text}`}>
            {project.technologies?.slice(0, 3).join(' · ')}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Detail Modal ─────────────────────────────────────────────── */
const DetailModal = ({ project, onClose }) => {
  const accent   = getAccent(project.category);
  /* Professional work has no public screenshot — use a branded gradient panel
     instead of a random stock photo, which reads as filler. */
  const imageSrc = mediaUrl(project.image)
    || (project.type === 'professional' ? null : `https://picsum.photos/seed/${project.id}/1200/700`);

  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', fn);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', fn); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[400] flex items-end sm:items-center justify-center p-0 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
      />

      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="relative w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl z-10 flex flex-col bg-white dark:bg-[#0f1e3a]"
      >
        <div className="sm:hidden w-10 h-1 rounded-full bg-gray-200 dark:bg-white/20 mx-auto mt-3 mb-1 flex-shrink-0" />

        <button
          onClick={onClose}
          aria-label="Close"
          className="sticky sm:absolute top-4 right-4 self-end z-20 w-11 h-11 flex-shrink-0 rounded-full bg-gray-100/90 dark:bg-white/10 backdrop-blur-sm hover:bg-red-100 dark:hover:bg-red-500/20 text-gray-500 dark:text-white/60 hover:text-red-500 dark:hover:text-red-400 flex items-center justify-center transition-colors"
        >
          <HiX size={17} />
        </button>

        <div className="relative h-36 sm:h-52 md:h-64 flex-shrink-0 overflow-hidden rounded-t-3xl">
          {imageSrc ? (
            <img src={imageSrc} alt={project.title} className="w-full h-full object-cover opacity-80" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#16233f] via-[#0f1e3a] to-[#0b1526] flex items-center justify-center">
              <span className={`w-20 h-20 rounded-2xl ${accent.bg} flex items-center justify-center text-white font-black text-4xl`}>
                {project.title.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute top-4 left-5">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white ${accent.bg}`}>
              {catLabel[project.category]}
            </span>
          </div>
          <div className="absolute bottom-5 left-6 right-12">
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {project.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Role & context for professional work */}
          {project.type === 'professional' && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px]">
              {project.company && (
                <span className="flex items-center gap-1.5 font-bold text-gray-700 dark:text-white/70">
                  <HiBriefcase size={14} className="text-teal-500" /> {project.company}
                </span>
              )}
              {project.role && (
                <span className="text-gray-500 dark:text-white/45">{project.role}</span>
              )}
              {project.period && (
                <span className="text-gray-400 dark:text-white/30">{project.period}</span>
              )}
            </div>
          )}

          <p className="text-[15px] text-gray-600 dark:text-white/70 leading-relaxed">
            {project.description}
          </p>

          {/* Key features — the real substance */}
          {project.features?.length > 0 && (
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-white/30 mb-3">
                Key Features
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2.5">
                {project.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-[13px] text-gray-600 dark:text-white/60 leading-snug">
                    <HiCheckCircle size={15} className="text-teal-500 flex-shrink-0 mt-[1px]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.mainTech && (
            <div className="p-5 rounded-2xl border border-teal-500/20 bg-teal-50 dark:bg-teal-500/5">
              <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-black text-xs uppercase tracking-widest mb-2.5">
                <HiChip size={15} /> Core Architecture
              </div>
              <p className="text-sm text-gray-600 dark:text-white/60 leading-relaxed">{project.mainTech}</p>
            </div>
          )}

          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-white/30 mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.map(t => (
                <span key={t} className="px-3.5 py-1.5 rounded-full text-sm font-semibold border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-white/70">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1 pb-2">
            {project.liveUrl && project.liveUrl !== '#' && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                className="flex-1 min-w-[130px] flex items-center justify-center gap-2 py-3 px-5 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-xl transition-all hover:-translate-y-0.5 text-sm">
                <HiExternalLink size={16} /> Live Demo
              </a>
            )}
            {project.githubUrl && project.githubUrl !== '#' && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                className="flex-1 min-w-[130px] flex items-center justify-center gap-2 py-3 px-5 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/15 text-gray-700 dark:text-white border border-gray-200 dark:border-white/15 font-bold rounded-xl transition-all hover:-translate-y-0.5 text-sm">
                <HiCode size={16} /> Source Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ─── Main Section ─────────────────────────────────────────────── */
const Projects = () => {
  const [projects, setProjects]               = useState([]);
  const [loading, setLoading]                 = useState(true);
  const [error, setError]                     = useState(null);
  const [activeCategory, setActiveCategory]   = useState('all');
  const [activeType, setActiveType]           = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex]         = useState(0);

  const viewportRef = useRef(null);
  const isPaused    = useRef(false);
  const autoRef     = useRef(null);

  /* Measured viewport + card geometry drives the transform maths */
  const [geo, setGeo] = useState({ viewport: 0, card: 340, gap: 20 });

  /* ── Load data ── */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true); setError(null);
      try {
        const res  = await fetch('/data/portfolio.json', { cache: 'no-cache' });
        if (!res.ok) throw new Error(`${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data?.projects)) throw new Error('Invalid data');
        if (!cancelled) setProjects(data.projects);
      } catch (e) {
        if (!cancelled) { setError(e.message); setProjects([]); }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  /* Work-type narrows first, then tech category — the two axes are independent */
  const byType = activeType === 'all'
    ? projects
    : projects.filter(p => (p.type ?? 'personal') === activeType);

  const filtered = activeCategory === 'all'
    ? byType
    : byType.filter(p => p.category === activeCategory);

  useEffect(() => { setActiveIndex(0); }, [activeCategory, activeType]);

  /* ── Measure viewport and card so the transform can centre exactly.
        Card width and gap MUST be read from the DOM, not assumed: any drift
        between the assumed step and the real one compounds per card and walks
        the highlight off the centred card. ── */
  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current;
      if (!vp) return;
      const viewport = vp.offsetWidth;
      const cards    = vp.querySelectorAll('[data-card]');
      let card = viewport >= 640 ? 360 : 300;
      let gap  = 20;
      if (cards.length) {
        /* offsetWidth/offsetLeft are LAYOUT values — unaffected by the scale
           transform on inactive cards, unlike getBoundingClientRect(). */
        card = cards[0].offsetWidth;
        if (cards.length > 1) {
          gap = Math.max(0, cards[1].offsetLeft - cards[0].offsetLeft - card);
        }
      }
      setGeo({ viewport, card, gap });
    };
    measure();
    /* Re-measure after layout settles and whenever the box changes size */
    const raf = requestAnimationFrame(measure);
    const ro  = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [filtered.length]);

  /* ── Infinite loop: render the list three times and keep the active index
        in the middle copy, so there is never a start or end edge. ── */
  const n     = filtered.length;
  const loops = n > 1 ? 3 : 1;
  const loopCards = loops === 3 ? [...filtered, ...filtered, ...filtered] : filtered;

  /* activeIndex is unbounded — it can go negative or past n. Modulo maps it
     back onto the real project for highlighting and dots. */
  const realIndex = n > 0 ? ((activeIndex % n) + n) % n : 0;

  /* Offset so the active card sits dead-centre of the viewport. The +n shift
     puts us in the middle copy, giving n cards of runway on either side. */
  const step   = geo.card + geo.gap;
  const offset = geo.viewport / 2 - geo.card / 2 - (activeIndex + (loops === 3 ? n : 0)) * step;

  /* The edge fade must start OUTSIDE the active card, otherwise the focused
     card washes out at its own edges — which is what happens on narrow screens
     where a fixed percentage lands inside the card. Derive it from the real
     gutter, and drop the mask entirely when there is no room to fade. */
  const gutter   = Math.max(0, (geo.viewport - geo.card) / 2);
  const fadePct  = geo.viewport > 0 ? (gutter / geo.viewport) * 100 : 0;
  const maskStyle = fadePct < 6 ? {} : (() => {
    const g = `linear-gradient(to right, transparent 0, #000 ${fadePct.toFixed(2)}%, #000 ${(100 - fadePct).toFixed(2)}%, transparent 100%)`;
    return { WebkitMaskImage: g, maskImage: g };
  })();

  /* ── Navigation ── */
  const pauseAuto = useCallback(() => {
    isPaused.current = true;
    clearTimeout(autoRef.current);
    autoRef.current = setTimeout(() => { isPaused.current = false; }, 6000);
  }, []);

  const goTo = useCallback((index) => {
    setActiveIndex(index);
    pauseAuto();
  }, [pauseAuto]);

  const prev = () => goTo(activeIndex - 1);
  const next = () => goTo(activeIndex + 1);

  /* activeIndex must stay inside the rendered window — slot i covers unbounded
     index i-n, so [-n, 2n) is the valid range. We let it run one full lap past
     the middle copy, then rebase AFTER the animation settles (see onAnimation-
     Complete below) so the wrap is never visible mid-glide. */
  const needsRebase = n > 1 && (activeIndex >= n || activeIndex < 0);
  const rebase = useCallback(() => {
    setActiveIndex(i => (n > 1 ? ((i % n) + n) % n : i));
  }, [n]);

  /* ── Auto-advance — never stops, just keeps counting up ── */
  useEffect(() => {
    if (n <= 1) return;
    const id = setInterval(() => {
      if (isPaused.current || selectedProject) return;
      setActiveIndex(i => i + 1);
    }, 3500);
    return () => clearInterval(id);
  }, [n, selectedProject]);

  /* ── Keyboard ── */
  useEffect(() => {
    const fn = (e) => {
      if (selectedProject) return;
      if (e.key === 'ArrowLeft')  { e.preventDefault(); prev(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [activeIndex, filtered.length, selectedProject]);

  return (
    <>
      <AnimatePresence>
        {selectedProject && (
          <DetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>

      <section id="projects" className="relative pt-12 pb-16">

        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.25em] border border-gray-300 dark:border-white/15 text-gray-500 dark:text-white/50 mb-4">
                PROJECTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white leading-tight">
                Our Success is Measured<br className="hidden sm:block" />
                <span className="text-teal-500 dark:text-teal-400"> by What We Build</span>
              </h2>
              <p className="text-sm text-gray-500 dark:text-white/40 mt-3 max-w-xs leading-relaxed">
                Every project is a reflection of our commitment to clean code and great UX.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              {/* Always enabled — the carousel loops in both directions */}
              <button onClick={prev} aria-label="Previous project"
                className="w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 border-gray-300 dark:border-white/25 text-gray-600 dark:text-white hover:border-teal-500 hover:text-teal-500 hover:bg-teal-50 dark:hover:border-teal-400 dark:hover:text-teal-400 dark:hover:bg-teal-400/10">
                <HiArrowLeft size={18} />
              </button>
              <button onClick={next} aria-label="Next project"
                className="w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 border-gray-300 dark:border-white/25 text-gray-600 dark:text-white hover:border-teal-500 hover:text-teal-500 hover:bg-teal-50 dark:hover:border-teal-400 dark:hover:text-teal-400 dark:hover:bg-teal-400/10">
                <HiArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Work-type segmented control — the primary axis */}
          <div className="flex w-full sm:w-auto sm:inline-flex p-1 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/8 mb-4"
               role="tablist" aria-label="Filter by work type">
            {TYPES.map(t => {
              const count = t === 'all'
                ? projects.length
                : projects.filter(p => (p.type ?? 'personal') === t).length;
              return (
                <button key={t} role="tab" aria-selected={activeType === t}
                  onClick={() => { setActiveType(t); pauseAuto(); }}
                  className={`relative flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-lg text-[10px] sm:text-[11px] font-black uppercase tracking-wide sm:tracking-wider whitespace-nowrap transition-colors duration-200 ${
                    activeType === t
                      ? 'bg-white dark:bg-[#1a2744] text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-white/40 hover:text-gray-700 dark:hover:text-white/70'
                  }`}>
                  {t === 'professional' && <HiBriefcase size={12} className="flex-shrink-0" />}
                  {/* "All Work" wraps on narrow screens — shorten it there */}
                  <span className={t === 'all' ? 'sm:hidden' : ''}>
                    {t === 'all' ? 'All' : typeLabel[t]}
                  </span>
                  {t === 'all' && <span className="hidden sm:inline">{typeLabel[t]}</span>}
                  <span className={`text-[10px] font-black ${
                    activeType === t ? 'text-teal-500' : 'text-gray-400 dark:text-white/25'
                  }`}>{count}</span>
                </button>
              );
            })}
          </div>

          {/* Category filter — scoped to the current work type */}
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map(cat => {
              const count = cat === 'all' ? byType.length : byType.filter(p => p.category === cat).length;
              const disabled = count === 0;
              return (
                <button key={cat} role="tab" aria-selected={activeCategory === cat} disabled={disabled}
                  onClick={() => { setActiveCategory(cat); pauseAuto(); }}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-teal-500 text-white'
                      : disabled
                        ? 'border border-gray-200 dark:border-white/8 text-gray-300 dark:text-white/15 cursor-not-allowed'
                        : 'border border-gray-300 dark:border-white/15 text-gray-600 dark:text-white/50 hover:border-teal-500 hover:text-teal-600 dark:hover:border-teal-500/50 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-transparent'
                  }`}>
                  {catLabel[cat]}
                  <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-black ${
                    activeCategory === cat ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-white/40'
                  }`}>{count}</span>
                </button>
              );
            })}
          </div>

          {loading && (
            <div className="flex items-center justify-center gap-3 py-20 text-gray-400 dark:text-white/40">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full" />
              <span className="text-sm">Loading projects…</span>
            </div>
          )}

          {error && !loading && (
            <p className="text-center text-sm text-red-500 py-10">Could not load projects.</p>
          )}

          {!loading && !error && (
            <AnimatePresence mode="wait">
              <motion.div key={`${activeType}-${activeCategory}`}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                {filtered.length > 0 ? (
                  <>
                    {/* Looping viewport — the list is tripled and transformed,
                        so there is no start or end gap in either direction. */}
                    <div
                      ref={viewportRef}
                      onMouseEnter={() => { isPaused.current = true; }}
                      onMouseLeave={() => { isPaused.current = false; }}
                      className="relative overflow-hidden py-4 -mx-4 sm:-mx-6"
                      style={{ ...maskStyle }}
                    >
                      <motion.div
                        className="flex gap-5"
                        animate={{ x: offset }}
                        transition={{ type: 'spring', stiffness: 220, damping: 32 }}
                        onAnimationComplete={() => { if (needsRebase) rebase(); }}
                      >
                        {loopCards.map((project, i) => {
                          const copy = loops === 3 ? Math.floor(i / n) : 0;
                          /* Slot `i` sits at unbounded index (i - n): the transform
                             places slot (activeIndex + n) at the centre, so this is
                             the index that would centre THIS card. Highlight and
                             click-target both derive from it, which keeps them in
                             agreement no matter how far activeIndex has looped. */
                          const unbounded = loops === 3 ? i - n : i;
                          const centred   = unbounded === activeIndex;
                          return (
                            <ProjectCard
                              key={`${project.id}-${copy}`}
                              project={project}
                              isActive={centred}
                              onClick={(p) => { goTo(unbounded); setSelectedProject(p); }}
                            />
                          );
                        })}
                      </motion.div>
                    </div>

                    {/* Dot indicators */}
                    <div className="flex items-center justify-center gap-2 mt-6">
                      {filtered.map((_, i) => (
                        <button key={i}
                          onClick={() => goTo(activeIndex + ((i - realIndex + n) % n <= n / 2
                            ? (i - realIndex + n) % n
                            : (i - realIndex + n) % n - n))}
                          aria-label={`Go to project ${i + 1}`}
                          className="p-2.5 -m-1 flex items-center justify-center">
                          <span className={`block rounded-full transition-all duration-300 ${
                            i === realIndex
                              ? 'w-6 h-2 bg-teal-500'
                              : 'w-2 h-2 bg-gray-300 dark:bg-white/20 hover:bg-gray-400 dark:hover:bg-white/40'
                          }`} />
                        </button>
                      ))}
                    </div>

                    <p className="text-center text-[11px] text-gray-400 dark:text-white/25 font-bold mt-4 tracking-wider">
                      {realIndex + 1} / {filtered.length} — click any card to view details
                    </p>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center mb-4 text-2xl">📂</div>
                    <p className="font-bold text-gray-700 dark:text-white/70 mb-1">No projects in this category</p>
                    <p className="text-sm text-gray-400 dark:text-white/30 mb-5">Try a different filter</p>
                    <button onClick={() => { setActiveCategory('all'); setActiveType('all'); }}
                      className="px-5 py-2 rounded-full bg-teal-500 text-white text-xs font-black uppercase tracking-wider hover:bg-teal-400 transition-colors">
                      View all
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;
