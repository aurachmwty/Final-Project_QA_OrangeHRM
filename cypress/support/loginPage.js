class loginPage{
    visitPage(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }
    interceptLogin(){
        cy.intercept('POST','**/auth/validate').as('loginApi')
    }
    inputUsername(username){
        cy.get('input[name="username"]').type(username)
    }
    inputPassword(password){
        cy.get('input[name="password"]').type(password)
    }
    inputPasswordEnter(password){
        // ketik password lalu tekan tombol Enter
        cy.get('input[name="password"]').type(password + '{enter}')
    }
    clickLoginBtn(){
        cy.get('button[type="submit"]').should('be.visible').click()
    }
    clickForgotLink(){
        cy.contains('Forgot your password?').click()
    }
    inputResetUsername(username){
        cy.get('input[name="username"]').type(username)
    }
    clickResetBtn(){
        cy.get('button[type="submit"]').click()
    }
    clickLogout(){
        cy.get('.oxd-userdropdown-tab').click()
        cy.contains('Logout').click()
    }
    assertionLogin(){
        cy.url().should('include','/dashboard')
    }
    assertionApiLogin(){
        cy.wait('@loginApi').its('response.statusCode').should('eq',302)
    }
    assertionInvalid(){
        cy.get('.oxd-alert-content-text').should('contain','Invalid credentials')
    }
    assertionRequired(){
        cy.get('.oxd-input-field-error-message').should('contain','Required')
    }
    assertionRequiredTotal(jumlah){
        cy.get('.oxd-input-field-error-message').should('have.length',jumlah)
    }
    assertionPasswordHidden(){
        cy.get('input[name="password"]').should('have.attr','type','password')
    }
    assertionElemenLogin(){
        cy.get('input[name="username"]').should('be.visible')
        cy.get('input[name="password"]').should('be.visible')
        cy.get('button[type="submit"]').should('be.visible')
        cy.contains('Forgot your password?').should('be.visible')
    }
    assertionResetPage(){
        cy.url().should('include','requestPasswordResetCode')
    }
    assertionResetDiproses(){
        // setelah klik Reset, sistem memproses permintaan dan pindah ke halaman hasil
        cy.url().should('include','sendPasswordReset')
    }
    assertionLoginPage(){
        cy.url().should('include','/auth/login')
    }
}

export default new loginPage()