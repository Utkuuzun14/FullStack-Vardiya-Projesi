// src/pages/about.tsx (YENİ HALİ - Test ID'leri Eklenmiş)

import React, { useState, useEffect, FormEvent } from "react";

// Tipleri tanımlayalım
interface User {
  id: number;
  name: string;
  email: string;
}

interface Shift {
  id: number;
  name: string;
  start_time: string;
  end_time: string;
  event_id: number;
}

// API Adresleri
const USERS_API_URL = "http://localhost:3000/api/v1/users";
const SHIFTS_API_URL = "http://localhost:3000/api/v1/shifts"; // (Tüm vardiyalar)
const ASSIGN_API_URL = "http://localhost:3000/api/v1/shift_assignments";

export default function StaffPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedShifts, setSelectedShifts] = useState<{ [key: number]: string }>({});

  // Veri Çekme Fonksiyonu
  const fetchData = async () => {
    try {
      const [userResponse, shiftResponse] = await Promise.all([
        fetch(USERS_API_URL),
        fetch(SHIFTS_API_URL)
      ]);
      
      const usersData: User[] = await userResponse.json();
      const shiftsData: Shift[] = await shiftResponse.json();
      
      setUsers(usersData);
      setShifts(shiftsData);
      
      console.log("Kullanıcılar:", usersData);
      console.log("Vardiyalar:", shiftsData);
      
    } catch (error) {
      console.error("Veri çekerken hata:", error);
    } finally {
      setLoading(false);
    }
  };

  // Sayfa yüklendiğinde verileri çek
  useEffect(() => {
    fetchData();
  }, []);

  // Form (Ata Butonu) Gönderme Fonksiyonu
  const handleAssign = async (e: FormEvent, userId: number) => {
    e.preventDefault();
    const shiftId = selectedShifts[userId];

    if (!shiftId) {
      alert("Lütfen bir vardiya seçin!");
      return;
    }

    console.log(`User ${userId} -> Shift ${shiftId} atanıyor...`);

    try {
      const response = await fetch(ASSIGN_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shift_assignment: {
            user_id: userId,
            shift_id: parseInt(shiftId)
          }
        })
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Başarılı! ${result.user.name} kullanıcısı ${result.shift.name} vardiyasına atandı.`);
      } else {
        alert("Atama başarısız oldu.");
      }
    } catch (error) {
      console.error("Atama sırasında hata:", error);
    }
  };

  // Dropdown listesinde seçim değiştiğinde state'i güncelleyen fonksiyon
  const handleSelectionChange = (userId: number, shiftId: string) => {
    setSelectedShifts(prev => ({
      ...prev,
      [userId]: shiftId
    }));
  };

  // --- JSX (Sayfa Görünümü) ---
  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Personel Listesi ve Vardiya Atama</h1>
      <p>Sistemdeki tüm personel ve vardiya atama arayüzü.</p>

      <hr style={{ margin: "30px" }} />

      {loading ? (
        <p>Yükleniyor...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          {users.length > 0 ? (
            users.map((user) => (
              // TEST ID 1: Her personel kartı için (İsmin ilk kelimesini alıyoruz)
              <div 
                key={user.id} 
                style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '400px' }}
                data-testid={`user-card-${user.name.split(' ')[0]}`} // Örn: data-testid="user-card-Ali"
              >
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                
                {/* Her personel için ayrı bir atama formu */}
                <form onSubmit={(e) => handleAssign(e, user.id)}>
                  <select
                    // TEST ID 2: Her dropdown için
                    data-testid="shift-select" 
                    value={selectedShifts[user.id] || ""}
                    onChange={(e) => handleSelectionChange(user.id, e.target.value)}
                    required
                    style={{ marginRight: '10px', padding: '5px' }}
                  >
                    <option value="" disabled>Bir vardiya seçin...</option>
                    {/* Tüm vardiyaları (Sabahçı, Akşamcı vb.) listele */}
                    {shifts.map((shift) => (
                      <option key={shift.id} value={shift.id}>
                        {shift.name} (Event ID: {shift.event_id})
                      </option>
                    ))}
                  </select>
                  
                  <button 
                    type="submit" 
                    style={{ padding: '5px 10px' }}
                    // TEST ID 3: Her buton için
                    data-testid="assign-button"
                  >
                    Ata
                  </button>
                </form>
              </div>
            ))
          ) : (
            <p>Sistemde hiç kullanıcı bulunamadı.</p>
          )}
        </div>
      )}
    </div>
  );
}