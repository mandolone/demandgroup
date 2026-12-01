// Native details and purchase links work without JavaScript. No visitor tracking is installed.
document.querySelectorAll('[data-video-preview]').forEach(details => {
  const video = details.querySelector('video');
  details.addEventListener('toggle', () => {
    if (!details.open) { video.pause(); return; }
    document.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
    if (!video.src) { video.src = video.dataset.previewSrc; video.load(); }
    video.play().catch(() => { /* Native controls remain available. */ });
  });
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) document.querySelectorAll('video').forEach(video => video.pause());
});
const search = document.querySelector('.bio-search');
if (search) {
  search.hidden = false;
  const input = search.querySelector('input');
  const cards = [...document.querySelectorAll('[data-bio-card]')];
  const more = document.querySelector('[data-bio-more]');
  const status = document.querySelector('.bio-search-status');
  const moreLabel = more.querySelector(':scope > summary > span');
  const defaultMoreLabel = moreLabel.textContent;
  const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function filter() {
    const terms = fold(input.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    cards.forEach(card => {
      card.hidden = !terms.every(term => fold(card.dataset.search).includes(term));
      if (!card.hidden) count++;
      else card.querySelectorAll('video').forEach(video => video.pause());
    });
    document.querySelectorAll('[data-bio-group]').forEach(group => {
      group.hidden = ![...group.querySelectorAll('[data-bio-card]')].some(card => !card.hidden);
    });
    const moreCount = [...more.querySelectorAll('[data-bio-card]')].filter(card => !card.hidden).length;
    more.hidden = moreCount === 0;
    moreLabel.textContent = terms.length ? `${moreCount} matching ${moreCount === 1 ? 'design' : 'designs'}` : defaultMoreLabel;
    if (terms.length) more.open = true;
    status.hidden = !terms.length;
    status.textContent = count ? `${count} watch ${count === 1 ? 'face' : 'faces'} found` : 'No match. Try a name such as Zodiac, Orange or LACUNA.';
  }
  input.addEventListener('input', filter);
  search.addEventListener('submit', event => { event.preventDefault(); filter(); });
  if (location.hash) {
    const requested = document.getElementById(location.hash.slice(1));
    if (requested?.closest('[data-bio-more]')) {
      more.open = true;
      requested.scrollIntoView({behavior: 'instant', block: 'start'});
    }
  }
}
