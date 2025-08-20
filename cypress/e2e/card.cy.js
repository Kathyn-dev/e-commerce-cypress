/**
* @KatharynFernandes
* Created AT: 20/08/2025
*/

//------------------------------------------------
// --- IMPORTS
//------------------------------------------------
import { LoginPage } from '../support/pageObject';

describe('▪️ TRY ADDING AN ITEM TO THE CART AND VERIFY IF IT HAS BEEN ADDED', () => {

  //------------------------------------------------
  // ARRANGE GLOBAL
  //------------------------------------------------
  const loginPage = new LoginPage();


  const swagLabs = {
      selectors: {
          addCartBackpack: () => cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'),
          removeBackpack: () => cy.get('[data-test="remove-sauce-labs-backpack"]'),
          btnCart: () => cy.get('a[data-test="shopping-cart-link"]'),
          nameIten:() => cy.get('div[data-test="inventory-item-name"]')
      },
  };

  //------------------------------------------------
  // --- Before each: Do the login and go to the page;
  //------------------------------------------------
  beforeEach(() => {
      cy.log(Cypress.config().baseUrl);

      cy.visit('/');

      // --- DEFAULT CREDENTIALS
      var credential = Cypress.env('CY_USER_LOGIN');
      var password = Cypress.env('CY_PASSWORD_LOGIN');

      loginPage.login({ credential, password });
  });

  it('1 - Test button add to Cart', () => {
    //------------------------------------------------
    // ACT
    //------------------------------------------------
    swagLabs.selectors.addCartBackpack().click();
    //------------------------------------------------
    // ASSERT
    //------------------------------------------------
    swagLabs.selectors.removeBackpack().should('be.visible');
});

it('2 - Validate if the item was added to the cart', () => {
  //------------------------------------------------
  // ACT
  //------------------------------------------------
  swagLabs.selectors.addCartBackpack().click();
  swagLabs.selectors.btnCart().click();
  //------------------------------------------------
  // ASSERT
  //------------------------------------------------
  swagLabs.selectors.nameIten().should('contain.text', 'Sauce Labs Backpack');
});


});