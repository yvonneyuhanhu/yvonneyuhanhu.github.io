(() => {
  const dialog = document.getElementById('career-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  document.querySelectorAll('.career-event').forEach(event => {
    const card = event.querySelector('summary');
    card.setAttribute('aria-label', [card.querySelector('h4').textContent,
      card.querySelector('.career-organization').textContent,
      card.querySelector('.career-dates').textContent, 'View details'].join(', '));
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-controls', dialog.id);
    card.addEventListener('click', click => {
      click.preventDefault();
      dialog.querySelector('#career-dialog-title').textContent = card.querySelector('h4').textContent;
      dialog.querySelector('.career-dialog-organization').textContent = card.querySelector('.career-organization').textContent;
      dialog.querySelector('.career-dialog-content').replaceChildren(
        ...Array.from(event.querySelector('.career-event-details').children, child => child.cloneNode(true))
      );
      dialog.showModal();
    });
  });

  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
})();
