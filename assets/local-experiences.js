(() => {
  const filters = document.querySelector('[fs-cmsfilter-element="filters"]');
  const list = document.querySelector('[fs-cmsfilter-element="list"]');
  if (!filters || !list) return;

  const categorySelector = '[fs-cmsfilter-field="categories"]';
  const items = [...list.children];
  const choices = [...filters.querySelectorAll('input[type="radio"]')];
  const categories = items.map(item =>
    [...item.querySelectorAll(categorySelector)].map(tag => tag.textContent.trim()));

  function update() {
    const selected = choices.findIndex(choice => choice.checked);
    const category = choices[selected]?.closest('label').querySelector(categorySelector).textContent.trim();
    choices.forEach((choice, index) => {
      choice.closest('label').classList.toggle('is-active', index === selected);
    });
    items.forEach((item, index) => {
      item.hidden = selected > 0 && !categories[index].includes(category);
    });
  }

  choices.forEach((choice, index) => {
    const label = choice.closest('label');
    choice.id = `experience-category-${index}`;
    label.htmlFor = choice.id;
    label.querySelector(categorySelector).removeAttribute('for');
    label.style.position = 'relative';
    Object.assign(choice.style, { display: 'block', position: 'absolute', opacity: '0' });
    choice.addEventListener('focus', () => { label.style.outline = '2px solid currentColor'; });
    choice.addEventListener('blur', () => { label.style.outline = ''; });
    choice.addEventListener('change', update);
  });

  filters.querySelector('form')?.addEventListener('submit', event => event.preventDefault());
  update();
})();
