// science_scoring_strategy.ts

import type { ScoringStrategy, ScoreResult } from './scoring_strategy';
import type { GameStateV0, ScienceSymbol } from './score_v0';

export class ScienceScoringStrategy implements ScoringStrategy {
  calculate(state: GameStateV0): ScoreResult {
    if (!state?.self?.science) {
      return { label: 'Science', points: 0 };
    }

    const s = state.self.science;
    const a = Math.max(0, s.TABLET ?? 0);
    const b = Math.max(0, s.COMPASS ?? 0);
    const c = Math.max(0, s.GEAR ?? 0);
    const scienceSets = Math.min(a, b, c);
    const sciencePoints = a * a + b * b + c * c + scienceSets * 7;

    return { label: 'Science', points: sciencePoints };
  }
}
