# E-commerce Cypress Automation Project

This is an automation testing project using **Cypress**. The goal is to test functionalities of an online store (e.g., [SauceDemo](https://www.saucedemo.com/)) following QA best practices, such as **Page Object Model** and **environment variables** to manage different users and environments.

---

## 🔹 Project Structure

cypress/
├─ e2e/ # Contains the test files
├─ support/
│ ├─ pageObject/ # Page Object classes
│ │ ├─ Login.js
│ │ └─ index.js # Exports all classes
│ └─ commands.js # Custom Cypress commands
├─ fixtures/ # Test data (optional)
├─ screenshots/ # Screenshots generated during tests
├─ videos/ # Videos generated during tests
└─ reports/ # Mochawesome reports

yaml
Copiar
Editar

---

## 🔹 Technologies Used

- [Cypress](https://www.cypress.io/) – End-to-end testing framework  
- [Mochawesome](https://www.npmjs.com/package/cypress-mochawesome-reporter) – Detailed report generation  
- [Day.js](https://www.npmjs.com/package/dayjs/) – Date manipulation  
- [dotenv](https://www.npmjs.com/package/dotenv) – Environment variables  
- Page Object Model (POM) – Organizing pages and actions

---

## 🔹 Environment Variables

Environment variables allow you to separate **credentials, URLs, and configurations** for different environments (e.g., `standard`, `staging`, `production`).  

Example `.env.standard` file:

```env
CY_USER_LOGIN=standard_user
CY_PASSWORD_LOGIN=secret_sauce
CY_URL_BASE=https://www.saucedemo.com
CY_ENVIRONMENT=standard
```

It's recommended not to version .env files. Use .gitignore to keep them safe.

---
## 🔹 Setup

Install dependencies:


```
npm install
```

Run Cypress:

```
npm run open:standard   # Opens Cypress in the standard environment
npm run run:standard    # Runs the tests in the standard environment
```

The open:standard script automatically uses the .env.standard file.

---
## 🔹 Test Structure

🔹 Each page has its Page Object class (LoginPage, ProductPage, etc.)

🔹 Tests (e2e) use these classes to perform actions and assertions

🔹 Elements are located using data-test attributes for stable selectors

Example usage:

```
const loginPage = new LoginPage();

beforeEach(() => {
  cy.visit('/');
  loginPage.login({ credential: Cypress.env('CY_USER_LOGIN'), password: Cypress.env('CY_PASSWORD_LOGIN') });
});

it('should add an item to the cart', () => {
  cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible');
});
```

---
## 🔹 Reports

🔹 Tests generate Mochawesome reports in cypress/reports/

🔹 Screenshots and videos are saved automatically in cypress/screenshots/ and cypress/videos/

🔹 Report filenames include a timestamp to track test execution history

---
## 🔹 Best Practices Applied

🔹 Page Object Model (POM)

🔹 Environment variables for multiple users/environments

🔹 Elements located via data-test

🔹 Detailed, traceable reports

🔹 NPM scripts to easily open/run tests

---
## 🔹 How to Contribute

1. Create a feature or bugfix branch

2. Make clear, descriptive commits

3. Open a pull request describing your changes

---
## 🔹 Contact

Developed by Katharyn Chaves

Email: katharynsanches@gmail.com

GitHub: github.com/Kathyn-dev

linkedin: https://www.linkedin.com/in/katharyn-chaves-3a6777209/