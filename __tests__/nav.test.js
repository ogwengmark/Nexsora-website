const { toggleNav, closeNav, shouldToggleOnKey } = require('../Nexsora/static/js/nav');

describe('nav module', () => {
  let navElement;

  beforeEach(() => {
    navElement = document.createElement('ul');
  });

  // --- toggleNav ---
  describe('toggleNav', () => {
    it('adds the "open" class when it is absent', () => {
      toggleNav(navElement);
      expect(navElement.classList.contains('open')).toBe(true);
    });

    it('removes the "open" class when it is present', () => {
      navElement.classList.add('open');
      toggleNav(navElement);
      expect(navElement.classList.contains('open')).toBe(false);
    });

    it('does not throw when called with null', () => {
      expect(() => toggleNav(null)).not.toThrow();
    });
  });

  // --- closeNav ---
  describe('closeNav', () => {
    it('removes the "open" class', () => {
      navElement.classList.add('open');
      closeNav(navElement);
      expect(navElement.classList.contains('open')).toBe(false);
    });

    it('is a no-op when "open" is already absent', () => {
      closeNav(navElement);
      expect(navElement.classList.contains('open')).toBe(false);
    });

    it('does not throw when called with null', () => {
      expect(() => closeNav(null)).not.toThrow();
    });
  });

  // --- shouldToggleOnKey ---
  describe('shouldToggleOnKey', () => {
    it('returns true for Enter', () => {
      expect(shouldToggleOnKey('Enter')).toBe(true);
    });

    it('returns true for Space', () => {
      expect(shouldToggleOnKey(' ')).toBe(true);
    });

    it('returns false for Tab', () => {
      expect(shouldToggleOnKey('Tab')).toBe(false);
    });

    it('returns false for Escape', () => {
      expect(shouldToggleOnKey('Escape')).toBe(false);
    });

    it('returns false for a letter key', () => {
      expect(shouldToggleOnKey('a')).toBe(false);
    });
  });
});
