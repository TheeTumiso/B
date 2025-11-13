
///<reference types="cypress"/>


describe('DACCS Filters', () => {
    beforeEach(() => {
        cy.visit("https://redkube.redpandasoftware.co.za/daccs-web")

    })
    it('User should be able to click on DACCS Filters e.g Pendding Deals', () => {


      cy.get("#root > rps-layout > div > div > rps-button-strip")
        .find("#Pending").click({force: true})
        cy.wait(500)

      // cy.get("#root > rps-layout > div > rps-grid")
      // .find("div > div.grid > span:nth-child(114)")
      // .should('contain.text', '9910065993082').then(() => {
      // cy.get('button.small.secondary').eq(6).click(); // first matching button

      cy.get('.grid ').should('contain.text', '9407015608084')
        .then(() => {
          cy.get("#root > rps-layout > div > rps-grid")
          .find("div > div.grid > span:nth-child(65) > rps-button-icon")
          .find("button").eq(0)       
      .click(); 

        })
     
      // cy.get("#root > rps-layout > div > rps-grid")
      // .find("div > div.grid").should('contain.text', '9910065993082')
      // .find("div > div.grid > span:nth-child(98) > rps-button-icon")
      // .find("button > svg > path:nth-child(2)").eq(0).click({force: true})
      

      // cy.get("#root > rps-layout > div > rps-grid")
      // .find("div > div.grid > span:nth-child(98) > rps-button-icon")
      // .find("button > svg > path:nth-child(2)").eq(0).click({force: true})


      // })

      // cy.get("#root > rps-layout > div > rps-grid")
      // .find("div > div.grid > span:nth-child(59)").contains('span.cell', "7408075499085")

      // cy.get("#root > rps-layout > div > rps-grid").should('be.visible').then(() => {
      //   cy.get("#root > rps-layout > div > rps-grid")
      //   .find("div > div.grid > span:nth-child(114)")
      //   .contains('7408075499085')
      // })


  //     cy.get('span.cell').contains('7910090476089')
  //       .then(() => {
  //   // Step 2: Traverse into the nested shadow DOMs manually
  //      cy.get("#root > rps-layout > div > rps-grid")
  //      .find("div > div.grid > span:nth-child(87) > rps-button-icon")
  //      .find("button > svg").eq(0)
  //     .click({force: true});
  // });


      // cy.get("#root > rps-layout > div > div > rps-button-strip")
      // .find("#Followup").click({force: true})
      // cy.wait(500)

      // cy.get("#root > rps-layout > div > div > rps-button-strip")
      // .find("#Declined").click({force: true})
      // cy.wait(500)


    })


});
//})

