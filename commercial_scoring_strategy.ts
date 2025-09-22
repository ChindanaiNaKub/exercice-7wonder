// commercial_scoring_strategy.ts

import type { ScoringStrategy, ScoreResult } from './scoring_strategy';
import type { GameStateV0 } from './score_v0';

export class CommercialScoringStrategy implements ScoringStrategy {
  calculate(state: GameStateV0): ScoreResult {
    if (!state?.self?.commercialFlatPoints) {
      return { label: 'Commercial', points: 0 };
    }

    const commercialPoints = Math.max(0, state.self.commercialFlatPoints);

    return { label: 'Commercial', points: commercialPoints };
  }
}
