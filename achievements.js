(() => {
  const KEY = 'unbrokenAchievements';
  const lifetimeCounters = { finalFightWins: 'unbrokenFinalFightWins', deanWins: 'unbrokenDeanWins' };
  const readCounter = key => {
    try { const value = Number.parseInt(original.get.call(localStorage, key) || '0', 10); return Number.isFinite(value) && value > 0 ? value : 0; } catch (_) { return 0; }
  };
  const writeCounter = (key, value) => {
    const parsed = Number.parseInt(String(value), 10);
    const safe = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    try { original.set.call(localStorage, key, String(Math.max(readCounter(key), safe))); } catch (_) {}
  };
  const definitions = [
    { id: 1, name: 'THE LAST ILLUMINATION', description: 'Get all the characters, and see what happens next.', image: 'achievement1.png' },
    { id: 2, name: 'A MOMENT OUT OF ORDER', description: 'Do business with Business even when there are no characters remaining.', image: 'achievement2.png' },
    { id: 3, name: 'WHEN THE FLOWERS STOPPED GROWING', description: 'Win with Detonator against Caldera in a DIFFERENT way, then face the consequences.', image: 'achievement3.png' },
    { id: 4, name: 'PARTY POOPER', description: 'Master EVERY tarot card.', image: 'achievement4.png' },
    { id: 5, name: 'TERMS AND CONDITIONS', description: 'Try to remember something as Finn while facing off against Martial Artist.', image: 'achievement5.png' },
    ...Array.from({ length: 5 }, (_, i) => ({ id: i + 6, name: '???', description: 'Coming soon!' }))
  ];
  const original = {
    get: Storage.prototype.getItem,
    set: Storage.prototype.setItem,
    remove: Storage.prototype.removeItem,
    clear: Storage.prototype.clear
  };
  const read = () => {
    try {
      const parsed = JSON.parse(original.get.call(localStorage, KEY) || '[]');
      return Array.isArray(parsed) ? [...new Set(parsed.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= 10))] : [];
    } catch (_) { return []; }
  };
  const save = ids => {
    try { original.set.call(localStorage, KEY, JSON.stringify([...new Set(ids)].sort((a, b) => a - b))); } catch (_) {}
  };
  const applyPermanentUnlocks = ids => {
    try {
      if (ids.includes(1)) original.set.call(localStorage, 'finalFightCompleted', 'true');
      if (ids.includes(3)) original.set.call(localStorage, 'unbrokenBoomRouteBeaten', '1');
      if (ids.includes(4)) original.set.call(localStorage, 'unbrokenDoppelDefeated', '1');
    } catch (_) {}
  };
  
  try {
    Storage.prototype.setItem = function(key, value) {
      if (this === localStorage && Object.values(lifetimeCounters).includes(String(key))) { writeCounter(String(key), value); return; }
      if (this === localStorage && String(key) === KEY) {
        const incoming = (() => { try { const v = JSON.parse(String(value)); return Array.isArray(v) ? v : []; } catch (_) { return []; } })();
        const merged = [...read(), ...incoming.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= 10)];
        save(merged);
        applyPermanentUnlocks(merged);
        return;
      }
      return original.set.call(this, key, value);
    };
    Storage.prototype.removeItem = function(key) {
      if (this === localStorage && Object.values(lifetimeCounters).includes(String(key))) return;
      if (this === localStorage && String(key) === KEY) return;
      return original.remove.call(this, key);
    };
    Storage.prototype.clear = function() {
      if (this !== localStorage) return original.clear.call(this);
      const ledger = read();
      const permanentCounts = Object.values(lifetimeCounters).map(key => [key, readCounter(key)]);
      const phonePermanentFlags = ['finnPhonePermanentlyClosed', 'finnRememberPermanentlyGone'].map(key => [key, original.get.call(localStorage, key)]);
      const result = original.clear.call(this);
      if (ledger.length) save(ledger);
      applyPermanentUnlocks(ledger);
      permanentCounts.forEach(([key, value]) => original.set.call(localStorage, key, String(value)));
      phonePermanentFlags.forEach(([key, value]) => { if (value !== null) original.set.call(localStorage, key, value); });
      return result;
    };
  } catch (_) {}

  const prior = read();
  
  try {
    if (original.get.call(localStorage, 'finalFightCompleted') === 'true') prior.push(1);
    if (original.get.call(localStorage, 'unbrokenBoomRouteBeaten') === '1') prior.push(3);
    if (original.get.call(localStorage, 'unbrokenDoppelDefeated') === '1') prior.push(4);
  } catch (_) {}
  save(prior);
  applyPermanentUnlocks(prior);
  Object.values(lifetimeCounters).forEach(key => { if (original.get.call(localStorage, key) === null) original.set.call(localStorage, key, '0'); });
  if (prior.includes(1) && readCounter(lifetimeCounters.finalFightWins) === 0) writeCounter(lifetimeCounters.finalFightWins, 1);
  if (prior.includes(2) && readCounter(lifetimeCounters.deanWins) === 0) writeCounter(lifetimeCounters.deanWins, 1);
  window.getLifetimeCounter = name => lifetimeCounters[name] ? readCounter(lifetimeCounters[name]) : 0;
  window.incrementLifetimeCounter = name => {
    const key = lifetimeCounters[name];
    if (!key) return 0;
    const next = readCounter(key) + 1;
    writeCounter(key, next);
    return readCounter(key);
  };

  let toastTimer = null;
  let pendingToastId = null;
  const showAchievementToast = id => {
    const achievement = definitions.find(item => item.id === id);
    if (!achievement || !document.body) { pendingToastId = id; return; }
    let toast = document.getElementById('achievement-unlock-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'achievement-unlock-toast';
      toast.className = 'achievement-unlock-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.innerHTML = '<div class="achievement-toast-sparks" aria-hidden="true"></div><img class="achievement-toast-image" alt=""><div class="achievement-toast-copy"><span class="achievement-toast-label">Achievement unlocked</span><strong class="achievement-toast-name"></strong></div>';
      document.body.appendChild(toast);
    }
    toast.querySelector('.achievement-toast-image').src = achievement.image || 'achievementLOCKED.png';
    toast.querySelector('.achievement-toast-image').alt = achievement.name;
    toast.querySelector('.achievement-toast-name').textContent = achievement.name;
    const sparks = toast.querySelector('.achievement-toast-sparks');
    sparks.replaceChildren();
    for (let i = 0; i < 12; i++) {
      const spark = document.createElement('i');
      spark.style.setProperty('--spark-angle', `${i * 30}deg`);
      spark.style.setProperty('--spark-delay', `${(i % 4) * 45}ms`);
      sparks.appendChild(spark);
    }
    toast.classList.remove('is-leaving', 'is-visible');
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.classList.remove('is-visible', 'is-leaving'), 450);
    }, 4600);
  };
  document.addEventListener('DOMContentLoaded', () => {
    if (pendingToastId) { showAchievementToast(pendingToastId); pendingToastId = null; }
  }, { once: true });

  window.achievementDefinitions = definitions;
  window.getAchievements = read;
  window.unlockAchievement = id => {
    const n = Number(id);
    if (!Number.isInteger(n) || n < 1 || n > 5) return false;
    const ids = read();
    if (ids.includes(n)) { applyPermanentUnlocks(ids); return false; }
    ids.push(n);
    save(ids);
    applyPermanentUnlocks(ids);
    showAchievementToast(n);
    try { window.dispatchEvent(new Event('achievements:changed')); } catch (_) {}
    try {
      if (window.gameState) {
        if (n === 1) window.gameState.hasBeatenFinalFight = true;
        if (n === 3) window.gameState.hasBeatenBoomRoute = true;
        if (n === 4) window.gameState.hasBeatenDoppel = true;
      }
    } catch (_) {}
    return true;
  };
})();
