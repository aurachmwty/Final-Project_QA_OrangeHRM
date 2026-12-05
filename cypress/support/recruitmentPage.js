class recruitmentPage{
    visitPage(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    }
    interceptCandidates(){
        cy.intercept('GET','**/api/v2/recruitment/candidates*').as('candidatesApi')
    }
    clickMenuRecruitment(){
        cy.contains('.oxd-main-menu-item','Recruitment').click()
    }
    pilihStatus(){
        // cari dropdown berdasarkan label "Status", lalu pilih opsi ke-2
        cy.contains('label','Status').parents('.oxd-input-group').find('.oxd-select-text').click()
        cy.get('.oxd-select-option').eq(1).click()
    }
    pilihJobTitle(){
        // cari dropdown berdasarkan label "Job Title", lalu pilih opsi ke-2
        cy.contains('label','Job Title').parents('.oxd-input-group').find('.oxd-select-text').click()
        cy.get('.oxd-select-option').eq(1).click()
    }
    inputKeyword(keyword){
        cy.contains('label','Keywords').parents('.oxd-input-group').find('input').type(keyword)
    }
    clickSearchBtn(){
        cy.get('button[type="submit"]').click()
    }
    clickResetBtn(){
        cy.contains('button','Reset').click()
    }
    clickAddBtn(){
        cy.contains('button','Add').click()
    }
    clickSaveBtn(){
        cy.get('button[type="submit"]').click()
    }
    inputFirstName(firstName){
        cy.get('input[name="firstName"]').type(firstName)
    }
    inputLastName(lastName){
        cy.get('input[name="lastName"]').type(lastName)
    }
    inputEmail(email){
        cy.contains('label','Email').parents('.oxd-input-group').find('input').type(email)
    }
    assertionRecruitmentPage(){
        cy.url().should('include','/recruitment/viewCandidates')
    }
    assertionApiCandidates(){
        cy.wait('@candidatesApi').its('response.statusCode').should('eq',200)
    }
    assertionTabelTampil(){
        cy.get('.oxd-table-header').should('be.visible')
    }
    assertionTidakAdaData(){
        cy.contains('No Records Found').should('be.visible')
    }
    assertionStatusKosong(){
        cy.contains('label','Status').parents('.oxd-input-group').should('contain','-- Select --')
    }
    assertionAddPage(){
        cy.url().should('include','/recruitment/addCandidate')
    }
    assertionRequired(){
        cy.get('.oxd-input-field-error-message').should('contain','Required')
    }
    assertionEmailSalah(){
        cy.get('.oxd-input-field-error-message').should('contain','Expected format: admin@example.com')
    }
}

export default new recruitmentPage()