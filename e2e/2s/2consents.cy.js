// @ts-nocheck
///<reference types="cypress"/>

describe('User is able to give consent by click on Yes', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('User is able to give consent by click on Yes', () => {

        cy.fixture('register-create-deal.json').then((item) => {
            item.forEach(item => {
                cy.log(item);



                 cy.scrollTo('top');

                 cy.get('#slider-canvas').then($canvas => {
                    const canvas = $canvas[0];
                    const rect = canvas.getBoundingClientRect();

                    // Adjust these to control how far the slider moves
                    const startX = rect.left + 10;      // starting position
                    const endX = rect.left + 100;       // ending position

                    const centerY = rect.top + rect.height / 2;

                    cy.wrap($canvas)
                        .trigger('mousedown', {
                            clientX: startX,
                            clientY: centerY,
                            force: true
                        })
                        .trigger('mousemove', {
                            clientX: endX,
                            clientY: centerY,
                            force: true
                        })
                        .trigger('mouseup', { force: true });
                });


                cy.scrollTo('top');

                cy.wait(1000)

                //Minus an amount (-10)

                // cy.get("#body > div.container.hero-banner > div > div > div:nth-child(2) > rps-card > div.slider-container > div:nth-child(1) > rps-svg")
                //     .find("svg").click()
                //     .click()

                //Adding an amount (+10)

                cy.get("#body > div.container.hero-banner > div > div > div:nth-child(2) > rps-card > div.slider-container > div:nth-child(3) > rps-svg")
                    .find("svg").click()

                cy.get("#apply").shadow().find("button").click({ force: true })
                cy.wait(500)


                cy.get("#loginModal > rps-login > div:nth-child(2) > a").contains('Register').click()

                //Register

                cy.get('#idNumberInput').eq(0).type('9012045833080')

                cy.get('#cellphoneInput').type(item.data.cellphone)

                cy.get('#emailInput').type('tritfgtg4d6pl@gmailcom')

                cy.get('#passwordInput').eq(0).type(item.data.password)

                cy.get('#confirmPasswordInput').type(item.data.confirmPassword)

                cy.get("#registerModal > div > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                cy.get('#otpInput').click()

               // cy.wait(3000)

                // cy.get("#registerModal > div > a").click()

                // cy.get('#userNameInput').type('9601111358087')


                // cy.get('#passwordInput').eq(1).type('MThnabis100@..144')


                // cy.get("#loginModal > rps-login").find("rps-form").find("div > form > div > slot > rps-standard-buttons")
                //     .find("#submit > span").click({ force: true })

                cy.wait(19000)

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

                cy.wait(1000)



            })
        })
    })
})