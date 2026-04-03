// ===============================
// BEATONPORTDJ - JavaScript
// Premium EDM Music Store
// ===============================

// Track Data
const tracksData = [
    {
        id: 1,
        title: "Neon Dreams",
        artist: "DJ Thunder",
        genre: "house",
        bpm: 128,
        price: 2.99,
        isPremium: true,
        isFree: false,
        cover: "🌃"
    },
    {
        id: 2,
        title: "Dark Matter",
        artist: "Electra",
        genre: "techno",
        bpm: 135,
        price: 3.49,
        isPremium: true,
        isFree: false,
        cover: "🌑"
    },
    {
        id: 3,
        title: "Euphoria",
        artist: "Skywave",
        genre: "trance",
        bpm: 140,
        price: 0,
        isPremium: false,
        isFree: true,
        cover: "✨"
    },
    {
        id: 4,
        title: "Bass Cannon",
        artist: "DropMaster",
        genre: "dubstep",
        bpm: 150,
        price: 2.49,
        isPremium: true,
        isFree: false,
        cover: "💥"
    },
    {
        id: 5,
        title: "Velocity",
        artist: "NeuralBeat",
        genre: "dnb",
        bpm: 174,
        price: 2.99,
        isPremium: true,
        isFree: false,
        cover: "🚀"
    },
    {
        id: 6,
        title: "Summer Nights",
        artist: "SunPhase",
        genre: "house",
        bpm: 124,
        price: 0,
        isPremium: false,
        isFree: true,
        cover: "🌅"
    },
    {
        id: 7,
        title: "Digital Love",
        artist: "CyberPulse",
        genre: "house",
        bpm: 126,
        price: 1.99,
        isPremium: true,
        isFree: false,
        cover: "💜"
    },
    {
        id: 8,
        title: "Acid Rain",
        artist: "TechnoKid",
        genre: "techno",
        bpm: 132,
        price: 2.99,
        isPremium: true,
        isFree: false,
        cover: "☔"
    },
    {
        id: 9,
        title: "Celestial",
        artist: "StarGaze",
        genre: "trance",
        bpm: 138,
        price: 3.99,
        isPremium: true,
        isFree: false,
        cover: "🌟"
    },
    {
        id: 10,
        title: "Wobble Factory",
        artist: "BassBoy",
        genre: "dubstep",
        bpm: 145,
        price: 0,
        isPremium: false,
        isFree: true,
        cover: "🏭"
    },
    {
        id: 11,
        title: "Liquid Dreams",
        artist: "FlowState",
        genre: "dnb",
        bpm: 170,
        price: 2.49,
        isPremium: true,
        isFree: false,
        cover: "💧"
    },
    {
        id: 12,
        title: "Midnight City",
        artist: "NightOwl",
        genre: "house",
        bpm: 122,
        price: 1.99,
        isPremium: true,
        isFree: false,
        cover: "🌆"
    }
];

// Artists Data
const artistsData = [
    { id: 1, name: "DJ Thunder", genre: "House", tracks: 156, avatar: "🎧" },
    { id: 2, name: "Electra", genre: "Techno", tracks: 89, avatar: "⚡" },
    { id: 3, name: "Skywave", genre: "Trance", tracks: 234, avatar: "🌊" },
    { id: 4, name: "DropMaster", genre: "Dubstep", tracks: 67, avatar: "💥" },
    { id: 5, name: "NeuralBeat", genre: "D&B", tracks: 123, avatar: "🧠" },
    { id: 6, name: "SunPhase", genre: "House", tracks: 45, avatar: "☀️" },
    { id: 7, name: "CyberPulse", genre: "Electro", tracks: 78, avatar: "🤖" },
    { id: 8, name: "TechnoKid", genre: "Techno", tracks: 198, avatar: "👾" },
    { id: 9, name: "StarGaze", genre: "Trance", tracks: 112, avatar: "⭐" },
    { id: 10, name: "BassBoy", genre: "Dubstep", tracks: 56, avatar: "🔊" }
];

// DOM Elements
const tracksGrid = document.getElementById('tracksGrid');
const artistsTrack = document.getElementById('artistsTrack');
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const volumeFill = document.getElementById('volumeFill');
const filterBtns = document.querySelectorAll('.filter-btn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const authModal = document.getElementById('authModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const navbar = document.querySelector('.navbar');

// State
let currentFilter = 'all';
let isPlaying = false;
let currentTrack = null;
let displayedTracks = 8;

// ===============================
// Initialize
// ===============================
document.addEventListener('DOMContentLoaded', () => {
    renderTracks();
    renderArtists();
    initEventListeners();
    animateStats();
    initScrollEffects();
});

// ===============================
// Render Functions
// ===============================
function renderTracks() {
    // Use shared data from cart.js if available
    const data = window.allTracksData || tracksData;
    const filteredTracks = currentFilter === 'all'
        ? data
        : data.filter(track => track.genre === currentFilter);

    const tracksToShow = filteredTracks.slice(0, displayedTracks);

    tracksGrid.innerHTML = tracksToShow.map(track => `
        <div class="track-card" data-genre="${track.genre}" data-id="${track.id}">
            <a href="track.html?id=${track.id}" class="track-cover">
                <div class="track-cover-art">${track.cover}</div>
                ${track.isPremium ? '<span class="premium-badge">PREMIUM</span>' : ''}
                ${track.isFree ? '<span class="free-badge">FREE</span>' : ''}
                <div class="track-overlay">
                    <button class="track-btn" onclick="event.preventDefault(); addToCart(${track.id})" title="Add to Cart">🛒</button>
                    <button class="track-btn play-track" onclick="event.preventDefault(); playTrack(${track.id})" title="Play">▶</button>
                    <button class="track-btn" onclick="event.preventDefault(); downloadTrack(${track.id})" title="Download">⬇</button>
                </div>
            </a>
            <div class="track-info">
                <a href="track.html?id=${track.id}" class="track-title">${track.title}</a>
                <p class="track-artist">${track.artist}</p>
                <div class="track-meta">
                    <span class="track-genre">${capitalizeFirst(track.genre)}</span>
                    <span class="track-bpm">${track.bpm} BPM</span>
                    <span class="track-price">${track.isFree ? 'FREE' : '$' + track.price.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');

    // Update load more button visibility
    if (loadMoreBtn) {
        loadMoreBtn.style.display = filteredTracks.length <= displayedTracks ? 'none' : 'inline-flex';
    }

    // Add animation
    animateTrackCards();
}

function renderArtists() {
    // Duplicate artists for infinite scroll effect
    const duplicatedArtists = [...artistsData, ...artistsData];

    artistsTrack.innerHTML = duplicatedArtists.map(artist => `
        <div class="artist-card">
            <div class="artist-avatar">${artist.avatar}</div>
            <h3 class="artist-name">${artist.name}</h3>
            <span class="artist-genre">${artist.genre}</span>
            <span class="artist-tracks">${artist.tracks} tracks</span>
        </div>
    `).join('');
}

// ===============================
// Event Listeners
// ===============================
function initEventListeners() {
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            displayedTracks = 8;
            renderTracks();
        });
    });

    // Load more
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            displayedTracks += 4;
            renderTracks();
        });
    }

    // Player controls
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', playPrevious);
    nextBtn.addEventListener('click', playNext);

    // Progress bar click
    document.querySelector('.progress-bar').addEventListener('click', (e) => {
        const rect = e.target.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width * 100;
        progressFill.style.width = percent + '%';
    });

    // Volume slider click
    document.querySelector('.volume-slider').addEventListener('click', (e) => {
        const rect = e.target.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width * 100;
        volumeFill.style.width = percent + '%';
    });

    // Auth modal
    loginBtn.addEventListener('click', () => showModal('login'));
    signupBtn.addEventListener('click', () => showModal('signup'));
    modalClose.addEventListener('click', hideModal);
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) hideModal();
    });

    // Mobile menu
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                if (mobileMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
}

// ===============================
// Player Functions
// ===============================
function playTrack(trackId) {
    const track = tracksData.find(t => t.id === trackId);
    if (!track) return;

    currentTrack = track;

    // Update player UI
    document.querySelector('.player-title').textContent = track.title;
    document.querySelector('.player-artist').textContent = track.artist;
    document.querySelector('.cover-placeholder').textContent = track.cover;

    // Show player
    audioPlayer.classList.add('active');

    // Start playing
    isPlaying = true;
    updatePlayButton();
    simulateProgress();

    // Show notification
    showNotification(`Now playing: ${track.title} by ${track.artist}`);
}

function togglePlay() {
    isPlaying = !isPlaying;
    updatePlayButton();

    if (isPlaying) {
        simulateProgress();
    }
}

function updatePlayButton() {
    const playIcon = playBtn.querySelector('.play-icon');
    const pauseIcon = playBtn.querySelector('.pause-icon');

    if (isPlaying) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
}

function playPrevious() {
    if (!currentTrack) return;
    const currentIndex = tracksData.findIndex(t => t.id === currentTrack.id);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : tracksData.length - 1;
    playTrack(tracksData[prevIndex].id);
}

function playNext() {
    if (!currentTrack) return;
    const currentIndex = tracksData.findIndex(t => t.id === currentTrack.id);
    const nextIndex = currentIndex < tracksData.length - 1 ? currentIndex + 1 : 0;
    playTrack(tracksData[nextIndex].id);
}

let progressInterval;
function simulateProgress() {
    if (progressInterval) clearInterval(progressInterval);

    let progress = 0;
    progressInterval = setInterval(() => {
        if (!isPlaying) return;

        progress += 0.5;
        progressFill.style.width = progress + '%';

        // Update time display
        const currentSeconds = Math.floor((progress / 100) * 225);
        const currentMinutes = Math.floor(currentSeconds / 60);
        const currentSecs = currentSeconds % 60;
        document.querySelector('.time-current').textContent =
            `${currentMinutes}:${currentSecs.toString().padStart(2, '0')}`;

        if (progress >= 100) {
            clearInterval(progressInterval);
            playNext();
        }
    }, 500);
}

// ===============================
// Cart & Download Functions
// ===============================
// addToCart is defined in cart.js - uses shared cart system

function downloadTrack(trackId) {
    const data = window.allTracksData || tracksData;
    const track = data.find(t => t.id === trackId);
    if (!track) return;

    if (track.isFree) {
        showNotification(`Downloading "${track.title}"... (Demo mode)`);
    } else {
        // For premium tracks, add to cart
        if (typeof window.addToCart === 'function') {
            window.addToCart(trackId);
        } else {
            showModal('signup');
            showNotification('Please sign up to download premium tracks');
        }
    }
}

// ===============================
// Modal Functions
// ===============================
function showModal(type) {
    const socialButtons = `
        <div class="social-login">
            <p class="social-divider"><span>หรือเข้าสู่ระบบด้วย</span></p>
            <div class="social-buttons">
                <button type="button" class="btn-social btn-facebook" onclick="handleSocialLogin('facebook')">
                    <span class="social-icon">📘</span>
                    <span>Facebook</span>
                </button>
                <button type="button" class="btn-social btn-google" onclick="handleSocialLogin('google')">
                    <span class="social-icon">📧</span>
                    <span>Gmail</span>
                </button>
            </div>
        </div>
    `;

    let content = '';

    if (type === 'login') {
        content = `
            <h2 class="modal-title">Welcome Back</h2>
            ${socialButtons}
            <div class="form-divider"><span>หรือใช้อีเมล</span></div>
            <form onsubmit="handleLogin(event)">
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" placeholder="your@email.com" required>
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" placeholder="••••••••" required>
                </div>
                <button type="submit" class="btn btn-primary btn-full">Login</button>
            </form>
            <p class="form-footer">
                Don't have an account? <a href="#" onclick="showModal('signup')">Sign Up</a>
            </p>
        `;
    } else {
        content = `
            <h2 class="modal-title">Create Account</h2>
            ${socialButtons}
            <div class="form-divider"><span>หรือสมัครด้วยอีเมล</span></div>
            <form onsubmit="handleSignup(event)">
                <div class="form-group">
                    <label for="name">Full Name</label>
                    <input type="text" id="name" placeholder="John Doe" required>
                </div>
                <div class="form-group">
                    <label for="signup-email">Email</label>
                    <input type="email" id="signup-email" placeholder="your@email.com" required>
                </div>
                <div class="form-group">
                    <label for="signup-password">Password</label>
                    <input type="password" id="signup-password" placeholder="••••••••" required>
                </div>
                <button type="submit" class="btn btn-primary btn-full">Create Account</button>
            </form>
            <p class="form-footer">
                Already have an account? <a href="#" onclick="showModal('login')">Login</a>
            </p>
        `;
    }

    modalBody.innerHTML = content;
    authModal.classList.add('active');
}

function hideModal() {
    authModal.classList.remove('active');
}

function handleLogin(e) {
    e.preventDefault();
    showNotification('Login successful! Welcome back.');
    hideModal();
}

function handleSignup(e) {
    e.preventDefault();
    showNotification('Account created! Welcome to BeatonportDJ.');
    hideModal();
}

function handleSocialLogin(provider) {
    const providerName = provider === 'facebook' ? 'Facebook' : 'Gmail';
    showNotification(`🔗 Connecting to ${providerName}...`);

    // Simulate social login delay
    setTimeout(() => {
        showNotification(`✅ Logged in with ${providerName} successfully!`);
        hideModal();
    }, 1500);
}

// ===============================
// Mobile Menu
// ===============================
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
}

// ===============================
// Notification System
// ===============================
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #ff0033, #cc0029);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 500;
        z-index: 3000;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        box-shadow: 0 5px 30px rgba(255, 0, 51, 0.3);
    `;

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => notification.remove(), 3000);
}

// ===============================
// Animation Functions
// ===============================
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateNumber(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => observer.observe(num));
}

function animateNumber(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        if (target >= 1000000) {
            element.textContent = Math.floor(current / 1000000) + 'M';
        } else if (target >= 1000) {
            element.textContent = Math.floor(current / 1000) + 'K';
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

function animateTrackCards() {
    const cards = document.querySelectorAll('.track-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function initScrollEffects() {
    const sections = document.querySelectorAll('.section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });

    // Add CSS for visible state
    const style = document.createElement('style');
    style.textContent = `
        .section.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// ===============================
// Utility Functions
// ===============================
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Pause artists slider on hover
document.querySelector('.artists-slider')?.addEventListener('mouseenter', () => {
    artistsTrack.style.animationPlayState = 'paused';
});

document.querySelector('.artists-slider')?.addEventListener('mouseleave', () => {
    artistsTrack.style.animationPlayState = 'running';
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;

    switch (e.code) {
        case 'Space':
            e.preventDefault();
            togglePlay();
            break;
        case 'ArrowLeft':
            playPrevious();
            break;
        case 'ArrowRight':
            playNext();
            break;
    }
});

console.log('🎧 BeatonportDJ loaded successfully!');
