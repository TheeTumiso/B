// @ts-nocheck
///<reference types="cypress"/>


import { Documents } from "../../src/components/application/Documents"

describe('Content Pages | Privacy Policy', () => {
    beforeEach(() => {
        cy.visit('/')
        // cy.viewport(1920, 1080); // Full HD resolution

        cy.wait(500)
    })

    it('Content Pages | Privacy Policy', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.scrollTo('center')
                cy.get("#footer > footer > div > div.footer-right > ul > li:nth-child(2) > a")
                    .click()


            })
        })
    })
})