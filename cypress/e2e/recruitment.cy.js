import loginPage from "../support/loginPage"
import recruitmentPage from "../support/recruitmentPage"
import loginData from "../fixtures/loginData.json"
import recruitmentData from "../fixtures/recruitmentData.json"

describe('Scenario Verifikasi Menu Recruitment OrangeHRM', () => {

    // dijalankan sebelum setiap test case: login dulu
    beforeEach(() => {
        loginPage.visitPage()
        loginPage.inputUsername(loginData.validUsername)
        loginPage.inputPassword(loginData.validPassword)
        loginPage.clickLoginBtn()
        loginPage.assertionLogin()
    })

    it('TC001 - Membuka menu Recruitment dan data kandidat tampil', () => {
        recruitmentPage.interceptCandidates()
        recruitmentPage.clickMenuRecruitment()
        recruitmentPage.assertionRecruitmentPage()
        recruitmentPage.assertionApiCandidates()
        recruitmentPage.assertionTabelTampil()
    })

    it('TC002 - Filter kandidat berdasarkan Status', () => {
        recruitmentPage.visitPage()
        recruitmentPage.pilihStatus()
        recruitmentPage.interceptCandidates()
        recruitmentPage.clickSearchBtn()
        recruitmentPage.assertionApiCandidates()
    })

    it('TC003 - Filter kandidat berdasarkan Job Title', () => {
        recruitmentPage.visitPage()
        recruitmentPage.pilihJobTitle()
        recruitmentPage.interceptCandidates()
        recruitmentPage.clickSearchBtn()
        recruitmentPage.assertionApiCandidates()
    })

    it('TC004 - Mencari kandidat dengan keyword yang tidak ada', () => {
        recruitmentPage.visitPage()
        recruitmentPage.inputKeyword(recruitmentData.keywordTidakAda)
        recruitmentPage.clickSearchBtn()
        recruitmentPage.assertionTidakAdaData()
    })

    it('TC005 - Reset filter Status', () => {
        recruitmentPage.visitPage()
        recruitmentPage.pilihStatus()
        recruitmentPage.clickResetBtn()
        recruitmentPage.assertionStatusKosong()
    })

    it('TC006 - Membuka form Add Candidate', () => {
        recruitmentPage.visitPage()
        recruitmentPage.clickAddBtn()
        recruitmentPage.assertionAddPage()
    })

    it('TC007 - Simpan form Add Candidate dalam keadaan kosong', () => {
        recruitmentPage.visitPage()
        recruitmentPage.clickAddBtn()
        recruitmentPage.clickSaveBtn()
        recruitmentPage.assertionRequired()
    })

    it('TC008 - Simpan form Add Candidate dengan email tidak valid', () => {
        recruitmentPage.visitPage()
        recruitmentPage.clickAddBtn()
        recruitmentPage.inputFirstName(recruitmentData.firstName)
        recruitmentPage.inputLastName(recruitmentData.lastName)
        recruitmentPage.inputEmail(recruitmentData.emailSalah)
        recruitmentPage.clickSaveBtn()
        recruitmentPage.assertionEmailSalah()
    })

})