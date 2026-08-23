import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPython,
  SiMongodb, SiMysql,
  SiGit, SiGithub, SiDocker, SiPostman
} from 'react-icons/si';
import SkillCard from '../components/SkillCard';
import SectionTitle from '../components/SectionTitle';

const skillCategories = [
  {
    label: 'Frontend',
    skills: [
      { name: 'HTML5',        icon: SiHtml5,       level: 95, color: '#E34F26' },
      { name: 'CSS3',         icon: SiCss3,        level: 95, color: '#1572B6' },
      { name: 'JavaScript',   icon: SiJavascript,  level: 95, color: '#F7DF1E' },
      { name: 'TypeScript',   icon: SiTypescript,  level: 85, color: '#3178C6' },
      { name: 'React',        icon: SiReact,       level: 90, color: '#61DAFB' },
      { name: 'Next.js',      icon: SiNextdotjs,   level: 80, color: '#000000' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 95, color: '#06B6D4' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js',    icon: SiNodedotjs, level: 85, color: '#339933' },
      { name: 'Express.js', icon: SiExpress,   level: 85, color: '#404040' },
      { name: 'Python',     icon: SiPython,    level: 75, color: '#3776AB' },
    ],
  },
  {
    label: 'Database',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, level: 80, color: '#47A248' },
      { name: 'MySQL',   icon: SiMysql,   level: 80, color: '#4479A1' },
    ],
  },
  {
    label: 'Tools',
    skills: [
      { name: 'Git',     icon: SiGit,     level: 90, color: '#F05032' },
      { name: 'GitHub',  icon: SiGithub,  level: 90, color: '#181717' },
      { name: 'Docker',  icon: SiDocker,  level: 70, color: '#2496ED' },
      { name: 'Postman', icon: SiPostman, level: 85, color: '#FF6C37' },
    ],
  },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend');

  const currentSkills = skillCategories.find(c => c.label === activeCategory)?.skills || [];

  return (
    <section id="skills" className="pt-10 pb-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Skills & Expertise"
          subtitle="Technologies and tools I use to bring ideas to life"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-8 mt-8" role="tablist" aria-label="Skill categories">
          {skillCategories.map(cat => (
            <button
              key={cat.label}
              role="tab"
              aria-selected={activeCategory === cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
                activeCategory === cat.label
                  ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/25'
                  : 'bg-gray-100 dark:bg-surface-100 text-gray-600 dark:text-gray-300 hover:bg-teal-500/10 hover:text-teal-500'
              }`}
            >
              {cat.label}
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                activeCategory === cat.label
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-200 dark:bg-surface-200 text-gray-500 dark:text-gray-400'
              }`}>
                {cat.skills.length}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6"
            role="list"
            aria-label={`${activeCategory} skills`}
          >
            {currentSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
