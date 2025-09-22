// guilds_scoring_strategy.ts

import type { ScoringStrategy, ScoreResult } from './scoring_strategy';
import type { GameStateV0 } from './score_v0';

export class GuildsScoringStrategy implements ScoringStrategy {
  calculate(state: GameStateV0): ScoreResult {
    if (!state?.self?.guildsFlatPoints) {
      return { label: 'Guilds', points: 0 };
    }

    const guildsPoints = Math.max(0, state.self.guildsFlatPoints);

    return { label: 'Guilds', points: guildsPoints };
  }
}
