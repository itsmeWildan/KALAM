$outputPath = "E:\kalam\docs\Kalam_Implementation_Plan.docx"

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$doc = $word.Documents.Add()
$sel = $word.Selection

function H1($t) { $sel.Style = $doc.Styles["Heading 1"]; $sel.TypeText($t); $sel.TypeParagraph() }
function H2($t) { $sel.Style = $doc.Styles["Heading 2"]; $sel.TypeText($t); $sel.TypeParagraph() }
function N($t)  { $sel.Style = $doc.Styles["Normal"];    $sel.TypeText($t); $sel.TypeParagraph() }
function BL($t) { $sel.Style = $doc.Styles["List Bullet"];$sel.TypeText($t); $sel.TypeParagraph() }
function PB()   { $sel.InsertBreak(7) }

function MakeTable($headers, $rows) {
    $nr = $rows.Count + 1
    $nc = $headers.Count
    $tbl = $doc.Tables.Add($sel.Range, $nr, $nc)
    $tbl.Style = "Table Grid"
    for ($c = 0; $c -lt $nc; $c++) {
        $tbl.Cell(1, $c+1).Range.Text = $headers[$c]
        $tbl.Cell(1, $c+1).Range.Font.Bold = $true
    }
    $tbl.Rows(1).Shading.BackgroundPatternColor = 0x4472C4
    for ($i = 0; $i -lt $rows.Count; $i++) {
        for ($c = 0; $c -lt $nc; $c++) {
            $tbl.Cell($i+2, $c+1).Range.Text = $rows[$i][$c]
        }
    }
    $sel.MoveDown(5, $rows.Count + 2)
    $sel.TypeParagraph()
}

# ── Title ──────────────────────────────────────────────────────
$sel.Style = $doc.Styles["Title"]
$sel.TypeText("KALAM - Islamic Learning Platform")
$sel.TypeParagraph()
$sel.Style = $doc.Styles["Subtitle"]
$sel.TypeText("Implementation Plan v1.0  |  Status: APPROVED")
$sel.TypeParagraph()
N("Tanggal: " + (Get-Date -Format "dd MMMM yyyy"))
$sel.TypeParagraph()

# ── 1. Deskripsi ──────────────────────────────────────────────
H1("1. Deskripsi Proyek")
N("Kalam adalah platform pembelajaran Islam berbasis web yang menyediakan:")
BL("Bacaan Al-Quran 114 surat + 6236 ayat dengan tajwid berwarna")
BL("Koleksi hadist: Bukhari, Muslim, Tirmidzi, Abu Dawud, Nasai")
BL("Doa-doa harian: teks Arab + latin + terjemahan Indonesia")
BL("AI Companion: memahami emosi user dan beri bimbingan Islami via RAG + LLM")
N("Arsitektur: Clean Architecture + Hexagonal + DDD (Pragmatic). Mobile-ready untuk React Native.")
$sel.TypeParagraph()

# ── 2. Tech Stack ─────────────────────────────────────────────
H1("2. Tech Stack Final - All Free Tier")

$stackH = @("Layer", "Teknologi / Platform", "Biaya", "Keterangan")
$stackR = @(
    @("Backend API",     ".NET 9 Web API - Railway",           "Gratis 5USD/bln",       "Clean Arch + Hexagonal"),
    @("Frontend",        "React 19 + Vite - Vercel",          "Gratis selamanya",      "Global CDN publik"),
    @("Database",        "PostgreSQL + pgvector - Supabase",  "Gratis 500MB",          "Termasuk Auth + pgvector"),
    @("Auth",            "Supabase Auth JWT",                 "Gratis 50K users",      "Email + OAuth"),
    @("Cache",           "Redis - Upstash",                   "Gratis 10K req/hari",   "Data Al-Quran statis"),
    @("AI LLM",          "Google Gemini 2.0 Flash",           "Gratis 1500 req/hari",  "Via Google AI Studio"),
    @("Vector Search",   "pgvector - Supabase",               "Gratis",                "Semantic search ayat + doa"),
    @("Streaming AI",    "SSE Server-Sent Events",            "Built-in .NET",         "Token by token response"),
    @("Data Al-Quran",   "Local JSON tanzil.net",             "Gratis",                "6236 ayat offline-first"),
    @("Data Hadist",     "HadithAPI.com",                     "Gratis no API key",     "REST API publik"),
    @("Tajwid",          "Client-side JS tajweed.js",         "Gratis",                "Browser-side coloring"),
    @("Styling",         "Tailwind CSS v3 + Shadcn/ui",       "Gratis",                "Premium look"),
    @("State Mgmt",      "Zustand + TanStack Query",          "Gratis",                "Mobile-ready")
)
MakeTable $stackH $stackR

# ── 3. Monorepo Structure ────────────────────────────────────
PB
H1("3. Struktur Proyek - Monorepo (BE + FE dalam 1 Folder)")
N("Backend (.NET) dan Frontend (React) dalam satu repo E:\kalam\")
N("Deploy terpisah: Railway untuk Backend API, Vercel untuk Frontend React.")
$sel.TypeParagraph()

$sel.Style = $doc.Styles["Normal"]
$sel.Font.Name = "Courier New"
$sel.Font.Size = 8
$lines = @(
    "E:\kalam\",
    "|-- Kalam.sln",
    "|-- README.md  |  .gitignore",
    "|-- docs\           (Dokumentasi)",
    "|",
    "|-- src\            (Backend .NET Solution)",
    "|   |-- Kalam.Domain\      <- PURE: no EF, no framework",
    "|   |   |-- Entities\Quran\     SurahEntity, AyahEntity, TajwidMarkEntity",
    "|   |   |-- Entities\Hadith\    HadithCollectionEntity, HadithEntity",
    "|   |   |-- Entities\Dua\       DuaEntity",
    "|   |   |-- Entities\AI\        ConversationEntity, AiMessageEntity",
    "|   |   |-- ValueObjects\       ArabicText, TranslationText, AudioUrl",
    "|   |   |-- Ports\              IQuranRepo, IHadithRepo, IDuaRepo, IAiRepo (Hexagonal Ports)",
    "|   |   |-- ReadPorts\          Read-side interfaces (CQRS Read)",
    "|   |   |-- Events\             BookmarkCreatedEvent",
    "|   |   |-- Exceptions\         DomainException, AyahNotFoundException",
    "|   |",
    "|   |-- Kalam.Application\   <- Use Case Layer",
    "|   |   |-- Quran\Commands\     CreateBookmark, UpdateReadingProgress",
    "|   |   |-- Quran\Queries\      GetSurahList, GetSurahDetail, SearchAyah",
    "|   |   |-- Hadith\Queries\     GetHadithByCollection",
    "|   |   |-- Dua\Queries\        GetDuaByCategory",
    "|   |   |-- AiCompanion\        SendMessage (RAG orchestrator), GetConversationHistory",
    "|   |   |-- Common\             IUnitOfWork, MappingProfile (AutoMapper)",
    "|   |",
    "|   |-- Kalam.Infrastructure\ <- Adapter Layer (implements Ports)",
    "|   |   |-- Persistence\        KalamDbContext, EF Configs, Migrations, Seeders",
    "|   |   |-- Repositories\       QuranRepository, HadithRepository, DuaRepository",
    "|   |   |-- ReadRepositories\   QuranReadRepository, HadithReadRepository",
    "|   |   |-- Cache\              RedisCacheService (Upstash)",
    "|   |   |-- AI\                 GeminiLlmClient, EmbeddingService, SemanticSearchService",
    "|   |   |-- ExternalServices\   HadithApiClient, QuranApiClient",
    "|   |",
    "|   |-- Kalam.API\           <- Presentation Layer",
    "|       |-- Controllers\        Quran, Hadith, Dua, AiCompanion, Auth",
    "|       |-- Middlewares\        ExceptionMiddleware, RequestLoggingMiddleware",
    "|       |-- Extensions\         ServiceCollectionExtensions, ApplicationBuilderExtensions",
    "|       |-- Program.cs",
    "|",
    "|-- frontend\      (Frontend React)",
    "|   |-- kalam-web\",
    "|       |-- src\",
    "|           |-- features\quran\           Halaman Al-Quran",
    "|           |-- features\hadith\          Halaman Hadist",
    "|           |-- features\dua\             Halaman Doa",
    "|           |-- features\ai-companion\    AiChatPage, ChatBubble, AyahCard, DuaCard",
    "|           |-- components\ui\            Komponen reusable Shadcn",
    "|           |-- hooks\useAiStream.ts      SSE streaming hook",
    "|           |-- stores\                   Zustand stores",
    "|           |-- lib\api\                  TanStack Query + Axios",
    "|",
    "|-- tests\",
    "    |-- Kalam.Domain.Tests\",
    "    |-- Kalam.Application.Tests\",
    "    |-- Kalam.Integration.Tests\"
)
foreach ($line in $lines) {
    $sel.TypeText($line)
    $sel.TypeParagraph()
}
$sel.Font.Name = "Calibri"
$sel.Font.Size = 11
$sel.TypeParagraph()

# ── 4. Fitur MVP ──────────────────────────────────────────────
PB
H1("4. Fitur Phase 1 - MVP")

H2("4.1 Al-Quran")
BL("List 114 Surah dengan info lengkap: nama Arab, latin, arti, jumlah ayat, jenis wahyu")
BL("Baca ayat per Surah: teks Arab + latin + terjemahan Indonesia")
BL("Tajwid berwarna: Mad, Ghunnah, Qalqalah, Ikhfa, Idgham, dll")
BL("Navigasi Juz 30")
BL("Bookmark ayat favorit")
BL("Progress baca: terakhir dibaca, sync antar device")
BL("Audio tilawah via EveryAyah CDN")
BL("Search ayat berdasarkan terjemahan")

H2("4.2 Hadist")
BL("Koleksi: Bukhari, Muslim, Tirmidzi, Abu Dawud, Nasai via HadithAPI.com")
BL("Browse berdasarkan koleksi dan bab")
BL("Search hadist")
BL("Detail hadist: teks Arab + terjemahan + sanad")

H2("4.3 Doa-Doa")
BL("Kategorisasi: Harian, Shalat, Perjalanan, Makan, Tidur, dll")
BL("Teks Arab + latin + terjemahan")
BL("Simpan doa favorit")

H2("4.4 Kalam AI Companion - Fitur Unggulan")
BL("Chat interface dengan streaming response seperti ChatGPT")
BL("AI memahami kondisi emosional: sedih, putus asa, cemas, syukur, dll")
BL("Rekomendasi Ayat Al-Quran yang relevan dengan konteks emosi")
BL("Rekomendasi Doa yang sesuai situasi")
BL("Rekomendasi Hadist yang menenangkan")
BL("Respons AI dalam Bahasa Indonesia yang hangat dan Islami")
BL("RAG Architecture: LLM tidak mengarang - semua referensi dari database terverifikasi")
BL("Streaming token by token via SSE")
BL("Card interaktif: klik langsung ke halaman Quran atau Doa")
BL("Riwayat percakapan tersimpan per user")

H2("4.5 Autentikasi")
BL("Register dan Login via Supabase Auth")
BL("Profil pengguna")
BL("Sync bookmark dan progress baca antar device")

# ── 5. Cara Kerja AI ──────────────────────────────────────────
PB
H1("5. Cara Kerja Kalam AI Companion - RAG Architecture")

N("RAG (Retrieval-Augmented Generation) memastikan LLM tidak mengarang ayat atau hadist.")
N("Semua referensi yang AI sebutkan berasal dari database lokal yang terverifikasi.")
$sel.TypeParagraph()

$aiH = @("Step", "Tahap", "Deskripsi")
$aiR = @(
    @("Step 1", "Intent Detection",   "User kirim pesan (contoh: saya sedang putus asa). LLM mendeteksi emosi dan konteks kebutuhan user."),
    @("Step 2", "Semantic Search",    "Query vector di-generate dari teks user. pgvector mencari top-5 ayat paling relevan, top-3 doa, top-2 hadist berdasarkan kemiripan makna."),
    @("Step 3", "Context Building",   "Ayat + doa + hadist relevan di-inject ke dalam prompt LLM sebagai konteks sumber data yang valid."),
    @("Step 4", "LLM Generation",     "Gemini 2.0 Flash generate respons bimbingan Islami yang hangat, empati, dan bermakna dalam Bahasa Indonesia. Referensi hanya dari konteks."),
    @("Step 5", "Streaming Response", "Respons dikirim token by token ke frontend via SSE. Card interaktif untuk ayat dan doa ditampilkan terpisah dengan tombol klik ke halaman.")
)
MakeTable $aiH $aiR

H2("Contoh Interaksi")
N("User: 'Saya sedang putus asa dan merasa sangat sedih...'")
$sel.TypeParagraph()
N("Kalam AI: 'Assalamualaikum... Saya memahami betapa beratnya yang sedang kamu rasakan.")
N("Allah berfirman dalam QS. Al-Insyirah 5-6: Maka sesungguhnya bersama kesulitan ada kemudahan.'")
N("[Card QS. Al-Insyirah: 5-6 dengan tombol Baca Surah]")
N("[Card Doa Ketika Bersedih dengan tombol Lihat Doa Lengkap]")
$sel.TypeParagraph()

# ── 6. Database Schema ────────────────────────────────────────
PB
H1("6. Database Schema - Supabase PostgreSQL")

H2("6.1 Core Tables")
$dbH = @("Tabel", "Kolom Utama")
$dbR = @(
    @("surahs",            "id, number, name_arabic, name_latin, name_translation, revelation_type, ayah_count, juz_start, order"),
    @("ayahs",             "id, surah_id, number, juz_number, hizb, page, text_arabic, text_arabic_clean, text_latin, audio_url"),
    @("translations",      "id, ayah_id, language_code, text"),
    @("tajwid_marks",      "id, ayah_id, start_index, end_index, rule_type, color_code"),
    @("hadith_collections","id, name, name_arabic, narrator, total_hadith"),
    @("hadiths",           "id, collection_id, book_id, number, text_arabic, text_latin, translation, grade, narrator_chain"),
    @("duas",              "id, category_id, title, text_arabic, text_latin, translation, source, benefits"),
    @("bookmarks",         "id, user_id, ayah_id, created_at"),
    @("reading_progress",  "id, user_id, surah_id, last_ayah_number, updated_at")
)
MakeTable $dbH $dbR

H2("6.2 AI Tables")
$aiDbR = @(
    @("ai_conversations",   "id, user_id, created_at"),
    @("ai_messages",        "id, conversation_id, role (user/assistant), content, created_at"),
    @("ai_recommendations", "id, message_id, type (ayah/dua/hadith), reference_id, relevance_score"),
    @("ayah_embeddings",    "id, ayah_id, embedding vector(1536) - pgvector"),
    @("dua_embeddings",     "id, dua_id, embedding vector(1536) - pgvector")
)
MakeTable $dbH $aiDbR

# ── 7. Roadmap ────────────────────────────────────────────────
H1("7. Roadmap Eksekusi")

$rmH = @("Timeline", "Nama Phase", "Item Eksekusi")
$rmR = @(
    @("Phase 1 - Week 1-2", "Backend Foundation",   "Setup .NET 9 Solution, Domain Layer (Entities+Ports), EF Core + Supabase, Migrations, Seeding Al-Quran JSON 6236 ayat, Application UseCases, API Controllers Quran"),
    @("Phase 2 - Week 3-4", "Frontend Foundation",  "Setup React + Vite + Tailwind CSS + Shadcn/ui, Halaman utama + navigasi, Daftar Surah, Halaman Baca Al-Quran + tajwid coloring, Navigasi Juz"),
    @("Phase 3 - Week 5",   "Hadist dan Doa",       "Backend: Hadist via HadithAPI.com + Doa endpoints. Frontend: Halaman Hadist + Doa"),
    @("Phase 4 - Week 6",   "User Features",        "Auth via Supabase, Bookmark ayat, Progress baca, Favorit doa, Search global"),
    @("Phase 5 - Week 7-8", "Kalam AI Companion",   "Setup pgvector, Generate + store embeddings semua ayat + doa, GeminiLlmClient, EmbeddingService, SemanticSearchService, SendMessageHandler RAG, AiCompanionController SSE streaming, Chat UI frontend + streaming hook")
)
MakeTable $rmH $rmR

# ── 8. Upgrade Path ───────────────────────────────────────────
H1("8. Upgrade Path - Jika Proyek Berhasil / Komersial")

$upH = @("Komponen Gratis (MVP)", "Upgrade ke (Komersial)")
$upR = @(
    @("Railway - Backend .NET",         "Azure App Service / AWS ECS / VPS sendiri"),
    @("Supabase - PostgreSQL + Auth",   "Neon managed PostgreSQL atau self-hosted"),
    @("Upstash - Redis",                "Redis Cloud atau self-hosted Redis"),
    @("Gemini 2.0 Flash - AI",          "Tetap Gemini Pro atau tambah OpenAI sebagai fallback"),
    @("Vercel - React Frontend",        "Tetap Vercel atau Cloudflare Pages")
)
MakeTable $upH $upR

# ── 9. Verification Plan ──────────────────────────────────────
H1("9. Verification Plan")
H2("9.1 Automated Tests")
$sel.Font.Name = "Courier New"
$sel.Font.Size = 9
N("dotnet test tests/Kalam.Domain.Tests")
N("dotnet test tests/Kalam.Application.Tests")
N("dotnet test tests/Kalam.Integration.Tests")
$sel.Font.Name = "Calibri"
$sel.Font.Size = 11

H2("9.2 Manual Verification Checklist")
BL("Al-Quran dapat dibaca dari Surah Al-Fatihah hingga An-Nas")
BL("Tajwid highlighting tampil benar dengan warna berbeda per hukum tajwid")
BL("Bookmark tersimpan dan ter-sync antar device")
BL("Hadist dapat di-browse dan di-search")
BL("Doa tampil dengan benar beserta terjemahan")
BL("AI Companion merespons pesan emosional dengan ayat + doa yang relevan")
BL("Streaming respons AI berjalan lancar token by token")
BL("Card ayat dan doa dapat diklik dan redirect ke halaman yang benar")
BL("Auth berjalan: register, login, logout, sync data")
$sel.TypeParagraph()

N("--- Kalam - Islamic Learning Platform | Implementation Plan v1.0 | APPROVED ---")
N("Generated: " + (Get-Date -Format "dd MMMM yyyy HH:mm"))

# ── Save ──────────────────────────────────────────────────────
$doc.SaveAs([ref]$outputPath, [ref]16)
$doc.Close()
$word.Quit()
[System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
[System.GC]::Collect()
[System.GC]::WaitForPendingFinalizers()

Write-Host "SUCCESS: Dokumen Word berhasil dibuat di $outputPath"
