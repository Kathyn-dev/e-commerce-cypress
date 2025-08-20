/**
* @KatharynChaves
* Created AT: 20/08/2025
*/

export class LoginPage {


    elements = {
        credentialInput: () => cy.get('input[data-test="username"]'),
        passwordInput: () => cy.get('input[data-test="password"]'),
        loginButton: () => cy.get('input[data-test="login-button"]')
    };

    navigate() {
        cy.visit('/');
    }

    enterCredential(credential) {
        this.elements.credentialInput().clear().type(credential);
    }

    enterPassword(password) {
        this.elements.passwordInput().clear().type(password);
    }

    clickLogin() {
        this.elements.loginButton().click();
    }

    //------------------------------------------------
    // POM ROUTINES
    //------------------------------------------------
    login({ credential, password }) {
        console.log(this.test)
        this.navigate();
        this.enterCredential(credential);
        this.enterPassword(password);
        this.clickLogin();

    }

}