import loginPage from "../support/loginPage"
import loginData from "../fixtures/loginData.json"

describe('Scenario Verifikasi Fitur Login OrangeHRM', () => {

    it('TC001 - Login valid dengan klik tombol Login', () => {
        loginPage.visitPage()
        loginPage.interceptLogin()
        loginPage.inputUsername(loginData.validUsername)
        loginPage.inputPassword(loginData.validPassword)``
        loginPage.clickLoginBtn()
        loginPage.assertionApiLogin()
        loginPage.assertionLogin()
    })

    it('TC002 - Login valid dengan tombol Enter', () => {
        loginPage.visitPage()
        loginPage.inputUsername(loginData.validUsername)
        loginPage.inputPasswordEnter(loginData.validPassword)
        loginPage.assertionLogin()
    })

    it('TC003 - Login dengan kredensial salah (username salah & password salah)', () => {
        // skenario 1: username salah
        loginPage.visitPage()
        loginPage.inputUsername(loginData.invalidUsername)
        loginPage.inputPassword(loginData.validPassword)
        loginPage.clickLoginBtn()
        loginPage.assertionInvalid()

        // skenario 2: password salah
        loginPage.visitPage()
        loginPage.inputUsername(loginData.validUsername)
        loginPage.inputPassword(loginData.invalidPassword)
        loginPage.clickLoginBtn()
        loginPage.assertionInvalid()
    })

    it('TC004 - Login dengan field dikosongkan (username kosong, password kosong, keduanya kosong)', () => {
        // skenario 1: username kosong
        loginPage.visitPage()
        loginPage.inputPassword(loginData.validPassword)
        loginPage.clickLoginBtn()
        loginPage.assertionRequired()

        // skenario 2: password kosong
        loginPage.visitPage()
        loginPage.inputUsername(loginData.validUsername)
        loginPage.clickLoginBtn()
        loginPage.assertionRequired()

        // skenario 3: keduanya kosong
        loginPage.visitPage()
        loginPage.clickLoginBtn()
        loginPage.assertionRequiredTotal(2)
    })

    it('TC005 - Kolom password menyembunyikan karakter', () => {
        loginPage.visitPage()
        loginPage.inputPassword(loginData.validPassword)
        loginPage.assertionPasswordHidden()
    })

    it('TC006 - Akses dan proses reset password', () => {
        loginPage.visitPage()
        loginPage.clickForgotLink()
        loginPage.assertionResetPage()

        // reset dengan username kosong
        loginPage.clickResetBtn()
        loginPage.assertionRequired()

        // reset dengan username valid
        loginPage.inputResetUsername(loginData.validUsername)
        loginPage.clickResetBtn()
        loginPage.assertionResetDiproses()
    })

    it('TC007 - Elemen halaman login tampil lengkap', () => {
        loginPage.visitPage()
        loginPage.assertionElemenLogin()
    })

    it('TC008 - Logout kembali ke halaman login', () => {
        loginPage.visitPage()
        loginPage.inputUsername(loginData.validUsername)
        loginPage.inputPassword(loginData.validPassword)
        loginPage.clickLoginBtn()
        loginPage.assertionLogin()
        loginPage.clickLogout()
        loginPage.assertionLoginPage()
    })

})