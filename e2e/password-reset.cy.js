
///<reference types="cypress"/>


describe('User is able to Update their Password by clicking on Forgot Password', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)

    })

    it('Clicking on Forgot Password and Entering ID to get an email to update Password', () => {

        cy.fixture('reset.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                //login

                cy.get("rps-button#login") 
                    .shadow()
                    .find("button") 
                    .click({ force: true });

                cy.get("#loginModal > rps-login")
                    .find("rps-form > span > a")
                    .click()
                cy.wait(500)

                cy.get("#forgotPasswordModal > rps-form > rps-input")
                    .find("#idNumberInput")
                    .type(item.data.id)

                cy.get("#forgotPasswordModal > rps-form")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default")
                    .click({ force: true })
                cy.wait(500)

                cy.get('[opened=""] > rps-button').find("button")
                    // .should('have.text', "Done")
                    .click({ force: true })

            })
        })
    })
})