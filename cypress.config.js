module.exports = {
  e2e: {
    baseUrl: "http://localhost:3000/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  mobile: {
    viewportWidth: 375,
    viewportHeight: 812,
  },
  laptop: {
    viewportWidth: 1366,
    viewportHeight: 768,
  }
}; 

