// @ts-nocheck
///<reference types="cypress"/>

describe('Customer should be able to provide my employment details', () => {
    before(() => {
        cy.visit('/')
        cy.wait(500)
    })

    it('Customer should be able to provide my employment details', () => {

        cy.fixture('decline.json').then((item) => {
            item.forEach(item => {
                cy.log(item);


                cy.get("#apply").shadow()
                    .find("button")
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

                cy.get("#loginModal > rps-login")
                    .find("rps-form")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                //Title does not have data

                cy.wait(18000)


                cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default").click({ force: true })


                cy.get("#otpModal > rps-form")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default")
                    .click({ force: true })

                //Yes & No buttons

                cy.get('#personalCreditInfoInput')
                    .click({ force: true })

                cy.get('#storeInfoInput')
                    .click({ force: true })

                cy.get('#marketingInput')
                    .click({ force: true })

                cy.get("#personalDetails")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span")
                    .click()

                cy.get("#body > div > div > rps-card > div > rps-wizard")
                    .find("#address > rps-svg")
                    .find("svg").click()

                //Residential address
                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(3)")
                    .find("div > div > select").select(1)

                cy.get('#address-streetInput').clear().type('Main Strt')

                cy.get('#address-cityInput').clear().type('Real Place')

                cy.get('#address-suburbInput').clear().type('Downs')

                cy.get('#address-postal-codeInput').clear().type('2300')

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(8)").find("div > div > select").select(1)

                // cy.get("#addressForm").find("div > form > div > slot > rps-standard-buttons")
                // .find("#cancel").click()

                     cy.get("#addressForm")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click({force: true})

                //Affordability

                cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(1)")
                    .find("div > div > select").select(2)

                cy.get('#employerInput').clear().type('Blues')

                cy.get('#jobTitleInput').clear().type('QA')

                cy.get('#departmentInput').clear().type('IT')

                cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(5)")
                    .find("div > div > select").select(8)

                cy.get('#workPhoneInput').clear().clear().type('0238474849')

                cy.get('[name="workStartDate"]').type('2010-02-02')

            })
        })
    })
//     it('Customer should be able to clicks the "Save & Continue" and get navigated to the next step of the application', () => {

//         cy.fixture('decline.json').then((item) => {
//             item.forEach(item => {
//                 cy.log(item);


//                 // cy.get("#apply").shadow()
//                 //     .find("button")
//                 //     .click({ force: true })
//                 // cy.wait(500)

//                 // //Login Details

//                 // cy.get("#userNameInput").eq(0)
//                 //     .type(item.data.id)

//                 // cy.get("#loginModal > rps-login")
//                 //     .find("rps-form > rps-input:nth-child(3)")
//                 //     .find("#passwordInput")
//                 //     .eq(0)
//                 //     .type(item.data.password)

//                 // cy.get("#loginModal > rps-login")
//                 //     .find("rps-form")
//                 //     .find("div > form > div > slot > rps-standard-buttons")
//                 //     .find("#submit > span").click()

//                 // //Title does not have data

//                 // cy.wait(18000)


//                 // cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
//                 //     .find("#submit").find("button > div.slot-default").click({ force: true })


//                 // cy.get("#otpModal > rps-form")
//                 //     .find("div > form > div > slot > rps-standard-buttons")
//                 //     .find("#submit").find("button > div.slot-default")
//                 //     .click({ force: true })

//                 //Yes & No buttons

//                 cy.get('#personalCreditInfoInput')
//                     .click({ force: true })

//                 cy.get('#storeInfoInput')
//                     .click({ force: true })

//                 cy.get('#marketingInput')
//                     .click({ force: true })

//                 cy.get("#personalDetails")
//                     .find("div > form > div > slot > rps-standard-buttons")
//                     .find("#submit > span")
//                     .click()

//                 // cy.get("#body > div > div > rps-card > div > rps-wizard")
//                 //     .find("#address > rps-svg")
//                 //     .find("svg").click()

//                 //Residential address
//                 cy.get("#addressForm > div > rps-address")
//                     .find("rps-dropdown:nth-child(3)")
//                     .find("div > div > select").select(1)

//                 cy.get('#address-streetInput').clear().type('Main Strt')

//                 cy.get('#address-cityInput').clear().type('Real Place')

//                 cy.get('#address-suburbInput').clear().type('Downs')

//                 cy.get('#address-postal-codeInput').clear().type('2300')

//                 cy.get("#addressForm > div > rps-address")
//                     .find("rps-dropdown:nth-child(8)").find("div > div > select").select(1)

//                 cy.get("#addressForm")
//                     .find("div > form > div > slot > rps-standard-buttons")
//                     .find("#submit > span").click()

//                  cy.get("#addressForm")
//                     .find("div > form > div > slot > rps-standard-buttons")
//                     .find("#submit > span").click()

//                 //Affordability

//                 cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(1)")
//                     .find("div > div > select").select(2)

//                 cy.get('#employerInput').type('Blues')

//                 cy.get('#jobTitleInput').type('QA')

//                 cy.get('#departmentInput').type('IT')

//                 cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(5)")
//                     .find("div > div > select").select(8)

//                 cy.get('#workPhoneInput').type('0238474849')

//                 cy.get('[name="workStartDate"]').type('2010-02-02')




//             })
//         })
//     })
 })

