describe('Test Case 6 - Contact Us Form', () => {
  it('Deve enviar mensagem de contato com sucesso', () => {
    cy.visit('/')
    cy.contains('Contact us').click()
    cy.contains('Get In Touch').should('be.visible')

    cy.get('input[data-qa="name"]').type('Marina QA')
    cy.get('input[data-qa="email"]').type('marina@teste.com')
    cy.get('input[data-qa="subject"]').type('Dúvida sobre automação')
    cy.get('textarea[data-qa="message"]').type('Mensagem de teste para contato.')
    cy.get('input[name="upload_file"]').selectFile('cypress/fixtures/imagem-exemplo.png')

    cy.get('input[data-qa="submit-button"]').click()
    cy.on('window:confirm', () => true)
    cy.contains('Success! Your details have been submitted successfully.').should('be.visible')
    cy.contains('Home').click()
    cy.url().should('eq', 'https://automationexercise.com/')
  })
})