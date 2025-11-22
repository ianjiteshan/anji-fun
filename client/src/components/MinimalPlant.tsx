import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function MinimalPlant() {
  const [waterCount, setWaterCount] = useState(0);
  const [lastWaterDate, setLastWaterDate] = useState<string>('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  // Load water count from localStorage on mount
  useEffect(() => {
    const today = new Date().toDateString();
    const savedData = localStorage.getItem('plant_water_data');

    if (savedData) {
      const { date, count } = JSON.parse(savedData);
      if (date === today) {
        setWaterCount(count);
        setLastWaterDate(date);
      } else {
        // Reset for new day
        localStorage.setItem('plant_water_data', JSON.stringify({ date: today, count: 0 }));
        setWaterCount(0);
        setLastWaterDate(today);
      }
    } else {
      localStorage.setItem('plant_water_data', JSON.stringify({ date: today, count: 0 }));
      setLastWaterDate(today);
    }
  }, []);

  const handleWater = () => {
    const today = new Date().toDateString();
    const newCount = waterCount + 1;
    setWaterCount(newCount);
    setLastWaterDate(today);
    setIsAnimating(true);

    // Save to localStorage
    localStorage.setItem('plant_water_data', JSON.stringify({ date: today, count: newCount }));

    // Reset animation
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="fixed bottom-8 right-8 flex flex-col items-center gap-2"
      onMouseEnter={() => setShowLabel(true)}
      onMouseLeave={() => setShowLabel(false)}
    >
      {/* Water count label - appears on hover */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showLabel ? 1 : 0, y: showLabel ? 0 : 10 }}
        transition={{ duration: 0.2 }}
        className="text-center pointer-events-none"
      >
        <p className="text-xs text-slate-500 font-medium">Watered today</p>
        <motion.p
          key={waterCount}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-lg font-bold text-green-600"
        >
          {waterCount}
        </motion.p>
      </motion.div>

      {/* Plant - clickable */}
      <motion.button
        onClick={handleWater}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        animate={isAnimating ? { y: [-3, 3, -3] } : {}}
        transition={{ duration: 0.6 }}
        className="relative w-16 h-16 cursor-pointer focus:outline-none hover:drop-shadow-lg transition-all"
        title="Click to water the plant"
      >
        <svg
          viewBox="0 0 100 120"
          className="w-full h-full drop-shadow-md"
          style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.12))' }}
        >
          {/* Pot */}
          <path
            d="M 25 70 L 20 100 Q 20 110 30 110 L 70 110 Q 80 110 80 100 L 75 70 Z"
            fill="#A0826D"
            stroke="#5D4E37"
            strokeWidth="2"
          />

          {/* Pot rim */}
          <ellipse cx="50" cy="70" rx="25" ry="8" fill="#B8956A" stroke="#5D4E37" strokeWidth="2" />

          {/* Soil */}
          <ellipse cx="50" cy="72" rx="23" ry="6" fill="#8B7355" />

          {/* Main stem */}
          <path
            d="M 50 72 Q 48 50 45 30"
            stroke="#2D5016"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          {/* Left branch */}
          <path
            d="M 48 50 Q 35 45 25 40"
            stroke="#2D5016"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          {/* Right branch */}
          <path
            d="M 50 40 Q 65 35 75 32"
            stroke="#2D5016"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          {/* Leaves - Left side */}
          <ellipse cx="30" cy="42" rx="8" ry="12" fill="#4CAF50" transform="rotate(-30 30 42)" />
          <ellipse cx="25" cy="55" rx="7" ry="11" fill="#66BB6A" transform="rotate(-45 25 55)" />

          {/* Leaves - Right side */}
          <ellipse cx="70" cy="38" rx="8" ry="12" fill="#4CAF50" transform="rotate(30 70 38)" />
          <ellipse cx="75" cy="50" rx="7" ry="11" fill="#66BB6A" transform="rotate(45 75 50)" />

          {/* Top leaves */}
          <ellipse cx="45" cy="25" rx="6" ry="10" fill="#81C784" transform="rotate(-20 45 25)" />
          <ellipse cx="55" cy="22" rx="6" ry="10" fill="#81C784" transform="rotate(20 55 22)" />

          {/* Water droplets animation */}
          {isAnimating && (
            <>
              <motion.circle
                cx="48"
                cy="15"
                r="2"
                fill="#4FC3F7"
                opacity="0.8"
                animate={{ y: [0, 15] }}
                transition={{ duration: 0.6 }}
              />
              <motion.circle
                cx="52"
                cy="18"
                r="2"
                fill="#4FC3F7"
                opacity="0.8"
                animate={{ y: [0, 15] }}
                transition={{ duration: 0.6, delay: 0.1 }}
              />
            </>
          )}
        </svg>
      </motion.button>
    </motion.div>
  );
}
