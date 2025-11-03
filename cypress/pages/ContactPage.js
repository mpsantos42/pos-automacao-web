class ContactPage {
  preencherFormularioContato(nome, email, assunto, mensagem) {
    cy.get('input[data-qa="name"]').type(nome)
    cy.get('input[data-qa="email"]').type(email)
    cy.get('input[data-qa="subject"]').type(assunto)
    cy.get('textarea[data-qa="message"]').type(mensagem)
  }

  anexarArquivo(caminho) {
    cy.get('input[name="upload_file"]').selectFile(caminho)
  }

  enviarFormulario() {
    cy.get('input[data-qa="submit-button"]').click()
    cy.on('window:confirm', () => true)
  }

  validarSucesso() {
    cy.contains('Success! Your details have been submitted successfully.').should('be.visible')
  }
}

export default new ContactPage()