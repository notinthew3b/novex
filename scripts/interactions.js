
/* =========================================
   NOVEX — UI INTERACTIONS
   Navigation and interactive components
========================================= */

'use strict';


/* =========================================
   INITIALIZE INTERACTIONS
========================================= */

document.addEventListener('DOMContentLoaded', () => {
    initializeMobileNavigation();
    initializeDropdowns();
    initializePasswordToggles();

    console.log('NOVEX interactions initialized.');
});


/* =========================================
   MOBILE NAVIGATION
========================================= */

function initializeMobileNavigation() {
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const navMenu = document.querySelector('[data-nav-menu]');

    if (!menuToggle || !navMenu) return;

    function openMenu() {
        navMenu.classList.add('active');
        menuToggle.classList.add('active');

        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    }

    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        isOpen ? closeMenu() : openMenu();
    });

    // Close menu after selecting a navigation link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', event => {
        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }
    });

    // Close menu with Escape key
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });

    // Close mobile menu when returning to desktop layout
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
}


/* =========================================
   DROPDOWN MENUS
========================================= */

function initializeDropdowns() {
    const dropdowns = document.querySelectorAll('[data-dropdown]');

    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('[data-dropdown-toggle]');

        if (!trigger) return;

        trigger.addEventListener('click', event => {
            event.stopPropagation();

            const isOpen = dropdown.classList.contains('active');

            // Close other dropdowns
            dropdowns.forEach(item => {
                item.classList.remove('active');

                const itemTrigger = item.querySelector('[data-dropdown-toggle]');

                if (itemTrigger) {
                    itemTrigger.setAttribute('aria-expanded', 'false');
                }
            });

            if (!isOpen) {
                dropdown.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
            } else {
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');

            const trigger = dropdown.querySelector('[data-dropdown-toggle]');

            if (trigger) {
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Close dropdowns with Escape
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');

                const trigger = dropdown.querySelector('[data-dropdown-toggle]');

                if (trigger) {
                    trigger.setAttribute('aria-expanded', 'false');
                }
            });
        }
    });
}


/* =========================================
   PASSWORD VISIBILITY TOGGLE
========================================= */

function initializePasswordToggles() {
    const toggleButtons = document.querySelectorAll('[data-password-toggle]');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const input = button
                .closest('[data-password-wrapper]')
                ?.querySelector('input');

            if (!input) return;

            const isPassword = input.type === 'password';

            input.type = isPassword ? 'text' : 'password';

            button.setAttribute(
                'aria-label',
                isPassword ? 'Hide password' : 'Show password'
            );

            button.setAttribute(
                'aria-pressed',
                String(isPassword)
            );
        });
    });
}
