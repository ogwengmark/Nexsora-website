/**
 * Verification module – pure-logic helpers extracted from verify-code.html.
 */

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function verifyCode(entered, stored) {
  if (!entered || !stored) return false;
  return entered.trim() === stored.trim();
}

function isCodeInputValid(value) {
  return value.trim().length === 6;
}

module.exports = { formatTime, generateCode, verifyCode, isCodeInputValid };
