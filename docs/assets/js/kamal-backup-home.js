// Copy buttons on the kamal-backup home page: each copies the code beside it.
(() => {
  for (const button of document.querySelectorAll('.kb-copy')) {
    button.addEventListener('click', async () => {
      const box = button.closest('.kb-install, .kb-scene');
      const code = box && box.querySelector('code');
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent.trim() + '\n');
        button.textContent = 'Copied';
      } catch (_) {
        button.textContent = 'Select and copy';
      }
      setTimeout(() => { button.textContent = 'Copy'; }, 1600);
    });
  }
})();
