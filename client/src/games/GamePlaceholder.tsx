import { motion } from 'framer-motion';

interface GamePlaceholderProps {
  title: string;
  emoji: string;
}

export default function GamePlaceholder({ title, emoji }: GamePlaceholderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col items-center justify-center gap-6 p-8 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-6xl"
      >
        {emoji}
      </motion.div>
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
        <p className="text-slate-600">Game coming soon...</p>
      </div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-slate-200 border-t-slate-400 rounded-full"
      />
    </motion.div>
  );
}
