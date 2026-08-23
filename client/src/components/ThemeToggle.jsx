import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiSun, HiMoon } from 'react-icons/hi';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') return true;
      if (savedTheme === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    const rootElement = document.getElementById('root');

    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      root.style.setProperty('--bg-primary', '#11111b');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('color-scheme', 'dark');
      root.style.backgroundColor = '#11111b';
      document.body.style.backgroundColor = '#11111b';
      document.body.style.color = '#ffffff';
      if (rootElement) rootElement.style.backgroundColor = '#11111b';
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      root.style.setProperty('--bg-primary', '#f8f9fa');
      root.style.setProperty('--text-primary', '#111827');
      root.style.setProperty('color-scheme', 'light');
      root.style.backgroundColor = '#f8f9fa';
      document.body.style.backgroundColor = '#f8f9fa';
      document.body.style.color = '#111827';
      if (rootElement) rootElement.style.backgroundColor = '#f8f9fa';
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <motion.button
      onClick={() => setIsDark(prev => !prev)}
      className="p-3 min-[1000px]:p-2 rounded-full bg-gray-100 dark:bg-surface-100 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-surface-200 transition-colors duration-200"
      whileTap={{ scale: 0.95 }}
      whileHover={{ rotate: 15 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <HiSun size={20} /> : <HiMoon size={20} />}
    </motion.button>
  );
};

export default ThemeToggle;
