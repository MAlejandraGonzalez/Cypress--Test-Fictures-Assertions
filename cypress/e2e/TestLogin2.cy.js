/// <reference types="Cypress" />


describe('Test IW.com.ar', ()=> {
var datos_que_llegan


    beforeEach('Abrir la web de IW Login', ()=> {
     // carga la pàgina
     cy.visit('https://institutoweb.com.ar/test/login.html')
     
     cy.fixture('./data_test')              // relación test -> archivo de datos
            .then( test_json =>{            // entonces llega la conexión
            datos_que_llegan = test_json   // esperar que se lea el conjunto de datos del archivo
            })                        
    })


    it('Carga de datos en Login', ()=> {
    datos_que_llegan.forEach((renglon)=> {   // recorré los 3 conjuntos de datos uno por uno
       
        cy.get('#tuusuario').type(renglon.usuario);
        cy.get('#tuclave').type(renglon.clave);
        cy.get('#tumail').type(renglon.mail);
        cy.contains('Ingresar').click()  //busca el boton con la palabra 'Ingresar'
        cy.get('#volver').click(); // en la segunda página click en volver
    })


    })
    })


    

