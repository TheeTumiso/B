///<reference types="cypress"/>

describe('landing Page', () => {
    beforeEach(() => {
        cy.visit('/')
    })

    //Contact button
    it('clicking the Contact button', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#root > nav > div > ul > li:nth-child(2) > a")
                    .click({ force: true, multiple: true })
                cy.wait(500)

                //filling the contact form

                cy.get('#firstNameInput').should('exist')
                    .and('be.visible')
                    .type(item.data.firstname)

                cy.get('#lastNameInput').should('exist')
                    .and('be.visible')
                    .type(item.data.surname)

                cy.scrollTo('top');

                cy.get('#phoneNumberInput').should('exist')
                    .and('be.visible')
                    .type(item.data.mobile)

                cy.get('#emailInput').eq(1).should('exist')
                    .and('be.visible')
                    .type(item.data.email)

                cy.get('#messageTextArea').type("This is a test")
                cy.wait(100)
                cy.scrollTo('top');

                //back to homepage by clicking the (LoanZone) LOGO

                  cy.get('rps-button#submit span').contains('Submit').click({ force: true });

            })
        })
    })
 

})