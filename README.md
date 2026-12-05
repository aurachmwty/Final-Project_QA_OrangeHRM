# Final Project QA - OrangeHRM Demo

Final project Bootcamp Quality Assurance Engineer Sanbercode: automation testing pada website [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com) menggunakan **Cypress** dengan format **Page Object Model (POM)**.

## Fitur yang Diuji

Setiap fitur memiliki 8 test case, sehingga total ada 24 test case.

| Fitur | File Test | Jumlah TC |
|---|---|---|
| Login | `cypress/e2e/login.cy.js` | 8 |
| Directory | `cypress/e2e/directory.cy.js` | 8 |
| Recruitment | `cypress/e2e/recruitment.cy.js` | 8 |

## Format Script

Script mengikuti format POM yang terdiri dari:

- **Action**: aksi pada halaman (visit, input, click) di file page object
- **Assertion**: verifikasi hasil yang diharapkan di file page object
- **Data**: data test dipisah di file JSON pada folder `fixtures`
- **Intercept**: memantau request ke server dengan `cy.intercept` (Login, Directory, Recruitment)

## Struktur Folder

```
cypress/
  e2e/
    login.cy.js
    directory.cy.js
    recruitment.cy.js
  fixtures/
    loginData.json
    directoryData.json
    recruitmentData.json
  support/
    e2e.js
    loginPage.js
    directoryPage.js
    recruitmentPage.js
cypress.config.js
```

## Cara Menjalankan

1. Pastikan [Node.js](https://nodejs.org) sudah terpasang.
2. Clone repository ini:
   ```bash
   git clone https://github.com/USERNAME/NAMA-REPO.git
   cd NAMA-REPO
   ```
3. Install dependency:
   ```bash
   npm install
   ```
4. Jalankan Cypress:
   ```bash
   # mode interaktif
   npx cypress open

   # mode headless (semua test)
   npx cypress run
   ```

## Teknologi

- Cypress
- JavaScript
- Page Object Model

## Pembuat

Aura Rachmawaty
