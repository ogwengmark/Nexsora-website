const {
  formatTime,
  generateCode,
  verifyCode,
  isCodeInputValid,
} = require('../Nexsora/static/js/verify');

describe('verify module', () => {
  // --- formatTime ---
  describe('formatTime', () => {
    it('formats 0 seconds as 00:00', () => {
      expect(formatTime(0)).toBe('00:00');
    });

    it('formats 60 seconds as 01:00', () => {
      expect(formatTime(60)).toBe('01:00');
    });

    it('formats 59 seconds as 00:59', () => {
      expect(formatTime(59)).toBe('00:59');
    });

    it('formats 90 seconds as 01:30', () => {
      expect(formatTime(90)).toBe('01:30');
    });

    it('formats 5 seconds as 00:05', () => {
      expect(formatTime(5)).toBe('00:05');
    });

    it('formats 600 seconds as 10:00', () => {
      expect(formatTime(600)).toBe('10:00');
    });
  });

  // --- generateCode ---
  describe('generateCode', () => {
    it('returns a string', () => {
      expect(typeof generateCode()).toBe('string');
    });

    it('returns a 6-digit code', () => {
      const code = generateCode();
      expect(code).toHaveLength(6);
      expect(/^\d{6}$/.test(code)).toBe(true);
    });

    it('always returns a code >= 100000', () => {
      for (let i = 0; i < 50; i++) {
        expect(Number(generateCode())).toBeGreaterThanOrEqual(100000);
      }
    });

    it('always returns a code <= 999999', () => {
      for (let i = 0; i < 50; i++) {
        expect(Number(generateCode())).toBeLessThanOrEqual(999999);
      }
    });
  });

  // --- verifyCode ---
  describe('verifyCode', () => {
    it('returns true when codes match', () => {
      expect(verifyCode('123456', '123456')).toBe(true);
    });

    it('returns true after trimming whitespace', () => {
      expect(verifyCode(' 123456 ', '123456')).toBe(true);
    });

    it('returns false when codes differ', () => {
      expect(verifyCode('123456', '654321')).toBe(false);
    });

    it('returns false when entered is empty', () => {
      expect(verifyCode('', '123456')).toBe(false);
    });

    it('returns false when stored is null', () => {
      expect(verifyCode('123456', null)).toBe(false);
    });

    it('returns false when entered is null', () => {
      expect(verifyCode(null, '123456')).toBe(false);
    });
  });

  // --- isCodeInputValid ---
  describe('isCodeInputValid', () => {
    it('returns true for a 6-character string', () => {
      expect(isCodeInputValid('123456')).toBe(true);
    });

    it('returns false for a 5-character string', () => {
      expect(isCodeInputValid('12345')).toBe(false);
    });

    it('returns false for a 7-character string', () => {
      expect(isCodeInputValid('1234567')).toBe(false);
    });

    it('returns false for an empty string', () => {
      expect(isCodeInputValid('')).toBe(false);
    });

    it('treats surrounding whitespace as trimmed (6 digits still valid)', () => {
      expect(isCodeInputValid('  123456  ')).toBe(true);
    });
  });
});
