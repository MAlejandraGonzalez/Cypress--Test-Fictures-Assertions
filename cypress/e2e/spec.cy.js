/// <reference types="Cypress" />
//hooks  <-- comentario
// Individual Test --> it


it('Abrir la web de google', function(){
  // carga la pàgina
       cy.visit('https://www.google.com')
       // espera 5 segundos
       cy.wait(5000)
       // selecciona el elemento cuadro de texto y lo completa con las palabras
       // "Comida Chiba" y genera un enter
       cy.get('#APjFqb').type("Comida Italiana{enter}")
})


