/// <reference types="Cypress" />
//hooks  (describe / before / it)
// <-- comentario
// Individual Test --> it


describe('Test IW.com.ar', ()=> {


it('Abrir la web de IW Login', ()=> {
    // carga la pàgina
    cy.visit('https://institutoweb.com.ar/test/login.html')


    /* ==== Generated with Cypress Studio ==== */
    cy.get('#tuusuario').type('Maria');
    cy.get('#tuclave').type('miclave1234');
    cy.get('#tumail').type('maria@hotmail.com');
    cy.get(':nth-child(8)').click();
    cy.get('#volver').click();
    /* ==== End Cypress Studio ==== */
})
})  


