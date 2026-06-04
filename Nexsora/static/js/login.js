/**
 * Login module – pure-logic helpers extracted from login.html.
 */

function validateLoginInput(email, password) {
  const errors = [];
  if (!email) errors.push('Email is required.');
  if (!password) errors.push('Password is required.');
  return errors;
}

function isAdminLogin(email, password) {
  return email === 'nexsora@admin' && password === 'admin';
}

function buildAdminUser() {
  return { name: 'Nexsora Admin', email: 'nexsora@admin', role: 'admin' };
}

function findUser(usersJSON, email, password) {
  if (!usersJSON) return null;
  let users;
  try {
    users = JSON.parse(usersJSON);
  } catch {
    return null;
  }
  if (!Array.isArray(users)) return null;
  return users.find(u => u.email === email && u.password === password) || null;
}

function stripPassword(user) {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
}

function loginRedirectUrl(user) {
  if (!user) return 'login.html';
  return user.role === 'admin' ? 'admin.html' : 'index.html';
}

module.exports = {
  validateLoginInput,
  isAdminLogin,
  buildAdminUser,
  findUser,
  stripPassword,
  loginRedirectUrl,
};
