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
      /* Below 1000px the social rail is hidden, so a vertically-centred toggle
         would float alone over the content. Dock it to the top-right instead,
         and only centre it once the rail it belongs to is actually visible. */
      className="fixed right-3 md:right-6 top-3 min-[1000px]:top-1/2 min-[1000px]:-translate-y-1/2 z-[70] flex flex-col items-center gap-6 md:gap-12"
    >
      <div className="rounded-full bg-white/80 dark:bg-[#11111b]/80 backdrop-blur-sm shadow-sm min-[1000px]:bg-transparent min-[1000px]:dark:bg-transparent min-[1000px]:shadow-none">
        <ThemeToggle />
      </div>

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
