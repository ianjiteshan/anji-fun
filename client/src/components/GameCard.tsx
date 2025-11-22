import { motion } from 'framer-motion';
import { Game } from '@/data/games';

interface GameCardProps {
  game: Game;
  index: number;
  onClick: () => void;
}

export default function GameCard({ game, index, onClick }: GameCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative h-40 rounded-3xl overflow-hidden bg-gradient-to-br ${game.color} p-6 text-left shadow-xl hover:shadow-2xl transition-all duration-300 group border-4 border-white/40 backdrop-blur-sm`}
    >
      {/* Animated background gradient overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <motion.div
            className="text-4xl mb-2 inline-block"
            animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {game.emoji}
          </motion.div>
          <h3 className="text-lg font-bold text-slate-800 leading-tight">
            {game.title}
          </h3>
        </div>
        <p className="text-sm text-slate-700 line-clamp-2">
          {game.description}
        </p>
      </div>

      {/* Corner badge */}
      <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-semibold text-slate-700">
        Play
      </div>
    </motion.button>
  );
}
