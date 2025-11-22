const fs = require('fs');
const path = require('path');

const games = [
  'RobotCheck', 'InternetRoadtrip', 'StimulationClicker', 'InfiniteCraft', 'InternetArtifacts',
  'PasswordGame', 'SpaceElevator', 'AsteroidLauncher', 'PerfectCircle', 'StreetView',
  'DaysSinceIncident', 'DesignIPhone', 'TrolleyProblems', 'EarthReviews', 'SettleThis',
  'AmbientChaos', 'Rocks', 'SellSellSell', 'UniverseForecast', 'AuctionGame',
  'PrintingMoney', 'LifeStats', 'DeepSea', 'SizeOfSpace', 'SharePage',
  'DarkPatterns', 'WhoWasAlive', 'WhereDayGoes', 'LifeChecklist', 'SpeedTest',
  'Paper', 'DrawLogos', 'Progress', 'SpendBillGates', 'BabyMap',
  'PixelPainter', 'EndlessTimer', 'GravityToss', 'SurpriseBox', 'ColorMixer',
  'MemoryMatch', 'BounceBall'
];

games.forEach(game => {
  const content = `import GamePlaceholder from './GamePlaceholder';

export default function ${game}() {
  return <GamePlaceholder title="${game}" emoji="🎮" />;
}
`;
  fs.writeFileSync(path.join(__dirname, `${game}.tsx`), content);
});

console.log(`Created ${games.length} game files`);
