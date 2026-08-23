import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const socialLinks = [
    { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    // { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
    // { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
];

const SocialLinks = ({ size = 24, className = '' }) => {
    return (
        <div className={`flex items-center gap-4 ${className}`}>
            {socialLinks.map((social, index) => (
                <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 -m-1 inline-flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400
                     transition-colors duration-200"
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    aria-label={social.label}
                >
                    <social.icon size={size} />
                </motion.a>
            ))}
        </div>
    );
};

export default SocialLinks;
