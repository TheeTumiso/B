// @ts-nocheck
///<reference types="cypress"/>


import { Documents } from "../../../src/components/application/Documents"

describe('Landing Page Carousel', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.viewport(1920, 1080); // Full HD resolution

        cy.wait(500)
    })
    
    it('Landing Page Carousel', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);


                cy.get('.container.get-cash-section')
                    .scrollIntoView()
                    .should('be.visible')
                    .contains('Apply Now');
                cy.wait(200)
                cy.scrollTo('center')

                cy.get('.container.get-cash-section')
                    .scrollIntoView()
                    .should('be.visible')
                    .contains("Get Cash on the Spot for Education");
                 cy.scrollTo('center')

                cy.get("#body > div.container.get-cash-section > div > rps-button-icon.tertiary.small.next")
                    .find("button > svg").click()

                 cy.get('.container.get-cash-section')
                    .scrollIntoView()
                    .should('be.visible')
                    .contains("Get Cash on the Spot for Emergencies");
                cy.wait(200)
                 cy.scrollTo('center')

                cy.get("#body > div.container.get-cash-section > div > rps-button-icon.tertiary.small.next")
                    .find("button > svg").click()

                cy.get('.container.get-cash-section')
                    .scrollIntoView()
                    .should('be.visible')
                    .contains("Get Cash on the Spot for Travel");
                cy.wait(200)
                 cy.scrollTo('center')

                cy.get("#body > div.container.get-cash-section > div > rps-button-icon.tertiary.small.next")
                    .find("button > svg").click()

                cy.get('.container.get-cash-section')
                    .scrollIntoView()
                    .should('be.visible')
                    .contains("Get Cash on the Spot for Healthcare");
                cy.wait(200)
                 cy.scrollTo('center')

                cy.get("#body > div.container.get-cash-section > div > rps-button-icon.tertiary.small.next")
                    .find("button > svg").click()

                 cy.get('.container.get-cash-section')
                    .scrollIntoView()
                    .should('be.visible')
                    .contains("Get Cash on the Spot for Expenses");
                cy.wait(200)

                cy.get("#body > div.container.get-cash-section > div > rps-button-icon.tertiary.small.next")
                    .find("button > svg").click()
                cy.wait(200)


            })
        })
    })
})