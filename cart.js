// ===============================
// Shopping Cart System - BeatonportDJ
// ===============================

let cart = JSON.parse(localStorage.getItem('beatonportCart')) || [];

const allTracksData = [
    { id: 1, title: "Neon Dreams", artist: "DJ Thunder", genre: "house", bpm: 128, key: "Am", duration: "3:45", plays: "12.5K", price: 2.99, isPremium: true, isFree: false, cover: "🌃", description: "A vibrant house track with pulsing synths.", tags: ["House", "Club"] },
    { id: 2, title: "Dark Matter", artist: "Electra", genre: "techno", bpm: 135, key: "Dm", duration: "5:20", plays: "8.3K", price: 3.49, isPremium: true, isFree: false, cover: "🌑", description: "Deep and dark techno with industrial elements.", tags: ["Techno", "Dark"] },
    { id: 3, title: "Euphoria", artist: "Skywave", genre: "trance", bpm: 140, key: "Fm", duration: "6:30", plays: "25.1K", price: 0, isPremium: false, isFree: true, cover: "✨", description: "Uplifting trance anthem.", tags: ["Trance", "Uplifting"] },
    { id: 4, title: "Bass Cannon", artist: "DropMaster", genre: "dubstep", bpm: 150, key: "Gm", duration: "4:15", plays: "45.2K", price: 2.49, isPremium: true, isFree: false, cover: "💥", description: "Massive dubstep banger.", tags: ["Dubstep", "Bass"] },
    { id: 5, title: "Velocity", artist: "NeuralBeat", genre: "dnb", bpm: 174, key: "Cm", duration: "5:10", plays: "18.7K", price: 2.99, isPremium: true, isFree: false, cover: "🚀", description: "High-octane drum and bass.", tags: ["D&B", "Fast"] },
    { id: 6, title: "Summer Nights", artist: "SunPhase", genre: "house", bpm: 124, key: "C", duration: "4:45", plays: "32.4K", price: 0, isPremium: false, isFree: true, cover: "🌅", description: "Feel-good house vibes.", tags: ["House", "Summer"] },
    { id: 7, title: "Digital Love", artist: "CyberPulse", genre: "house", bpm: 126, key: "Em", duration: "4:00", plays: "15.8K", price: 1.99, isPremium: true, isFree: false, cover: "💜", description: "Modern house with retro synth.", tags: ["House", "Retro"] },
    { id: 8, title: "Acid Rain", artist: "TechnoKid", genre: "techno", bpm: 132, key: "Bbm", duration: "6:15", plays: "21.3K", price: 2.99, isPremium: true, isFree: false, cover: "☔", description: "Acidic techno with 303 basslines.", tags: ["Techno", "Acid"] },
    { id: 9, title: "Celestial", artist: "StarGaze", genre: "trance", bpm: 138, key: "Ab", duration: "7:00", plays: "38.9K", price: 3.99, isPremium: true, isFree: false, cover: "🌟", description: "Epic trance odyssey.", tags: ["Trance", "Epic"] },
    { id: 10, title: "Wobble Factory", artist: "BassBoy", genre: "dubstep", bpm: 145, key: "Fm", duration: "3:50", plays: "28.6K", price: 0, isPremium: false, isFree: true, cover: "🏭", description: "Industrial dubstep.", tags: ["Dubstep", "Industrial"] },
    { id: 11, title: "Liquid Dreams", artist: "FlowState", genre: "dnb", bpm: 170, key: "Dm", duration: "5:30", plays: "14.2K", price: 2.49, isPremium: true, isFree: false, cover: "💧", description: "Smooth liquid drum and bass.", tags: ["D&B", "Liquid"] },
    { id: 12, title: "Midnight City", artist: "NightOwl", genre: "house", bpm: 122, key: "Gm", duration: "4:30", plays: "19.5K", price: 1.99, isPremium: true, isFree: false, cover: "🌆", description: "Deep house with urban vibes.", tags: ["House", "Deep"] },
    // Bass House
    { id: 13, title: "Dirty Groove", artist: "BassKing", genre: "basshouse", bpm: 128, key: "Fm", duration: "4:20", plays: "52.3K", price: 2.99, isPremium: true, isFree: false, cover: "🎸", description: "Heavy bass house with filthy drops.", tags: ["Bass House", "Dirty"] },
    { id: 14, title: "Low Rider", artist: "SubWoofer", genre: "basshouse", bpm: 126, key: "Gm", duration: "3:55", plays: "38.1K", price: 0, isPremium: false, isFree: true, cover: "🔈", description: "Classic bass house groove.", tags: ["Bass House", "Groove"] },
    { id: 15, title: "Funk Machine", artist: "GlitchBass", genre: "basshouse", bpm: 130, key: "Am", duration: "4:10", plays: "41.7K", price: 2.49, isPremium: true, isFree: false, cover: "🤖", description: "Funky bass house with robotic vibes.", tags: ["Bass House", "Funky"] },
    // Bounce
    { id: 16, title: "Jump Around", artist: "BounceKing", genre: "bounce", bpm: 150, key: "C", duration: "3:30", plays: "67.8K", price: 1.99, isPremium: true, isFree: false, cover: "🦘", description: "High energy Melbourne bounce.", tags: ["Bounce", "Melbourne"] },
    { id: 17, title: "Party Starter", artist: "DJPump", genre: "bounce", bpm: 152, key: "Dm", duration: "3:45", plays: "89.2K", price: 0, isPremium: false, isFree: true, cover: "🎉", description: "Ultimate party bounce track.", tags: ["Bounce", "Party"] },
    { id: 18, title: "Bounce Nation", artist: "TommyB", genre: "bounce", bpm: 148, key: "Em", duration: "4:00", plays: "45.6K", price: 2.49, isPremium: true, isFree: false, cover: "🔄", description: "Classic bounce anthem.", tags: ["Bounce", "Anthem"] },
    // Hip-Hop
    { id: 19, title: "Street Dreams", artist: "MC Flow", genre: "hiphop", bpm: 90, key: "Cm", duration: "3:20", plays: "125.4K", price: 2.99, isPremium: true, isFree: false, cover: "🎤", description: "Old school hip-hop vibes.", tags: ["Hip-Hop", "Classic"] },
    { id: 20, title: "Trap Life", artist: "YoungTrap", genre: "hiphop", bpm: 140, key: "Gm", duration: "2:55", plays: "234.7K", price: 3.49, isPremium: true, isFree: false, cover: "💰", description: "Hard-hitting trap beats.", tags: ["Hip-Hop", "Trap"] },
    { id: 21, title: "City Lights", artist: "UrbanKid", genre: "hiphop", bpm: 95, key: "Am", duration: "3:40", plays: "78.9K", price: 0, isPremium: false, isFree: true, cover: "🌃", description: "Chill hip-hop instrumental.", tags: ["Hip-Hop", "Chill"] },
    // R&B
    { id: 22, title: "Slow Motion", artist: "SoulSinger", genre: "rnb", bpm: 70, key: "Fm", duration: "4:15", plays: "156.3K", price: 2.99, isPremium: true, isFree: false, cover: "💋", description: "Smooth R&B vibes for late nights.", tags: ["R&B", "Smooth"] },
    { id: 23, title: "Electric Love", artist: "VelvetVoice", genre: "rnb", bpm: 85, key: "Dm", duration: "3:50", plays: "89.4K", price: 0, isPremium: false, isFree: true, cover: "💜", description: "Modern R&B with electronic touches.", tags: ["R&B", "Modern"] },
    { id: 24, title: "Midnight Serenade", artist: "JazzSoul", genre: "rnb", bpm: 75, key: "Bbm", duration: "4:30", plays: "112.8K", price: 3.49, isPremium: true, isFree: false, cover: "🌙", description: "Jazz-infused R&B masterpiece.", tags: ["R&B", "Jazz"] }
];

const allArtistsData = [
    { id: 1, name: "DJ Thunder", genre: "House", tracks: 156, avatar: "🎧" },
    { id: 2, name: "Electra", genre: "Techno", tracks: 89, avatar: "⚡" },
    { id: 3, name: "Skywave", genre: "Trance", tracks: 234, avatar: "🌊" },
    { id: 4, name: "DropMaster", genre: "Dubstep", tracks: 67, avatar: "💥" },
    { id: 5, name: "NeuralBeat", genre: "D&B", tracks: 123, avatar: "🧠" }
];

function saveCart() {
    localStorage.setItem('beatonportCart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(trackId) {
    const track = allTracksData.find(t => t.id === trackId);
    if (!track) return;
    if (cart.find(item => item.id === trackId)) {
        showNotification(`"${track.title}" is already in cart`);
        return;
    }
    if (track.isFree) {
        showNotification(`Downloading "${track.title}"...`);
        return;
    }
    cart.push({ id: track.id, title: track.title, artist: track.artist, price: track.price, cover: track.cover });
    saveCart();
    showNotification(`Added "${track.title}" to cart`);
    animateCartIcon();
}

function removeFromCart(trackId) {
    cart = cart.filter(item => item.id !== trackId);
    saveCart();
}

function getCartTotal() { return cart.reduce((total, item) => total + item.price, 0); }
function getCartCount() { return cart.length; }

function updateCartUI() {
    document.querySelectorAll('#cartCount, .cart-count').forEach(el => { if (el) el.textContent = getCartCount(); });
    const container = document.getElementById('cartItems');
    if (container) {
        if (cart.length === 0) {
            container.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty</p></div>';
        } else {
            container.innerHTML = cart.map(item => `
                <div class="cart-item"><div class="cart-item-cover">${item.cover}</div>
                <div class="cart-item-info"><div class="cart-item-title">${item.title}</div><div class="cart-item-artist">${item.artist}</div></div>
                <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">×</button></div>
            `).join('');
        }
    }
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = `$${getCartTotal().toFixed(2)}`;
}

function toggleCart() {
    document.getElementById('cartSidebar')?.classList.toggle('active');
    document.getElementById('cartOverlay')?.classList.toggle('active');
}
function closeCart() {
    document.getElementById('cartSidebar')?.classList.remove('active');
    document.getElementById('cartOverlay')?.classList.remove('active');
}
function animateCartIcon() {
    const btn = document.getElementById('cartBtn');
    if (btn) { btn.style.transform = 'scale(1.2)'; setTimeout(() => btn.style.transform = 'scale(1)', 200); }
}

function checkout() {
    if (cart.length === 0) { showNotification('Cart is empty'); return; }
    showNotification('🎉 Purchase completed! (Demo)');
    cart = []; saveCart(); closeCart();
}

function showNotification(message) {
    document.querySelector('.notification')?.remove();
    const n = document.createElement('div');
    n.className = 'notification';
    n.innerHTML = message;
    n.style.cssText = 'position:fixed;top:100px;right:20px;background:linear-gradient(135deg,#ff0033,#cc0029);color:white;padding:1rem 1.5rem;border-radius:8px;font-size:0.9rem;font-weight:500;z-index:3000;animation:slideIn 0.3s ease;box-shadow:0 5px 30px rgba(255,0,51,0.3);';
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    document.getElementById('cartBtn')?.addEventListener('click', toggleCart);
    document.getElementById('cartClose')?.addEventListener('click', closeCart);
    document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
    document.getElementById('checkoutBtn')?.addEventListener('click', checkout);
});

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.toggleCart = toggleCart;
window.checkout = checkout;
window.showNotification = showNotification;
window.allTracksData = allTracksData;
window.allArtistsData = allArtistsData;
