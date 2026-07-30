/**
 * ==========================================================================
 * MyAge 2.0
 * Main Application
 * Version : 1.0
 * ==========================================================================
 */

'use strict';

/* ==========================================================================
   Application
   ========================================================================== */

const MyAge = {

    /* ======================================================================
       DOM Cache
       ====================================================================== */

    dom: {},

    /* ======================================================================
       Application State
       ====================================================================== */

    state: {
        initialized: false
    },

    /* ======================================================================
       Initialize Application
       ====================================================================== */

    init() {

        this.cacheDOM();

        this.bindEvents();

        this.initNavigation();

        this.initAnimations();

        this.initFAQ();

        this.state.initialized = true;

        console.log('✅ MyAge initialized');

    },

    /* ======================================================================
       Cache DOM Elements
       ====================================================================== */

    cacheDOM() {

        this.dom.header = document.querySelector('.header');

        this.dom.navToggle = document.querySelector('.nav-toggle');

        this.dom.navLinks = document.querySelector('.nav-links');

        this.dom.faqItems = document.querySelectorAll('.faq-item');

        this.dom.birthDate = document.querySelector('#birthDate');

        this.dom.calculateButton = document.querySelector('#calculateBtn');

        this.dom.result = document.querySelector('#result');

    },

    /* ======================================================================
       Event Binding
       ====================================================================== */

    bindEvents() {

        if (this.dom.calculateButton) {

            this.dom.calculateButton.addEventListener(
                'click',
                () => this.calculateAge()
            );

        }

        if (this.dom.navToggle) {

            this.dom.navToggle.addEventListener(
                'click',
                () => this.toggleNavigation()
            );

        }

    },

    /* ======================================================================
       Navigation
       ====================================================================== */

    initNavigation() {

        if (!this.dom.navToggle || !this.dom.navLinks) {
            return;
        }

    },

    toggleNavigation() {

        this.dom.navLinks.classList.toggle('active');

        this.dom.navToggle.classList.toggle('active');

    },

    /* ======================================================================
       FAQ
       ====================================================================== */

    initFAQ() {

        this.dom.faqItems.forEach(item => {

            const question = item.querySelector('.faq-question');

            if (!question) return;

            question.addEventListener('click', () => {

                item.classList.toggle('active');

            });

        });

    },

    /* ======================================================================
       Age Calculator
       ====================================================================== */

    calculateAge() {

        if (!this.dom.birthDate || !this.dom.result) {
            return;
        }

        const birthDate = this.dom.birthDate.value;

        if (!birthDate) {

            alert('Please select your date of birth.');

            return;

        }

        const birth = new Date(birthDate);

        const today = new Date();

        let years = today.getFullYear() - birth.getFullYear();

        let months = today.getMonth() - birth.getMonth();

        let days = today.getDate() - birth.getDate();

        if (days < 0) {

            months--;

            const previousMonth = new Date(
                today.getFullYear(),
                today.getMonth(),
                0
            );

            days += previousMonth.getDate();

        }

        if (months < 0) {

            years--;

            months += 12;

        }

        this.dom.result.innerHTML = `
            <h2>Your Age</h2>
            <p>${years} Years</p>
            <p>${months} Months</p>
            <p>${days} Days</p>
        `;

    },

    /* ======================================================================
       Animations
       ====================================================================== */

    initAnimations() {

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('fade-up');

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        document
            .querySelectorAll('[data-animate]')
            .forEach(element => observer.observe(element));

    }

};

/* ==========================================================================
   DOM Ready
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    MyAge.init();

});