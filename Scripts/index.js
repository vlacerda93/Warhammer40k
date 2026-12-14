// ====================================
// CONTROLE DE PÁGINAS DAS FACÇÕES
// ====================================
let currentPage = 0;
const totalPages = 2;

function changePage(direction) {
    const display = document.getElementById('factionsDisplay');
    currentPage += direction;

    if (currentPage < 0) currentPage = 0;
    if (currentPage >= totalPages) currentPage = totalPages - 1;

    display.style.transform = `translateX(-${currentPage * 50}%)`;
}

// ====================================
// CONTROLE DE PERSONAGENS NA SIDEBAR
// ====================================
let currentChar = 0;

function getVisibleCharCards() {
    const display = document.getElementById('charsDisplay');
    if (!display) return [];
    return Array.from(display.querySelectorAll('.char-card')).filter(
        card => !card.classList.contains('char-hidden')
    );
}

function updateCharPosition() {
    const display = document.getElementById('charsDisplay');
    if (!display) return;
    const visibleCards = getVisibleCharCards();
    const totalChars = visibleCards.length;

    if (totalChars === 0) {
        display.style.transform = 'translateY(0px)';
        updateCharCounter(0, 0);
        return;
    }

    if (currentChar < 0) currentChar = totalChars - 1;
    if (currentChar >= totalChars) currentChar = 0;

    const firstCard = visibleCards[0];
    const cardStyle = window.getComputedStyle(firstCard);
    const cardHeightWithMargin = firstCard.offsetHeight + parseInt(cardStyle.marginBottom || '0', 10);

    display.style.transform = `translateY(-${currentChar * cardHeightWithMargin}px)`;
    updateCharCounter(currentChar + 1, totalChars);
}

function updateCharCounter(current, total) {
    const counter = document.getElementById('charCounter');
    if (counter) {
        counter.textContent = total > 0 ? `${current} / ${total}` : '0 / 0';
    }
}

function changeChar(direction) {
    currentChar += direction;
    updateCharPosition();
}

function filterChars(faction) {
    const display = document.getElementById('charsDisplay');
    if (!display) return;
    const cards = display.querySelectorAll('.char-card');
    cards.forEach(card => {
        const cardFaction = card.getAttribute('data-faction');
        const show = faction === 'all' || cardFaction === faction;
        card.classList.toggle('char-hidden', !show);
    });
    currentChar = 0;
    updateCharPosition();
}

document.addEventListener('DOMContentLoaded', () => {
    updateCharPosition();
});

// CONTROLE DO ÁUDIO
function toggleAudio() {
    const audio = document.getElementById('heroAudio');
    const icon = document.querySelector('.play-icon');
    const btn = document.querySelector('.audio-btn');

    if (audio.paused) {
        audio.play()
            .then(() => {
                icon.textContent = '⏸';
                btn.style.background = 'rgba(196, 30, 58, 0.5)';
                console.log('✅ Áudio tocando!');
            })
            .catch((error) => {
                console.error('❌ Erro ao tocar áudio:', error);
            });
    } else {
        audio.pause();
        icon.textContent = '▶';
        btn.style.background = 'rgba(196, 30, 58, 0.2)';
        console.log('⏸ Áudio pausado');
    }
}

// ====================================
// SCROLL REVEAL (VISÃO 2026)
// ====================================
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
    
    // Pequeno delay para a Hero section se revelar no topo
    setTimeout(() => {
        const hero = document.getElementById('inicio');
        if (hero) hero.classList.add('active');
    }, 500);
});

// ====================================
// CONTROLE DOS CARDS DE HISTÓRIA / CODEX
// ====================================
function toggleLoreCard(cardElement) {
    if (!cardElement) return;
    cardElement.classList.toggle('expanded');
}

// ====================================
// TRANSIÇÃO DO LOGO / NOME DA MARCA
// ====================================
function toggleBrandName() {
    const brand = document.getElementById('brandLogo');
    if (!brand) return;
    if (brand.classList.contains('expanded')) {
        brand.classList.remove('expanded');
        brand.classList.add('condensed');
    } else {
        brand.classList.remove('condensed');
        brand.classList.add('expanded');
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // Transição automática: inicia mostrando WARHAMMER 40,000 BRASIL e após 2.8s condensa para WH40K BRASIL com a bandeira
    setTimeout(() => {
        const brand = document.getElementById('brandLogo');
        if (brand && brand.classList.contains('expanded')) {
            brand.classList.remove('expanded');
            brand.classList.add('condensed');
        }
    }, 2800);
});