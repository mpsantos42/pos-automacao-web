describe('Test Case 10 - Verify Subscription in Home Page', () => {
  it('Deve realizar inscrição no rodapé', () => {
    cy.visit('/')
    cy.scrollTo('bottom')
    cy.contains('Subscription').should('be.visible')
    cy.get('#susbscribe_email').type(`marina${Date.now()}@teste.com`)
    cy.get('#subscribe').click()
    cy.contains('You have been successfully subscribed!').should('be.visible')
  })
})