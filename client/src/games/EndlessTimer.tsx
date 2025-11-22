import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export default function EndlessTimer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTime(t => t + 1);
    }, 10);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStop = () => {
    if (!isRunning) return;

    setIsRunning(false);
    const remainder = time % 100;
    const accuracy = 100 - Math.abs(remainder - 50);

    setScore(Math.max(0, Math.round(accuracy)));

    if (accuracy > 95) {
      setMessage('🎉 Perfect!');
    } else if (accuracy > 80) {
      setMessage('😊 Great!');
    } else if (accuracy > 60) {
      setMessage('👍 Good!');
    } else {
      setMessage('😅 Try again!');
    }
  };

  const handleReset = () => {
    setTime(0);
    setIsRunning(true);
    setScore(0);
    setMessage('');
  };

  const seconds = Math.floor(time / 100);
  const milliseconds = time % 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col items-center justify-center gap-8 p-8"
    >
      {/* Timer Display */}
      <motion.div
        animate={{ scale: isRunning ? [1, 1.02, 1] : 1 }}
        transition={{ duration: 0.5, repeat: isRunning ? Infinity : 0 }}
        className="text-center"
      >
        <div className="text-7xl md:text-8xl font-bold text-slate-800 font-mono">
          {seconds}.{String(milliseconds).padStart(2, '0')}
        </div>
        <p className="text-slate-600 text-lg mt-2">Try to stop at exactly 5.00 seconds</p>
      </motion.div>

      {/* Message */}
      {message && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl"
        >
          {message}
        </motion.div>
      )}

      {/* Score */}
      {!isRunning && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-slate-600 text-lg">Accuracy</p>
          <div className="text-5xl font-bold text-indigo-600">{score}%</div>
        </motion.div>
      )}

      {/* Buttons */}
      <div className="flex gap-4">
        {isRunning ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStop}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-lg hover:shadow-lg transition-shadow"
          >
            STOP
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-bold text-lg hover:shadow-lg transition-shadow"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
