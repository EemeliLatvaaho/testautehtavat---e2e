/// <reference types="Cypress" />
/*
 * Yllä oleva rivi (mukaanlukien ///- merkit) Käynnistää IntelliSensen tälle kyseiselle tiedostolla, jonja avulla
 * näemme fuktioiden definitionit
 */

// describe - Mocha.js:n toiminto, joka kuvastaa tekstijoukkoa
describe('My First test', () => {
  // it- Mocha.js:n toiminto, joka kuvastaa yksittäistä testitapausta
  it('clicking "type" shows the right heading', () => {
    // cy. - viittaa Cypressin toimintoihin
    // visit - vieraillaan annetulla verkkosivulla
    cy.visit('http://example.cypress.io');

    //wait - odotetaan annetun millisekuntien ajan.
    cy.wait(5000);

    //contains - etsii DOM-elementin joka sisältää annetun arvon
    //click - klikataan DOM-elementtiä
    cy.contains('type').click();

    cy.wait(5000);

    //url - haetaan tämänhetkinen URL
    // should - jokin tulisi olla jotain, määritellään argumenteillä
    // include - sisältää jonkin annetun arvon
    cy.url().should('include', '/commands/actions');

    // get - haetaan DOM-elementti
    // type - kirjoitaan DOM - elementtiin
    // have.value - tarkisteaan, että valitussa elementissa on annettu arvo
    // piste-operaattorilla voidaan ketjuttaa komentoja
    cy.get('.action-email')
      .type('fake@email.com')
      .should('have.value', 'fake@email.com');
  });

  it('teht 1', function() {});
});