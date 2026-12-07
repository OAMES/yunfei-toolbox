for (const button of document.querySelectorAll('[data-prompt]')) {
  button.addEventListener('click', async () => {
    const prompt = document.getElementById(button.dataset.prompt);
    const status = button.parentElement.querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      status.textContent = 'Prompt copied';
    } catch {
      status.textContent = 'Select and copy the prompt above.';
    }
  });
}
