
/* =========================================
   NOVEX — LANDING PAGE
   Landing-page-specific functionality
========================================= */

'use strict';


/* =========================================
   INITIALIZE LANDING PAGE
========================================= */

document.addEventListener('DOMContentLoaded', () => {
    initializeLandingPage();

    console.log('NOVEX landing page initialized.');
});


function initializeLandingPage() {
    initializeActiveNavigation();
    initializeSupportForm();
    initializeMarketTicker();
}


/* =========================================
   ACTIVE NAVIGATION
========================================= */

function initializeActiveNavigation() {
    const navLinks = document.querySelectorAll(
        '.navbar a[href^="#"]'
    );

    const sections = document.querySelectorAll(
        'main section[id]'
    );

    if (!navLinks.length || !sections.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const sectionId = entry.target.id;

            navLinks.forEach(link => {
                const isActive = link.getAttribute('href') === `#${sectionId}`;

                link.classList.toggle('active', isActive);

                if (isActive) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        });
    }, {
        rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach(section => observer.observe(section));
}


/* =========================================
   SUPPORT FORM
========================================= */

function initializeSupportForm() {
    const supportForm = document.querySelector(
        '[data-support-form]'
    );

    if (!supportForm) return;

    supportForm.addEventListener('submit', event => {
        event.preventDefault();

        if (!supportForm.reportValidity()) return;

        const formData = new FormData(supportForm);

        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        console.log('Support form submission:', {
            name,
            email,
            message
        });

        showSupportMessage(
            'Thanks for reaching out! Our support team will be in touch.'
        );

        supportForm.reset();
    });
}


function showSupportMessage(message) {
    const messageElement = document.querySelector(
        '[data-support-message]'
    );

    if (!messageElement) return;

    messageElement.textContent = message;
    messageElement.classList.add('visible');
}


/* =========================================
   MARKET TICKER
========================================= */

function initializeMarketTicker() {
    const ticker = document.querySelector('[data-market-ticker]');

    if (!ticker) return;

    // Prevent the ticker from moving for visitors
    // who prefer reduced motion.
    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    ticker.classList.add('ticker-ready');
}


/* =========================================
   LANDING PAGE UTILITIES
========================================= */

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);

    if (!section) return;

    section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}
