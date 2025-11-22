import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Game } from '@/data/games';
import { Suspense, lazy, useEffect, useState } from 'react';
import GamePlaceholder from '@/games/GamePlaceholder';

interface GameModalProps {
  game: Game | null;
  isOpen: boolean;
  onClose: () => void;
  soundEnabled?: boolean;
}

function GameContent({ game }: { game: Game }) {
  const [GameComponent, setGameComponent] = useState<any>(null);

  useEffect(() => {
    game.component().then((module) => {
      setGameComponent(() => module.default);
    });
  }, [game]);

  if (!GameComponent) {
    return <GamePlaceholder title={game.title} emoji={game.emoji} />;
  }

  return (
    <div className="w-full h-full">
      <GameComponent />
    </div>
  );
}

export default function GameModal({ game, isOpen, onClose }: GameModalProps) {
  if (!game) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90vw] md:max-w-4xl md:h-[85vh] z-50 bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col border-4 border-white/50"
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${game.color} p-6 md:p-8 flex items-center justify-between`}>
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-5xl"
                >
                  {game.emoji}
                </motion.div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                    {game.title}
                  </h2>
                  <p className="text-slate-700 text-sm md:text-base">
                    {game.description}
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-slate-800" />
              </motion.button>
            </div>

            {/* Game Canvas */}
            <div className="flex-1 overflow-auto p-6 md:p-8 bg-gradient-to-br from-slate-50 to-slate-100">
              <Suspense fallback={<GamePlaceholder title={game.title} emoji={game.emoji} />}>
                <GameContent game={game} />
              </Suspense>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 p-4 md:p-6 bg-white flex justify-between items-center">
              <span className="text-xs md:text-sm text-slate-600">
                🎮 Game
              </span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="px-4 py-2 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
