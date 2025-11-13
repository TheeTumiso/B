// @ts-nocheck
///<reference types="cypress"/>


import { Documents } from "../../../src/components/application/Documents"

describe(' Content Pages | About', () => {
    beforeEach(() => {
        cy.visit('/')
        // cy.viewport(1920, 1080); // Full HD resolution

        cy.wait(500)
    })

    it(' Content Pages | About', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.scrollTo('center')
                cy.wait(200)
                cy.get("#footer > footer > div > div.footer-right > ul > li:nth-child(3) > a")
                 .click()


            })
        })
    })
})