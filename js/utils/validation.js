/**
 * ==========================================================================
 * MyAge 2.0
 * Validation Utilities
 * Version : 1.0
 * ==========================================================================
 */

'use strict';

/* ==========================================================================
   Generic Validation
   ========================================================================== */

/**
 * Check for null or undefined.
 */
export function isRequired(value) {
    return value !== null &&
           value !== undefined &&
           String(value).trim() !== '';
}

/**
 * Check string length.
 */
export function minLength(value, length) {
    return String(value).trim().length >= length;
}

export function maxLength(value, length) {
    return String(value).trim().length <= length;
}

/**
 * Validate number.
 */
export function isNumber(value) {

    return !Number.isNaN(Number(value));

}

export function isPositiveNumber(value) {

    return isNumber(value) &&
           Number(value) >= 0;

}

/* ==========================================================================
   Date Validation
   ========================================================================== */

/**
 * Check if value is a valid Date object.
 */
export function isValidDate(date) {

    return date instanceof Date &&
           !Number.isNaN(date.getTime());

}

/**
 * Validate a date string.
 */
export function isValidDateString(value) {

    if (!isRequired(value)) {
        return false;
    }

    return isValidDate(new Date(value));

}

/**
 * Check whether date is in the future.
 */
export function isFutureDate(date) {

    if (!isValidDate(date)) {
        return false;
    }

    return date.getTime() > Date.now();

}

/**
 * Check whether date is today or in the past.
 */
export function isPastOrToday(date) {

    if (!isValidDate(date)) {
        return false;
    }

    return date.getTime() <= Date.now();

}

/**
 * Birth date validation.
 */
export function validateBirthDate(value) {

    if (!isRequired(value)) {

        return {
            valid: false,
            message: 'Please select your date of birth.'
        };

    }

    const date = new Date(value);

    if (!isValidDate(date)) {

        return {
            valid: false,
            message: 'Please enter a valid date.'
        };

    }

    if (isFutureDate(date)) {

        return {
            valid: false,
            message: 'Birth date cannot be in the future.'
        };

    }

    return {
        valid: true,
        message: ''
    };

}

/* ==========================================================================
   Email
   ========================================================================== */

export function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

/* ==========================================================================
   URL
   ========================================================================== */

export function isValidUrl(url) {

    try {

        new URL(url);

        return true;

    } catch {

        return false;

    }

}

/* ==========================================================================
   Text Validation
   ========================================================================== */

export function containsOnlyLetters(text) {

    return /^[A-Za-z\s]+$/.test(text);

}

export function containsOnlyNumbers(text) {

    return /^\d+$/.test(text);

}

export function containsAlphaNumeric(text) {

    return /^[A-Za-z0-9\s]+$/.test(text);

}

/* ==========================================================================
   Range Validation
   ========================================================================== */

export function isBetween(value, min, max) {

    if (!isNumber(value)) {
        return false;
    }

    const number = Number(value);

    return number >= min &&
           number <= max;

}

/* ==========================================================================
   File Validation
   ========================================================================== */

export function hasAllowedExtension(fileName, extensions = []) {

    if (!isRequired(fileName)) {
        return false;
    }

    const extension =
        fileName
            .split('.')
            .pop()
            .toLowerCase();

    return extensions
        .map(ext => ext.toLowerCase())
        .includes(extension);

}

/* ==========================================================================
   Aggregate Validator
   ========================================================================== */

/**
 * Run multiple validation rules.
 *
 * Example:
 * validate(value, [
 *   v => isRequired(v),
 *   v => minLength(v, 3)
 * ]);
 */
export function validate(value, rules = []) {

    for (const rule of rules) {

        if (!rule(value)) {
            return false;
        }

    }

    return true;

}