// cypress.config.ts (DÜZELTİLMİŞ HALİ)
import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import createEsbuildPlugin from "@badeball/cypress-cucumber-preprocessor/esbuild";

export default defineConfig({
  e2e: {
    specPattern: "cypress/e2e/**/*.feature",
    baseUrl: "http://localhost:3001",

    video: true,
    
    // O HATALI SATIRI BURADAN SİL.

    async setupNodeEvents(on, config) {
      // Cucumber pluginini ekliyoruz
      await addCucumberPreprocessorPlugin(on, config);

      // Esbuild preprocessor’u bağlıyoruz
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)], 
        })
      );

      return config;
    },
  },
});