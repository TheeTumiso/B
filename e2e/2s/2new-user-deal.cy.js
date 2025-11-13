// @ts-nocheck
///<reference types="cypress"/>

describe('New user is able to register and create a deal', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('Entering personal details', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);



                cy.get('#slider-canvas')
                    .trigger('mousedown', { which: 1, pageX: 600, pageY: 100 })
                    .trigger('mousemove', { which: 1, pageX: 600, pageY: 300 })
                    .trigger('mouseup')

                cy.get("#apply").shadow().find("button").click({ force: true })
                cy.wait(500)


                cy.get("#loginModal > rps-login > div:nth-child(2) > a").contains('Register').click()

                //Register

                cy.get('#idNumberInput').eq(0).type('8903235699086')

                cy.get('#cellphoneInput').type('0712994770')

                cy.get('#emailInput').type('th9ma143@gmail.com')

                cy.get('#passwordInput').eq(0).type('MThnabis10@..144')

                cy.get('#confirmPasswordInput').type('MThnabis10@..144')

                cy.get("#registerModal > div > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                cy.wait(3000)

                cy.get("#registerModal > div > a").click()

                cy.get('#userNameInput').type('7501026171082')


                cy.get('#passwordInput').eq(1).type('MTehnabis100@.4')


                cy.get("#loginModal > rps-login").find("rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click({ force: true })

                cy.wait(17000)

                cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default").click({ force: true })

                //First Page 

                cy.get("#personalDetails > div:nth-child(2) > rps-name-and-title").find("rps-dropdown")
                    .find("div > div > select").select(3)


                // cy.get('#initialsInput').type(item.data.initials)

                // cy.get('#firstNamesInput').type(item.data.firstname)

                // cy.get('#lastNameInput').type(item.data.surname)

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

                cy.get('#address-streetInput').clear().type('Main Strt')

                cy.get('#address-cityInput').clear().type('City')

                cy.get('#address-suburbInput').clear().type('Downs')

                cy.get('#address-postal-codeInput').clear().type('2300')

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(8)").find("div > div > select").select(1)

                cy.get("#addressForm")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                //Affordability

                cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(1)")
                    .find("div > div > select").select(2)

                cy.get('#employerInput').clear().type('Blues')

                cy.get('#jobTitleInput').clear().type('QA')

                cy.get('#departmentInput').clear().type('IT')

                cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(5)")
                    .find("div > div > select").select(8)

                cy.get('#workPhoneInput').clear().type('0238474849')

                cy.get('[name="workStartDate"]').type('2000-02-02')

                //          cy.get('#grossIncomeInput').type(item.data.grossIncomeInput)

                cy.get('#netIncomeInput').clear().type('56000')

                cy.get('#otherIncomeInput').clear().type('1000')

                cy.get('[name="incomeFrequency"]').select(2)

                cy.get('[name="salaryDay"]').select(1)

                // cy.get("#profileForm > div:nth-child(6) > rps-button-strip")
                // .shadow().find("#inconsistent").shadow().find("button").click()

                // cy.get("#profileForm > div:nth-child(6) > rps-dropdown:nth-child(5)")
                // .shadow().find("div > div > select").select(2)

                // cy.get("#profileForm > div:nth-child(6) > rps-dropdown:nth-child(6)")
                // .shadow().find("div > div > select").select(2)

                //Your Monthly income necessary living expenses

                cy.get('#necessaryExpensesInput').clear().type('2300')

                cy.get('#repaymentsInput').clear().type('500')

                cy.get("#incomeForm").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()
                cy.wait(8000)

                //Application Status

                cy.contains('Instalments')
                    .parent()


                    / cy.get('rps-button#submit').then($btn => {
                        expect($btn).to.exist;
                        cy.wrap($btn).click({ force: true, multiple: true });
                    });

                cy.wait(30000)

                //cy.get('#submit').should('have.text', '[confirmtext="Accept this offer"]').click()

                cy.get('input[type="file"]').attachFile(['Bank statement 1.pdf', 'Bank statement 2 1.pdf', 'Bank statement 3 1.pdf']);
                cy.contains('Uploaded 3/3').should('be.visible');

                cy.wait(100)

                cy.get('input[type="file"]').eq(1).attachFile(['ID - 1 1.pdf', 'ID - 2 1.pdf']);
                cy.contains('Uploaded 2/2').should('be.visible');

                //Banking Details

                cy.get("#documentsForm > div > rps-bank-details")
                    .find("rps-dropdown:nth-child(4)").find("div > div > select").select(0)

                // cy.get('#accountNumberInput').type('4047530911')

                // cy.get('#accountHolderInput').type("NCUBE")

                cy.get("#documentsForm > div > rps-bank-details")
                    .find("rps-dropdown:nth-child(7)").find("div > div > select").select(1)

                cy.get("#documentsForm > div > rps-button")
                    .click({ force: true });

                cy.wait(4000)

                cy.get("#documentsForm").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click();

                // Click "View Document" in the same tab
                //cy.contains('rps-button', 'View Document').click();
                // cy.get('rps-form#agreementForm')
                //    .shadow()
                //    .find('rps-button')
                //    .shadow()
                //     .contains('View Document')
                //     .click();


                //cy.contains('rps-button', 'View Document').click({ force: true });


                    //.should('have.attr', 'onclick') // or href, depending on implementation
                    // .then((onclickAttr) => {
                    //     // Extract the document URL from the button or simulate the action
                    //     const docUrl = extractUrlFromOnClick(onclickAttr); // you'll need to write this helper
                    //     cy.visit(docUrl); // Visit the document in the current tab

                    //     // Optionally assert document content or load
                    //     cy.contains('Some text from the document').should('exist');

                    //     // Then go back
                    //     cy.go('back');
                    // });
                    
                    cy.wait(2000)

                    //cy.get("#agreementForm > rps-button").click({force: true});
                   // cy.get("#agreementForm > rps-button").find("button").click()

                   
                    cy.get("#agreementForm > rps-button").find("button > div.slot-default").click({force: true});

                    cy.wait(4000)

                   

      

                   // window.close()
                     //cy.go("back") // equivalent to clicking back button
                     //cy.reload()

                //      cy.get('a[target="_blank"]').invoke('removeAttr', 'target')

                //    // Do any assertions you can (maybe check URL, content type, etc.)   https://redkube.redpandasoftware.co.za/__/#/specs/runner?file=cypress/e2e/1new-user-deal.cy.js

                //      // Go back to the previous page (Cypress tab)
                    
                
                    

                // Now continue with the rest of the form  
                cy.get("#agreementForm > rps-switch").find("#undefinedInput")
                    .click({force: true});

                cy.get("#agreementForm").find("div > form > div > slot > rps-standard-buttons")
                .find("#submit").find("button > div.slot-default").click({force: true});

               // cy.get("#logout").shadow().find("button").click({ force: true })







            })
        })
    })
})