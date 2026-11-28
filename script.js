const programs = [
  ['target', 'Personal training'], ['dumbbell', 'Weight training'],
  ['bolt', 'Functional training'], ['trend', 'Body transformation']
];

for (const track of document.querySelectorAll('.ribbon-track')) {
  for (let copy = 0; copy < 6; copy += 1) {
    const group = document.createElement('span');
    group.className = 'ribbon-group';
    group.innerHTML = programs.map(([icon, title]) =>
      `<span>${title}</span><svg class="icon" aria-hidden="true"><use href="#${icon}"/></svg>`
    ).join('');
    track.append(group);
  }
}

const ticker = document.querySelector('.ribbons');
const tickerToggle = ticker.querySelector('.ticker-toggle');
tickerToggle.addEventListener('click', () => {
  const paused = ticker.classList.toggle('is-paused');
  const label = paused ? 'Resume ticker' : 'Pause ticker';
  tickerToggle.setAttribute('aria-label', label);
  tickerToggle.title = label;
  tickerToggle.querySelector('use').setAttribute('href', paused ? '#play' : '#pause');
});

const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const links = [...nav.querySelectorAll('a')];

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});

nav.addEventListener('click', event => {
  if (event.target.closest('a')) menu.setAttribute('aria-expanded', 'false');
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

function highlightLocation() {
  const hash = location.hash || '#home';
  for (const link of links) {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('hashchange', highlightLocation);
highlightLocation();

document.querySelector('[data-personal]').addEventListener('click', () => {
  document.querySelector('.program-list details').open = true;
});
