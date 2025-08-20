/// <reference types="cypress" />

describe('Fazendo testes de inclusão, alteração, remoção de um contato', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app')
    })
    
    it('Tem que preencher e adicionar o contato', () => {
        cy.get('[type="text"]').type('Arthur Vinicius')
        cy.get('[type="email"]').type('arthur@gmail.com')
        cy.get('[type="tel"]').type('81 955464435')
        cy.get('.adicionar').click()
    })

    it('Editar o contato', () => {
        cy.get(':nth-child(2) > .sc-gueYoa > .edit').click()
        cy.get('[type="text"]').clear().type('Vinicius')
        cy.get('[type="email"]').clear().type('vinicius@gmail.com')
        cy.get('[type="tel"]').clear().type('81 12345678')

        cy.get('.alterar').click()
    })

    it('Deve remover o contato', () => {
        cy.get(':nth-child(2) > .sc-gueYoa > .delete').click()
    })
})