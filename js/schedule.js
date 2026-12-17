window.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    window.parent.postMessage({ type: 'close-schedule-modal' }, '*');
  }
});
