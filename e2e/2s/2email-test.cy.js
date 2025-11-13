// @ts-nocheck
///<reference types="cypress"/>
import { MailSlurp } from 'mailslurp-client';


import { Documents } from "../../../src/components/application/Documents"

describe('', () => {
    beforeEach(() => {

    })
    it('', () => {

        cy.visit("https://playground.mailslurp.com")

        cy.get('[placeholder="Enter your username"]').type('tumisoman911@gmail.com')
        cy.get('[placeholder="Enter your password"]').type('Tumiso@44')

        cy.get('[data-test="sign-in-sign-in-button"]')
            .should('be.visible')
            .click();

        cy.mailslurp().then(mailslurp => mailslurp.createInbox())
            .then(function (inbox) {
                cy.wrap(inbox.id).as('inboxId')
                cy.wrap(inbox.emailAddress).as('emailAddress')
            })

        cy.then(function() {
            cy.get('[placeholder="Enter your username"]').type(this.emailAddress).trigger('change')
            cy.get('[placeholder="Enter your password"]').type('test-password').trigger('change')
            cy.get('[data-test="sign-in-sign-in-button"]')
            .should('be.visible')
            .click();
        })


    });
})

