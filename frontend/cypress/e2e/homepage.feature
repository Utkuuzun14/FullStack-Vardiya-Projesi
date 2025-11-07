# cypress/e2e/homepage.feature

Feature: Homepage - Shift Management (Vardiya Yönetimi)

  Scenario: Ana sayfa yüklendiğinde vardiya listesini ve formu gösterir
    Given I open the homepage
    Then I should see the page title "Event 1: Vardiya Yönetim Sistemi"
    And I should see the "Yeni Vardiya Ekle" form
    And I should see the "Mevcut Vardiyalar" list

  Scenario: Yeni vardiya (Sabahçı) oluşturma
    Given I open the homepage
    And I should see the "Yeni Vardiya Ekle" form
    
    When I fill in the shift name with "Test Sabahçısı"
    And I fill in the start time with "2025-12-02T08:00"
    And I fill in the end time with "2025-12-02T16:00"
    And I click the "Ekle" button
    
    Then I should see "Test Sabahçısı" in the shift list