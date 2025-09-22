// coins_scoring_strategy.ts

import type { ScoringStrategy, ScoreResult } from './scoring_strategy';
import type { GameStateV0 } from './score_v0';

export class CoinsScoringStrategy implements ScoringStrategy {
  calculate(state: GameStateV0): ScoreResult {
    if (!state?.self?.coins) {
      return { label: 'Coins', points: 0 };
    }

    const coins = Math.max(0, state.self.coins);
    const coinsPoints = Math.floor(coins / 3);

    return { label: 'Coins', points: coinsPoints };
  }
}
