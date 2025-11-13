///<reference types="cypress"/>

describe('User is able to click Support button', () => {
    beforeEach(() => {
        cy.visit('/')
    })


    //Support button
    it('Support button', () => {

        cy.fixture('support-form.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                //filling the support button form

                cy.get("#root > nav > div > ul > li:nth-child(3) > a")
                    .click()

                cy.get("#body > div > div > div > div:nth-child(2) > rps-form > rps-input:nth-child(2)")
                    .find("#firstNameInput").should('exist')
                    .and('be.visible')
                    .type(item.data.firstname)

                cy.get("#body > div > div > div > div:nth-child(2) > rps-form > rps-input:nth-child(3)")
                    .find("#lastNameInput").should('exist')
                    .and('be.visible')
                    .type(item.data.surname)

                cy.get('[name="idNumber"]').eq(2)
                    .type(item.data.id)

                cy.get('#phoneNumberInput').eq(0).should('exist')
                    .and('be.visible')
                    .type(item.data.mobile, {force: true})

                cy.get('#emailInput').eq(0).should('exist')
                    .and('be.visible')
                    .type(item.data.email, {force: true})

                cy.get("#body > div > div > div > div:nth-child(2) > rps-form > rps-dropdown")
                    .find("div > div > select")
                    .select(2)

                  cy.scrollTo('top');

                  cy.get("#supportForm > rps-multi-line").find("#messageTextArea").type(item.data.messageText)
                  cy.wait(100)

                //  cy.get("#supportForm > rps-multi-line").find("#messageTextArea").type(item.data.messageText)

                // cy.get("#supportForm > rps-multi-line")
                // .find("#messageTextArea")
                //     .type(item.data.messageText)
                // cy.wait(400)

                cy.get('input[type="file"]').attachFile(['Bank statement 2 1.pdf', 'Bank statement 3 1.pdf']);
                cy.contains('Uploaded 2/3').should('be.visible');
                cy.wait(400)

                cy.scrollTo('top');

                // //back to homepage by clicking the (LoanZone) LOGO

                cy.get("#root > nav > div > div.logo > img").click()
                cy.wait(300)

            })
        })
    })


})