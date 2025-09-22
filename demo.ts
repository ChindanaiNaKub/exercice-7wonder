// demo.ts
// Demonstration of the refactored Strategy Pattern implementation

import { ScoreCalculator } from './score_calculator';
import type { GameStateV0 } from './score_v0';

const calculator = new ScoreCalculator();

const exampleState: GameStateV0 = {
  self: {
    playerId: 'P1',
    coins: 7, // → 2 points
    militaryTokens: { age1: 2, age2: 1, age3: 0, losses: 1 }, // 4 points
    wonderPoints: 6, // 6 points
    civilianCards: [3, 5], // 8 points
    science: { TABLET: 2, COMPASS: 1, GEAR: 1 }, // 13 points
    commercialFlatPoints: 2, // 2 points
    guildsFlatPoints: 3 // 3 points
  }
};

const result = calculator.calculateScore(exampleState);

console.log('🎯 7 Wonders Score Calculator (Strategy Pattern)');
console.log('=' .repeat(50));
console.log('📊 Score Breakdown:');
result.details.forEach(detail => {
  console.log(`  ${detail.label.padEnd(12)}: ${detail.points} points`);
});
console.log('=' .repeat(50));
console.log(`🏆 Total Score: ${result.total} points`);
console.log('\n✅ All scoring strategies work independently and can be easily extended!');
console.log('💡 Each strategy (Military, Coins, Wonder, etc.) is now in its own class.');
