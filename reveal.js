// A visual-only, one-shot title reveal. The accessible title never changes.
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  const words = Array.from(document.querySelectorAll('[data-reveal]'), (word) => {
    const overlay = document.createElement('span');
    overlay.className = 'reveal-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    const label = word.textContent.toUpperCase();
    overlay.textContent = label;
    word.append(overlay);
    word.classList.add('is-revealing');
    return {word, overlay, label};
  });
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const started = performance.now();
  let frame = 0;
  function finish() {
    cancelAnimationFrame(frame);
    motion.removeEventListener('change', finish);
    for (const {word, overlay} of words) {
      word.classList.remove('is-revealing');
      overlay.remove();
    }
  }
  function tick(now) {
    const elapsed = now - started;
    if (elapsed >= 660) return finish();
    words.forEach(({word, overlay, label}, index) => {
      const delay = index * 85;
      const revealed = Math.floor(Math.max(0, elapsed - delay) / 530 * label.length);
      const phase = Math.floor(elapsed / 57);
      overlay.textContent = Array.from(label, (char, i) =>
        i < revealed ? char : glyphs[(phase * 11 + i * 7 + label.length * 3) % glyphs.length]
      ).join('');
      overlay.style.transform = `scaleX(${Math.min(1, word.offsetWidth / overlay.offsetWidth)})`;
    });
    frame = requestAnimationFrame(tick);
  }
  motion.addEventListener('change', finish, {once: true});
  frame = requestAnimationFrame(tick);
})();
