// Replaces images that fail to load after a short grace period with a local placeholder.
(function () {
  const placeholder = '/assets/img/broken-img.png';
  const delayMs = 5000;

  function handleImageError(event) {
    const img = event.target;
    if (!img || img.tagName !== 'IMG' || img.dataset.fallbackApplied) return;
    if (img.getAttribute('src') === placeholder) return;

    const timeoutId = setTimeout(() => {
      if (!img.complete || img.naturalWidth === 0) {
        img.dataset.fallbackApplied = '1';
        img.src = placeholder;
      }
    }, delayMs);

    img.addEventListener('load', () => clearTimeout(timeoutId), { once: true });
  }

  // Error events don't bubble, so listen in the capture phase once on document instead of MutationObserver
  document.addEventListener('error', handleImageError, true);
})();
