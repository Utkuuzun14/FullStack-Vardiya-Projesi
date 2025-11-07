# db/seeds.rb

# Temizlik
Ticket.destroy_all
Event.destroy_all
Organizer.destroy_all
Speaker.destroy_all
User.destroy_all
# Ara tabloyu temizleme (Active Record ile ilişkisi olmadığı için manuel)
ActiveRecord::Base.connection.execute("DELETE FROM events_speakers;") 

puts "Veri tabanı temizlendi."

# 1. Organizatör
org1 = Organizer.create!(name: "Tech Summit Co.", contact_email: "contact@techsummit.com")

# 2. Konuşmacılar
spk1 = Speaker.create!(name: "Dr. Ayşe Tekin", bio: "Yapay Zeka Uzmanı")
spk2 = Speaker.create!(name: "Bora Demir", bio: "Cloud Mimar")

# 3. Kullanıcılar/Katılımcılar
user1 = User.create!(name: "Can Kaya", email: "can@mail.com")
user2 = User.create!(name: "Deniz Ece", email: "deniz@mail.com")

# 4. Etkinlik
event1 = org1.events.create!(
  title: "Yapay Zeka ve Bulut Konferansı", 
  date: Date.today.next_week, 
  location: "İstanbul Kongre Merkezi"
)

# 5. Konuşmacı-Etkinlik İlişkisi (N:M Kurulumu)
event1.speakers << [spk1, spk2] 

# 6. Biletler (Ticket)
ticket1 = event1.tickets.create!(user: user1, price: 500.00, purchased_at: DateTime.now.ago(1.day))
ticket2 = event1.tickets.create!(user: user2, price: 500.00, purchased_at: DateTime.now.ago(12.hours))

puts "Test verileri başarıyla oluşturuldu."