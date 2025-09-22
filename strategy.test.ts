// strategy.test.ts
// Unit tests for individual scoring strategies

import { describe, expect, test } from 'bun:test';
import type { GameStateV0 } from './score_v0';

// Import all strategies
import { MilitaryScoringStrategy } from './military_scoring_strategy';
import { CoinsScoringStrategy } from './coins_scoring_strategy';
import { WonderScoringStrategy } from './wonder_scoring_strategy';
import { CivilianScoringStrategy } from './civilian_scoring_strategy';
import { ScienceScoringStrategy } from './science_scoring_strategy';
import { CommercialScoringStrategy } from './commercial_scoring_strategy';
import { GuildsScoringStrategy } from './guilds_scoring_strategy';

describe('ScoringStrategy Implementations', () => {
  describe('MilitaryScoringStrategy', () => {
    const strategy = new MilitaryScoringStrategy();
    const baseState: GameStateV0 = { self: { playerId: 'P' } };

    test('returns 0 for no military data', () => {
      const result = strategy.calculate(baseState);
      expect(result.label).toBe('Military');
      expect(result.points).toBe(0);
    });

    test('calculates military points correctly', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          militaryTokens: { age1: 1, age2: 1, age3: 1, losses: 2 }
        }
      };
      const result = strategy.calculate(state);
      // 1*1 + 1*3 + 1*5 - 2*1 = 7
      expect(result.points).toBe(7);
    });

    test('handles negative values by clamping to 0', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          militaryTokens: { age1: -1, age2: -1, age3: -1, losses: -1 }
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(0);
    });
  });

  describe('CoinsScoringStrategy', () => {
    const strategy = new CoinsScoringStrategy();
    const baseState: GameStateV0 = { self: { playerId: 'P' } };

    test('returns 0 for no coins', () => {
      const result = strategy.calculate(baseState);
      expect(result.label).toBe('Coins');
      expect(result.points).toBe(0);
    });

    test('calculates coins points correctly', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          coins: 7
        }
      };
      const result = strategy.calculate(state);
      // Math.floor(7 / 3) = 2
      expect(result.points).toBe(2);
    });

    test('handles negative coins by clamping to 0', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          coins: -5
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(0);
    });

    test('rounds down correctly', () => {
      const testCases = [
        { coins: 0, expected: 0 },
        { coins: 2, expected: 0 },
        { coins: 3, expected: 1 },
        { coins: 5, expected: 1 },
        { coins: 6, expected: 2 }
      ];

      testCases.forEach(({ coins, expected }) => {
        const state: GameStateV0 = {
          self: {
            ...baseState.self,
            coins
          }
        };
        const result = strategy.calculate(state);
        expect(result.points).toBe(expected);
      });
    });
  });

  describe('WonderScoringStrategy', () => {
    const strategy = new WonderScoringStrategy();
    const baseState: GameStateV0 = { self: { playerId: 'P' } };

    test('returns 0 for no wonder points', () => {
      const result = strategy.calculate(baseState);
      expect(result.label).toBe('Wonder');
      expect(result.points).toBe(0);
    });

    test('returns wonder points directly', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          wonderPoints: 6
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(6);
    });

    test('clamps negative wonder points to 0', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          wonderPoints: -3
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(0);
    });
  });

  describe('CivilianScoringStrategy', () => {
    const strategy = new CivilianScoringStrategy();
    const baseState: GameStateV0 = { self: { playerId: 'P' } };

    test('returns 0 for no civilian cards', () => {
      const result = strategy.calculate(baseState);
      expect(result.label).toBe('Civilian');
      expect(result.points).toBe(0);
    });

    test('sums civilian card values', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          civilianCards: [3, 5]
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(8);
    });

    test('handles empty array', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          civilianCards: []
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(0);
    });

    test('filters out non-numeric values', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          civilianCards: [3, 'invalid', 5, null, undefined]
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(8);
    });
  });

  describe('ScienceScoringStrategy', () => {
    const strategy = new ScienceScoringStrategy();
    const baseState: GameStateV0 = { self: { playerId: 'P' } };

    test('returns 0 for no science data', () => {
      const result = strategy.calculate(baseState);
      expect(result.label).toBe('Science');
      expect(result.points).toBe(0);
    });

    test('calculates science points correctly', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          science: { TABLET: 2, COMPASS: 1, GEAR: 1 }
        }
      };
      const result = strategy.calculate(state);
      // 2² + 1² + 1² + 7*1 = 4 + 1 + 1 + 7 = 13
      expect(result.points).toBe(13);
    });

    test('handles empty science object', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          science: {}
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(0);
    });

    test('clamps negative values to 0', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          science: { TABLET: -1, COMPASS: -1, GEAR: -1 }
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(0);
    });

    test('calculates different combinations correctly', () => {
      const testCases = [
        { science: { TABLET: 0, COMPASS: 0, GEAR: 0 }, expected: 0 },
        { science: { TABLET: 1, COMPASS: 1, GEAR: 1 }, expected: 10 }, // 1+1+1 + 7
        { science: { TABLET: 2, COMPASS: 1, GEAR: 1 }, expected: 13 }, // 4+1+1 + 7
        { science: { TABLET: 3, COMPASS: 2, GEAR: 2 }, expected: 31 }, // 9+4+4 + 7*2
      ];

      testCases.forEach(({ science, expected }) => {
        const state: GameStateV0 = {
          self: {
            ...baseState.self,
            science
          }
        };
        const result = strategy.calculate(state);
        expect(result.points).toBe(expected);
      });
    });
  });

  describe('CommercialScoringStrategy', () => {
    const strategy = new CommercialScoringStrategy();
    const baseState: GameStateV0 = { self: { playerId: 'P' } };

    test('returns 0 for no commercial points', () => {
      const result = strategy.calculate(baseState);
      expect(result.label).toBe('Commercial');
      expect(result.points).toBe(0);
    });

    test('returns commercial points directly', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          commercialFlatPoints: 2
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(2);
    });

    test('clamps negative commercial points to 0', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          commercialFlatPoints: -3
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(0);
    });
  });

  describe('GuildsScoringStrategy', () => {
    const strategy = new GuildsScoringStrategy();
    const baseState: GameStateV0 = { self: { playerId: 'P' } };

    test('returns 0 for no guilds points', () => {
      const result = strategy.calculate(baseState);
      expect(result.label).toBe('Guilds');
      expect(result.points).toBe(0);
    });

    test('returns guilds points directly', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          guildsFlatPoints: 3
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(3);
    });

    test('clamps negative guilds points to 0', () => {
      const state: GameStateV0 = {
        self: {
          ...baseState.self,
          guildsFlatPoints: -2
        }
      };
      const result = strategy.calculate(state);
      expect(result.points).toBe(0);
    });
  });
});
