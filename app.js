const grid = document.getElementById('grid');
const toggle = document.getElementById('motion');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let paused = motionPreference.matches;
function updatePlayback(card) {
  const video = card.querySelector('video');
  if (paused || document.hidden || !card.classList.contains('visible') || card.classList.contains('flipped')) {
    video.pause();
  } else {
    video.play().catch(() => {});
  }
}

function refresh() {
  toggle.textContent = paused ? 'Play previews' : 'Pause previews';
  grid.querySelectorAll('.card').forEach(updatePlayback);
}

const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    entry.target.classList.toggle('visible', entry.isIntersecting);
    updatePlayback(entry.target);
  }
});

for (const project of projects) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `<div class="rotor">
    <button class="face front" aria-label="Read about ${project.title}" aria-expanded="false" aria-controls="detail-${project.id}">
      <video muted playsinline loop preload="none" poster="media/${project.media || project.id}.jpg" src="media/${project.media || project.id}.mp4" aria-hidden="true"></video>
      <span class="caption"><small>${project.topic}</small><strong>${project.title}</strong></span>
      <span class="plus" aria-hidden="true">+</span>
    </button>
    <div class="face back" id="detail-${project.id}" inert>
      <small>${project.venue || project.topic}</small><h3>${project.title}</h3><p>${project.description}</p>
      ${project.url ? `<a href="${project.url}">${project.link || 'Project page'}</a>` : ''}
      <button class="close" aria-label="Return to ${project.title} preview">×</button>
    </div></div>`;
  const front = card.querySelector('.front');
  const back = card.querySelector('.back');
  const close = card.querySelector('.close');
  function flip(open) {
    card.classList.toggle('flipped', open);
    front.setAttribute('aria-expanded', String(open));
    front.inert = open;
    back.inert = !open;
    (open ? close : front).focus({preventScroll: true});
    updatePlayback(card);
  }
  front.addEventListener('click', () => flip(true));
  close.addEventListener('click', () => flip(false));
  card.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !back.inert) flip(false);
  });
  grid.append(card);
  visibility.observe(card);
}
toggle.addEventListener('click', () => { paused = !paused; refresh(); });
motionPreference.addEventListener('change', event => { paused = event.matches; refresh(); });
document.addEventListener('visibilitychange', refresh);
refresh();
