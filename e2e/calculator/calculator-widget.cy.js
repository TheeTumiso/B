///<reference types="cypress"/>

describe('landing Page', () => {
    beforeEach(() => {
        cy.visit('/')
    })


    //Adjusting loan amount ---        
    it('Sliding slider to Adjust loan amount', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.wait(1000)

                //slider slide
                cy.scrollTo('top');

                cy.get('#slider-canvas').then($canvas => {
                    const canvas = $canvas[0];
                    const rect = canvas.getBoundingClientRect();

                    // Adjust these to control how far the slider moves
                    const startX = rect.left + 10;      // starting position
                    const endX = rect.left + 50;       // ending position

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

                //Adding an amount (+10)

                cy.get("#body > div.container.hero-banner > div > div > div:nth-child(2) > rps-card > div.slider-container > div:nth-child(3) > rps-svg")
                    .find("svg").click()


                cy.wait(1000)

                cy.get("#body > div.container.hero-banner > div > div > div:nth-child(2) > rps-card > div:nth-child(6) > rps-svg")
                .find("svg > path:nth-child(2)").click({ force: true})

                cy.wait(3000)


            })
        })
    })



    //clicking repayment period/months options 
    it('clicking repayment period/months options ', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);


                cy.get('#slider-canvas')
                    .trigger('mousedown', { which: 2, pageX: 30, pageY: 50 })
                    .trigger('mousemove', { which: 1, pageX: 600, pageY: 200 })
                    .trigger('mouseup')


                cy.scrollTo('top');

                cy.wait(500)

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

    //Information icon
    it('clicking the information icon', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get('#slider-canvas')
                    .trigger('mousedown', { which: 2, pageX: 30, pageY: 50 })
                    .trigger('mousemove', { which: 1, pageX: 600, pageY: 200 })
                    .trigger('mouseup')


                cy.scrollTo('top');

                cy.wait(500)

                cy.get("#body > div.container.hero-banner > div > div > div:nth-child(2) > rps-card > div > rps-svg")
                    .find("svg").click()

                cy.wait(1200)

                cy.get("#feesBreakdown")
                    .find("#modal-close").find("svg")
                    .click({ force: true })

            })
        })
    })
    it('Validation of Input Ranges', () => {

        cy.fixture('landing.json').then((item) => {
            item.forEach(item => {
                cy.log(item);

                cy.get('#slider-canvas').then($canvas => {
                    const rect = $canvas[0].getBoundingClientRect();
                    const startX = rect.left + 10;
                    const endX = rect.left + rect.width - 10;

                    cy.wrap($canvas)
                        .trigger('mousedown', { clientX: startX, clientY: rect.top + rect.height / 2 })
                        .trigger('mousemove', { clientX: endX, clientY: rect.top + rect.height / 2 })
                        .trigger('mouseup');
                });
                cy.scrollTo('top');

                cy.wait(300)

                //less than 1000
                cy.get('#slider-canvas').then($canvas => {
                    const rect = $canvas[0].getBoundingClientRect();
                    const startX = rect.left + 10;
                    const targetX = rect.left + rect.width * 0.01; // 30% of the slider

                    cy.wrap($canvas)
                        .trigger('mousedown', { clientX: startX, clientY: rect.top + rect.height / 2 })
                        .trigger('mousemove', { clientX: targetX, clientY: rect.top + rect.height / 2 })
                        .trigger('mouseup');
                });
                cy.scrollTo('top');



            })
        })
    })


})