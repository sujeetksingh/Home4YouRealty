// City and project pages: budget range slider, project filters, WhatsApp links that carry the
// chosen budget, and enquiry forms that open a ready-to-send WhatsApp message.
(() => {
  const WHATSAPP = '917678587078';
  const root = document.querySelector('[data-finder]');
  const city = root ? root.dataset.city : (document.body.dataset.city || '');
  const currency = root ? root.dataset.currency : 'INR';
  const STEPS = root ? root.dataset.steps.split(',').map(Number) : [];
  const minInput = document.getElementById('budget-min');
  const maxInput = document.getElementById('budget-max');
  const output = document.getElementById('budget-value');
  const fill = document.getElementById('range-fill');
  const formBudget = document.getElementById('form-budget');
  const cards = [...document.querySelectorAll('[data-pcard]')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const count = document.getElementById('finder-count');
  const empty = document.getElementById('finder-empty');
  let formBudgetEdited = false;
  let budgetTouched = false;

  const fmt = value => {
    if (currency === 'AED') return value >= 1e6 ? `AED ${+(value / 1e6).toFixed(1)}M` : `AED ${value / 1e3}K`;
    return value >= 1e7 ? `₹${+(value / 1e7).toFixed(2)} Cr` : `₹${+(value / 1e5).toFixed(0)} L`;
  };
  const range = () => {
    const lo = Number(minInput.value);
    const hi = Number(maxInput.value);
    return { lo: STEPS[lo], hi: hi === STEPS.length - 1 ? Infinity : STEPS[hi], loIdx: lo, hiIdx: hi };
  };
  const budgetText = () => {
    if (!minInput) return '';
    const { loIdx, hiIdx } = range();
    const top = hiIdx === STEPS.length - 1 ? `${fmt(STEPS[hiIdx])}+` : fmt(STEPS[hiIdx]);
    return loIdx === hiIdx ? top : `${fmt(STEPS[loIdx])} – ${top}`;
  };
  const waUrl = lines => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;

  function applyFilters() {
    if (!cards.length) return;
    const { lo, hi } = minInput ? range() : { lo: 0, hi: Infinity };
    const chosen = Object.fromEntries(filters.map(f => [f.dataset.filter, f.value]));
    let shown = 0;
    cards.forEach(card => {
      const min = card.dataset.min ? Number(card.dataset.min) : null;
      const max = card.dataset.max ? Number(card.dataset.max) : Infinity;
      const inBudget = !budgetTouched || min === null || (min <= hi && max >= lo);
      const matches = Object.entries(chosen).every(([key, value]) => !value || (card.dataset[key] || '').split(' ').includes(value));
      const visible = inBudget && matches;
      card.hidden = !visible;
      if (visible) shown++;
    });
    if (count) count.textContent = `${shown} of ${cards.length} projects`;
    if (empty) empty.hidden = shown > 0;
  }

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
    // Keep both thumbs reachable when they meet at the top end.
    minInput.style.zIndex = Number(minInput.value) === max ? 3 : 2;
    applyFilters();
  }

  if (minInput && maxInput) {
    [minInput, maxInput].forEach(input => input.addEventListener('input', () => { budgetTouched = true; updateBudget(input); }));
    updateBudget(minInput);
  }
  filters.forEach(f => f.addEventListener('change', applyFilters));
  const reset = document.getElementById('finder-reset');
  if (reset) reset.addEventListener('click', () => {
    filters.forEach(f => { f.value = ''; });
    budgetTouched = false;
    applyFilters();
  });
  applyFilters();
  if (formBudget) formBudget.addEventListener('input', () => { formBudgetEdited = true; });

  // Every enquiry button sends its topic plus the selected budget.
  document.querySelectorAll('[data-wa-topic]').forEach(link => {
    link.addEventListener('click', () => {
      const where = link.dataset.waCity || city;
      link.href = waUrl([
        `Hi Home4You Realty, I am interested in ${where ? `${where} ` : ''}property.`,
        `Interested in: ${link.dataset.waTopic}`,
        minInput && budgetTouched ? `Budget: ${budgetText()}` : '',
        'Please share current options, prices and details.'
      ]);
    });
  });

  // Enquiry forms: fields with data-label are sent in order; name and mobile are required.
  document.querySelectorAll('form[data-wa-form]').forEach(form => {
    const error = form.querySelector('.qf-error');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const mobile = form.elements.mobile.value.trim();
      const digits = mobile.replace(/\D/g, '');
      if (!name || digits.length < 10 || digits.length > 15) {
        if (error) error.hidden = false;
        (name ? form.elements.mobile : form.elements.name).focus();
        return;
      }
      if (error) error.hidden = true;
      const lines = [form.dataset.waForm];
      form.querySelectorAll('[data-label]').forEach(field => {
        const value = field.value.trim() || field.dataset.empty || '';
        if (value) lines.push(`${field.dataset.label}: ${value}`);
      });
      window.open(waUrl(lines), '_blank', 'noopener');
    });
  });
})();
