// Izračunaj XP koji igrač dobija ili gubi na osnovu ishoda meča i razlike u score-u
export function calculateMatchXP(
  playerScore: number,
  rivalScore: number,
  didWin: boolean
): number {
  const scoreDifference = rivalScore - playerScore;

  let baseXP: number;

  if (didWin) {
    // Povećano XP za pobedu
    baseXP = 40 + scoreDifference * 25; // sa 25 i 15 na 40 i 25
  } else {
    // Veći gubitak XP kod poraza
    baseXP = -20 + scoreDifference * 15; // sa -15 i 10 na -20 i 15
  }

  if (didWin) {
    return Math.max(10, Math.min(Math.round(baseXP), 70)); // veći max XP za pobedu
  } else {
    return Math.min(-10, Math.max(Math.round(baseXP), -40)); // veći max gubitak XP
  }
}

// XP potreban za sledeći nivo score-a — raste eksponencijalno sa score-om
export function xpToLevelUp(score: number): number {
  const baseXP = 150; // smanjeno sa 200
  const growthRate = 1.08; // smanjeno sa 1.12, lakše dostići level up
  const levelIndex = Math.floor((score - 3.0) * 10);
  return Math.floor(baseXP * Math.pow(growthRate, levelIndex));
}

// Proveri da li igrač ispunjava uslov za level-up
export function shouldLevelUp(
  currentXP: number,
  currentScore: number
): boolean {
  return currentXP >= xpToLevelUp(currentScore);
}

// Povećaj score za 0.1
export function levelUp(score: number): number {
  return parseFloat((score + 0.1).toFixed(1));
}

// Smanji score za 0.1
export function levelDown(score: number): number {
  return parseFloat((score - 0.1).toFixed(1));
}
