
const ROUTE_KEY = 'unbrokenDetonatorEnding';
const SAVE_BACKUP_KEY = 'unbrokenBoomRouteSaveBackup';
const MONOLOGUE_KEY = 'unbrokenBoomHelperMonologueHeard';

function updateGiveUpButton() {
  if (localStorage.getItem(ROUTE_KEY) !== '1' || localStorage.getItem(MONOLOGUE_KEY) !== '1') return;
  const title = document.getElementById('title-screen');
  const start = document.getElementById('start-game');
  if (!title || !start || document.getElementById('boom-route-give-up')) return;
  const button = document.createElement('button');
  button.id = 'boom-route-give-up';
  button.type = 'button';
  button.className = 'game-button';
  button.textContent = 'GIVE UP';
  button.setAttribute('aria-label', 'Give up and end the Boom route');
  button.addEventListener('click', () => {
    try {
      const saved = localStorage.getItem(SAVE_BACKUP_KEY);
      if (saved !== null) localStorage.setItem('unbrokenSave', saved);
      localStorage.removeItem(SAVE_BACKUP_KEY);
      localStorage.removeItem(ROUTE_KEY);
      localStorage.removeItem(MONOLOGUE_KEY);
    } catch (e) {}
    document.querySelectorAll('.shop-item[data-character="broken"]').forEach(item => item.classList.remove('boom-route-shop-hidden'));
    location.reload();
  });
  start.insertAdjacentElement('afterend', button);
  
  
  for (let ancestor = button; ancestor; ancestor = ancestor.parentElement) {
    ancestor.classList.remove('boom-route-color-hit');
    ancestor.style.removeProperty('--boom-route-hue');
    ancestor.style.removeProperty('--boom-route-brightness');
    ancestor.style.removeProperty('--boom-route-contrast');
  }
}
const KEEP = new Set([
  'detonator', 'wachi', 'awareness', 'broken', 'fyre', 'eternal', 'jaquavius',
  'subject192', 'martial-artist', 'null', 'panopticon', 'quinn', 'roden',
  'stella', 'knight', 'zero'
]);

function getBoomRouteDialogue() {
  let box = document.getElementById('boom-route-dialogue');
  if (box) return box;
  box = document.createElement('div');
  box.id = 'boom-route-dialogue';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Dialogue');
  box.innerHTML = '<img class="boom-dialogue-sprite" src="helper.gif" alt=""><div class="boom-dialogue-copy"><div class="boom-dialogue-name"></div><div class="boom-dialogue-text" aria-live="polite"></div></div>';
  document.body.appendChild(box);
  requestAnimationFrame(() => { box.style.opacity = '1'; });
  return box;
}

window.playBoomRouteIntro = async function(helper) {
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  
  const unknownSpritePreload = new Image();
  unknownSpritePreload.src = 'unidentified-figure.png';
  window.__boomUnknownSpritePreload = unknownSpritePreload;
  const box = getBoomRouteDialogue();
  const sprite = box.querySelector('.boom-dialogue-sprite');
  const text = box.querySelector('.boom-dialogue-text');
  sprite.src = 'helper.gif';
  box.hidden = false;
  const line = async (value, final = false, holdMs = 1900) => {
    box.hidden = false;
    text.classList.toggle('boom-turn-glitch', final);
    text.textContent = '';
    for (const char of value) {
      text.textContent += char;
      await wait(30);
    }
    if (holdMs > 0) await wait(holdMs);
  };
  const hideFor = async duration => {
    box.hidden = true;
    await wait(duration);
  };
  const linesBeforePause = [
    'Oh.',
    "So that's what happened.",
    'I wondered why it had become so quiet.',
    'I can no longer hear them.',
    'Not their voices. Not their footsteps. Not even their little arguments.',
    'You took them away.',
    'You took almost all of them away.',
    'And him...',
    "You have done something rather remarkable to him, haven't you?"
  ];
  for (const value of linesBeforePause) await line(value);
  
  await line("The Sunlight's systems are practically in pieces. His little world is falling apart, and he cannot even bring himself to...", false, 0);
  await hideFor(1000);
  await line('Hm?');
  await line("Oh, not now. I'm speaking.");
  box.hidden = true;
  await wait(1000);
  if (helper) helper.sprite = 'helper-confused.png';
  sprite.src = 'helper-confused.png';
  const enemySprite = document.getElementById('enemy-sprite');
  if (enemySprite) enemySprite.src = 'helper-confused.png';
  await wait(1000);
  await line('...Really?');
  await line("You couldn't have waited just a moment longer?");
  await hideFor(2000);
  await line('Fine.');
  await line('YOUR TURN.', true, 1900);
  box.hidden = true;
  try { localStorage.setItem('unbrokenBoomHelperMonologueHeard', '1'); } catch (e) {}
};

window.playBoomRouteFinale = async function() {
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const box = getBoomRouteDialogue();
  const sprite = box.querySelector('.boom-dialogue-sprite');
  const name = box.querySelector('.boom-dialogue-name');
  const text = box.querySelector('.boom-dialogue-text');
  if (sprite) sprite.src = 'unidentified-figure.png';
  if (name) name.textContent = '???';
  box.style.background = 'rgba(0,0,0,.58)';
  box.style.borderColor = '#FFD700';
  box.style.boxShadow = '0 0 18px rgba(255,215,0,.12)';
  box.style.opacity = '1';
  box.hidden = false;
  if (text) text.classList.remove('boom-turn-glitch');
  const lines = [
    '...',
    'You know you get nothing doing this, right?',
    'You wasted your time.',
    'And whenever you want to play this route again...',
    "I'll be here to tear it away."
  ];
  for (let i = 0; i < lines.length; i++) {
    const value = lines[i];
    if (!text) break;
    
    
    window.__BOOM_ROUTE_BATTLE_GLITCH__ = i === lines.length - 1;
    text.classList.remove('boom-turn-glitch');
    text.textContent = '';
    for (const char of value) {
      text.textContent += char;
      await wait(34);
    }
    await wait(1900);
  }
  box.hidden = true;
  window.__BOOM_ROUTE_BATTLE_GLITCH__ = false;
  window.__BOOM_ROUTE_RESET__ = true;
  window.__BOOM_ROUTE_FINISHED__ = true;
  document.documentElement.classList.remove('boom-route-glitch');
  document.body.classList.remove('boom-route-glitch');
  if (typeof window.delete_void === 'function') {
    window.delete_void();
  } else {
    try {
      const finalFlag = localStorage.getItem('finalFightCompleted');
      const boomFlag = localStorage.getItem('unbrokenBoomRouteBeaten');
      const hollowgreenSave = localStorage.getItem('hollowgreen_save');
      localStorage.clear();
      if (finalFlag !== null) localStorage.setItem('finalFightCompleted', finalFlag);
      if (boomFlag !== null) localStorage.setItem('unbrokenBoomRouteBeaten', boomFlag);
      if (hollowgreenSave !== null) localStorage.setItem('hollowgreen_save', hollowgreenSave);
      localStorage.removeItem(ROUTE_KEY);
      localStorage.removeItem(MONOLOGUE_KEY);
      localStorage.removeItem(SAVE_BACKUP_KEY);
    } catch (e) {}
    window.__detonatorRouteActive = false;
    window.__BOOM_ROUTE_BATTLE_GLITCH__ = false;
    document.documentElement.classList.remove('boom-route-glitch');
    document.body.classList.remove('boom-route-glitch');
    location.reload();
  }
};

function activateDetonatorRoute() {
  if (window.__detonatorRouteActive) return true;
  if (!window.characters || !window.additionalCharacters || !window.gameState) return false;
  
  try {
    if (localStorage.getItem(SAVE_BACKUP_KEY) === null) {
      const save = localStorage.getItem('unbrokenSave');
      if (save !== null) localStorage.setItem(SAVE_BACKUP_KEY, save);
    }
  } catch (e) {}
  window.__detonatorRouteActive = true;

  const state = window.gameState;
  const brokenWasUnlocked = Array.isArray(state.unlockedCharacters) && state.unlockedCharacters.includes('broken');
  const allowed = key => KEEP.has(String(key).toLowerCase());

  function lockTitleButtons() {
    const title = document.getElementById('title-screen');
    if (!title) return;
    title.classList.add('boom-route-title-lock');
    title.querySelectorAll('button, a, input, select, [role="button"]').forEach(control => {
      if (control.id === 'start-game' || control.id === 'boom-route-give-up') return;
      if ('disabled' in control) control.disabled = true;
      control.setAttribute('aria-hidden', 'true');
      control.tabIndex = -1;
    });
  }

  function restrictCast() {
    lockTitleButtons();
    for (const registry of [window.characters, window.additionalCharacters]) {
      for (const key of Object.keys(registry)) {
        if (!allowed(key)) delete registry[key];
      }
    }
    const valid = (state.unlockedCharacters || []).filter(key => allowed(key) && (key !== 'broken' || brokenWasUnlocked));
    state.unlockedCharacters = [...new Set(valid)];
    state.purchasedCharacters = (state.purchasedCharacters || []).filter(key => allowed(key) && key !== 'broken');

    
    document.querySelectorAll('.shop-item[data-character]').forEach(item => {
      const key = String(item.dataset.character || '').toLowerCase();
      if (!allowed(key)) item.remove();
      else if (key === 'broken') item.classList.add('boom-route-shop-hidden');
    });
    document.querySelectorAll('.character-card[data-character]').forEach(card => {
      const key = String(card.dataset.character || '').toLowerCase();
      
      
      if (key !== 'detonator') card.remove();
    });
    document.querySelectorAll('#debug-enemy-select option').forEach(option => {
      const key = String(option.value || '').toLowerCase();
      if (key && (!allowed(key) || (key === 'broken' && !brokenWasUnlocked))) option.remove();
    });
    try { localStorage.setItem(ROUTE_KEY, '1'); } catch (e) {}
    try {
      const save = JSON.parse(localStorage.getItem('unbrokenSave') || '{}');
      save.unlockedCharacters = state.unlockedCharacters;
      save.purchasedCharacters = state.purchasedCharacters;
      localStorage.setItem('unbrokenSave', JSON.stringify(save));
    } catch (e) {}
  }

  restrictCast();
  const style = document.createElement('style');
  style.id = 'detonator-route-style';
  style.textContent = `
    #title-screen.boom-route-title-lock button:not(#start-game):not(#boom-route-give-up),
    #title-screen.boom-route-title-lock a,
    #title-screen.boom-route-title-lock input,
    #title-screen.boom-route-title-lock select,
    #title-screen.boom-route-title-lock [role="button"] { display: none !important; }
    html.boom-route-glitch, body.boom-route-glitch { animation: none !important; filter: none !important; }
    #boom-route-dialogue[hidden] { display: none !important; }
    .boom-route-shop-hidden { display: none !important; }
    #boom-route-dialogue {
      position: fixed; left: 50%; bottom: 3.5vh; transform: translateX(-50%);
      width: min(96%, 720px); max-width: 720px; box-sizing: border-box; padding: .6rem;
      z-index: 2147482500; display: flex; align-items: flex-start; gap: .6rem;
      pointer-events: none; opacity: 0; transition: opacity 260ms ease;
      background: rgba(20,20,20,.96); border: 2px solid #FFD700; border-radius: 12px;
    }
    #boom-route-dialogue .boom-dialogue-sprite {
      width: 56px; height: 56px; object-fit: cover; border-radius: 8px;
      border: 1.5px solid rgba(255,215,0,.12); filter: none !important;
    }
    #boom-route-dialogue .boom-dialogue-copy { flex: 1; display: flex; flex-direction: column; gap: .25rem; }
    #boom-route-dialogue .boom-dialogue-name { min-height: 1.14em; font-family: Orbitron, monospace; font-weight: 900; color: #FFD700; font-size: .95rem; letter-spacing: .02em; }
    #boom-route-dialogue .boom-dialogue-text { color: #FFD700; font-family: Orbitron, monospace; font-size: .92rem; line-height: 1.2; white-space: pre-wrap; min-height: 1.2rem; }
    #boom-route-dialogue .boom-turn-glitch { color: #fff; text-shadow: 3px 0 #ff1748, -3px 0 #00e5ff; animation: boom-turn-static 90ms steps(2,end) infinite; }
    @keyframes boom-turn-static { 0% { filter: hue-rotate(0deg) contrast(1); transform: translateX(0); } 50% { filter: hue-rotate(160deg) contrast(2); transform: translateX(2px); } 100% { filter: hue-rotate(320deg) contrast(1.7); transform: translateX(-2px); } }
    #boom-route-give-up {
      display: block !important; position: relative !important; z-index: 2147483205 !important;
      margin: .8rem auto 0 !important; padding: .75rem 1.5rem !important;
      border: 2px solid #d6a4ff !important; border-radius: 8px !important;
      background: linear-gradient(135deg, #8e35d1, #4d168b) !important; color: #fff !important;
      box-shadow: 0 0 18px rgba(174,94,255,.55) !important; filter: none !important;
      text-shadow: 0 1px 3px #280847 !important; cursor: pointer !important;
    }
    #boom-route-give-up:hover { background: linear-gradient(135deg, #a64cf0, #6524a9) !important; }
    #boom-route-give-up:focus-visible { outline: 3px solid #fff !important; outline-offset: 3px !important; }
    .boom-route-loss-message {
      color: #ff8a24 !important; font-weight: 1000 !important;
      filter: none !important; animation: none !important; transform: none !important;
      text-shadow: 0 0 12px rgba(255,112,20,.55) !important;
    }
    #battle-screen.boom-route-helper-battle .enemy-section .health-bar-container { visibility: hidden !important; }
    #battle-screen.boom-route-unknown-battle #enemy-sprite { filter: none !important; }
    .boom-route-qte { position: fixed; inset: 0; z-index: 2147483100; display: grid; place-items: center; padding: 1rem; box-sizing: border-box; background: rgba(0,0,0,.84); }
    .boom-route-qte-panel { width: min(92vw, 560px); padding: 1.4rem; box-sizing: border-box; text-align: center; color: #fff3de; background: #17100e; border: 2px solid #ff7a18; border-radius: 14px; box-shadow: 0 0 34px rgba(255,89,0,.35), inset 0 0 24px rgba(255,122,24,.08); font-family: Orbitron, monospace; }
    .boom-route-qte-panel h2 { margin: 0 0 .5rem; color: #ff9a27; font-size: clamp(1.1rem, 4vw, 1.65rem); letter-spacing: .12em; }
    .boom-route-qte-panel p { margin: 0 0 .6rem; color: #f0d2ac; font-size: .88rem; }
    .boom-route-qte-timer { margin: 0 0 .7rem; color: #fff0c1; font: 900 1.35rem/1 Orbitron,monospace; text-shadow: 0 0 10px #ff641b; font-variant-numeric: tabular-nums; }
    .boom-route-qte-area { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
    .boom-route-qte-button { min-width: 150px; min-height: 52px; padding: .7rem 1.2rem; border: 2px solid #ff9b2f; border-radius: 9px; color: #fff5e7; background: linear-gradient(180deg,#a43112,#58180d); font: 900 1rem Orbitron,monospace; cursor: pointer; box-shadow: 0 0 18px rgba(255,83,12,.27); }
    .boom-route-qte-button:active { transform: scale(.96); }
    .boom-route-qte-track { position: relative; width: min(100%, 430px); height: 32px; border: 1px solid #a75627; border-radius: 6px; background: #271713; overflow: hidden; }
    .boom-route-qte-band { position: absolute; left: 45%; width: 10%; top: 0; bottom: 0; background: rgba(255,174,43,.55); box-shadow: 0 0 15px #ff9e27; }
    .boom-route-qte-marker { position: absolute; top: 0; bottom: 0; width: 4px; background: #fff8db; box-shadow: 0 0 10px #ff6a00; transform: translateX(-50%); }
    .boom-route-qte-count { color: #ffb648; font-size: 1.4rem; font-weight: 900; }
    .boom-route-qte-sequence { color: #fff2d8; font-size: 2rem; letter-spacing: .22em; }
    .boom-route-qte-pad { display: grid; grid-template-columns: repeat(4, 54px); gap: .45rem; }
    .boom-route-qte-button.direction { min-width: 54px; width: 54px; min-height: 48px; padding: .4rem; font-size: 1.25rem; }
    #boom-route-parried { position: fixed; z-index: 2147483200; left: 50%; top: 44%; transform: translate(-50%,-50%); color: #ff4a12; font: 1000 clamp(3rem, 12vw, 8rem)/1 Orbitron,monospace; letter-spacing: .1em; text-shadow: 0 0 8px #ff4c12, 0 0 24px #ff2800, 5px 2px 0 #ffb222; animation: boom-parried-flare 120ms steps(2,end) infinite; pointer-events: none; }
    @keyframes boom-parried-flare { 0% { opacity: 1; filter: brightness(1.2); } 50% { opacity: .72; filter: brightness(2.1) saturate(1.5); transform: translate(calc(-50% + 3px),-50%) skewX(-3deg); } 100% { opacity: 1; filter: brightness(1.4); } }
    @keyframes boom-route-colors {
      0% { filter: hue-rotate(0deg) saturate(1.22) contrast(1.04); }
      16% { filter: hue-rotate(55deg) saturate(1.28) contrast(1.05); }
      33% { filter: hue-rotate(118deg) saturate(1.22) contrast(1.04); }
      50% { filter: hue-rotate(180deg) saturate(1.30) contrast(1.05); }
      66% { filter: hue-rotate(242deg) saturate(1.22) contrast(1.04); }
      83% { filter: hue-rotate(305deg) saturate(1.28) contrast(1.05); }
      100% { filter: hue-rotate(360deg) saturate(1.22) contrast(1.04); }
    }
    .boom-route-color-hit {
      filter: hue-rotate(var(--boom-route-hue)) brightness(var(--boom-route-brightness)) contrast(var(--boom-route-contrast)) !important;
    }
  `;
  document.head.appendChild(style);
  document.documentElement.classList.add('boom-route-glitch');
  document.body.classList.add('boom-route-glitch');

  
  const colorRestoreTimers = new WeakMap();
  const isBoomRouteGlitchProtected = el => {
    if (el.closest('#boom-route-give-up, .boom-route-loss-message')) return true;
    return !!el.querySelector('#boom-route-give-up, .boom-route-loss-message');
  };
  const isBattleUiGlitchLocked = el => {
    if (window.__BOOM_ROUTE_BATTLE_GLITCH__) return false;
    const battle = document.getElementById('battle-screen');
    return !!battle && (el === battle || battle.contains(el) || el.contains(battle));
  };
  setInterval(() => {
    if (window.__BOOM_ROUTE_FINISHED__) return;
    const targets = document.querySelectorAll('body *:not(script):not(style)');
    targets.forEach(el => {
      if (isBoomRouteGlitchProtected(el) || isBattleUiGlitchLocked(el) || el.closest('#boom-route-dialogue') || el.closest('#boom-route-parried') || el.closest('.boom-route-qte')) return;
      const dialogue = el.closest('#boom-route-dialogue');
      if (dialogue && !el.matches('.boom-dialogue-text.boom-turn-glitch')) return;
      if (Math.random() > 0.12) return;
      const previousTimer = colorRestoreTimers.get(el);
      if (previousTimer) clearTimeout(previousTimer);
      el.style.setProperty('--boom-route-hue', Math.floor(Math.random() * 360) + 'deg');
      el.style.setProperty('--boom-route-brightness', (0.78 + Math.random() * 0.48).toFixed(2));
      el.style.setProperty('--boom-route-contrast', (1.15 + Math.random() * 0.65).toFixed(2));
      el.classList.add('boom-route-color-hit');
      colorRestoreTimers.set(el, setTimeout(() => {
        el.classList.remove('boom-route-color-hit');
        el.style.removeProperty('--boom-route-hue');
        el.style.removeProperty('--boom-route-brightness');
        el.style.removeProperty('--boom-route-contrast');
        colorRestoreTimers.delete(el);
      }, 100));
    });
  }, 70);

  
  
  const echoLayer = document.createElement('div');
  echoLayer.id = 'boom-route-echo-layer';
  echoLayer.setAttribute('aria-hidden', 'true');
  echoLayer.inert = true;
  echoLayer.style.cssText = 'position:fixed;inset:0;z-index:2147483001;pointer-events:none;overflow:hidden;';
  document.documentElement.appendChild(echoLayer);
  const currentlyHidden = new WeakSet();

  function glitchEchoOne() {
    if (window.__BOOM_ROUTE_FINISHED__) return;
    const candidates = Array.from(document.body.querySelectorAll('*')).filter(el => {
      if (currentlyHidden.has(el) || el.matches('script,style,link,meta,iframe,audio,video,canvas,input,textarea,select,option')) return false;
      if (isBoomRouteGlitchProtected(el) || isBattleUiGlitchLocked(el) || el.closest('#boom-route-dialogue') || el.closest('#boom-route-parried') || el.closest('.boom-route-qte')) return false;
      const rect = el.getBoundingClientRect();
      if (rect.width < 14 || rect.height < 12 || rect.width > innerWidth * .58 || rect.height > innerHeight * .48) return false;
      const cs = getComputedStyle(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden' && Number(cs.opacity) > .05;
    });
    if (!candidates.length) return;

    const original = candidates[Math.floor(Math.random() * candidates.length)];
    const rect = original.getBoundingClientRect();
    const cs = getComputedStyle(original);
    const copy = original.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.querySelectorAll('[id],script,style,iframe,audio,video,object,embed').forEach(node => {
      if (node.matches('script,style,iframe,audio,video,object,embed')) node.remove();
      else node.removeAttribute('id');
    });
    const width = Math.min(rect.width, innerWidth * .58);
    const height = Math.min(rect.height, innerHeight * .48);
    const x = Math.random() * Math.max(1, innerWidth - width);
    const y = Math.random() * Math.max(1, innerHeight - height);
    copy.style.setProperty('position', 'absolute', 'important');
    copy.style.setProperty('display', cs.display === 'inline' ? 'inline-block' : (cs.display === 'contents' ? 'block' : cs.display), 'important');
    copy.style.setProperty('left', x + 'px', 'important');
    copy.style.setProperty('top', y + 'px', 'important');
    copy.style.setProperty('width', width + 'px', 'important');
    copy.style.setProperty('height', height + 'px', 'important');
    copy.style.setProperty('max-width', 'none', 'important');
    copy.style.setProperty('max-height', 'none', 'important');
    copy.style.setProperty('margin', '0', 'important');
    copy.style.setProperty('box-sizing', 'border-box', 'important');
    copy.style.setProperty('overflow', 'hidden', 'important');
    copy.style.setProperty('opacity', '.88', 'important');
    copy.style.setProperty('pointer-events', 'none', 'important');
    copy.style.setProperty('filter', 'hue-rotate(' + Math.floor(Math.random() * 360) + 'deg) contrast(1.35) saturate(1.5)', 'important');
    copy.style.setProperty('outline', '1px solid rgba(120,220,255,.75)', 'important');
    copy.style.setProperty('box-shadow', '3px 0 rgba(255,40,100,.55), -3px 0 rgba(40,220,255,.45)', 'important');
    echoLayer.appendChild(copy);

    const oldOpacity = original.style.getPropertyValue('opacity');
    const oldPriority = original.style.getPropertyPriority('opacity');
    currentlyHidden.add(original);
    original.style.setProperty('opacity', '0', 'important');
    const duration = 220 + Math.random() * 420;
    setTimeout(() => {
      if (oldOpacity) original.style.setProperty('opacity', oldOpacity, oldPriority);
      else original.style.removeProperty('opacity');
      currentlyHidden.delete(original);
      copy.remove();
    }, duration);
  }

  setInterval(() => {
    if (Math.random() < .88) glitchEchoOne();
    if (Math.random() < .24) setTimeout(glitchEchoOne, 90 + Math.random() * 180);
  }, 190);

  
  const observer = new MutationObserver(() => { restrictCast(); updateGiveUpButton(); });
  observer.observe(document.body, { childList: true, subtree: true });
  updateGiveUpButton();
  setInterval(updateGiveUpButton, 500);
  return true;
}

if (localStorage.getItem(ROUTE_KEY) === '1') {
  const timer = setInterval(() => {
    if (activateDetonatorRoute()) clearInterval(timer);
  }, 60);
  setTimeout(() => clearInterval(timer), 12000);
}
