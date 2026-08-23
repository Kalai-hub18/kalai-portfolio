import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiHome, HiUser, HiCode, HiFolder, HiMail, HiChevronDoubleLeft } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const navLinks = [
  { name: 'Hero',     label: 'Home',     icon: HiHome },
  { name: 'About',   label: 'About',    icon: HiUser },
  { name: 'Skills',  label: 'Skills',   icon: HiCode },
  { name: 'Projects',label: 'Projects', icon: HiFolder },
  { name: 'Contact', label: 'Contact',  icon: HiMail },
];

const socialLinks = [
  { name: 'Github',   icon: FaGithub,   href: 'https://github.com/Kalai-hub18' },
  { name: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com/in/kalai118' },
];

const SimpleNavItem = ({ icon: Icon, label, isActive, onClick, href }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  const content = (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative p-3 rounded-xl transition-all duration-200 group flex items-center justify-center
        ${isActive
          ? 'bg-teal-500 text-white'
          : 'text-gray-500 dark:text-gray-400 hover:bg-teal-500/10 hover:text-teal-500'
        }`}
    >
      <Icon size={20} className="sm:w-5 sm:h-5 md:w-6 md:h-6 flex-shrink-0" />
      <span className="absolute left-full ml-4 px-3 py-1.5 rounded-lg bg-gray-800 dark:bg-teal-600 text-white text-[13px] font-bold opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap z-50 shadow-xl">
        {label}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${label} profile (opens in new tab)`}
        className="block w-full"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
      className="block w-full text-left"
    >
      {content}
    </button>
  );
};

const NavigationSidebar = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile: Hamburger */}
      <div className="fixed top-3 left-3 z-[70] md:hidden">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`w-11 h-11 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-300 shadow-lg
            ${isMenuOpen
              ? 'border-teal-500 bg-teal-500 text-white'
              : 'border-teal-500 text-teal-500 bg-white dark:bg-surface-200 hover:bg-teal-500 hover:text-white'
            }`}
        >
          {isMenuOpen ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>
      </div>

      {/* Mobile: Full Screen Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-surface-200 shadow-2xl z-50 p-6 md:hidden overflow-y-auto"
            >
              <div className="flex flex-col gap-4 mt-16">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => { setActiveTab(link.name); setIsMenuOpen(false); }}
                    aria-label={`Navigate to ${link.label}`}
                    aria-current={activeTab === link.name ? 'page' : undefined}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl text-base font-bold transition-all duration-200
                      ${activeTab === link.name
                        ? 'text-white bg-teal-500 shadow-lg shadow-teal-500/30'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-surface-300 hover:text-teal-500 dark:hover:text-teal-500'
                      }`}
                  >
                    <link.icon size={22} />
                    <span>{link.label}</span>
                  </button>
                ))}

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex gap-4 justify-center">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${social.name} profile (opens in new tab)`}
                        className="p-3 rounded-full bg-gray-100 dark:bg-surface-300 text-gray-600 dark:text-gray-400 hover:bg-teal-500 hover:text-white dark:hover:bg-teal-500 transition-all duration-200"
                      >
                        <social.icon size={22} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-50 items-center gap-2 md:gap-4">
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 'auto' }}
              exit={{ opacity: 0, x: -20, width: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col gap-2 px-3 sm:px-4 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-white dark:bg-surface-200 shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)] border border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => setActiveTab(link.name)}
                  aria-current={activeTab === link.name ? 'page' : undefined}
                  className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap
                    ${activeTab === link.name
                      ? 'text-white bg-teal-500 shadow-lg shadow-teal-500/30'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-surface-300 hover:text-teal-500 dark:hover:text-teal-500'
                    }`}
                >
                  <link.icon size={16} className="sm:w-5 sm:h-5" />
                  <span>{link.label}</span>
                </button>
              ))}

              <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.name} profile (opens in new tab)`}
                    className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-teal-500 hover:text-white dark:hover:bg-teal-500 transition-all duration-200"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Collapse navigation menu"
                  className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-teal-500 hover:text-white dark:hover:bg-teal-500 transition-all duration-200 ml-auto"
                >
                  <HiChevronDoubleLeft size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!isMenuOpen && (
            <motion.aside
              key="icon-sidebar"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-4 sm:gap-6 md:gap-8 py-4 sm:py-6 md:py-8 px-2 sm:px-2.5 md:px-3 rounded-full bg-white dark:bg-surface-200 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-100 dark:border-gray-800"
            >
              <button
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={false}
                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-white flex items-center justify-center font-bold mb-2 sm:mb-3 md:mb-4 transition-all duration-300"
              >
                <HiMenu size={16} className="sm:w-5 sm:h-5 md:w-5 md:h-5" />
              </button>

              <div className="flex flex-col gap-2 sm:gap-3 md:gap-4 items-center">
                {navLinks.map((link) => (
                  <SimpleNavItem
                    key={link.name}
                    icon={link.icon}
                    label={link.label}
                    isActive={activeTab === link.name}
                    onClick={() => setActiveTab(link.name)}
                  />
                ))}
                <div className="w-full pt-2 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2">
                  {socialLinks.map((social) => (
                    <SimpleNavItem
                      key={social.name}
                      icon={social.icon}
                      label={social.name}
                      href={social.href}
                    />
                  ))}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default NavigationSidebar;
