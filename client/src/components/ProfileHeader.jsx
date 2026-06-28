import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail } from 'react-icons/hi';
import profileImage from '../assets/profile.jpg';
import StatusBadge from './StatusBadge';

const ProfileHeader = ({ setActiveTab }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-full flex justify-center py-4 relative z-[60]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        role="img"
        aria-label="Profile card for Kalaiselvi K"
        className="relative w-full max-w-[280px] sm:max-w-[300px] md:max-w-[320px] aspect-[3/4] rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl group border-4 sm:border-[6px] border-white dark:border-surface-100"
      >
        {/* Image or Fallback */}
        {!imgError ? (
          <img
            src={profileImage}
            alt="Kalaiselvi K — Full Stack Developer"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900 to-surface-300 flex items-center justify-center">
            <span className="text-6xl font-black text-white opacity-60">KK</span>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-90" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 w-full p-6 text-center flex flex-col items-center">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold text-white font-display mb-1"
          >
            Kalaiselvi K
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 font-medium tracking-widest uppercase text-[10px] mb-3"
          >
            Full Stack Developer
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mb-4"
          >
            <StatusBadge />
          </motion.div>

          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            onClick={() => setActiveTab && setActiveTab('Contact')}
            className="w-full py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-bold transition-colors shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 text-sm"
          >
            <HiMail className="text-base" /> Hire Me
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileHeader;
