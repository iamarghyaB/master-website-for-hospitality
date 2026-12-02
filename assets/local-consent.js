(() => {
  const storageKey = 'hotel6000-cookie-preferences';
  const labels = {
    title: 'Your privacy is important',
    description: 'We use cookies on our website to optimize your visit - naturally only with your consent.',
    categories: ['Allow necessary cookies', 'Allow statistics cookies', 'Allow marketing cookies'],
    actions: ['Accept None', 'Save Selection', 'Accept All'],
  };

  let preferences = null;
  try {
    preferences = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    // The dialog also works when the browser blocks persistent storage.
  }

  const overlay = document.createElement('div');
  overlay.className = 'hotel-consent';
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="hotel-consent__panel" role="dialog" aria-modal="true" aria-labelledby="hotel-consent-title">
      <div class="hotel-consent__header">
        <div class="hotel-consent__title" id="hotel-consent-title">${labels.title}</div>
        <div class="hotel-consent__logo" aria-hidden="true"></div>
      </div>
      <p class="hotel-consent__text">${labels.description}</p>
      <div class="hotel-consent__options">
        ${labels.categories.map((label, i) => `
          <div class="hotel-consent__option">
            <span id="hotel-consent-option-${i}">${label}</span>
            <button class="hotel-consent__switch" type="button" role="switch"
              aria-labelledby="hotel-consent-option-${i}" aria-checked="${i === 0}" ${i === 0 ? 'disabled' : ''}></button>
          </div>`).join('')}
      </div>
      <div class="hotel-consent__actions">
        ${labels.actions.map((label, i) => `<button type="button" data-consent-action="${i}">${label}</button>`).join('')}
      </div>
    </div>`;

  const logo = document.querySelector('.makezaa-header-mark')?.cloneNode(true);
  if (logo) overlay.querySelector('.hotel-consent__logo').append(logo);
  document.body.append(overlay);

  const switches = [...overlay.querySelectorAll('.hotel-consent__switch:not(:disabled)')];
  const controls = [...overlay.querySelectorAll('button:not(:disabled)')];
  let previousFocus;

  function open() {
    previousFocus = document.activeElement;
    switches.forEach((control, index) => {
      control.setAttribute('aria-checked', String(preferences?.[index] === true));
    });
    overlay.hidden = false;
    controls[0].focus({ preventScroll: true });
  }

  function close(next) {
    preferences = next;
    try {
      localStorage.setItem(storageKey, JSON.stringify(preferences));
    } catch {
      // Keep this visit's selection in memory.
    }
    overlay.hidden = true;
    previousFocus?.focus({ preventScroll: true });
  }

  switches.forEach(control => control.addEventListener('click', () => {
    control.setAttribute('aria-checked', String(control.getAttribute('aria-checked') !== 'true'));
  }));

  overlay.querySelectorAll('[data-consent-action]').forEach((button, index) => {
    button.addEventListener('click', () => {
      const selected = switches.map(control => index === 1
        ? control.getAttribute('aria-checked') === 'true' : index === 2);
      close(selected);
    });
  });

  document.querySelectorAll('.privacybee-display-preferences').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      open();
    });
  });

  overlay.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  overlay.addEventListener('wheel', event => {
    if (event.target === overlay) event.preventDefault();
  }, { passive: false });

  if (!preferences) open();
})();
