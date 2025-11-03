class SignupPage {
  iniciarCadastro(nome, email) {
    cy.get('input[data-qa="signup-name"]').type(nome)
    cy.get('input[data-qa="signup-email"]').type(email)
    cy.get('button[data-qa="signup-button"]').click()
  }

  preencherFormulario() {
    cy.get('#id_gender2').check()
    cy.get('#password').type('Senha123!')
    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1991')
    cy.get('#first_name').type('Marina')
    cy.get('#last_name').type('Santos')
    cy.get('#address1').type('Rua Automação 123')
    cy.get('#country').select('Canada')
    cy.get('#state').type('SP')
    cy.get('#city').type('São Paulo')
    cy.get('#zipcode').type('1234567')
    cy.get('#mobile_number').type('11999999999')
    cy.get('button[data-qa="create-account"]').click()
  }

  validarCadastroSucesso() {
    cy.contains('Account Created!').should('be.visible')
  }

  clicarContinue() {
    cy.get('a[data-qa="continue-button"]').click()
  }
}

export default new SignupPage()