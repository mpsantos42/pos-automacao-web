class ProductPage {
  buscarProduto(nome) {
    cy.get('#search_product').type(nome)
    cy.get('#submit_search').click()
  }

  validarResultadoBusca(nome) {
    cy.contains('Searched Products').should('be.visible')
    cy.get('.productinfo.text-center').should('contain', nome)
  }

  clicarPrimeiroProduto() {
    cy.contains('View Product').first().click()
  }

  validarDetalhesProduto() {
    cy.contains('Category').should('be.visible')
    cy.contains('Price').should('be.visible')
  }

  adicionarPrimeiroAoCarrinho() {
    cy.contains('Add to cart').first().click()
  }

  clicarVerCarrinho() {
    cy.contains('View Cart').click()
  }
}

export default new ProductPage()