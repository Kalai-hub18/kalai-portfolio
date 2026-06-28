import { motion } from 'framer-motion';
import SocialLinks from '../components/SocialLinks';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 dark:bg-surface-300 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <a href="#home" className="text-2xl font-bold font-display gradient-text">
                            Portfolio
                        </a>
                        <p className="text-gray-400 mt-2 text-sm">
                            Building digital experiences with passion and precision.
                        </p>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex flex-wrap justify-center gap-6"
                    >
                        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                            >
                                {link}
                            </a>
                        ))}
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex justify-center md:justify-end"
                    >
                        <SocialLinks size={20} />
                    </motion.div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        © {currentYear} Portfolio. All rights reserved. Built with{' '}
                        <span className="text-red-500">♥</span> using React & Tailwind CSS.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
