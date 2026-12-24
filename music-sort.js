(() => {
  const sortMusicTracks = () => {
    const list = document.getElementById('music-list');
    if (!list) return;

    const tracks = Array.from(list.children).filter(element => element.classList.contains('music-item'));
    const label = element => {
      const title = element.querySelector('.track-name') || element.firstElementChild;
      return (title?.textContent || element.querySelector('.play-music')?.dataset.src || '').trim();
    };
    tracks.sort((a, b) => label(a).localeCompare(label(b), 'en', {
      numeric: true,
      sensitivity: 'base'
    }));
    tracks.forEach(track => list.appendChild(track));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sortMusicTracks, { once: true });
  } else {
    sortMusicTracks();
  }
})();
