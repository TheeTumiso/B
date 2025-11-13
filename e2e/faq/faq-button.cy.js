// @ts-nocheck
///<reference types="cypress"/>


import { Documents } from "../../../src/components/application/Documents"

describe('Content Pages | FAQs', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.setCookie('cookieAccepted', 'true')
        cy.wait(500)
    })
    it('Content Pages | FAQs', () => {

    cy.faq()
    })
})