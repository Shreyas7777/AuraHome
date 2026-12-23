const SERVICES = [
  {
    id: 'ac-foam',
    category: 'AC & Appliances',
    image: 'imag/ac-repair.jpg',
    title: 'Foam-Jet Split AC Service',
    price: 599,
    duration: '45 mins',
    warranty: '60-Day Warranty',
    expressAvailable: true,
    videoConsult: true,
    inclusions: ['Deep coil foam-jet cleaning', 'Filter & drain tray wash', 'Cooling pressure check'],
  },
  {
    id: 'ac-gas',
    category: 'AC & Appliances',
    image: 'imag/ac-repair.jpg',
    title: 'AC Gas Refill & Leak Fix',
    price: 2499,
    duration: '75 mins',
    warranty: '90-Day Warranty',
    expressAvailable: true,
    videoConsult: true,
    inclusions: ['Nitrogen leak detection', 'Complete refrigerant refill', 'Compressor amp check'],
  },
  {
    id: 'deep-home',
    category: 'Deep Cleaning',
    image: 'imag/deep-cleaning.jpg',
    title: 'Signature 2BHK Deep Clean',
    price: 3499,
    duration: '4 hours',
    warranty: '30-Day Hygiene Guarantee',
    expressAvailable: false,
    videoConsult: false,
    inclusions: ['Eco-safe machine scrubbing', 'Kitchen degreasing', 'Bathroom descaling'],
  },
  {
    id: 'sofa-spa',
    category: 'Deep Cleaning',
    image: 'imag/deep-cleaning.jpg',
    title: '3-Seater Fabric Sofa Spa',
    price: 799,
    duration: '60 mins',
    warranty: '30-Day Stain Care',
    expressAvailable: true,
    videoConsult: false,
    inclusions: ['HEPA dry vacuuming', 'Organic foam shampooing', 'Steam sanitization'],
  },
  {
    id: 'salon-luxe',
    category: 'Salon & Spa',
    image: 'imag/salon-spa.jpg',
    title: 'Luxe Botanical Facial & Ritual',
    price: 1699,
    duration: '75 mins',
    warranty: 'Single-Use Sealed Kits',
    expressAvailable: false,
    videoConsult: false,
    inclusions: ['O3+ / Forest Essentials kit', 'Lymphatic drainage massage', 'Zero-mess cleanup'],
  },
  {
    id: 'elec-mcb',
    category: 'Electrical',
    image: 'imag/electrical.jpg',
    title: 'MCB, Fuse & Short-Circuit Fix',
    price: 349,
    duration: '30 mins',
    warranty: '60-Day Warranty',
    expressAvailable: true,
    videoConsult: true,
    inclusions: ['Thermal fault check', 'MCB replacement labor', 'Earthing safety test'],
  },
  {
    id: 'plumb-leak',
    category: 'Plumbing',
    image: 'imag/plumbing.jpg',
    title: 'Under-Sink Pipe & Tap Repair',
    price: 399,
    duration: '40 mins',
    warranty: '60-Day Warranty',
    expressAvailable: true,
    videoConsult: true,
    inclusions: ['Concealed leak inspection', 'Washer/coupling replacement', 'Pressure test'],
  },
];

const SMART_BUNDLES = [
  { id: 'addon-rust', title: 'Anti-Rust Coil Coating', price: 249, tag: 'Recommended for AC' },
  { id: 'addon-sanitize', title: 'UV-C Surface Sanitization', price: 299, tag: 'Popular Add-on' },
  { id: 'addon-drain', title: 'High-Pressure Drain Unclog', price: 199, tag: 'Prevents Leaks' },
];

const REPEAT_PROS = [
  { id: 'pro-1', name: 'Vikram Patel', initials: 'VP', specialty: 'AC & Appliances', rating: 4.96, jobs: 412, nextSlot: 'Today, 6:30 PM', serviceId: 'ac-foam' },
  { id: 'pro-2', name: 'Meera Desai', initials: 'MD', specialty: 'Salon & Spa', rating: 4.98, jobs: 289, nextSlot: 'Tomorrow, 11:00 AM', serviceId: 'salon-luxe' },
  { id: 'pro-3', name: 'Arjun Solanki', initials: 'AS', specialty: 'Electrical & Plumbing', rating: 4.91, jobs: 530, nextSlot: 'Today, 7:00 PM', serviceId: 'elec-mcb' },
];

const DAY_PASS_CHOICES = [
  { id: 'dp-elec', title: 'Master Electrician (90 mins)', price: 899, selected: true },
  { id: 'dp-plumb', title: 'Senior Plumber (90 mins)', price: 899, selected: true },
  { id: 'dp-clean', title: 'Deep Cleaning Specialist (2 hrs)', price: 899, selected: true },
  { id: 'dp-handy', title: 'Precision Handyman (90 mins)', price: 799, selected: false },
];

const AI_SAMPLES = {
  pipe: {
    issue: 'Corroded PVC P-Trap & Loose Compression Nut',
    priceRange: '₹399 – ₹650',
    parts: '1.5 inch PVC Coupling, Silicone Sealant',
    tier: 'Senior Plumbing Specialist',
    serviceId: 'plumb-leak',
  },
  ac: {
    issue: 'AC Error E4 — Outdoor Fan / Low Refrigerant Pressure',
    priceRange: '₹599 – ₹2,499',
    parts: 'R32 Refrigerant Top-up / Capacitor Check',
    tier: 'Certified HVAC Master Tech',
    serviceId: 'ac-gas',
  },
  sofa: {
    issue: 'Deep Organic Coffee/Oil Stain on Woven Upholstery',
    priceRange: '₹799 – ₹1,099',
    parts: 'Enzyme Pre-Spray + Steam Extraction',
    tier: 'Upholstery Care Specialist',
    serviceId: 'sofa-spa',
  },
};

const VAULT_RECORDS = [
  {
    id: 'INV-2026-8841',
    date: '14 Nov 2026',
    service: 'AC Gas Refill & Leak Fix',
    pro: 'Vikram Patel',
    total: 2499,
    partSerial: 'SN-R32-99204-IND',
    warrantyDays: 90,
    warrantyActive: true,
    claimed: false,
    beforeText: 'Before: 18°C weak airflow, frosted coil',
    afterText: 'After: 8.5°C optimal throw, sealed valve',
  },
  {
    id: 'INV-2026-7912',
    date: '28 Oct 2026',
    service: 'Under-Sink Pipe & Tap Repair',
    pro: 'Arjun Solanki',
    total: 498,
    partSerial: 'SN-GROHE-4410-B',
    warrantyDays: 60,
    warrantyActive: true,
    claimed: false,
    beforeText: 'Before: Active drip under kitchen sink',
    afterText: 'After: Dry brass coupling, pressure tested',
  },
];

const state = {
  activeTab: 'home',
  location: 'Gandhinagar',
  expressMode: false,
  selectedCategory: 'All',
  amcActive: false,
  repeatProBooked: false,
  customer: {
    name: '',
    phone: '',
    address: '',
  },
  cart: [
    { id: 'ac-foam', title: 'Foam-Jet Split AC Service', price: 599, qty: 1 },
  ],
  selectedDate: 'Today, 21 Dec',
  selectedSlot: '6:30 PM',
  preferences: {
    noDoorbell: true,
    petFriendly: false,
    shoeCovers: true,
  },
  activeBooking: {
    id: 'AH-9042',
    serviceSummary: 'Foam-Jet Split AC Service',
    proName: 'Vikram Patel',
    proBadge: 'GJ-18-EV-4092 · Verified Pro',
    eta: '14 mins away',
    step: 2,
    startOtp: '4829',
    endOtp: '7194',
    startVerified: false,
    endVerified: false,
  },
};

async function saveToDatabase(payload) {
  let phpResult = null;

  try {
    const response = await fetch('api.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (response.ok) {
      const text = await response.text();
      const parsed = JSON.parse(text);
      if (parsed && parsed.success) phpResult = parsed;
    }
  } catch (e) {
    // Fallback to localStorage when PHP backend is unavailable
  }

  const now = new Date().toISOString();
  const getStore = (key) => JSON.parse(localStorage.getItem(key) || '[]');
  const setStore = (key, data) => localStorage.setItem(key, JSON.stringify(data));

  if (payload.action === 'create_booking') {
    const ref = (phpResult && phpResult.booking_ref) || ('AH-' + Math.random().toString(36).substring(2, 8).toUpperCase());
    const startOtp = (phpResult && phpResult.start_otp) || String(Math.floor(1000 + Math.random() * 9000));
    const endOtp = (phpResult && phpResult.end_otp) || String(Math.floor(1000 + Math.random() * 9000));
    const bookings = getStore('aurahome_bookings');
    bookings.unshift({
      id: Date.now(),
      booking_ref: ref,
      customer_name: payload.customer_name || 'Guest User',
      customer_phone: payload.customer_phone || '',
      address: payload.address || 'Saved Home Address',
      services: payload.services || [],
      total_amount: Number(payload.total_amount || 0),
      booking_type: payload.booking_type || 'standard',
      scheduled_slot: payload.scheduled_slot || 'Next Available',
      preferences: payload.preferences || [],
      start_otp: startOtp,
      end_otp: endOtp,
      status: 'Confirmed',
      created_at: now,
    });
    setStore('aurahome_bookings', bookings);
    return phpResult || { success: true, booking_ref: ref, start_otp: startOtp, end_otp: endOtp };
  }

  if (payload.action === 'save_ai_quote') {
    const quotes = getStore('aurahome_ai_quotes');
    quotes.unshift({
      id: Date.now(),
      detected_issue: payload.detected_issue || 'General Issue',
      estimated_range: payload.estimated_range || '₹499 - ₹999',
      recommended_service: payload.recommended_service || 'Inspection',
      created_at: now,
    });
    setStore('aurahome_ai_quotes', quotes);
    return phpResult || { success: true };
  }

  if (payload.action === 'join_membership') {
    const members = getStore('aurahome_memberships');
    members.unshift({
      id: Date.now(),
      customer_name: payload.customer_name || 'Guest User',
      plan_name: payload.plan_name || 'AuraHome Black AMC',
      price: Number(payload.price || 2999),
      status: 'Active',
      joined_at: now,
    });
    setStore('aurahome_memberships', members);
    return phpResult || { success: true };
  }

  if (payload.action === 'claim_warranty') {
    const claims = getStore('aurahome_warranty_claims');
    claims.unshift({
      id: Date.now(),
      original_service: payload.original_service || 'Past Service',
      issue_note: payload.issue_note || 'Free re-visit requested',
      status: 'Pending',
      claimed_at: now,
    });
    setStore('aurahome_warranty_claims', claims);
    return phpResult || { success: true };
  }

  return phpResult || { success: true };
}

document.addEventListener('DOMContentLoaded', function () {
  switchTab('home');
  renderRepeatPros();
  renderServices();
  renderTracker();
  renderVault();
  updateCartBadge();
  refreshIcons();
});

function refreshIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}

function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.tab-section').forEach(function (sec) {
    sec.classList.add('hidden');
  });
  const target = document.getElementById('tab-' + tabId);
  if (target) {
    target.classList.remove('hidden');
  }

  document.querySelectorAll('.nav-btn').forEach(function (btn) {
    const isActive = btn.getAttribute('data-nav') === tabId;
    btn.className = isActive
      ? 'nav-btn px-4 py-2 rounded-lg text-sm font-semibold bg-white text-obsidian shadow-sm transition-all flex items-center gap-1.5'
      : 'nav-btn px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-obsidian transition-all flex items-center gap-1.5';
  });

  document.querySelectorAll('.mobile-nav-btn').forEach(function (btn) {
    const isActive = btn.getAttribute('data-mobile-nav') === tabId;
    btn.className = isActive
      ? 'mobile-nav-btn flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-semibold text-obsidian bg-gray-100'
      : 'mobile-nav-btn flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-medium text-gray-500';
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  refreshIcons();
}

function handleLocationChange(city) {
  state.location = city;
  const cityLabel = document.getElementById('express-city-label');
  const cartSub = document.getElementById('cart-location-sub');
  if (cityLabel) cityLabel.textContent = city;
  if (cartSub) cartSub.textContent = 'Service at ' + city;
  showToast('Location updated to ' + city);
}

function toggleExpressMode() {
  state.expressMode = !state.expressMode;
  const btn = document.getElementById('express-toggle-btn');
  const iconWrap = document.getElementById('express-icon-wrap');
  const track = document.getElementById('express-switch-track');
  const thumb = document.getElementById('express-switch-thumb');
  const banner = document.getElementById('express-banner');
  const heroBadge = document.getElementById('hero-badge');

  if (state.expressMode) {
    btn.classList.add('border-amber-500', 'bg-amber-50/70');
    iconWrap.className = 'flex items-center justify-center w-5 h-5 rounded-full bg-amber-500 text-white transition-colors';
    track.classList.remove('bg-gray-200');
    track.classList.add('bg-amber-500');
    thumb.classList.add('translate-x-4');
    banner.classList.remove('hidden');
    heroBadge.innerHTML = '<i data-lucide="zap" class="w-3.5 h-3.5"></i> Express 45-Min Rapid Dispatch Active';
    showToast('Express 45-Min Mode ON — showing rapid-dispatch services');
  } else {
    btn.classList.remove('border-amber-500', 'bg-amber-50/70');
    iconWrap.className = 'flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 text-gray-600 transition-colors';
    track.classList.remove('bg-amber-500');
    track.classList.add('bg-gray-200');
    thumb.classList.remove('translate-x-4');
    banner.classList.add('hidden');
    heroBadge.innerHTML = '<i data-lucide="shield-check" class="w-3.5 h-3.5"></i> Verified Pros · Upfront Pricing';
    showToast('Switched back to Standard Concierge scheduling');
  }

  renderServices();
  renderCartDrawer();
  refreshIcons();
}

function handleHomeSearch(query) {
  const box = document.getElementById('home-search-results');
  const q = query.trim().toLowerCase();
  if (!q) {
    box.classList.add('hidden');
    return;
  }

  const matches = SERVICES.filter(function (s) {
    return s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
  });

  if (matches.length === 0) {
    box.innerHTML = '<div class="p-4 text-sm text-gray-500">No matching services found. Try "AC", "Cleaning", or "Plumbing".</div>';
  } else {
    box.innerHTML = matches.map(function (s) {
      return (
        '<button type="button" onclick="selectSearchResult(\'' + s.id + '\')" class="w-full text-left px-4 py-3 hover:bg-alabaster flex items-center justify-between transition-colors">' +
          '<div>' +
            '<p class="text-sm font-semibold text-obsidian">' + s.title + '</p>' +
            '<p class="text-xs text-gray-500">' + s.category + ' · ' + s.duration + '</p>' +
          '</div>' +
          '<span class="text-sm font-bold text-obsidian">₹' + s.price + '</span>' +
        '</button>'
      );
    }).join('');
  }
  box.classList.remove('hidden');
}

function selectSearchResult(serviceId) {
  const svc = SERVICES.find(function (s) { return s.id === serviceId; });
  document.getElementById('home-search-results').classList.add('hidden');
  if (svc) {
    filterAndGoToServices(svc.category);
  }
}

function executeHomeSearch() {
  const q = document.getElementById('home-search-input').value.trim().toLowerCase();
  document.getElementById('home-search-results').classList.add('hidden');
  if (!q) {
    switchTab('services');
    return;
  }
  const match = SERVICES.find(function (s) {
    return s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
  });
  filterAndGoToServices(match ? match.category : 'All');
}

function filterAndGoToServices(category) {
  state.selectedCategory = category;
  renderServices();
  switchTab('services');
}

function renderRepeatPros() {
  const container = document.getElementById('repeat-pros-strip');
  container.innerHTML = REPEAT_PROS.map(function (pro) {
    return (
      '<div class="min-w-[270px] sm:min-w-[300px] bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-obsidian transition-colors">' +
        '<div class="flex items-center gap-3.5">' +
          '<div class="w-12 h-12 rounded-full bg-obsidian text-gold-light flex items-center justify-center font-serif font-bold text-base shrink-0">' + pro.initials + '</div>' +
          '<div>' +
            '<h3 class="font-semibold text-obsidian text-sm">' + pro.name + '</h3>' +
            '<p class="text-xs text-gray-500">' + pro.specialty + '</p>' +
            '<p class="text-xs text-obsidian font-medium mt-0.5">★ ' + pro.rating + ' (' + pro.jobs + ' jobs)</p>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center justify-between pt-3 border-t border-gray-100">' +
          '<span class="text-xs text-gray-500">Next: <strong class="text-obsidian">' + pro.nextSlot + '</strong></span>' +
          '<button type="button" onclick="bookRepeatPro(\'' + pro.id + '\')" class="px-3.5 py-1.5 rounded-lg bg-obsidian hover:bg-gold text-white text-xs font-semibold transition-colors">Book Again</button>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}

function bookRepeatPro(proId) {
  const pro = REPEAT_PROS.find(function (p) { return p.id === proId; });
  if (!pro) return;
  state.repeatProBooked = true;
  addToCart(pro.serviceId);
  showToast('Added service with your favorite pro: ' + pro.name);
  openCartDrawer();
}

function renderServices() {
  const categories = ['All', 'AC & Appliances', 'Deep Cleaning', 'Salon & Spa', 'Electrical', 'Plumbing'];
  const pillsEl = document.getElementById('category-pills');
  pillsEl.innerHTML = categories.map(function (cat) {
    const active = state.selectedCategory === cat;
    return (
      '<button type="button" onclick="setServiceCategory(\'' + cat + '\')" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium shrink-0 border transition-all ' +
        (active ? 'bg-obsidian text-white border-obsidian' : 'bg-white text-gray-600 border-gray-200 hover:border-obsidian') +
      '">' + cat + '</button>'
    );
  }).join('');

  let list = SERVICES.filter(function (s) {
    return state.selectedCategory === 'All' || s.category === state.selectedCategory;
  });
  if (state.expressMode) {
    list = list.filter(function (s) { return s.expressAvailable; });
  }

  const gridEl = document.getElementById('services-grid');
  if (list.length === 0) {
    gridEl.innerHTML = '<div class="col-span-full bg-white border border-gray-200 rounded-2xl p-10 text-center text-gray-500">No Express 45-Min services in this category. Turn off Express Mode to view all slots.</div>';
    return;
  }

  gridEl.innerHTML = list.map(function (svc) {
    const inCart = state.cart.find(function (c) { return c.id === svc.id; });
    const qty = inCart ? inCart.qty : 0;

    const actionControl = qty > 0
      ? '<div class="flex items-center gap-2 bg-obsidian text-white rounded-xl px-2 py-1.5">' +
          '<button type="button" onclick="updateCartQty(\'' + svc.id + '\', -1)" class="w-6 h-6 rounded-lg hover:bg-white/20 flex items-center justify-center font-bold">-</button>' +
          '<span class="text-xs font-semibold min-w-[16px] text-center">' + qty + '</span>' +
          '<button type="button" onclick="updateCartQty(\'' + svc.id + '\', 1)" class="w-6 h-6 rounded-lg hover:bg-white/20 flex items-center justify-center font-bold">+</button>' +
        '</div>'
      : '<button type="button" onclick="addToCart(\'' + svc.id + '\')" class="px-4 py-2 rounded-xl bg-obsidian hover:bg-gold text-white text-xs font-semibold transition-colors">Add to Bag</button>';

    const videoBtn = svc.videoConsult
      ? '<button type="button" onclick="openVideoConsult(\'' + svc.id + '\')" class="w-full py-2 px-3 rounded-xl border border-gray-200 hover:border-obsidian text-xs font-medium text-obsidian flex items-center justify-center gap-1.5 transition-colors">' +
          '<i data-lucide="video" class="w-3.5 h-3.5 text-gold"></i> Pre-Visit 5-Min Video Consult (₹99)' +
        '</button>'
      : '';

    return (
      '<div class="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-all">' +
        '<div>' +
          '<div class="relative h-44 bg-alabaster overflow-hidden">' +
            '<img src="' + svc.image + '" alt="' + svc.title + '" onerror="this.src=\'https://placehold.co/600x400/F3F4F6/111827?text=AuraHome\'" class="w-full h-full object-cover" />' +
            '<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-obsidian shadow-sm">' + svc.warranty + '</span>' +
            (svc.expressAvailable ? '<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-obsidian/85 text-amber-300 text-[11px] font-semibold">45-Min Ready</span>' : '') +
          '</div>' +
          '<div class="p-5 space-y-3">' +
            '<div>' +
              '<span class="text-[11px] uppercase tracking-wider text-gold font-semibold">' + svc.category + ' · ' + svc.duration + '</span>' +
              '<h3 class="font-serif text-lg font-semibold text-obsidian mt-0.5">' + svc.title + '</h3>' +
            '</div>' +
            '<ul class="space-y-1 text-xs text-gray-600">' +
              svc.inclusions.map(function (inc) {
                return '<li class="flex items-center gap-1.5"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-600 shrink-0"></i>' + inc + '</li>';
              }).join('') +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="px-5 pb-5 space-y-3">' +
          videoBtn +
          '<div class="flex items-center justify-between pt-3 border-t border-gray-100">' +
            '<div>' +
              '<span class="text-xs text-gray-400 block">Upfront Price</span>' +
              '<span class="text-lg font-bold text-obsidian">₹' + svc.price + '</span>' +
            '</div>' +
            actionControl +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }).join('');

  refreshIcons();
}

function setServiceCategory(cat) {
  state.selectedCategory = cat;
  renderServices();
}

function addToCart(serviceId) {
  const svc = SERVICES.find(function (s) { return s.id === serviceId; });
  if (!svc) return;
  const existing = state.cart.find(function (c) { return c.id === serviceId; });
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: svc.id, title: svc.title, price: svc.price, qty: 1 });
  }
  updateCartBadge();
  renderServices();
  renderCartDrawer();
  showToast('Added "' + svc.title + '" to bag');
}

function addAddonToCart(addonId) {
  const addon = SMART_BUNDLES.find(function (a) { return a.id === addonId; });
  if (!addon) return;
  const existing = state.cart.find(function (c) { return c.id === addonId; });
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: addon.id, title: addon.title, price: addon.price, qty: 1 });
  }
  updateCartBadge();
  renderCartDrawer();
  showToast('Added bundle add-on: ' + addon.title);
}

function updateCartQty(itemId, delta) {
  const idx = state.cart.findIndex(function (c) { return c.id === itemId; });
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  updateCartBadge();
  renderServices();
  renderCartDrawer();
}

function updateCartBadge() {
  const totalItems = state.cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
  document.getElementById('cart-badge').textContent = totalItems;
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cart-drawer-backdrop').classList.remove('hidden');
  document.getElementById('cart-drawer').classList.remove('translate-x-full');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer-backdrop').classList.add('hidden');
  document.getElementById('cart-drawer').classList.add('translate-x-full');
}

function selectSlot(slot) {
  state.selectedSlot = slot;
  renderCartDrawer();
}

function togglePref(key) {
  state.preferences[key] = !state.preferences[key];
  renderCartDrawer();
}

function renderCartDrawer() {
  const bodyEl = document.getElementById('cart-drawer-body');
  const footerEl = document.getElementById('cart-drawer-footer');

  if (state.cart.length === 0) {
    bodyEl.innerHTML =
      '<div class="text-center py-12 space-y-3">' +
        '<div class="w-14 h-14 rounded-2xl bg-alabaster border border-gray-200 flex items-center justify-center mx-auto text-gray-400">' +
          '<i data-lucide="shopping-bag" class="w-6 h-6"></i>' +
        '</div>' +
        '<p class="font-serif text-lg font-semibold text-obsidian">Your bag is empty</p>' +
        '<p class="text-xs text-gray-500">Explore our curated home services to begin.</p>' +
        '<button type="button" onclick="closeCartDrawer(); switchTab(\'services\');" class="px-5 py-2.5 rounded-xl bg-obsidian text-white text-xs font-semibold">Browse Services</button>' +
      '</div>';
    footerEl.innerHTML = '';
    refreshIcons();
    return;
  }

  const slots = ['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', 'Tomorrow 10:00 AM'];

  const itemsHtml = state.cart.map(function (item) {
    return (
      '<div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-alabaster border border-gray-200">' +
        '<div>' +
          '<p class="text-sm font-semibold text-obsidian">' + item.title + '</p>' +
          '<p class="text-xs text-gray-500">₹' + item.price + ' each</p>' +
        '</div>' +
        '<div class="flex items-center gap-2">' +
          '<button type="button" onclick="updateCartQty(\'' + item.id + '\', -1)" class="w-7 h-7 rounded-lg bg-white border border-gray-200 hover:border-obsidian text-xs font-bold">-</button>' +
          '<span class="text-xs font-semibold w-4 text-center">' + item.qty + '</span>' +
          '<button type="button" onclick="updateCartQty(\'' + item.id + '\', 1)" class="w-7 h-7 rounded-lg bg-white border border-gray-200 hover:border-obsidian text-xs font-bold">+</button>' +
        '</div>' +
      '</div>'
    );
  }).join('');

  const bundlesHtml = SMART_BUNDLES.map(function (b) {
    return (
      '<div class="flex items-center justify-between p-3 rounded-xl border border-gold/25 bg-gold-soft/40">' +
        '<div>' +
          '<span class="text-[10px] uppercase font-semibold text-gold">' + b.tag + '</span>' +
          '<p class="text-xs font-semibold text-obsidian">' + b.title + '</p>' +
        '</div>' +
        '<button type="button" onclick="addAddonToCart(\'' + b.id + '\')" class="px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-obsidian text-xs font-semibold text-obsidian">+ ₹' + b.price + '</button>' +
      '</div>'
    );
  }).join('');

  const slotsHtml = slots.map(function (slot) {
    const active = state.selectedSlot === slot;
    return (
      '<button type="button" onclick="selectSlot(\'' + slot + '\')" class="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ' +
        (active ? 'bg-obsidian text-white border-obsidian' : 'bg-white text-gray-600 border-gray-200 hover:border-obsidian') +
      '">' + slot + '</button>'
    );
  }).join('');

  bodyEl.innerHTML =
    '<div class="space-y-3">' + itemsHtml + '</div>' +
    '<div class="space-y-2.5 pt-2 border-t border-gray-100">' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-gray-400">Smart Bundle Builder</p>' +
      bundlesHtml +
    '</div>' +
    '<div class="space-y-2.5 pt-2 border-t border-gray-100">' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-gray-400">Select Arrival Slot (' + state.selectedDate + ')</p>' +
      '<div class="flex flex-wrap gap-2">' + slotsHtml + '</div>' +
    '</div>' +
    '<div class="space-y-2.5 pt-2 border-t border-gray-100">' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-gray-400">Contact &amp; Service Address</p>' +
      '<div class="space-y-2">' +
        '<input id="input-customer-name" type="text" value="' + state.customer.name + '" oninput="state.customer.name = this.value" placeholder="Your Full Name" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-obsidian placeholder-gray-400 focus:outline-none focus:border-obsidian" />' +
        '<input id="input-customer-phone" type="tel" value="' + state.customer.phone + '" oninput="state.customer.phone = this.value" placeholder="Phone Number (e.g. +91 98765 43210)" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-obsidian placeholder-gray-400 focus:outline-none focus:border-obsidian" />' +
        '<input id="input-customer-address" type="text" value="' + state.customer.address + '" oninput="state.customer.address = this.value" placeholder="Flat / House No., Society, ' + state.location + '" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-obsidian placeholder-gray-400 focus:outline-none focus:border-obsidian" />' +
      '</div>' +
    '</div>' +
    '<div class="space-y-2 pt-2 border-t border-gray-100">' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-gray-400">Custom Arrival Preferences</p>' +
      '<label class="flex items-center justify-between p-2.5 rounded-xl border border-gray-200 cursor-pointer">' +
        '<span class="text-xs font-medium text-obsidian">No doorbell (call on arrival)</span>' +
        '<input type="checkbox" ' + (state.preferences.noDoorbell ? 'checked' : '') + ' onchange="togglePref(\'noDoorbell\')" class="accent-obsidian w-4 h-4" />' +
      '</label>' +
      '<label class="flex items-center justify-between p-2.5 rounded-xl border border-gray-200 cursor-pointer">' +
        '<span class="text-xs font-medium text-obsidian">Pet-friendly home</span>' +
        '<input type="checkbox" ' + (state.preferences.petFriendly ? 'checked' : '') + ' onchange="togglePref(\'petFriendly\')" class="accent-obsidian w-4 h-4" />' +
      '</label>' +
      '<label class="flex items-center justify-between p-2.5 rounded-xl border border-gray-200 cursor-pointer">' +
        '<span class="text-xs font-medium text-obsidian">Bring shoe covers</span>' +
        '<input type="checkbox" ' + (state.preferences.shoeCovers ? 'checked' : '') + ' onchange="togglePref(\'shoeCovers\')" class="accent-obsidian w-4 h-4" />' +
      '</label>' +
    '</div>';

  const subtotal = state.cart.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
  const expressFee = state.expressMode ? 199 : 0;
  const amcDiscount = state.amcActive ? Math.round(subtotal * 0.15) : 0;
  const convenienceFee = state.amcActive ? 0 : 49;
  const taxes = Math.round((subtotal - amcDiscount) * 0.05);
  const grandTotal = subtotal - amcDiscount + expressFee + convenienceFee + taxes;

  footerEl.innerHTML =
    '<div class="space-y-1.5 text-xs text-gray-600 mb-4">' +
      '<div class="flex justify-between"><span>Item Subtotal</span><span>₹' + subtotal + '</span></div>' +
      (amcDiscount > 0 ? '<div class="flex justify-between text-emerald-700 font-medium"><span>AMC Black Discount (15%)</span><span>-₹' + amcDiscount + '</span></div>' : '') +
      (expressFee > 0 ? '<div class="flex justify-between text-amber-700 font-medium"><span>Express 45-Min Dispatch</span><span>₹' + expressFee + '</span></div>' : '') +
      '<div class="flex justify-between"><span>Convenience Fee</span><span>' + (convenienceFee === 0 ? '₹0 (AMC Waived)' : '₹' + convenienceFee) + '</span></div>' +
      '<div class="flex justify-between"><span>Taxes (5%)</span><span>₹' + taxes + '</span></div>' +
      '<div class="flex justify-between text-base font-bold text-obsidian pt-2 border-t border-gray-200"><span>Total Payable</span><span>₹' + grandTotal + '</span></div>' +
    '</div>' +
    '<button type="button" onclick="confirmBooking()" class="w-full py-3.5 rounded-xl bg-obsidian hover:bg-gold text-white font-semibold text-sm transition-colors shadow-sm">Confirm Booking · ₹' + grandTotal + '</button>';

  refreshIcons();
}

async function confirmBooking() {
  const subtotal = state.cart.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
  const expressFee = state.expressMode ? 199 : 0;
  const amcDiscount = state.amcActive ? Math.round(subtotal * 0.15) : 0;
  const convenienceFee = state.amcActive ? 0 : 49;
  const taxes = Math.round((subtotal - amcDiscount) * 0.05);
  const grandTotal = subtotal - amcDiscount + expressFee + convenienceFee + taxes;

  const hasDayPass = state.cart.some(function (c) { return c.id === 'day-pass-bundle'; });
  const bookingType = state.expressMode
    ? 'express'
    : hasDayPass
    ? 'day_pass'
    : state.repeatProBooked
    ? 'repeat_pro'
    : 'standard';

  const summary = state.cart.map(function (c) { return c.title; }).join(', ');

  const dbRes = await saveToDatabase({
    action: 'create_booking',
    customer_name: state.customer.name.trim() || 'Guest User',
    customer_phone: state.customer.phone.trim(),
    address: state.customer.address.trim() || ('Saved Home Address, ' + state.location),
    services: state.cart,
    total_amount: grandTotal,
    booking_type: bookingType,
    scheduled_slot: state.selectedDate + ', ' + state.selectedSlot,
    preferences: state.preferences,
  });

  const bookingRef = dbRes.success && dbRes.booking_ref
    ? dbRes.booking_ref
    : 'AH-' + Math.floor(1000 + Math.random() * 9000);
  const startOtp = dbRes.success && dbRes.start_otp
    ? dbRes.start_otp
    : String(Math.floor(1000 + Math.random() * 9000));
  const endOtp = dbRes.success && dbRes.end_otp
    ? dbRes.end_otp
    : String(Math.floor(1000 + Math.random() * 9000));

  state.activeBooking = {
    id: bookingRef,
    serviceSummary: summary,
    proName: 'Vikram Patel',
    proBadge: 'GJ-18-EV-4092 · Verified Pro',
    eta: state.expressMode ? '22 mins away (Express)' : 'Arriving at ' + state.selectedSlot,
    step: 1,
    startOtp: startOtp,
    endOtp: endOtp,
    startVerified: false,
    endVerified: false,
  };

  state.cart = [];
  state.repeatProBooked = false;
  updateCartBadge();
  renderServices();
  closeCartDrawer();
  renderTracker();
  switchTab('tracker');

  if (dbRes.success) {
    showToast('Saved to MySQL database • Ref: ' + bookingRef);
  } else {
    showToast('Booking confirmed! Ref: ' + bookingRef);
  }
}

function renderTracker() {
  const b = state.activeBooking;
  const steps = ['Confirmed', 'Pro Assigned', 'On the Way', 'Completed'];
  const container = document.getElementById('tracker-content');

  const stepsHtml = steps.map(function (label, idx) {
    const done = idx <= b.step;
    return (
      '<div class="flex items-center gap-3">' +
        '<div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ' +
          (done ? 'bg-obsidian text-white' : 'bg-gray-100 text-gray-400') +
        '">' + (done ? '✓' : (idx + 1)) + '</div>' +
        '<span class="text-sm ' + (done ? 'font-semibold text-obsidian' : 'text-gray-400') + '">' + label + '</span>' +
      '</div>'
    );
  }).join('');

  container.innerHTML =
    '<div class="lg:col-span-7 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 space-y-6">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gray-100">' +
        '<div>' +
          '<span class="text-xs font-semibold uppercase tracking-wider text-gold">Booking Ref: ' + b.id + '</span>' +
          '<h3 class="font-serif text-xl font-semibold text-obsidian mt-0.5">' + b.serviceSummary + '</h3>' +
        '</div>' +
        '<span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">' + b.eta + '</span>' +
      '</div>' +
      '<div class="relative h-44 rounded-2xl bg-alabaster border border-gray-200 flex items-center justify-center overflow-hidden">' +
        '<div class="relative flex items-center justify-center">' +
          '<div class="w-12 h-12 rounded-full bg-emerald-500/20 map-pulse absolute"></div>' +
          '<div class="w-10 h-10 rounded-full bg-obsidian text-gold-light flex items-center justify-center shadow-lg relative z-10">' +
            '<i data-lucide="navigation" class="w-4 h-4"></i>' +
          '</div>' +
        '</div>' +
        '<div class="absolute bottom-3 left-3 bg-white/95 px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-medium text-obsidian shadow-sm">' +
          b.proName + ' · ' + b.proBadge +
        '</div>' +
      '</div>' +
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">' + stepsHtml + '</div>' +
    '</div>' +
    '<div class="lg:col-span-5 space-y-4">' +
      '<div class="bg-obsidian text-white rounded-3xl p-6 border border-gray-800 space-y-4">' +
        '<div class="flex items-center justify-between">' +
          '<span class="text-xs uppercase tracking-wider text-gold-light font-semibold">Job Start OTP</span>' +
          '<span class="text-xs text-gray-400">Share on arrival</span>' +
        '</div>' +
        '<div class="text-3xl font-mono font-bold tracking-[0.35em] text-center py-3 rounded-2xl bg-white/10">' + b.startOtp + '</div>' +
        '<button type="button" onclick="verifyStartOtp()" class="w-full py-2.5 rounded-xl ' +
          (b.startVerified ? 'bg-emerald-600 text-white' : 'bg-gold hover:bg-gold-light text-white') +
          ' text-xs font-semibold transition-colors">' +
          (b.startVerified ? '✓ Start OTP Verified' : 'Verify Job Start') +
        '</button>' +
      '</div>' +
      '<div class="bg-white border border-gray-200 rounded-3xl p-6 space-y-4">' +
        '<div class="flex items-center justify-between">' +
          '<span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Job Completion OTP</span>' +
          '<span class="text-xs text-gray-400">Share after inspection</span>' +
        '</div>' +
        '<div class="text-3xl font-mono font-bold tracking-[0.35em] text-center py-3 rounded-2xl bg-alabaster border border-gray-200 text-obsidian">' + b.endOtp + '</div>' +
        '<button type="button" onclick="verifyEndOtp()" class="w-full py-2.5 rounded-xl ' +
          (b.endVerified ? 'bg-emerald-600 text-white' : 'bg-obsidian hover:bg-gray-800 text-white') +
          ' text-xs font-semibold transition-colors">' +
          (b.endVerified ? '✓ Job Completed & Warranty Activated' : 'Verify Job Completion') +
        '</button>' +
      '</div>' +
    '</div>';

  refreshIcons();
}

function simulateNextTrackerStep() {
  if (state.activeBooking.step < 3) {
    state.activeBooking.step += 1;
  } else {
    state.activeBooking.step = 0;
  }
  renderTracker();
  showToast('Tracker updated to next milestone');
}

function verifyStartOtp() {
  state.activeBooking.startVerified = true;
  if (state.activeBooking.step < 2) state.activeBooking.step = 2;
  renderTracker();
  showToast('Start OTP verified! Technician has begun work.');
}

function verifyEndOtp() {
  state.activeBooking.endVerified = true;
  state.activeBooking.step = 3;
  renderTracker();
  showToast('Completion OTP verified! Warranty saved to Service Vault.');
}

function renderVault() {
  const container = document.getElementById('vault-list');
  container.innerHTML = VAULT_RECORDS.map(function (rec) {
    const claimBtn = rec.claimed
      ? '<button type="button" disabled class="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold cursor-default">✓ Re-visit Requested</button>'
      : '<button type="button" onclick="claimWarranty(\'' + rec.id + '\')" class="px-4 py-2 rounded-xl bg-obsidian hover:bg-gold text-white text-xs font-semibold transition-colors">Claim Free Re-visit</button>';

    return (
      '<div class="bg-white border border-gray-200 rounded-3xl p-6 space-y-4">' +
        '<div class="flex flex-wrap items-start justify-between gap-3">' +
          '<div>' +
            '<div class="flex items-center gap-2">' +
              '<span class="text-xs font-semibold text-gold">' + rec.id + '</span>' +
              '<span class="text-xs text-gray-400">· ' + rec.date + '</span>' +
            '</div>' +
            '<h3 class="font-serif text-xl font-semibold text-obsidian mt-1">' + rec.service + '</h3>' +
            '<p class="text-xs text-gray-500 mt-0.5">Technician: ' + rec.pro + ' · Part Serial: <span class="font-mono text-obsidian">' + rec.partSerial + '</span></p>' +
          '</div>' +
          '<span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">' + rec.warrantyDays + '-Day Active Warranty</span>' +
        '</div>' +
        '<div class="grid sm:grid-cols-2 gap-3 text-xs">' +
          '<div class="p-3 rounded-xl bg-alabaster border border-gray-200 text-gray-600">' + rec.beforeText + '</div>' +
          '<div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/70 text-emerald-800 font-medium">' + rec.afterText + '</div>' +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">' +
          '<button type="button" onclick="openInvoiceModal(\'' + rec.id + '\')" class="text-xs font-semibold text-obsidian hover:text-gold underline">View Digital Invoice (₹' + rec.total + ')</button>' +
          claimBtn +
        '</div>' +
      '</div>'
    );
  }).join('');
}

async function claimWarranty(recId) {
  const rec = VAULT_RECORDS.find(function (r) { return r.id === recId; });
  if (!rec) return;

  const dbRes = await saveToDatabase({
    action: 'claim_warranty',
    original_service: rec.service,
    issue_note: 'Free re-visit requested under warranty for ' + recId,
  });

  rec.claimed = true;
  renderVault();

  if (dbRes.success) {
    showToast('Warranty claim saved to MySQL (#' + dbRes.claim_id + ')!');
  } else {
    showToast('Free warranty re-visit requested for ' + recId + '!');
  }
}

function openInvoiceModal(recId) {
  const rec = VAULT_RECORDS.find(function (r) { return r.id === recId; });
  if (!rec) return;
  document.getElementById('invoice-modal-body').innerHTML =
    '<div class="space-y-2">' +
      '<div class="flex justify-between"><span class="text-gray-500">Invoice ID</span><span class="font-semibold">' + rec.id + '</span></div>' +
      '<div class="flex justify-between"><span class="text-gray-500">Date</span><span>' + rec.date + '</span></div>' +
      '<div class="flex justify-between"><span class="text-gray-500">Service</span><span class="font-semibold">' + rec.service + '</span></div>' +
      '<div class="flex justify-between"><span class="text-gray-500">Technician</span><span>' + rec.pro + '</span></div>' +
      '<div class="flex justify-between"><span class="text-gray-500">Part Serial</span><span class="font-mono text-xs">' + rec.partSerial + '</span></div>' +
      '<div class="flex justify-between pt-3 border-t border-gray-200 text-base font-bold"><span>Total Paid</span><span>₹' + rec.total + '</span></div>' +
    '</div>';
  document.getElementById('invoice-modal').classList.remove('hidden');
}

async function joinAMCMembership() {
  const pill = document.getElementById('amc-status-pill');
  const btn = document.getElementById('amc-toggle-btn');

  if (!state.amcActive) {
    state.amcActive = true;
    pill.textContent = 'ACTIVE';
    pill.className = 'px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
    btn.textContent = '✓ Membership Active';

    const dbRes = await saveToDatabase({
      action: 'join_membership',
      customer_name: state.customer.name.trim() || 'Guest User',
      plan_name: 'AuraHome Black AMC',
      price: 2999,
    });

    if (dbRes.success) {
      showToast('AuraHome Black AMC saved to MySQL (#' + dbRes.membership_id + ')!');
    } else {
      showToast('AuraHome Black AMC activated! 15% off & ₹0 fees applied in Cart.');
    }
  } else {
    state.amcActive = false;
    pill.textContent = 'INACTIVE';
    pill.className = 'px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-gray-300 border border-white/20';
    btn.textContent = 'Join Membership (₹2,999)';
    showToast('AMC preview paused.');
  }

  renderCartDrawer();
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

function openAIQuoteModal(sampleKey) {
  document.getElementById('ai-quote-modal').classList.remove('hidden');
  document.getElementById('ai-scanning-box').classList.add('hidden');
  document.getElementById('ai-result-box').classList.add('hidden');
  if (sampleKey) {
    runAIDiagnosis(sampleKey);
  }
}

function handleAIFileUpload(event) {
  if (event.target.files && event.target.files.length > 0) {
    runAIDiagnosis('pipe');
  }
}

function runAIDiagnosis(key) {
  const scanBox = document.getElementById('ai-scanning-box');
  const resBox = document.getElementById('ai-result-box');
  resBox.classList.add('hidden');
  scanBox.classList.remove('hidden');

  setTimeout(async function () {
    scanBox.classList.add('hidden');
    const data = AI_SAMPLES[key] || AI_SAMPLES.pipe;
    const matchedSvc = SERVICES.find(function (s) { return s.id === data.serviceId; });

    const dbRes = await saveToDatabase({
      action: 'save_ai_quote',
      detected_issue: data.issue,
      estimated_range: data.priceRange,
      recommended_service: matchedSvc ? matchedSvc.title : data.tier,
    });

    if (dbRes.success) {
      showToast('AI Quote saved to MySQL (#' + dbRes.quote_id + ')');
    }

    resBox.innerHTML =
      '<div class="flex items-center justify-between">' +
        '<span class="text-xs font-semibold uppercase tracking-wider text-gold">AI Diagnosis Complete</span>' +
        '<span class="text-xs font-bold text-obsidian">' + data.priceRange + '</span>' +
      '</div>' +
      '<div class="space-y-2 text-xs">' +
        '<p><strong class="text-obsidian">Detected Issue:</strong> <span class="text-gray-700">' + data.issue + '</span></p>' +
        '<p><strong class="text-obsidian">Likely Parts Needed:</strong> <span class="text-gray-700">' + data.parts + '</span></p>' +
        '<p><strong class="text-obsidian">Recommended Tier:</strong> <span class="text-gray-700">' + data.tier + '</span></p>' +
      '</div>' +
      '<button type="button" onclick="addToCart(\'' + data.serviceId + '\'); closeModal(\'ai-quote-modal\'); openCartDrawer();" class="w-full py-3 rounded-xl bg-obsidian hover:bg-gray-800 text-white text-xs font-semibold transition-colors">' +
        'Add Recommended Service to Cart' +
      '</button>';
    resBox.classList.remove('hidden');
  }, 900);
}

function openDayPassModal() {
  renderDayPassOptions();
  document.getElementById('daypass-modal').classList.remove('hidden');
}

function toggleDayPassChoice(id) {
  const item = DAY_PASS_CHOICES.find(function (c) { return c.id === id; });
  if (!item) return;
  item.selected = !item.selected;
  renderDayPassOptions();
}

function renderDayPassOptions() {
  const el = document.getElementById('daypass-options');
  el.innerHTML = DAY_PASS_CHOICES.map(function (c) {
    return (
      '<label class="flex items-center justify-between p-3.5 rounded-2xl border ' +
        (c.selected ? 'border-obsidian bg-alabaster' : 'border-gray-200 bg-white') +
        ' cursor-pointer">' +
        '<div class="flex items-center gap-3">' +
          '<input type="checkbox" ' + (c.selected ? 'checked' : '') + ' onchange="toggleDayPassChoice(\'' + c.id + '\')" class="accent-obsidian w-4 h-4" />' +
          '<span class="text-sm font-medium text-obsidian">' + c.title + '</span>' +
        '</div>' +
        '<span class="text-xs font-semibold text-gray-500">₹' + c.price + '</span>' +
      '</label>'
    );
  }).join('');

  const selected = DAY_PASS_CHOICES.filter(function (c) { return c.selected; });
  const rawTotal = selected.reduce(function (s, c) { return s + c.price; }, 0);
  const discounted = Math.round(rawTotal * 0.8);
  document.getElementById('daypass-price-display').textContent = '₹' + discounted;
}

function addDayPassToCart() {
  const selected = DAY_PASS_CHOICES.filter(function (c) { return c.selected; });
  if (selected.length < 2) {
    showToast('Please select at least 2 specialists for a Day Pass.');
    return;
  }
  const rawTotal = selected.reduce(function (s, c) { return s + c.price; }, 0);
  const discounted = Math.round(rawTotal * 0.8);

  state.cart.push({
    id: 'day-pass-bundle',
    title: 'Multi-Service Day Pass (' + selected.length + ' Pros)',
    price: discounted,
    qty: 1,
  });
  updateCartBadge();
  closeModal('daypass-modal');
  openCartDrawer();
  showToast('Multi-Service Day Pass added with 20% savings!');
}

function openVideoConsult(serviceId) {
  const svc = SERVICES.find(function (s) { return s.id === serviceId; });
  document.getElementById('video-consult-service-name').textContent = svc ? ('Diagnosis for: ' + svc.title) : 'Pre-visit diagnosis';
  document.getElementById('video-consult-modal').classList.remove('hidden');
}

function startSimulatedVideoConsult() {
  closeModal('video-consult-modal');
  showToast('Connecting you to Master Tech Rajesh Kulkarni...');
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto px-4 py-3 rounded-2xl bg-obsidian text-white text-xs sm:text-sm font-medium shadow-xl border border-gray-700 flex items-center gap-2 transition-all';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(function () {
    toast.style.opacity = '0';
    setTimeout(function () {
      toast.remove();
    }, 300);
  }, 3200);
}