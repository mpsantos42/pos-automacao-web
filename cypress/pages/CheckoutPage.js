class CheckoutPage {
  validarEnderecoPedido() {
    cy.contains('Address Details').should('be.visible')
  }

  preencherMensagem(mensagem) {
    cy.get('textarea[name="message"]').type(mensagem)
  }

  clicarPlaceOrder() {
    cy.contains('Place Order').click()
  }

  preencherPagamento() {
    cy.get('[name="name_on_card"]').type('Marina QA')
    cy.get('[name="card_number"]').type('1234567812345678')
    cy.get('[name="cvc"]').type('123')
    cy.get('[name="expiry_month"]').type('12')
    cy.get('[name="expiry_year"]').type('2030')
    cy.get('#submit').click()
  }

  validarPedidoSucesso() {
    cy.contains('Your order has been placed successfully!').should('be.visible')
  }
}

export default new CheckoutPage()