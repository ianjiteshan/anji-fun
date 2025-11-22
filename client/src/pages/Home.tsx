import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { games, Game } from '@/data/games';
import GameCard from '@/components/GameCard';
import GameModal from '@/components/GameModal';
import AboutModal from '@/components/AboutModal';
import AnjiLogo from '@/components/AnjiLogo';
import MinimalPlant from '@/components/MinimalPlant';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';

export default function Home() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  const handleGameClick = (game: Game) => {
    setSelectedGame(game);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedGame(null), 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header with Cursor-Tracking Face */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-30 backdrop-blur-md bg-white/90 border-b-4 border-slate-200/50 shadow-lg"
      >
        <div className="container py-6 flex items-center justify-between">
          {/* Anji.fun Logo with Animated Face */}
          <AnjiLogo />

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSoundEnabled(!isSoundEnabled)}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              title={isSoundEnabled ? 'Mute' : 'Unmute'}
            >
              {isSoundEnabled ? (
                <Volume2 className="w-5 h-5 text-slate-700" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-700" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAboutOpen(true)}
              className="hidden md:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full font-bold hover:shadow-xl transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              About
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Minimal Plant */}
      <MinimalPlant />

      {/* Main Content */}
      <main className="container py-12 md:py-16">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-black text-slate-800 mb-4 drop-shadow-lg">
            Play. Create. Explore.
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A collection of fun, interactive games and toys. Click any card to start playing!
          </p>
        </motion.section>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, index) => (
            <GameCard
              key={game.id}
              game={game}
              index={index}
              onClick={() => handleGameClick(game)}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="border-t border-slate-200/50 bg-white/50 backdrop-blur-sm mt-20"
      >
        <div className="container py-8 text-center">
          <p className="text-slate-600 mb-2">
            Made by <span className="font-semibold text-slate-800">Anjitesh</span> with{' '}
            <span className="text-red-500">❤️</span> and curiosity
          </p>
          <p className="text-sm text-slate-500">
            Inspired by neal.fun
          </p>
        </div>
      </motion.footer>

      {/* Game Modal */}
      <GameModal
        game={selectedGame}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        soundEnabled={isSoundEnabled}
      />

      {/* About Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />
    </div>
  );
}
