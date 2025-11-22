/**
 * High Score Management System
 * Handles localStorage persistence of game scores
 */

export interface Score {
  value: number;
  date: string;
  playerName?: string;
}

export interface GameScores {
  [gameId: string]: Score[];
}

const STORAGE_KEY = 'anji_fun_scores';
const MAX_SCORES_PER_GAME = 5;

/**
 * Get all scores from localStorage
 */
export function getAllScores(): GameScores {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading scores from localStorage:', error);
    return {};
  }
}

/**
 * Get scores for a specific game
 */
export function getGameScores(gameId: string): Score[] {
  const allScores = getAllScores();
  return (allScores[gameId] || []).sort((a, b) => b.value - a.value);
}

/**
 * Add a new score for a game
 */
export function addScore(gameId: string, value: number, playerName: string = 'Player'): boolean {
  try {
    const allScores = getAllScores();
    
    if (!allScores[gameId]) {
      allScores[gameId] = [];
    }

    const newScore: Score = {
      value,
      date: new Date().toISOString(),
      playerName,
    };

    allScores[gameId].push(newScore);
    
    // Sort and keep only top 5
    allScores[gameId].sort((a, b) => b.value - a.value);
    allScores[gameId] = allScores[gameId].slice(0, MAX_SCORES_PER_GAME);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(allScores));
    return true;
  } catch (error) {
    console.error('Error saving score to localStorage:', error);
    return false;
  }
}

/**
 * Get top score for a game
 */
export function getTopScore(gameId: string): Score | null {
  const scores = getGameScores(gameId);
  return scores.length > 0 ? scores[0] : null;
}

/**
 * Check if a score is in top 5
 */
export function isTopScore(gameId: string, value: number): boolean {
  const scores = getGameScores(gameId);
  if (scores.length < MAX_SCORES_PER_GAME) return true;
  return value > scores[scores.length - 1].value;
}

/**
 * Reset all scores for a specific game
 */
export function resetGameScores(gameId: string): boolean {
  try {
    const allScores = getAllScores();
    delete allScores[gameId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allScores));
    return true;
  } catch (error) {
    console.error('Error resetting game scores:', error);
    return false;
  }
}

/**
 * Reset all scores for all games
 */
export function resetAllScores(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error resetting all scores:', error);
    return false;
  }
}

/**
 * Format score for display
 */
export function formatScore(value: number): string {
  return value.toLocaleString();
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
