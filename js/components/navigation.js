/**
 * ==========================================================================
 * MyAge 2.0
 * Navigation Component
 * Version : 1.0
 * ==========================================================================
 */

'use strict';

export class Navigation {

    constructor(options = {}) {

        this.header = document.querySelector(
            options.headerSelector || '.header'
        );

        this.toggle = document.querySelector(
            options.toggleSelector || '.nav-toggle'
        );

        this.menu = document.querySelector(
            options.menuSelector || '.nav-links'
        );

        this.links = document.querySelectorAll(
            options.linkSelector || '.nav-links a'
        );

        this.init();

    }

    /* ======================================================================
       Initialize
       ====================================================================== */

    init() {

        if (!this.menu) {
            return;
        }

        this.bindEvents();

        this.updateActiveLink();

    }

    /* ======================================================================
       Events
       ====================================================================== */

    bindEvents() {

        if (this.toggle) {

            this.toggle.addEventListener(
                'click',
                () => this.toggleMenu()
            );

        }

        this.links.forEach(link => {

            link.addEventListener(
                'click',
                () => this.closeMenu()
            );

        });

        document.addEventListener(
            'click',
            (event) => this.handleOutsideClick(event)
        );

        document.addEventListener(
            'keydown',
            (event) => {

                if (event.key === 'Escape') {
                    this.closeMenu();
                }

            }
        );

        window.addEventListener(
            'scroll',
            () => this.handleScroll()
        );

    }

    /* ======================================================================
       Mobile Menu
       ====================================================================== */

    toggleMenu() {

        this.menu.classList.toggle('active');

        if (this.toggle) {

            this.toggle.classList.toggle('active');

            this.toggle.setAttribute(
                'aria-expanded',
                this.menu.classList.contains('active')
            );

        }

    }

    closeMenu() {

        this.menu.classList.remove('active');

        if (this.toggle) {

            this.toggle.classList.remove('active');

            this.toggle.setAttribute(
                'aria-expanded',
                'false'
            );

        }

    }

    /* ======================================================================
       Outside Click
       ====================================================================== */

    handleOutsideClick(event) {

        if (!this.toggle || !this.menu) {
            return;
        }

        const insideMenu =
            this.menu.contains(event.target) ||
            this.toggle.contains(event.target);

        if (!insideMenu) {
            this.closeMenu();
        }

    }

    /* ======================================================================
       Sticky Header
       ====================================================================== */

    handleScroll() {

        if (!this.header) {
            return;
        }

        if (window.scrollY > 20) {

            this.header.classList.add('scrolled');

        } else {

            this.header.classList.remove('scrolled');

        }

    }

    /* ======================================================================
       Active Navigation
       ====================================================================== */

    updateActiveLink() {

        const currentPath = window.location.pathname;

        this.links.forEach(link => {

            const href = link.getAttribute('href');

            if (!href) {
                return;
            }

            const isActive =
                href === currentPath ||
                (href === 'index.html' &&
                 (currentPath === '/' || currentPath.endsWith('/index.html')));

            link.classList.toggle('active', isActive);

        });

    }

}