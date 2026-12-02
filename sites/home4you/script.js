const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const propertyListings = window.propertyListings || [];
const whatsappNumber = '917678587078';
const illustrativeImages = [
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80'
];
const propertyGrid = document.getElementById('property-grid');
const builderGrid = document.getElementById('builder-grid');
const intentFilter = document.getElementById('intent-filter');
const typeFilter = document.getElementById('type-filter');
const searchInput = document.getElementById('listing-search');
const leadForm = document.getElementById('lead-form');
const leadIntent = document.getElementById('lead-intent');
const corridorProjectGrid = document.getElementById('dwarka-project-grid');
const heroImage = document.querySelector('.hero-image');
const carouselDots = [...document.querySelectorAll('.carousel-dot')];
const carouselToggle = document.querySelector('[data-carousel-toggle]');
const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=2200&q=85',
    description: 'Illustrative city street and skyline'
  },
  {
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2200&q=85',
    description: 'Illustrative city skyline at dusk'
  },
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85',
    description: 'Illustrative commercial buildings'
  }
];
let activeSlide = 0;
let carouselTimer;

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

const enquiryLink = listing => {
  const message = `Hi Home4You Realty, please share current options for ${listing.name} in ${listing.market}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
};

function getProjectImage(listing) {
  if (listing.image) return listing.image;
  const stableIndex = [...listing.id].reduce((total, character) => total + character.charCodeAt(0), 0) % illustrativeImages.length;
  return illustrativeImages[stableIndex];
}

function renderPropertyCard(listing) {
  const isCategory = listing.recordType === 'category';
  const hasProjectImage = Boolean(listing.image);
  const image = getProjectImage(listing);
  const typeList = listing.propertyTypes.map(escapeHtml).join(' · ');
  const photoTag = isCategory ? 'PROPERTY SEARCH' : hasProjectImage ? 'PROJECT IMAGE' : 'ILLUSTRATIVE PHOTO';
  const locationTag = isCategory || !listing.sector ? '' : `<span class="photo-number">${escapeHtml(listing.sector)}</span>`;
  const metadata = isCategory ? 'PROPERTY SEARCH · GURUGRAM' : `${escapeHtml(listing.developer)} <span>·</span> ${escapeHtml(listing.market)}`;
  const action = isCategory ? 'Share your requirements' : listing.micrositeUrl ? 'Explore Pareena Om Apartment' : 'Ask about this project';
  const link = listing.micrositeUrl ? escapeHtml(listing.micrositeUrl) : enquiryLink(listing);
  const linkTarget = listing.micrositeUrl ? '' : ' target="_blank" rel="noopener"';
  const imageAlt = isCategory || hasProjectImage
    ? `${listing.name} project image`
    : `Illustrative property photo, not a photo of ${listing.name}`;
  const photo = `<div class="property-photo">
    <img src="${escapeHtml(image)}" alt="${escapeHtml(imageAlt)}" loading="lazy" decoding="async">
    <span class="photo-tag">${photoTag}</span>
    ${locationTag}
  </div>`;
  return `<article class="property-card">
    ${photo}
    <div class="property-info">
      <div class="property-type">${metadata}</div>
      <h3>${escapeHtml(listing.name)}</h3>
      <p>${escapeHtml(listing.highlights)}</p>
      <div class="property-specs">${typeList}</div>
      <a class="card-link" href="${link}"${linkTarget}>${action} <span>↗</span></a>
    </div>
  </article>`;
}

function renderProperties() {
  const intent = intentFilter.value;
  const category = typeFilter.value;
  const search = searchInput.value.trim().toLowerCase();
  const results = propertyListings.filter(listing => {
    const text = [listing.name, listing.developer, listing.market, listing.sector, listing.categoryLabel, ...listing.propertyTypes].join(' ').toLowerCase();
    return (intent === 'all' || listing.transactionTypes.includes(intent))
      && (category === 'all' || listing.category === category)
      && (!search || text.includes(search));
  });
  propertyGrid.innerHTML = results.length
    ? results.map(renderPropertyCard).join('')
    : '<p class="empty-state">No match in the listed projects or search categories. Adjust the filters or contact us to request current options.</p>';
}

function renderBuilders(developer = 'all') {
  const projects = propertyListings.filter(listing => listing.isFeatured && (developer === 'all' || listing.developer === developer));
  builderGrid.innerHTML = projects.map(listing => {
    const hasProjectImage = Boolean(listing.image);
    const imageAlt = hasProjectImage ? `${listing.name} project image` : `Illustrative property photo, not a photo of ${listing.name}`;
    const photoLabel = hasProjectImage ? 'PROJECT IMAGE' : 'ILLUSTRATIVE PHOTO';
    const photo = `<div class="builder-photo"><img src="${escapeHtml(getProjectImage(listing))}" alt="${escapeHtml(imageAlt)}" loading="lazy" decoding="async"><span>${escapeHtml(listing.developer)} · ${photoLabel}</span></div>`;
    return `<article class="builder-card">
      ${photo}
      <div class="builder-info"><h3>${escapeHtml(listing.name)}</h3><p>${escapeHtml(listing.sector)} <span>·</span> ${escapeHtml(listing.market)}</p><a href="#contact" class="card-link" data-enquire="${escapeHtml(listing.name)}">Ask about this project <span>↗</span></a></div>
    </article>`;
  }).join('');
}

function renderDwarkaProjects() {
  const projects = propertyListings
    .filter(listing => !listing.recordType && listing.market === 'Dwarka Expressway')
    .sort((left, right) => Number(Boolean(left.micrositeUrl)) - Number(Boolean(right.micrositeUrl)));
  corridorProjectGrid.innerHTML = projects.map(renderPropertyCard).join('');
}

function showSlide(index) {
  activeSlide = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[activeSlide];
  heroImage.style.backgroundImage = `url("${slide.image}")`;
  heroImage.setAttribute('aria-label', slide.description);
  carouselDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeSlide;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-pressed', String(isActive));
  });
}

function stopCarousel() {
  window.clearInterval(carouselTimer);
  carouselTimer = undefined;
}

function startCarousel() {
  stopCarousel();
  if (
    !carouselToggle
    || carouselToggle.getAttribute('aria-pressed') === 'true'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;
  carouselTimer = window.setInterval(() => showSlide(activeSlide + 1), 6500);
}

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('[data-slide-step]').forEach(button => {
  button.addEventListener('click', () => {
    showSlide(activeSlide + Number(button.dataset.slideStep));
    startCarousel();
  });
});

carouselDots.forEach(button => {
  button.addEventListener('click', () => {
    showSlide(Number(button.dataset.slide));
    startCarousel();
  });
});

carouselToggle.addEventListener('click', () => {
  const isPaused = carouselToggle.getAttribute('aria-pressed') !== 'true';
  carouselToggle.setAttribute('aria-pressed', String(isPaused));
  carouselToggle.textContent = isPaused ? 'Play' : 'Pause';
  carouselToggle.setAttribute('aria-label', isPaused ? 'Play background slideshow' : 'Pause background slideshow');
  if (isPaused) stopCarousel();
  else startCarousel();
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

document.querySelectorAll('[data-builder]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-builder]').forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    renderBuilders(button.dataset.builder);
  });
});

intentFilter.addEventListener('change', renderProperties);
typeFilter.addEventListener('change', renderProperties);
searchInput.addEventListener('input', renderProperties);

builderGrid.addEventListener('click', event => {
  const link = event.target.closest('[data-enquire]');
  if (!link) return;
  document.querySelector('[name="area"]').value = link.dataset.enquire;
});

leadIntent.addEventListener('change', () => {
  document.querySelector('.seller-fields').hidden = !['Sell', 'Rent out'].includes(leadIntent.value);
});

leadForm.addEventListener('submit', event => {
  event.preventDefault();
  const details = new FormData(leadForm);
  const lines = [
    'Hi Home4You Realty, I have a Gurugram property enquiry:',
    `Requirement: ${details.get('intent')}`,
    `Property type: ${details.get('propertyType')}`,
    `Preferred area / project: ${details.get('area')}`,
    `Budget / expected value: ${details.get('budget')}`,
    `Buying goal: ${details.get('goal') || 'Not specified'}`,
    `Decision timeline: ${details.get('timeline')}`,
    `Name: ${details.get('name')}`,
    `Phone: ${details.get('phone')}`
  ];
  if (details.get('size')) lines.push(`Property size: ${details.get('size')}`);
  if (details.get('possession')) lines.push(`Possession status: ${details.get('possession')}`);
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
});

renderProperties();
renderBuilders();
renderDwarkaProjects();
showSlide(0);
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) startCarousel();
document.getElementById('year').textContent = new Date().getFullYear();
