const form = document.getElementById('enquiry-form');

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
