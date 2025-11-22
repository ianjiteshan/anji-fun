import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function GravityToss() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ball, setBall] = useState<Ball>({ x: 200, y: 100, vx: 0, vy: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [bounces, setBounces] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let currentBall = { ...ball };

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Physics
      currentBall.vy += 0.5; // gravity
      currentBall.x += currentBall.vx;
      currentBall.y += currentBall.vy;

      // Bounce off walls
      if (currentBall.x < 20) {
        currentBall.x = 20;
        currentBall.vx *= -0.8;
        setBounces(b => b + 1);
      }
      if (currentBall.x > canvas.width - 20) {
        currentBall.x = canvas.width - 20;
        currentBall.vx *= -0.8;
        setBounces(b => b + 1);
      }
      if (currentBall.y < 20) {
        currentBall.y = 20;
        currentBall.vy *= -0.8;
        setBounces(b => b + 1);
      }
      if (currentBall.y > canvas.height - 20) {
        currentBall.y = canvas.height - 20;
        currentBall.vy *= -0.8;
        setBounces(b => b + 1);
      }

      // Friction
      currentBall.vx *= 0.99;
      currentBall.vy *= 0.99;

      // Draw ball
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath();
      ctx.arc(currentBall.x, currentBall.y, 15, 0, Math.PI * 2);
      ctx.fill();

      // Draw shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.beginPath();
      ctx.ellipse(currentBall.x, canvas.height - 10, 20, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      setBall(currentBall);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    setDragStart({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsDragging(true);
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const endX = e.clientX - rect.left;
    const endY = e.clientY - rect.top;

    const vx = (dragStart.x - endX) * 0.2;
    const vy = (dragStart.y - endY) * 0.2;

    setBall(b => ({
      ...b,
      vx,
      vy,
    }));

    setIsDragging(false);
  };

  const handleReset = () => {
    setBall({ x: 200, y: 100, vx: 0, vy: 0 });
    setBounces(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-4"
    >
      {/* Instructions */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-slate-700">
          <strong>Drag the ball</strong> and release to toss it. Watch it bounce with physics!
        </p>
      </div>

      {/* Canvas */}
      <div className="flex-1 flex items-center justify-center bg-white rounded-xl border-2 border-slate-200 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={400}
          height={300}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={`bg-slate-50 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        />
      </div>

      {/* Stats and Controls */}
      <div className="flex items-center justify-between">
        <div className="text-center">
          <p className="text-slate-600 text-sm">Bounces</p>
          <p className="text-3xl font-bold text-indigo-600">{bounces}</p>
        </div>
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
    </motion.div>
  );
}
