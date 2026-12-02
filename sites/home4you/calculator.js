(() => {
  const dialog = document.getElementById('emi-calculator-modal');
  if (dialog) {
    const calculatorFrame = dialog.querySelector('iframe');
    const closeOnEscape = event => {
      if (event.key === 'Escape' && dialog.open) {
        event.preventDefault();
        dialog.close();
      }
    };
    const listenForFrameEscape = () => {
      if (calculatorFrame.contentDocument) {
        calculatorFrame.contentDocument.addEventListener('keydown', closeOnEscape);
      }
    };
    calculatorFrame.addEventListener('load', listenForFrameEscape);
    listenForFrameEscape();

    document.querySelectorAll('[data-open-calculator]').forEach(button => {
      button.addEventListener('click', () => {
        const nav = document.querySelector('.nav.open');
        const menuButton = document.querySelector('.menu-toggle');
        if (nav && menuButton) {
          nav.classList.remove('open');
          menuButton.setAttribute('aria-expanded', 'false');
          menuButton.textContent = '☰';
        }
        dialog.showModal();
      });
    });
    dialog.querySelector('[data-close-calculator]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }

  if (new URLSearchParams(window.location.search).get('embed') === '1') {
    document.body.classList.add('calculator-embedded');
  }

  const form = document.getElementById('emi-calculator');
  if (!form) return;

  const fields = {
    amount: { input: document.getElementById('loan-amount'), range: document.getElementById('loan-amount-range') },
    rate: { input: document.getElementById('interest-rate'), range: document.getElementById('interest-rate-range') },
    years: { input: document.getElementById('loan-tenure'), range: document.getElementById('loan-tenure-range') }
  };
  const outputs = {
    emi: document.getElementById('emi-result'),
    principal: document.getElementById('principal-result'),
    interest: document.getElementById('interest-result'),
    total: document.getElementById('total-result'),
    principalBar: document.getElementById('principal-bar'),
    interestBar: document.getElementById('interest-bar'),
    breakdownPercent: document.getElementById('breakdown-percent'),
    schedule: document.getElementById('schedule-body'),
    error: document.getElementById('calculator-error')
  };
  const currency = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });
  const integer = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

  function showInvalidInput() {
    outputs.error.hidden = false;
    outputs.emi.textContent = '—';
    outputs.principal.textContent = '—';
    outputs.interest.textContent = '—';
    outputs.total.textContent = '—';
    outputs.principalBar.style.width = '0%';
    outputs.interestBar.style.width = '0%';
    outputs.breakdownPercent.textContent = '—';
    outputs.schedule.replaceChildren();
  }

  function calculate() {
    const amount = Number(fields.amount.input.value);
    const annualRate = Number(fields.rate.input.value);
    const years = Number(fields.years.input.value);
    const allValid = Object.values(fields).every(({ input }) => input.value !== '' && input.validity.valid)
      && Number.isFinite(amount) && Number.isFinite(annualRate) && Number.isFinite(years);

    Object.values(fields).forEach(({ input }) => input.setAttribute('aria-invalid', String(!input.validity.valid)));
    if (!allValid || amount <= 0 || years <= 0) {
      showInvalidInput();
      return;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 1200;
    const monthlyEmi = monthlyRate === 0
      ? amount / months
      : amount * monthlyRate * ((1 + monthlyRate) ** months) / (((1 + monthlyRate) ** months) - 1);
    let balance = amount;
    let accruedInterest = 0;
    const schedule = [];

    for (let month = 1; month <= months; month += 1) {
      const interest = balance * monthlyRate;
      const principal = Math.min(balance, monthlyEmi - interest);
      balance = Math.max(0, balance - principal);
      accruedInterest += interest;

      const yearIndex = Math.ceil(month / 12) - 1;
      if (!schedule[yearIndex]) schedule[yearIndex] = { principal: 0, interest: 0, balance: 0, months: 0 };
      schedule[yearIndex].principal += principal;
      schedule[yearIndex].interest += interest;
      schedule[yearIndex].balance = balance;
      schedule[yearIndex].months += 1;
    }

    const totalPayment = amount + accruedInterest;
    const principalShare = (amount / totalPayment) * 100;
    const interestShare = 100 - principalShare;
    outputs.error.hidden = true;
    outputs.emi.textContent = currency.format(monthlyEmi);
    outputs.principal.textContent = currency.format(amount);
    outputs.interest.textContent = currency.format(accruedInterest);
    outputs.total.textContent = currency.format(totalPayment);
    outputs.principalBar.style.width = `${principalShare}%`;
    outputs.interestBar.style.width = `${interestShare}%`;
    outputs.breakdownPercent.textContent = `${integer.format(principalShare)}% principal · ${integer.format(interestShare)}% interest`;
    outputs.schedule.innerHTML = schedule.map((year, index) => `
      <tr>
        <td>Year ${index + 1}${year.months < 12 ? ` · ${year.months} months` : ''}</td>
        <td>${currency.format(year.principal)}</td>
        <td>${currency.format(year.interest)}</td>
        <td>${currency.format(year.balance)}</td>
      </tr>
    `).join('');
  }

  Object.values(fields).forEach(({ input, range }) => {
    input.addEventListener('input', () => {
      if (input.value !== '' && input.validity.valid) range.value = input.value;
      calculate();
    });
    range.addEventListener('input', () => {
      input.value = range.value;
      calculate();
    });
  });

  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      Object.values(fields).forEach(({ input, range }) => {
        range.value = input.value;
      });
      calculate();
    }, 0);
  });

  calculate();
})();
