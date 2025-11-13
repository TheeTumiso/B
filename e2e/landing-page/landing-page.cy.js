///<reference types="cypress"/>

describe('landing Page', () => {
    beforeEach(() => {
        cy.visit('/')
    })

    //FAQ icon
    it('clicking the FAQ icon', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#root > nav > div > ul > li:nth-child(1) > a")
                    .click()
                cy.wait(500)

                cy.get("#body > div > div > div > div:nth-child(2) > div:nth-child(2) > rps-input")
                    .find("#undefinedInput").should('exist')
                    .and('be.visible')
                    .type(item.data.searchQuestion)
                cy.wait(400)

                //back to homepage by clicking the (LoanZone) LOGO

                cy.get("#root > nav > div > div.logo > img")
                    .click()
                cy.wait(500)

            })
        })
    })

    //Information icon
    it('clicking the information icon', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#body > div.container.hero-banner > div > div > div:nth-child(2) > rps-card > div > rps-svg")
                    .find("svg").click()

                cy.wait(1000)

                cy.get("#feesBreakdown")
                    .find("#modal-close").find("svg")
                    .click({ force: true })

            })
        })
    })

    //Privacy and Policy
    it('Privacy and Policy', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#footer > footer > div > div.footer-right > ul > li:nth-child(2) > a")
                    .click()
                cy.wait(1500)

            })
        })
    })

    //Terms and Conditions
    it('Terms and Conditions', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#footer > footer > div > div.footer-right > ul > li:nth-child(1) > a")
                    .click()
                cy.wait(1500)

            })
        })
    })

    //clicking repayment period/months options 
    it('clicking repayment period/months options ', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#payment-months").find("#month1 > div")
                    .click({ force: true, multiple: true })
                cy.wait(100)

                cy.get("#payment-months").find("#month2 > div")
                    .click({ force: true, multiple: true })
                cy.wait(100)

                cy.get("#payment-months")
                    .find("div > div").click()
                cy.wait(100)

                //back to homepage by clicking the (LoanZone) LOGO

                cy.get("#root > nav > div > div.logo > img")
                    .click()
                cy.wait(100)

            })
        })
    })

    //Adjusting loan amount ---        
    it('Sliding slider to Adjust loan amount', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.wait(1000)


                // cy.get('#slider-canvas')
                //   .trigger('mousedown', { clientX: 190, clientY: 500 }) // Start drag 
                //   .trigger('mousemove', { clientX: 200, clientY: 30 }) // Move to new position
                //   .trigger('mouseup', { force: true });
                // cy.wait(1000)
                //slider slide

                cy.get('#slider-canvas')
                    .trigger('mousedown', { which: 2, pageX: 30, pageY:50 })
                    .trigger('mousemove', { which: 1, pageX: 600, pageY: 200 })
                    .trigger('mouseup')

                cy.wait(1000)


            })
        })
    })
    //Banks  --
    it('clicking the type of Banks allowed', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get("#body > div.container.hero-banner > div > div > div.hero-content > ul > li:nth-child(5) > rps-svg:nth-child(2)")
                    .find("svg")
                    .click()
                cy.wait(1000)

                // cy.get("#body > rps-ok-modal:nth-child(2)")
                //     .find("#modal-close").find("svg")
                //     .click({ force: true })

            })
        })
    })
})