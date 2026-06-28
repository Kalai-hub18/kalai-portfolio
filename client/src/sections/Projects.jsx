import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiExternalLink, HiCode, HiX, HiChip, HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { mediaUrl } from '../api.js';

/* ─── Category config ──────────────────────────────────────────── */
const CATEGORIES = ['all', 'frontend', 'backend', 'fullstack'];
const catLabel = { all: 'All', frontend: 'Frontend', backend: 'Backend', fullstack: 'Full Stack' };

const catAccent = {
  fullstack: { bg: 'bg-violet-500', text: 'text-violet-600 dark:text-violet-300' },
  frontend:  { bg: 'bg-sky-500',    text: 'text-sky-600 dark:text-sky-300'       },
  backend:   { bg: 'bg-amber-500',  text: 'text-amber-600 dark:text-amber-300'   },
};
const getAccent = (cat) => catAccent[cat] ?? catAccent.fullstack;

/* ─── Project Card ─────────────────────────────────────────────── */
const ProjectCard = ({ project, isActive, onClick, cardRef }) => {
  const accent  = getAccent(project.category);
  const initial = project.title.charAt(0).toUpperCase();

  return (
    <motion.div
      ref={cardRef}
      onClick={() => onClick(project)}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`
        relative flex-shrink-0 w-[300px] sm:w-[340px] cursor-pointer rounded-2xl
        border transition-all duration-300 select-none snap-center
        ${isActive
          ? 'border-teal-500 bg-teal-50 dark:bg-[#1a2744] scale-[1.02]'
          : 'border-gray-200 dark:border-white/8 bg-white dark:bg-[#111c35] hover:border-gray-300 dark:hover:border-white/20'}
      `}
    >
      {/* Active teal ring */}
      {isActive && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: 'inset 0 0 0 2px rgba(20,184,166,0.7)' }}
        />
      )}

      {/* Big quote mark decoration */}
      <span className="absolute top-5 right-5 text-6xl font-black text-gray-200 dark:text-white/5 leading-none select-none pointer-events-none">
        "
      </span>

      <div className="p-6 flex flex-col h-full min-h-[210px]">
        {/* Category pill */}
        <div className="mb-4">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${accent.bg} text-white`}>
            {catLabel[project.category]}
          </span>
        </div>

        {/* Description as quote */}
        <p className="text-[13px] text-gray-600 dark:text-white/70 leading-relaxed flex-1 italic">
          "{project.description}"
        </p>

        {/* Author row */}
        <div className="flex items-center gap-3 mt-5 pt-5 border-t border-gray-100 dark:border-white/8">
          <div className={`w-10 h-10 rounded-xl ${accent.bg} flex items-center justify-center text-white font-black text-base flex-shrink-0`}>
            {initial}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{project.title}</p>
            <p className={`text-[11px] font-semibold truncate ${accent.text}`}>
              {project.technologies?.slice(0, 2).join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Detail Modal ─────────────────────────────────────────────── */
const DetailModal = ({ project, onClose }) => {
  const imageSrc = mediaUrl(project.image) || `https://picsum.photos/seed/${project.id}/1200/700`;
  const accent   = getAccent(project.category);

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
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-gray-500 dark:text-white/60 hover:text-red-500 dark:hover:text-red-400 flex items-center justify-center transition-colors"
        >
          <HiX size={17} />
        </button>

        <div className="relative h-52 sm:h-64 flex-shrink-0 overflow-hidden rounded-t-3xl">
          <img src={imageSrc} alt={project.title} className="w-full h-full object-cover opacity-80" />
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
          <p className="text-[15px] text-gray-600 dark:text-white/70 leading-relaxed italic">
            "{project.description}"
          </p>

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
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex]         = useState(0);

  const trackRef   = useRef(null);
  const cardRefs   = useRef([]);      // one ref per card
  const isPaused   = useRef(false);
  const autoRef    = useRef(null);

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

  const filtered = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  useEffect(() => { setActiveIndex(0); }, [activeCategory]);

  /* ── Scroll a specific card to the centre of the track ── */
  const scrollToIndex = useCallback((index) => {
    const track = trackRef.current;
    const card  = cardRefs.current[index];
    if (!track || !card) return;
    const targetLeft = card.offsetLeft - (track.offsetWidth / 2) + (card.offsetWidth / 2);
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }, []);

  /* ── After scroll settles, read which card is actually centred ── */
  const syncActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.offsetWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < minDist) { minDist = dist; closest = i; }
    });
    setActiveIndex(closest);
  }, []);

  /* ── Listen to scroll end to keep dot/highlight in sync ── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let timer;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(syncActiveFromScroll, 120);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => { track.removeEventListener('scroll', onScroll); clearTimeout(timer); };
  }, [syncActiveFromScroll, filtered]);

  /* ── Navigation ── */
  const goTo = useCallback((index) => {
    setActiveIndex(index);
    scrollToIndex(index);
    isPaused.current = true;
    clearTimeout(autoRef._pauseTimer);
    autoRef._pauseTimer = setTimeout(() => { isPaused.current = false; }, 5000);
  }, [scrollToIndex]);

  const canPrev = activeIndex > 0;
  const canNext = activeIndex < filtered.length - 1;
  const prev = () => { if (canPrev) goTo(activeIndex - 1); };
  const next = () => { if (canNext) goTo(activeIndex + 1); };

  /* ── Auto-advance ── */
  useEffect(() => {
    if (filtered.length <= 1) return;
    const id = setInterval(() => {
      if (isPaused.current || selectedProject) return;
      setActiveIndex(prev => {
        const next = prev >= filtered.length - 1 ? 0 : prev + 1;
        scrollToIndex(next);
        return next;
      });
    }, 3000);
    return () => clearInterval(id);
  }, [filtered, selectedProject, scrollToIndex]);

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
              <button onClick={prev} disabled={!canPrev} aria-label="Previous project"
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  canPrev
                    ? 'border-gray-300 dark:border-white/25 text-gray-600 dark:text-white hover:border-teal-500 hover:text-teal-500 hover:bg-teal-50 dark:hover:border-teal-400 dark:hover:text-teal-400 dark:hover:bg-teal-400/10'
                    : 'border-gray-200 dark:border-white/10 text-gray-300 dark:text-white/20 cursor-not-allowed'
                }`}>
                <HiArrowLeft size={18} />
              </button>
              <button onClick={next} disabled={!canNext} aria-label="Next project"
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  canNext
                    ? 'border-gray-300 dark:border-white/25 text-gray-600 dark:text-white hover:border-teal-500 hover:text-teal-500 hover:bg-teal-50 dark:hover:border-teal-400 dark:hover:text-teal-400 dark:hover:bg-teal-400/10'
                    : 'border-gray-200 dark:border-white/10 text-gray-300 dark:text-white/20 cursor-not-allowed'
                }`}>
                <HiArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map(cat => {
              const count = cat === 'all' ? projects.length : projects.filter(p => p.category === cat).length;
              return (
                <button key={cat} role="tab" aria-selected={activeCategory === cat}
                  onClick={() => { setActiveCategory(cat); isPaused.current = true; setTimeout(() => { isPaused.current = false; }, 5000); }}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-teal-500 text-white'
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
              <motion.div key={activeCategory}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                {filtered.length > 0 ? (
                  <>
                    {/* Card track — snap-x centres each card */}
                    <div
                      ref={trackRef}
                      onMouseEnter={() => { isPaused.current = true; }}
                      onMouseLeave={() => { isPaused.current = false; }}
                      className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
                      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                      {/* Padding spacers so the first/last card can snap to centre */}
                      <div className="flex-shrink-0" style={{ width: 'calc(50% - 170px)' }} />
                      {filtered.map((project, i) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          isActive={i === activeIndex}
                          cardRef={el => { cardRefs.current[i] = el; }}
                          onClick={(p) => { goTo(i); setSelectedProject(p); }}
                        />
                      ))}
                      <div className="flex-shrink-0" style={{ width: 'calc(50% - 170px)' }} />
                    </div>

                    {/* Dot indicators */}
                    <div className="flex items-center justify-center gap-2 mt-6">
                      {filtered.map((_, i) => (
                        <button key={i} onClick={() => goTo(i)} aria-label={`Go to project ${i + 1}`}
                          className={`rounded-full transition-all duration-300 ${
                            i === activeIndex
                              ? 'w-6 h-2 bg-teal-500'
                              : 'w-2 h-2 bg-gray-300 dark:bg-white/20 hover:bg-gray-400 dark:hover:bg-white/40'
                          }`} />
                      ))}
                    </div>

                    <p className="text-center text-[11px] text-gray-400 dark:text-white/25 font-bold mt-4 tracking-wider">
                      {activeIndex + 1} / {filtered.length} — click any card to view details
                    </p>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center mb-4 text-2xl">📂</div>
                    <p className="font-bold text-gray-700 dark:text-white/70 mb-1">No projects in this category</p>
                    <p className="text-sm text-gray-400 dark:text-white/30 mb-5">Try a different filter</p>
                    <button onClick={() => setActiveCategory('all')}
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
