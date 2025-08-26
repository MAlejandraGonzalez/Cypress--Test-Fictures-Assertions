const { defineConfig } = require("Cypress");

module.exports = defineConfig({
  e2e: {
    pageLoadTimeOut: 10000,
    experimentalStudio : true, //activo la grabacion de los test
    setupNodeEvents(on, config) {

      // implement node event listeners here  
    },
  },
});
