/**
 * ==========================================================================
 * MyAge 2.0
 * Calculator Component
 * Version : 1.0
 * ==========================================================================
 */

'use strict';

export class Calculator {

    constructor(options = {}) {

        this.birthDateInput = document.querySelector(
            options.birthDateSelector || '#birthDate'
        );

        this.calculateButton = document.querySelector(
            options.buttonSelector || '#calculateBtn'
        );

        this.resultContainer = document.querySelector(
            options.resultSelector || '#result'
        );

        this.initialize();

    }

    /**
     * Initialize Component
     */
    initialize() {

        if (!this.calculateButton) {
            return;
        }

        this.calculateButton.addEventListener(
            'click',
            () => this.calculate()
        );

    }

    /**
     * Calculate Age
     */
    calculate() {

        const birthDate = this.birthDateInput?.value;

        if (!birthDate) {

            this.showError('Please select your date of birth.');

            return;

        }

        const result = this.calculateAge(new Date(birthDate));

        this.render(result);

    }

    /**
     * Core Age Calculation
     */
    calculateAge(birthDate) {

        const today = new Date();

        let years = today.getFullYear() - birthDate.getFullYear();

        let months = today.getMonth() - birthDate.getMonth();

        let days = today.getDate() - birthDate.getDate();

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

        const difference = today.getTime() - birthDate.getTime();

        const totalDays = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const totalWeeks = Math.floor(totalDays / 7);

        return {

            years,
            months,
            days,
            totalDays,
            totalWeeks

        };

    }

    /**
     * Render Result
     */
    render(data) {

        if (!this.resultContainer) {
            return;
        }

        this.resultContainer.innerHTML = `
            <div class="dashboard-grid">

                <div class="dashboard-card">
                    <h3>Years</h3>
                    <p>${data.years}</p>
                </div>

                <div class="dashboard-card">
                    <h3>Months</h3>
                    <p>${data.months}</p>
                </div>

                <div class="dashboard-card">
                    <h3>Days</h3>
                    <p>${data.days}</p>
                </div>

                <div class="dashboard-card">
                    <h3>Total Days</h3>
                    <p>${data.totalDays.toLocaleString()}</p>
                </div>

                <div class="dashboard-card">
                    <h3>Total Weeks</h3>
                    <p>${data.totalWeeks.toLocaleString()}</p>
                </div>

            </div>
        `;

    }

    /**
     * Show Validation Error
     */
    showError(message) {

        if (!this.resultContainer) {
            return;
        }

        this.resultContainer.innerHTML = `
            <div class="card">
                <p class="text-danger">${message}</p>
            </div>
        `;

    }

}