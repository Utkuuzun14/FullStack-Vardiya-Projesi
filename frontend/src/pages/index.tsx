import React, { useState, useEffect, FormEvent } from "react";

// --- Durum (State) Tanımları ---
// Bir vardiyanın nasıl görüneceğini TypeScript'e anlatıyoruz (Tip Güvenliği)
interface Shift {
  id: number;
  name: string;
  start_time: string;
  end_time: string;
}

// Backend API'mizin adresi (Rails sunucusu)
const API_URL = "http://localhost:3000/api/v1/events/1/shifts";

export default function Home() {
  // --- React Hooks (Kancalar) ---

  // Mevcut vardiyaları saklamak için (Başlangıçta boş bir liste)
  const [shifts, setShifts] = useState<Shift[]>([]);

  // Formdaki "Vardiya Adı" (örn: "Sabahçı") alanını saklamak için
  const [shiftName, setShiftName] = useState("");
  // Formdaki "Başlangıç Saati" alanını saklamak için
  const [startTime, setStartTime] = useState("");
  // Formdaki "Bitiş Saati" alanını saklamak için
  const [endTime, setEndTime] = useState("");

  // --- Fonksiyonlar ---

  // 1. API'den Vardiyaları Çeken Fonksiyon
  const fetchShifts = async () => {
    try {
      // Backend'deki API'ye GET isteği atıyoruz
      const response = await fetch(API_URL);
      const data: Shift[] = await response.json();
      
      // Gelen vardiya listesini 'shifts' durumuna kaydediyoruz
      setShifts(data); 
      
      console.log("Vardiyalar başarıyla çekildi:", data);
    } catch (error) {
      console.error("Vardiyaları çekerken hata:", error);
    }
  };

  // 2. Yeni Vardiya (Sabahçı/Akşamcı) Oluşturan Form Gönderme Fonksiyonu
  const handleSubmit = async (e: FormEvent) => {
    // Sayfanın yenilenmesini engelle
    e.preventDefault(); 

    // API'ye göndereceğimiz yeni vardiya verisi
    const newShiftData = {
      shift: {
        name: shiftName,
        start_time: startTime,
        end_time: endTime,
      },
    };

    try {
      // Backend'e POST isteği atıyoruz
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newShiftData),
      });

      if (response.ok) {
        // Başarılıysa:
        console.log("Yeni vardiya başarıyla eklendi.");
        // Formu temizle
        setShiftName("");
        setStartTime("");
        setEndTime("");
        // Listeyi güncelle (yeni vardiyayı listede görmek için)
        fetchShifts(); 
      } else {
        // Başarısızsa:
        console.error("Vardiya eklenirken hata.");
      }
    } catch (error) {
      console.error("Form gönderilirken hata:", error);
    }
  };

  // 3. Sayfa İlk Yüklendiğinde Vardiyaları Çek
  // useEffect, sayfa yüklendiğinde bir kez çalışır.
  useEffect(() => {
    fetchShifts(); // API'den vardiyaları çeken fonksiyonu çağır
  }, []); // [] (boş dizi) = "sadece bir kez çalış" demek

  // --- Sayfa Görünümü (HTML/JSX) ---
  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Event 1: Vardiya Yönetim Sistemi</h1>
      
      <hr style={{ margin: "30px" }} />

      {/* YENİ VARDİYA (SABAHÇI/AKŞAMCI) EKLEME FORMU */}
      <h2>Yeni Vardiya Ekle</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Vardiya Adı (örn: Sabahçı): </label>
          <input
            type="text"
            value={shiftName}
            onChange={(e) => setShiftName(e.target.value)}
            required
            style={{ margin: "5px" }}
          />
        </div>
        <div>
          <label>Başlangıç Zamanı: </label>
          {/* Tarayıcı uyumluluğu için datetime-local kullandık */}
          <input
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
            style={{ margin: "5px" }}
          />
        </div>
        <div>
          <label>Bitiş Zamanı: </label>
          <input
            type="datetime-local"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
            style={{ margin: "5px" }}
          />
        </div>
        <button type="submit" style={{ marginTop: "10px", padding: "8px 16px" }}>
          Ekle
        </button>
      </form>

      <hr style={{ margin: "30px" }} />

      {/* MEVCUT VARDİYALARI LİSTELEME ALANI */}
      <h2>Mevcut Vardiyalar (Event 1)</h2>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '15px' }}>
        {/* API'den gelen 'shifts' listesini döngüye al (map) */}
        {shifts.length > 0 ? (
          shifts.map((shift) => (
            <div key={shift.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', minWidth: '250px' }}>
              <h3>{shift.name}</h3> {/* (Sabahçı/Akşamcı) */}
              <p>
                <strong>Başlangıç:</strong> {new Date(shift.start_time).toLocaleString()}
              </p>
              <p>
                <strong>Bitiş:</strong> {new Date(shift.end_time).toLocaleString()}
              </p>
            </div>
          ))
        ) : (
          <p>Bu etkinlik için henüz vardiya oluşturulmamış.</p>
        )}
      </div>
    </div>
  );
}