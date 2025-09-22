// scoring_strategy.ts
// Strategy Pattern: interface for all scoring strategies

import type { GameStateV0, PlayerStateV0 } from './score_v0';

export interface ScoreResult {
  label: string;
  points: number;
}

export interface ScoringStrategy {
  calculate(state: GameStateV0): ScoreResult;
}
