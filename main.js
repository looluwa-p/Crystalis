// Bottle picker (home page only)
const bottles = {
  glacier:  { name: 'Glacier',  desc: 'Light blue with a navy lid. The coolest-looking way to hit your water goal.', c1: '#8FD3FF', c2: '#4C7CF3', lid: '#2B3A8F' },
  amethyst: { name: 'Amethyst', desc: 'Soft purple with a deep indigo lid, for anyone who wants their bottle to stand out.', c1: '#B79CFF', c2: '#6D3FD6', lid: '#2A1C6B' },
  dusk:     { name: 'Dusk',     desc: 'Blue fading into violet, like the sky right after sunset.', c1: '#4C7CF3', c2: '#8A4FE0', lid: '#1B1550' },
  frost:    { name: 'Frost',    desc: 'Pale and clean with a violet lid. Looks great covered in stickers.', c1: '#F4F7FF', c2: '#CBD8FF', lid: '#6D5CE0' }
};

const picker = document.getElementById('picker');
if (picker) {
  const buttons = picker.querySelectorAll('.swatches button');
  const nameEl = document.getElementById('b-name');
  const descEl = document.getElementById('b-desc');

  function select(key) {
    const b = bottles[key];
    picker.style.setProperty('--c1', b.c1);
    picker.style.setProperty('--c2', b.c2);
    picker.style.setProperty('--lid', b.lid);
    nameEl.textContent = b.name;
    descEl.textContent = b.desc;
    buttons.forEach(btn => btn.setAttribute('aria-checked', btn.dataset.key === key));
  }

  buttons.forEach(btn => btn.addEventListener('click', () => {
    select(btn.dataset.key);
    track('colorway-' + btn.dataset.key);
  }));
  select('glacier');
}

// Simple click tracking: counts clicks on any element with data-track.
// This only saves to the visitor's own browser. For real click-through rates
// across all visitors, add Google Analytics or check your survey tool's stats.
function track(label) {
  try {
    const counts = JSON.parse(localStorage.getItem('crystalis_clicks') || '{}');
    counts[label] = (counts[label] || 0) + 1;
    localStorage.setItem('crystalis_clicks', JSON.stringify(counts));
  } catch (e) { /* storage unavailable, ignore */ }
  console.log('click:', label);
}

document.querySelectorAll('[data-track]').forEach(el =>
  el.addEventListener('click', () => track(el.dataset.track))
);