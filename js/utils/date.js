/**
 * ==========================================================================
 * MyAge 2.0
 * Date Utilities
 * Version : 1.0
 * ==========================================================================
 */

'use strict';

/* ==========================================================================
   Validation
   ========================================================================== */

/**
 * Returns true if the supplied value is a valid Date.
 */
export function isValidDate(date) {
    return date instanceof Date && !Number.isNaN(date.getTime());
}

/**
 * Convert a string to a Date.
 */
export function parseDate(value) {

    const date = new Date(value);

    return isValidDate(date) ? date : null;

}

/* ==========================================================================
   Current Date
   ========================================================================== */

export function today() {
    return new Date();
}

/* ==========================================================================
   Formatting
   ========================================================================== */

export function formatDate(
    date,
    locale = navigator.language
) {

    if (!isValidDate(date)) {
        return '';
    }

    return new Intl.DateTimeFormat(locale, {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    }).format(date);

}

export function formatMonthDay(
    date,
    locale = navigator.language
) {

    return new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long'
    }).format(date);

}

/* ==========================================================================
   Difference
   ========================================================================== */

/**
 * Difference in complete days.
 */
export function differenceInDays(start, end) {

    const milliseconds = end.getTime() - start.getTime();

    return Math.floor(milliseconds / 86400000);

}

/**
 * Difference in complete weeks.
 */
export function differenceInWeeks(start, end) {

    return Math.floor(
        differenceInDays(start, end) / 7
    );

}

/**
 * Difference in months.
 */
export function differenceInMonths(start, end) {

    return (
        (end.getFullYear() - start.getFullYear()) * 12 +
        end.getMonth() -
        start.getMonth()
    );

}

/**
 * Difference in years.
 */
export function differenceInYears(start, end) {

    let years = end.getFullYear() - start.getFullYear();

    if (
        end.getMonth() < start.getMonth() ||
        (
            end.getMonth() === start.getMonth() &&
            end.getDate() < start.getDate()
        )
    ) {
        years--;
    }

    return years;

}

/* ==========================================================================
   Age
   ========================================================================== */

/**
 * Calculate age.
 */
export function calculateAge(birthDate) {

    const currentDate = today();

    let years =
        currentDate.getFullYear() -
        birthDate.getFullYear();

    let months =
        currentDate.getMonth() -
        birthDate.getMonth();

    let days =
        currentDate.getDate() -
        birthDate.getDate();

    if (days < 0) {

        months--;

        const previousMonth = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            0
        );

        days += previousMonth.getDate();

    }

    if (months < 0) {

        years--;

        months += 12;

    }

    const totalDays =
        differenceInDays(birthDate, currentDate);

    const totalWeeks =
        Math.floor(totalDays / 7);

    const totalMonths =
        differenceInMonths(birthDate, currentDate);

    return {

        years,
        months,
        days,

        totalDays,
        totalWeeks,
        totalMonths

    };

}

/* ==========================================================================
   Birthday
   ========================================================================== */

/**
 * Days until next birthday.
 */
export function daysUntilBirthday(birthDate) {

    const current = today();

    const nextBirthday = new Date(
        current.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    if (nextBirthday < current) {

        nextBirthday.setFullYear(
            current.getFullYear() + 1
        );

    }

    return differenceInDays(current, nextBirthday);

}

/**
 * Is today the birthday?
 */
export function isBirthdayToday(birthDate) {

    const current = today();

    return (
        current.getDate() === birthDate.getDate() &&
        current.getMonth() === birthDate.getMonth()
    );

}

/* ==========================================================================
   Miscellaneous
   ========================================================================== */

/**
 * Leap year.
 */
export function isLeapYear(year) {

    return (
        year % 400 === 0 ||
        (year % 4 === 0 && year % 100 !== 0)
    );

}

/**
 * Number of leap years lived.
 */
export function leapYearsLived(birthDate) {

    const currentYear = today().getFullYear();

    let count = 0;

    for (
        let year = birthDate.getFullYear();
        year <= currentYear;
        year++
    ) {

        if (isLeapYear(year)) {
            count++;
        }

    }

    return count;

}

/**
 * Day name.
 */
export function dayName(
    date,
    locale = navigator.language
) {

    return new Intl.DateTimeFormat(locale, {
        weekday: 'long'
    }).format(date);

}

/**
 * Month name.
 */
export function monthName(
    date,
    locale = navigator.language
) {

    return new Intl.DateTimeFormat(locale, {
        month: 'long'
    }).format(date);

}