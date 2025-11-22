import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const testSentences = [
  'The quick brown fox jumps over the lazy dog',
  'Typing speed is measured in words per minute',
  'Practice makes perfect in typing games',
  'Speed and accuracy are both important',
  'Keep your fingers on the home row',
];

export default function SpeedTest() {
  const [currentSentence, setCurrentSentence] = useState(testSentences[0]);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [testStarted, setTestStarted] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setIsRunning(false);
          calculateStats();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  const calculateStats = () => {
    const words = input.trim().split(/\s+/).length;
    const minutes = (60 - timeLeft) / 60;
    const calculatedWpm = Math.round(words / minutes) || 0;
    setWpm(calculatedWpm);

    let correct = 0;
    for (let i = 0; i < input.length; i++) {
      if (input[i] === currentSentence[i]) correct++;
    }
    const calculatedAccuracy = input.length > 0 ? Math.round((correct / input.length) * 100) : 100;
    setAccuracy(calculatedAccuracy);
  };

  const handleStart = () => {
    setTestStarted(true);
    setIsRunning(true);
    setInput('');
    setTimeLeft(60);
    setWpm(0);
    setAccuracy(100);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isRunning) return;
    setInput(e.target.value);
  };

  const handleReset = () => {
    setTestStarted(false);
    setIsRunning(false);
    setInput('');
    setTimeLeft(60);
    setWpm(0);
    setAccuracy(100);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-6 p-6"
    >
      {/* Timer */}
      <div className="text-center">
        <motion.div
          animate={{ scale: timeLeft < 10 ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 0.5, repeat: timeLeft < 10 ? Infinity : 0 }}
          className="text-5xl font-bold text-indigo-600"
        >
          {timeLeft}s
        </motion.div>
      </div>

      {/* Text to Type */}
      <div className="bg-slate-100 p-6 rounded-xl">
        <p className="text-lg text-slate-800 font-mono">
          {currentSentence.split('').map((char, i) => (
            <span
              key={i}
              className={`${
                i < input.length
                  ? input[i] === char
                    ? 'bg-green-200 text-green-900'
                    : 'bg-red-200 text-red-900'
                  : 'text-slate-600'
              }`}
            >
              {char}
            </span>
          ))}
        </p>
      </div>

      {/* Input */}
      <input
        type="text"
        value={input}
        onChange={handleInputChange}
        placeholder="Start typing here..."
        disabled={!isRunning}
        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 font-mono"
        autoFocus
      />

      {/* Stats */}
      {testStarted && (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <p className="text-slate-600 text-sm">WPM</p>
            <p className="text-3xl font-bold text-blue-600">{wpm}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg text-center">
            <p className="text-slate-600 text-sm">Accuracy</p>
            <p className="text-3xl font-bold text-green-600">{accuracy}%</p>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-2">
        {!testStarted ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
          >
            Start Test
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
