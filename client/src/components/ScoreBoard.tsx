import { motion } from 'framer-motion';
import { getGameScores, formatScore, formatDate, resetGameScores } from '@/lib/scoreManager';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

interface ScoreBoardProps {
  gameId: string;
  gameName: string;
}

export default function ScoreBoard({ gameId, gameName }: ScoreBoardProps) {
  const [scores, setScores] = useState(getGameScores(gameId));
  const [showConfirm, setShowConfirm] = useState(false);

  const handleReset = () => {
    if (resetGameScores(gameId)) {
      setScores([]);
      setShowConfirm(false);
    }
  };

  if (scores.length === 0) {
    return (
      <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl p-6 text-center">
        <p className="text-slate-600 font-medium">No scores yet. Be the first to play!</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-800">Top Scores</h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowConfirm(true)}
          className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
          title="Reset scores"
        >
          <Trash2 className="w-4 h-4" />
        </motion.button>
      </div>

      <div className="space-y-2">
        {scores.map((score, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center justify-between bg-white rounded-lg p-3 border border-slate-200"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-indigo-600 w-6 text-center">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold text-slate-800">
                  {score.playerName || 'Player'}
                </p>
                <p className="text-xs text-slate-500">
                  {formatDate(score.date)}
                </p>
              </div>
            </div>
            <span className="text-lg font-bold text-slate-800">
              {formatScore(score.value)}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Reset Confirmation */}
      {showConfirm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowConfirm(false)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 max-w-sm w-full"
          >
            <h4 className="text-lg font-bold text-slate-800 mb-2">
              Reset Scores?
            </h4>
            <p className="text-slate-600 mb-6">
              This will permanently delete all scores for {gameName}. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 bg-slate-200 text-slate-800 rounded-lg font-semibold hover:bg-slate-300 transition-colors"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleReset}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
              >
                Reset
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
