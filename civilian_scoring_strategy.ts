// civilian_scoring_strategy.ts

import type { ScoringStrategy, ScoreResult } from './scoring_strategy';
import type { GameStateV0 } from './score_v0';

export class CivilianScoringStrategy implements ScoringStrategy {
  calculate(state: GameStateV0): ScoreResult {
    if (!state?.self?.civilianCards) {
      return { label: 'Civilian', points: 0 };
    }

    const civ = state.self.civilianCards;
    const civilianPoints = civ.reduce((sum, v) => sum + (Number.isFinite(v) ? v : 0), 0);

    return { label: 'Civilian', points: civilianPoints };
  }
}
