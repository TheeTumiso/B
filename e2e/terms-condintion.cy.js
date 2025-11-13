// @ts-nocheck
///<reference types="cypress"/>


import { Documents } from "../../src/components/application/Documents"

describe('Content Pages | Terms & Conditions', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.viewport(1920, 1080); // Full HD resolution

        cy.wait(500)
    })

    it('Content Pages | Terms & Conditions', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.scrollTo('center')
                cy.get("#footer > footer > div > div.footer-right > ul > li:nth-child(1) > a")
                    .click()

            })
        })
    })
})