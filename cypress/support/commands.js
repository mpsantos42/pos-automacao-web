Cypress.Commands.add('loginRapido', (email, senha) => {
  cy.visit('/')
  cy.visit('/login') //aqui
  cy.contains('Signup / Login').click()
  cy.get('input[data-qa="login-email"]').type(email)
  cy.get('input[data-qa="login-password"]').type(senha)
  cy.get('button[data-qa="login-button"]').click()
})
