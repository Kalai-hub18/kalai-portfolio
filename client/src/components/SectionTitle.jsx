import { motion } from 'framer-motion';

const SectionTitle = ({ title, subtitle }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
        >
            <h2 className="text-3xl md:text-3xl font-black font-display text-gray-900 dark:text-white mb-4 tracking-tight uppercase">
                {title}
            </h2>
            {subtitle && (
                <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
};

export default SectionTitle;
