class LoginPage {
  preencherLogin(email, senha) {
    cy.get('input[data-qa="login-email"]').type(email)
    cy.get('input[data-qa="login-password"]').type(senha)
  }

  clicarLogin() {
    cy.get('button[data-qa="login-button"]').click()
  }

  validarLoginSucesso() {
    cy.contains('Logged in as').should('be.visible')
  }

  validarErroLogin() {
    cy.contains('Your email or password is incorrect!').should('be.visible')
  }

  clicarLogout() {
    cy.contains('Logout').click()
  }
}

export default new LoginPage()