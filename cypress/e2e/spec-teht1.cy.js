/// <reference types="Cypress" />

describe('Tehtävä 1', () => {

  it('clicking "type" shows the right heading', () => {

    cy.visit('https://fi.wikipedia.org/wiki/Wikipedia:Etusivu');

    cy.wait (3000)

    cy.get('#p-search > .cdx-button--fake-button > .vector-icon').click();

    cy.get('#searchInput').type('Jamk')

    cy 

  



    

  });
});