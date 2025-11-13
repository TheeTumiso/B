// @ts-nocheck
///<reference types="cypress"/>

describe('User is able to register', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('User is able to register', () => {

        cy.fixture('register.json').then((item) => {
            item.forEach(item => {
                cy.log(item);


                cy.get('#slider-canvas')
                .trigger('mousedown', { which: 1, pageX: 600, pageY: 100 })
                .trigger('mousemove', { which: 1, pageX: 600, pageY: 300 })
                .trigger('mouseup')

                cy.get("#apply").shadow().find("button")
                .click({ force: true })
                cy.wait(500)


                cy.get("#loginModal > rps-login > div:nth-child(2) > a")
                .contains('Register').click()

                //Register

                 cy.get('#idNumberInput').eq(0)
                 .type(item.data.id)

                 cy.get('#cellphoneInput')
                 .type(item.data.cellphone)

                 cy.get('#emailInput')
                 .type(item.data.email)

                 cy.get('#passwordInput').eq(0)
                 .type(item.data.password)

                 cy.get('#confirmPasswordInput')
                 .type(item.data.confirmPassword)

                 cy.get("#registerModal > div > rps-form")
                 .find("div > form > div > slot > rps-standard-buttons")
                 .find("#submit > span").click()

                cy.get('#otpInput').click()

                 cy.wait(1000)

                //  cy.get("#otpModal > rps-form")
                //  .find("div > form > div > slot > rps-standard-buttons")
                //  .find("#submit > span")
                //  .click()

                //  cy.get("#otpModal > rps-form")
                //  .find("div > form > div > slot > rps-standard-buttons")
                //  .find("#cancel").click()

            })
        })
    })
})