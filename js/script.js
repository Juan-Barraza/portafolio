// Spanish is the HTML fallback. Translate only text, preserving icons and links.
const languageToggle = document.getElementById('languageToggle');
const languageKey = 'portfolio-language';
const translations = Array.from(document.querySelectorAll('[data-en]'), element => ({
    element,
    es: element.textContent.trim(),
    en: element.dataset.en
}));

function initialLanguage() {
    try {
        const saved = localStorage.getItem(languageKey);
        if (saved === 'en' || saved === 'es') return saved;
    } catch {
        // Storage may be disabled by the browser.
    }

    const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const locale of languages) {
        const language = locale?.toLowerCase().split('-')[0];
        if (language === 'es' || language === 'en') return language;
    }
    return 'es';
}

function setLanguage(language) {
    document.documentElement.lang = language;
    translations.forEach(item => {
        item.element.textContent = item[language];
    });

    const label = language === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish';
    languageToggle.textContent = language === 'es' ? 'EN' : 'ES';
    languageToggle.title = label;
    languageToggle.setAttribute('aria-label', label);
}

setLanguage(initialLanguage());
languageToggle.addEventListener('click', () => {
    const language = document.documentElement.lang === 'es' ? 'en' : 'es';
    setLanguage(language);
    try {
        localStorage.setItem(languageKey, language);
    } catch {
        // The selection still works for the current page.
    }
});

// Custom cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
});

function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        ring.style.width = '60px';
        ring.style.height = '60px';
        ring.style.opacity = '0.8';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        ring.style.width = '40px';
        ring.style.height = '40px';
        ring.style.opacity = '0.5';
    });
});

// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Fade up on scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

const projectCards = document.querySelectorAll('.project-card');
document.querySelectorAll('[data-project-count]').forEach(counter => {
    counter.textContent = projectCards.length;
});

// Project filter
function filterProjects(cat, btn) {
    document.querySelectorAll('.projects-filter .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    projectCards.forEach(card => {
        const matches = cat === 'all' || card.dataset.category.split(' ').includes(cat);
        card.style.display = matches ? '' : 'none';
    });
}
