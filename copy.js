const button = document.querySelector('button');
button.addEventListener('click', async () => {
  const status = document.querySelector('[role=status]');
  try {
    await navigator.clipboard.writeText(document.querySelector('pre').textContent);
    status.textContent = 'Copied';
  } catch {
    status.textContent = 'Clipboard unavailable. Select the source below or download SKILL.md.';
  }
});
