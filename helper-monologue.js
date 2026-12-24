(() => {
  const SEEN_KEY = 'unbrokenHelperMonologueSeen';
  const lines = [
    'Congratulations.',
    "You're halfway done with this hell.",
    '…',
    'I wish you good luck...',
    'On the rest of your journey.'
  ];
  let started = false;
  const unlockedAll = () => {
    try {
      const ids = typeof window.getAchievements === 'function'
        ? window.getAchievements()
        : JSON.parse(localStorage.getItem('unbrokenAchievements') || '[]');
      return [1, 2, 3, 4, 5].every(id => ids.includes(id));
    } catch (_) { return false; }
  };
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  async function run() {
    if (started || !unlockedAll()) return;
    try { if (localStorage.getItem(SEEN_KEY) === '1') return; } catch (_) { return; }
    started = true;
    try { localStorage.setItem(SEEN_KEY, '1'); } catch (_) {}
    const curtain = document.getElementById('loading-overlay');
    for (let i = 0; curtain && i < 100 && curtain.isConnected; i++) await wait(100);
    await wait(450);
    const overlay = document.createElement('div');
    overlay.id = 'helper-monologue-overlay';
    Object.assign(overlay.style, {
      position: 'fixed', inset: '0', zIndex: '2147483647', background: '#000',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px', boxSizing: 'border-box', pointerEvents: 'auto',
      opacity: '1', transition: 'opacity 600ms ease'
    });
    const text = document.createElement('div');
    Object.assign(text.style, {
      maxWidth: '88vw', textAlign: 'center', whiteSpace: 'pre-wrap',
      fontFamily: 'Orbitron, monospace', fontWeight: '700',
      fontSize: 'clamp(1.1rem, 3.4vw, 1.8rem)', lineHeight: '1.5',
      letterSpacing: '.02em', background: 'linear-gradient(to bottom, #a855f7 0%, #fff 100%)',
      color: 'transparent', backgroundClip: 'text', webkitBackgroundClip: 'text',
      webkitTextFillColor: 'transparent'
    });
    overlay.appendChild(text);
    document.body.appendChild(overlay);
    for (const line of lines) {
      text.textContent = '';
      for (const character of line) {
        text.textContent += character;
        await wait(35);
      }
      await wait(1700);
    }
    overlay.style.opacity = '0';
    await wait(650);
    overlay.remove();
    document.querySelectorAll('.screen').forEach(screen => screen.classList.toggle('active', screen.id === 'title-screen'));
  }
  const onReady = () => { setTimeout(() => { run().catch(error => console.error('Helper monologue failed:', error)); }, 250); };
  if (document.readyState === 'complete') onReady();
  else window.addEventListener('load', onReady, { once: true });
})();
