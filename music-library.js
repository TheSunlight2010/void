(() => {
  const initMusicLibrary = () => {
    const list = document.getElementById('music-list');
    const search = document.getElementById('music-search');
    const count = document.getElementById('music-track-count');
    if (!list || !search || !count) return;

    const tracks = Array.from(list.querySelectorAll('.music-item'));
    const empty = document.createElement('div');
    empty.className = 'music-empty';
    empty.hidden = true;
    empty.textContent = 'No tracks found';
    list.appendChild(empty);

    tracks.forEach((track, index) => {
      if (!track.querySelector('.track-art')) {
        const art = document.createElement('span');
        art.className = 'track-art';
        art.setAttribute('aria-hidden', 'true');
        art.textContent = '♫';
        track.insertBefore(art, track.firstChild);
      }
      const button = track.querySelector('.play-music');
      const title = track.querySelector('.track-name') || track.querySelector('div');
      if (button) {
        button.setAttribute('aria-label', 'Preview ' + (title?.childNodes[0]?.textContent?.trim() || button.dataset.src || 'track'));
        button.setAttribute('title', 'Preview track');
        const playing = button.textContent.trim().toUpperCase() === 'PAUSE';
        button.classList.toggle('is-playing', playing);
        track.classList.toggle('is-playing', playing);
      }
      track.dataset.trackIndex = String(index);
    });

    const update = () => {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      tracks.forEach(track => {
        const match = track.textContent.toLocaleLowerCase().includes(query);
        track.hidden = !match;
        if (match) visible++;
      });
      empty.hidden = visible !== 0;
      count.textContent = query ? visible + ' of ' + tracks.length + ' tracks' : tracks.length + (tracks.length === 1 ? ' track' : ' tracks');
    };
    search.addEventListener('input', update);
    list.addEventListener('click', event => {
      const button = event.target.closest('.play-music');
      if (!button) return;
      requestAnimationFrame(() => {
        const title = button.closest('.music-item')?.querySelector('.track-name, div');
        const name = title?.childNodes[0]?.textContent?.trim() || button.dataset.src || 'track';
        const playing = button.textContent.trim().toUpperCase() === 'PAUSE';
        button.classList.toggle('is-playing', playing);
        button.closest('.music-item')?.classList.toggle('is-playing', playing);
        button.setAttribute('aria-label', (playing ? 'Pause ' : 'Preview ') + name);
        button.setAttribute('title', playing ? 'Pause preview' : 'Preview track');
      });
    });
    const observer = new MutationObserver(records => {
      for (const record of records) {
        const button = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
        if (!button?.matches?.('.play-music')) continue;
        const playing = button.textContent.trim().toUpperCase() === 'PAUSE';
        button.classList.toggle('is-playing', playing);
        button.closest('.music-item')?.classList.toggle('is-playing', playing);
        button.setAttribute('aria-label', (playing ? 'Pause ' : 'Preview ') + (button.dataset.src || 'track'));
      }
    });
    tracks.forEach(track => {
      const button = track.querySelector('.play-music');
      if (button) observer.observe(button, { childList: true, characterData: true, subtree: true });
    });
    update();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMusicLibrary, { once: true });
  else initMusicLibrary();
})();
