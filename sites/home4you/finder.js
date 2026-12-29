// City pages: budget finder (quick-pick ranges + dual slider), project filters with a live
// summary of what is applied, WhatsApp links that carry the chosen budget, and enquiry forms
// that open a ready-to-send WhatsApp message.
(() => {
  const WHATSAPP = document.body.dataset.waNumber || '917678587078'; // Lucknow pages set their own number
  const root = document.querySelector('[data-finder]');
  const city = root ? root.dataset.city : (document.body.dataset.city || '');
  const currency = root ? root.dataset.currency : 'INR';
  const STEPS = root ? root.dataset.steps.split(',').map(Number) : [];
  const TOP = STEPS.length - 1;
  const $ = id => document.getElementById(id);
  const minInput = $('budget-min');
  const maxInput = $('budget-max');
  const output = $('budget-value');
  const fill = $('range-fill');
  const presetsBox = $('budget-presets');
  const formBudget = $('form-budget');
  const cards = [...document.querySelectorAll('[data-pcard]')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const count = $('finder-count');
  const pills = $('finder-pills');
  const empty = $('finder-empty');
  const reset = $('finder-reset');
  let formBudgetEdited = false;

  const fmt = value => {
    if (currency === 'AED') return value >= 1e6 ? `AED ${+(value / 1e6).toFixed(1)}M` : `AED ${value / 1e3}K`;
    return value >= 1e7 ? `₹${+(value / 1e7).toFixed(2)} Cr` : `₹${+(value / 1e5).toFixed(0)} L`;
  };
  const idx = () => ({ lo: Number(minInput.value), hi: Number(maxInput.value) });
  const budgetActive = () => minInput && !(idx().lo === 0 && idx().hi === TOP);
  // The lowest stop means "no lower limit" and the highest means "no upper limit".
  const range = () => {
    const { lo, hi } = idx();
    return { lo: lo === 0 ? 0 : STEPS[lo], hi: hi === TOP ? Infinity : STEPS[hi] };
  };
  const budgetText = () => {
    if (!minInput) return '';
    const { lo, hi } = idx();
    if (lo === 0 && hi === TOP) return 'Any budget';
    if (lo === 0) return `Up to ${fmt(STEPS[hi])}`;
    if (hi === TOP) return `${fmt(STEPS[lo])} and above`;
    return lo === hi ? fmt(STEPS[lo]) : `${fmt(STEPS[lo])} – ${fmt(STEPS[hi])}`;
  };
  const waUrl = lines => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Quick-pick budget ranges, from data-presets="loIndex-hiIndex|Label;…".
  const presets = root && root.dataset.presets
    ? [[0, TOP, 'Any budget'], ...root.dataset.presets.split(';').map(p => { const [r, label] = p.split('|'); const [a, b] = r.split('-').map(Number); return [a, b, label]; })]
    : [];
  if (presetsBox && presets.length) {
    presetsBox.innerHTML = presets.map(([a, b, label]) => `<button type="button" class="bchip" data-lo="${a}" data-hi="${b}" aria-pressed="false">${esc(label)}</button>`).join('');
    presetsBox.addEventListener('click', e => {
      const btn = e.target.closest('.bchip');
      if (!btn) return;
      minInput.value = btn.dataset.lo;
      maxInput.value = btn.dataset.hi;
      updateBudget(minInput);
    });
  }

  function applyFilters() {
    if (!cards.length) return;
    const { lo, hi } = minInput ? range() : { lo: 0, hi: Infinity };
    const useBudget = budgetActive();
    const chosen = filters.map(f => [f.dataset.filter, f.value, f]);
    let shown = 0;
    let onRequest = 0;
    cards.forEach(card => {
      const min = card.dataset.min ? Number(card.dataset.min) : null;
      const max = card.dataset.max ? Number(card.dataset.max) : Infinity;
      const inBudget = !useBudget || min === null || (min <= hi && max >= lo);
      const matches = chosen.every(([key, value]) => !value || (card.dataset[key] || '').split(' ').includes(value));
      const visible = inBudget && matches;
      card.hidden = !visible;
      if (visible) { shown++; if (useBudget && min === null) onRequest++; }
    });
    if (count) {
      count.innerHTML = shown === cards.length
        ? `Showing all <b>${cards.length}</b> projects`
        : `<b>${shown}</b> of ${cards.length} projects match`;
    }
    if (pills) {
      const active = [];
      if (useBudget) active.push(['budget', budgetText()]);
      chosen.forEach(([key, value, el]) => { if (value) active.push([key, el.options[el.selectedIndex].text]); });
      pills.innerHTML = active.length
        ? active.map(([key, text]) => `<button type="button" class="fpill" data-clear="${key}" aria-label="Remove filter: ${esc(text)}">${esc(text)} <span aria-hidden="true">×</span></button>`).join('')
        : '<span class="fp-hint">No filters yet. Pick a budget or a filter above to narrow the list.</span>';
      if (onRequest) pills.insertAdjacentHTML('beforeend', `<span class="fp-hint">Includes ${onRequest} project${onRequest === 1 ? '' : 's'} with price on request.</span>`);
    }
    if (reset) reset.hidden = !(useBudget || chosen.some(([, v]) => v));
    if (empty) empty.hidden = shown > 0;
    filters.forEach(f => f.classList.toggle('is-set', !!f.value));
  }

  function updateBudget(changed) {
    if (Number(minInput.value) > Number(maxInput.value)) {
      if (changed === minInput) maxInput.value = minInput.value;
      else minInput.value = maxInput.value;
    }
    fill.style.left = `${(minInput.value / TOP) * 100}%`;
    fill.style.right = `${100 - (maxInput.value / TOP) * 100}%`;
    output.textContent = budgetText();
    if (formBudget && !formBudgetEdited) formBudget.value = budgetActive() ? budgetText() : '';
    // Keep both thumbs reachable when they meet at the top end.
    minInput.style.zIndex = Number(minInput.value) === TOP ? 3 : 2;
    if (presetsBox) presetsBox.querySelectorAll('.bchip').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.lo === +minInput.value && +b.dataset.hi === +maxInput.value)));
    applyFilters();
  }

  if (minInput && maxInput) {
    // Start with every project visible: the full range means "any budget".
    minInput.value = 0;
    maxInput.value = TOP;
    [minInput, maxInput].forEach(input => input.addEventListener('input', () => updateBudget(input)));
    updateBudget(minInput);
  }
  filters.forEach(f => f.addEventListener('change', applyFilters));
  const clearAll = () => {
    filters.forEach(f => { f.value = ''; });
    if (minInput) { minInput.value = 0; maxInput.value = TOP; updateBudget(minInput); } else applyFilters();
  };
  if (reset) reset.addEventListener('click', clearAll);
  if (pills) pills.addEventListener('click', e => {
    const btn = e.target.closest('[data-clear]');
    if (!btn) return;
    const key = btn.dataset.clear;
    if (key === 'budget') { minInput.value = 0; maxInput.value = TOP; updateBudget(minInput); return; }
    const f = filters.find(x => x.dataset.filter === key);
    if (f) { f.value = ''; applyFilters(); }
  });
  document.querySelectorAll('[data-finder-clear]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); clearAll(); }));
  applyFilters();
  if (formBudget) formBudget.addEventListener('input', () => { formBudgetEdited = true; });

  // Every enquiry button sends its topic plus the selected budget.
  document.querySelectorAll('[data-wa-topic]').forEach(link => {
    link.addEventListener('click', () => {
      const where = link.dataset.waCity || city;
      link.href = waUrl([
        `Hi Home4You Realty, I am interested in ${where ? `${where} ` : ''}property.`,
        `Interested in: ${link.dataset.waTopic}`,
        budgetActive() ? `Budget: ${budgetText()}` : '',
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
