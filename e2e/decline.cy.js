// @ts-nocheck
///<reference types="cypress"/>

describe('New user is able to register and create a deal and get a declined response', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.wait(500)
    })

    //Entering personal details
    it('Declined response', () => {

        cy.fixture('decline.json').then((item) => {
            item.forEach(item => {
                cy.log(item);


                //cookie
                 cy.get('[name="acceptCookiesModal"]').find('button').click({force: true})
                 cy.wait(100)



                 cy.scrollTo('top');

                 cy.get('#slider-canvas').then($canvas => {
                    const canvas = $canvas[0];
                    const rect = canvas.getBoundingClientRect();

                    // Adjust these to control how far the slider moves
                    const startX = rect.left + 10;    
                    const endX = rect.left + 100;       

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

    

                //Minus an amount (-10)

                //Adding an amount (+10)

                cy.get("#body > div.container.hero-banner > div > div > div:nth-child(2) > rps-card > div.slider-container > div:nth-child(3) > rps-svg")
                    .find("svg").click()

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

                
                //if statement
                if(item.data.id=='7201170568080' && item.data.email=="Tumiso.Mvvana@iooredpandasioftware.co.za"){
                   cy.get('#otpInput').click({force: true});
                }
                else{
                     cy.get("#registerModal > div")
                     .should("have.text", "An account already exists,please login to continue with your application.")

                    cy.get("#registerModal > div > a").click({ force: true })

                    cy.get("#loginModal > rps-login")
                    .find("rps-form")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#cancel").click()
                }


                

                cy.wait(26000)

                cy.get("#otpModal > rps-form").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit").find("button > div.slot-default").click({ force: true })

                //First Page 
                cy.wait(5000)

                cy.get("#body > div > div > rps-card > div > rps-ok-modal.warning.sm").find("#modal-close")
                .find("svg").click()

                cy.get("#personalDetails > div:nth-child(2) > rps-name-and-title").find("rps-dropdown")
                    .find("div > div > select").select(3)

                cy.get("#personalDetails > div:nth-child(2) > rps-dropdown")
                    .find("div > div > select").select(4)


                //Contact Details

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

                cy.wait(2000)

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(3)")
                    .find("div > div > select").select(1)

                cy.get('#address-streetInput').clear().type(item.data.street)

                 cy.get('#address-cityInput').clear().type(item.data.city)

                cy.get('#address-postal-codeInput').clear().type(item.data.postalCode)

                cy.get("#addressForm > div > rps-address")
                    .find("rps-dropdown:nth-child(8)").find("div > div > select").select(6)

                cy.get("#addressForm")
                    .find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click()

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

                cy.get('#netIncomeInput').clear().type(item.data.netIncomeInput)

                cy.get('#otherIncomeInput').clear().type(item.data.otherIncomeInput)

                cy.get('[name="incomeFrequency"]').select(2)

                cy.get('[name="salaryDay"]').select(1)

                //Your Monthly income necessary living expenses

                cy.get('#necessaryExpensesInput').clear().type(item.data.necessaryExpensesInput)

                cy.get('#repaymentsInput').clear().type(item.data.repaymentsInput)

                cy.get("#incomeForm").find("div > form > div > slot > rps-standard-buttons")
                    .find("#submit > span").click({force: true});
                cy.wait(40000)

                //Application Status
               
                 cy.wait(500)

                cy.get("#logout").shadow().find("button").click({ force: true })

                // cy.wait(5000)

                // //DACCS

                // cy.visit("https://redkube.redpandasoftware.co.za/daccs-web")

                // cy.wait(4000)


  
            })
        })
    })
})