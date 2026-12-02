(() => {
  const widget = document.getElementById('sb-container');
  if (!widget) return;

  const fallbackTimer = window.setTimeout(showBookingLink, 10000);
  const loader = document.querySelector('script[src*="cdn.simplebooking.it/search-box-script"]');
  loader?.addEventListener('error', showBookingLink, { once: true });

  function showBookingLink() {
    window.clearTimeout(fallbackTimer);
    if (widget.querySelector('.sb')) return;

    const link = document.createElement('a');
    link.className = 'button w-inline-block';
    link.href = 'https://www.simplebooking.it/ibe2/hotel/11766?lang=EN';
    link.textContent = 'Check availability';
    widget.replaceChildren(link);
  }
})();
