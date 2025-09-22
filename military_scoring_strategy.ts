// military_scoring_strategy.ts

import type { ScoringStrategy, ScoreResult } from './scoring_strategy';
import type { GameStateV0 } from './score_v0';

export class MilitaryScoringStrategy implements ScoringStrategy {
  calculate(state: GameStateV0): ScoreResult {
    if (!state?.self?.militaryTokens) {
      return { label: 'Military', points: 0 };
    }

    const m = state.self.militaryTokens;
    const age1Wins = Math.max(0, m.age1 ?? 0);
    const age2Wins = Math.max(0, m.age2 ?? 0);
    const age3Wins = Math.max(0, m.age3 ?? 0);
    const losses = Math.max(0, m.losses ?? 0);

    const militaryPoints = age1Wins * 1 + age2Wins * 3 + age3Wins * 5 - losses * 1;

    return { label: 'Military', points: militaryPoints };
  }
}
