/**
 * ==========================================================================
 * MyAge 2.0
 * FAQ Component
 * Version : 1.0
 * ==========================================================================
 */

'use strict';

export class FAQ {

    constructor(selector = '.faq-item') {

        this.items = document.querySelectorAll(selector);

        if (this.items.length === 0) {
            return;
        }

        this.init();

    }

    /* ======================================================================
       Initialize
       ====================================================================== */

    init() {

        this.items.forEach((item, index) => {

            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            if (!question || !answer) {
                return;
            }

            /* Accessibility */

            question.setAttribute('role', 'button');
            question.setAttribute('tabindex', '0');
            question.setAttribute('aria-expanded', 'false');

            if (!answer.id) {
                answer.id = `faq-answer-${index + 1}`;
            }

            question.setAttribute(
                'aria-controls',
                answer.id
            );

            answer.hidden = true;

            /* Mouse */

            question.addEventListener(
                'click',
                () => this.toggle(item)
            );

            /* Keyboard */

            question.addEventListener(
                'keydown',
                (event) => {

                    if (
                        event.key === 'Enter' ||
                        event.key === ' '
                    ) {

                        event.preventDefault();

                        this.toggle(item);

                    }

                }
            );

        });

    }

    /* ======================================================================
       Toggle FAQ
       ====================================================================== */

    toggle(selectedItem) {

        this.items.forEach(item => {

            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            if (!question || !answer) {
                return;
            }

            const isCurrent = item === selectedItem;

            if (isCurrent) {

                const expanded =
                    question.getAttribute('aria-expanded') === 'true';

                question.setAttribute(
                    'aria-expanded',
                    String(!expanded)
                );

                answer.hidden = expanded;

                item.classList.toggle(
                    'active',
                    !expanded
                );

            } else {

                question.setAttribute(
                    'aria-expanded',
                    'false'
                );

                answer.hidden = true;

                item.classList.remove('active');

            }

        });

    }

    /* ======================================================================
       Public API
       ====================================================================== */

    open(index) {

        if (index < 0 || index >= this.items.length) {
            return;
        }

        this.toggle(this.items[index]);

    }

    closeAll() {

        this.items.forEach(item => {

            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            if (!question || !answer) {
                return;
            }

            question.setAttribute(
                'aria-expanded',
                'false'
            );

            answer.hidden = true;

            item.classList.remove('active');

        });

    }

}