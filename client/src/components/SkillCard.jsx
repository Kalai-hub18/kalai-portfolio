import { motion } from 'framer-motion';

const SkillCard = ({ skill, index }) => {
  const IconComponent = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -4 }}
      className="card text-center p-3 sm:p-5 group"
      role="listitem"
    >
      <div
        className="w-14 h-14 mx-auto mb-3 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
        style={{ backgroundColor: skill.color ? `${skill.color}20` : '#14b8a620' }}
      >
        {IconComponent
          ? <IconComponent size={28} style={{ color: skill.color || '#14b8a6' }} />
          : <span className="text-3xl">{skill.icon}</span>
        }
      </div>
      <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
        {skill.name}
      </h3>
      <div
        className="w-full bg-gray-100 dark:bg-surface-200 rounded-full h-1.5 mb-1.5"
        role="progressbar"
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency: ${skill.level}%`}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + index * 0.05, duration: 0.8, ease: 'easeOut' }}
          className="bg-teal-500 h-1.5 rounded-full"
        />
      </div>
      <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{skill.level}%</span>
    </motion.div>
  );
};

export default SkillCard;
