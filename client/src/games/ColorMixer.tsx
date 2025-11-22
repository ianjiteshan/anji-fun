import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ColorMixer() {
  const [red, setRed] = useState(100);
  const [green, setGreen] = useState(150);
  const [blue, setBlue] = useState(200);

  const rgbColor = `rgb(${red}, ${green}, ${blue})`;
  const hexColor = `#${red.toString(16).padStart(2, '0')}${green.toString(16).padStart(2, '0')}${blue.toString(16).padStart(2, '0')}`.toUpperCase();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col gap-8 p-8"
    >
      {/* Color Display */}
      <motion.div
        animate={{ backgroundColor: rgbColor }}
        transition={{ duration: 0.1 }}
        className="h-32 rounded-2xl shadow-lg border-4 border-slate-200"
      />

      {/* Color Values */}
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => copyToClipboard(hexColor)}
          className="p-4 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-center"
        >
          <p className="text-xs text-slate-600">HEX</p>
          <p className="text-lg font-bold text-slate-800 font-mono">{hexColor}</p>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => copyToClipboard(rgbColor)}
          className="p-4 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-center"
        >
          <p className="text-xs text-slate-600">RGB</p>
          <p className="text-lg font-bold text-slate-800 font-mono">{rgbColor}</p>
        </motion.button>
      </div>

      {/* Sliders */}
      <div className="space-y-6">
        {/* Red */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="font-semibold text-red-600">Red</label>
            <span className="text-2xl font-bold text-red-600">{red}</span>
          </div>
          <input
            type="range"
            min="0"
            max="255"
            value={red}
            onChange={e => setRed(Number(e.target.value))}
            className="w-full h-3 bg-red-200 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
        </div>

        {/* Green */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="font-semibold text-green-600">Green</label>
            <span className="text-2xl font-bold text-green-600">{green}</span>
          </div>
          <input
            type="range"
            min="0"
            max="255"
            value={green}
            onChange={e => setGreen(Number(e.target.value))}
            className="w-full h-3 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
          />
        </div>

        {/* Blue */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="font-semibold text-blue-600">Blue</label>
            <span className="text-2xl font-bold text-blue-600">{blue}</span>
          </div>
          <input
            type="range"
            min="0"
            max="255"
            value={blue}
            onChange={e => setBlue(Number(e.target.value))}
            className="w-full h-3 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>
      </div>

      {/* Info */}
      <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded text-sm text-slate-700">
        <p>Adjust the sliders to mix colors. Click on the color values to copy them!</p>
      </div>
    </motion.div>
  );
}
