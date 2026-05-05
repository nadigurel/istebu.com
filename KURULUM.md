# İşteBu Platform — Kurulum Rehberi v2

## 📋 Genel Bakış

Bu proje 3 servise bağlıdır:
- **Supabase** — Veritabanı (PostgreSQL) + Auth + Storage
- **Netlify** — Hosting + Functions (API key'ler burada gizlenir)
- **Anthropic** — Claude AI API

---

## 1️⃣ Supabase Kurulumu

### 1.1 Proje Oluşturma
1. [supabase.com](https://supabase.com) → New Project
2. **Project name**: istebu  
3. **Region**: Europe (Frankfurt) — Türkiye'ye en yakın

### 1.2 Veritabanı Şeması
1. Supabase Dashboard → **SQL Editor** → **New Query**
2. `supabase-setup.sql` dosyasının tümünü yapıştır → **Run**
3. Çıktıda `Kurulum tamamlandı! ✅ v2` görmelisiniz

### 1.3 Storage Bucket Kontrolü
SQL script'i bucket'ı otomatik oluşturur. Kontrol için:
- Storage → Buckets → `ilan-resimleri` (Public: ✅)

### 1.4 Bağlantı Bilgileri
Settings → API bölümünden alın:
- **Project URL**: `https://xxxx.supabase.co`
- **anon public key**: `eyJhbG...`
- **service_role key**: `eyJhbG...` ← GİZLİ, Netlify'a eklenecek

### 1.5 Supabase URL'ini Koda Ekle
`js/supabase.js` dosyasını açın, en üstteki 2 satırı güncelleyin:
```js
const SUPABASE_URL = 'https://PROJE_ID.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbG...ANON_KEY...';
```

---

## 2️⃣ Netlify Deployment

### 2.1 GitHub'a Yükle
```bash
git init
git add .
git commit -m "istebu v2"
git remote add origin https://github.com/KULLANICI/istebu.git
git push -u origin main
```

### 2.2 Netlify'a Bağla
1. [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
2. GitHub repo'sunu seç
3. **Build settings** otomatik `netlify.toml`'dan gelir
4. **Deploy site** tıkla

### 2.3 Environment Variables Ekle
Site → **Site configuration** → **Environment variables** → **Add variable**

| Key | Value | Açıklama |
|-----|-------|----------|
| `CLAUDE_API_KEY` | `sk-ant-api03-...` | Anthropic Console'dan |
| `SUPABASE_URL` | `https://xxxx.supabase.co` | Supabase Project URL |
| `SUPABASE_SERVICE_KEY` | `eyJhbG...` | service_role key (gizli!) |

### 2.4 Redeploy
Variables eklendikten sonra: **Deploys** → **Trigger deploy** → **Deploy site**

---

## 3️⃣ Admin Kullanıcı Tanımla

SQL Editor'de:
```sql
UPDATE profiles
SET rol = 'admin'
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'senin@email.com'
);
```

---

## 4️⃣ Supabase Auth Ayarları

### Email Doğrulama (Opsiyonel)
Authentication → Email → **Confirm email**: OFF (geliştirme aşaması için)

### Site URL
Authentication → URL Configuration:
- **Site URL**: `https://sitenin-adresi.netlify.app`
- **Redirect URLs**: aynı URL + `/`

---

## 5️⃣ Özellikler & Akış

### Kullanıcı Akışı
```
Kayıt ol → E-posta doğrula → Giriş → İlan ver → Admin onaylar → Yayında
```

### Admin Akışı
- Profil → Admin Panel → ⏳ Onay Bekleyen → Onayla / Reddet

### İlan Arama
- Metin arama (başlık + açıklama)
- İl / İlçe filtresi
- Min / Max fiyat
- Sıralama: Yeni / Fiyat / Popüler

---

## 🔧 Geliştirici Notları

### Yerelde Test
Bu repo artık `package.json` + `server.js` içerir.

Önce bağımlılıkları kurun:
```bash
npm install
```

Sadece statik siteyi yerelde açmak için:
```bash
npm run dev
```
Ardından `http://localhost:3000`.

Netlify Functions ile birlikte test etmek için:
```bash
npm run netlify:dev
```
Ardından `http://localhost:8888`.

### Resim Yükleme
- `/.netlify/functions/upload-image` endpoint'i
- Supabase Storage `ilan-resimleri` bucket'ına yüklenir
- Maks 5MB, JPG/PNG/WebP desteklenir
- Kullanıcı başına `userId/` klasöründe saklanır

### Claude API Güvenliği
- `/.netlify/functions/claude-proxy` endpoint'i
- API key sunucuda, kullanıcıya görünmez
- Model whitelist: haiku (default) / sonnet / opus
- Max token: 1000

---

## 💰 Maliyet (Aşama 1)

| Servis | Plan | Maliyet |
|--------|------|---------|
| Supabase | Free | 0 ₺/ay |
| Netlify | Free (100GB/ay) | 0 ₺/ay |
| Claude API | Kullanım başına | ~0-50 ₺/ay |
| **Toplam** | | **~0-50 ₺/ay** |

---

## ✅ Deployment Kontrol Listesi

- [ ] `js/supabase.js` — URL ve anon key güncellendi
- [ ] `supabase-setup.sql` — Supabase'de çalıştırıldı
- [ ] Storage bucket `ilan-resimleri` oluşturuldu (public)
- [ ] Netlify'da 3 env var eklendi
- [ ] Admin kullanıcı rol atandı
- [ ] Auth'da site URL ayarlandı
- [ ] Test: Kayıt ol → İlan ver → Admin onayla → Arama

