const featureLink = document.getElementById('featured-link');
if (featureLink) {
  const buttons = document.querySelectorAll('[data-feature]');
  const image = featureLink.querySelector('img');
  // Use the collection cards as the source for both the preview and its destination.
  for (const button of buttons) {
    const card = document.querySelector('.work-grid a[href="./works/' + button.dataset.feature + '/"]');
    if (!card) continue;
    const art = card.querySelector('img');
    const title = card.querySelector('h3').textContent;
    button.addEventListener('click', () => {
      image.src = art.src;
      image.alt = art.alt;
      featureLink.href = card.href;
      featureLink.setAttribute('aria-label', title + ' 작품 자세히 보기');
      document.getElementById('featured-title').textContent = title;
      document.getElementById('featured-desc').textContent = card.querySelector('p').textContent;
      document.getElementById('featured-theme').textContent = card.querySelector('.card-label span').textContent;
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    });
  }
}

const dialog=document.querySelector('.lightbox');
if(dialog){const opener=document.querySelector('.zoom-open');const closer=dialog.querySelector('.zoom-close');opener.addEventListener('click',()=>{dialog.showModal();document.body.style.overflow='hidden';});closer.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{document.body.style.overflow='';opener.focus();});}
