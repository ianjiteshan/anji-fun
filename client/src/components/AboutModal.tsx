import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AboutModal({ isOpen, onClose }: AboutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90vw] md:max-w-2xl z-50 bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-4xl"
                >
                  🎮
                </motion.div>
                <h2 className="text-3xl font-bold text-white">About Anji.fun</h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-8 space-y-6">
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Welcome! 👋</h3>
                <p className="text-slate-700 leading-relaxed">
                  Anji.fun is a modern, interactive web playground featuring a collection of fun, bite-sized games and toys designed to entertain and delight. Inspired by neal.fun.
                </p>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold text-slate-800 mb-3">What's Inside? 🎯</h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="text-xl">🎮</span>
                    <span><strong>50+ Games & Toys</strong> - A curated collection of fun, interactive experiences</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">✨</span>
                    <span><strong>Original Creations</strong> - Unique, interactive experiences created for Anji.fun</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">🎨</span>
                    <span><strong>Smooth Animations</strong> - Powered by Framer Motion for delightful interactions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">📱</span>
                    <span><strong>Fully Responsive</strong> - Play on any device, from mobile to desktop</span>
                  </li>
                </ul>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Featured Games 🎪</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-indigo-50 rounded-lg">
                    <p className="font-semibold text-indigo-900">🎨 Pixel Painter</p>
                    <p className="text-sm text-indigo-700">Draw pixel art</p>
                  </div>
                  <div className="p-3 bg-cyan-50 rounded-lg">
                    <p className="font-semibold text-cyan-900">⏱️ Endless Timer</p>
                    <p className="text-sm text-cyan-700">Test your precision</p>
                  </div>
                  <div className="p-3 bg-pink-50 rounded-lg">
                    <p className="font-semibold text-pink-900">🎯 Gravity Toss</p>
                    <p className="text-sm text-pink-700">Physics-based game</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <p className="font-semibold text-yellow-900">🎁 Surprise Box</p>
                    <p className="text-sm text-yellow-700">Random surprises</p>
                  </div>
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Tech Stack 🛠️</h3>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'TypeScript'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-slate-200 text-slate-800 rounded-full text-sm font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Made With ❤️</h3>
                <p className="text-slate-700">
                  Created by <strong>Anjitesh</strong> with curiosity and passion for interactive design. Inspired by neal.fun.
                </p>
              </motion.section>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 p-6 bg-slate-50 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
