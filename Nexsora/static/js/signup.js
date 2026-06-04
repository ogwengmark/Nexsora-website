/**
 * Signup module – pure-logic helpers extracted from signup.html.
 */

function getUsers(storage) {
  return JSON.parse(storage || '[]');
}

function saveUsers(users) {
  return JSON.stringify(users);
}

function validateSignupInput(name, email, password, role) {
  const errors = [];
  if (!name) errors.push('Name is required.');
  if (!email) errors.push('Email is required.');
  if (!password) errors.push('Password is required.');
  if (!role) errors.push('Role is required.');
  return errors;
}

function isEmailTaken(users, email) {
  return users.some(u => u.email === email);
}

function createUser(name, email, password, role) {
  return { name, email, password, role };
}

module.exports = {
  getUsers,
  saveUsers,
  validateSignupInput,
  isEmailTaken,
  createUser,
};
