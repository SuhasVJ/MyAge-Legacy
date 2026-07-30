/**
 * ==========================================================================
 * MyAge 2.0
 * Dashboard Component
 * Version : 1.0
 * ==========================================================================
 */

'use strict';

export class Dashboard {

    constructor(selector = '#result') {

        this.container = document.querySelector(selector);

    }

    /**
     * Render Dashboard
     */
    render(data) {

        if (!this.container) {
            return;
        }

        this.container.innerHTML = `
            <section class="dashboard">

                <div class="dashboard-header">
                    <h2>Your Life Dashboard</h2>
                    <p>Here's a summary of your journey so far.</p>
                </div>

                <div class="dashboard-grid">

                    ${this.createCard("🎂", "Age", `${data.years} Years`)}

                    ${this.createCard("📅", "Months", `${data.months}`)}

                    ${this.createCard("📆", "Days", `${data.days}`)}

                    ${this.createCard(
                        "🌍",
                        "Total Days",
                        data.totalDays.toLocaleString()
                    )}

                    ${this.createCard(
                        "📖",
                        "Total Weeks",
                        data.totalWeeks.toLocaleString()
                    )}

                    ${this.createCard(
                        "⭐",
                        "Status",
                        "Keep Growing!"
                    )}

                </div>

            </section>
        `;

    }

    /**
     * Dashboard Card
     */
    createCard(icon, title, value) {

        return `
            <article class="dashboard-card">

                <div class="dashboard-card-icon">
                    ${icon}
                </div>

                <h3>${title}</h3>

                <p>${value}</p>

            </article>
        `;

    }

    /**
     * Clear Dashboard
     */
    clear() {

        if (!this.container) {
            return;
        }

        this.container.innerHTML = '';

    }

    /**
     * Loading State
     */
    showLoading() {

        if (!this.container) {
            return;
        }

        this.container.innerHTML = `
            <div class="dashboard-loading">
                <p>Calculating your life journey...</p>
            </div>
        `;

    }

    /**
     * Error State
     */
    showError(message) {

        if (!this.container) {
            return;
        }

        this.container.innerHTML = `
            <div class="dashboard-error">
                <h3>Oops!</h3>
                <p>${message}</p>
            </div>
        `;

    }

}