// @ts-nocheck
///<reference types="cypress"/>

describe('User is under debt review so they do not qualify for a loan', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('User under debt review', () => {

        cy.fixture('user-under-debt-review.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#apply").shadow().find("button")
                    .click({ force: true })
                cy.wait(500)


                //Login Details

                cy.get("#userNameInput").eq(0)

                    .type(item.data.id)

                cy.get("#loginModal > rps-login")
                    .find("rps-form > rps-input:nth-child(3)")
                    .find("#passwordInput")
                    .eq(0)
                    .type(item.data.password)

                cy.get("#loginModal > rps-login").find("rps-form")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                //Title does not have data

                cy.wait(25000)

                cy.get("#otpModal > rps-form")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default")
                    .click({ force: true })

                   cy.wait(2000)

                cy.get("#body > div > div > rps-card > div > rps-ok-modal.warning.sm").find("#modal-close")
                .find("svg").click({ force: true })

                //Yes & No buttons

                cy.get("#personalDetails > div:nth-child(5) > rps-switch")
                    .find("#personalCreditInfoInput")
                    .click({ force: true })

                cy.scrollTo('center');

                cy.get('#storeInfoInput')
                    .click({ force: true })

                cy.get('#marketingInput')
                    .click({ force: true })

                cy.get('#debtReviewInput')
                    .click({ force: true })
                cy.wait(1000)

                cy.wait(500)

                cy.get("#logout").shadow().find("button").click({ force: true })


            })
        })
    })
})