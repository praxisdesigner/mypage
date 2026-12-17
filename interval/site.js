const featureLink = document.getElementById('featured-link');
if (featureLink) {
  const buttons = document.querySelectorAll('[data-feature]');
  const image = featureLink.querySelector('img');
  const cards = new Map(
    Array.from(document.querySelectorAll('.work-grid [data-work]'), card => [card.dataset.work, card])
  );

  // Follow work identifiers and field roles independently of heading level or order.
  for (const button of buttons) {
    const card = cards.get(button.dataset.feature);
    if (!card) {
      button.disabled = true;
      continue;
    }
    button.addEventListener('click', () => {
      const art = card.querySelector('img');
      const title = card.querySelector('[data-title]').textContent;
      image.alt = art.alt;
      image.src = art.src;
      featureLink.href = card.href;
      featureLink.setAttribute('aria-label', title + ' 작품 자세히 보기');
      document.getElementById('featured-title').textContent = title;
      document.getElementById('featured-desc').textContent = card.querySelector('[data-subtitle]').textContent;
      document.getElementById('featured-theme').textContent = card.querySelector('[data-theme]').textContent;
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    });
  }
}

const dialog = document.querySelector('.lightbox');
if (dialog) {
  const opener = document.querySelector('.zoom-open');
  const closer = dialog.querySelector('.zoom-close');
  let previousOverflow;
  opener.addEventListener('click', () => {
    previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });
  closer.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener.focus({ preventScroll: true });
  });
}
