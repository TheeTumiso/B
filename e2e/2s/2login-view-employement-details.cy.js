// @ts-nocheck
///<reference types="cypress"/>

describe('User is to login and view their Employement Details', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })


    it('User is to login and view their Employement Details', () => {

        cy.fixture('login-employement-details.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#apply").shadow().find("button").click({ force: true })
                cy.wait(500)


                //Login Details

                cy.get("#userNameInput").eq(0)

                    .type(item.data.id)

                cy.get("#loginModal > rps-login")
                    .find("rps-form > rps-input:nth-child(3)").find("#passwordInput")
                    .eq(0)
                    .type(item.data.password)

                // cy.get('#confirMTehnabis100@.4mPasswordInput')
                //     .should('exist')
                //     .and('be.visible')
                //     .type(item.data.password)

                cy.get("#loginModal > rps-login").find("rps-form")
                    .find("div > form > div > slot > rps-standard-buttons").find("#submit > span").click()

                cy.get('#otpInput').click()

                //Title does not have data

                cy.wait(23000)

                cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default").click({ force: true })

                cy.get("#body > div > div > rps-card > div > rps-ok-modal.warning.sm").find("#modal-close")
                    .find("svg").click({ force: true })


                cy.get("#root > nav > div > ul > li:nth-child(4) > a").click()

                // cy.wait(1000)

                // cy.get("#body > div > div > rps-card > div > rps-button-strip")
                // .find("#Employment").click()

                cy.wait(1200)

                cy.get("#body > div > div > rps-card > div > rps-button-strip")
                    .find("#Employment").find("button").click()

            })
        })
    })
})