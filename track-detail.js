// ===============================
// Track Detail Page - BeatonportDJ
// ===============================

document.addEventListener('DOMContentLoaded', () => {
    initTrackDetail();
    initWaveform();
    initRelatedTracks();
    initEventListeners();
});

function initTrackDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const trackId = parseInt(urlParams.get('id')) || 1;
    const track = window.allTracksData?.find(t => t.id === trackId) || window.allTracksData?.[0];

    if (!track) return;

    // Update page
    document.title = `${track.title} - BeatonportDJ`;
    document.getElementById('trackTitle').textContent = track.title;
    document.getElementById('trackArtist').textContent = track.artist;
    document.getElementById('trackGenre').textContent = track.genre.toUpperCase();
    document.getElementById('trackBpm').textContent = track.bpm;
    document.getElementById('trackKey').textContent = track.key || 'Am';
    document.getElementById('trackDuration').textContent = track.duration || '3:45';
    document.getElementById('trackPlays').textContent = track.plays || '10K';
    document.getElementById('trackDescription').textContent = track.description || 'An amazing EDM track.';
    document.querySelector('.cover-art-large').textContent = track.cover;

    // Badge
    const badge = document.getElementById('trackBadge');
    if (track.isFree) {
        badge.textContent = 'FREE';
        badge.className = 'badge-free';
    } else {
        badge.textContent = 'PREMIUM';
        badge.className = 'badge-premium';
    }

    // Price
    const priceEl = document.getElementById('trackPrice');
    if (track.isFree) {
        priceEl.textContent = 'FREE';
        priceEl.classList.add('free');
        document.getElementById('addToCartBtn').innerHTML = '<span>⬇</span> Download Free';
    } else {
        priceEl.textContent = `$${track.price.toFixed(2)}`;
    }

    // Tags
    const tagsContainer = document.querySelector('.track-tags');
    if (track.tags && tagsContainer) {
        tagsContainer.innerHTML = track.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    }

    // Artist info
    const artist = window.allArtistsData?.find(a => a.name === track.artist);
    if (artist) {
        document.getElementById('artistAvatar').textContent = artist.avatar;
        document.getElementById('artistName').textContent = artist.name;
        document.getElementById('artistGenreDetail').textContent = artist.genre;
    }

    // Store current track
    window.currentTrackId = trackId;
    window.currentTrack = track;
}

function initWaveform() {
    const container = document.getElementById('waveformBars');
    if (!container) return;

    // Generate random waveform bars
    let bars = '';
    for (let i = 0; i < 100; i++) {
        const height = Math.random() * 80 + 20;
        bars += `<div class="waveform-bar" style="height: ${height}%"></div>`;
    }
    container.innerHTML = bars;
}

function initRelatedTracks() {
    const grid = document.getElementById('relatedTracksGrid');
    if (!grid || !window.allTracksData) return;

    const currentId = window.currentTrackId || 1;
    const related = window.allTracksData.filter(t => t.id !== currentId).slice(0, 6);

    grid.innerHTML = related.map(track => `
        <a href="track.html?id=${track.id}" class="related-track-card">
            <div class="related-track-cover">${track.cover}</div>
            <div class="related-track-info">
                <h4>${track.title}</h4>
                <p>${track.artist}</p>
                <span class="related-track-price">${track.isFree ? 'FREE' : '$' + track.price.toFixed(2)}</span>
            </div>
        </a>
    `).join('');
}

function initEventListeners() {
    // Add to cart button
    const addBtn = document.getElementById('addToCartBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            if (window.currentTrack?.isFree) {
                showNotification(`Downloading "${window.currentTrack.title}"...`);
            } else if (window.currentTrackId) {
                addToCart(window.currentTrackId);
            }
        });
    }

    // Preview button
    const previewBtn = document.getElementById('playPreviewBtn');
    if (previewBtn) {
        previewBtn.addEventListener('click', () => {
            playTrackPreview();
        });
    }

    // Auth modals
    document.getElementById('loginBtn')?.addEventListener('click', () => showAuthModal('login'));
    document.getElementById('signupBtn')?.addEventListener('click', () => showAuthModal('signup'));
    document.getElementById('modalClose')?.addEventListener('click', closeModal);
    document.getElementById('authModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'authModal') closeModal();
    });
}

let isPlaying = false;
let progressInterval;

function playTrackPreview() {
    const player = document.getElementById('audioPlayer');
    const previewBtn = document.getElementById('playPreviewBtn');
    const track = window.currentTrack;

    if (!player || !track) return;

    isPlaying = !isPlaying;

    if (isPlaying) {
        // Update player
        player.querySelector('.player-title').textContent = track.title;
        player.querySelector('.player-artist').textContent = track.artist;
        player.querySelector('.cover-placeholder').textContent = track.cover;
        player.classList.add('active');
        previewBtn.innerHTML = '<span>⏸</span> Pause';

        // Animate waveform
        animateWaveform();
        simulateProgress();
    } else {
        previewBtn.innerHTML = '<span class="play-icon">▶</span> Preview';
        clearInterval(progressInterval);
    }

    updatePlayButton();
}

function animateWaveform() {
    const bars = document.querySelectorAll('.waveform-bar');
    bars.forEach((bar, index) => {
        if (isPlaying) {
            bar.style.animation = `equalize 0.5s infinite ease-in-out alternate`;
            bar.style.animationDelay = `${index * 0.02}s`;
        } else {
            bar.style.animation = 'none';
        }
    });
}

function simulateProgress() {
    const progressFill = document.getElementById('progressFill');
    const waveformProgress = document.getElementById('waveformProgress');
    let progress = 0;

    clearInterval(progressInterval);
    progressInterval = setInterval(() => {
        if (!isPlaying) return;
        progress += 0.5;
        if (progressFill) progressFill.style.width = progress + '%';
        if (waveformProgress) waveformProgress.style.width = progress + '%';

        // Update active waveform bars
        const bars = document.querySelectorAll('.waveform-bar');
        const activeCount = Math.floor(bars.length * progress / 100);
        bars.forEach((bar, i) => {
            bar.classList.toggle('active', i < activeCount);
        });

        if (progress >= 100) {
            progress = 0;
        }
    }, 100);
}

function updatePlayButton() {
    const playIcon = document.querySelector('#playBtn .play-icon');
    const pauseIcon = document.querySelector('#playBtn .pause-icon');
    if (playIcon && pauseIcon) {
        playIcon.style.display = isPlaying ? 'none' : 'block';
        pauseIcon.style.display = isPlaying ? 'block' : 'none';
    }
}

function showAuthModal(type) {
    const modal = document.getElementById('authModal');
    const body = document.getElementById('modalBody');
    if (!modal || !body) return;

    if (type === 'login') {
        body.innerHTML = `
            <h2 class="modal-title">Welcome Back</h2>
            <form onsubmit="event.preventDefault(); showNotification('Login successful!'); closeModal();">
                <div class="form-group"><label>Email</label><input type="email" required placeholder="your@email.com"></div>
                <div class="form-group"><label>Password</label><input type="password" required placeholder="••••••••"></div>
                <button type="submit" class="btn btn-primary btn-full">Login</button>
            </form>
        `;
    } else {
        body.innerHTML = `
            <h2 class="modal-title">Create Account</h2>
            <form onsubmit="event.preventDefault(); showNotification('Account created!'); closeModal();">
                <div class="form-group"><label>Name</label><input type="text" required placeholder="Your name"></div>
                <div class="form-group"><label>Email</label><input type="email" required placeholder="your@email.com"></div>
                <div class="form-group"><label>Password</label><input type="password" required placeholder="••••••••"></div>
                <button type="submit" class="btn btn-primary btn-full">Sign Up</button>
            </form>
        `;
    }
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('authModal')?.classList.remove('active');
}

window.closeModal = closeModal;
