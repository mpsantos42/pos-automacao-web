describe('Test Case 8 - Verify All Products and product detail page', () => {
  it('Deve acessar a lista de produtos e verificar detalhes', () => {
    cy.visit('/')
    cy.contains('Products').click()
    cy.url().should('include', '/products')
    cy.contains('All Products').should('be.visible')
    cy.get('.features_items').should('be.visible')
    cy.contains('View Product').first().click()
    cy.contains('Category').should('be.visible')
    cy.contains('Rs').should('be.visible')
    cy.contains('Availability').should('be.visible')
    cy.contains('Condition').should('be.visible')
    cy.contains('Brand').should('be.visible')
  })
})

describe('Test Case 9 - Search Product', () => {
  it('Deve buscar produto e listar resultados', () => {
    cy.visit('/')
    cy.contains('Products').click()
    cy.url().should('include', '/products')
    cy.get('#search_product').type('Dress')
    cy.get('#submit_search').click()
    cy.contains('Searched Products').should('be.visible')
    cy.get('.productinfo.text-center').should('contain', 'Dress')
  })
})