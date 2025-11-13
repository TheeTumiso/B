// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
import 'cypress-file-upload';

Cypress.Commands.add('faq', () => {

        cy.fixture('faq/faq.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                //cy.get('[name="acceptCookiesModal"]').find('button').click({force: true})

                cy.scrollTo('center')
                cy.get("#root > nav > div > ul > li:nth-child(1) > a")
                .click({force: true})

                cy.get("#body > div > div > div > div:nth-child(2) > div:nth-child(2) > rps-input")
                .find("#undefinedInput")
                .type(item.data.messageText)

                cy.wait(500)

                cy.get("#body > div > div > div > div:nth-child(2) > div:nth-child(2) > rps-input")
                .find("#undefinedInput")
                .clear()
                cy.scrollTo('center')
                cy.wait(500)
                cy.scrollTo('bottom')


            })
        })

})


  