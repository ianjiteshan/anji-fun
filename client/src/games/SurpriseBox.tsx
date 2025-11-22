import { useState } from 'react';
import { motion } from 'framer-motion';

const surprises = [
  { emoji: '🎉', text: 'Congratulations!' },
  { emoji: '🎊', text: 'You won!' },
  { emoji: '🌟', text: 'You are awesome!' },
  { emoji: '💎', text: 'Precious moment!' },
  { emoji: '🚀', text: 'To the moon!' },
  { emoji: '🎈', text: 'Party time!' },
  { emoji: '🏆', text: 'Champion!' },
  { emoji: '✨', text: 'Magic!' },
  { emoji: '🎯', text: 'Bullseye!' },
  { emoji: '💫', text: 'Stellar!' },
];

export default function SurpriseBox() {
  const [isOpened, setIsOpened] = useState(false);
  const [surprise, setSurprise] = useState<typeof surprises[0] | null>(null);
  const [clickCount, setClickCount] = useState(0);

  const handleOpen = () => {
    const randomSurprise = surprises[Math.floor(Math.random() * surprises.length)];
    setSurprise(randomSurprise);
    setIsOpened(true);
    setClickCount(c => c + 1);
  };

  const handleReset = () => {
    setIsOpened(false);
    setSurprise(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col items-center justify-center gap-8 p-8"
    >
      {/* Box */}
      <motion.div
        animate={{
          rotateX: isOpened ? 90 : 0,
          rotateY: isOpened ? 0 : 0,
        }}
        transition={{ duration: 0.6 }}
        className="perspective"
      >
        <motion.button
          whileHover={!isOpened ? { scale: 1.05 } : {}}
          whileTap={!isOpened ? { scale: 0.95 } : {}}
          onClick={handleOpen}
          disabled={isOpened}
          className={`w-48 h-48 rounded-2xl font-bold text-2xl transition-all ${
            isOpened
              ? 'bg-gradient-to-br from-slate-100 to-slate-200'
              : 'bg-gradient-to-br from-yellow-300 to-orange-400 hover:shadow-2xl cursor-pointer'
          }`}
        >
          {!isOpened && '🎁'}
          {isOpened && surprise && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 10, stiffness: 100 }}
              className="text-6xl"
            >
              {surprise.emoji}
            </motion.div>
          )}
        </motion.button>
      </motion.div>

      {/* Message */}
      {isOpened && surprise && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-3xl font-bold text-slate-800">{surprise.text}</p>
          <p className="text-slate-600 mt-2">Opened {clickCount} time{clickCount !== 1 ? 's' : ''}</p>
        </motion.div>
      )}

      {/* Reset Button */}
      {isOpened && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-bold hover:shadow-lg transition-shadow"
        >
          Open Again
        </motion.button>
      )}

      {/* Instructions */}
      {!isOpened && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-slate-600 text-center"
        >
          Click the box to reveal a surprise!
        </motion.p>
      )}
    </motion.div>
  );
}
