
/* =========================================
   NOVEX — MAIN JAVASCRIPT
   Global website functionality
========================================= */

'use strict';


/* =========================================
   DOM READY
========================================= */

document.addEventListener('DOMContentLoaded', () => {
    initializeWebsite();
});


/* =========================================
   INITIALIZE WEBSITE
========================================= */

function initializeWebsite() {
    setCurrentYear();
    initializeSmoothScrolling();
    initializeNavbarScroll();
    initializeBackToTop();

    console.log('NOVEX initialized successfully.');
}


/* =========================================
   AUTOMATIC FOOTER YEAR
========================================= */

function setCurrentYear() {
    const yearElements = document.querySelectorAll(
        '#current-year, [data-current-year]'
    );

    const currentYear = new Date().getFullYear();

    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}


/* =========================================
   SMOOTH SCROLLING
========================================= */

function initializeSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {

        link.addEventListener('click', event => {

            const targetId = link.getAttribute('href');

            // Ignore empty or placeholder links.
            if (!targetId || targetId === '#') return;

            let targetElement;

            try {
                targetElement = document.querySelector(targetId);
            } catch (error) {
                return;
            }

            // Allow normal browser behaviour if target doesn't exist.
            if (!targetElement) return;

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Close mobile navigation after selecting a section.
            const navbar = document.querySelector('.nav-links');

            if (navbar) {
                navbar.classList.remove('active');
            }

            const menuToggle = document.querySelector(
                '.mobile-menu-toggle'
            );

            if (menuToggle) {
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }

        });

    });
}


/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */

function initializeNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    const updateNavbar = () => {
        navbar.classList.toggle(
            'scrolled',
            window.scrollY > 30
        );
    };

    updateNavbar();

    window.addEventListener('scroll', updateNavbar, {
        passive: true
    });
}


/* =========================================
   BACK TO TOP
========================================= */

function initializeBackToTop() {
    const backToTopButton = document.querySelector(
        '[data-back-to-top]'
    );

    if (!backToTopButton) return;

    backToTopButton.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

    const updateButton = () => {
        backToTopButton.classList.toggle(
            'visible',
            window.scrollY > 500
        );
    };

    updateButton();

    window.addEventListener('scroll', updateButton, {
        passive: true
    });
}
