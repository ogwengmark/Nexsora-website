const {
  validateLoginInput,
  isAdminLogin,
  buildAdminUser,
  findUser,
  stripPassword,
  loginRedirectUrl,
} = require('../Nexsora/static/js/login');

describe('login module', () => {
  // --- validateLoginInput ---
  describe('validateLoginInput', () => {
    it('returns no errors for valid input', () => {
      expect(validateLoginInput('user@test.com', 'pass123')).toEqual([]);
    });

    it('returns error when email is empty', () => {
      const errors = validateLoginInput('', 'pass123');
      expect(errors).toContain('Email is required.');
    });

    it('returns error when password is empty', () => {
      const errors = validateLoginInput('user@test.com', '');
      expect(errors).toContain('Password is required.');
    });

    it('returns two errors when both fields are empty', () => {
      const errors = validateLoginInput('', '');
      expect(errors).toHaveLength(2);
    });
  });

  // --- isAdminLogin ---
  describe('isAdminLogin', () => {
    it('returns true for the hardcoded admin credentials', () => {
      expect(isAdminLogin('nexsora@admin', 'admin')).toBe(true);
    });

    it('returns false for wrong email', () => {
      expect(isAdminLogin('wrong@admin', 'admin')).toBe(false);
    });

    it('returns false for wrong password', () => {
      expect(isAdminLogin('nexsora@admin', 'wrong')).toBe(false);
    });

    it('returns false for completely wrong credentials', () => {
      expect(isAdminLogin('user@example.com', 'password')).toBe(false);
    });
  });

  // --- buildAdminUser ---
  describe('buildAdminUser', () => {
    it('returns the admin user object', () => {
      const admin = buildAdminUser();
      expect(admin).toEqual({
        name: 'Nexsora Admin',
        email: 'nexsora@admin',
        role: 'admin',
      });
    });
  });

  // --- findUser ---
  describe('findUser', () => {
    const usersJSON = JSON.stringify([
      { email: 'alice@test.com', password: 'alice123', name: 'Alice', role: 'user' },
      { email: 'bob@test.com', password: 'bob456', name: 'Bob', role: 'admin' },
    ]);

    it('finds a user with matching email and password', () => {
      const user = findUser(usersJSON, 'alice@test.com', 'alice123');
      expect(user).not.toBeNull();
      expect(user.name).toBe('Alice');
    });

    it('returns null when password does not match', () => {
      expect(findUser(usersJSON, 'alice@test.com', 'wrong')).toBeNull();
    });

    it('returns null when email does not match', () => {
      expect(findUser(usersJSON, 'nobody@test.com', 'alice123')).toBeNull();
    });

    it('returns null when usersJSON is null', () => {
      expect(findUser(null, 'a@b.com', 'x')).toBeNull();
    });

    it('returns null when usersJSON is invalid JSON', () => {
      expect(findUser('not-json', 'a@b.com', 'x')).toBeNull();
    });

    it('returns null when usersJSON is not an array', () => {
      expect(findUser('"hello"', 'a@b.com', 'x')).toBeNull();
    });
  });

  // --- stripPassword ---
  describe('stripPassword', () => {
    it('removes the password field from a user object', () => {
      const user = { name: 'Alice', email: 'a@b.com', password: 'secret', role: 'user' };
      const safe = stripPassword(user);
      expect(safe).toEqual({ name: 'Alice', email: 'a@b.com', role: 'user' });
      expect(safe).not.toHaveProperty('password');
    });

    it('returns null when given null', () => {
      expect(stripPassword(null)).toBeNull();
    });
  });

  // --- loginRedirectUrl ---
  describe('loginRedirectUrl', () => {
    it('redirects admin to admin.html', () => {
      expect(loginRedirectUrl({ role: 'admin' })).toBe('admin.html');
    });

    it('redirects regular user to index.html', () => {
      expect(loginRedirectUrl({ role: 'user' })).toBe('index.html');
    });

    it('redirects to login.html when user is null', () => {
      expect(loginRedirectUrl(null)).toBe('login.html');
    });
  });
});
