import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function BounceBall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [balls, setBalls] = useState<Ball[]>([]);
  const [ballCount, setBallCount] = useState(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let currentBalls = balls.length > 0 ? [...balls] : [{ x: 200, y: 100, vx: 3, vy: 2 }];

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw balls
      currentBalls.forEach(ball => {
        ball.vy += 0.3; // gravity
        ball.x += ball.vx;
        ball.y += ball.vy;

        // Bounce off walls
        if (ball.x < 10) {
          ball.x = 10;
          ball.vx *= -0.85;
        }
        if (ball.x > canvas.width - 10) {
          ball.x = canvas.width - 10;
          ball.vx *= -0.85;
        }
        if (ball.y < 10) {
          ball.y = 10;
          ball.vy *= -0.85;
        }
        if (ball.y > canvas.height - 10) {
          ball.y = canvas.height - 10;
          ball.vy *= -0.85;
        }

        // Friction
        ball.vx *= 0.995;
        ball.vy *= 0.995;

        // Draw ball
        ctx.fillStyle = '#4ECDC4';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, 10, 0, Math.PI * 2);
        ctx.fill();

        // Draw glow
        ctx.strokeStyle = 'rgba(78, 205, 196, 0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, 15, 0, Math.PI * 2);
        ctx.stroke();
      });

      setBalls(currentBalls);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const addBall = () => {
    const newBall: Ball = {
      x: Math.random() * 300 + 50,
      y: 50,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 2,
    };
    setBalls([...balls, newBall]);
    setBallCount(c => c + 1);
  };

  const handleReset = () => {
    setBalls([]);
    setBallCount(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-4"
    >
      {/* Instructions */}
      <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded">
        <p className="text-sm text-slate-700">
          <strong>Click "Add Ball"</strong> to drop more balls. Watch them bounce with realistic physics!
        </p>
      </div>

      {/* Canvas */}
      <div className="flex-1 flex items-center justify-center bg-white rounded-xl border-2 border-slate-200 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={400}
          height={350}
          className="bg-slate-50"
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="text-center">
          <p className="text-slate-600 text-sm">Balls</p>
          <p className="text-3xl font-bold text-cyan-600">{ballCount}</p>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addBall}
            className="px-6 py-2 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
          >
            Add Ball
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
