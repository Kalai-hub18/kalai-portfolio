import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiHome, HiUser, HiCode, HiFolder, HiMail } from 'react-icons/hi';
import ThemeToggle from './ThemeToggle';
import SocialLinks from './SocialLinks';

const navLinks = [
    { name: 'Home', href: '#home', icon: HiHome },
    { name: 'About', href: '#about', icon: HiUser },
    { name: 'Skills', href: '#skills', icon: HiCode },
    { name: 'Projects', href: '#projects', icon: HiFolder },
    { name: 'Contact', href: '#contact', icon: HiMail },
];

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-4 left-4 z-50 lg:hidden p-3 rounded-xl bg-white dark:bg-surface-100 shadow-lg 
                   text-gray-700 dark:text-gray-300"
            >
                {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <motion.aside
                        initial={{ x: -280 }}
                        animate={{ x: 0 }}
                        exit={{ x: -280 }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed top-0 left-0 h-full w-[280px] bg-white dark:bg-surface-200 z-50 
                       shadow-2xl overflow-y-auto border-r border-gray-100 dark:border-gray-800 lg:hidden"
                    >
                        <div className="min-h-full flex flex-col p-6">
                            {/* Profile Section */}
                            <div className="text-center mb-8 pt-8">
                                {/* Profile Image */}
                                <div className="relative w-24 h-24 mx-auto mb-4">
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full 
                                blur-lg opacity-40 animate-glow" />
                                    <img
                                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
                                        alt="Profile"
                                        className="relative w-full h-full rounded-full object-cover border-4 border-white dark:border-surface-100 
                             shadow-xl"
                                    />
                                </div>

                                {/* Name & Title */}
                                <h2 className="text-lg font-bold font-display text-gray-900 dark:text-white mb-1">
                                    John Doe
                                </h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                                    Full-Stack Developer
                                </p>

                                {/* Social Links */}
                                <SocialLinks size={16} className="justify-center" />
                            </div>

                            {/* Navigation Links */}
                            <nav className="flex-1">
                                <ul className="space-y-1">
                                    {navLinks.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                onClick={() => setIsOpen(false)}
                                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 
                                 hover:bg-primary-500/10 hover:text-primary-600 dark:hover:text-primary-400
                                 font-medium transition-all duration-200 group"
                                            >
                                                <link.icon size={20} className="group-hover:scale-110 transition-transform" />
                                                <span>{link.name}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            {/* Bottom Section */}
                            <div className="pt-6 border-t border-gray-100 dark:border-gray-800 mt-auto">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-sm text-gray-500 dark:text-gray-400">Theme</span>
                                    <ThemeToggle />
                                </div>
                                <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
                                    © 2024 Portfolio
                                </p>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Desktop Sidebar - Always visible */}
            <aside
                className="hidden lg:block fixed top-0 left-0 h-screen w-[280px] bg-white dark:bg-surface-200 z-40 
                   shadow-xl border-r border-gray-100 dark:border-gray-800 overflow-y-auto"
            >
                <div className="min-h-full flex flex-col p-6">
                    {/* Profile Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center mb-8"
                    >
                        {/* Profile Image */}
                        <div className="relative w-28 h-28 mx-auto mb-4">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full 
                            blur-lg opacity-40 animate-glow" />
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
                                alt="Profile"
                                className="relative w-full h-full rounded-full object-cover border-4 border-white dark:border-surface-100 
                         shadow-xl"
                            />
                        </div>

                        {/* Name & Title */}
                        <h2 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-1">
                            John Doe
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                            Full-Stack Developer
                        </p>

                        {/* Social Links */}
                        <SocialLinks size={18} className="justify-center" />
                    </motion.div>

                    {/* Navigation Links */}
                    <nav className="flex-1">
                        <ul className="space-y-1">
                            {navLinks.map((link, index) => (
                                <motion.li
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                >
                                    <a
                                        href={link.href}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 
                             hover:bg-primary-500/10 hover:text-primary-600 dark:hover:text-primary-400
                             font-medium transition-all duration-200 group"
                                    >
                                        <link.icon size={20} className="group-hover:scale-110 transition-transform" />
                                        <span>{link.name}</span>
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </nav>

                    {/* Bottom Section */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="pt-6 border-t border-gray-100 dark:border-gray-800 mt-auto"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm text-gray-500 dark:text-gray-400">Theme</span>
                            <ThemeToggle />
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
                            © 2024 Portfolio
                        </p>
                    </motion.div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
