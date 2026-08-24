/**
 * Portfolio Website Scripts
 * Handles Navigation, Theme Toggle, and Language Switching
 */

// --- DOM Elements ---
const htmlEl = document.documentElement;
const bodyEl = document.body;
const hamburgerBtn = document.getElementById('hamburger-btn');
const navLinksEl = document.getElementById('nav-links');
const themeToggleBtn = document.getElementById('theme-toggle');
const langToggleBtn = document.getElementById('lang-toggle');

// --- Helper Functions ---
const closeMenu = () => {
    navLinksEl.classList.remove('active');
    hamburgerBtn.classList.remove('active');
};

const isCurrentlyEnglish = () => langToggleBtn.textContent.trim() === 'EN';

// --- Event Listeners ---

// 1. Hamburger Menu Toggle
hamburgerBtn.addEventListener('click', () => {
    navLinksEl.classList.toggle('active');
    hamburgerBtn.classList.toggle('active');
});

// 2. Close menu when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// 3. Theme Toggle (Dark/Light)
themeToggleBtn.addEventListener('click', () => {
    bodyEl.classList.toggle('light-theme');
    
    const isLightTheme = bodyEl.classList.contains('light-theme');
    themeToggleBtn.textContent = isLightTheme ? '☀️' : '🌙';
    
    closeMenu();
});

// 4. Language Toggle (Fa/En)
langToggleBtn.addEventListener('click', () => {
    const switchToEnglish = isCurrentlyEnglish();
    
    // Update HTML Attributes for RTL/LTR
    htmlEl.lang = switchToEnglish ? 'en' : 'fa';
    htmlEl.dir = switchToEnglish ? 'ltr' : 'rtl';
    
    // Update Button Text
    langToggleBtn.textContent = switchToEnglish ? 'FA' : 'EN';
    
    // Translate All Elements
    document.querySelectorAll('[data-fa]').forEach(el => {
        el.textContent = switchToEnglish ? el.dataset.en : el.dataset.fa;
    });
    
    closeMenu();
});