/// <reference types="Cypress" />

describe('Tehtävä 2', () => {

  it('täyttää tilaajan tiedot, valitsee pizzan ja tarkistaa loppusumman', () => {

    cy.visit('https://tiko.jamk.fi/~imjar/fronttiper/esimteht/pizza_anim/');

    cy.wait (3000)

    cy.get('#nimi').type('Matti Meikäläinen')
    .should('have.value', 'Matti Meikäläinen');

    cy.get('#puhelin').type('0401345678')
    .should('have.value', '0401345678');

    cy.get('#sposti').type('matti.meikalainen@gmail.com')
    .should('have.value', 'matti.meikalainen@gmail.com');
    
    cy.get('#koko').select('Mega')

    cy.get('[for="Gluteeniton"]').click();

    cy.get('[for="Kinkku"]').click();

    cy.get('[for="Ananas"]').click();

    cy.get('#Salami').click();

    cy.get('#Kebab').click();
    
    cy.get('.lomake > :nth-child(8)').should('have.text', 'Hinta: 17.50 e');
  });
});