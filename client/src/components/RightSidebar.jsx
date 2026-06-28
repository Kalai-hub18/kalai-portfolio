import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const desktopSocialLinks = [
  { name: 'Github',   icon: FaGithub,   href: 'https://github.com/Kalai-hub18' },
  { name: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com/in/kalai118' },
];

const RightSidebar = () => {
  return (
    <motion.aside
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-6 sm:gap-8 md:gap-12"
    >
      <ThemeToggle />

      <div className="hidden min-[1000px]:flex flex-col gap-6 items-center">
        <div className="flex flex-col gap-6 items-center">
          {desktopSocialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${link.name} profile (opens in new tab)`}
              className="text-gray-400 dark:text-gray-500 hover:text-teal-500 dark:hover:text-teal-400 transition-all font-bold text-[10px] tracking-widest uppercase writing-vertical-lr"
            >
              {link.name.substring(0, 2).toUpperCase()}
            </a>
          ))}
        </div>

        <div className="w-[2px] h-12 bg-teal-500 rounded-full" />

        <div className="writing-vertical-rl text-[10px] tracking-[0.3em] text-gray-400 dark:text-gray-500 font-black uppercase rotate-180">
          SCROLL
        </div>
      </div>
    </motion.aside>
  );
};

export default RightSidebar;
