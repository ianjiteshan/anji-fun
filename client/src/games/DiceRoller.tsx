import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export default function DiceRoller() {
  const [diceCount, setDiceCount] = useState(1);
  const [diceType, setDiceType] = useState(6);
  const [rolls, setRolls] = useState<number[]>([]);
  const [total, setTotal] = useState(0);
  const [history, setHistory] = useState<{ rolls: number[]; total: number }[]>([]);

  const diceTypes = [4, 6, 8, 10, 12, 20, 100];

  const handleRoll = () => {
    const newRolls: number[] = [];
    for (let i = 0; i < diceCount; i++) {
      newRolls.push(Math.floor(Math.random() * diceType) + 1);
    }
    const newTotal = newRolls.reduce((a, b) => a + b, 0);
    setRolls(newRolls);
    setTotal(newTotal);
    setHistory([{ rolls: newRolls, total: newTotal }, ...history.slice(0, 9)]);
  };

  const handleReset = () => {
    setDiceCount(1);
    setDiceType(6);
    setRolls([]);
    setTotal(0);
    setHistory([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-6 p-6"
    >
      {/* Controls */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-2">
            Number of Dice: {diceCount}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={diceCount}
            onChange={e => setDiceCount(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg accent-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-2">Dice Type</label>
          <div className="grid grid-cols-4 gap-2">
            {diceTypes.map(type => (
              <motion.button
                key={type}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setDiceType(type)}
                className={`py-2 rounded-lg font-bold transition-all ${
                  diceType === type
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                }`}
              >
                d{type}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Roll Display */}
      {rolls.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-indigo-100 to-purple-100 p-6 rounded-xl"
        >
          <div className="flex flex-wrap gap-3 mb-4">
            {rolls.map((roll, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: i * 0.1 }}
                className="w-12 h-12 flex items-center justify-center bg-white rounded-lg font-bold text-lg text-indigo-600 shadow-md"
              >
                {roll}
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-slate-600 text-sm">Total</p>
            <p className="text-4xl font-bold text-indigo-600">{total}</p>
          </div>
        </motion.div>
      )}

      {/* Roll Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleRoll}
        className="py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-lg transition-shadow"
      >
        🎲 Roll {diceCount}d{diceType}
      </motion.button>

      {/* History */}
      {history.length > 0 && (
        <div className="flex-1 overflow-auto">
          <h3 className="font-bold text-slate-800 mb-2">Roll History</h3>
          <div className="space-y-2">
            {history.map((item, i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 flex-wrap">
                    {item.rolls.map((roll, j) => (
                      <span key={j} className="px-2 py-1 bg-white rounded text-sm font-semibold text-indigo-600">
                        {roll}
                      </span>
                    ))}
                  </div>
                  <span className="font-bold text-slate-800">{item.total}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleReset}
        className="flex items-center justify-center gap-2 px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
      >
        <RotateCcw className="w-4 h-4" />
        Reset
      </motion.button>
    </motion.div>
  );
}
