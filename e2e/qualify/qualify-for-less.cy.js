// @ts-nocheck
///<reference types="cypress"/>

describe('New user is able to register and create a deal and get approved for less than applied for', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('User is approved for less than they applied for', () => {

        cy.fixture('qualify-for-less.json').then((item) => {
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

                cy.get('#idNumberInput').eq(0).type(item.data.id)

                cy.get('#cellphoneInput').type(item.data.cellphone)

                cy.get('#emailInput').type(item.data.email)

                cy.get('#passwordInput').eq(0).type(item.data.password)

                cy.get('#confirmPasswordInput').type(item.data.confirmPassword)

                cy.get("#registerModal > div > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

                cy.get('#otpInput').click({force: true});

               // cy.wait(3000)

                // cy.get("#registerModal > div > a").click()

                // cy.get('#userNameInput').type('9601111358087')


                // cy.get('#passwordInput').eq(1).type('MThnabis100@..144')


                // cy.get("#loginModal > rps-login").find("rps-form").find("div > form > div > slot > rps-standard-buttons")
                //     .find("#submit > span").click({ force: true })

                cy.wait(21000)

                cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default").click({ force: true })

                //First Page 
                cy.wait(4000)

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

                cy.get("#personalDetails > div:nth-child(4) > rps-button-strip")
                .find("#Both").click({ force: true })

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

                //cy.wait(2000)

   
                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(3)")
                    .find("div > div > select").select(1)

                cy.get('#address-streetInput').clear().type(item.data.street)

                 cy.get('#address-cityInput').clear().type(item.data.city)

                //cy.get('#address-suburbInput').clear().type('Riverside')

                cy.get('#address-postal-codeInput').clear().type(item.data.postalCode)

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(8)").find("div > div > select").select(0)

                cy.get("#addressForm")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

               // cy.wait(4000)

                //Affordability

                cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(1)")
                    .find("div > div > select").select(2)

                cy.get('#employerInput').type(item.data.employerName)

                cy.get('#jobTitleInput').type(item.data.jobTittle)

                cy.get('#departmentInput').type(item.data.departmentInput)

                cy.get("#incomeForm > div:nth-child(2) > rps-dropdown:nth-child(5)")
                    .find("div > div > select").select(8)

                cy.get('#workPhoneInput').type(item.data.workPhoneInput)

                cy.get('[name="workStartDate"]').type(item.data.workStartDate)

               // cy.wait(2000)

                //          cy.get('#grossIncomeInput').type(item.data.grossIncomeInput)

                cy.get('#netIncomeInput').clear().type(item.data.netIncomeInput)

                cy.get('#otherIncomeInput').clear().type(item.data.otherIncomeInput)

                cy.get('[name="incomeFrequency"]').select(2)

                cy.get('[name="salaryDay"]').select(1)

                // cy.get("#profileForm > div:nth-child(6) > rps-button-strip")
                // .shadow().find("#inconsistent").shadow().find("button").click()

                // cy.get("#profileForm > div:nth-child(6) > rps-dropdown:nth-child(5)")
                // .shadow().find("div > div > select").select(2)

                // cy.get("#profileForm > div:nth-child(6) > rps-dropdown:nth-child(6)")
                // .shadow().find("div > div > select").select(2)

                //Your Monthly income necessary living expenses

                cy.get('#necessaryExpensesInput').clear().type(item.data.necessaryExpensesInput)

                cy.get('#repaymentsInput').clear().type(item.data.repaymentsInput)

                cy.get("#incomeForm").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click({force: true});
                cy.wait(40000)

                //Application Status

                cy.contains('Instalments')
                    .parent()


                cy.get("#accept").find("button").click({force: true});

                cy.wait(5000)

                //cy.get('#submit').should('have.text', '[confirmtext="Accept this offer"]').click()

                cy.get('input[type="file"]').attachFile(['Bank statement 1.pdf', 'Bank statement 2 1.pdf', 'Bank statement 3 1.pdf']);
                cy.contains('Uploaded 3/3').should('be.visible');

                cy.wait(100)

                cy.get('input[type="file"]').eq(1).attachFile(['ID - 1 1.pdf', 'ID - 2 1.pdf']);
                cy.contains('Uploaded 2/2').should('be.visible');

                //Banking Details

                cy.get("#documentsForm > div > rps-bank-details")
                    .find("rps-dropdown:nth-child(4)").find("div > div > select").select(0)

                cy.get('#accountNumberInput').clear().type(item.data.accountNumberInput)

                cy.get('#accountHolderInput').clear().type(item.data.accountHolderInput)

                cy.get("#documentsForm > div > rps-bank-details")
                    .find("rps-dropdown:nth-child(7)").find("div > div > select").select(1)

                cy.get("#documentsForm > div > rps-button").find('button').click({force: true});
                

                cy.wait(2000)


                cy.get("#body > div > div > rps-card > div > rps-ok-modal").find("#modal-close").find("svg").eq(0).click({force: true});

                 cy.get("#documentsForm").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click({force: true});

                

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
                    
                    cy.wait(4000)
                    cy.get("#body > div > div > rps-card > div > rps-ok-modal:nth-child(2)")
                    .find("#modal-close").find("svg").eq(0).click({force: true});
                      cy.wait(4000)

                    //cy.get("#agreementForm > rps-button").click({force: true});
                   // cy.get("#agreementForm > rps-button").find("button").click()
                    //             cy.window().then((win) => {
                    // cy.stub(win, 'open').as('windowOpen')
                    // })

                     cy.get("#agreementForm > rps-button").find("button > div.slot-default").click({force: true});

                    cy.wait(4000)
                   // cy.scrollTo('bottom');


                
                    

                // Now continue with the rest of the form
                // cy.getdocument.querySelector("#agreementForm > rps-button")
                cy.get("#agreementForm > rps-switch").find("#undefinedInput")
                    .click({force: true});

                 cy.wait(4000)

                cy.get("#agreementForm").find("div > form > div > slot > rps-standard-buttons")
                .find("#submit").find("button > div.slot-default").click({force: true});

                 cy.wait(6000)

                    cy.get("#confirmSignAgreementModal").find("#modal-container > slot > div > rps-standard-buttons")
                .find("#submit > span").click()



                cy.wait(6000)

                cy.get("#logout").shadow().find("button").click({ force: true })

                // cy.wait(5000)

                // //DACCS

                // cy.visit("https://redkube.redpandasoftware.co.za/daccs-web")

                // cy.wait(4000)

                // cy.get("#root > rps-layout > div > rps-grid")
                // .find("div > div.grid > span:nth-child(26)").contains(item.data.id)

            })
        })
    })
})