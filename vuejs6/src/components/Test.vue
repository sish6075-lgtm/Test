<template>
  <div class="app">

    <!-- NAV -->
    <nav class="nav">
      <a href="#" class="nav-logo">Noir Roast</a>
      <ul class="nav-links">
        <li><a href="#menu">Menu</a></li>
        <li><a href="#origins">Origins</a></li>
        <li><a href="#story">Story</a></li>
        <li><a href="#contact">Find Us</a></li>
      </ul>
      <button class="btn-nav" @click="scrollTo('menu')">Order Now</button>
    </nav>

    <!-- HERO -->
    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">Single Origin · Specialty Coffee</p>
        <h1>Where Dark<br>Beans <em>Tell</em><br>Their Story</h1>
        <p class="hero-sub">
          Every cup is a journey — from hand-picked cherries on remote hillsides
          to the perfect pour in your hands. Bold, complex, uncompromising.
        </p>
        <div class="cta-row">
          <button class="btn-primary" @click="scrollTo('menu')">Explore Menu</button>
          <button class="btn-ghost" @click="scrollTo('story')">Our Story</button>
        </div>
      </div>

      <div class="hero-visual">
        <span class="hero-bg-text" aria-hidden="true">NOIR</span>
        <div class="cup-wrap">
          <div class="steam-row" aria-hidden="true">
            <span class="steam-line" />
            <span class="steam-line" />
            <span class="steam-line" />
          </div>
          <svg width="180" height="200" viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Coffee cup illustration">
            <path d="M30 60 L42 165 Q44 178 58 180 H122 Q136 178 138 165 L150 60 Z" fill="#1a1008" stroke="rgba(200,149,90,0.5)" stroke-width="1.5"/>
            <path d="M30 60 H150" stroke="rgba(200,149,90,0.4)" stroke-width="1.5"/>
            <ellipse cx="90" cy="74" rx="55" ry="12" fill="#2a1a0a" stroke="rgba(200,149,90,0.3)" stroke-width="1"/>
            <ellipse cx="90" cy="72" rx="38" ry="7" fill="#3d2510" opacity="0.8"/>
            <path d="M149 90 Q168 88 170 105 Q172 122 152 124" stroke="rgba(200,149,90,0.45)" stroke-width="2" fill="none" stroke-linecap="round"/>
            <ellipse cx="90" cy="185" rx="60" ry="8" fill="rgba(0,0,0,0.35)"/>
            <text x="90" y="130" text-anchor="middle" font-family="'Playfair Display', serif" font-size="13" fill="rgba(200,149,90,0.5)" font-style="italic">noir roast</text>
          </svg>
        </div>
      </div>
    </section>

    <!-- MARQUEE -->
    <div class="marquee-strip" aria-hidden="true">
      <div class="marquee-inner">
        <template v-for="_ in 2" :key="_">
          <span v-for="(origin, i) in origins" :key="i" class="m-item">
            {{ origin }} <span class="m-dot">·</span>
          </span>
        </template>
      </div>
    </div>

    <!-- MENU -->
    <section id="menu" class="menu-section">
      <div class="section-header">
        <div>
          <p class="section-label">Signature Menu</p>
          <h2 class="section-title">Crafted for the<br><em>Discerning</em> Palate</h2>
        </div>
        <button class="btn-ghost" @click="showAllMenu = !showAllMenu">
          {{ showAllMenu ? 'Show Less' : 'Full Menu ↗' }}
        </button>
      </div>

      <div class="menu-grid">
        <div
          v-for="(item, i) in displayedMenu"
          :key="i"
          class="menu-card"
          @click="openModal(item)"
        >
          <span class="card-arrow">↗</span>
          <p class="card-tag">{{ item.tag }}</p>
          <span class="card-icon">{{ item.icon }}</span>
          <h3 class="card-name">{{ item.name }}</h3>
          <p class="card-desc">{{ item.desc }}</p>
          <span class="card-price">${{ item.price.toFixed(2) }}</span>
        </div>
      </div>
    </section>

    <!-- STATS + ORIGINS -->
    <section class="split-section" id="story">
      <div class="split-left">
        <p class="section-label">By the Numbers</p>
        <h2 class="section-title">A Legacy<br>in Every <em>Cup</em></h2>
        <p class="split-sub">
          Since 2012 we've sourced directly from farms, built long-term
          relationships with growers, and roasted in-house to order.
          No middlemen. No compromises.
        </p>
        <div class="stat-grid">
          <div v-for="stat in stats" :key="stat.label" class="stat-item">
            <div class="stat-num">{{ stat.num }}</div>
            <div class="stat-label-sm">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <div class="split-right" id="origins">
        <p class="section-label">Our Origins</p>
        <h2 class="section-title"><em>Terroir</em><br>Matters</h2>
        <div class="origin-list">
          <div
            v-for="(origin, i) in originDetails"
            :key="i"
            class="origin-item"
          >
            <div>
              <div class="origin-name">{{ origin.name }}</div>
              <div class="origin-region">{{ origin.region }}</div>
            </div>
            <span class="origin-badge">{{ origin.badge }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FIND US -->
    <section id="contact" class="find-us-section">
      <div class="find-us-inner">
        <div>
          <p class="section-label">Find Us</p>
          <h2 class="section-title">Three Doors,<br><em>One Obsession</em></h2>
          <p class="split-sub" style="margin-top:1rem">
            Visit any of our three locations. All roasting happens on-site.
            Walk-ins always welcome.
          </p>
        </div>
        <div class="locations-grid">
          <div v-for="loc in locations" :key="loc.name" class="location-card">
            <div class="loc-name">{{ loc.name }}</div>
            <div class="loc-address">{{ loc.address }}</div>
            <div class="loc-hours">{{ loc.hours }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
      <div class="footer-logo">Noir Roast</div>
      <ul class="footer-links">
        <li><a href="#">Instagram</a></li>
        <li><a href="#">Wholesale</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Press</a></li>
      </ul>
      <div class="footer-copy">© 2026 Noir Roast. All rights reserved.</div>
    </footer>

    <!-- MODAL -->
    <Transition name="fade">
      <div v-if="activeItem" class="modal-overlay" @click.self="closeModal">
        <div class="modal-card" role="dialog" :aria-label="activeItem.name">
          <button class="modal-close" @click="closeModal" aria-label="Close">✕</button>
          <p class="card-tag">{{ activeItem.tag }}</p>
          <span style="font-size:3rem; display:block; margin-bottom:1rem">{{ activeItem.icon }}</span>
          <h2 class="modal-title">{{ activeItem.name }}</h2>
          <p class="modal-desc">{{ activeItem.desc }}</p>
          <div class="modal-footer">
            <span class="modal-price">${{ activeItem.price.toFixed(2) }}</span>
            <button class="btn-primary" @click="addToCart(activeItem)">Add to Order</button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- CART TOAST -->
    <Transition name="slide-up">
      <div v-if="cartToast" class="cart-toast">
        {{ cartToast }}
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// ── DATA ──────────────────────────────────────────────────────────────────────

const origins = [
  'Ethiopia Yirgacheffe', 'Colombia Huila', 'Guatemala Antigua',
  'Kenya AA', 'Sumatra Mandheling', 'Costa Rica Tarrazu',
]

const menuItems = [
  { tag: 'Espresso Series', icon: '☕', name: 'Dark Ristretto',     price: 4.50, desc: 'Concentrated, rich and bold — a shorter pull that intensifies every note of our signature Ethiopian blend.' },
  { tag: 'Pour Over',       icon: '🫗', name: 'Midnight Bloom',     price: 6.50, desc: 'Single-origin Kenyan AA, hand-poured through a Hario V60. Dark cherry and dark chocolate at the finish.' },
  { tag: 'Cold Brew',       icon: '🧊', name: 'Obsidian Cold',      price: 7.00, desc: '18-hour steeped Sumatran, served over hand-chipped ice. Velvet-smooth with zero bitterness.' },
  { tag: 'Seasonal',        icon: '🌿', name: 'Noir Latte',         price: 6.00, desc: 'Double ristretto with oat milk, a single rosette, and our house dark cacao dust. The crowd favourite.' },
  { tag: 'Reserve',         icon: '✦',  name: 'Geisha Ceremony',    price: 22.00, desc: 'Panama Geisha — jasmine florals and bergamot brightness. Brewed tableside in a cupping bowl, served for two.' },
  { tag: 'Pastry',          icon: '🥐', name: 'Almond Croissant',   price: 5.50, desc: 'Laminated, twice-baked, filled with frangipane. Baked in-house each morning at 6 am.' },
  { tag: 'Espresso Series', icon: '🍵', name: 'Flat White',         price: 5.00, desc: 'Velvety microfoam over a strong double ristretto. The barista\'s own drink.' },
  { tag: 'Cold Brew',       icon: '🍶', name: 'Cascara Soda',       price: 6.00, desc: 'Sparkling cascara — brewed from coffee cherry husks. Lightly sweet, deeply complex.' },
  { tag: 'Pour Over',       icon: '⚗️', name: 'Syphon Brew',        price: 9.00, desc: 'Full immersion vacuum brewing. Theatrically prepared tableside. Clarity in every sip.' },
]

const stats = [
  { num: '14',  label: 'Origins Sourced' },
  { num: '12+', label: 'Years Roasting'  },
  { num: '3',   label: 'City Locations'  },
  { num: '98%', label: 'Direct Trade'    },
]

const originDetails = [
  { name: 'Yirgacheffe',  region: 'Ethiopia · 1,900 – 2,200m', badge: 'In Season' },
  { name: 'Huila',        region: 'Colombia · 1,700 – 2,100m', badge: 'Reserve'   },
  { name: 'Mandheling',   region: 'Sumatra · 1,000 – 1,500m',  badge: 'In Season' },
  { name: 'Kenya AA',     region: 'Kenya · 1,500 – 2,100m',    badge: 'Limited'   },
]

const locations = [
  { name: 'The Roastery',  address: '12 Blackwood Lane, Downtown', hours: 'Mon–Fri 6am–7pm · Sat–Sun 7am–6pm' },
  { name: 'Eastside Bar',  address: '88 Mill Street, East Quarter', hours: 'Mon–Sun 7am–5pm' },
  { name: 'Airport Kiosk', address: 'Terminal 2, Gate C14',         hours: 'Daily 4am–10pm' },
]

// ── STATE ─────────────────────────────────────────────────────────────────────

const showAllMenu = ref(false)
const activeItem  = ref(null)
const cartToast   = ref('')
let toastTimer    = null

const displayedMenu = computed(() =>
  showAllMenu.value ? menuItems : menuItems.slice(0, 6)
)

// ── METHODS ───────────────────────────────────────────────────────────────────

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function openModal(item) {
  activeItem.value = item
  document.body.style.overflow = 'hidden'
}

function closeModal() {
  activeItem.value = null
  document.body.style.overflow = ''
}

function addToCart(item) {
  closeModal()
  clearTimeout(toastTimer)
  cartToast.value = `${item.name} added to your order ✓`
  toastTimer = setTimeout(() => { cartToast.value = '' }, 3000)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

/* ── TOKENS ── */
.app {
  --bg:         #0d0a07;
  --bg-warm:    #1a1008;
  --gold:       #c8955a;
  --gold-lt:    #d4a46e;
  --text:       #f0e6d3;
  --muted:      rgba(240,230,211,0.55);
  --dim:        rgba(240,230,211,0.35);
  --border:     rgba(240,230,211,0.10);
  --border-sm:  rgba(240,230,211,0.07);

  background: var(--bg);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  line-height: 1.7;
  overflow-x: hidden;
  min-height: 100vh;
}

/* ── NAV ── */
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 3rem;
  border-bottom: 0.5px solid var(--border);
  position: sticky;
  top: 0;
  background: rgba(13,10,7,0.95);
  backdrop-filter: blur(10px);
  z-index: 100;
}
.nav-logo {
  font-family: 'Playfair Display', serif;
  font-size: 1.4rem;
  letter-spacing: 0.02em;
  color: var(--gold);
  text-decoration: none;
}
.nav-links { display: flex; gap: 2.2rem; list-style: none; }
.nav-links a {
  color: var(--dim);
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 300;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: color 0.2s;
}
.nav-links a:hover { color: var(--gold); }

/* ── BUTTONS ── */
.btn-nav, .btn-primary {
  background: var(--gold);
  color: var(--bg);
  border: none;
  padding: 0.58rem 1.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-radius: 2px;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-nav:hover, .btn-primary:hover { background: var(--gold-lt); }
.btn-primary { padding: 0.9rem 2.2rem; font-size: 0.83rem; }

.btn-ghost {
  background: transparent;
  color: rgba(240,230,211,0.65);
  border: 0.5px solid rgba(240,230,211,0.25);
  padding: 0.9rem 2.2rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.83rem;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-ghost:hover { border-color: var(--gold); color: var(--gold); }

/* ── HERO ── */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 90vh;
  align-items: stretch;
}
.hero-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 5rem 3.5rem 5rem 3rem;
}
.eyebrow {
  font-size: 0.72rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 1.3rem;
  font-weight: 400;
}
h1 {
  font-family: 'Playfair Display', serif;
  font-size: 4.5rem;
  line-height: 1.06;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 1.6rem;
}
h1 em { font-style: italic; color: var(--gold); }
.hero-sub {
  font-size: 1rem;
  color: var(--muted);
  line-height: 1.75;
  max-width: 400px;
  margin-bottom: 2.8rem;
  font-weight: 300;
}
.cta-row { display: flex; gap: 1rem; align-items: center; }

.hero-visual {
  background: var(--bg-warm);
  border-left: 0.5px solid var(--border-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}
.hero-bg-text {
  position: absolute;
  font-family: 'Playfair Display', serif;
  font-size: 14rem;
  font-weight: 700;
  color: rgba(200,149,90,0.04);
  letter-spacing: -0.02em;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}
.cup-wrap { position: relative; z-index: 2; text-align: center; }
.steam-row { display: flex; gap: 14px; justify-content: center; margin-bottom: 6px; }
.steam-line {
  width: 2px;
  height: 44px;
  background: linear-gradient(to top, rgba(200,149,90,0.55), transparent);
  border-radius: 2px;
  animation: steamRise 2.6s ease-in-out infinite;
}
.steam-line:nth-child(2) { height: 58px; animation-delay: 0.45s; }
.steam-line:nth-child(3) { height: 36px; animation-delay: 0.9s; }
@keyframes steamRise {
  0%, 100% { transform: translateY(0) scaleX(1); opacity: 0.45; }
  50%       { transform: translateY(-14px) scaleX(1.5); opacity: 1; }
}

/* ── MARQUEE ── */
.marquee-strip {
  border-top: 0.5px solid var(--border);
  border-bottom: 0.5px solid var(--border);
  padding: 0.85rem 0;
  overflow: hidden;
}
.marquee-inner {
  display: flex;
  animation: marquee 22s linear infinite;
  white-space: nowrap;
  width: max-content;
}
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.m-item {
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--dim);
  padding: 0 2.5rem;
}
.m-dot { color: var(--gold); margin-left: 0.5rem; }

/* ── MENU ── */
.menu-section {
  padding: 7rem 3rem;
  max-width: 1160px;
  margin: 0 auto;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 3.5rem;
}
.section-label {
  font-size: 0.7rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.6rem;
}
.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.8rem;
  font-weight: 700;
  line-height: 1.1;
  color: var(--text);
}
.section-title em { font-style: italic; }

.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5px;
  background: rgba(240,230,211,0.07);
}
.menu-card {
  background: var(--bg);
  padding: 2.2rem;
  cursor: pointer;
  transition: background 0.25s;
  position: relative;
}
.menu-card:hover { background: #12100c; }
.menu-card:hover .card-arrow { opacity: 1; transform: translate(3px, -3px); }
.card-arrow {
  position: absolute;
  top: 1.5rem; right: 1.5rem;
  font-size: 0.9rem;
  color: rgba(240,230,211,0.3);
  opacity: 0;
  transition: all 0.2s;
}
.card-tag {
  font-size: 0.67rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 1rem;
}
.card-icon { font-size: 2.2rem; display: block; margin-bottom: 1rem; }
.card-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.22rem;
  color: var(--text);
  margin-bottom: 0.5rem;
}
.card-desc {
  font-size: 0.81rem;
  color: var(--muted);
  line-height: 1.65;
  font-weight: 300;
  margin-bottom: 1.2rem;
}
.card-price { font-size: 1rem; color: var(--gold); font-weight: 500; }

/* ── SPLIT ── */
.split-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-top: 0.5px solid var(--border);
  border-bottom: 0.5px solid var(--border);
}
.split-left {
  padding: 6rem 4rem 6rem 3rem;
  border-right: 0.5px solid var(--border);
}
.split-right { padding: 6rem 3rem 6rem 4rem; background: var(--bg-warm); }
.split-sub {
  font-size: 0.9rem;
  color: var(--muted);
  line-height: 1.75;
  font-weight: 300;
  max-width: 360px;
}
.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  margin-top: 3rem;
}
.stat-num {
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  color: var(--gold);
  font-weight: 700;
  line-height: 1;
  margin-bottom: 0.3rem;
}
.stat-label-sm {
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--dim);
  font-weight: 300;
}

/* ── ORIGINS ── */
.origin-list { margin-top: 2.2rem; }
.origin-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
  border-bottom: 0.5px solid rgba(240,230,211,0.08);
  cursor: pointer;
  transition: padding-left 0.2s;
}
.origin-item:hover { padding-left: 0.5rem; }
.origin-item:hover .origin-name { color: var(--gold); }
.origin-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.05rem;
  color: var(--text);
  transition: color 0.2s;
}
.origin-region { font-size: 0.75rem; color: var(--dim); letter-spacing: 0.08em; margin-top: 0.1rem; }
.origin-badge {
  font-size: 0.63rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
  border: 0.5px solid rgba(200,149,90,0.35);
  padding: 0.22rem 0.6rem;
  border-radius: 2px;
  flex-shrink: 0;
}

/* ── FIND US ── */
.find-us-section { padding: 7rem 3rem; border-bottom: 0.5px solid var(--border); }
.find-us-inner {
  max-width: 1160px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 5rem;
  align-items: start;
}
.locations-grid { display: flex; flex-direction: column; gap: 1.5px; background: rgba(240,230,211,0.07); }
.location-card {
  background: var(--bg);
  padding: 1.8rem 2rem;
  transition: background 0.2s;
}
.location-card:hover { background: #12100c; }
.loc-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  color: var(--text);
  margin-bottom: 0.3rem;
}
.loc-address { font-size: 0.83rem; color: var(--muted); margin-bottom: 0.2rem; }
.loc-hours { font-size: 0.78rem; color: var(--dim); font-weight: 300; }

/* ── FOOTER ── */
.footer {
  padding: 2.8rem 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer-logo {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  color: var(--gold);
}
.footer-links { display: flex; gap: 1.8rem; list-style: none; }
.footer-links a {
  font-size: 0.76rem;
  color: var(--dim);
  text-decoration: none;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: color 0.2s;
}
.footer-links a:hover { color: var(--gold); }
.footer-copy { font-size: 0.76rem; color: rgba(240,230,211,0.2); letter-spacing: 0.05em; }

/* ── MODAL ── */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 2rem;
}
.modal-card {
  background: #1a1008;
  border: 0.5px solid rgba(240,230,211,0.12);
  border-radius: 4px;
  padding: 2.5rem;
  max-width: 420px;
  width: 100%;
  position: relative;
}
.modal-close {
  position: absolute;
  top: 1.2rem; right: 1.2rem;
  background: transparent;
  border: none;
  color: var(--dim);
  font-size: 1rem;
  cursor: pointer;
  transition: color 0.2s;
}
.modal-close:hover { color: var(--text); }
.modal-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  color: var(--text);
  margin-bottom: 0.8rem;
}
.modal-desc { font-size: 0.88rem; color: var(--muted); line-height: 1.7; font-weight: 300; margin-bottom: 2rem; }
.modal-footer { display: flex; align-items: center; justify-content: space-between; }
.modal-price { font-family: 'Playfair Display', serif; font-size: 1.6rem; color: var(--gold); }

/* ── CART TOAST ── */
.cart-toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: var(--gold);
  color: var(--bg);
  padding: 0.75rem 2rem;
  border-radius: 2px;
  font-size: 0.83rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  z-index: 300;
  white-space: nowrap;
}

/* ── TRANSITIONS ── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-up-enter-active, .slide-up-leave-active { transition: all 0.3s ease; }
.slide-up-enter-from, .slide-up-leave-to { opacity: 0; transform: translateX(-50%) translateY(1rem); }

/* ── RESPONSIVE ── */
@media (max-width: 900px) {
  .hero, .split-section { grid-template-columns: 1fr; }
  .hero-visual { min-height: 50vh; border-left: none; border-top: 0.5px solid var(--border-sm); }
  .menu-grid { grid-template-columns: 1fr 1fr; }
  .find-us-inner { grid-template-columns: 1fr; gap: 3rem; }
  .nav-links { display: none; }
  h1 { font-size: 3rem; }
}
@media (max-width: 560px) {
  .menu-grid { grid-template-columns: 1fr; }
  .nav { padding: 1rem 1.5rem; }
  .hero-text { padding: 3rem 1.5rem; }
  .menu-section, .find-us-section { padding: 4rem 1.5rem; }
  .footer { flex-direction: column; gap: 1.5rem; text-align: center; }
}
</style>
