/// <reference types="Cypress" />

describe('Tehtävä 1', () => {

  it('hakee Jamkin suomenkielisestä Wikipediasta ja vaihtaa kielen englanniksi', () => {

  cy.visit('https://fi.wikipedia.org/wiki/Wikipedia:Etusivu');

  cy.wait (3000)

  cy.get('#p-search > .cdx-button--fake-button > .vector-icon').click();

  cy.get('input[name="search"]:visible').type('Jamk{enter}')

  cy.url().should('include', encodeURIComponent('Jyväskylän_ammattikorkeakoulu'));

  cy.get('#mwig').scrollIntoView().should('be.visible');

  cy.wait(5000)

  cy.get('#p-lang-btn-checkbox').click();
  
  cy.get('#v-0-option-0 > .uls-rewrite__language-item-title > a').click();

  cy.url().should('include', 'https://en.wikipedia.org/wiki/JAMK_University_of_Applied_Sciences');
  });
});