// Three small things. The page also works without this file.

const still = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Products tilt towards the mouse and catch the light.
for (const card of document.querySelectorAll('.product')) {
  card.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || still.matches) return;
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    card.style.setProperty('--ry', `${((x - 0.5) * 16).toFixed(1)}deg`);
    card.style.setProperty('--rx', `${((0.5 - y) * 12).toFixed(1)}deg`);
    card.style.setProperty('--gx', `${Math.round(x * 100)}%`);
    card.style.setProperty('--gy', `${Math.round(y * 100)}%`);
  });
  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--rx', '0deg');
  });
}

// 2. The disc turns, and the button stops it. With reduced motion on it stays still.
const disc = document.getElementById('disc');
const player = disc.closest('.player');
const discButton = document.getElementById('disc-button');
const showDiscButton = () => { discButton.hidden = still.matches; };
disc.classList.add('spin');
showDiscButton();
still.addEventListener('change', showDiscButton);
discButton.addEventListener('click', () => {
  const stopped = player.classList.toggle('stopped');
  discButton.setAttribute('aria-label', stopped ? 'Turn the disc' : 'Stop the disc');
});

// 3. The email address only exists after a click, so bots that read the files don't find it.
const showEmail = document.getElementById('show-email');
showEmail.hidden = false;
showEmail.addEventListener('click', () => {
  const address = ['info', ['studiocobalt', 'nl'].join('.')].join(String.fromCharCode(64));
  const link = document.createElement('a');
  link.href = `mail${'to:'}${address}`;
  link.textContent = address;
  link.className = 'pop';
  showEmail.replaceWith(link);
  link.focus();
});
