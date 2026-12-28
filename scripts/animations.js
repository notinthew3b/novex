
/* =========================================
   NOVEX — ANIMATIONS
   GSAP and ScrollTrigger effects
========================================= */

'use strict';


/* =========================================
   INITIALIZE ANIMATIONS
========================================= */

document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
});


function initializeAnimations() {
    // Respect accessibility preferences
    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
        document.querySelectorAll('[data-animate]').forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'none';
        });

        return;
    }

    // Check that GSAP is available
    if (typeof gsap === 'undefined') {
        console.warn('NOVEX: GSAP was not loaded.');
        return;
    }

    // Register ScrollTrigger
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    initializeHeroAnimations();
    initializeScrollAnimations();
    initializeFloatingAnimations();
}


/* =========================================
   HERO ANIMATIONS
========================================= */

function initializeHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');

    if (!heroContent) return;

    const heroElements = heroContent.querySelectorAll(
        '[data-hero-item]'
    );

    if (!heroElements.length) return;

    gsap.from(heroElements, {
        opacity: 0,
        y: 35,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'all'
    });
}


/* =========================================
   SCROLL-TRIGGERED ANIMATIONS
========================================= */

function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');

    if (!animatedElements.length) return;

    animatedElements.forEach(element => {
        const animationType = element.dataset.animate;

        const animationSettings = {
            fade: {
                opacity: 0,
                duration: 0.9
            },

            up: {
                opacity: 0,
                y: 45,
                duration: 0.9
            },

            left: {
                opacity: 0,
                x: -45,
                duration: 0.9
            },

            right: {
                opacity: 0,
                x: 45,
                duration: 0.9
            },

            scale: {
                opacity: 0,
                scale: 0.9,
                duration: 0.9
            }
        };

        const settings = animationSettings[animationType] ||
            animationSettings.up;

        // Without ScrollTrigger, reveal elements normally
        if (typeof ScrollTrigger === 'undefined') {
            gsap.from(element, {
                ...settings,
                clearProps: 'all'
            });

            return;
        }

        gsap.from(element, {
            ...settings,
            ease: 'power3.out',
            clearProps: 'all',

            scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true
            }
        });
    });
}


/* =========================================
   FLOATING ANIMATIONS
========================================= */

function initializeFloatingAnimations() {
    const floatingElements = document.querySelectorAll('[data-float]');

    floatingElements.forEach(element => {
        const distance = Number(element.dataset.float) || 12;

        gsap.to(element, {
            y: -distance,
            duration: 2.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true
        });
    });
}
