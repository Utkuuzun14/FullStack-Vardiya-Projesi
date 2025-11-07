class Event < ApplicationRecord
  belongs_to :organizer
  has_many :tickets, dependent: :destroy
  
  # N:M İlişkisi 1: Konuşmacılar
  has_and_belongs_to_many :speakers 
  
  # N:M İlişkisi 2: Ticket üzerinden User (Katılımcı)
  has_many :users, through: :tickets

  # YENİ EKLENEN VARDİYA İLİŞKİSİ:
  has_many :shifts, dependent: :destroy
end