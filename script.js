// script.js

// Sample account data
const sampleAccounts = [
    {
        id: 1,
        rank: 'RADIANT',
        price: 2499,
        level: 237,
        vp: 8450,
        collections: 73,
        knives: 47,
        description: 'Full koleksiyonlu, tüm ajanlar açık, 47 adet bıçak, 73 koleksiyon, 8450 VP bulunmaktadır.'
    },
    {
        id: 2,
        rank: 'IMMORTAL',
        price: 1899,
        level: 198,
        vp: 5230,
        collections: 45,
        knives: 23,
        description: 'Immortal 3 ranklı hesap, 45 koleksiyon, 23 bıçak, 5230 VP mevcut.'
    },
    {
        id: 3,
        rank: 'ASCENDANT',
        price: 1299,
        level: 156,
        vp: 3200,
        collections: 32,
        knives: 15,
        description: 'Ascendant 1 rank, 32 koleksiyon, 15 bıçak, 3200 VP içeriyor.'
    },
    {
        id: 4,
        rank: 'DIAMOND',
        price: 899,
        level: 134,
        vp: 2100,
        collections: 28,
        knives: 12,
        description: 'Diamond 2 ranklı hesap, 28 koleksiyon, 12 bıçak, 2100 VP bulunmakta.'
    },
    {
        id: 5,
        rank: 'PLATINUM',
        price: 599,
        level: 98,
        vp: 1500,
        collections: 18,
        knives: 8,
        description: 'Platinum 3 rank, 18 koleksiyon, 8 bıçak, 1500 VP mevcut.'
    },
    {
        id: 6,
        rank: 'GOLD',
        price: 399,
        level: 76,
        vp: 800,
        collections: 12,
        knives: 5,
        description: 'Gold 1 ranklı hesap, 12 koleksiyon, 5 bıçak, 800 VP içeriyor.'
    }
];

// DOM Elements
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const sellModal = document.getElementById('sellModal');
const accountsGrid = document.getElementById('accountsGrid');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadAccounts();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Form submissions
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('sellForm').addEventListener('submit', handleSellAccount);
}

// Modal Functions
function showLogin() {
    closeModal('registerModal');
    loginModal.style.display = 'block';
}

function showRegister() {
    closeModal('loginModal');
    registerModal.style.display = 'block';
}

function showSellForm() {
    sellModal.style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function showAccounts() {
    document.getElementById('accounts').scrollIntoView({ behavior: 'smooth' });
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Form Handlers
function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate login
    showNotification('Giriş başarılı! Hoş geldiniz.', 'success');
    closeModal('loginModal');
    
    // Update UI for logged in user
    updateUIForLoggedInUser(email);
}

function handleRegister(e) {
    e.preventDefault();
    const password = e.target.querySelector('input[type="password"]').value;
    const confirmPassword = e.target.querySelectorAll('input[type="password"]')[1].value;
    
    if (password !== confirmPassword) {
        showNotification('Şifreler eşleşmiyor!', 'error');
        return;
    }
    
    showNotification('Kayıt başarılı! Giriş yapabilirsiniz.', 'success');
    closeModal('registerModal');
    showLogin();
}

function handleSellAccount(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const accountData = {
        rank: e.target.querySelector('select').value,
        price: e.target.querySelector('input[type="number"]').value,
        level: e.target.querySelectorAll('input[type="number"]')[1].value,
        vp: e.target.querySelectorAll('input[type="number"]')[2].value,
        collections: e.target.querySelectorAll('input[type="number"]')[3].value,
        knives: e.target.querySelectorAll('input[type="number"]')[4].value,
        description: e.target.querySelector('textarea').value
    };
    
    // Validate
    if (!accountData.rank || !accountData.price) {
        showNotification('Lütfen tüm zorunlu alanları doldurun!', 'error');
        return;
    }
    
    // Simulate account creation
    showNotification('Hesap ilanınız başarıyla oluşturuldu!', 'success');
    closeModal('sellModal');
    
    // Add to accounts grid
    addAccountToGrid(accountData);
}

// Google Login Simulation
function googleLogin() {
    showNotification('Google ile giriş yapılıyor...', 'info');
    setTimeout(() => {
        showNotification('Google ile giriş başarılı!', 'success');
        closeModal('loginModal');
        closeModal('registerModal');
        updateUIForLoggedInUser('google_user');
    }, 1500);
}

// UI Updates
function updateUIForLoggedInUser(email) {
    const authButtons = document.querySelector('.auth-buttons');
    authButtons.innerHTML = `
        <div class="user-menu">
            <span>Merhaba, ${email.split('@')[0]}</span>
            <button class="btn btn-outline" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i> Çıkış
            </button>
        </div>
    `;
}

function logout() {
    const authButtons = document.querySelector('.auth-buttons');
    authButtons.innerHTML = `
        <button class="btn btn-outline" onclick="showLogin()">Giriş Yap</button>
        <button class="btn btn-primary" onclick="showRegister()">Kayıt Ol</button>
    `;
    showNotification('Çıkış başarılı!', 'success');
}

// Account Loading
function loadAccounts() {
    accountsGrid.innerHTML = '';
    sampleAccounts.forEach(account => {
        addAccountToGrid(account);
    });
}

function addAccountToGrid(account) {
    const accountCard = document.createElement('div');
    accountCard.className = 'account-card fade-in';
    accountCard.innerHTML = `
        <div class="account-header">
            <span class="account-rank">${account.rank}</span>
            <span class="account-price">₺${account.price}</span>
        </div>
        <div class="account-stats">
            <div class="stat">
                <div class="stat-value">${account.level}</div>
                <div class="stat-label">Level</div>
            </div>
            <div class="stat">
                <div class="stat-value">${account.vp}</div>
                <div class="stat-label">VP</div>
            </div>
            <div class="stat">
                <div class="stat-value">${account.collections}</div>
                <div class="stat-label">Koleksiyon</div>
            </div>
            <div class="stat">
                <div class="stat-value">${account.knives}</div>
                <div class="stat-label">Bıçak</div>
            </div>
        </div>
        <p class="account-description">${account.description}</p>
        <div class="account-actions">
            <button class="btn btn-primary btn-small" onclick="viewAccount(${account.id})">
                <i class="fas fa-eye"></i> İncele
            </button>
            <button class="btn btn-secondary btn-small" onclick="buyAccount(${account.id})">
                <i class="fas fa-shopping-cart"></i> Satın Al
            </button>
        </div>
    `;
    accountsGrid.appendChild(accountCard);
}

// Account Actions
function viewAccount(id) {
    const account = sampleAccounts.find(acc => acc.id === id);
    showNotification(`${account.rank} ranklı hesap detayları görüntüleniyor...`, 'info');
}

function buyAccount(id) {
    const account = sampleAccounts.find(acc => acc.id === id);
    if (confirm(`₺${account.price} fiyatlı ${account.rank} ranklı hesabı satın almak istiyor musunuz?`)) {
        showNotification('Satın alma işlemi başlatıldı. Yönlendiriliyorsunuz...', 'success');
    }
}

// Notifications
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = 'var(--success)';
            break;
        case 'error':
            notification.style.background = 'var(--danger)';
            break;
        case 'info':
            notification.style.background = 'var(--primary-purple)';
            break;
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'info': return 'info-circle';
        default: return 'bell';
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Filter functionality
document.addEventListener('DOMContentLoaded', function() {
    const rankFilter = document.querySelector('.filter-select');
    const priceFilter = document.querySelectorAll('.filter-select')[1];
    const searchInput = document.querySelector('.search-input');
    
    if (rankFilter) {
        rankFilter.addEventListener('change', filterAccounts);
    }
    if (priceFilter) {
        priceFilter.addEventListener('change', filterAccounts);
    }
    if (searchInput) {
        searchInput.addEventListener('input', filterAccounts);
    }
});

function filterAccounts() {
    const rankFilter = document.querySelector('.filter-select').value.toLowerCase();
    const priceFilter = document.querySelectorAll('.filter-select')[1].value;
    const searchTerm = document.querySelector('.search-input').value.toLowerCase();
    
    let filteredAccounts = sampleAccounts.filter(account => {
        const matchesRank = !rankFilter || account.rank.toLowerCase() === rankFilter;
        const matchesSearch = !searchTerm || 
            account.description.toLowerCase().includes(searchTerm) ||
            account.rank.toLowerCase().includes(searchTerm);
        
        return matchesRank && matchesSearch;
    });
    
    // Sort by price if selected
    if (priceFilter === 'asc') {
        filteredAccounts.sort((a, b) => a.price - b.price);
    } else if (priceFilter === 'desc') {
        filteredAccounts.sort((a, b) => b.price - a.price);
    }
    
    // Clear and reload grid
    accountsGrid.innerHTML = '';
    filteredAccounts.forEach(account => {
        addAccountToGrid(account);
    });
}
