// @ts-nocheck
///<reference types="cypress"/>

describe('User accept the offer', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('Entering Personal details, Contact Details, Residential address and Uploading Documents ', () => {

        cy.fixture('landing.json').then((item) => {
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

                // cy.get('#confirmPasswordInput')
                //     .should('exist')
                //     .and('be.visible')
                //     .type(item.data.password)

            cy.get("#loginModal > rps-login").find("rps-form")
            .find("div > form > div > slot > rps-standard-buttons").find("#submit > span").click()

                //Title does not have data

                cy.wait(25000)

                //Title does not have data

    


            })
        })
    })
})

