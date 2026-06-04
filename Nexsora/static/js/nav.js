/**
 * Navigation module – menu toggle logic extracted from index.html / collaboration.html.
 */

function toggleNav(navElement) {
  if (!navElement) return;
  navElement.classList.toggle('open');
}

function closeNav(navElement) {
  if (!navElement) return;
  navElement.classList.remove('open');
}

function shouldToggleOnKey(key) {
  return key === 'Enter' || key === ' ';
}

module.exports = { toggleNav, closeNav, shouldToggleOnKey };
