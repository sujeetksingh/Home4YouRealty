// Dubai page: budget range slider, WhatsApp links that carry the chosen budget, and the enquiry form.
(() => {
  const WHATSAPP = '917678587078';
  const STEPS = [300e3, 500e3, 750e3, 1e6, 1.5e6, 2e6, 3e6, 5e6, 7.5e6, 10e6, 15e6, 20e6];
  const minInput = document.getElementById('budget-min');
  const maxInput = document.getElementById('budget-max');
  const output = document.getElementById('budget-value');
  const fill = document.getElementById('range-fill');
  const formBudget = document.getElementById('form-budget');
  const form = document.getElementById('dubai-form');
  const error = document.getElementById('form-error');
  let formBudgetEdited = false;

  const fmt = value => {
    if (value >= 1e6) return `AED ${+(value / 1e6).toFixed(1)}M`;
    return `AED ${value / 1e3}K`;
  };
  const budgetText = () => {
    const lo = Number(minInput.value);
    const hi = Number(maxInput.value);
    const top = hi === STEPS.length - 1 ? `${fmt(STEPS[hi])}+` : fmt(STEPS[hi]);
    return lo === hi ? top : `${fmt(STEPS[lo])} – ${top}`;
  };
  const waUrl = lines => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;

  function updateBudget(changed) {
    if (Number(minInput.value) > Number(maxInput.value)) {
      if (changed === minInput) maxInput.value = minInput.value;
      else minInput.value = maxInput.value;
    }
    const max = STEPS.length - 1;
    fill.style.left = `${(minInput.value / max) * 100}%`;
    fill.style.right = `${100 - (maxInput.value / max) * 100}%`;
    output.textContent = budgetText();
    if (formBudget && !formBudgetEdited) formBudget.value = budgetText();
    // Keep the two thumbs reachable when they meet.
    minInput.style.zIndex = Number(minInput.value) === max ? 3 : 2;
  }

  [minInput, maxInput].forEach(input => input && input.addEventListener('input', () => updateBudget(input)));
  if (formBudget) formBudget.addEventListener('input', () => { formBudgetEdited = true; });

  // Every enquiry button on the page sends its topic plus the selected budget.
  document.querySelectorAll('[data-wa-topic]').forEach(link => {
    link.addEventListener('click', () => {
      link.href = waUrl([
        'Hi Home4You Realty, I am interested in Dubai property.',
        `Interested in: ${link.dataset.waTopic}`,
        `Budget: ${budgetText()}`,
        'Please share suitable projects and details.'
      ]);
    });
  });

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const mobile = String(data.get('mobile') || '').trim();
      const digits = mobile.replace(/\D/g, '');
      if (!name || digits.length < 10 || digits.length > 15) {
        error.hidden = false;
        (name ? form.elements.mobile : form.elements.name).focus();
        return;
      }
      error.hidden = true;
      const field = (label, key, fallback = 'Any') => `${label}: ${String(data.get(key) || '').trim() || fallback}`;
      const lines = [
        'Hi Home4You Realty, I have a Dubai property enquiry:',
        `Name: ${name}`,
        `Mobile: ${mobile}`,
        field('Budget', 'budget', budgetText()),
        field('Property type', 'type'),
        field('Location', 'location', 'Not sure yet'),
        field('Ready / off-plan', 'status', 'Either'),
        field('Developer', 'developer'),
        field('Project', 'project', 'Not decided')
      ];
      const notes = String(data.get('notes') || '').trim();
      if (notes) lines.push(`Notes: ${notes}`);
      window.open(waUrl(lines), '_blank', 'noopener');
    });
  }

  if (minInput && maxInput) updateBudget(minInput);
})();
