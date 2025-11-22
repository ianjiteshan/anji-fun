export interface Game {
  id: string;
  title: string;
  description: string;
  emoji: string;
  color: string;
  component: () => Promise<any>;
}

// Lazy load game components
const loadGame = (path: string) => () => import(`../games/${path}`);

export const games: Game[] = [
  {
    id: 'pixel-painter',
    title: 'Pixel Painter',
    description: 'Draw with colored pixels on a canvas',
    emoji: '🎨',
    color: 'from-red-200 to-pink-300',
    component: loadGame('PixelPainter'),
  },
  {
    id: 'endless-timer',
    title: 'Endless Timer',
    description: 'Try to stop the timer at the exact second',
    emoji: '⏱️',
    color: 'from-blue-200 to-cyan-300',
    component: loadGame('EndlessTimer'),
  },
  {
    id: 'gravity-toss',
    title: 'Gravity Toss',
    description: 'Flick to throw objects with physics',
    emoji: '🎯',
    color: 'from-purple-200 to-pink-300',
    component: loadGame('GravityToss'),
  },
  {
    id: 'surprise-box',
    title: 'Surprise Box',
    description: 'Open the box for random surprises',
    emoji: '🎁',
    color: 'from-yellow-200 to-orange-300',
    component: loadGame('SurpriseBox'),
  },
  {
    id: 'color-mixer',
    title: 'Color Mixer',
    description: 'Mix colors and learn color theory',
    emoji: '🌈',
    color: 'from-indigo-200 to-purple-300',
    component: loadGame('ColorMixer'),
  },
  {
    id: 'memory-match',
    title: 'Memory Match',
    description: 'Classic memory card matching game',
    emoji: '🧠',
    color: 'from-green-200 to-emerald-300',
    component: loadGame('MemoryMatch'),
  },
  {
    id: 'bounce-ball',
    title: 'Bounce Ball',
    description: 'Physics-based ball bouncing game',
    emoji: '⚽',
    color: 'from-orange-200 to-red-300',
    component: loadGame('BounceBall'),
  },
  {
    id: 'perfect-circle',
    title: 'Draw a Perfect Circle',
    description: 'Test your circle drawing skills',
    emoji: '⭕',
    color: 'from-cyan-200 to-blue-300',
    component: loadGame('PerfectCircle'),
  },
  {
    id: 'clicker-game',
    title: 'Clicker Game',
    description: 'Click to earn points and buy upgrades',
    emoji: '🖱️',
    color: 'from-orange-200 to-yellow-300',
    component: loadGame('StimulationClicker'),
  },
  {
    id: 'typing-test',
    title: 'Typing Speed Test',
    description: 'Measure your typing speed and accuracy',
    emoji: '⌨️',
    color: 'from-purple-200 to-pink-300',
    component: loadGame('SpeedTest'),
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors',
    description: 'Play against the computer',
    emoji: '🎮',
    color: 'from-red-200 to-yellow-300',
    component: loadGame('RockPaperScissors'),
  },
  {
    id: 'dice-roller',
    title: 'Dice Roller',
    description: 'Roll various types of dice',
    emoji: '🎲',
    color: 'from-indigo-200 to-purple-300',
    component: loadGame('DiceRoller'),
  },
];
