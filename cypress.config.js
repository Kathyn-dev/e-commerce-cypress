require('dotenv').config();
const { defineConfig } = require("cypress");
const fs_extra = require('fs-extra');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const dayjs = require('dayjs');
const timestamp = dayjs().format('YYYY-MM-DD_HH-mm-ss');

module.exports = defineConfig({
  //Mochawesome configuration
  chromeWebSecurity: false,
  screenshotsFolder: 'cypress/screenshots',
  screenshotOnRunFailure: true,

  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true,
    saveJson: true,
    reportFilename: `report-${timestamp}`,
    embeddedScreenshots: true,
    inlineAssets: true,
  },

  e2e: {
    env: {
      CY_USER_LOGIN: process.env.CY_USER_LOGIN,
      CY_PASSWORD_LOGIN: process.env.CY_PASSWORD_LOGIN,
      CY_URL_BASE: process.env.CY_URL_BASE,
      CY_ENVIRONMENT: process.env.CY_ENVIRONMENT,
    },

    setupNodeEvents(on, config) {
      //------------------------------------------------
      // ---- ENV VARIABLES
      //------------------------------------------------

      const envFile = `.env.${process.env.ENVIRONMENT}`;

      const envConfig = dotenv.config({ path: envFile }).parsed;
      if (envConfig) {
        config.env = {
          ...config.env,
          ...envConfig,
        };
        config.baseUrl = envConfig.CY_URL_BASE
      }

      //------------------------------------------------
      // ---- DATE/TIME LOG
      //------------------------------------------------

      const date = new Date();

      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Janeiro é 0
      const day = String(date.getDate()).padStart(2, '0');
      
      const formattedDate = `${year}/${month}/${day}`;
      
      const hour = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');
      
      const formattedTime = `${hour}:${minutes}:${seconds}`;
      
      const dateTime = `${formattedDate} ${formattedTime}`;
      
      console.log('===================================================');
      console.log(`🕒 Test started on: ${dateTime}`);
      console.log('===================================================');

      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
  },
});
