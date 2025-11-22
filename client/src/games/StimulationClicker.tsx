import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, TrendingUp } from 'lucide-react';

interface Upgrade {
  id: string;
  name: string;
  cost: number;
  owned: number;
  perSecond: number;
  emoji: string;
}

export default function StimulationClicker() {
  const [points, setPoints] = useState(0);
  const [perSecond, setPerSecond] = useState(0);
  const [upgrades, setUpgrades] = useState<Upgrade[]>([
    { id: 'cursor', name: 'Cursor', cost: 10, owned: 0, perSecond: 0.1, emoji: '🖱️' },
    { id: 'grandma', name: 'Grandma', cost: 100, owned: 0, perSecond: 1, emoji: '👵' },
    { id: 'farm', name: 'Farm', cost: 1000, owned: 0, perSecond: 10, emoji: '🚜' },
    { id: 'bank', name: 'Bank', cost: 10000, owned: 0, perSecond: 100, emoji: '🏦' },
    { id: 'wizard', name: 'Wizard', cost: 100000, owned: 0, perSecond: 1000, emoji: '🧙' },
  ]);

  const handleClick = () => {
    setPoints(p => p + 1);
  };

  const handleBuyUpgrade = (upgradeId: string) => {
    const upgrade = upgrades.find(u => u.id === upgradeId);
    if (!upgrade || points < upgrade.cost) return;

    setPoints(p => p - upgrade.cost);
    setPerSecond(ps => ps + upgrade.perSecond);
    setUpgrades(upgrades.map(u =>
      u.id === upgradeId ? { ...u, owned: u.owned + 1 } : u
    ));
  };

  const handleReset = () => {
    setPoints(0);
    setPerSecond(0);
    setUpgrades(upgrades.map(u => ({ ...u, owned: 0 })));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-6 p-6"
    >
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-yellow-100 to-orange-100 p-4 rounded-xl">
          <p className="text-slate-600 text-sm">Points</p>
          <p className="text-4xl font-bold text-orange-600">{Math.floor(points)}</p>
        </div>
        <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-4 rounded-xl flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <div>
            <p className="text-slate-600 text-sm">Per Second</p>
            <p className="text-2xl font-bold text-green-600">{perSecond.toFixed(1)}</p>
          </div>
        </div>
      </div>

      {/* Big Click Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className="py-12 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl font-bold text-3xl hover:shadow-2xl transition-shadow"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.3 }}
        >
          Click Me! 🎯
        </motion.div>
      </motion.button>

      {/* Upgrades */}
      <div className="flex-1 overflow-auto">
        <h3 className="font-bold text-slate-800 mb-3">Upgrades</h3>
        <div className="space-y-2">
          {upgrades.map(upgrade => (
            <motion.button
              key={upgrade.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleBuyUpgrade(upgrade.id)}
              disabled={points < upgrade.cost}
              className={`w-full p-3 rounded-lg transition-all flex items-center justify-between ${
                points >= upgrade.cost
                  ? 'bg-slate-100 hover:bg-slate-200 cursor-pointer'
                  : 'bg-slate-50 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{upgrade.emoji}</span>
                <div className="text-left">
                  <p className="font-semibold text-slate-800">{upgrade.name}</p>
                  <p className="text-xs text-slate-600">+{upgrade.perSecond}/sec</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-800">{upgrade.cost}</p>
                <p className="text-xs text-slate-600">Own: {upgrade.owned}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleReset}
        className="flex items-center justify-center gap-2 px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
      >
        <RotateCcw className="w-4 h-4" />
        Reset Game
      </motion.button>
    </motion.div>
  );
}
