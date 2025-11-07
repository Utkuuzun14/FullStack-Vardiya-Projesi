class Shift < ApplicationRecord
  belongs_to :event
  
  # YENİ EKLENEN KULLANICI İLİŞKİLERİ:
  has_many :shift_assignments, dependent: :destroy
  has_many :users, through: :shift_assignments
end