// @ts-nocheck
///<reference types="cypress"/>

describe('User is to login and view their Profile', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('Entering personal details', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#apply").shadow().find("button").click({ force: true })
                cy.wait(500)


                //Login Details

                cy.get("#userNameInput").eq(0)

                .type('7811050021081')

            cy.get("#loginModal > rps-login")
            .find("rps-form > rps-input:nth-child(3)").find("#passwordInput")
                .eq(0)
                .type('dCrd3VMRTteh4bis0@.94')

                // cy.get('#confirmPasswordInput')
                //     .should('exist')
                //     .and('be.visible')
                //     .type(item.data.password)

            cy.get("#loginModal > rps-login").find("rps-form")
            .find("div > form > div > slot > rps-standard-buttons").find("#submit > span").click()

                //Title does not have data

                cy.wait(19000)

                   cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                .find("#submit").find("button > div.slot-default").click({force: true})

                     cy.get("#body > div > div > rps-card > div > rps-ok-modal.warning.sm").find("#modal-close")
                .find("svg").click({force: true} )


                cy.get("#root > nav > div > ul > li:nth-child(4) > a").click( {force: true})

                cy.wait(1000)

                // cy.get("#body > div > div > rps-card > div > rps-button-strip")
                // .find("#Employment").click()

                // cy.wait(1000)

                // cy.get("#body > div > div > rps-card > div > rps-button-strip")
                // .find("#Bank").click()

                // cy.get("#bankTabForm > div > rps-bank-details")
                // .find("rps-dropdown:nth-child(4)").find("div > div > select").select(0)

                // cy.get('#accountNumberInput').type('4047530660')

                // cy.get('#accountHolderInput').type('Tumiso Mangena')

                // cy.get("#bankTabForm > div > rps-bank-details")
                // .find("rps-dropdown:nth-child(7)").find("div > div > select").select(1)

                // cy.get("#bankTabForm > div > rps-button").click()

                // cy.wait(15000)

                cy.get("#body > div > div > rps-card > div > rps-button-strip")
                .find("#Documents").click()
                cy.wait(3000)

                cy.get("#body > div > div > rps-card > rps-accordion")
                .find("#\\30 00248-04Header > rps-svg")
                .find("svg").click()

             //  cy.get("#logout").shadow().find("button").click({ force: true })


            //     cy.get('#initialsInput')
            //     .should('exist')
            //     .and('be.visible')
            //     .type(item.data.initials)

            // cy.get('#firstNamesInput')
            //     .should('exist')
            //     .and('be.visible')
            //     .type(item.data.firstname)

            // cy.get('#lastNameInput')
            //     .should('exist')
            //     .and('be.visible')
            //     .type(item.data.surname)

            // cy.get("#personalDetails > div:nth-child(2) > rps-dropdown")
            // .find("div > div > select").select(4)

            //Contact Details

            // cy.get
            //     ("#phoneNumberCellInput").should('exist')
            //     .and('be.visible')
            //     .type(item.data.mobile)

            //  cy.get("#personalDetails > div:nth-child(4) > rps-input:nth-child(2)").find("#emailInput")
            //      .type(item.data.email)

                // cy.get('#cellPhone')
                //     .click()

                //Yes & No buttons

            //     cy.get("#personalDetails > div:nth-child(5) > rps-switch")
            //     .find("#personalCreditInfoInput")
            //         .click({ force: true })

            //     cy.get('#storeInfoInput')
            //         .click({ force: true })

            //     cy.get('#marketingInput')
            //         .click({ force: true })

            //    cy.get('#debtReviewInput')
            //    .click({force: true} ) 
            //     cy.wait(1000)

                // cy.get("#body > div > div > rps-card > div > rps-ok-modal")
                // .should("contain.text", "You cannot apply for for a Loan if you are in debt review")

                // cy.get("#body > div > div > rps-card > div > rps-ok-modal")
                // .find("#modal-close").find("svg").click()
              

                

            })
        })
    })
})