# cypress/e2e/about.feature (YENİ HALİ)

Feature: About Page - Staff Assignment (Personel Atama)

  Background: 
    Given I open the about page
    # (Bu 'Given' adımı 'pages.steps.js' dosyamızda zaten var)
    Then I should see the page title "Personel Listesi ve Vardiya Atama"
    # (Bu 'Then' adımı 'pages.steps.js' dosyamızda zaten var)

  Scenario: Assign a staff member to a shift (Personeli vardiyaya ata)
    # Test verisi olarak eklediğimiz 'Ali Veli'nin göründüğünü kontrol et
    Then I should see the staff member "Ali Veli"
    
    # 'Ali Veli' kartının içindeki dropdown'dan 'Sabahçı' vardiyasını seç
    # Not: Dropdown'da "Sabahçı (Event ID: 1)" gibi bir metin arayacağız
    When I select the shift containing "Sabahçı" for "Ali Veli"
    
    # 'Ali Veli' kartının içindeki 'Ata' butonuna tıkla
    And I click the "Ata" button for "Ali Veli"
    
    # Çıkan 'alert' (uyarı) mesajını onayla
    Then I should see a success alert containing "Başarılı! Ali Veli"