/// <reference types="Cypress" />


describe('Test IW.com.ar', ()=> {


    it('Abrir la web de IW Select', ()=> {
        // carga la pàgina
        cy.visit('https://institutoweb.com.ar/test/test2/select.html')
        cy.get('select').select('value3') // Canadá 3° renglón - nro 2
        cy.screenshot('imagen.png')
        cy.wait(3000)
        cy.get('select').select('España') // España 1° renglón - nro 0
        cy.wait(3000)
        cy.get('select').select(1) // Colombia 2° renglón - nro 1
        cy.wait(3000)        


    })
})



