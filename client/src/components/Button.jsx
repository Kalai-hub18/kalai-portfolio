import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', href, onClick, className = '' }) => {
    const baseStyles = variant === 'primary' ? 'btn-primary' : 'btn-secondary';

    const MotionComponent = href ? motion.a : motion.button;

    return (
        <MotionComponent
            href={href}
            onClick={onClick}
            className={`${baseStyles} inline-flex items-center justify-center gap-2 ${className}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </MotionComponent>
    );
};

export default Button;
