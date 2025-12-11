/* ===================================
   CADERNO DE BOLOS DA VÓ TEREZA
   JavaScript Logic
   =================================== */

// DOM Elements
const recipeModal = document.getElementById('recipeModal');
const lockedModal = document.getElementById('lockedModal');
const lockedRecipeName = document.getElementById('lockedRecipeName');

// Modal functions
function openRecipeModal() {
    recipeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRecipeModal() {
    recipeModal.classList.remove('active');
    document.body.style.overflow = '';
}

function openLockedModal(contentName) {
    lockedRecipeName.textContent = contentName;
    lockedModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLockedModal() {
    lockedModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeRecipeModal();
        closeLockedModal();
    }
});

// Update WhatsApp number
function updateWhatsAppNumber(number) {
    const message = encodeURIComponent("Olá! Quero liberar o acesso completo ao Caderno de Bolos da Vó Tereza.");
    const links = document.querySelectorAll('a[href*="wa.me"]');
    links.forEach(link => {
        link.href = `https://wa.me/${number}?text=${message}`;
    });
}

// Initialize subtle animations
document.addEventListener('DOMContentLoaded', () => {
    // Animate category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';

        setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + (index * 50));
    });

    // Animate bonus cards
    const bonusCards = document.querySelectorAll('.bonus-card');
    bonusCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';

        setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 400 + (index * 50));
    });
});
