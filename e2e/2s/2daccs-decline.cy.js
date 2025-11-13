
///<reference types="cypress"/>


describe('DACCS Approval Pending', () => {
    beforeEach(() => {
          cy.visit("https://redkube.redpandasoftware.co.za/daccs-web")

    })
    it('DACCS Approval Pending', () => { 

      
        cy.get("#root > rps-layout > div > div > rps-button-strip")
        .find("#Pending").click({force: true})

        cy.get("#root > rps-layout > div > rps-grid")
        .find("div > div.grid > span:nth-child(21) > rps-button-icon")
        .find("button > svg").eq(0).click()

        cy.get("#root > rps-layout > div > rps-form > rps-card:nth-child(4)")
        .find("div").should('exist').contains("Bank Statement 1")

        // cy.get("#root > rps-layout > div > rps-grid")
        // .find("div > div.grid > span:nth-child(21) > rps-button-icon")
        // .find("button > svg").eq(0).click()

        cy.get("#root > rps-layout > div > rps-form > div:nth-child(9) > rps-button.error")
        .find("button").click({force: true})

        cy.get("#declinedModal").find("#modal-container > slot > div > rps-standard-buttons")
        .find("#submit > span").click()

        })


    });
//})

