import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const emojis = ['🎮', '🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🎺'];

export default function MemoryMatch() {
  const [cards, setCards] = useState<Array<{ id: number; emoji: string; flipped: boolean; matched: boolean }>>([]);
  const [moves, setMoves] = useState(0);
  const [matched, setMatched] = useState(0);
  const [flipped, setFlipped] = useState<number[]>([]);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, id) => ({ id, emoji, flipped: false, matched: false }));
    setCards(shuffled);
    setMoves(0);
    setMatched(0);
    setFlipped([]);
  };

  const handleCardClick = (id: number) => {
    if (flipped.includes(id) || cards[id].matched || flipped.length === 2) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);

      if (cards[newFlipped[0]].emoji === cards[newFlipped[1]].emoji) {
        setCards(prev =>
          prev.map(card =>
            newFlipped.includes(card.id) ? { ...card, matched: true } : card
          )
        );
        setMatched(m => m + 1);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 600);
      }
    }
  };

  const isWon = matched === emojis.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-6 p-8"
    >
      {/* Stats */}
      <div className="flex justify-between items-center">
        <div className="text-center">
          <p className="text-slate-600 text-sm">Moves</p>
          <p className="text-3xl font-bold text-indigo-600">{moves}</p>
        </div>
        <div className="text-center">
          <p className="text-slate-600 text-sm">Matched</p>
          <p className="text-3xl font-bold text-green-600">{matched}/{emojis.length}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={initializeGame}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </motion.button>
      </div>

      {/* Cards Grid */}
      <div className="flex-1 flex items-center justify-center">
        <div className="grid grid-cols-4 gap-3">
          {cards.map(card => (
            <motion.button
              key={card.id}
              whileHover={!card.matched ? { scale: 1.05 } : {}}
              whileTap={!card.matched ? { scale: 0.95 } : {}}
              onClick={() => handleCardClick(card.id)}
              className={`w-20 h-20 rounded-xl font-bold text-3xl transition-all ${
                card.matched
                  ? 'bg-green-200 cursor-default'
                  : 'bg-gradient-to-br from-indigo-400 to-purple-400 hover:shadow-lg cursor-pointer'
              }`}
            >
              {flipped.includes(card.id) || card.matched ? card.emoji : '?'}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Win Message */}
      {isWon && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-4 bg-green-100 border-2 border-green-500 rounded-xl"
        >
          <p className="text-2xl font-bold text-green-700">🎉 You Won!</p>
          <p className="text-green-600">Completed in {moves} moves</p>
        </motion.div>
      )}
    </motion.div>
  );
}
