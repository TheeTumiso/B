///<reference types="cypress"/>

describe('Content Page', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //What you'll need

    it('What you all need text Should exist ', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#body > div.container.hero-banner > div > div > div.hero-content > ul")
                    .should('include.text', 'SA ID Number').and('include.text', 'Cellphone Number')
                    .and('include.text', '3 Month Banking Statement')
                cy.wait(1000)

                cy.get("#body > div.container.hero-banner > div > div > div.hero-content > ul > li:nth-child(5) > rps-svg:nth-child(2)")
                    .find("svg")
                    .click({ force: true })
                cy.wait(1000)

                cy.get("#body > rps-ok-modal:nth-child(1)")
                    .find("#modal-close").find("svg")
                    .click({ force: true })

                cy.wait(1000)

            })
        })
    })
    //What others say

    it('What others say text should exist', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#body > div:nth-child(7) > div")
                    .scrollTo(8, { ensureScrollable: false });

                cy.wait(1000)

            })
        })
    })

    it('Adjusts the slider by simulating a drag on the canvas', () => {
        cy.visit('/'); // Replace with the actual URL

        cy.get('#slider-canvas').then($canvas => {
            const canvas = $canvas[0];
            const rect = canvas.getBoundingClientRect();

            // Start and end positions for the drag
            const startX = rect.left + 10; // 10px from left
            const startY = rect.top + rect.height / 2; // Vertically centered
            const endX = rect.left + 240; // Drag to 150px position

            cy.wrap($canvas)
                .trigger('mousedown', {
                    clientX: startX,
                    clientY: startY,
                    button: 0
                })
                .trigger('mousemove', {
                    clientX: endX,
                    clientY: startY,
                    button: 0
                })
                .trigger('mouseup', {
                    clientX: endX,
                    clientY: startY,
                    button: 0
                });
        });
    });

})

