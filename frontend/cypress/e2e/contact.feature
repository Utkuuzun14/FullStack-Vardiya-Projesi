# cypress/e2e/contact.feature (YENİ HALİ)

Feature: Contact Page - All Shifts List (Tüm Vardiyalar)

  Scenario: Visit all shifts page
    Given I open the contact page
    Then I should see the page title "Tüm Vardiyalar (Master List)"
    And I should see the "Mevcut Vardiyalar" list
    
    # "Sabahçı" vardiyasının listede olduğunu kontrol et
    Then I should see "Sabahçı" in the shift list