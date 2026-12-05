// Abaikan error JavaScript yang berasal dari website OrangeHRM
Cypress.on('uncaught:exception', () => {
    return false
})