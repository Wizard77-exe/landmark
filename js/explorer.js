const landmarkGrid = document.getElementById('landmark-grid');
const modal = document.getElementById('landmark-modal');
let activeIndex = 0;
let lastFocused = null;


function renderLandmarks() {
  landmarkGrid.innerHTML = LANDMARKS.map((place, index) => `<article class="landmark-card ${index === 1 ? 'card-featured' : ''}" data-index="${index}">
    <button class="landmark-card-button" data-open="${place.id}" aria-label="Discover ${place.name}">
      <div class="card-image"><img src="${place.image}" alt="${place.name}" loading="lazy"><span class="card-index">${place.number}</span><span class="card-open">↗</span></div>
      <div class="card-text"><div class="card-meta"><span>${place.location}</span><span>LANDMARK</span></div><h3>${place.name}</h3><p>${place.short}</p></div>
    </button></article>`).join('');
}
function openLandmark(id) {
  const index = LANDMARKS.findIndex(p => p.id === id); if (index < 0) return;
  activeIndex = index; lastFocused = document.activeElement; updateModal(); modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
  document.querySelector('.modal-close').focus();
}
function updateModal() {
  const p = LANDMARKS[activeIndex];
  document.getElementById('modal-image').src = p.image; document.getElementById('modal-image').alt = p.name;
  document.getElementById('modal-number').textContent = p.number;
  document.getElementById('modal-location').textContent = p.location.toUpperCase() + ' / BATANES';
  document.getElementById('modal-title').textContent = p.name;
  document.getElementById('modal-description').textContent = p.description;
  document.getElementById('modal-fact').textContent = p.fact;
}
function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocused?.focus)
    lastFocused.focus();
}
function stepLandmark(delta) {
  activeIndex = (activeIndex + delta + LANDMARKS.length) % LANDMARKS.length;
  updateModal();
}
renderLandmarks();
landmarkGrid.addEventListener('click', e => { 
  const button = e.target.closest('[data-open]'); 
  if (button) 
    openLandmark(button.dataset.open); 
});

document.getElementById('route-map').addEventListener('click', e => { 
  const node = e.target.closest('[data-landmark]'); 
  if (node) 
    openLandmark(node.dataset.landmark); 
});

modal.addEventListener('click', e => { 
  if (e.target.matches('[data-close]')) 
    closeModal(); 
});

document.getElementById('prev-landmark').addEventListener('click', () => stepLandmark(-1));

document.getElementById('next-landmark').addEventListener('click', () => stepLandmark(1));

document.addEventListener('keydown', e => { 
  if (!modal.classList.contains('is-open')) 
    return; 
  if (e.key === 'Escape') 
    closeModal(); 
  if (e.key === 'ArrowLeft') 
    stepLandmark(-1); 
  if (e.key === 'ArrowRight') 
    stepLandmark(1); 
});
