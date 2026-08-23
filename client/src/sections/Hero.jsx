import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiDownload, HiArrowRight } from 'react-icons/hi';

const roles = ['Full Stack Developer', 'React Developer', 'MERN Stack Developer', 'Node.js Developer'];

const stats = [
  { value: '10+', label: 'Projects' },
  { value: '2+', label: 'Years' },
  { value: '8+', label: 'Technologies' },
];

const Hero = ({ setActiveTab }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex(i => (i + 1) % roles.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="px-6 pt-6 md:pt-10 pb-12 text-center max-w-5xl mx-auto">
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="inline-flex items-center px-5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.25em] uppercase mb-8 bg-white/70 dark:bg-white/5 border border-gray-200/80 dark:border-white/10 text-gray-500 dark:text-gray-400 shadow-sm backdrop-blur"
      >
        INTRO
      </motion.span>

      <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight md:leading-tight tracking-tight mb-4 max-w-4xl mx-auto">
        <span className="block mb-3 text-sm md:text-xs font-semibold tracking-[0.35em] text-gray-400 dark:text-gray-500">
          HI FROM
        </span>
        <span className="block">
          Kalai{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 via-teal-500 to-sky-500">
            Selvi K
          </span>
        </span>
        <div className="mt-3 h-8 overflow-hidden flex justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={roleIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="block text-lg md:text-xl font-normal text-gray-500 dark:text-gray-400"
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </h1>

      <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
        Full Stack Developer at DGi WORx, Chennai — building production MERN stack applications
        since September 2024. I've shipped 10+ projects spanning job portals, subscription dashboards,
        and bookmark managers, working across React frontends, Node/Express APIs, and MySQL/MongoDB databases.
      </p>

      <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 sm:gap-10 mb-10">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="text-center"
          >
            <div className="text-2xl font-black text-teal-500">{stat.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide sm:tracking-widest font-semibold">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          href="/Kalaiselvi_Kamalakannan_FullStack_Developer.docx"
          download="Kalaiselvi_Kamalakannan_FullStack_Developer.docx"
          className="px-8 py-3.5 rounded-full bg-teal-500 hover:bg-teal-600 text-white font-semibold flex items-center gap-2 shadow-lg shadow-teal-500/20 transition-colors"
        >
          <HiDownload className="text-lg" />
          Download CV
        </motion.a>

        <button
          type="button"
          onClick={() => setActiveTab && setActiveTab('Projects')}
          className="inline-flex items-center gap-4 group"
        >
          <span className="text-xs md:text-sm font-semibold text-gray-500 dark:text-gray-400 group-hover:text-teal-500 uppercase tracking-[0.2em] transition-colors">
            My projects
          </span>
          <span className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 group-hover:border-teal-500 group-hover:text-teal-500 transition-all">
            <HiArrowRight className="text-lg" />
          </span>
        </button>
      </div>
    </div>
  );
};

export default Hero;
