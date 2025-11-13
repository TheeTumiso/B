// @ts-nocheck
///<reference types="cypress"/>

describe('New user is able to register and create a deal', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('Entering personal details', () => {

        cy.fixture('register-create-deal.json').then((item) => {
            item.forEach(item => {
                cy.log(item);



                cy.get('#slider-canvas')
                    .trigger('mousedown', { which: 1, pageX: 600, pageY: 100 })
                    .trigger('mousemove', { which: 1, pageX: 600, pageY: 300 })
                    .trigger('mouseup')

                cy.get("#apply").shadow().find("button").click({ force: true })
                cy.wait(500)


                cy.get("#loginModal > rps-login > div:nth-child(2) > a")
                .contains('Register').click()

                //Register

                cy.get('#idNumberInput').eq(0).type('8603076214082')

                cy.get('#cellphoneInput').type(item.data.cellphone)

                cy.get('#emailInput').type('tuyoitf32o1415@gmail.com')

                cy.get('#passwordInput').eq(0).type(item.data.password)

                cy.get('#confirmPasswordInput').type(item.data.confirmPassword)

                cy.get("#registerModal > div > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

        

                cy.wait(19000)

                cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default").click({ force: true })

                //First Page 

                cy.get("#personalDetails > div:nth-child(2) > rps-name-and-title").find("rps-dropdown")
                    .find("div > div > select").select(3)


                cy.get("#personalDetails > div:nth-child(2) > rps-dropdown")
                    .find("div > div > select").select(4)


                //Contact Details

                cy.get('#phoneNumberCellInput').clear().type('0712994770')

                cy.get('#emailInput').eq(0).type('tuoma04@gmail.com', { force: true })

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

                cy.get('#address-streetInput').clear().type('Main Road')

                cy.get('#address-cityInput').clear().type('River Town')

                cy.get('#address-suburbInput').clear().type('Wild West')

                cy.get('#address-postal-codeInput').clear().type('2300')

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(8)").find("div > div > select").select(1)

                cy.get("#addressForm")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                //Affordability

                cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(1)")
                    .find("div > div > select").select(2)

                cy.get('#employerInput').type('Blues')

                cy.get('#jobTitleInput').type('QA')

                cy.get('#departmentInput').type('IT')

                cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(5)")
                    .find("div > div > select").select(8)

                cy.get('#workPhoneInput').type('0238474849')

                cy.get('[name="workStartDate"]').type('2000-02-02')

                cy.get('#netIncomeInput').clear().type('56000')

                cy.get('#otherIncomeInput').clear().type('1000')

                cy.get('[name="incomeFrequency"]').select(2)

                cy.get('[name="salaryDay"]').select(1)


                cy.get('#necessaryExpensesInput').clear().type('2300')

                cy.get('#repaymentsInput').clear().type('500')

                cy.get("#incomeForm").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click({force: true});
                cy.wait(15000)

                //Application Status

                cy.contains('Instalments')
                    .parent()


                    / cy.get('rps-button#submit').then($btn => {
                        expect($btn).to.exist;
                        cy.wrap($btn).click({ force: true, multiple: true });
                    });

                cy.wait(5000)

                cy.get('input[type="file"]').attachFile(['Bank statement 1.pdf', 'Bank statement 2 1.pdf', 'Bank statement 3 1.pdf']);
                cy.contains('Uploaded 3/3').should('be.visible');

                 cy.scrollTo('bottom');

                cy.wait(100)

                cy.get('input[type="file"]').eq(1).attachFile(['ID - 1 1.pdf', 'ID - 2 1.pdf']);
                cy.contains('Uploaded 2/2').should('be.visible');
                cy.scrollTo('bottom');


            })
        })
    })
})