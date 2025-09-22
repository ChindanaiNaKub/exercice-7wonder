// integration.test.ts
// Integration test to verify that the refactored ScoreCalculator
// produces the same results as the original computeTotalScoreV0

import { describe, expect, test } from 'bun:test';
import { computeTotalScoreV0, type GameStateV0 } from './score_v0';
import { ScoreCalculator } from './score_calculator';

describe('Integration: ScoreCalculator vs computeTotalScoreV0', () => {
  const calculator = new ScoreCalculator();

  test('produces identical results to the original function', () => {
    const testState: GameStateV0 = {
      self: {
        playerId: 'P1',
        coins: 7, // → 2 points
        militaryTokens: { age1: 2, age2: 1, age3: 0, losses: 1 }, // 2*1 + 1*3 - 1 = 4
        wonderPoints: 6,
        civilianCards: [3, 5], // 8
        science: { TABLET: 2, COMPASS: 1, GEAR: 1 }, // 4+1+1 + 7*1 = 13
        commercialFlatPoints: 2,
        guildsFlatPoints: 3
      }
    };

    const originalResult = computeTotalScoreV0(testState);
    const refactoredResult = calculator.calculateScore(testState);

    // Verify total score is the same
    expect(refactoredResult.total).toBe(originalResult.total);
    expect(refactoredResult.total).toBe(38);

    // Verify details are the same
    expect(refactoredResult.details).toEqual(originalResult.details);

    // Verify individual category scores match
    const originalDetails = originalResult.details;
    const refactoredDetails = refactoredResult.details;

    expect(refactoredDetails.find(d => d.label === 'Military')?.points).toBe(
      originalDetails.find(d => d.label === 'Military')?.points
    );
    expect(refactoredDetails.find(d => d.label === 'Coins')?.points).toBe(
      originalDetails.find(d => d.label === 'Coins')?.points
    );
    expect(refactoredDetails.find(d => d.label === 'Wonder')?.points).toBe(
      originalDetails.find(d => d.label === 'Wonder')?.points
    );
    expect(refactoredDetails.find(d => d.label === 'Civilian')?.points).toBe(
      originalDetails.find(d => d.label === 'Civilian')?.points
    );
    expect(refactoredDetails.find(d => d.label === 'Science')?.points).toBe(
      originalDetails.find(d => d.label === 'Science')?.points
    );
    expect(refactoredDetails.find(d => d.label === 'Commercial')?.points).toBe(
      originalDetails.find(d => d.label === 'Commercial')?.points
    );
    expect(refactoredDetails.find(d => d.label === 'Guilds')?.points).toBe(
      originalDetails.find(d => d.label === 'Guilds')?.points
    );
  });

  test('handles edge cases identically', () => {
    const edgeCases = [
      { self: { playerId: 'P1' } }, // Empty state
      { self: { playerId: 'P1', coins: -5 } }, // Negative values
      { self: { playerId: 'P1', militaryTokens: { age1: -1, losses: -1 } } }, // Negative military
    ];

    edgeCases.forEach((state, index) => {
      const originalResult = computeTotalScoreV0(state as GameStateV0);
      const refactoredResult = calculator.calculateScore(state);

      expect(refactoredResult.total).toBe(originalResult.total);
      expect(refactoredResult.details).toEqual(originalResult.details);
    });
  });
});
