class User < ApplicationRecord
  has_many :tickets, dependent: :destroy
  has_many :events, through: :tickets
  
  # YENİ EKLENEN VARDİYA İLİŞKİLERİ:
  has_many :shift_assignments, dependent: :destroy
  has_many :shifts, through: :shift_assignments
end