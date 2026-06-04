/**
 * Phone validation module – extracted from account.html & create-account.html.
 */

const PHONE_PATTERN = /^\d{6,15}$/;

function validatePhone(phone) {
  return PHONE_PATTERN.test(phone);
}

function buildFullPhoneNumber(countryCode, phone) {
  return countryCode + phone;
}

function validatePhoneForm(countryCode, phone) {
  const errors = [];
  if (!countryCode) errors.push('Please select your country.');
  if (!validatePhone(phone)) errors.push('Please enter a valid phone number (6-15 digits).');
  return errors;
}

module.exports = { PHONE_PATTERN, validatePhone, buildFullPhoneNumber, validatePhoneForm };
