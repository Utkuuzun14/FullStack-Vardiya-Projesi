import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I open the homepage", () => {
  cy.visit("http://localhost:3001");
  // cy.contains("Home");
});

Given("I open the about page", () => {
  cy.visit("http://localhost:3001/about");
  // cy.contains("About");
});

Given("I open the contact page", () => {
  cy.visit("http://localhost:3001/contact");
  // cy.contains("Contact");
});

Then("the page should load successfully", () => {
  cy.url().should("include", "http://localhost:3001");
});

Then("I should see About in the URL", () => {
  cy.url().should("include", "/about");
});

// --- DEĞİŞİKLİK BURADA ---
Then("The contact form should exist", () => {
  // Not: Seçiciyi (selector) daha spesifik hale getirdik
  // ve contact.tsx dosyasındaki id ile eşleştirdik.
  cy.get("#contact-form").should("be.visible");
});
// --- DEĞİŞİKLİK BİTTİ ---

Then("I should see the page title", () => {
  // Not: "h1" de genel bir seçicidir. 
  // Sayfa başlığın farklı bir etiketteyse (h2 gibi) veya
  // class="page-title" gibi bir özelliği varsa onu kullanmalısın.
  cy.get("h1").should("be.visible");
});
// cypress/e2e/step_definitions/pages.steps.js DOSYASININ SONUNA EKLE:

// Zaten "I should see the page title" adımın vardı, onu güncelliyoruz:
// ESKİSİNİ SİLİP BUNU EKLE (veya bunu direkt eskisinin yerine koy):
Then("I should see the page title {string}", (expectedTitle) => {
  // Sadece h1 var mı diye değil, içinde doğru başlık var mı diye de kontrol et
  cy.get("h1").should("be.visible").and("contain.text", expectedTitle);
});

// YENİ ADIM: Formu kontrol et
Then("I should see the {string} form", (formTitle) => {
  cy.contains("h2", formTitle).should("be.visible");
  // Formun kendisinin de görünür olduğunu kontrol et
  cy.get("form").should("be.visible");
});

// YENİ ADIM: Listeyi kontrol et
Then("I should see the {string} list", (listTitle) => {
  cy.contains("h2", listTitle).should("be.visible");
});

// cypress/e2e/step_definitions/pages.steps.js DOSYASININ SONUNA EKLE:

// --- YENİ VARDİYA OLUŞTURMA (FORM) ADIMLARI ---

When("I fill in the shift name with {string}", (shiftName) => {
  // "Vardiya Adı" label'ını bul, onun ilişkili olduğu input'a yaz
  cy.contains("label", "Vardiya Adı").next("input").type(shiftName);
});

When("I fill in the start time with {string}", (startTime) => {
  // "Başlangıç Zamanı" label'ını bul, onun ilişkili olduğu input'a yaz
  cy.contains("label", "Başlangıç Zamanı").next("input").type(startTime);
});

When("I fill in the end time with {string}", (endTime) => {
  // "Bitiş Zamanı" label'ını bul, onun ilişkili olduğu input'a yaz
  cy.contains("label", "Bitiş Zamanı").next("input").type(endTime);
});

When("I click the {string} button", (buttonText) => {
  cy.contains("button", buttonText).click();
});

Then("I should see {string} in the shift list", (shiftName) => {
  // "Mevcut Vardiyalar" listesini içeren div'i bul
  cy.contains("h2", "Mevcut Vardiyalar")
    .next("div") // Listenin olduğu div'e git
    .contains("h3", shiftName) // İçinde "Test Sabahçısı" başlığını ara
    .should("be.visible"); // Ve görünür olduğundan emin ol
});
// cypress/e2e/step_definitions/pages.steps.js DOSYASININ SONUNA EKLE:

// --- PERSONEL ATAMA (ABOUT PAGE) TEST ADIMLARI ---

Then("I should see the staff member {string}", (staffName) => {
  // data-testid="user-card-Ali" (ismin ilk kelimesini alıyoruz)
  const testId = `user-card-${staffName.split(' ')[0]}`;
  cy.get(`[data-testid="${testId}"]`).should("be.visible").and("contain.text", staffName);
});

When("I select the shift containing {string} for {string}", (shiftName, staffName) => {
  // 'Ali Veli' kartını bul
  const testId = `user-card-${staffName.split(' ')[0]}`;
  cy.get(`[data-testid="${testId}"]`).within(() => {
    // Kartın İÇİNDEKİ (within) dropdown'ı bul
    // .select() komutu tam metin veya 'value' (değer) ile çalışır.
    // Biz 'Sabahçı' kelimesini içeren <option> elementinin 'value' (ID) değerini
    // alıp onu seçeceğiz.
    cy.get('[data-testid="shift-select"] option')
      .contains(shiftName)
      .invoke('val') // 'Sabahçı'yı içeren option'ın 'value' (ID) değerini al
      .then((shiftValue) => {
        // O ID değerini kullanarak ana select elementini seç
        cy.get('[data-testid="shift-select"]').select(shiftValue);
      });
  });
});

When("I click the {string} button for {string}", (buttonText, staffName) => {
  // 'Ali Veli' kartını bul
  const testId = `user-card-${staffName.split(' ')[0]}`;
  cy.get(`[data-testid="${testId}"]`).within(() => {
    // Kartın İÇİNDEKİ 'Ata' butonunu bul ve tıkla
    cy.get('[data-testid="assign-button"]').contains(buttonText).click();
  });
});

Then("I should see a success alert containing {string}", (alertText) => {
  // Cypress'in 'window:alert' olayını dinlemesini sağla
  cy.on("window:alert", (str) => {
    // Alert metninin beklediğimiz metni içerdiğini doğrula
    expect(str).to.contain(alertText);
  });
});