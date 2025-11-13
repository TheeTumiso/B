
///<reference types="cypress"/>

describe('DACCS Filters', () => {
    beforeEach(() => {
          cy.visit("https://redkube.redpandasoftware.co.za/daccs-web")

    })
    it('User should be able to click on DACCS Filters e.g Pendding Deals', () => { 

      
      cy.get("#root > rps-layout > div > div > rps-button-strip")
        .find("#Pending").click({force: true})

        cy.get("#root > rps-layout > div > div > rps-button-strip")
        .find("#Pending").find("button").click({force: true})

        cy.get("#root > rps-layout > div > rps-grid")
        .find("div > div.grid > span:nth-child(21) > rps-button-icon")
        .find("button > svg").eq(0).click()

        cy.get("#root > rps-layout > div > rps-form")
        .find("div > form > div > slot > rps-standard-buttons")
        .find("#submit").find("button").click({force: true})

        cy.get("#approveModal").find("#modal-container > slot > div > rps-standard-buttons")
        .find("#submit > span").click()


        })


    });


