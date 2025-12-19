import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200', // Ось це головне налаштування
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});