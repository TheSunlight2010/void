const RETURN_KEY = 'finnVirusWelcomeBack';
const POPUP_ICONS = Array.from({ length: 6 }, function(_, index) {
  return 'popup_icon_' + (index + 1) + '.png';
});
const BATTLE_SPRITES = [
  'finland.png', 'finn_confident.png', 'finn_hyperventilating.png', 'finn_afraid.png', 'finn_remember.png',
  'martial-artist.png', 'martial-artist_smirking.png', 'martial-artist_happy.png', 'martial-artist_bored.png', 'martial-artist_winking.png'
];
const PRELOAD_IMAGES = POPUP_ICONS.concat(BATTLE_SPRITES);
const MARTIAL_ARTIST_POPUP_LINES = [
  'battle_martialartist_intro.wav', 'battle_martialartist_almost_win.wav',
  'battle_martialartist_win.wav', 'battle_martialartist_lose.wav'
];
const PRELOAD_AUDIO = ['poppup_appear.mp3'].concat(MARTIAL_ARTIST_POPUP_LINES);
const POPPUP_TAUNTS = [
  'Aww, struggling already? This is going to be fun!',
  'Oh, this will be fun! Try to keep up, okay?',
  'Awwww. And here I thought you would put up a fight!',
  'Come on, don’t tell me that was your best move!',
  'You can close the window, but you can’t close the gap!',
  'Having fun yet? I know I am.'
];
let savedPhoneBattle = null;
let savedBattleElement = null;
let savedBattleHost = null;

function make(parent, tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = text;
  parent.appendChild(element);
  return element;
}
function pause(ms) {
  return new Promise(function(resolve) { window.setTimeout(resolve, ms); });
}
function preloadImage(path) {
  return new Promise(function(resolve) {
    const image = new Image();
    let settled = false;
    function done() { if (!settled) { settled = true; resolve(); } }
    image.onload = done;
    image.onerror = done;
    image.src = path;
    if (image.complete) done();
  });
}
function preloadVirusAudio() {
  return fetch('VIRUS_DETECTED.mp3').then(function(response) {
    if (!response.ok) throw new Error('Virus audio failed to load');
    return response.arrayBuffer();
  }).then(function(buffer) {
    window.__FINN_VIRUS_AUDIO_DATA = buffer;
  }).catch(function() {});
}
function preloadBattleAudio(path) {
  return fetch(path).then(function(response) {
    if (!response.ok) throw new Error('Battle audio failed to load: ' + path);
    return response.arrayBuffer();
  }).then(function(buffer) {
    if (!window.__FINN_VIRUS_EXTRA_AUDIO) window.__FINN_VIRUS_EXTRA_AUDIO = {};
    window.__FINN_VIRUS_EXTRA_AUDIO[path] = buffer;
  });
}
function preloadedAudioUrl(path, type) {
  const buffers = window.__FINN_VIRUS_EXTRA_AUDIO;
  if (!buffers || !buffers[path]) return path;
  if (!window.__FINN_VIRUS_AUDIO_URLS) window.__FINN_VIRUS_AUDIO_URLS = {};
  if (!window.__FINN_VIRUS_AUDIO_URLS[path]) {
    window.__FINN_VIRUS_AUDIO_URLS[path] = URL.createObjectURL(new Blob([buffers[path]], { type:type }));
  }
  return window.__FINN_VIRUS_AUDIO_URLS[path];
}

function resumeSavedBattle(view) {
  if (!savedPhoneBattle || !savedBattleElement) {
    startBattle(view);
    return;
  }
  while (view.firstChild) view.removeChild(view.firstChild);
  view.className = 'phone-view page-battle';
  view.appendChild(savedBattleElement);
  savedBattleHost = view;
  window.__FINN_PHONE_BATTLE_SUSPENDED = false;
  if (window.__FINN_PHONE_RESUME_POPPUP) window.__FINN_PHONE_RESUME_POPPUP();
}

export default function startFinnVirus(view) {
  if (savedPhoneBattle) {
    resumeSavedBattle(view);
    return;
  }
  let returning = false;
  try {
    returning = localStorage.getItem(RETURN_KEY) === '1';
    localStorage.setItem(RETURN_KEY, '1');
  } catch (error) {  }
  if (!startFinnVirus.hasRun) startFinnVirus.hasRun = returning;
  else returning = true;
  startFinnVirus.hasRun = true;

  view.className = 'phone-view page-virus';
  while (view.firstChild) view.removeChild(view.firstChild);
  const loading = make(view, 'section', 'virus-loader');
  loading.setAttribute('aria-live', 'polite');
  const status = make(loading, 'div', 'virus-loader-status', 'PLEASE WAIT...');
  const percentText = make(loading, 'div', 'virus-loader-percent', '0%');
  const track = make(loading, 'div', 'virus-loader-track');
  const fill = make(track, 'div', 'virus-loader-fill');
  const readyText = make(loading, 'div', 'virus-loader-caption', 'PREPARING SYSTEM');

  let ready = 0;
  let shown = 0;
  let allReady = false;
  const total = PRELOAD_IMAGES.length + PRELOAD_AUDIO.length + 2; 
  const tasks = PRELOAD_IMAGES.map(preloadImage);
  PRELOAD_AUDIO.forEach(function(path) { tasks.push(preloadBattleAudio(path)); });
  tasks.push(preloadVirusAudio());
  tasks.push(Promise.resolve());
  Promise.all(tasks.map(function(task) {
    return Promise.resolve(task).catch(function() {}).then(function() { ready += 1; });
  })).then(function() { allReady = true; });

  const progressTimer = window.setInterval(function() {
    if (!view.classList.contains('page-virus')) {
      window.clearInterval(progressTimer);
      return;
    }
    const target = Math.floor((ready / total) * 100);
    if (shown < target) shown = Math.min(target, shown + 1);
    fill.style.width = shown + '%';
    percentText.textContent = shown + '%';
    status.textContent = shown >= 50 ? 'DOWNLOADING VIRUS...' : 'PLEASE WAIT...';
    readyText.textContent = shown >= 50 ? 'INSTALLING SYSTEM FILES' : 'PREPARING SYSTEM';
    if (allReady && shown >= 100) {
      window.clearInterval(progressTimer);
      window.setTimeout(function() {
        if (view.classList.contains('page-virus')) showDialogue(view, returning);
      }, 260);
    }
  }, 12);
}

async function showDialogue(view, returning) {
  view.className = 'phone-view page-virus page-virus-dialogue';
  while (view.firstChild) view.removeChild(view.firstChild);
  const stage = make(view, 'section', 'virus-dialogue');
  stage.setAttribute('aria-live', 'polite');
  const line = make(stage, 'div', 'virus-dialogue-line', '');
  const lines = returning ? ['Welcome back.'] : [
    "By the way, I'm not stupid.",
    "I know you're there, player!",
    "Let's have fun."
  ];
  for (let index = 0; index < lines.length; index += 1) {
    if (!view.classList.contains('page-virus')) return;
    line.textContent = '';
    line.style.opacity = '1';
    for (const character of lines[index]) {
      if (!view.classList.contains('page-virus')) return;
      line.textContent += character;
      await pause(35);
    }
    await pause(index === lines.length - 1 ? 950 : 1100);
    if (index < lines.length - 1) {
      line.style.opacity = '0';
      await pause(160);
    }
  }
  if (!view.classList.contains('page-virus')) return;
  showInstructions(view);
}

function showInstructions(view) {
  view.className = 'phone-view page-virus page-virus-instructions';
  while (view.firstChild) view.removeChild(view.firstChild);
  const stage = make(view, 'section', 'virus-instructions');
  const instructions = make(stage, 'div', 'virus-instructions-copy',
    "Fight Martial Artist just as normal.\nLook around for any anomalies. They'll occasionally appear around the phone.\nDon't let them build up.\nGet Martial Artist's HP to 0 to win.");
  instructions.setAttribute('role', 'note');
  const ok = make(stage, 'button', 'virus-ok-button', 'OK');
  ok.type = 'button';
  ok.addEventListener('click', function() { startBattle(view); });
}

function startBattle(view) {
  view.className = 'phone-view page-battle';
  while (view.firstChild) view.removeChild(view.firstChild);
  const playerMax = 1000;
  const enemyMax = 5555;
  if (!savedPhoneBattle) {
    savedPhoneBattle = { playerHp:playerMax, enemyHp:enemyMax, healUsesRemaining:Infinity, cooldowns:[0,0,0], turnLocked:false, finished:false, won:null, pendingEnemyTurn:false, anomalyPercent:0, anomalyAlertShown:false, anomalyGameOver:false };
  }
  const battleState = savedPhoneBattle;
  if (!Number.isFinite(battleState.anomalyPercent)) battleState.anomalyPercent = 0;
  if (typeof battleState.anomalyAlertShown !== 'boolean') battleState.anomalyAlertShown = false;
  if (typeof battleState.anomalyGameOver !== 'boolean') battleState.anomalyGameOver = false;
  let playerHp = battleState.playerHp;
  let enemyHp = battleState.enemyHp;
  let healUsesRemaining = battleState.healUsesRemaining === Infinity ? Infinity : (Number.isFinite(battleState.healUsesRemaining) ? battleState.healUsesRemaining : (battleState.healUsed ? 0 : Infinity));
  let cooldowns = Array.isArray(battleState.cooldowns) ? battleState.cooldowns.slice(0, 3) : [0,0,0];
  while (cooldowns.length < 3) cooldowns.push(0);
  let turnLocked = battleState.turnLocked;
  let finished = battleState.finished;
  let enemyTimer = null;
  const battle = make(view, 'section', 'virus-battle');
  savedBattleElement = battle;
  savedBattleHost = view;
  window.__FINN_PHONE_BATTLE_SUSPENDED = false;
  window.__FINN_PHONE_BATTLE_IS_SAVED = function() { return !!savedPhoneBattle && !!savedBattleElement; };
  window.__FINN_PHONE_RESUME_BATTLE = function() { if (savedBattleHost) resumeSavedBattle(savedBattleHost); };
  window.__FINN_PHONE_SUSPEND_BATTLE = function() {
    if (window.__FINN_PHONE_PAUSE_POPPUP) window.__FINN_PHONE_PAUSE_POPPUP();
    if (savedBattleElement && savedBattleHost && savedBattleElement.parentNode === savedBattleHost) {
      savedBattleElement.remove();
      savedBattleHost.className = 'phone-view page-home';
      window.__FINN_PHONE_BATTLE_SUSPENDED = true;
    }
  };
  const closeButton = make(battle, 'button', 'battle-close-button', '×');
  closeButton.type = 'button';
  const anomalyMeter = make(battle, 'div', 'poppup-anomaly-meter');
  anomalyMeter.setAttribute('aria-label', 'Poppup anomaly level');
  make(anomalyMeter, 'div', 'poppup-anomaly-label', 'ANOMALY BAR');
  const anomalyTrack = make(anomalyMeter, 'div', 'poppup-anomaly-track');
  const anomalyFill = make(anomalyTrack, 'div', 'poppup-anomaly-fill');
  const anomalyValue = make(anomalyMeter, 'span', 'poppup-anomaly-value', '0%');
  closeButton.setAttribute('aria-label', 'Close battle and return to phone home');
  const playerPanel = make(battle, 'div', 'battle-side battle-player');
  const playerHpText = make(playerPanel, 'div', 'battle-hp-text', '');
  const playerTrack = make(playerPanel, 'div', 'battle-hp-track');
  const playerFill = make(playerTrack, 'div', 'battle-hp-fill battle-player-fill');
  const playerImage = document.createElement('img');
  playerImage.className = 'battle-sprite';
  playerImage.alt = 'Finn';
  playerImage.src = 'finland.png';
  playerImage.draggable = false;
  playerPanel.appendChild(playerImage);
  make(playerPanel, 'div', 'battle-name', 'FINN');

  make(battle, 'div', 'battle-vs', 'VS');
  const enemyPanel = make(battle, 'div', 'battle-side battle-enemy');
  const enemyHpText = make(enemyPanel, 'div', 'battle-hp-text', '');
  const enemyTrack = make(enemyPanel, 'div', 'battle-hp-track');
  const enemyFill = make(enemyTrack, 'div', 'battle-hp-fill battle-enemy-fill');
  const enemyImage = document.createElement('img');
  enemyImage.className = 'battle-sprite';
  enemyImage.alt = 'Martial Artist';
  enemyImage.src = 'martial-artist_smirking.png';
  enemyImage.draggable = false;
  enemyPanel.appendChild(enemyImage);
  make(enemyPanel, 'div', 'battle-name', 'MARTIAL ARTIST');

  const abilityPanel = make(battle, 'div', 'battle-ability-panel');
  make(abilityPanel, 'h3', 'battle-actions-heading', 'CHOOSE YOUR ACTION');
  const actions = make(abilityPanel, 'div', 'battle-actions');
  const audio = new Audio();
  audio.loop = true;
  audio.volume = .48;
  const soundData = window.__FINN_VIRUS_AUDIO_DATA;
  if (soundData) {
    audio.src = URL.createObjectURL(new Blob([soundData], { type:'audio/mpeg' }));
  } else {
    audio.src = 'VIRUS_DETECTED.mp3';
  }
  window.__FINN_PHONE_BATTLE_AUDIO = audio;
  audio.play().catch(function() {});

  function syncBattleState() {
    battleState.playerHp = playerHp;
    battleState.anomalyPercent = anomalyPercent;
    battleState.enemyHp = enemyHp;
    battleState.healUsesRemaining = healUsesRemaining;
    battleState.cooldowns = cooldowns.slice();
    delete battleState.healUsed;
    battleState.turnLocked = turnLocked;
    battleState.finished = finished;
  }
  function closeBattle() {
    syncBattleState();
    const phoneScreen = view.closest('.phone-screen');
    const home = phoneScreen ? phoneScreen.querySelector('.phone-home-button') : null;
    if (home) home.click();
  }
  closeButton.addEventListener('click', closeBattle);
  function updateBoard() {
    syncBattleState();
    const playerPct = Math.max(0, playerHp / playerMax * 100);
    const enemyPct = Math.max(0, enemyHp / enemyMax * 100);
    playerHpText.textContent = 'HP ' + playerHp + ' / ' + playerMax;
    enemyHpText.textContent = 'HP ' + enemyHp + ' / ' + enemyMax;
    playerFill.style.width = playerPct + '%';
    enemyFill.style.width = enemyPct + '%';
    const finnLeading = playerPct + 5 > enemyPct;
    if (playerPct <= 30) playerImage.src = finnLeading ? 'finn_afraid.png' : 'finn_hyperventilating.png';
    else playerImage.src = finnLeading ? 'finn_confident.png' : 'finland.png';
    if (enemyPct <= 30) enemyImage.src = enemyPct + 5 > playerPct ? 'martial-artist_winking.png' : 'martial-artist_bored.png';
    else enemyImage.src = enemyHp > playerHp ? 'martial-artist_happy.png' : 'martial-artist_smirking.png';
    enemyImage.alt = enemyPct <= 30 ? 'Martial Artist, wounded' : 'Martial Artist';
    playerImage.alt = playerPct <= 30 ? 'Finn, wounded' : 'Finn';
  }
  window.__FINN_PHONE_DEBUG_SET_ENEMY_HP = function(value) {
    const hp = Number(value);
    if (!Number.isFinite(hp) || finished || !view.classList.contains('page-battle')) return false;
    enemyHp = Math.max(0, Math.min(enemyMax, Math.round(hp)));
    updateBoard();
    return enemyHp;
  };
  let anomalyPercent = Math.max(0, Math.min(100, battleState.anomalyPercent));
  function updateAnomalyMeter() {
    anomalyFill.style.width = anomalyPercent + '%';
    anomalyValue.textContent = Math.round(anomalyPercent) + '%';
    anomalyMeter.classList.toggle('is-danger', anomalyPercent >= 75);
  }
  updateAnomalyMeter();
  let defeatScreenScheduled = false;
  let victoryCutsceneStarted = false;
  function showRetryScreen() {
    if (document.querySelector('.finn-retry-screen')) return;
    const overlay = document.createElement('div');
    overlay.className = 'finn-retry-screen';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Retry?');
    const content = document.createElement('div');
    content.className = 'finn-retry-content';
    const title = document.createElement('div');
    title.className = 'finn-retry-title';
    title.textContent = 'RETRY?';
    const ok = document.createElement('button');
    ok.className = 'finn-retry-button';
    ok.type = 'button';
    ok.textContent = 'OK';
    ok.addEventListener('click', function() { window.location.reload(); });
    content.appendChild(title);
    content.appendChild(ok);
    overlay.appendChild(content);
    const phoneScreen = view.closest('.phone-screen');
    if (!phoneScreen || !document.documentElement.classList.contains('finn-hotel-mode')) return;
    phoneScreen.appendChild(overlay);
    ok.focus();
  }
  async function playFinnPhoneEnding() {
    if (victoryCutsceneStarted) return;
    victoryCutsceneStarted = true;
    const phoneScreen = view.closest('.phone-screen');
    if (!phoneScreen) return;
    const battleMusic = window.__FINN_PHONE_BATTLE_AUDIO;
    if (battleMusic) {
      battleMusic.pause();
      try { battleMusic.currentTime = 0; } catch (error) {  }
      window.__FINN_PHONE_BATTLE_AUDIO = null;
    }
    if (window.unlockAchievement) window.unlockAchievement(5);
    try {
      localStorage.setItem('finnPhonePermanentlyClosed', '1');
      localStorage.setItem('finnRememberPermanentlyGone', '1');
      localStorage.removeItem('finnHotelOnReload');
      localStorage.removeItem('finnHotelUnlockValidated');
      localStorage.removeItem('finnRememberUses');
    } catch (error) {  }
    const ending = document.createElement('section');
    ending.className = 'finn-phone-ending';
    ending.setAttribute('role', 'status');
    ending.setAttribute('aria-live', 'polite');
    phoneScreen.appendChild(ending);
    const copy = make(ending, 'div', 'finn-phone-ending-copy');
    const lines = [
      'Congratulations!',
      'I knew you were worth the trouble!',
      'Good game, by the way!',
      'I look forward to seeing you soon, Player...'
    ];
    for (const text of lines) {
      const line = make(copy, 'div', 'finn-phone-ending-line', '');
      for (const character of text) {
        line.textContent += character;
        await pause(42);
      }
      await pause(700);
    }
    await pause(1400);
    window.location.reload();
  }
  function finishBattle(won) {
    finished = true;
    clearPoppupsForEnd();
    turnLocked = true;
    battleState.won = won;
    syncBattleState();
    Array.from(actions.querySelectorAll('button')).forEach(function(button) { button.disabled = true; });
    if (won) {
      playFinnPhoneEnding();
    } else if (!defeatScreenScheduled) {
      defeatScreenScheduled = true;
      const music = window.__FINN_PHONE_BATTLE_AUDIO;
      if (music) {
        music.pause();
        try { music.currentTime = 0; } catch (error) {  }
        window.__FINN_PHONE_BATTLE_AUDIO = null;
      }
      window.setTimeout(showRetryScreen, 1000);
    }
  }
  const activeMeterAnomalies = new Set();
  function normalizeAnomalyName(name) {
    return String(name || '').trim().toLowerCase();
  }
  function setMeterAnomalyActive(name, active) {
    const key = normalizeAnomalyName(name);
    if (!key || key === 'poppup' || key === 'popup') return;
    if (active) activeMeterAnomalies.add(key);
    else activeMeterAnomalies.delete(key);
  }
  function scaleAnomalyIncrease(amount, name) {
    const increase = Number(amount);
    if (!Number.isFinite(increase) || increase <= 0) return 0;
    const key = normalizeAnomalyName(name);
    if (key === 'google' || key === 'poppup' || key === 'popup') return increase;
    const activeCount = activeMeterAnomalies.size;
    if (activeCount < 3) return increase;
    const multiplier = Math.max(0.1, 1 - (activeCount - 2) * 0.1);
    return increase * multiplier;
  }
  window.__FINN_PHONE_SET_ANOMALY_ACTIVE = setMeterAnomalyActive;
  window.__FINN_PHONE_SCALE_ANOMALY_GAIN = scaleAnomalyIncrease;
  window.__FINN_PHONE_ADD_ANOMALY = function(amount, anomalyName) {
    const increase = arguments.length > 1 ? scaleAnomalyIncrease(amount, anomalyName) : Number(amount);
    if (!Number.isFinite(increase) || increase <= 0 || finished || battleState.anomalyGameOver) return false;
    anomalyPercent = Math.min(100, anomalyPercent + increase);
    battleState.anomalyPercent = anomalyPercent;
    updateAnomalyMeter();
    emitGoogleProgress();
    if (anomalyPercent >= 100) {
      battleState.anomalyGameOver = true;
      finishBattle(false);
      return false;
    }
    return true;
  };
  let googleAnomalyActive = false;
  let googleContribution = 0;
  let googleProgressTimer = null;
  let googleSpawnTimer = null;
  let googleSpawnChance = 30;
  let photosAnomalyActive = false;
  let photosContribution = 0;
  let photosProgressTimer = null;
  let photosSpawnTimer = null;
  let photosSpawnChance = 10;
  function emitGoogleProgress() {
    window.dispatchEvent(new CustomEvent('finn-google-anomaly-update'));
  }
  function activateGoogleAnomaly() {
    if (googleAnomalyActive || finished) return false;
    googleAnomalyActive = true;
    setMeterAnomalyActive('Google', true);
    window.__FINN_PHONE_GOOGLE_ACTIVE = true;
    googleContribution = 10;
    window.__FINN_PHONE_ADD_ANOMALY(10);
    if (!finished) {
      googleProgressTimer = window.setInterval(function() {
        if (!googleAnomalyActive || finished) return;
        googleContribution += 1;
        window.__FINN_PHONE_ADD_ANOMALY(1);
      }, 100);
    }
    emitGoogleProgress();
    return true;
  }
  function stopGoogleAnomaly() {
    if (!googleAnomalyActive) return false;
    googleAnomalyActive = false;
    setMeterAnomalyActive('Google', false);
    window.__FINN_PHONE_GOOGLE_ACTIVE = false;
    if (googleProgressTimer) window.clearInterval(googleProgressTimer);
    googleProgressTimer = null;
    anomalyPercent = Math.max(0, anomalyPercent - googleContribution);
    googleContribution = 0;
    battleState.anomalyPercent = anomalyPercent;
    updateAnomalyMeter();
    emitGoogleProgress();
    return true;
  }
  function clearGoogleForEnd() {
    if (googleProgressTimer) window.clearInterval(googleProgressTimer);
    if (googleSpawnTimer) window.clearTimeout(googleSpawnTimer);
    googleProgressTimer = null;
    googleSpawnTimer = null;
    googleAnomalyActive = false;
    setMeterAnomalyActive('Google', false);
    window.__FINN_PHONE_GOOGLE_ACTIVE = false;
    googleContribution = 0;
    emitGoogleProgress();
    window.__FINN_PHONE_GOOGLE_IS_ACTIVE = null;
    window.__FINN_PHONE_GOOGLE_PROGRESS = null;
    window.__FINN_PHONE_GOOGLE_OPEN = null;
    window.__FINN_PHONE_GOOGLE_STOP = null;
    clearPhotosForEnd();
  }
  window.__FINN_PHONE_GOOGLE_ACTIVE = false;
  window.__FINN_PHONE_GOOGLE_IS_ACTIVE = function() { return googleAnomalyActive; };
  window.__FINN_PHONE_GOOGLE_PROGRESS = function() { return anomalyPercent; };
  window.__FINN_PHONE_GOOGLE_OPEN = function() { return googleAnomalyActive; };
  window.__FINN_PHONE_GOOGLE_STOP = stopGoogleAnomaly;
  function scheduleGoogleSpawn() {
    if (googleSpawnTimer) window.clearTimeout(googleSpawnTimer);
    googleSpawnTimer = window.setTimeout(function() {
      googleSpawnTimer = null;
      if (finished) return;
      if (!googleAnomalyActive && view.classList.contains('page-battle')) {
        if (Math.random() * 100 < googleSpawnChance) {
          googleSpawnChance = 30;
          activateGoogleAnomaly();
        } else googleSpawnChance = Math.min(100, googleSpawnChance + 5);
      }
      scheduleGoogleSpawn();
    }, 6000 + Math.random() * 4000);
  }
  function activatePhotosAnomaly() {
    if (photosAnomalyActive || finished) return false;
    photosAnomalyActive = true;
    setMeterAnomalyActive('Photos', true);
    photosContribution = scaleAnomalyIncrease(20, 'Photos');
    window.__FINN_PHONE_PHOTOS_ALT = Math.random() < 0.1;
    window.__FINN_PHONE_PHOTOS_ACTIVE = true;
    window.__FINN_PHONE_ADD_ANOMALY(photosContribution);
    emitPhotosProgress();
    if (!finished) {
      photosProgressTimer = window.setInterval(function() {
        if (!photosAnomalyActive || finished) return;
        const increase = scaleAnomalyIncrease(1, 'Photos');
        photosContribution += increase;
        window.__FINN_PHONE_ADD_ANOMALY(increase);
        emitPhotosProgress();
      }, 1000);
    }
    return true;
  }
  function emitPhotosProgress() {
    window.dispatchEvent(new CustomEvent('finn-photos-anomaly-update'));
  }
  function stopPhotosAnomaly() {
    if (!photosAnomalyActive) return false;
    photosAnomalyActive = false;
    setMeterAnomalyActive('Photos', false);
    window.__FINN_PHONE_PHOTOS_ACTIVE = false;
    window.__FINN_PHONE_PHOTOS_ALT = false;
    if (photosProgressTimer) window.clearInterval(photosProgressTimer);
    photosProgressTimer = null;
    anomalyPercent = Math.max(0, anomalyPercent - photosContribution);
    photosContribution = 0;
    battleState.anomalyPercent = anomalyPercent;
    updateAnomalyMeter();
    emitPhotosProgress();
    return true;
  }
  function schedulePhotosSpawn() {
    if (photosSpawnTimer) window.clearTimeout(photosSpawnTimer);
    photosSpawnTimer = window.setTimeout(function() {
      photosSpawnTimer = null;
      if (finished) return;
      if (!photosAnomalyActive && view.classList.contains('page-battle')) {
        if (Math.random() * 100 < photosSpawnChance) {
          photosSpawnChance = 10;
          activatePhotosAnomaly();
        } else photosSpawnChance = Math.min(100, photosSpawnChance + 15);
      }
      schedulePhotosSpawn();
    }, 6000 + Math.random() * 4000);
  }
  window.__FINN_PHONE_PHOTOS_ACTIVE = false;
  window.__FINN_PHONE_PHOTOS_IS_ACTIVE = function() { return photosAnomalyActive; };
  window.__FINN_PHONE_PHOTOS_OPEN = function() { return photosAnomalyActive; };
  window.__FINN_PHONE_PHOTOS_REACH_BOTTOM = function() {
    if (!photosAnomalyActive || anomalyPercent >= 75) return;
    const increase = scaleAnomalyIncrease(75 - anomalyPercent, 'Photos');
    photosContribution += increase;
    window.__FINN_PHONE_ADD_ANOMALY(increase);
  };
  window.__FINN_PHONE_PHOTOS_STOP = stopPhotosAnomaly;
  function clearPhotosForEnd() {
    if (photosProgressTimer) window.clearInterval(photosProgressTimer);
    if (photosSpawnTimer) window.clearTimeout(photosSpawnTimer);
    photosProgressTimer = null;
    photosSpawnTimer = null;
    photosAnomalyActive = false;
    setMeterAnomalyActive('Photos', false);
    photosContribution = 0;
    window.__FINN_PHONE_PHOTOS_ACTIVE = false;
    window.__FINN_PHONE_PHOTOS_ALT = false;
    window.__FINN_PHONE_PHOTOS_IS_ACTIVE = null;
    window.__FINN_PHONE_PHOTOS_OPEN = null;
    window.__FINN_PHONE_PHOTOS_REACH_BOTTOM = null;
    window.__FINN_PHONE_PHOTOS_STOP = null;
    emitPhotosProgress();
  }
  const activePoppups = new Map();
  let poppupTimer = null;
  let poppupBurstTimers = [];
  let poppupVoice = null;
  const martialArtistLines = MARTIAL_ARTIST_POPUP_LINES;
  function stopPoppups(removeAndRefund) {
    if (poppupTimer) window.clearTimeout(poppupTimer);
    poppupTimer = null;
    poppupBurstTimers.forEach(function(timer) { window.clearTimeout(timer); });
    poppupBurstTimers = [];
    if (removeAndRefund) {
      const count = activePoppups.size;
      activePoppups.forEach(function(popup) { popup.remove(); });
      activePoppups.clear();
      if (count) {
        anomalyPercent = Math.max(0, anomalyPercent - count * 5);
        battleState.anomalyPercent = anomalyPercent;
        updateAnomalyMeter();
      }
    }
  }
  function showPoppup() {
    if (finished || !view.classList.contains('page-battle') || activePoppups.size >= 3) return;
    const overlay = document.createElement('section');
    overlay.className = 'poppup-window';
    overlay.setAttribute('role', 'alertdialog');
    overlay.setAttribute('aria-label', 'Poppup anomaly');
    const topbar = make(overlay, 'header', 'poppup-titlebar');
    make(topbar, 'span', 'poppup-title', 'Poppup');
    const close = make(topbar, 'button', 'poppup-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close Poppup');
    const body = make(overlay, 'div', 'poppup-body');
    const icon = document.createElement('img');
    icon.className = 'poppup-icon';
    icon.src = POPUP_ICONS[Math.floor(Math.random() * POPUP_ICONS.length)];
    icon.alt = '';
    icon.draggable = false;
    body.appendChild(icon);
    make(body, 'div', 'poppup-message', POPPUP_TAUNTS[Math.floor(Math.random() * POPPUP_TAUNTS.length)]);
    const width = Math.min(320, Math.max(250, window.innerWidth - 28));
    overlay.style.width = width + 'px';
    overlay.style.left = Math.max(10, Math.random() * Math.max(10, window.innerWidth - width - 20)) + 'px';
    overlay.style.top = Math.max(18, Math.random() * Math.max(18, window.innerHeight - 150)) + 'px';
    const popupHost = view.closest('#finn-hotel-root') || document.body;
    popupHost.appendChild(overlay);
    const id = Symbol('poppup');
    activePoppups.set(id, overlay);
    window.__FINN_PHONE_ADD_ANOMALY(5);
    const chime = new Audio(preloadedAudioUrl('poppup_appear.mp3', 'audio/mpeg'));
    chime.volume = 0.55;
    chime.play().catch(function() {});
    if (!poppupVoice || poppupVoice.paused || poppupVoice.ended) {
      const line = martialArtistLines[Math.floor(Math.random() * martialArtistLines.length)];
      poppupVoice = new Audio(preloadedAudioUrl(line, 'audio/wav'));
      poppupVoice.volume = 0.8;
      poppupVoice.play().catch(function() {});
    }
    close.addEventListener('click', function() {
      if (!activePoppups.has(id)) return;
      activePoppups.delete(id);
      overlay.remove();
      anomalyPercent = Math.max(0, anomalyPercent - 5);
      battleState.anomalyPercent = anomalyPercent;
      updateAnomalyMeter();
    });
  }
  function schedulePoppups() {
    if (finished || !view.classList.contains('page-battle')) return;
    const available = 3 - activePoppups.size;
    const count = available > 0 ? 1 + Math.floor(Math.random() * Math.min(3, available)) : 0;
    for (let index = 0; index < count; index += 1) {
      const timer = window.setTimeout(function() {
        poppupBurstTimers = poppupBurstTimers.filter(function(item) { return item !== timer; });
        showPoppup();
      }, index * 100);
      poppupBurstTimers.push(timer);
    }
    if (!finished) poppupTimer = window.setTimeout(schedulePoppups, 6000 + Math.random() * 4000);
  }
  window.__FINN_PHONE_PAUSE_POPPUP = function() { stopPoppups(false); };
  window.__FINN_PHONE_RESUME_POPPUP = function() {
    if (!finished && !poppupTimer && view.classList.contains('page-battle')) {
      poppupTimer = window.setTimeout(schedulePoppups, 6000 + Math.random() * 4000);
    }
  };
  function clearPoppupsForEnd() {
    clearGoogleForEnd();
    stopPoppups(false);
    activePoppups.forEach(function(popup) { popup.remove(); });
    activePoppups.clear();
    window.__FINN_PHONE_PAUSE_POPPUP = null;
    window.__FINN_PHONE_RESUME_POPPUP = null;
  }
  const actionButtons = [];
  function updateActionButtons() {
    Array.from(actions.querySelectorAll('button')).forEach(function(button) {
      button.disabled = turnLocked || finished || (button.dataset.action === 'heal' && healUsesRemaining <= 0);
    });
    actionButtons.forEach(function(button, index) {
      const move = moves[index];
      const remaining = cooldowns[index] || 0;
      const detail = button.querySelector('.battle-action-damage');
      if (detail) {
        detail.textContent = remaining > 0
          ? 'COOLDOWN: ' + remaining + (remaining === 1 ? ' TURN' : ' TURNS')
          : move.damage + ' DAMAGE' + (move.cooldown ? ' · CD ' + move.cooldown : '');
      }
      button.disabled = turnLocked || finished || remaining > 0;
    });
  }
  function enemyTurn() {
    if (finished) return;
    const attacks = [
      { name: 'Flurry', damage: 300 },
      { name: 'Chi Burst', damage: 400 },
      { name: 'Stance Break', damage: 220 },
      { name: 'Iron Palm', damage: 360 }
    ];
    const attack = attacks[Math.floor(Math.random() * attacks.length)];
    playerHp = Math.max(0, playerHp - attack.damage);
    updateBoard();
    if (playerHp <= 0) { finishBattle(false); return; }
    turnLocked = false;
    battleState.pendingEnemyTurn = false;
    syncBattleState();
    updateActionButtons();
  }
  function queueEnemyTurn() {
    battleState.pendingEnemyTurn = true;
    turnLocked = true;
    syncBattleState();
    enemyTimer = window.setTimeout(function() {
      enemyTimer = null;
      battleState.pendingEnemyTurn = false;
      enemyTurn();
    }, 1500);
  }
  function takeTurn(action) {
    if (turnLocked || finished || !view.classList.contains('page-battle')) return;
    if (action.kind === 'attack' && (cooldowns[action.index] || 0) > 0) return;
    turnLocked = true;
    Array.from(actions.querySelectorAll('button')).forEach(function(button) { button.disabled = true; });
    cooldowns = cooldowns.map(function(value) { return Math.max(0, value - 1); });
    if (action.kind === 'attack' && action.cooldown) cooldowns[action.index] = action.cooldown;
    if (action.kind === 'heal') {
      if (healUsesRemaining <= 0) { turnLocked = false; updateActionButtons(); return; }
      if (healUsesRemaining !== Infinity) healUsesRemaining -= 1;
      playerHp = playerMax;
      const healName = action.button.querySelector('.battle-action-name');
      if (healName) healName.textContent = healUsesRemaining === Infinity ? 'MAGIC HEAL ∞' : (healUsesRemaining > 0 ? 'MAGIC HEAL ×' + healUsesRemaining : 'MAGIC HEAL · USED');
    } else {
      enemyHp = Math.max(0, enemyHp - action.damage);
    }
    updateBoard();
    updateActionButtons();
    if (enemyHp <= 0) { finishBattle(true); return; }
    queueEnemyTurn();
  }
  const moves = [
    { name:'NORTHWIND SLASH', damage:120, cooldown:0 },
    { name:'AURORA BURST', damage:160, cooldown:2 },
    { name:'POLARITY BREAK', damage:200, cooldown:3 }
  ];
  moves.forEach(function(move, index) {
    const button = make(actions, 'button', 'battle-action', '');
    button.type = 'button';
    make(button, 'div', 'battle-action-name', move.name);
    make(button, 'div', 'battle-action-damage', move.damage + ' DAMAGE' + (move.cooldown ? ' · CD ' + move.cooldown : ''));
    actionButtons.push(button);
    button.addEventListener('click', function() {
      takeTurn({ kind:'attack', index:index, name:move.name, damage:move.damage, cooldown:move.cooldown, button:button });
    });
  });
  const healButton = make(actions, 'button', 'battle-action battle-heal-action', '');
  healButton.type = 'button';
  make(healButton, 'div', 'battle-action-name', 'MAGIC HEAL ∞');
  healButton.dataset.action = 'heal';
  healButton.disabled = healUsesRemaining <= 0;
  healButton.addEventListener('click', function() {
    if (healUsesRemaining > 0) takeTurn({ kind:'heal', name:'MAGIC HEAL', button:healButton });
  });
  updateBoard();
  updateActionButtons();
  if (!battleState.finished) {
    poppupTimer = window.setTimeout(schedulePoppups, 6000 + Math.random() * 4000);
    scheduleGoogleSpawn();
    schedulePhotosSpawn();
  }
  if (battleState.finished) {
    finishBattle(battleState.won);
  } else if (battleState.pendingEnemyTurn) {
    turnLocked = true;
    Array.from(actions.querySelectorAll('button')).forEach(function(button) { button.disabled = true; });
    queueEnemyTurn();
  }
}
