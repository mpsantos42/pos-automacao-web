class CartPage {
  clicarCheckout() {
    cy.contains('Proceed To Checkout').click()
  }
}

export default new CartPage()