import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

type Choice = 'rock' | 'paper' | 'scissors' | null;

interface GameResult {
  playerChoice: Choice;
  computerChoice: Choice;
  result: 'win' | 'lose' | 'draw';
}

export default function RockPaperScissors() {
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [gameHistory, setGameHistory] = useState<GameResult[]>([]);

  const choices: Choice[] = ['rock', 'paper', 'scissors'];
  const emojis = { rock: '🪨', paper: '📄', scissors: '✂️' };

  const getComputerChoice = (): Choice => {
    return choices[Math.floor(Math.random() * choices.length)];
  };

  const determineWinner = (player: Choice, computer: Choice): 'win' | 'lose' | 'draw' => {
    if (player === computer) return 'draw';
    if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      return 'win';
    }
    return 'lose';
  };

  const handlePlay = (playerChoice: Choice) => {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);

    const newResult = { playerChoice, computerChoice, result };
    setGameResult(newResult);
    setGameHistory([newResult, ...gameHistory]);

    if (result === 'win') {
      setPlayerScore(s => s + 1);
    } else if (result === 'lose') {
      setComputerScore(s => s + 1);
    }
  };

  const handleReset = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setGameResult(null);
    setGameHistory([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-6 p-6"
    >
      {/* Scores */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 p-4 rounded-xl text-center">
          <p className="text-slate-600 text-sm">You</p>
          <p className="text-4xl font-bold text-blue-600">{playerScore}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-xl text-center">
          <p className="text-slate-600 text-sm">Computer</p>
          <p className="text-4xl font-bold text-red-600">{computerScore}</p>
        </div>
      </div>

      {/* Last Result */}
      {gameResult && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`p-4 rounded-xl text-center ${
            gameResult.result === 'win'
              ? 'bg-green-100 border-2 border-green-500'
              : gameResult.result === 'lose'
              ? 'bg-red-100 border-2 border-red-500'
              : 'bg-yellow-100 border-2 border-yellow-500'
          }`}
        >
          <p className="text-2xl font-bold mb-2">
            {gameResult.result === 'win' ? '🎉 You Won!' : gameResult.result === 'lose' ? '😢 You Lost!' : '🤝 Draw!'}
          </p>
          <div className="flex items-center justify-center gap-8 text-4xl">
            <span>{emojis[gameResult.playerChoice!]}</span>
            <span>vs</span>
            <span>{emojis[gameResult.computerChoice!]}</span>
          </div>
        </motion.div>
      )}

      {/* Choices */}
      <div className="flex gap-3 justify-center">
        {choices.filter(c => c !== null).map(choice => (
          <motion.button
            key={choice}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handlePlay(choice)}
            className="flex flex-col items-center gap-2 p-4 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            <span className="text-4xl">{choice && emojis[choice]}</span>
            <span className="font-semibold text-slate-800 capitalize">{choice}</span>
          </motion.button>
        ))}
      </div>

      {/* History */}
      {gameHistory.length > 0 && (
        <div className="flex-1 overflow-auto">
          <h3 className="font-bold text-slate-800 mb-2">Recent Plays</h3>
          <div className="space-y-2">
            {gameHistory.slice(0, 5).map((game, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                <span className="text-lg">{game.playerChoice && emojis[game.playerChoice]}</span>
                <span className={`font-bold ${game.result === 'win' ? 'text-green-600' : game.result === 'lose' ? 'text-red-600' : 'text-yellow-600'}`}>
                  {game.result.toUpperCase()}
                </span>
                <span className="text-lg">{game.computerChoice && emojis[game.computerChoice]}</span>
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
