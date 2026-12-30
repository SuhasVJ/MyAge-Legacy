/**
 * ==========================================================================
 * MyAge 2.0
 * Utility Functions
 * Version : 1.0
 * ==========================================================================
 */

'use strict';

/* ==========================================================================
   Date Utilities
   ========================================================================== */

/**
 * Check if a value is a valid Date object.
 */
export function isValidDate(date) {
    return date instanceof Date && !isNaN(date.getTime());
}

/**
 * Format date using browser locale.
 */
export function formatDate(date, locale = navigator.language) {

    if (!isValidDate(date)) {
        return '';
    }

    return new Intl.DateTimeFormat(locale, {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    }).format(date);

}

/**
 * Format numbers with locale separators.
 */
export function formatNumber(value) {

    return Number(value).toLocaleString();

}

/**
 * Calculate difference in days.
 */
export function daysBetween(startDate, endDate) {

    const milliseconds = Math.abs(endDate - startDate);

    return Math.floor(milliseconds / 86400000);

}

/* ==========================================================================
   DOM Utilities
   ========================================================================== */

export function $(selector, parent = document) {
    return parent.querySelector(selector);
}

export function $$(selector, parent = document) {
    return [...parent.querySelectorAll(selector)];
}

/**
 * Create an HTML element.
 */
export function createElement(tag, className = '', text = '') {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;

}

/**
 * Remove all child nodes.
 */
export function clearElement(element) {

    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }

}

/* ==========================================================================
   Class Utilities
   ========================================================================== */

export function addClass(element, className) {

    element?.classList.add(className);

}

export function removeClass(element, className) {

    element?.classList.remove(className);

}

export function toggleClass(element, className) {

    element?.classList.toggle(className);

}

/* ==========================================================================
   String Utilities
   ========================================================================== */

/**
 * Capitalize first letter.
 */
export function capitalize(text = '') {

    if (!text) {
        return '';
    }

    return text.charAt(0).toUpperCase() + text.slice(1);

}

/**
 * Convert text to URL-friendly slug.
 */
export function slugify(text = '') {

    return text
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '');

}

/* ==========================================================================
   Number Utilities
   ========================================================================== */

/**
 * Clamp a number between min and max.
 */
export function clamp(value, min, max) {

    return Math.min(Math.max(value, min), max);

}

/**
 * Generate random integer.
 */
export function random(min, max) {

    return Math.floor(Math.random() * (max - min + 1)) + min;

}

/* ==========================================================================
   Browser Utilities
   ========================================================================== */

/**
 * Smooth scroll to an element.
 */
export function scrollToElement(selector) {

    const element = $(selector);

    if (!element) {
        return;
    }

    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

}

/**
 * Copy text to clipboard.
 */
export async function copyToClipboard(text) {

    try {

        await navigator.clipboard.writeText(text);

        return true;

    } catch {

        return false;

    }

}

/* ==========================================================================
   Debounce & Throttle
   ========================================================================== */

/**
 * Debounce function.
 */
export function debounce(callback, delay = 300) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            callback(...args);

        }, delay);

    };

}

/**
 * Throttle function.
 */
export function throttle(callback, delay = 300) {

    let waiting = false;

    return (...args) => {

        if (waiting) {
            return;
        }

        callback(...args);

        waiting = true;

        setTimeout(() => {

            waiting = false;

        }, delay);

    };

}