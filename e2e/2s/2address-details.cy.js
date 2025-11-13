// @ts-nocheck
///<reference types="cypress"/>

describe('Navigating "Back" and "Save and Continue" buttons', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    
    it('Address details and Navigating "Back" button', () => {

        cy.fixture('address-details.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                //Adding an amount (+10)

                cy.get("#body > div.container.hero-banner > div > div > div:nth-child(2) > rps-card > div.slider-container > div:nth-child(3) > rps-svg")
                    .find("svg")
                    .click().click()

                cy.get("#apply").shadow().find("button").click({ force: true })
                cy.wait(500)


                cy.get("#loginModal > rps-login > div:nth-child(2) > a")
                .contains('Register').click()

                //Register

                cy.get('#idNumberInput').eq(0).type(item.data.id)

                cy.get('#cellphoneInput').type(item.data.cellphone)

                cy.get('#emailInput').type(item.data.email)

                cy.get('#passwordInput').eq(0).type(item.data.password)

                cy.get('#confirmPasswordInput').type(item.data.confirmPassword)

                cy.get("#registerModal > div > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                cy.get('#otpInput').click()

                cy.wait(24000)

                cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default").click({ force: true })

                //First Page 
                cy.wait(2000)

                cy.get("#body > div > div > rps-card > div > rps-ok-modal.warning.sm").find("#modal-close")
                    .find("svg").click()

                cy.get("#personalDetails > div:nth-child(2) > rps-name-and-title").find("rps-dropdown")
                    .find("div > div > select").select(3)


                // cy.get('#initialsInput').type(item.data.initials)

                // cy.get('#firstNamesInput').type(item.data.firstname)

                // cy.get('#lastNameInput').type(item.data.surname)

                cy.get("#personalDetails > div:nth-child(2) > rps-dropdown")
                    .find("div > div > select").select(4)


                //Contact Details

                // cy.get('#phoneNumberCellInput').clear().type('0712994770')

                // cy.get('#emailInput').eq(0).type('tuoma04@gmail.com', { force: true })

                cy.get("#personalDetails > div:nth-child(4) > rps-button-strip")
                    .find("div > div").click()

                //Consents

                cy.get('[name="personalCreditInfo"]').click({ force: true })

                cy.get('#storeInfoInput').click({ force: true })

                cy.get('#marketingInput').click({ force: true })

                cy.get('#excludeTeleSalesInput').click({ force: true })

                cy.get('#excludeInternalMarketingInput').click({ force: true })

                cy.get('#exludeFromMarketingListsInput').click({ force: true })

                cy.get("#personalDetails")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button").click({ force: true })

                cy.wait(2000)

                //Address 

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(3)")
                    .find("div > div > select").select(1)

                cy.get('#address-streetInput').clear().type('Pelican street')

                cy.get('#address-cityInput').clear().type('Port Real')

                //cy.get('#address-suburbInput').clear().type('Riverside')

                cy.get('#address-postal-codeInput').clear().type('1700')

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(8)").find("div > div > select").select(1)

                //clicking back button

                cy.get("#addressForm").find("div > form > div > slot > rps-standard-buttons")
                    .find("#cancel").click()

                cy.wait(1000)

                cy.get("#logout").shadow().find("button").click({ force: true })



            })
        })
    })
    it('Address details Navigating "Save and Continue" button', () => {

        cy.fixture('address-details.json').then((item) => {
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

                cy.get("#loginModal > rps-login").find("rps-form")
                    .find("div > form > div > slot > rps-standard-buttons").find("#submit > span").click()

                cy.get('#otpInput').click()

                //Title does not have data

                cy.wait(19000)

                cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default").click({ force: true })

                //First Page 
                cy.wait(2000)

                cy.get('[name="personalCreditInfo"]').click({ force: true })

                cy.get('#storeInfoInput').click({ force: true })

                cy.get('#marketingInput').click({ force: true })

                cy.get('#excludeTeleSalesInput').click({ force: true })

                cy.get('#excludeInternalMarketingInput').click({ force: true })

                cy.get('#exludeFromMarketingListsInput').click({ force: true })

                cy.get("#personalDetails")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button").click({ force: true })

                cy.wait(2000)

                //Address 

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(3)")
                    .find("div > div > select").select(1)

                cy.get('#address-streetInput').clear().type('Pelican street')

                cy.get('#address-cityInput').clear().type('Port Real')

                //cy.get('#address-suburbInput').clear().type('Riverside')

                cy.get('#address-postal-codeInput').clear().type('1700')

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(8)").find("div > div > select").select(1)

                //clicking back button

                cy.get("#addressForm")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                    cy.wait(3000)

                cy.get("#logout").shadow().find("button").click({ force: true })

            })
        })
    })
})