const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const locationSelect = document.querySelector('.location-field select');
const listingCards = [...document.querySelectorAll('.opportunity-card')];
const noResults = document.querySelector('#no-results');

function filterListings(query = searchInput.value) {
  const queryWords = query.trim().toLowerCase().split(/\s+/).filter(word => word && !['in', 'near', 'at', 'the'].includes(word));
  const selectedLocation = locationSelect.value.toLowerCase();
  let visibleCount = 0;

  for (const card of listingCards) {
    const searchableText = `${card.dataset.category} ${card.dataset.location} ${card.textContent}`.toLowerCase();
    const matchesTerm = queryWords.every(word => searchableText.includes(word));
    const matchesLocation = selectedLocation === 'all india' || card.dataset.location.includes(selectedLocation);
    const isVisible = matchesTerm && matchesLocation;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  noResults.hidden = visibleCount > 0;
  document.querySelector('#opportunities').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  filterListings();
});

locationSelect.addEventListener('change', () => filterListings());

document.querySelectorAll('[data-search]').forEach(control => {
  control.addEventListener('click', event => {
    event.preventDefault();
    searchInput.value = control.dataset.search;
    filterListings(control.dataset.search);
  });
});

document.querySelectorAll('.save-button').forEach(button => {
  button.addEventListener('click', () => {
    const saved = button.classList.toggle('is-saved');
    button.textContent = saved ? '♥' : '♡';
    button.setAttribute('aria-pressed', String(saved));
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuToggle.addEventListener('click', () => {
  const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(willOpen));
  navigation.classList.toggle('open', willOpen);
  document.body.classList.toggle('menu-open', willOpen);
});

navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach(item => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(item);
  });
}
