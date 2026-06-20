# KALAM 🕌

KALAM adalah platform web Islami modern yang menyediakan antarmuka interaktif dan indah untuk mempelajari Al-Quran, kumpulan Doa harian, Hadits, serta dilengkapi dengan Asisten AI. Dibangun menggunakan arsitektur Clean Architecture dengan Backend **.NET 8/9** dan Frontend **React + Vite**.

## ✨ Fitur Utama

- **📖 Al-Quran Digital**: Mendukung Mode Mushaf klasik dan Mode Belajar (per kata) yang dinamis lengkap dengan warna Tajwid.
- **🤲 Kumpulan Doa**: Doa harian yang terorganisir per kategori.
- **📚 Hadits**: Koleksi hadits terpercaya dari berbagai periwayat.
- **🤖 Tanya Al-Kalam (AI Companion)**: Asisten virtual cerdas berbasis Groq (LLaMA 3) & Gemini yang siap menjawab pertanyaan seputar tafsir, hadits, dan kehidupan Islam sehari-hari.

## 🛠️ Tech Stack

**Backend (Kalam.API):**
- .NET 8 / 9
- Entity Framework Core
- PostgreSQL (via Docker)
- Clean Architecture (API, Application, Domain, Infrastructure)

**Frontend (kalam-web):**
- React 18
- Vite
- TypeScript
- React Router DOM
- React Query (TanStack Query)
- CSS Native dengan variabel dinamis (Glassmorphism UI)
- Lucide React Icons

---

## 🚀 Cara Instalasi dan Clone

### 1. Clone Repository
Buka terminal dan jalankan perintah:
```bash
git clone git@github.com:itsmeWildan/KALAM.git
cd KALAM
```

### 2. Setup Database (PostgreSQL)
Jika Anda menggunakan Docker, jalankan container PostgreSQL:
```bash
docker run --name kalam_pg -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=kalam_dev -p 5432:5432 -d postgres
```
*(Lewati langkah ini jika Anda sudah memiliki PostgreSQL yang berjalan lokal dengan kredensial di atas)*

### 3. Setup Backend (.NET API)
1. Pindah ke direktori API:
   ```bash
   cd src/Kalam.API
   ```
2. Buat file konfigurasi rahasia:
   Copy `appsettings.Development.json.example` menjadi `appsettings.Development.json`.
3. Masukkan **API Key** Anda di dalam file tersebut:
   ```json
   "Groq": { "ApiKey": "MASUKKAN_KEY_GROQ_ANDA" },
   "Gemini": { "ApiKey": "MASUKKAN_KEY_GEMINI_ANDA" }
   ```
4. Jalankan backend:
   ```bash
   dotnet run --launch-profile "http"
   ```
   *Catatan: Saat pertama dijalankan, sistem akan otomatis melakukan migrasi database (EF Core) dan menyuntikkan data awal (Seeding) ke PostgreSQL.*

### 4. Setup Frontend (React + Vite)
1. Buka terminal baru dan pindah ke direktori frontend:
   ```bash
   cd frontend/kalam-web
   ```
2. Install semua dependencies:
   ```bash
   npm install
   ```
3. Jalankan development server:
   ```bash
   npm run dev
   ```
4. Buka browser pada **http://localhost:5173**.

---

## 🧪 Cara Test API

Backend berjalan pada port **5256** (secara default di profil HTTP).

Anda bisa menguji Endpoint API menggunakan **Postman**, **Insomnia**, atau ekstensi VSCode seperti **REST Client**. Beberapa endpoint utama:

- **GET** `http://localhost:5256/api/quran/surahs` - Mendapatkan daftar semua surah
- **GET** `http://localhost:5256/api/quran/surahs/1` - Mendapatkan detail Surah Al-Fatihah
- **GET** `http://localhost:5256/api/dua` - Mendapatkan semua doa
- **GET** `http://localhost:5256/api/hadith/books` - Mendapatkan koleksi kitab hadits
- **POST** `http://localhost:5256/api/ai/chat` - Mengirim chat ke Asisten AI
  ```json
  // Contoh Body JSON (POST /api/ai/chat)
  {
    "conversationId": "null",
    "message": "Apa keutamaan membaca surat Al-Kahfi?"
  }
  ```

(Spesifikasi OpenAPI/Swagger JSON tersedia di `http://localhost:5256/openapi/v1.json`)

---
**Dibuat dengan ❤️ untuk pembelajaran dan referensi platform Islam modern.**
