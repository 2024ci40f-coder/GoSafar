/* ── STATE & DATA ── */
const destinations = [
    { 
        id: 1, 
        name: 'Udaipur', 
        location: 'Rajasthan · India', 
        category: 'luxury', 
        rating: 4.9, 
        price: '₹18,500', 
        img: 'images/udaipur_palace_royal.jpg',
        tags: ['Palatial', 'Romantic'],
        duration: '4 Days • 3 Nights',
        description: 'Experience the royal grandeur of the City of Lakes with stays in heritage havelis and private boat rides.',
        itinerary: ['Day 1: Royal Welcome & City Palace Visit', 'Day 2: Lake Pichola Boat Cruise & Jagmandir', 'Day 3: Monsoon Palace Sunset & Folk Dance', 'Day 4: Sahailiyon-ki-Bari & Farewell']
    },
    { 
        id: 2, 
        name: 'Leh Ladakh', 
        location: 'Ladakh · India', 
        category: 'adventure', 
        rating: 4.9, 
        price: '₹24,000', 
        img: 'https://images.unsplash.com/photo-1581791534721-e599df4417f7?auto=format&fit=crop&q=80&w=800',
        tags: ['Himalayas', 'Biking'],
        duration: '6 Days • 5 Nights',
        description: 'A high-altitude adventure through the cold desert, featuring ancient monasteries and the crystal blue Pangong Lake.',
        itinerary: ['Day 1: Acclimatization in Leh', 'Day 2: Sham Valley & Sangam Point', 'Day 3: Nubra Valley via Khardung La', 'Day 4: Pangong Lake Exploration', 'Day 5: Thiksey Monastery', 'Day 6: Departure']
    },
    { 
        id: 3, 
        name: 'Munnar', 
        location: 'Kerala · India', 
        category: 'mountains', 
        rating: 4.8, 
        price: '₹12,000', 
        img: 'https://images.unsplash.com/photo-1626544827763-d516dce335e2?auto=format&fit=crop&q=80&w=800',
        tags: ['Tea Gardens', 'Nature'],
        duration: '3 Days • 2 Nights',
        description: 'Breathe in the fresh mountain air amidst the sprawling tea plantations and mist-covered hills of Munnar.',
        itinerary: ['Day 1: Tea Garden Walk & Museum Visit', 'Day 2: Eravikulam National Park & Dam', 'Day 3: Spice Plantation Tour & Departure']
    },
    { 
        id: 4, 
        name: 'Varanasi', 
        location: 'Uttar Pradesh · India', 
        category: 'cultural', 
        rating: 4.7, 
        price: '₹8,500', 
        img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=800',
        tags: ['Spiritual', 'Ancient'],
        duration: '3 Days • 2 Nights',
        description: 'Immerse yourself in the spiritual soul of India at the oldest living city in the world.',
        itinerary: ['Day 1: Evening Ganga Aarti & Boat Ride', 'Day 2: Kashi Vishwanath Temple & Sarnath', 'Day 3: Heritage Walk in Old Lanes & Departure']
    },
    { 
        id: 5, 
        name: 'Goa', 
        location: 'South Goa · India', 
        category: 'beaches', 
        rating: 4.8, 
        price: '₹15,000', 
        img: 'images/goa_beach_luxury.jpg',
        tags: ['Tropical', 'Nightlife'],
        duration: '4 Days • 3 Nights',
        description: 'Relax on the sun-kissed sands of South Goa, where heritage meets tropical bliss.',
        itinerary: ['Day 1: Beachside Relaxation & Sunset Dinner', 'Day 2: Old Goa Heritage Churches', 'Day 3: Spice Farm Visit & Dudhsagar Falls', 'Day 4: Morning Yoga & Departure']
    },
    { 
        id: 6, 
        name: 'Ranthambore', 
        location: 'Rajasthan · India', 
        category: 'adventure', 
        rating: 4.8, 
        price: '₹21,000', 
        img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&q=80&w=800',
        tags: ['Wildlife', 'Tiger Safari'],
        duration: '3 Days • 2 Nights',
        description: 'Wild encounters and royal history await at India’s premier tiger reserve.',
        itinerary: ['Day 1: Arrival & Fort Visit', 'Day 2: Morning & Evening Tiger Safaris', 'Day 3: Nature Walk & Departure']
    },
    { 
        id: 7, 
        name: 'Gulmarg', 
        location: 'Kashmir · India', 
        category: 'mountains', 
        rating: 4.9, 
        price: '₹19,000', 
        img: 'images/kashmir_gulmarg_snow.jpg',
        tags: ['Skiing', 'Paradise'],
        duration: '4 Days • 3 Nights',
        description: 'Ascend to the "Meadow of Flowers" for spectacular views of the snow-capped Himalayan peaks.',
        itinerary: ['Day 1: Gondola Ride & Snow Sports', 'Day 2: Strawberry Valley Heritage Hike', 'Day 3: Khilanmarg Visit', 'Day 4: Departure']
    },
    { 
        id: 8, 
        name: 'Hampi', 
        location: 'Karnataka · India', 
        category: 'cultural', 
        rating: 4.8, 
        price: '₹9,000', 
        img: 'images/hampi_ruins_sunset.jpg',
        tags: ['History', 'Architecture'],
        duration: '3 Days • 2 Nights',
        description: 'Wander through the boulder-strewn landscape and magnificent ruins of the Vijayanagara Empire.',
        itinerary: ['Day 1: Vittala Temple & Stone Chariot', 'Day 2: Virupaksha Temple & Sunset at Hemakuta Hill', 'Day 3: Royal Enclosure & Departure']
    }
];

let likedDestinations = new Set();
let isLogin = true;

/* ── DOM ELEMENTS (Safe Mapping) ── */
const el = (id) => document.getElementById(id);
const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => document.querySelectorAll(sel);

/* ── INITIALIZATION ── */
function init() {
    renderDestinations('all');
    updateIST();
    setInterval(updateIST, 1000);
    setDefaultDates();
    setupEventListeners();
}

/* ── CLOCK LOGIC ── */
function updateIST() {
    const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const timeStr = new Intl.DateTimeFormat('en-US', options).format(new Date());
    const finalStr = `${timeStr} IST`;
    const navClock = qs('#ist-clock-nav .time-display');
    const footerClock = qs('#ist-clock-footer .time-display');
    if (navClock) navClock.textContent = finalStr;
    if (footerClock) footerClock.textContent = finalStr;
}

/* ── RENDERING ── */
function renderDestinations(category) {
    const filtered = category === 'all' ? destinations : destinations.filter(d => d.category === category);
    displayCards(filtered);
}

function renderSearchResults(filtered, query) {
    const grid = el('dest-grid');
    if (!grid) return;

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem 1rem;color:var(--mist);"><h3>No results for "${query}"</h3><button class="btn btn-primary" style="margin-top:1rem;" onclick="renderDestinations('all')">Show All</button></div>`;
        return;
    }
    displayCards(filtered);
    showToast(`Found ${filtered.length} locations for "${query}"`);
}

function displayCards(data) {
    const grid = el('dest-grid');
    if (!grid) return;
    grid.innerHTML = '';
    data.forEach((dest, index) => {
        const card = document.createElement('div');
        card.className = 'destination-card fade-in-up';
        card.style.animationDelay = `${index * 0.1}s`;
        const isLiked = likedDestinations.has(dest.id);
        card.innerHTML = `
            <img src="${dest.img}" alt="${dest.name}" class="dest-img" loading="lazy">
            <span class="dest-badge">⭐ ${dest.rating}</span>
            <button class="dest-fav ${isLiked ? 'liked' : ''}">${isLiked ? '❤️' : '🤍'}</button>
            <div class="dest-overlay"><div class="dest-info"><h3>${dest.name}</h3><p>${dest.location}</p><div class="dest-price">From ${dest.price}</div></div></div>
        `;
        card.querySelector('.dest-fav').addEventListener('click', (e) => { e.stopPropagation(); toggleLike(dest.id, e.currentTarget); });
        card.addEventListener('click', () => openDestinationDetails(dest));
        grid.appendChild(card);
    });
}

function toggleLike(id, btn) {
    if (likedDestinations.has(id)) {
        likedDestinations.delete(id);
        btn.classList.remove('liked'); btn.textContent = '🤍';
        showToast('Removed from bucket list');
    } else {
        likedDestinations.add(id);
        btn.classList.add('liked'); btn.textContent = '❤️';
        showToast('Saved to bucket list! ❤️');
    }
}

/* ── EVENT LISTENERS ── */
function setupEventListeners() {
    const nav = el('main-nav');
    window.addEventListener('scroll', () => { if (nav) { if (window.scrollY > 50) nav.classList.add('scrolled'); else nav.classList.remove('scrolled'); } });

    qsa('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            qsa('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderDestinations(btn.dataset.category);
        });
    });

    const newsletter = el('newsletter-form');
    if (newsletter) newsletter.addEventListener('submit', () => { showToast("Sending your royal invite..."); });

    const search = el('main-search');
    if (search) search.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = el('dest-input').value.toLowerCase().trim();
        const filtered = destinations.filter(d => d.name.toLowerCase().includes(query) || d.location.toLowerCase().includes(query) || d.tags.some(tag => tag.toLowerCase().includes(query)));
        renderSearchResults(filtered, query);
    });

    qsa('.faq-item').forEach(item => { item.querySelector('.faq-question').addEventListener('click', () => { item.classList.toggle('active'); }); });

    const themeToggle = el('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
            localStorage.setItem('theme', next);
        });
        const saved = localStorage.getItem('theme');
        if (saved) { document.documentElement.setAttribute('data-theme', saved); themeToggle.textContent = saved === 'dark' ? '☀️' : '🌙'; }
    }

    const mobileToggle = el('mobile-toggle');
    if (mobileToggle) mobileToggle.addEventListener('click', () => { qsa('.nav-links').forEach(n => n.classList.toggle('active')); mobileToggle.classList.toggle('open'); });

    // Auth
    if (el('login-btn')) el('login-btn').addEventListener('click', () => openModal('auth-modal', true));
    if (el('signup-btn')) el('signup-btn').addEventListener('click', () => openModal('auth-modal', false));
    if (el('modal-close')) el('modal-close').addEventListener('click', () => closeModal('auth-modal'));
    if (el('auth-toggle')) el('auth-toggle').addEventListener('click', (e) => { e.preventDefault(); isLogin = !isLogin; updateAuthUI(); });
    if (el('auth-form')) el('auth-form').addEventListener('submit', (e) => { e.preventDefault(); showToast(`Namaste! Welcome.`); closeModal('auth-modal'); });

    // Booking
    qsa('.package-card .btn-terra').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.package-card');
            if (el('booking-pkg-name')) el('booking-pkg-name').textContent = card.querySelector('h3').textContent;
            if (el('booking-pkg-price')) el('booking-pkg-price').textContent = card.querySelector('.price span').textContent;
            openModal('booking-modal');
        });
    });
    if (el('booking-close')) el('booking-close').addEventListener('click', () => closeModal('booking-modal'));
    if (el('booking-form')) el('booking-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = el('pay-submit');
        if (submitBtn) { submitBtn.innerHTML = '<span class="loading-spinner"></span> Processing...'; submitBtn.disabled = true; }
        setTimeout(() => { showToast(`🎉 Shubh Safar! Booking confirmed.`); closeModal('booking-modal'); if (submitBtn) { submitBtn.innerHTML = 'Complete Payment & Book'; submitBtn.disabled = false; } el('booking-form').reset(); }, 2000);
    });

    // AI
    const aiToggle = el('ai-toggle');
    if (aiToggle) aiToggle.addEventListener('click', () => el('ai-chat-card').classList.toggle('active'));
    if (el('ai-close')) el('ai-close').addEventListener('click', () => el('ai-chat-card').classList.remove('active'));
    if (el('ai-send')) el('ai-send').addEventListener('click', handleAiChat);
    if (el('ai-input')) el('ai-input').addEventListener('keypress', (e) => { if (e.key === 'Enter') handleAiChat(); });

    const playDemo = el('play-demo');
    if (playDemo) playDemo.addEventListener('click', () => showToast("🎥 Streaming Bharat Heritage Demo..."));

    // Destination Modal Events
    if (el('dest-to-booking')) {
        el('dest-to-booking').addEventListener('click', () => {
            const destName = el('modal-dest-name').textContent;
            const destPrice = el('modal-dest-price').textContent;
            closeModal('destination-modal');
            if (el('booking-pkg-name')) el('booking-pkg-name').textContent = destName;
            if (el('booking-pkg-price')) el('booking-pkg-price').textContent = destPrice;
            openModal('booking-modal');
        });
    }
    if (el('dest-modal-close')) el('dest-modal-close').addEventListener('click', () => closeModal('destination-modal'));

    window.addEventListener('click', (e) => { if (e.target.classList.contains('modal-overlay')) { closeModal(e.target.id); } });
}

/* ── HELPERS ── */
function openModal(id, loginMode = null) {
    const modal = el(id);
    if (!modal) return;
    if (loginMode !== null) { isLogin = loginMode; updateAuthUI(); }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    const modal = el(id);
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
}

function openDestinationDetails(dest) {
    if (el('modal-dest-banner')) el('modal-dest-banner').style.backgroundImage = `url('${dest.img}')`;
    if (el('modal-dest-name')) el('modal-dest-name').textContent = dest.name;
    if (el('modal-dest-loc')) el('modal-dest-loc').textContent = dest.location;
    if (el('modal-dest-duration')) el('modal-dest-duration').textContent = dest.duration;
    if (el('modal-dest-price')) el('modal-dest-price').textContent = dest.price;
    if (el('modal-dest-desc')) el('modal-dest-desc').textContent = dest.description;
    
    const itineraryList = el('modal-dest-itinerary');
    if (itineraryList) {
        itineraryList.innerHTML = '';
        dest.itinerary.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            itineraryList.appendChild(li);
        });
    }
    openModal('destination-modal');
}

function updateAuthUI() {
    const title = el('modal-title');
    const subt = el('modal-subtitle');
    const subm = el('auth-submit');
    const toggle = el('auth-toggle');
    const nameG = el('name-group');

    if (isLogin) {
        if (title) title.innerHTML = 'Welcome back to <em>Go$afar</em>';
        if (subt) subt.textContent = 'Namaste! Log in to your account.';
        if (subm) subm.textContent = 'Log In';
        if (nameG) nameG.style.display = 'none';
        if (el('modal-toggle-text')) el('modal-toggle-text').innerHTML = `New? <a href="#" id="auth-toggle">Join Journey</a>`;
    } else {
        if (title) title.innerHTML = 'Join <em>Go$afar Bharat</em>';
        if (subt) subt.textContent = 'Start your Darshan journey today.';
        if (subm) subm.textContent = 'Create Account';
        if (nameG) nameG.style.display = 'block';
        if (el('modal-toggle-text')) el('modal-toggle-text').innerHTML = `Have an account? <a href="#" id="auth-toggle">Log In</a>`;
    }
    const newToggle = el('auth-toggle');
    if (newToggle) newToggle.addEventListener('click', (e) => { e.preventDefault(); isLogin = !isLogin; updateAuthUI(); });
}

function handleAiChat() {
    const input = el('ai-input');
    const msgs = el('ai-messages');
    if (!input || !msgs) return;

    const query = input.value.trim();
    if (!query) return;

    const append = (t, s, id) => { 
        const m = document.createElement('div'); 
        m.className = `msg ${s}-msg`; 
        if (id) m.id = id; 
        m.textContent = t; 
        msgs.appendChild(m); 
        msgs.scrollTop = msgs.scrollHeight; 
    };

    // 1. Capture and display user input
    append(query, 'user');

    // 2. Clear input
    input.value = '';

    // 3. Append 'Typing...' message
    const tid = 'ai-typing-' + Date.now();
    append('Typing...', 'ai', tid);

    // 4. Simulate network delay
    setTimeout(() => {
        const aiMsgDiv = el(tid);
        if (!aiMsgDiv) return;

        const lowerText = query.toLowerCase();
        let response = "Namaste! I'm here to help you plan your dream Bharat Darshan. Which state or city would you like to explore today?";

        // 5. Keyword Matching Logic
        if (lowerText.includes('kerala') || lowerText.includes('munnar') || lowerText.includes('south')) {
            response = "Kerala is God's Own Country! 🌴 We highly recommend our 5-day Munnar tea gardens and backwaters package. Should I show you the pricing?";
        } else if (lowerText.includes('rajasthan') || lowerText.includes('udaipur') || lowerText.includes('jaipur') || lowerText.includes('palace')) {
            response = "Rajasthan offers a truly royal experience. 🏰 We can arrange heritage stays in beautiful palaces across Udaipur and Jaipur. It is magical at sunset!";
        } else if (lowerText.includes('kashmir') || lowerText.includes('gulmarg') || lowerText.includes('snow') || lowerText.includes('north')) {
            response = "Kashmir is paradise on earth! ❄️ Staying in a heritage houseboat and skiing in Gulmarg is our top recommendation for the winter season.";
        } else if (lowerText.includes('price') || lowerText.includes('cost') || lowerText.includes('rupees') || lowerText.includes('how much')) {
            response = "Our Royal Packages start at ₹28,000, depending on the destination and duration. You can check the 'Royal Packages' section above for specific details!";
        }

        aiMsgDiv.textContent = response;
        msgs.scrollTop = msgs.scrollHeight;
    }, 1200);
}

function showToast(msg) { const t = el('toast'); if (t) { t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3000); } }
function setDefaultDates() { const fmt = d => d.toISOString().split('T')[0]; const today = new Date(); const tom = new Date(today); tom.setDate(tom.getDate() + 1); if (el('checkin')) el('checkin').value = fmt(tom); }

init();
