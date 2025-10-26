describe('Sample test to launch the application under test', () => {
  it('Open Simplilarn', () => {
    cy.visit('https://www.simplilearn.com/')
  })


  it('Open Google', () => {
    cy.visit('https://www.google.com/')
  })
   it('Swaglabs', () => {
    cy.visit('https://www.saucedemo.com/')
    
    //verify the title
    cy.title().should('eq','Swag Labs')
   
    //verify the logo
    cy.get('div[class="login_logo"]').should('be.visible')
    
    //verify the text of the logo
    cy.get('div[class="login_logo"]').should('have.text','Swag Labs')
    
    //verify the username is visble
    cy.get('input[id="user-name"]').should('be.visible')
    
    //verify the username is visble
    cy.get('input[id="password"]').should('be.visible')  
    
    //login button is visible
    cy.get('input[id="login-button"]').should('be.visible') 

    //verify the text of the login button
    cy.get('input[id="login-button"]').should('have.value','Login') 

  })
})
