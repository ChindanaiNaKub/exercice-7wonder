// score_calculator.ts

import type { ScoreBreakdownV0 } from './score_v0';
import type { ScoringStrategy } from './scoring_strategy';
import { MilitaryScoringStrategy } from './military_scoring_strategy';
import { CoinsScoringStrategy } from './coins_scoring_strategy';
import { WonderScoringStrategy } from './wonder_scoring_strategy';
import { CivilianScoringStrategy } from './civilian_scoring_strategy';
import { ScienceScoringStrategy } from './science_scoring_strategy';
import { CommercialScoringStrategy } from './commercial_scoring_strategy';
import { GuildsScoringStrategy } from './guilds_scoring_strategy';

export class ScoreCalculator {
  private strategies: ScoringStrategy[];

  constructor() {
    this.strategies = [
      new MilitaryScoringStrategy(),
      new CoinsScoringStrategy(),
      new WonderScoringStrategy(),
      new CivilianScoringStrategy(),
      new ScienceScoringStrategy(),
      new CommercialScoringStrategy(),
      new GuildsScoringStrategy(),
    ];
  }

  calculateScore(state: any): ScoreBreakdownV0 {
    const details = this.strategies.map(strategy => strategy.calculate(state));
    const total = details.reduce((sum, detail) => sum + detail.points, 0);

    return { total, details };
  }
}
