import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export default function PerfectCircle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    setStartPoint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsDrawing(true);
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !startPoint) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const endX = e.clientX - rect.left;
    const endY = e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate circle metrics
    const centerX = (startPoint.x + endX) / 2;
    const centerY = (startPoint.y + endY) / 2;
    const radius = Math.sqrt(
      Math.pow(endX - startPoint.x, 2) + Math.pow(endY - startPoint.y, 2)
    ) / 2;

    // Get all pixels on the drawn circle
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    let filledPixels = 0;
    let totalPixels = 0;

    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 128) {
        filledPixels++;
      }
    }

    // Calculate expected circle pixels
    const expectedPixels = Math.PI * radius * radius;
    const accuracy = Math.min(100, Math.round((filledPixels / expectedPixels) * 100));

    setScore(accuracy);
    setIsDrawing(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !startPoint) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear and redraw
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw guide circle
    const centerX = (startPoint.x + currentX) / 2;
    const centerY = (startPoint.y + currentY) / 2;
    const radius = Math.sqrt(
      Math.pow(currentX - startPoint.x, 2) + Math.pow(currentY - startPoint.y, 2)
    ) / 2;

    ctx.strokeStyle = 'rgba(100, 200, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Draw user's circle
    ctx.strokeStyle = '#FF6B6B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(startPoint.x, startPoint.y);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();
  };

  const handleReset = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setScore(null);
    setStartPoint(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-4"
    >
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-slate-700">
          <strong>Draw a circle</strong> by clicking and dragging. The more perfect your circle, the higher your score!
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center bg-white rounded-xl border-2 border-slate-200 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="bg-white cursor-crosshair"
        />
      </div>

      <div className="flex items-center justify-between">
        {score !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <p className="text-slate-600 text-sm">Score</p>
            <p className="text-3xl font-bold text-indigo-600">{score}%</p>
          </motion.div>
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors ml-auto"
        >
          <RotateCcw className="w-4 h-4" />
          Clear
        </motion.button>
      </div>
    </motion.div>
  );
}
