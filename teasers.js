const previews = document.querySelectorAll('.thumb video');
const visible = new Set();
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const control = document.getElementById('teaser-motion');
let paused = preference.matches;

function update(video) {
  if (paused || document.hidden || !visible.has(video)) {
    video.pause();
  } else {
    video.muted = true;
    video.play().catch(() => {});
  }
}

function refresh() {
  control.textContent = paused ? 'Play previews' : 'Pause previews';
  previews.forEach(update);
}

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
    update(entry.target);
  }
});
previews.forEach(video => observer.observe(video));
control.addEventListener('click', () => { paused = !paused; refresh(); });
preference.addEventListener('change', event => { paused = event.matches; refresh(); });
document.addEventListener('visibilitychange', refresh);
refresh();
