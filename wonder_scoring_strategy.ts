// wonder_scoring_strategy.ts

import type { ScoringStrategy, ScoreResult } from './scoring_strategy';
import type { GameStateV0 } from './score_v0';

export class WonderScoringStrategy implements ScoringStrategy {
  calculate(state: GameStateV0): ScoreResult {
    if (!state?.self?.wonderPoints) {
      return { label: 'Wonder', points: 0 };
    }

    const wonderPoints = Math.max(0, state.self.wonderPoints);

    return { label: 'Wonder', points: wonderPoints };
  }
}
