// @ts-nocheck
///<reference types="cypress"/>

describe('User is to login and view their Banking Details', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    
    it('User is to login and view their Banking Details', () => {

        cy.fixture('login-view-bank-details.json').then((item) => {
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
            .find("div > form > div > slot > rps-standard-buttons").find("#submit > span").click({force: true} )

            cy.get('#otpInput').click({force: true} )

                //Title does not have data

                cy.wait(25000)

                   cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                .find("#submit").find("button > div.slot-default").click({force: true})

                  cy.get("#body > div > div > rps-card > div > rps-ok-modal.warning.sm").find("#modal-close")
                .find("svg").click({force: true} )


                cy.get("#root > nav > div > ul > li:nth-child(4) > a").click({force: true} )

                // cy.wait(1000)

                // cy.get("#body > div > div > rps-card > div > rps-button-strip")
                // .find("#Employment").click()

                cy.wait(2000)

                cy.get("#body > div > div > rps-card > div > rps-button-strip")
                .find("#Bank").click({force: true} )

                

            })
        })
    })
})