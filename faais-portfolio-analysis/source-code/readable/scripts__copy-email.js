const copyBtn = document.getElementById('copy-email-btn');
const copyStatus = document.getElementById('copy-status');

if (copyBtn instanceof HTMLButtonElement && copyStatus) {
  const email = copyBtn.dataset.email || 'faaisbinkasim@gmail.com';
  copyBtn.addEventListener('click', async () => {
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await Promise.race([
          navigator.clipboard.writeText(email).then(() => {
            ok = true;
          }),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      copyBtn.textContent = 'Copied';
      copyBtn.setAttribute('data-copied', 'true');
      copyStatus.textContent = 'Email copied to clipboard.';
    } else {
      copyStatus.textContent = `Copy unavailable; use ${email}.`;
    }
  });
}
