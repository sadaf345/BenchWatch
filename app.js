const navbar    = document.getElementById('navbar');
const indicator = document.getElementById('navIndicator');
const items     = document.querySelectorAll('.nav-item');
const sections  = document.querySelectorAll('.section');

// Position the indicator over a given nav item element.
// offsetLeft/offsetWidth are relative to the containing block's padding edge —
// exactly what absolute positioning uses, so no manual offset needed.
function getItemMetrics(item) {
  return {
    left:  item.offsetLeft,
    width: item.offsetWidth,
    right: item.offsetLeft + item.offsetWidth,
  };
}

// Move indicator with a liquid stretch effect
function moveIndicator(fromItem, toItem) {
  const from = getItemMetrics(fromItem);
  const to   = getItemMetrics(toItem);

  const movingRight = to.left > from.left;

  // Phase 1: stretch the blob to bridge from→to
  indicator.classList.remove('stretching-right', 'stretching-left');

  if (movingRight) {
    indicator.classList.add('stretching-right');
    // Anchor left edge, grow right edge to target
    indicator.style.left  = from.left + 'px';
    indicator.style.width = (to.right - from.left) + 'px';
  } else {
    indicator.classList.add('stretching-left');
    // Move left edge immediately, keep right edge
    indicator.style.left  = to.left + 'px';
    indicator.style.width = (from.right - to.left) + 'px';
  }

  // Phase 2: after the stretch lands, snap to final size with spring
  const STRETCH_MS = movingRight ? 180 : 180;
  setTimeout(() => {
    indicator.classList.remove('stretching-right', 'stretching-left');
    indicator.style.left  = to.left + 'px';
    indicator.style.width = to.width + 'px';
  }, STRETCH_MS);
}

// Switch active section
function activateSection(sectionId) {
  sections.forEach(s => s.classList.remove('active'));
  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');
}

// Set up initial indicator position (no animation on load)
function initIndicator() {
  const active = document.querySelector('.nav-item.active');
  if (!active) return;
  const m = getItemMetrics(active);
  indicator.style.transition = 'none';
  indicator.style.left  = m.left + 'px';
  indicator.style.width = m.width + 'px';
  // Re-enable transitions after paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      indicator.style.transition = '';
    });
  });
}

// Click handler
items.forEach(item => {
  item.addEventListener('click', () => {
    if (item.classList.contains('active')) return;

    const prev = document.querySelector('.nav-item.active');
    item.classList.add('active');
    if (prev) prev.classList.remove('active');

    moveIndicator(prev, item);
    activateSection(item.dataset.section);
  });
});

// Init on load (wait for fonts/layout)
window.addEventListener('load', initIndicator);
// Recalculate on resize so indicator stays aligned
window.addEventListener('resize', () => {
  const active = document.querySelector('.nav-item.active');
  if (!active) return;
  const m = getItemMetrics(active);
  indicator.style.transition = 'none';
  indicator.style.left  = m.left + 'px';
  indicator.style.width = m.width + 'px';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      indicator.style.transition = '';
    });
  });
});
