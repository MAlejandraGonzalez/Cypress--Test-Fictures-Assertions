/// <reference types="Cypress" />
//hooks  (describe / before / it)
// <-- comentario
// Individual Test --> it


describe('Test saucedemo', ()=> {
        // Hook = ejecutar algo antes comience la automatización
        before('Abrir la web de Login SauceDemo', ()=> {
          cy.intercept({resourceType: /xhr | fetch /},{log:false})
        });
        // Hook = ejecutar algo antes del siguiente it
        beforeEach('Abrir la web de Saucedemo', ()=> {
          cy.visit('https://www.saucedemo.com')
        });
          // Hook = ejecutar el test case de automatización      
        it('Test del Login de Saucedemo', ()=> {
            // escribo usuario
          cy.get('[data-test="username"]').type('standard_user')
          // escribo clave
          cy.get('#password').type('secret_sauce')
          cy.wait(2000)
          // click en el boton login
          cy.get('[data-test="login-button"]').click()
          cy.wait(2000)
          // click en el boton apertura de menu
          cy.get('#react-burger-menu-btn').click()
          cy.wait(2000)
            // click en el boton cierre de menu
          cy.get('#react-burger-cross-btn').click()
          cy.wait(2000)
            // click en el boton apertura de menu
          cy.get('#react-burger-menu-btn').click()
          cy.wait(2000)
            // click en la opción logout
          cy.get('[data-test="logout-sidebar-link"]').click()


         
        })
})


