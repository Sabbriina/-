function groupHistorySongTitles() {
  const paragraph = document.querySelector('#origins article:nth-of-type(2) p');
  if (!paragraph || paragraph.querySelector('.history-song-line')) return;

  const phrases = Array.from(paragraph.querySelectorAll('.keep-phrase'));
  const firstSong = phrases.find((phrase) => phrase.textContent.trim() === '〈好天氣壞心情〉');
  const lastSong = phrases.find((phrase) => phrase.textContent.trim() === '〈DBWSN〉');
  if (!firstSong || !lastSong) return;

  const songLine = document.createElement('span');
  songLine.className = 'history-song-line';
  const range = document.createRange();
  range.setStartBefore(firstSong);
  range.setEndAfter(lastSong);
  range.surroundContents(songLine);

  const desktopBreak = document.createElement('br');
  desktopBreak.className = 'desktop-only-break';
  songLine.parentNode.insertBefore(desktopBreak, songLine);

  let afterSongs = songLine.nextSibling;
  while (afterSongs && afterSongs.nodeType === Node.TEXT_NODE && !afterSongs.textContent.trim()) {
    afterSongs = afterSongs.nextSibling;
  }
  if (afterSongs && afterSongs.nodeType === Node.TEXT_NODE && afterSongs.textContent.trimStart().startsWith('等歌曲')) {
    const breakBeforeEtc = document.createElement('br');
    breakBeforeEtc.className = 'desktop-only-break';
    songLine.parentNode.insertBefore(breakBeforeEtc, afterSongs);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', groupHistorySongTitles, { once: true });
} else {
  groupHistorySongTitles();
}
