# ============================================================
# Kalam - Islamic Learning Platform
# Generate Implementation Plan sebagai file Word (.docx)
# ============================================================

$outputPath = "E:\kalam\docs\Kalam_Implementation_Plan.docx"

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$doc = $word.Documents.Add()
$sel = $word.Selection

# ── Helper functions ─────────────────────────────────────────

function Set-Heading1($text) {
    $sel.Style = $doc.Styles["Heading 1"]
    $sel.TypeText($text)
    $sel.TypeParagraph()
}

function Set-Heading2($text) {
    $sel.Style = $doc.Styles["Heading 2"]
    $sel.TypeText($text)
    $sel.TypeParagraph()
}

function Set-Heading3($text) {
    $sel.Style = $doc.Styles["Heading 3"]
    $sel.TypeText($text)
    $sel.TypeParagraph()
}

function Set-Normal($text) {
    $sel.Style = $doc.Styles["Normal"]
    $sel.TypeText($text)
    $sel.TypeParagraph()
}

function Set-Bullet($text) {
    $sel.Style = $doc.Styles["List Bullet"]
    $sel.TypeText($text)
    $sel.TypeParagraph()
}

function Set-Bold($text) {
    $sel.Style = $doc.Styles["Normal"]
    $sel.Font.Bold = $true
    $sel.TypeText($text)
    $sel.Font.Bold = $false
    $sel.TypeParagraph()
}

function Add-PageBreak() {
    $sel.InsertBreak(7) # wdPageBreak
}

function Add-HorizontalLine() {
    $sel.Style = $doc.Styles["Normal"]
    $sel.TypeText("─────────────────────────────────────────────")
    $sel.TypeParagraph()
}

function Set-Table2Col($headers, $rows) {
    $numRows = $rows.Count + 1
    $numCols = 2
    $table = $doc.Tables.Add($sel.Range, $numRows, $numCols)
    $table.Style = "Table Grid"
    $table.Borders.Enable = $true

    # Header
    $table.Cell(1,1).Range.Text = $headers[0]
    $table.Cell(1,2).Range.Text = $headers[1]
    $table.Cell(1,1).Range.Font.Bold = $true
    $table.Cell(1,2).Range.Font.Bold = $true
    $table.Rows(1).Shading.BackgroundPatternColor = 0x4472C4  # Blue header

    for ($i = 0; $i -lt $rows.Count; $i++) {
        $table.Cell($i+2, 1).Range.Text = $rows[$i][0]
        $table.Cell($i+2, 2).Range.Text = $rows[$i][1]
    }

    $sel.MoveDown(5, $numRows + 1)
    $sel.TypeParagraph()
}

function Set-Table4Col($headers, $rows) {
    $numRows = $rows.Count + 1
    $numCols = 4
    $table = $doc.Tables.Add($sel.Range, $numRows, $numCols)
    $table.Style = "Table Grid"
    $table.Borders.Enable = $true

    for ($c = 0; $c -lt $headers.Count; $c++) {
        $table.Cell(1, $c+1).Range.Text = $headers[$c]
        $table.Cell(1, $c+1).Range.Font.Bold = $true
        $table.Rows(1).Shading.BackgroundPatternColor = 0x4472C4
    }

    for ($i = 0; $i -lt $rows.Count; $i++) {
        for ($c = 0; $c -lt $rows[$i].Count; $c++) {
            $table.Cell($i+2, $c+1).Range.Text = $rows[$i][$c]
        }
    }

    $sel.MoveDown(5, $numRows + 1)
    $sel.TypeParagraph()
}

# ── Cover Page ───────────────────────────────────────────────

$sel.Style = $doc.Styles["Title"]
$sel.TypeText("KALAM")
$sel.TypeParagraph()

$sel.Style = $doc.Styles["Subtitle"]
$sel.TypeText("Islamic Learning Platform")
$sel.TypeParagraph()
$sel.TypeParagraph()

Set-Normal "Implementation Plan — Version 1.0"
Set-Normal ("Tanggal: " + (Get-Date -Format "dd MMMM yyyy"))
Set-Normal "Status: Disetujui — Siap Eksekusi"
$sel.TypeParagraph()

Add-HorizontalLine
$sel.TypeParagraph()

# ── 1. Deskripsi Proyek ──────────────────────────────────────

Set-Heading1 "1. Deskripsi Proyek"

Set-Normal "Kalam adalah platform pembelajaran Islam berbasis web yang menyediakan:"
Set-Bullet "Bacaan Al-Quran lengkap dengan panduan tajwid berwarna"
Set-Bullet "Koleksi hadist (Bukhari, Muslim, Tirmidzi, Abu Dawud, Nasa'i)"
Set-Bullet "Doa-doa harian dengan teks Arab, latin, dan terjemahan"
Set-Bullet "AI Companion — memahami kondisi emosional user dan memberikan bimbingan Islami"
$sel.TypeParagraph()

Set-Normal "Platform dibangun dengan arsitektur enterprise-grade (Clean Architecture + Hexagonal + DDD) yang siap untuk pengembangan mobile di masa depan."
$sel.TypeParagraph()

# ── 2. Tech Stack ────────────────────────────────────────────

Set-Heading1 "2. Tech Stack Final (All Free Tier)"

$stackHeaders = @("Layer", "Teknologi / Platform", "Biaya", "Keterangan")
$stackRows = @(
    @("Backend API",       ".NET 9 Web API — Railway",          "Gratis (\$5 credit/bln)",     "Clean Architecture, Hexagonal"),
    @("Frontend",          "React 19 + Vite — Vercel",          "Gratis selamanya",            "Global CDN, domain publik"),
    @("Database",          "PostgreSQL + pgvector — Supabase",  "Gratis (500MB)",              "Termasuk Auth & pgvector"),
    @("Auth",              "Supabase Auth (JWT built-in)",       "Gratis (50K users)",          "Email/password + OAuth"),
    @("Cache",             "Redis — Upstash",                    "Gratis (10K req/hari)",       "Cache data Al-Quran statis"),
    @("AI / LLM",          "Google Gemini 2.0 Flash",           "Gratis (1.500 req/hari)",     "Via Google AI Studio"),
    @("Vector Search",     "pgvector (built-in Supabase)",      "Gratis",                      "Semantic search ayat & doa"),
    @("Streaming AI",      "SSE (Server-Sent Events)",          "Built-in .NET",               "Token by token response"),
    @("Data Al-Quran",     "Local JSON Seed (tanzil.net)",      "Gratis",                      "6.236 ayat, offline-first"),
    @("Data Hadist",       "HadithAPI.com",                     "Gratis, no API key",          "REST API publik"),
    @("Tajwid Coloring",   "Client-side JS Rules Engine",       "Gratis",                      "tajweed.js di browser"),
    @("Styling",           "Tailwind CSS v3 + Shadcn/ui",       "Gratis",                      "Profesional, premium look"),
    @("State Mgmt",        "Zustand + TanStack Query",          "Gratis",                      "Mobile-ready")
)

$numRows = $stackRows.Count + 1
$numCols = 4
$table = $doc.Tables.Add($sel.Range, $numRows, $numCols)
$table.Style = "Table Grid"
$table.Borders.Enable = $true

$tableHeaders = @("Layer", "Teknologi / Platform", "Biaya", "Keterangan")
for ($c = 0; $c -lt 4; $c++) {
    $table.Cell(1, $c+1).Range.Text = $tableHeaders[$c]
    $table.Cell(1, $c+1).Range.Font.Bold = $true
}
$table.Rows(1).Shading.BackgroundPatternColor = 0x4472C4

for ($i = 0; $i -lt $stackRows.Count; $i++) {
    for ($c = 0; $c -lt 4; $c++) {
        $table.Cell($i+2, $c+1).Range.Text = $stackRows[$i][$c]
    }
}

$sel.MoveDown(5, $numRows + 1)
$sel.TypeParagraph()

# ── 3. Arsitektur ────────────────────────────────────────────

Set-Heading1 "3. Arsitektur"

Set-Heading2 "3.1 Prinsip Arsitektur"

Set-Bullet "Clean Architecture: Layer jelas (Controller -> UseCase -> Domain -> Infrastructure)"
Set-Bullet "Hexagonal Architecture: Repository interface sebagai Port, Infrastructure sebagai Adapter"
Set-Bullet "DDD (Pragmatic): Entity bukan Model, ada factory create(), ada behavior recordCreated()"
Set-Bullet "Semi-CQRS: Write pakai Entity, Read pakai relation langsung"
$sel.TypeParagraph()

Set-Heading2 "3.2 Alur Layer"

Set-Normal "WRITE PATH: Controller -> CommandHandler -> Entity -> IRepository (Port) -> EF Core Adapter"
Set-Normal "READ PATH:  Controller -> QueryHandler -> IReadRepository -> EF Core (with joins)"
$sel.TypeParagraph()

Set-Heading2 "3.3 Hosting Diagram"

Set-Normal "[User Browser] <-> [Vercel — React Frontend]"
Set-Normal "                        |"
Set-Normal "               [Railway — .NET 9 Web API]"
Set-Normal "                        |"
Set-Normal "     [Supabase — PostgreSQL + pgvector + Auth]"
Set-Normal "     [Upstash — Redis Cache]"
Set-Normal "     [Google AI Studio — Gemini 2.0 Flash]"
Set-Normal "     [HadithAPI.com — Data Hadist]"
Set-Normal "     [cdn.islamic.network — Audio Tilawah]"
$sel.TypeParagraph()

# ── 4. Struktur Proyek ───────────────────────────────────────

Add-PageBreak
Set-Heading1 "4. Struktur Proyek (Monorepo)"

Set-Normal "Seluruh kode BE dan FE berada dalam satu repository E:\kalam\ (Monorepo)."
Set-Normal "Backend (.NET) dan Frontend (React) di-deploy secara terpisah ke Railway dan Vercel."
$sel.TypeParagraph()

$structureText = @"
E:\kalam\
|-- Kalam.sln                        (Solution file)
|-- README.md
|-- .gitignore
|-- docs/                            (Dokumentasi)
|
|-- src/                             (Backend - .NET)
|   |-- Kalam.Domain/                (Domain Layer - PURE, no EF, no framework)
|   |   |-- Entities/
|   |   |   |-- Quran/ (SurahEntity, AyahEntity, TajwidMarkEntity)
|   |   |   |-- Hadith/ (HadithCollectionEntity, HadithEntity)
|   |   |   |-- Dua/ (DuaEntity)
|   |   |   |-- AI/ (ConversationEntity, AiMessageEntity)
|   |   |-- ValueObjects/
|   |   |   |-- ArabicText.cs, TranslationText.cs, AudioUrl.cs
|   |   |-- Ports/                   (Repository Interfaces / Hexagonal Ports)
|   |   |   |-- IQuranRepository.cs, IHadithRepository.cs, IDuaRepository.cs
|   |   |   |-- IAiCompanionRepository.cs
|   |   |-- ReadPorts/               (Read-side interfaces / CQRS Read)
|   |   |-- Events/ (BookmarkCreatedEvent.cs)
|   |   |-- Exceptions/ (DomainException.cs, AyahNotFoundException.cs)
|   |
|   |-- Kalam.Application/           (Use Case / Application Layer)
|   |   |-- Common/
|   |   |   |-- Interfaces/ (IUnitOfWork.cs)
|   |   |   |-- Mappings/ (MappingProfile.cs - AutoMapper)
|   |   |-- Quran/
|   |   |   |-- Commands/ (CreateBookmark, UpdateReadingProgress)
|   |   |   |-- Queries/ (GetSurahList, GetSurahDetail, SearchAyah)
|   |   |-- Hadith/
|   |   |   |-- Queries/ (GetHadithByCollection)
|   |   |-- Dua/
|   |   |   |-- Queries/ (GetDuaByCategory)
|   |   |-- AiCompanion/
|   |       |-- Commands/ (SendMessage - orchestrator RAG pipeline)
|   |       |-- Queries/ (GetConversationHistory)
|   |
|   |-- Kalam.Infrastructure/        (Infrastructure / Adapter Layer)
|   |   |-- Persistence/
|   |   |   |-- KalamDbContext.cs
|   |   |   |-- Configurations/     (EF Fluent API: Surah, Ayah, Hadith)
|   |   |   |-- Repositories/       (Adapters implements Ports)
|   |   |   |-- ReadRepositories/   (Read-side adapters)
|   |   |   |-- Migrations/
|   |   |   |-- Seeders/            (QuranSeeder, HadithSeeder, DuaSeeder)
|   |   |-- Cache/ (RedisCacheService.cs - Upstash)
|   |   |-- AI/
|   |   |   |-- GeminiLlmClient.cs  (implements ILlmClient port)
|   |   |   |-- EmbeddingService.cs (generate vector dari teks)
|   |   |   |-- SemanticSearchService.cs (query pgvector similarity)
|   |   |-- ExternalServices/ (QuranApiClient.cs, HadithApiClient.cs)
|   |
|   |-- Kalam.API/                   (Presentation Layer)
|       |-- Controllers/
|       |   |-- QuranController.cs
|       |   |-- HadithController.cs
|       |   |-- DuaController.cs
|       |   |-- AiCompanionController.cs (Streaming SSE endpoint)
|       |   |-- AuthController.cs
|       |-- Middlewares/ (ExceptionMiddleware, RequestLoggingMiddleware)
|       |-- Extensions/ (ServiceCollectionExtensions, ApplicationBuilderExtensions)
|       |-- Program.cs
|
|-- frontend/                        (Frontend - React)
|   |-- kalam-web/
|       |-- src/
|           |-- features/
|           |   |-- quran/           (Halaman Al-Quran)
|           |   |-- hadith/          (Halaman Hadist)
|           |   |-- dua/             (Halaman Doa)
|           |   |-- ai-companion/    (Chat AI: AiChatPage, ChatBubble, AyahCard, DuaCard)
|           |-- components/ui/       (Komponen reusable)
|           |-- hooks/
|           |   |-- useAiStream.ts   (SSE streaming hook)
|           |-- stores/              (Zustand stores)
|           |-- lib/api/             (TanStack Query + Axios)
|
|-- tests/
    |-- Kalam.Domain.Tests/
    |-- Kalam.Application.Tests/
    |-- Kalam.Integration.Tests/
"@

$sel.Style = $doc.Styles["Normal"]
$sel.Font.Name = "Courier New"
$sel.Font.Size = 8
$sel.TypeText($structureText)
$sel.Font.Name = "Calibri"
$sel.Font.Size = 11
$sel.TypeParagraph()

# ── 5. Fitur MVP ─────────────────────────────────────────────

Add-PageBreak
Set-Heading1 "5. Fitur Phase 1 (MVP)"

Set-Heading2 "5.1 Al-Quran"
Set-Bullet "List 114 Surah dengan info lengkap (nama Arab, latin, arti, jumlah ayat)"
Set-Bullet "Baca ayat per Surah (teks Arab + latin + terjemahan Indonesia)"
Set-Bullet "Penanda tajwid berwarna (Mad, Ghunnah, Qalqalah, Ikhfa, dll)"
Set-Bullet "Navigasi Juz (30 Juz)"
Set-Bullet "Bookmark ayat favorit"
Set-Bullet "Progress baca (terakhir dibaca, sync antar device)"
Set-Bullet "Audio tilawah (EveryAyah CDN)"
Set-Bullet "Search ayat berdasarkan terjemahan"

Set-Heading2 "5.2 Hadist"
Set-Bullet "Koleksi hadist: Bukhari, Muslim, Tirmidzi, Abu Dawud, Nasa'i"
Set-Bullet "Browse berdasarkan koleksi dan bab"
Set-Bullet "Search hadist"
Set-Bullet "Detail hadist (teks Arab + terjemahan + sanad)"

Set-Heading2 "5.3 Doa-Doa"
Set-Bullet "Kategorisasi doa (Harian, Shalat, Perjalanan, Makan, Tidur, dll)"
Set-Bullet "Teks Arab + latin + terjemahan"
Set-Bullet "Simpan doa favorit"

Set-Heading2 "5.4 Kalam AI Companion (Fitur Unggulan)"
Set-Bullet "Chat interface dengan AI — streaming response seperti ChatGPT"
Set-Bullet "AI memahami kondisi emosional user (sedih, putus asa, cemas, syukur, dll)"
Set-Bullet "Rekomendasi Ayat Al-Quran yang relevan dengan konteks"
Set-Bullet "Rekomendasi Doa yang sesuai situasi"
Set-Bullet "Rekomendasi Hadist yang menenangkan"
Set-Bullet "Respons AI dalam Bahasa Indonesia yang hangat dan Islami"
Set-Bullet "Riwayat percakapan tersimpan per user"
Set-Bullet "Klik langsung ke ayat/doa yang direkomendasikan"
Set-Bullet "RAG Architecture: LLM hanya referensikan data dari database kita (tidak mengarang)"

Set-Heading2 "5.5 Autentikasi"
Set-Bullet "Register dan Login via Supabase Auth"
Set-Bullet "Profil pengguna"
Set-Bullet "Sync bookmark dan progress antar device"

# ── 6. Cara Kerja AI Companion ───────────────────────────────

Set-Heading1 "6. Cara Kerja Kalam AI Companion (RAG)"

Set-Normal "AI Companion menggunakan pola RAG (Retrieval-Augmented Generation) agar LLM tidak mengarang ayat atau hadist. Semua referensi yang disebutkan AI pasti ada di database kita dan sudah terverifikasi."
$sel.TypeParagraph()

$aiFlow = @(
    @("Step 1", "INTENT DETECTION", "User kirim pesan (cth: 'saya sedang putus asa'). LLM mendeteksi emosi dan konteks."),
    @("Step 2", "SEMANTIC SEARCH", "Query vector di-generate dari teks user. pgvector mencari top-5 ayat, top-3 doa, top-2 hadist paling relevan secara makna."),
    @("Step 3", "CONTEXT BUILDING", "Ayat + doa + hadist relevan di-inject ke dalam prompt LLM sebagai konteks sumber data."),
    @("Step 4", "LLM GENERATION", "Gemini 2.0 Flash generate respons bimbingan Islami yang hangat, empati, dan bermakna dalam Bahasa Indonesia."),
    @("Step 5", "STREAMING RESPONSE", "Respons dikirim token by token ke frontend via SSE. Card interaktif untuk ayat dan doa ditampilkan terpisah.")
)

$numRows = $aiFlow.Count + 1
$numCols = 3
$table = $doc.Tables.Add($sel.Range, $numRows, $numCols)
$table.Style = "Table Grid"
$table.Borders.Enable = $true

$aiHeaders = @("Step", "Tahap", "Deskripsi")
for ($c = 0; $c -lt 3; $c++) {
    $table.Cell(1, $c+1).Range.Text = $aiHeaders[$c]
    $table.Cell(1, $c+1).Range.Font.Bold = $true
}
$table.Rows(1).Shading.BackgroundPatternColor = 0x375623

for ($i = 0; $i -lt $aiFlow.Count; $i++) {
    for ($c = 0; $c -lt 3; $c++) {
        $table.Cell($i+2, $c+1).Range.Text = $aiFlow[$i][$c]
    }
}

$sel.MoveDown(5, $numRows + 1)
$sel.TypeParagraph()

# ── 7. Database Schema ───────────────────────────────────────

Add-PageBreak
Set-Heading1 "7. Database Schema"

Set-Heading2 "7.1 Core Tables"

$schemaRows = @(
    @("surahs",           "id, number, name_arabic, name_latin, name_translation, revelation_type, ayah_count, juz_start, order"),
    @("ayahs",            "id, surah_id, number, juz_number, hizb, page, text_arabic, text_arabic_clean, text_latin, audio_url"),
    @("translations",     "id, ayah_id, language_code, text"),
    @("tajwid_marks",     "id, ayah_id, start_index, end_index, rule_type, color_code"),
    @("hadith_collections","id, name, name_arabic, narrator, total_hadith"),
    @("hadiths",          "id, collection_id, book_id, number, text_arabic, text_latin, translation, grade, narrator_chain"),
    @("duas",             "id, category_id, title, text_arabic, text_latin, translation, source, benefits"),
    @("bookmarks",        "id, user_id, ayah_id, created_at"),
    @("reading_progress", "id, user_id, surah_id, last_ayah_number, updated_at")
)

$numRows = $schemaRows.Count + 1
$numCols = 2
$table = $doc.Tables.Add($sel.Range, $numRows, $numCols)
$table.Style = "Table Grid"
$table.Borders.Enable = $true
$table.Cell(1,1).Range.Text = "Tabel"
$table.Cell(1,2).Range.Text = "Kolom Utama"
$table.Cell(1,1).Range.Font.Bold = $true
$table.Cell(1,2).Range.Font.Bold = $true
$table.Rows(1).Shading.BackgroundPatternColor = 0x4472C4

for ($i = 0; $i -lt $schemaRows.Count; $i++) {
    $table.Cell($i+2, 1).Range.Text = $schemaRows[$i][0]
    $table.Cell($i+2, 2).Range.Text = $schemaRows[$i][1]
}

$sel.MoveDown(5, $numRows + 1)
$sel.TypeParagraph()

Set-Heading2 "7.2 AI Tables"

$aiSchemaRows = @(
    @("ai_conversations",   "id, user_id, created_at"),
    @("ai_messages",        "id, conversation_id, role, content, created_at"),
    @("ai_recommendations", "id, message_id, type(ayah/dua/hadith), reference_id, relevance_score"),
    @("ayah_embeddings",    "id, ayah_id, embedding vector(1536)"),
    @("dua_embeddings",     "id, dua_id, embedding vector(1536)")
)

$numRows = $aiSchemaRows.Count + 1
$numCols = 2
$table = $doc.Tables.Add($sel.Range, $numRows, $numCols)
$table.Style = "Table Grid"
$table.Borders.Enable = $true
$table.Cell(1,1).Range.Text = "Tabel"
$table.Cell(1,2).Range.Text = "Kolom Utama"
$table.Cell(1,1).Range.Font.Bold = $true
$table.Cell(1,2).Range.Font.Bold = $true
$table.Rows(1).Shading.BackgroundPatternColor = 0x375623

for ($i = 0; $i -lt $aiSchemaRows.Count; $i++) {
    $table.Cell($i+2, 1).Range.Text = $aiSchemaRows[$i][0]
    $table.Cell($i+2, 2).Range.Text = $aiSchemaRows[$i][1]
}

$sel.MoveDown(5, $numRows + 1)
$sel.TypeParagraph()

# ── 8. Roadmap Eksekusi ──────────────────────────────────────

Add-PageBreak
Set-Heading1 "8. Roadmap Eksekusi"

$roadmapRows = @(
    @("Phase 1", "Week 1-2", "Backend Foundation", "Setup .NET 9 Solution, Domain Layer (Entities, Ports), EF Core + Supabase, Migrations, Seeding Al-Quran JSON, Application Layer Quran, API Controllers Quran"),
    @("Phase 2", "Week 3-4", "Frontend Foundation", "Setup React + Vite + Tailwind + Shadcn, Halaman utama & navigasi, Daftar Surah, Baca Al-Quran + tajwid coloring, Navigasi Juz"),
    @("Phase 3", "Week 5",   "Hadist & Doa",        "Backend: Hadist (via HadithAPI.com) & Doa endpoints, Frontend: Halaman Hadist & Doa"),
    @("Phase 4", "Week 6",   "User Features",       "Auth via Supabase, Bookmark, Progress baca, Favorit, Search global"),
    @("Phase 5", "Week 7-8", "Kalam AI Companion",  "Setup pgvector, Generate embeddings, GeminiLlmClient, SemanticSearchService, SendMessageHandler (RAG), SSE streaming endpoint, Chat UI frontend")
)

$numRows = $roadmapRows.Count + 1
$numCols = 4
$table = $doc.Tables.Add($sel.Range, $numRows, $numCols)
$table.Style = "Table Grid"
$table.Borders.Enable = $true

$roadmapHeaders = @("Phase", "Timeline", "Nama", "Item Eksekusi")
for ($c = 0; $c -lt 4; $c++) {
    $table.Cell(1, $c+1).Range.Text = $roadmapHeaders[$c]
    $table.Cell(1, $c+1).Range.Font.Bold = $true
}
$table.Rows(1).Shading.BackgroundPatternColor = 0x4472C4

for ($i = 0; $i -lt $roadmapRows.Count; $i++) {
    for ($c = 0; $c -lt 4; $c++) {
        $table.Cell($i+2, $c+1).Range.Text = $roadmapRows[$i][$c]
    }
}

$sel.MoveDown(5, $numRows + 1)
$sel.TypeParagraph()

# ── 9. Upgrade Path ──────────────────────────────────────────

Set-Heading1 "9. Upgrade Path (Jika Proyek Berhasil / Komersial)"

$upgradeRows = @(
    @("Railway (Backend)",       "Azure App Service / AWS ECS / VPS sendiri"),
    @("Supabase (DB + Auth)",    "Neon (PostgreSQL managed) atau self-hosted PostgreSQL"),
    @("Upstash (Redis)",         "Redis Cloud / self-hosted Redis"),
    @("Gemini 2.0 Flash (AI)",   "Tetap Gemini Pro / tambah OpenAI sebagai fallback"),
    @("Vercel (Frontend)",       "Tetap Vercel (atau Cloudflare Pages)")
)

$numRows = $upgradeRows.Count + 1
$numCols = 2
$table = $doc.Tables.Add($sel.Range, $numRows, $numCols)
$table.Style = "Table Grid"
$table.Borders.Enable = $true
$table.Cell(1,1).Range.Text = "Komponen Gratis (MVP)"
$table.Cell(1,2).Range.Text = "Upgrade ke (Komersial)"
$table.Cell(1,1).Range.Font.Bold = $true
$table.Cell(1,2).Range.Font.Bold = $true
$table.Rows(1).Shading.BackgroundPatternColor = 0x4472C4

for ($i = 0; $i -lt $upgradeRows.Count; $i++) {
    $table.Cell($i+2, 1).Range.Text = $upgradeRows[$i][0]
    $table.Cell($i+2, 2).Range.Text = $upgradeRows[$i][1]
}

$sel.MoveDown(5, $numRows + 1)
$sel.TypeParagraph()

# ── 10. Verification Plan ────────────────────────────────────

Set-Heading1 "10. Verification Plan"

Set-Heading2 "10.1 Automated Tests"
Set-Normal "dotnet test tests/Kalam.Domain.Tests"
Set-Normal "dotnet test tests/Kalam.Application.Tests"
Set-Normal "dotnet test tests/Kalam.Integration.Tests"
$sel.TypeParagraph()

Set-Heading2 "10.2 Manual Verification"
Set-Bullet "Al-Quran dapat dibaca dari Surah Al-Fatihah hingga An-Nas"
Set-Bullet "Tajwid highlighting tampil benar dengan warna berbeda per hukum tajwid"
Set-Bullet "Bookmark tersimpan dan ter-sync antar device"
Set-Bullet "Hadist dapat di-browse dan di-search"
Set-Bullet "Doa tampil dengan benar beserta terjemahan"
Set-Bullet "AI Companion merespons pesan emosional dengan ayat & doa yang relevan"
Set-Bullet "Streaming respons AI berjalan lancar (token by token)"
Set-Bullet "Card ayat & doa dapat diklik dan redirect ke halaman yang benar"
$sel.TypeParagraph()

# ── Footer ───────────────────────────────────────────────────

Add-HorizontalLine
Set-Normal "Kalam — Islamic Learning Platform | Implementation Plan v1.0"
Set-Normal ("Generated: " + (Get-Date -Format "dd MMMM yyyy HH:mm"))
Set-Normal "Status: DISETUJUI — Siap Eksekusi"

# ── Save & Close ─────────────────────────────────────────────

$doc.SaveAs([ref]$outputPath, [ref]16)  # 16 = wdFormatDocumentDefault (.docx)
$doc.Close()
$word.Quit()

[System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
[System.GC]::Collect()
[System.GC]::WaitForPendingFinalizers()

Write-Host "SUCCESS: File Word berhasil dibuat di $outputPath"
