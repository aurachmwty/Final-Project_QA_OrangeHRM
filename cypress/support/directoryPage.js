class directoryPage{
    visitPage(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
    }
    interceptDirectory(){
        cy.intercept('GET','**/api/v2/directory/employees*').as('directoryApi')
    }
    clickMenuDirectory(){
        cy.contains('.oxd-main-menu-item','Directory').click()
    }
    inputEmployeeName(name){
        cy.get('input[placeholder="Type for hints..."]').type(name)
    }
    pilihAutocompletePertama(){
        cy.get('.oxd-autocomplete-option').first().click()
    }
    pilihJobTitle(){
        // dropdown Job Title = dropdown pertama, opsi ke-2 (opsi pertama "-- Select --")
        cy.get('.oxd-select-text').eq(0).click()
        cy.get('.oxd-select-option').eq(1).click()
    }
    pilihLocation(){
        // dropdown Location = dropdown kedua
        cy.get('.oxd-select-text').eq(1).click()
        cy.get('.oxd-select-option').eq(1).click()
    }
    clickSearchBtn(){
        cy.get('button[type="submit"]').click()
    }
    clickResetBtn(){
        cy.contains('button','Reset').click()
    }
    assertionDirectoryPage(){
        cy.url().should('include','/directory/viewDirectory')
    }
    assertionFilterTampil(){
        cy.contains('label','Employee Name').should('be.visible')
        cy.contains('label','Job Title').should('be.visible')
        cy.contains('label','Location').should('be.visible')
    }
    assertionApiDirectory(){
        cy.wait('@directoryApi').its('response.statusCode').should('eq',200)
    }
    assertionKartuTampil(){
        cy.get('.orangehrm-directory-card').should('have.length.greaterThan',0)
    }
    assertionNamaInvalid(){
        cy.get('.oxd-autocomplete-dropdown').should('contain','No Records Found')
    }
    assertionFilterKosong(){
        cy.get('.oxd-select-text').eq(0).should('contain','-- Select --')
        cy.get('.oxd-select-text').eq(1).should('contain','-- Select --')
    }
}

export default new directoryPage()