import loginPage from "../support/loginPage"
import directoryPage from "../support/directoryPage"
import loginData from "../fixtures/loginData.json"
import directoryData from "../fixtures/directoryData.json"

describe('Scenario Verifikasi Menu Directory OrangeHRM', () => {

    // dijalankan sebelum setiap test case: login dulu
    beforeEach(() => {
        loginPage.visitPage()
        loginPage.inputUsername(loginData.validUsername)
        loginPage.inputPassword(loginData.validPassword)
        loginPage.clickLoginBtn()
        loginPage.assertionLogin()
    })

    it('TC001 - Membuka menu Directory dan filter pencarian tampil', () => {
        directoryPage.clickMenuDirectory()
        directoryPage.assertionDirectoryPage()
        directoryPage.assertionFilterTampil()
    })

    it('TC002 - Data karyawan tampil saat halaman dibuka', () => {
        directoryPage.interceptDirectory()
        directoryPage.visitPage()
        directoryPage.assertionApiDirectory()
        directoryPage.assertionKartuTampil()
    })

    it('TC003 - Mencari karyawan dengan nama valid', () => {
        directoryPage.visitPage()
        directoryPage.inputEmployeeName(directoryData.validName)
        directoryPage.pilihAutocompletePertama()
        directoryPage.interceptDirectory()
        directoryPage.clickSearchBtn()
        directoryPage.assertionApiDirectory()
        directoryPage.assertionKartuTampil()
    })

    it('TC004 - Mencari karyawan dengan nama invalid', () => {
        directoryPage.visitPage()
        directoryPage.inputEmployeeName(directoryData.invalidName)
        directoryPage.assertionNamaInvalid()
    })

    it('TC005 - Filter berdasarkan Job Title', () => {
        directoryPage.visitPage()
        directoryPage.pilihJobTitle()
        directoryPage.interceptDirectory()
        directoryPage.clickSearchBtn()
        directoryPage.assertionApiDirectory()
    })

    it('TC006 - Filter berdasarkan Location', () => {
        directoryPage.visitPage()
        directoryPage.pilihLocation()
        directoryPage.interceptDirectory()
        directoryPage.clickSearchBtn()
        directoryPage.assertionApiDirectory()
    })

    it('TC007 - Filter kombinasi Job Title dan Location', () => {
        directoryPage.visitPage()
        directoryPage.pilihJobTitle()
        directoryPage.pilihLocation()
        directoryPage.interceptDirectory()
        directoryPage.clickSearchBtn()
        directoryPage.assertionApiDirectory()
    })

    it('TC008 - Reset filter Job Title dan Location', () => {
        directoryPage.visitPage()
        directoryPage.pilihJobTitle()
        directoryPage.pilihLocation()
        directoryPage.clickResetBtn()
        directoryPage.assertionFilterKosong()
    })

})