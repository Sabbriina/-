window.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    window.parent.postMessage({ type: 'close-schedule-modal' }, '*');
  }
});

document.querySelectorAll('.schedule-list > div').forEach(function (card) {
  const status = Array.from(card.querySelectorAll('span')).find(function (span) {
    return span.textContent.trim() === '售票' || span.textContent.trim() === '免費';
  });

  if (!status) return;

  const isTicketed = status.textContent.trim() === '售票';
  card.classList.toggle('border-coral', isTicketed);
  card.classList.toggle('border-teal', !isTicketed);
});
