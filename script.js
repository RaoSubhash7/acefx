/* ============================================================
   ACEFX — PREMIUM VIDEO EDITING WEBSITE
   script.js — Fixed & Enhanced
   Fixes applied:
   - [FIX] Carousel: infinite auto-slide every 3s with smooth ease-in-out
   - [FIX] Carousel: proper infinite loop using cloned nodes
   - [FIX] Hamburger: reliable toggle, outside-click close, smooth animation
   - [FIX] Carousel swipe + resize handling
   ============================================================ */

'use strict';

// ---- DATA ---- //

const CAROUSEL_DATA = [
  { id: 'c1', title: 'Midnight Odyssey',    category: 'movies',    type: 'Feature Film', dur: '1:52:30', thumb: 'images/mv1.jpg',   video: 'videos/mv1.mp4' },
  { id: 'c2', title: 'Neon Pulse — Series 1', category: 'webseries', type: 'Web Series',   dur: '24:00',   thumb: 'images/ws1.jpg',   video: 'videos/ws1.mp4' },
  { id: 'c3', title: 'Vertex Brand Film',   category: 'ads',       type: 'Brand Ad',     dur: '1:30',    thumb: 'images/ad1.jpg',   video: 'videos/ad1.mp4' },
  { id: 'c4', title: 'Golden Hour Reel',    category: 'reels',     type: 'Reel',         dur: '0:45',    thumb: 'images/reel1.jpg', video: 'videos/reel1.mp4' },
  { id: 'c5', title: 'TechTalks — Ep 22',  category: 'youtube',   type: 'YouTube',      dur: '18:42',   thumb: 'images/yt1.jpg',   video: 'videos/yt1.mp4' },
  { id: 'c6', title: 'Apex Annual Report', category: 'corporate', type: 'Corporate',    dur: '5:00',    thumb: 'images/corp1.jpg', video: 'videos/corp1.mp4' },
];

const CATEGORY_DATA = [
  { id: 'movies',    label: 'Movies',        image: 'images/movies.jpg',    desc: '14 Projects', filter: 'movies' },
  { id: 'webseries', label: 'Web Series',    image: 'images/webseries.jpg', desc: '9 Projects',  filter: 'webseries' },
  { id: 'ads',       label: 'Company Ads',   image: 'images/ads.jpg',       desc: '21 Projects', filter: 'ads' },
  { id: 'reels',     label: 'Reels',         image: 'images/reels.jpg',     desc: '38 Projects', filter: 'reels' },
  { id: 'youtube',   label: 'YouTube',       image: 'images/youtube.jpg',   desc: '17 Projects', filter: 'youtube' },
  { id: 'corporate', label: 'Corporate',     image: 'images/corporate.jpg', desc: '12 Projects', filter: 'corporate' },
  { id: 'events',    label: 'Events',        image: 'images/events.jpg',    desc: '8 Projects',  filter: 'events' },
  { id: 'music',     label: 'Music Videos',  image: 'images/music.jpg',     desc: '11 Projects', filter: 'music' },
];

const WORKS_DATA = {
  movies: [
    { id: 'mv1', title: 'Midnight Odyssey',    desc: 'An atmospheric thriller navigating city noir aesthetics with masterful pacing.', dur: '1:52:30', type: 'Feature Film', date: 'Jan 2025', rating: '9.2/10', thumb: 'images/mv1.jpg', video: 'videos/mv1.mp4', gradient: 'linear-gradient(135deg,#0f2027,#203a43)', icon: '🌙' },
    { id: 'mv2', title: 'The Last Frontier',   desc: 'Epic western drama with sweeping landscapes and emotional storytelling.',          dur: '2:10:15', type: 'Feature Film', date: 'Mar 2025', rating: '8.8/10', gradient: 'linear-gradient(135deg,#8B4513,#2F1B0B)', icon: '🏜️' },
    { id: 'mv3', title: 'Echoes of Tomorrow',  desc: 'Sci-fi drama blending practical effects with digital artistry.',                  dur: '1:45:00', type: 'Feature Film', date: 'Nov 2024', rating: '9.0/10', gradient: 'linear-gradient(135deg,#003973,#E5E5BE)', icon: '🚀' },
    { id: 'mv4', title: 'Crimson Veil',        desc: 'Psychological horror with innovative jump-cut editing techniques.',               dur: '1:30:22', type: 'Feature Film', date: 'Oct 2024', rating: '8.5/10', gradient: 'linear-gradient(135deg,#870000,#190A05)', icon: '🎭' },
    { id: 'mv5', title: 'Sun & Shadow',        desc: 'Intimate documentary exploring duality of modern urban life.',                   dur: '1:22:00', type: 'Documentary',  date: 'Dec 2024', rating: '9.5/10', gradient: 'linear-gradient(135deg,#544a7d,#ffd452)', icon: '☀️' },
    { id: 'mv6', title: 'Neon Samurai',        desc: 'Cyberpunk action film with dynamic motion graphics and precise timing.',          dur: '1:48:40', type: 'Action',       date: 'Feb 2025', rating: '9.1/10', gradient: 'linear-gradient(135deg,#1a1a2e,#e94560)', icon: '⚔️' },
    { id: 'mv7', title: 'Deep Blue',           desc: 'Ocean adventure with stunning underwater footage and natural sound design.',      dur: '1:35:10', type: 'Adventure',    date: 'Apr 2025', rating: '8.9/10', gradient: 'linear-gradient(135deg,#005C97,#363795)', icon: '🌊' },
    { id: 'mv8', title: 'Harvest',             desc: 'Quiet rural drama with long takes and deliberate colour grading.',               dur: '1:18:00', type: 'Drama',        date: 'Jan 2024', rating: '8.7/10', gradient: 'linear-gradient(135deg,#4e4e23,#2c3e50)', icon: '🌾' },
  ],
  webseries: [
    { id: 'ws1', title: 'Neon Pulse S1',    desc: 'Binge-worthy sci-fi series with cinematic production values.', dur: '8 × 25 min',  type: 'Sci-Fi Series', date: 'Feb 2025', rating: '9.3/10', thumb: 'images/ws1.jpg', video: 'videos/ws1.mp4', gradient: 'linear-gradient(135deg,#1a1a2e,#16213e)', icon: '🌐' },
    { id: 'ws2', title: 'Dark Corners',     desc: 'Anthology horror series with unique visual style per episode.',      dur: '6 × 20 min',  type: 'Horror Series', date: 'Oct 2024', rating: '8.9/10', gradient: 'linear-gradient(135deg,#1c1c1c,#3d0000)', icon: '🕷️' },
    { id: 'ws3', title: 'City of Wolves',   desc: 'Crime thriller with complex cross-cutting and tension-building edits.', dur: '10 × 45 min', type: 'Crime Series',  date: 'Mar 2025', rating: '9.4/10', gradient: 'linear-gradient(135deg,#2c3e50,#4ca1af)', icon: '🐺' },
    { id: 'ws4', title: 'Bloom',            desc: 'Coming-of-age drama with pastel tone and natural lighting choices.',  dur: '6 × 30 min',  type: 'Drama Series',  date: 'May 2025', rating: '9.0/10', gradient: 'linear-gradient(135deg,#f8a5c2,#9b59b6)', icon: '🌸' },
    { id: 'ws5', title: 'The Protocol',     desc: 'Tech thriller with fast-paced cutting and slick interface design.',   dur: '8 × 35 min',  type: 'Thriller',      date: 'Dec 2024', rating: '8.8/10', gradient: 'linear-gradient(135deg,#0f0c29,#302b63)', icon: '💻' },
    { id: 'ws6', title: 'Wanderers',        desc: 'Travel documentary series with cohesive colour grading.',             dur: '12 × 22 min', type: 'Documentary',   date: 'Jan 2025', rating: '9.1/10', gradient: 'linear-gradient(135deg,#11998e,#38ef7d)', icon: '🌍' },
  ],
  ads: [
    { id: 'ad1', title: 'Vertex Brand Launch',    desc: 'Bold 90-second brand identity film with high-energy editing.',       dur: '1:30', type: 'Brand Ad',       date: 'Apr 2025', rating: '9.5/10', thumb: 'images/ad1.jpg', video: 'videos/ad1.mp4', gradient: 'linear-gradient(135deg,#6C63FF,#1a1a2e)', icon: '🚀' },
    { id: 'ad2', title: 'Lumina Beauty 30s Spot', desc: 'Elegant product showcase with slow-motion transitions.',            dur: '0:30', type: 'TV Commercial',  date: 'Feb 2025', rating: '9.2/10', gradient: 'linear-gradient(135deg,#f093fb,#f5576c)', icon: '💄' },
    { id: 'ad3', title: 'Apex Auto Campaign',     desc: 'Dynamic car commercial with precision timing synced to score.',     dur: '1:00', type: 'Automotive Ad',  date: 'Mar 2025', rating: '9.4/10', gradient: 'linear-gradient(135deg,#373B44,#4286f4)', icon: '🚗' },
    { id: 'ad4', title: 'FreshBite Food Delivery',desc: 'Mouth-watering food ad with vibrant colour grading.',               dur: '0:45', type: 'Digital Ad',     date: 'Jan 2025', rating: '9.0/10', gradient: 'linear-gradient(135deg,#f7971e,#ffd200)', icon: '🍔' },
    { id: 'ad5', title: 'Nexus Tech Product Drop',desc: 'Sleek product reveal with motion graphics and 3D integration.',    dur: '1:15', type: 'Product Launch', date: 'May 2025', rating: '9.6/10', gradient: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', icon: '📱' },
    { id: 'ad6', title: 'Aurora Real Estate',     desc: 'Luxury property tour with drone footage and cinematic grade.',      dur: '2:00', type: 'Real Estate Ad', date: 'Nov 2024', rating: '8.8/10', gradient: 'linear-gradient(135deg,#c0c0aa,#1cefff)', icon: '🏠' },
    { id: 'ad7', title: 'WaveSport Action',       desc: 'Adrenaline-fuelled extreme sports ad with rapid-fire editing.',    dur: '0:30', type: 'Sports Ad',      date: 'Dec 2024', rating: '9.3/10', gradient: 'linear-gradient(135deg,#00b4db,#0083b0)', icon: '🏄' },
    { id: 'ad8', title: 'Sera Finance Trust',     desc: 'Professional corporate ad with balanced pacing.',                  dur: '1:00', type: 'Finance Ad',     date: 'Apr 2025', rating: '8.7/10', gradient: 'linear-gradient(135deg,#134e5e,#71b280)', icon: '💰' },
  ],
  reels: [
    { id: 'rl1', title: 'Golden Hour — Lifestyle', desc: 'Warm reel synced to trending audio with subtle transitions.',      dur: '0:45', type: 'Instagram Reel', date: 'May 2025', rating: '9.8/10', thumb: 'images/reel1.jpg', video: 'videos/reel1.mp4', gradient: 'linear-gradient(135deg,#f7971e,#f5576c)', icon: '🌅' },
    { id: 'rl2', title: 'Street Style Collection', desc: 'Fashion reel with rhythmic cuts matching the beat.',              dur: '0:30', type: 'TikTok',         date: 'Apr 2025', rating: '9.7/10', gradient: 'linear-gradient(135deg,#fc466b,#3f5efb)', icon: '👗' },
    { id: 'rl3', title: 'Chef Series — Pasta',     desc: 'Satisfying cooking reel with ASMR sound design.',                dur: '0:58', type: 'Food Reel',      date: 'Mar 2025', rating: '9.5/10', gradient: 'linear-gradient(135deg,#c0392b,#8e44ad)', icon: '🍝' },
    { id: 'rl4', title: 'Fitness Transformation',  desc: 'Before/after reel with punchy transitions.',                     dur: '0:30', type: 'Fitness Reel',   date: 'Feb 2025', rating: '9.6/10', gradient: 'linear-gradient(135deg,#11998e,#38ef7d)', icon: '💪' },
    { id: 'rl5', title: 'Cityscapes After Dark',   desc: 'Midnight cityscape edit with ambient audio.',                    dur: '0:45', type: 'Travel Reel',    date: 'Jan 2025', rating: '9.4/10', gradient: 'linear-gradient(135deg,#0f2027,#2c5364)', icon: '🌃' },
    { id: 'rl6', title: 'Minimal Art Display',     desc: 'Aesthetic gallery reel with smooth morphing transitions.',       dur: '0:30', type: 'Art Reel',       date: 'May 2025', rating: '9.9/10', gradient: 'linear-gradient(135deg,#2d2d2d,#7c7c7c)', icon: '🖼️' },
  ],
  youtube: [
    { id: 'yt1', title: 'TechTalks Episode 22',     desc: 'Deep-dive tech review with text animations.',               dur: '18:42', type: 'YouTube Tech',   date: 'May 2025', rating: '9.0/10', thumb: 'images/yt1.jpg', video: 'videos/yt1.mp4', gradient: 'linear-gradient(135deg,#FF0000,#880000)', icon: '🎙️' },
    { id: 'yt2', title: 'Japan Travel Vlog #4',      desc: 'Cinematic travel documentary with immersive grading.',      dur: '22:15', type: 'YouTube Vlog',   date: 'Apr 2025', rating: '9.4/10', gradient: 'linear-gradient(135deg,#e74c3c,#8e44ad)', icon: '✈️' },
    { id: 'yt3', title: 'How Money Works',           desc: 'Educational explainer with custom motion graphics.',       dur: '14:30', type: 'Educational',    date: 'Mar 2025', rating: '9.2/10', gradient: 'linear-gradient(135deg,#2ecc71,#27ae60)', icon: '📊' },
    { id: 'yt4', title: 'Ultimate PC Build',         desc: 'Step-by-step guide with crisp editing and callouts.',      dur: '28:00', type: 'Tutorial',       date: 'Feb 2025', rating: '8.9/10', gradient: 'linear-gradient(135deg,#1a1a2e,#6C63FF)', icon: '🖥️' },
    { id: 'yt5', title: 'Minimalist Living Tour',    desc: 'Home tour with natural lighting and deliberate pace.',     dur: '12:20', type: 'Lifestyle',      date: 'Jan 2025', rating: '9.3/10', gradient: 'linear-gradient(135deg,#f5f7fa,#c3cfe2)', icon: '🏡' },
    { id: 'yt6', title: 'Secret Ramen Spots Tokyo',  desc: 'Food discovery with rapid jump cuts.',                     dur: '16:55', type: 'Food & Travel',  date: 'May 2025', rating: '9.5/10', gradient: 'linear-gradient(135deg,#ff6b6b,#feca57)', icon: '🍜' },
  ],
  corporate: [
    { id: 'co1', title: 'Apex Annual Report 2024', desc: 'Executive film with sophisticated typography.',               dur: '5:00',  type: 'Corporate',       date: 'Jan 2025', rating: '9.0/10', thumb: 'images/corp1.jpg', video: 'videos/corp1.mp4', gradient: 'linear-gradient(135deg,#134e5e,#71b280)', icon: '📋' },
    { id: 'co2', title: 'Meridian Onboarding',     desc: 'Employee training with clear chapter structure.',             dur: '12:30', type: 'Training',        date: 'Feb 2025', rating: '8.8/10', gradient: 'linear-gradient(135deg,#2c3e50,#4ca1af)', icon: '👔' },
    { id: 'co3', title: 'Pulse Health Explainer',  desc: 'Medical explainer with motion graphics.',                    dur: '3:45',  type: 'Explainer',       date: 'Mar 2025', rating: '9.1/10', gradient: 'linear-gradient(135deg,#56ab2f,#a8e063)', icon: '🏥' },
    { id: 'co4', title: 'Solara Conference 2025',  desc: 'Event highlight combining live coverage with montage.',      dur: '4:20',  type: 'Event Coverage',  date: 'Apr 2025', rating: '9.3/10', gradient: 'linear-gradient(135deg,#e1d5e7,#a29bfe)', icon: '🎤' },
  ],
  events: [
    { id: 'ev1', title: 'Solara Summit 2025', desc: 'Full-day conference edited into a compelling highlight film.', dur: '6:00', type: 'Conference',    date: 'Apr 2025', rating: '9.2/10', gradient: 'linear-gradient(135deg,#f7971e,#ffd200)', icon: '🎪' },
    { id: 'ev2', title: 'The Parker Wedding', desc: 'Cinematic wedding film with emotional pacing.',               dur: '8:30', type: 'Wedding',       date: 'Mar 2025', rating: '9.8/10', gradient: 'linear-gradient(135deg,#f093fb,#f5576c)', icon: '💍' },
    { id: 'ev3', title: 'Nova Music Festival',desc: 'Multi-camera festival edit with energy-matched cutting.',     dur: '5:15', type: 'Music Event',   date: 'Feb 2025', rating: '9.4/10', gradient: 'linear-gradient(135deg,#5f2c82,#49a09d)', icon: '🎶' },
    { id: 'ev4', title: 'Bloom Fashion Show', desc: 'Runway coverage with colour-matched transitions.',            dur: '4:00', type: 'Fashion Event', date: 'May 2025', rating: '9.6/10', gradient: 'linear-gradient(135deg,#fc466b,#3f5efb)', icon: '👠' },
  ],
  music: [
    { id: 'mu1', title: 'ARIA — "Midnight Drive"',  desc: 'Narrative music video with visual metaphors and precise lip-sync.',  dur: '3:45', type: 'Music Video', date: 'Apr 2025', rating: '9.5/10', gradient: 'linear-gradient(135deg,#1a1a2e,#e94560)', icon: '🎤' },
    { id: 'mu2', title: 'Phantom Waves — "Shore"',  desc: 'Atmospheric indie video blending ocean footage with performance.', dur: '4:10', type: 'Music Video', date: 'Mar 2025', rating: '9.3/10', gradient: 'linear-gradient(135deg,#005C97,#363795)', icon: '🌊' },
    { id: 'mu3', title: 'KYRA — "Violet Haze"',     desc: 'Psychedelic pop video with bold colour and double exposure.',       dur: '3:30', type: 'Music Video', date: 'Feb 2025', rating: '9.7/10', gradient: 'linear-gradient(135deg,#5f0a87,#a4508b)', icon: '🔮' },
    { id: 'mu4', title: 'The Static — "Signal"',    desc: 'Dark electronic video with glitch effects and typographic overlays.',dur: '4:00', type: 'Music Video', date: 'May 2025', rating: '9.4/10', gradient: 'linear-gradient(135deg,#0f0c29,#302b63)', icon: '📡' },
  ],
};

// ---- STATE ---- //
let currentCarouselIndex = 0;
let carouselAutoTimer = null;      // [FIX] auto-slide timer reference
let carouselIsTransitioning = false; // [FIX] prevent rapid-fire jumps
let currentCategory = null;
let pendingBookNow = false;
let currentWorkId = null;

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  buildCarousel();
  buildCategories();
  initScrollAnimations();
  initNavScroll();
  initCategoryFilters();
  checkAuth();
  heroCardSwap();
  applyRevealClasses();
  initScrollAnimations();
  // [FIX] Close mobile menu when clicking outside navbar
  initOutsideMenuClose();
});

// ============================================================
// NAVBAR
// ============================================================
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
}

// [FIX] Hamburger toggle — reliable, no duplicate listeners
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const isOpen = navLinks.classList.contains('open');
  if (isOpen) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  } else {
    navLinks.classList.add('open');
    hamburger.classList.add('open');
  }
}

function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// [FIX] Close menu when clicking outside navbar on mobile
function initOutsideMenuClose() {
  document.addEventListener('click', (e) => {
    const navbar = document.getElementById('navbar');
    const navLinks = document.getElementById('navLinks');
    if (navLinks.classList.contains('open') && !navbar.contains(e.target)) {
      closeMenu();
    }
  });
}

// ============================================================
// CAROUSEL — Infinite auto-slide with smooth ease-in-out
// Strategy: clone first/last N cards to enable seamless looping.
// On reaching a clone, snap silently back to the real card.
// ============================================================

// How many cards are visible at a given viewport width
function getVisibleCards() {
  const w = window.innerWidth;
  if (w <= 768) return 1;
  if (w <= 1024) return 2;
  return 3;
}

// [FIX] Build carousel with cloned head/tail for infinite loop
function buildCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsEl = document.getElementById('carouselDots');
  track.innerHTML = '';
  dotsEl.innerHTML = '';

  const visible = getVisibleCards();
  const clonesBefore = CAROUSEL_DATA.slice(-visible);
  const clonesAfter  = CAROUSEL_DATA.slice(0, visible);
  const allItems = [...clonesBefore, ...CAROUSEL_DATA, ...clonesAfter];

  // Calculate card width NOW, before creating cards
  const GAP = 24;
  const wrapper = track.parentElement;
  const wrapperWidth = wrapper.offsetWidth;
  const cardWidth = Math.floor((wrapperWidth - (visible - 1) * GAP) / visible);

  allItems.forEach((item, i) => {
    const card = document.createElement('div');
    const isClone = i < visible || i >= visible + CAROUSEL_DATA.length;
    card.className = 'carousel-card' + (isClone ? ' carousel-clone' : '');
    card.dataset.index = i;

    // ✅ FIX: Apply explicit pixel width to EVERY card including clones
    card.style.width = `${cardWidth}px`;
    card.style.flexShrink = '0';

    card.innerHTML = `
      <div class="cc-thumb">
        <img src="${item.thumb}" alt="${item.title}">
      </div>
      <div class="cc-info">
        <div class="cc-title">${item.title}</div>
        <div class="cc-meta">
          <span>${item.type}</span>
          <span class="cc-dur">${item.dur}</span>
        </div>
      </div>`;
    if (!isClone) {
      card.addEventListener('click', () => openDetailPage(item.category, item.id));
    }
    track.appendChild(card);
  });

  // Dots
  CAROUSEL_DATA.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
  });

  currentCarouselIndex = visible;
  track.style.transition = 'none';

  // ✅ FIX: Use requestAnimationFrame to guarantee layout before computing offset
  requestAnimationFrame(() => {
    setCarouselOffset(track, currentCarouselIndex);
    updateDots(index);
  });

  initCarouselSwipe(track);
  startAutoSlide();
}

// [FIX] Core: compute and apply translateX with configurable transition
function setCarouselOffset(track, index, animate = false) {
  const cards = track.querySelectorAll('.carousel-card');
  if (!cards.length) return;

  const GAP = 24;
  // ✅ FIX: Read width from inline style (guaranteed), not offsetWidth
  const cardWidth = parseInt(cards[0].style.width, 10) || cards[0].offsetWidth;
  const total = cardWidth + GAP;

  const wrapper = track.parentElement;
  const wrapperWidth = wrapper.offsetWidth;

  // ✅ FIX: Center the active card — offset to card's left edge, then nudge right
  // so the card center aligns with the wrapper center
  const offset = index * total - (wrapperWidth - cardWidth) / 2;

  track.style.transition = animate ? 'transform 0.5s ease-in-out' : 'none';
  track.style.transform = `translateX(-${offset}px)`;
}
// [FIX] Highlight the center visible card (real index)
function updateActiveCard(track, rawIndex) {
  const visible = getVisibleCards();
  const realIndex = rawIndex - visible; // subtract clone offset
  const cards = track.querySelectorAll('.carousel-card:not(.carousel-clone)');
  cards.forEach((c, i) => c.classList.toggle('active-slide', i === realIndex % CAROUSEL_DATA.length));
}

// [FIX] Infinite loop: after animated transition ends, silently snap if on clone
function onTransitionEnd(track) {
  const visible = getVisibleCards();
  const total = CAROUSEL_DATA.length;
  const cloneBefore = visible;
  const realStart   = cloneBefore;
  const realEnd     = cloneBefore + total - 1;

  if (currentCarouselIndex < realStart) {
    // Jumped before first real → snap to equivalent real card at end
    currentCarouselIndex = realEnd - (realStart - 1 - currentCarouselIndex);
    setCarouselOffset(track, currentCarouselIndex, false);
  } else if (currentCarouselIndex > realEnd) {
    // Jumped past last real → snap to equivalent real card at start
    currentCarouselIndex = realStart + (currentCarouselIndex - realEnd - 1);
    setCarouselOffset(track, currentCarouselIndex, false);
  }
  carouselIsTransitioning = false;
}

// [FIX] Auto-slide every 3 seconds
function startAutoSlide() {
  stopAutoSlide();
  carouselAutoTimer = setInterval(() => {
    slideCarousel(1);
  }, 3000);
}

function stopAutoSlide() {
  if (carouselAutoTimer) {
    clearInterval(carouselAutoTimer);
    carouselAutoTimer = null;
  }
}

// [FIX] Pause auto-slide on hover, resume on leave
document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoSlide);
    wrapper.addEventListener('mouseleave', startAutoSlide);
  }
});

// [FIX] Slide by direction — prevents double-firing during transition
function slideCarousel(dir) {
  if (carouselIsTransitioning) return;
  const track = document.getElementById('carouselTrack');
  if (!track) return;

  carouselIsTransitioning = true;
  currentCarouselIndex += dir;
  setCarouselOffset(track, currentCarouselIndex, true);

  // Listen for transition end to handle loop snap
  track.addEventListener('transitionend', function handler() {
    track.removeEventListener('transitionend', handler);
    onTransitionEnd(track);
  });
}

// [FIX] Jump to a specific real slide index (0-based among real items)
function goToSlide(realIdx) {
  if (carouselIsTransitioning) return;
  const track = document.getElementById('carouselTrack');
  if (!track) return;
  const visible = getVisibleCards();
  currentCarouselIndex = realIdx + visible; // add clone offset
  carouselIsTransitioning = true;
  setCarouselOffset(track, currentCarouselIndex, true);
  track.addEventListener('transitionend', function handler() {
    track.removeEventListener('transitionend', handler);
    carouselIsTransitioning = false;
  });
}

function updateDots(rawIndex) {
  const visible = getVisibleCards();

  const realIndex =
    ((rawIndex - visible) % CAROUSEL_DATA.length + CAROUSEL_DATA.length) %
    CAROUSEL_DATA.length;

  const dots = document.querySelectorAll('.carousel-dots .dot');

  dots.forEach((d, i) => {
    d.classList.toggle('active', i === realIndex);
  });
}

// [FIX] Touch/swipe support — pause auto-slide while user is swiping
function initCarouselSwipe(track) {
  let startX = 0;

  track.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    stopAutoSlide();
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) slideCarousel(diff > 0 ? 1 : -1);
    startAutoSlide();
  }, { passive: true });
}

// [FIX] Recalculate on resize — rebuild to get correct card widths
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    stopAutoSlide();
    buildCarousel();
  }, 200);
}, { passive: true });

// ============================================================
// CATEGORIES GRID
// ============================================================
function buildCategories(filter = 'all') {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = '';
  const items = filter === 'all' ? CATEGORY_DATA : CATEGORY_DATA.filter(c => c.filter === filter || c.id === filter);
  items.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'category-card reveal';
    card.innerHTML = `
      <div class="cat-img"><img src="${cat.image}" alt="${cat.label}"></div>
      <h3>${cat.label}</h3>
      <p>${cat.desc}</p>`;
    card.addEventListener('click', () => openCategoryPage(cat.id, cat.label));
    grid.appendChild(card);
  });
  initScrollAnimations();
}

function initCategoryFilters() {
  document.querySelectorAll('.cat-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      buildCategories(btn.dataset.filter);
    });
  });
}

// ============================================================
// PAGE NAVIGATION
// ============================================================
function showHome() {
  document.getElementById('homePage').style.display = 'block';
  document.getElementById('categoryPage').style.display = 'none';
  document.getElementById('detailPage').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCategoryPage(catId, catLabel) {
  currentCategory = catId;
  document.getElementById('homePage').style.display = 'none';
  document.getElementById('categoryPage').style.display = 'block';
  document.getElementById('detailPage').style.display = 'none';

  document.getElementById('catPageEyebrow').textContent = 'Category';
  document.getElementById('catPageTitle').textContent = catLabel;

  const works = WORKS_DATA[catId] || [];
  const grid = document.getElementById('catPageGrid');
  grid.innerHTML = '';

  works.forEach(work => {
    const card = document.createElement('div');
    card.className = 'work-card reveal';
    const thumbBg = work.thumb
      ? `<img src="${work.thumb}" alt="${work.title}" style="width:100%;height:100%;object-fit:cover;">`
      : `<span style="font-size:48px;">${work.icon || '🎬'}</span>`;

    card.innerHTML = `
      <div class="work-thumb">
        ${thumbBg}
        <div class="work-hover-overlay"><i class="fa-solid fa-play"></i> Play</div>
      </div>
      <div class="work-info">
        <div class="work-title">${work.title}</div>
        <div class="work-desc">${work.desc}</div>
        <div class="work-meta">
          <span class="work-dur">${work.dur}</span>
          <span class="work-type">${work.type}</span>
        </div>
      </div>`;
    card.addEventListener('click', () => openDetailPage(catId, work.id));
    grid.appendChild(card);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(initScrollAnimations, 100);
}

function openDetailPage(catId, workId) {
  const allWorks = WORKS_DATA[catId] || [];
  const work = allWorks.find(w => w.id === workId) || CAROUSEL_DATA.find(c => c.id === workId);
  if (!work) return;

  currentWorkId = workId;

  document.getElementById('homePage').style.display = 'none';
  document.getElementById('categoryPage').style.display = 'none';
  document.getElementById('detailPage').style.display = 'block';

  document.getElementById('detailTitle').textContent = work.title;
  document.getElementById('detailType').textContent = work.type;
  document.getElementById('detailDesc').textContent = work.desc;
  document.getElementById('detailDuration').textContent = work.dur;
  document.getElementById('detailDate').textContent = work.date || '2025';
  document.getElementById('detailRating').textContent = work.rating || '9.0/10';

  const video = document.getElementById('videoPlayer');
  const source = document.getElementById('videoSource');
  if (video && source && work.video) {
    source.src = work.video;
    video.load();
  }

  document.getElementById('detailBackBtn').onclick = () => {
    if (currentCategory) openCategoryPage(currentCategory, getCatLabel(currentCategory));
    else showHome();
  };

  renderCommentSection(workId);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getCatLabel(id) {
  const cat = CATEGORY_DATA.find(c => c.id === id);
  return cat ? cat.label : id;
}

function scrollToContact() {
  setTimeout(() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }), 100);
}

function scrollToPortfolio() {
  document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// COMMENT SYSTEM
// ============================================================
function getComments(workId) {
  try {
    return JSON.parse(localStorage.getItem('acefx_comments_' + workId) || '[]');
  } catch {
    return [];
  }
}

function saveComment(workId, name, text) {
  const comments = getComments(workId);
  comments.push({ name: name.trim(), text: text.trim(), ts: Date.now() });
  localStorage.setItem('acefx_comments_' + workId, JSON.stringify(comments));
  return comments;
}

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
       + ' · ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function renderCommentSection(workId) {
  const existing = document.getElementById('commentSection');
  if (existing) existing.remove();

  const container = document.querySelector('.detail-container');
  if (!container) return;

  const section = document.createElement('div');
  section.id = 'commentSection';
  section.className = 'comment-section';
  section.innerHTML = `
    <div class="comment-header">
      <h3 class="comment-title"><i class="fa-solid fa-comments"></i> Comments</h3>
    </div>
    <div class="comment-form glass-card">
      <div class="comment-inputs">
        <div class="form-group">
          <label>Your Name</label>
          <input type="text" id="commentName" placeholder="John Doe" maxlength="50" />
        </div>
        <div class="form-group">
          <label>Comment</label>
          <textarea id="commentText" placeholder="Share your thoughts about this project..." rows="3" maxlength="500"></textarea>
        </div>
      </div>
      <button class="btn-primary" id="commentSubmitBtn" onclick="submitComment('${workId}')">
        <i class="fa-solid fa-paper-plane"></i> Post Comment
      </button>
    </div>
    <div class="comment-list" id="commentList"></div>`;

  container.appendChild(section);
  renderCommentList(workId);
}

function renderCommentList(workId) {
  const list = document.getElementById('commentList');
  if (!list) return;
  const comments = getComments(workId);

  if (!comments.length) {
    list.innerHTML = '<p class="no-comments">Be the first to leave a comment!</p>';
    return;
  }

  list.innerHTML = comments
    .slice()
    .reverse()
    .map(c => `
      <div class="comment-item glass-card">
        <div class="comment-meta">
          <span class="comment-avatar"><i class="fa-solid fa-user"></i></span>
          <span class="comment-name">${escapeHtml(c.name)}</span>
          <span class="comment-time">${formatTime(c.ts)}</span>
        </div>
        <p class="comment-text">${escapeHtml(c.text)}</p>
      </div>`)
    .join('');
}

function submitComment(workId) {
  const nameEl = document.getElementById('commentName');
  const textEl = document.getElementById('commentText');
  const name = nameEl.value.trim();
  const text = textEl.value.trim();
  if (!name) { showToast('Please enter your name.', 'error'); nameEl.focus(); return; }
  if (!text) { showToast('Please write a comment.', 'error'); textEl.focus(); return; }
  saveComment(workId, name, text);
  nameEl.value = '';
  textEl.value = '';
  renderCommentList(workId);
  showToast('Comment posted! 💬', 'success');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================
// AUTH
// ============================================================
function checkAuth() {
  const user = getUser();
  if (user) showUserIndicator(user.name);
}

function getUser() {
  try { return JSON.parse(localStorage.getItem('editpro_user')); } catch { return null; }
}

function getUsers() {
  try { return JSON.parse(localStorage.getItem('editpro_users') || '[]'); } catch { return []; }
}

function openModal(tab) {
  document.getElementById('authModal').classList.add('open');
  switchTab(tab);
}

function closeModal() {
  document.getElementById('authModal').classList.remove('open');
  document.getElementById('loginError').style.display = 'none';
  document.getElementById('signupError').style.display = 'none';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('authModal')) closeModal();
}

function switchTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('loginForm').style.display = isLogin ? 'block' : 'none';
  document.getElementById('signupForm').style.display = isLogin ? 'none' : 'block';
  document.getElementById('loginTab').classList.toggle('active', isLogin);
  document.getElementById('signupTab').classList.toggle('active', !isLogin);
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    errEl.textContent = 'Invalid email or password. Try signing up first.';
    errEl.style.display = 'block';
    return;
  }

  localStorage.setItem('editpro_user', JSON.stringify(user));
  closeModal();
  showUserIndicator(user.name);
  showToast(`Welcome back, ${user.name}! 👋`, 'success');
  if (pendingBookNow) { pendingBookNow = false; setTimeout(openBookingModal, 300); }
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const errEl = document.getElementById('signupError');
  const users = getUsers();

  if (users.find(u => u.email === email)) {
    errEl.textContent = 'An account with this email already exists. Please log in.';
    errEl.style.display = 'block';
    return;
  }

  const user = { name, email, password };
  users.push(user);
  localStorage.setItem('editpro_users', JSON.stringify(users));
  localStorage.setItem('editpro_user', JSON.stringify(user));
  closeModal();
  showUserIndicator(name);
  showToast(`Account created! Welcome, ${name}! 🎉`, 'success');
  if (pendingBookNow) { pendingBookNow = false; setTimeout(openBookingModal, 300); }
}

function logout() {
  localStorage.removeItem('editpro_user');
  document.getElementById('userIndicator').style.display = 'none';
  showToast('Logged out successfully.', 'info');
}

function showUserIndicator(name) {
  document.getElementById('userName').textContent = name;
  document.getElementById('userIndicator').style.display = 'flex';
}

// ============================================================
// BOOKING
// ============================================================
function handleBookNow() {
  if (getUser()) { openBookingModal(); }
  else { pendingBookNow = true; openModal('login'); showToast('Please log in to book a project.', 'info'); }
}

function openBookingModal() {
  document.getElementById('bookingModal').classList.add('open');
}

function closeBookingModal() {
  document.getElementById('bookingModal').classList.remove('open');
}

function closeBookingOutside(e) {
  if (e.target === document.getElementById('bookingModal')) closeBookingModal();
}

function submitBooking(e) {
  e.preventDefault();
  closeBookingModal();
  showToast("Booking submitted! We'll contact you within 24 hours. 📩", 'success');
}

// ============================================================
// CONTACT
// ============================================================
function submitContact(e) {
  e.preventDefault();
  showToast("Message sent! We'll reply soon. 🚀", 'success');
  e.target.reset();
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast ' + type + ' show';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 3500);
}

// ============================================================
// SCROLL ANIMATIONS
// ============================================================
function initScrollAnimations() {
  const els = document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach((el, i) => {
    el.style.transitionDelay = (i % 6) * 80 + 'ms';
    observer.observe(el);
  });
}

function applyRevealClasses() {
  const map = [
    ['.service-card',       'reveal'],
    ['.about-content',      'reveal-right'],
    ['.about-visual',       'reveal-left'],
    ['.contact-info',       'reveal-left'],
    ['.contact-form-card',  'reveal-right'],
    ['.footer-brand',       'reveal'],
    ['.footer-col',         'reveal'],
    ['.section-header',     'reveal'],
  ];
  map.forEach(([sel, cls]) => {
    document.querySelectorAll(sel).forEach(el => el.classList.add(cls));
  });
}

// ============================================================
// KEYBOARD ESC
// ============================================================
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeBookingModal(); }
});

// ============================================================
// HERO CARD SWAP
// ============================================================
function heroCardSwap() {
  setInterval(() => {
    const left   = document.querySelector('.card-left');
    const center = document.querySelector('.card-center');
    const right  = document.querySelector('.card-right');
    if (!left || !center || !right) return;
    left.classList.replace('card-left', 'card-center');
    center.classList.replace('card-center', 'card-right');
    right.classList.replace('card-right', 'card-left');
  }, 3000);
}