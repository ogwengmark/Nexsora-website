const {
  PHONE_PATTERN,
  validatePhone,
  buildFullPhoneNumber,
  validatePhoneForm,
} = require('../Nexsora/static/js/phone');

describe('phone module', () => {
  // --- PHONE_PATTERN ---
  describe('PHONE_PATTERN', () => {
    it('matches a 6-digit number', () => {
      expect(PHONE_PATTERN.test('123456')).toBe(true);
    });

    it('matches a 15-digit number', () => {
      expect(PHONE_PATTERN.test('123456789012345')).toBe(true);
    });

    it('does not match a 5-digit number', () => {
      expect(PHONE_PATTERN.test('12345')).toBe(false);
    });

    it('does not match a 16-digit number', () => {
      expect(PHONE_PATTERN.test('1234567890123456')).toBe(false);
    });

    it('does not match letters', () => {
      expect(PHONE_PATTERN.test('abcdef')).toBe(false);
    });

    it('does not match an empty string', () => {
      expect(PHONE_PATTERN.test('')).toBe(false);
    });
  });

  // --- validatePhone ---
  describe('validatePhone', () => {
    it('returns true for a valid phone number', () => {
      expect(validatePhone('712345678')).toBe(true);
    });

    it('returns false for too short input', () => {
      expect(validatePhone('123')).toBe(false);
    });

    it('returns false for non-digit input', () => {
      expect(validatePhone('abc123')).toBe(false);
    });
  });

  // --- buildFullPhoneNumber ---
  describe('buildFullPhoneNumber', () => {
    it('concatenates country code and phone', () => {
      expect(buildFullPhoneNumber('+256', '712345678')).toBe('+256712345678');
    });

    it('handles US country code', () => {
      expect(buildFullPhoneNumber('+1', '2025551234')).toBe('+12025551234');
    });
  });

  // --- validatePhoneForm ---
  describe('validatePhoneForm', () => {
    it('returns no errors for valid input', () => {
      expect(validatePhoneForm('+256', '712345678')).toEqual([]);
    });

    it('returns an error when country code is missing', () => {
      const errors = validatePhoneForm('', '712345678');
      expect(errors).toContain('Please select your country.');
    });

    it('returns an error when phone is invalid', () => {
      const errors = validatePhoneForm('+256', '123');
      expect(errors).toContain('Please enter a valid phone number (6-15 digits).');
    });

    it('returns two errors when both are missing/invalid', () => {
      const errors = validatePhoneForm('', '');
      expect(errors).toHaveLength(2);
    });
  });
});
