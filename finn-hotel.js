const root = document.createElement('main');
root.id = 'finn-hotel-root';
root.setAttribute('aria-label', "Finn's Phone");
const device = document.createElement('section');
device.id = 'finn-hotel-frame';
device.setAttribute('aria-label', "Finn's phone interface");
root.appendChild(device);

function make(parent, tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = text;
  parent.appendChild(el);
  return el;
}
const screen = make(device, 'div', 'phone-screen');
const status = make(screen, 'div', 'phone-status');
make(status, 'span', 'status-time', '9:41');
const statusIcons = make(status, 'span', 'status-icons', '');
statusIcons.setAttribute('aria-label', 'Mobile signal, Wi-Fi, and battery');
function statusSvg(className, viewBox, paths) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  paths.forEach(function(shape) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', shape.tag);
    Object.keys(shape.attrs).forEach(function(key) { node.setAttribute(key, shape.attrs[key]); });
    svg.appendChild(node);
  });
  statusIcons.appendChild(svg);
}
statusSvg('status-signal', '0 0 18 14', [
  {tag:'path',attrs:{d:'M1 13h2V10H1zm4 0h2V7H5zm4 0h2V4H9zm4 0h2V1h-2z',fill:'currentColor'}}
]);
statusSvg('status-wifi', '0 0 17 14', [
  {tag:'path',attrs:{d:'M1 4.2a10.4 10.4 0 0 1 15 0L14.5 5.7a8.2 8.2 0 0 0-12 0L1 4.2zm3 3a6.1 6.1 0 0 1 9 0l-1.5 1.5a4 4 0 0 0-6 0L4 7.2zm3 3a2 2 0 0 1 3 0L8.5 12z',fill:'currentColor'}}
]);
statusSvg('status-battery', '0 0 25 14', [
  {tag:'rect',attrs:{x:'1',y:'1.5',width:'20',height:'11',rx:'3',fill:'none',stroke:'currentColor','stroke-width':'1.5'}},
  {tag:'rect',attrs:{x:'3.2',y:'3.7',width:'15.5',height:'6.6',rx:'1.5',fill:'currentColor'}},
  {tag:'path',attrs:{d:'M23 5v4',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round'}}
]);
const view = make(screen, 'div', 'phone-view');
const homeButton = make(screen, 'button', 'phone-home-button', '');
homeButton.type = 'button';
homeButton.setAttribute('aria-label', 'Go to home screen');
const notch = make(screen, 'div', 'phone-notch');
notch.setAttribute('aria-hidden', 'true');

const finnVirusModulePromise = import(new URL('finn-virus.js', document.baseURI)).catch(function(error) {
  console.error('Unable to preload Finn virus module:', error);
  return null;
});
const hiddenPreview = "Message hidden because I didn't feel like coding it";
const contacts = [
  { id:'cyrus', name:'Cyrus', image:'cyrus.png', time:'2y', preview:hiddenPreview },
  { id:'tao', name:'Tao', image:'tao.png', time:'2y', preview:hiddenPreview },
  { id:'thalia', name:'Thalia', image:'thalia.png', time:'2y', preview:hiddenPreview },
  { id:'split', name:'Split', image:'split.png', time:'2y', preview:hiddenPreview },
  { id:'mona', name:'Mona', image:'mona.png', time:'2y', preview:hiddenPreview },
  { id:'howl', name:'Howl', image:'howl.png', time:'2y', preview:hiddenPreview },
  { id:'sunlight', name:'The Sunlight', image:'sunlight.png', time:'2y', preview:hiddenPreview },
  { id:'nightlight', name:'Nightlight', subtitle:'+1-234-456-789', image:'martial-artist.png', time:'2y', preview:'Meet me outside the hotel, okay?', available:true }
];
const threads = {
  nightlight: [
    { from:'them', text:'Well well well, look who ended up in The Void!' },
    { from:'me', text:'why tf u textin me' },
    { from:'them', text:"Oh, come on! Don't tell me you're not happy to see me!" },
    { from:'me', text:'i was having a perfectly fine day until you showed up' },
    { from:'them', text:"Awwww. And here I thought we'd have a lovely reunion!" },
    { from:'me', text:"ykw i'm going to block you." },
    { from:'them', text:"You can't block me. I haven't even told you something important!" },
    { from:'me', text:'what is it' },
    { from:'them', text:'Meet me outside the hotel, okay?' }
  ]
};
const NIGHTLIGHT_SAVE_KEY = 'finnHotelNightlightMessages';
const nightlightLines = [
  "So... got some news for ya.",
  "Remember the player I've been talking about?",
  "Yeah, apparently they're active, but the arena isn't...",
  "Ain't that weird?",
  "Me and Sunny have been looking around.",
  "No avail, though.",
  "If you know anything, let me know!",
  "I already asked the other vessels but Twylight didn't know and Thalia just cussed at me -_-",
  "So we got no clues. And we can't overheat Sunny's systems with literal nothingness",
  "anyways i installed a virus on your phone have fun lol"
];
let nightlightProgress = { step:0, messages:[], started:false };
try {
  const saved = JSON.parse(localStorage.getItem(NIGHTLIGHT_SAVE_KEY) || 'null');
  if (saved && Number.isInteger(saved.step) && Array.isArray(saved.messages)) {
    nightlightProgress.step = Math.min(nightlightLines.length, Math.max(0, saved.step));
    nightlightProgress.started = saved.started === true || nightlightProgress.step > 0;
    nightlightProgress.messages = nightlightLines.slice(0, nightlightProgress.step).map(function(text, index) {
      const prior = saved.messages.find(function(message) { return message && message.text === text && typeof message.at === 'number'; });
      const indexed = saved.messages[index];
      return { text:text, at:prior ? prior.at : (indexed && typeof indexed.at === 'number' ? indexed.at : Date.now()) };
    });
    if (nightlightProgress.messages.length !== saved.messages.length || nightlightProgress.messages.some(function(message, index) { return !saved.messages[index] || saved.messages[index].text !== message.text; })) saveNightlightProgress();
  }
} catch (error) {  }
let currentPage = 'home';
let currentContact = null;
let googleProgressListener = null;
let googleProgressTimer = null;
let nightlightFollowupTimer = null;
function googleAnomalyIsActive() {
  return window.__FINN_PHONE_GOOGLE_ACTIVE === true || !!(window.__FINN_PHONE_GOOGLE_IS_ACTIVE && window.__FINN_PHONE_GOOGLE_IS_ACTIVE());
}
function syncGoogleAnomalyPortrait() {
  const active = googleAnomalyIsActive();
  document.querySelectorAll('.google-app').forEach(function(button) {
    button.classList.toggle('google-anomaly-active', active);
    button.disabled = !active;
    const icon = button.querySelector('.icon-google');
    if (icon) icon.classList.toggle('google-anomaly-active', active);
  });
}
function photosAnomalyIsActive() {
  return window.__FINN_PHONE_PHOTOS_ACTIVE === true || !!(window.__FINN_PHONE_PHOTOS_IS_ACTIVE && window.__FINN_PHONE_PHOTOS_IS_ACTIVE());
}
function syncPhotosAnomalyPortrait() {
  const active = photosAnomalyIsActive();
  document.querySelectorAll('.photos-app').forEach(function(button) {
    button.classList.toggle('photos-anomaly-active', active);
    button.disabled = !active;
    const icon = button.querySelector('.icon-photos');
    if (icon) icon.classList.toggle('photos-anomaly-active', active);
  });
  if (!active && currentPage === 'photos') renderHome();
}
window.addEventListener('finn-google-anomaly-update', syncGoogleAnomalyPortrait);
window.addEventListener('finn-photos-anomaly-update', syncPhotosAnomalyPortrait);
let nightlightTypingTimer = null;
let nightlightTyping = false;
let nightlightFollowupSent = nightlightProgress.step > 0;
let messagesBadgeVisible = false;
let notificationBanner = null;
function saveNightlightProgress() {
  try { localStorage.setItem(NIGHTLIGHT_SAVE_KEY, JSON.stringify(nightlightProgress)); } catch (error) {  }
}
function relativeTime(timestamp) {
  const seconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  const minutes = Math.max(1, Math.floor(seconds / 60));
  if (minutes < 60) return minutes + 'm';
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours + 'h';
  return Math.floor(hours / 24) + 'd';
}
function messageClockTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], { hour:'numeric', minute:'2-digit' });
}
function refreshNightlightContact() {
  const contact = contacts.find(function(item) { return item.id === 'nightlight'; });
  const latest = nightlightProgress.messages[nightlightProgress.messages.length - 1];
  if (latest) {
    contact.preview = latest.text;
    contact.time = relativeTime(latest.at);
  }
  return contact;
}

function clearView() {
  if (googleProgressListener) {
    window.removeEventListener('finn-google-anomaly-update', googleProgressListener);
    googleProgressListener = null;
  }
  if (googleProgressTimer) {
    window.clearInterval(googleProgressTimer);
    googleProgressTimer = null;
  }
  screen.classList.remove('google-active');
  while (view.firstChild) view.removeChild(view.firstChild);
  view.className = 'phone-view page-' + currentPage;
}
function addAvatar(parent, contact, extraClass) {
  const avatar = make(parent, 'span', 'contact-avatar ' + (extraClass || ''));
  const image = document.createElement('img');
  image.src = contact.image;
  image.alt = contact.name;
  image.draggable = false;
  avatar.appendChild(image);
  return avatar;
}
function goHome() {
  if (currentPage === 'thread' && currentContact && currentContact.id === 'nightlight') scheduleNightlightFollowup();
  if (typeof window.__FINN_PHONE_SUSPEND_BATTLE === 'function') window.__FINN_PHONE_SUSPEND_BATTLE();
  if (window.__FINN_PHONE_BATTLE_AUDIO && !window.__FINN_PHONE_BATTLE_SUSPENDED) {
    window.__FINN_PHONE_BATTLE_AUDIO.pause();
    window.__FINN_PHONE_BATTLE_AUDIO.currentTime = 0;
    window.__FINN_PHONE_BATTLE_AUDIO = null;
  }
  currentPage = 'home';
  currentContact = null;
  renderHome();
}
function renderHome() {
  currentPage = 'home';
  clearView();
  const head = make(view, 'div', 'home-heading');
  make(head, 'div', 'home-date', 'MONDAY, 9:41');
  make(head, 'h1', 'phone-title', "Finn's Phone");
  const grid = make(view, 'div', 'app-grid');
  const apps = [
    { name:'Messages', type:'messages', src:'messages.webp', active:true },
    { name:'Google', type:'google', src:'google.webp', active:window.__FINN_PHONE_GOOGLE_ACTIVE === true || !!(window.__FINN_PHONE_GOOGLE_IS_ACTIVE && window.__FINN_PHONE_GOOGLE_IS_ACTIVE()) },
    { name:'Photos', type:'photos', src:'photos.jpg', active:photosAnomalyIsActive() },
    { name:'Camera', type:'camera', src:'camera.webp' },
    { name:'Maps', type:'maps', src:'maps.webp' },
    { name:'Settings', type:'settings', src:'settings.webp' }
  ];
  if (nightlightProgress.step >= nightlightLines.length) {
    apps.push({ name:'UNBROKEN', type:'unbroken', src:'unbroken-app.png', active:true });
  }
  const googleAnomalyActive = googleAnomalyIsActive();
  apps.forEach(function(app) {
    const isGoogle = app.type === 'google';
    const isPhotos = app.type === 'photos';
    const photosAnomalyActive = isPhotos && photosAnomalyIsActive();
    const anomalyClass = isGoogle && googleAnomalyActive ? ' google-anomaly-active' : '';
    const photosClass = photosAnomalyActive ? ' photos-anomaly-active' : '';
    const button = make(grid, 'button', 'app-button' + (app.active ? ' app-active' : '') + (isGoogle ? ' google-app' : '') + (isPhotos ? ' photos-app' : '') + anomalyClass + photosClass, '');
    button.type = 'button';
    if (!app.active) button.disabled = true;
    const icon = make(button, 'span', 'app-icon icon-' + app.type + anomalyClass + photosClass, '');
    icon.setAttribute('aria-hidden', 'true');
    const image = document.createElement('img');
    image.src = app.src;
    image.alt = '';
    image.draggable = false;
    icon.appendChild(image);
    if (app.type === 'messages' && messagesBadgeVisible) make(icon, 'span', 'messages-badge', '1');
    make(button, 'span', 'app-name', app.name);
    if (app.active || isGoogle || isPhotos) button.addEventListener('click', function() {
      if (app.type === 'google' && !googleAnomalyIsActive()) return;
      if (app.type === 'photos' && !photosAnomalyIsActive()) return;
      if (app.type === 'unbroken') {
        if (window.__FINN_PHONE_BATTLE_IS_SAVED && window.__FINN_PHONE_BATTLE_IS_SAVED()) {
          if (window.__FINN_PHONE_RESUME_BATTLE) window.__FINN_PHONE_RESUME_BATTLE();
        } else renderUnbroken();
      } else if (app.type === 'google') renderGoogle();
      else if (app.type === 'photos') renderPhotos();
      else renderInbox();
    });
  });

}
function renderGoogle() {
  if (window.__FINN_PHONE_GOOGLE_ACTIVE !== true && (!window.__FINN_PHONE_GOOGLE_IS_ACTIVE || !window.__FINN_PHONE_GOOGLE_IS_ACTIVE())) return renderHome();
  currentPage = 'google';
  currentContact = null;
  clearView();
  screen.classList.add('google-active');
  const page = make(view, 'section', 'google-loading-page');
  make(page, 'div', 'google-loading-title', 'LOADING SEARCH HISTORY');
  const track = make(page, 'div', 'google-loading-track');
  const fill = make(track, 'div', 'google-loading-fill');
  const value = make(page, 'div', 'google-loading-value', '0%');
  const stop = make(page, 'button', 'google-loading-stop', 'STOP');
  stop.type = 'button';
  const readAnomalyPercent = function() {
    const readProgress = window.__FINN_PHONE_GOOGLE_PROGRESS;
    if (typeof readProgress !== 'function') return 0;
    const current = Number(readProgress());
    return Number.isFinite(current) ? Math.max(0, Math.min(100, current)) : 0;
  };
  let percent = readAnomalyPercent();
  function updateGoogleProgress() {
    fill.style.width = percent + '%';
    value.textContent = percent + '%';
  }
  googleProgressListener = function() {
    percent = Math.max(percent, readAnomalyPercent());
    updateGoogleProgress();
    if (percent >= 100 && googleProgressTimer) {
      window.clearInterval(googleProgressTimer);
      googleProgressTimer = null;
    }
  };
  window.addEventListener('finn-google-anomaly-update', googleProgressListener);
  stop.addEventListener('click', function() {
    if (window.__FINN_PHONE_GOOGLE_STOP) window.__FINN_PHONE_GOOGLE_STOP();
    renderHome();
  });
  googleProgressListener();
  if (percent < 100) {
    googleProgressTimer = window.setInterval(function() {
      percent = Math.min(100, percent + 1);
      updateGoogleProgress();
      if (percent >= 100) {
        window.clearInterval(googleProgressTimer);
        googleProgressTimer = null;
      }
    }, 100);
  }
  if (window.__FINN_PHONE_GOOGLE_OPEN) window.__FINN_PHONE_GOOGLE_OPEN();
}

function renderPhotos() {
  if (!photosAnomalyIsActive()) return renderHome();
  currentPage = 'photos';
  currentContact = null;
  clearView();
  const page = make(view, 'section', 'photos-page');
  const top = make(page, 'header', 'photos-toolbar');
  make(top, 'h2', 'photos-toolbar-title', 'Photos');
  const remove = make(top, 'button', 'photos-delete-button', 'Delete Photos');
  remove.type = 'button';
  remove.setAttribute('aria-label', 'Delete Spam Photos and close Photos');
  remove.addEventListener('click', function() {
    if (window.__FINN_PHONE_PHOTOS_STOP) window.__FINN_PHONE_PHOTOS_STOP();
    else renderHome();
  });
  const scroller = make(page, 'div', 'photos-scroller');
  const header = make(scroller, 'header', 'photos-header');
  make(header, 'h1', 'photos-title', 'Library');
  make(header, 'div', 'photos-count', '2,007 Photos');
  make(header, 'div', 'photos-section-heading', 'Recent Days');
  const grid = make(scroller, 'div', 'photos-grid');
  const alternateLibrary = window.__FINN_PHONE_PHOTOS_ALT === true;
  const photoSources = alternateLibrary ? ['photos-alt-find-me.png', 'photos-alt-portrait.png'] : ['nightlight.png'];
  for (let index = 0; index < 2007; index += 1) {
    const tile = make(grid, 'div', 'photos-tile');
    const image = document.createElement('img');
    image.src = photoSources[index % photoSources.length];
    image.alt = 'Nightlight photo ' + (index + 1);
    image.loading = 'lazy';
    image.draggable = false;
    tile.appendChild(image);
  }
  let bottomTriggered = false;
  scroller.addEventListener('scroll', function() {
    if (bottomTriggered || scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 4) return;
    bottomTriggered = true;
    if (window.__FINN_PHONE_PHOTOS_REACH_BOTTOM) window.__FINN_PHONE_PHOTOS_REACH_BOTTOM();
  });
  const tabs = make(page, 'nav', 'photos-tabbar');
  [['Photos','▦'],['For You','♡'],['Albums','▧'],['Search','⌕']].forEach(function(item, index) {
    const tab = make(tabs, 'div', 'photos-tab' + (index === 0 ? ' photos-tab-selected' : ''), '');
    make(tab, 'span', 'photos-tab-icon', item[1]);
    make(tab, 'span', 'photos-tab-label', item[0]);
  });
}
function renderUnbroken() {
  currentPage = 'unbroken';
  currentContact = null;
  clearView();
  const screenContent = make(view, 'section', 'unbroken-screen');
  const badge = make(screenContent, 'div', 'unbroken-emblem');
  const image = document.createElement('img');
  image.src = 'unbroken-app.png';
  image.alt = '';
  image.draggable = false;
  badge.appendChild(image);
  const title = make(screenContent, 'h1', 'unbroken-wordmark', '');
  'UNBROKEN'.split('').forEach(function(letter, index) {
    const glyph = make(title, 'span', 'unbroken-letter', letter);
    glyph.style.animationDelay = (index * 0.1) + 's';
  });
  make(screenContent, 'div', 'unbroken-subtitle', 'the unfair fighting game');
  const fight = make(screenContent, 'button', 'unbroken-fight', 'FIGHT');
  fight.type = 'button';
  fight.addEventListener('click', async function() {
    fight.disabled = true;
    const virusModule = await finnVirusModulePromise;
    if (virusModule) virusModule.default(view);
    else fight.disabled = false;
  });
}
function renderInbox() {
  refreshNightlightContact();
  currentPage = 'inbox';
  clearView();
  const top = make(view, 'header', 'messages-header');
  const close = make(top, 'button', 'messages-close', '‹ Home');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close Messages and return to the home screen');
  close.addEventListener('click', goHome);
  make(top, 'h2', 'messages-title', 'Messages');
  make(top, 'span', 'compose-mark', '+');
  const list = make(view, 'div', 'conversation-list');
  contacts.forEach(function(contact) {
    const row = make(list, contact.available ? 'button' : 'div', 'conversation-row' + (contact.available ? '' : ' conversation-locked'), '');
    if (contact.available) row.type = 'button';
    else row.setAttribute('aria-disabled', 'true');
    addAvatar(row, contact, '');
    const copy = make(row, 'span', 'conversation-copy');
    make(copy, 'span', 'conversation-name', contact.name);
    make(copy, 'span', 'conversation-preview' + (contact.unread ? ' conversation-unread-preview' : ''), contact.preview);
    if (contact.unread) row.classList.add('conversation-unread');
    make(row, 'span', 'conversation-time', contact.time);
    if (contact.available) row.addEventListener('click', function() { renderThread(contact.id); });
  });
}
function renderThread(id) {
  currentPage = 'thread';
  currentContact = contacts.find(function(item) { return item.id === id; }) || contacts[0];
  if (id === 'nightlight') {
    currentContact.unread = false;
    messagesBadgeVisible = false;
    if (notificationBanner) { notificationBanner.remove(); notificationBanner = null; }
  }
  clearView();
  const top = make(view, 'header', 'thread-header');
  const back = make(top, 'button', 'thread-back', '‹ Messages');
  back.type = 'button';
  back.addEventListener('click', function() {
    if (id === 'nightlight') scheduleNightlightFollowup();
    renderInbox();
  });
  const identity = make(top, 'div', 'thread-identity');
  addAvatar(identity, currentContact, 'small-avatar');
  make(identity, 'span', 'thread-name', currentContact.name);
  make(identity, 'span', 'thread-subtitle', currentContact.subtitle || '');
  make(view, 'div', 'thread-date', '2 years ago');
  const messages = make(view, 'div', 'message-history');
  (threads[id] || []).forEach(function(message) {
    make(messages, 'div', 'message-bubble ' + (message.from === 'me' ? 'message-out' : 'message-in'), message.text);
  });
  if (id === 'nightlight') {
    nightlightProgress.messages.forEach(function(message, index) {
      const previous = nightlightProgress.messages[index - 1];
      if (!previous || message.at - previous.at > 5 * 60 * 1000) {
        make(messages, 'div', 'thread-date thread-today-date', 'Today · ' + messageClockTime(message.at));
      }
      make(messages, 'div', 'message-bubble message-in', message.text);
    });
    if (nightlightTyping) addTypingBubble(messages);
    if (nightlightProgress.step > 0 && nightlightProgress.step < nightlightLines.length && !nightlightTyping && !nightlightTypingTimer && !nightlightFollowupTimer) {
      scheduleNightlightTyping(120 + Math.random() * 280);
    }
  }
  make(view, 'div', 'thread-caption', 'Message this dumbass');
  messages.scrollTop = messages.scrollHeight;
}
function addTypingBubble(messages) {
  const bubble = make(messages, 'div', 'message-bubble message-in typing-bubble');
  bubble.setAttribute('aria-label', 'Nightlight is typing');
  make(bubble, 'span', 'typing-dots', '•••');
}
function scheduleNightlightFollowup() {
  if (nightlightFollowupTimer || nightlightTypingTimer || nightlightProgress.step >= nightlightLines.length) return;
  if (nightlightProgress.step === 0) {
    nightlightProgress.started = true;
    saveNightlightProgress();
    nightlightFollowupTimer = window.setTimeout(function() {
      nightlightFollowupTimer = null;
      deliverNightlightMessage();
    }, 5000);
  } else {
    scheduleNightlightTyping(100 + Math.random() * 300);
  }
}
function scheduleNightlightTyping(delay) {
  if (nightlightTypingTimer || nightlightProgress.step >= nightlightLines.length) return;
  nightlightTypingTimer = window.setTimeout(function() {
    nightlightTypingTimer = null;
    nightlightTyping = true;
    if (currentPage === 'thread' && currentContact && currentContact.id === 'nightlight') renderThread('nightlight');
    const typingDuration = 2000 + Math.random() * 3000;
    nightlightTypingTimer = window.setTimeout(function() {
      nightlightTypingTimer = null;
      nightlightTyping = false;
      deliverNightlightMessage();
    }, typingDuration);
  }, delay);
}
function deliverNightlightMessage() {
  if (nightlightProgress.step >= nightlightLines.length) return;
  const lineIndex = nightlightProgress.step;
  const text = nightlightLines[lineIndex];
  const alreadyInHistory = nightlightProgress.messages.some(function(message) { return message.text === text; }) || threads.nightlight.some(function(message) { return message.text === text; });
  if (!alreadyInHistory) nightlightProgress.messages.push({ text:text, at:Date.now() });
  nightlightProgress.step = lineIndex + 1;
  nightlightFollowupSent = true;
  nightlightTyping = false;
  saveNightlightProgress();
  const contact = refreshNightlightContact();
  const isOpen = currentPage === 'thread' && currentContact && currentContact.id === 'nightlight';
  contact.unread = !isOpen;
  const index = contacts.indexOf(contact);
  if (index > 0) contacts.unshift(contacts.splice(index, 1)[0]);
  messagesBadgeVisible = contact.unread;
  if (currentPage === 'inbox') renderInbox();
  else if (isOpen) renderThread('nightlight');
  else if (currentPage === 'home') renderHome();
  if (!alreadyInHistory && !isOpen) showNightlightNotification(contact, text);
  if (nightlightProgress.step < nightlightLines.length) {
    const extraPause = text === "Ain't that weird?" ? 2000 : 0;
    scheduleNightlightTyping(100 + Math.random() * 300 + extraPause);
  }
}
function showNightlightNotification(contact, text) {
  if (notificationBanner) notificationBanner.remove();
  notificationBanner = make(screen, 'button', 'phone-notification', '');
  notificationBanner.type = 'button';
  notificationBanner.setAttribute('aria-label', 'New message from Nightlight: ' + text);
  const avatar = make(notificationBanner, 'span', 'notification-avatar');
  const image = document.createElement('img');
  image.src = contact.image;
  image.alt = '';
  avatar.appendChild(image);
  const copy = make(notificationBanner, 'span', 'notification-copy');
  const heading = make(copy, 'span', 'notification-heading');
  make(heading, 'strong', '', 'Nightlight');
  make(heading, 'span', 'notification-app-label', 'MESSAGES');
  make(copy, 'span', 'notification-message', text);
  make(notificationBanner, 'span', 'notification-time', messageClockTime(Date.now()));
  const thisBanner = notificationBanner;
  thisBanner.addEventListener('click', function() {
    if (notificationBanner === thisBanner) { thisBanner.remove(); notificationBanner = null; }
    renderThread('nightlight');
  });
  window.setTimeout(function() {
    if (notificationBanner === thisBanner) { thisBanner.remove(); notificationBanner = null; }
  }, 5200);
}
refreshNightlightContact();
homeButton.addEventListener('click', goHome);
document.body.appendChild(root);
renderHome();
if (nightlightProgress.started && nightlightProgress.step < nightlightLines.length) {
  if (nightlightProgress.step === 0) scheduleNightlightFollowup();
  else scheduleNightlightTyping(100 + Math.random() * 300);
}
if (window.websim && window.websim.screenshotReady) window.websim.screenshotReady();
