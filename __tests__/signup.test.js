const {
  getUsers,
  saveUsers,
  validateSignupInput,
  isEmailTaken,
  createUser,
} = require('../Nexsora/static/js/signup');

describe('signup module', () => {
  // --- getUsers ---
  describe('getUsers', () => {
    it('returns an empty array when storage is null', () => {
      expect(getUsers(null)).toEqual([]);
    });

    it('returns an empty array when storage is undefined', () => {
      expect(getUsers(undefined)).toEqual([]);
    });

    it('parses a valid JSON array from storage', () => {
      const json = JSON.stringify([{ name: 'Alice' }]);
      expect(getUsers(json)).toEqual([{ name: 'Alice' }]);
    });
  });

  // --- saveUsers ---
  describe('saveUsers', () => {
    it('serialises the user array to JSON', () => {
      const users = [{ name: 'Bob', email: 'bob@test.com' }];
      const json = saveUsers(users);
      expect(JSON.parse(json)).toEqual(users);
    });

    it('returns "[]" for an empty array', () => {
      expect(saveUsers([])).toBe('[]');
    });
  });

  // --- validateSignupInput ---
  describe('validateSignupInput', () => {
    it('returns no errors for complete input', () => {
      expect(validateSignupInput('Alice', 'a@b.com', 'pass', 'user')).toEqual([]);
    });

    it('returns an error when name is missing', () => {
      const errors = validateSignupInput('', 'a@b.com', 'pass', 'user');
      expect(errors).toContain('Name is required.');
    });

    it('returns an error when email is missing', () => {
      const errors = validateSignupInput('Alice', '', 'pass', 'user');
      expect(errors).toContain('Email is required.');
    });

    it('returns an error when password is missing', () => {
      const errors = validateSignupInput('Alice', 'a@b.com', '', 'user');
      expect(errors).toContain('Password is required.');
    });

    it('returns an error when role is missing', () => {
      const errors = validateSignupInput('Alice', 'a@b.com', 'pass', '');
      expect(errors).toContain('Role is required.');
    });

    it('returns four errors when all fields are empty', () => {
      expect(validateSignupInput('', '', '', '')).toHaveLength(4);
    });
  });

  // --- isEmailTaken ---
  describe('isEmailTaken', () => {
    const users = [
      { email: 'alice@test.com' },
      { email: 'bob@test.com' },
    ];

    it('returns true when the email already exists', () => {
      expect(isEmailTaken(users, 'alice@test.com')).toBe(true);
    });

    it('returns false when the email is new', () => {
      expect(isEmailTaken(users, 'charlie@test.com')).toBe(false);
    });

    it('returns false for an empty user list', () => {
      expect(isEmailTaken([], 'a@b.com')).toBe(false);
    });
  });

  // --- createUser ---
  describe('createUser', () => {
    it('builds a user object with all provided fields', () => {
      const user = createUser('Alice', 'a@b.com', 'secret', 'admin');
      expect(user).toEqual({
        name: 'Alice',
        email: 'a@b.com',
        password: 'secret',
        role: 'admin',
      });
    });
  });
});
