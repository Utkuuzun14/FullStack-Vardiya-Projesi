// src/pages/contact.tsx (YENİ HALİ - Eksik h2 eklendi)

import React, { useState, useEffect } from "react";

// Vardiya tipini tanımlıyoruz (index.tsx'teki ile aynı)
interface Shift {
  id: number;
  name: string;
  start_time: string;
  end_time: string;
  event_id: number; // Hangi etkinliğe ait olduğunu da alalım
}

// API adresi (Bu sefer event'e özel DEĞİL, genel liste)
const API_URL = "http://localhost:3000/api/v1/shifts";

export default function AllShiftsPage() {
  // Vardiyaları saklamak için state
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [loading, setLoading] = useState(true); // Yüklenme durumu

  // API'den tüm vardiyaları çeken fonksiyon
  const fetchAllShifts = async () => {
    try {
      const response = await fetch(API_URL);
      const data: Shift[] = await response.json();
      setShifts(data);
      console.log("Tüm vardiyalar çekildi:", data);
    } catch (error) {
      console.error("Tüm vardiyaları çekerken hata:", error);
    } finally {
      setLoading(false); // Yükleme bitti
    }
  };

  // Sayfa ilk yüklendiğinde vardiyaları çek
  useEffect(() => {
    fetchAllShifts();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Tüm Vardiyalar (Master List)</h1>
      <p>Sistemdeki tüm etkinliklere ait vardiyalar aşağıdadır.</p>

      <hr style={{ margin: "30px" }} />

      {/* --- EKSİK OLAN BAŞLIK BURAYA EKLENDİ --- */}
      <h2>Mevcut Vardiyalar</h2>
      {/* --- DEĞİŞİKLİK BİTTİ --- */}

      {loading ? (
        <p>Yükleniyor...</p>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '15px' }}>
          {shifts.length > 0 ? (
            shifts.map((shift) => (
              <div key={shift.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', minWidth: '250px' }}>
                <h3>{shift.name}</h3>
                <p>(Etkinlik ID: {shift.event_id})</p>
                <p>
                  <strong>Başlangıç:</strong> {new Date(shift.start_time).toLocaleString()}
                </p>
                <p>
                  <strong>Bitiş:</strong> {new Date(shift.end_time).toLocaleString()}
                </p>
              </div>
            ))
          ) : (
            <p>Sistemde hiç vardiya bulunamadı.</p>
          )}
        </div>
      )}
    </div>
  );
}