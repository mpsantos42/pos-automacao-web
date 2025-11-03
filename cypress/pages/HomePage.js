class HomePage {
  acessarHome() {
    cy.visit('/')
  }

  clicarSignupLogin() {
    cy.contains('Signup / Login').click()
  }

  clicarContactUs() {
    cy.contains('Contact us').click()
  }

  clicarProdutos() {
    cy.contains('Products').click()
  }

  scrollAteRodape() {
    cy.scrollTo('bottom')
  }
}

export default new HomePage()