const form = document.getElementById('enquiry-form');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-navigation');

const closeNavigation = ({ restoreFocus = false } = {}) => {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navigation.classList.remove('open');
  if (restoreFocus) menuToggle.focus();
};

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
    navigation.classList.toggle('open', !isExpanded);
  });

  navigation.querySelectorAll('a, button').forEach(item => {
    item.addEventListener('click', () => closeNavigation());
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeNavigation({ restoreFocus: true });
    }
  });

  document.addEventListener('click', event => {
    if (menuToggle.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) {
      closeNavigation();
    }
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const details = new FormData(form);
  const lines = [
    'Hi Home4You Realty, I have a Pareena Om Apartment enquiry:',
    `Requirement: ${details.get('intent')}`,
    `Budget / expected value: ${details.get('budget') || 'Not specified'}`,
    `Configuration / timing / unit details: ${details.get('requirements') || 'Not specified'}`,
    `Name: ${details.get('name')}`
  ];
  window.open(`https://wa.me/917678587078?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
});

document.getElementById('year').textContent = new Date().getFullYear();
