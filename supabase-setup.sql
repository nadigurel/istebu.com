-- ═══════════════════════════════════════════════════════════
-- İŞTEBU — Supabase Veritabanı Kurulum SQL  v2
-- Supabase > SQL Editor > New Query > Bu kodu yapıştır > Run
-- ═══════════════════════════════════════════════════════════

-- 1. KULLANICI PROFİLLERİ
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  ad_soyad text not null,
  telefon text,
  avatar_url text,
  rol text default 'kullanici' check (rol in ('kullanici','admin')),
  created_at timestamptz default now()
);
alter table profiles enable row level security;

create policy if not exists "Kendi profilini gör" on profiles for select using (auth.uid() = id);
create policy if not exists "Kendi profilini güncelle" on profiles for update using (auth.uid() = id);
create policy if not exists "Profil oluştur" on profiles for insert with check (auth.uid() = id);
create policy if not exists "Admin herkesi görür" on profiles for select using (
  exists (select 1 from profiles where id = auth.uid() and rol = 'admin')
);
-- Herkes profillerin ad_soyad ve telefon bilgisini görebilsin (ilan kartları için)
create policy if not exists "Profil özet herkese açık" on profiles for select using (true);

-- 2. İLANLAR TABLOSU
create table if not exists ilanlar (
  id uuid default gen_random_uuid() primary key,
  kullanici_id uuid references profiles(id) on delete cascade not null,
  kategori text not null check (kategori in ('araba','ev','tatil')),
  baslik text not null,
  aciklama text,
  fiyat numeric,
  il text,
  ilce text,
  onay_durumu text default 'bekliyor' check (onay_durumu in ('bekliyor','onaylandi','reddedildi')),
  onay_tarihi timestamptz,
  goruntuleme_sayisi integer default 0,
  aktif boolean default true,
  ozellikler jsonb default '{}',
  resimler text[] default '{}',
  arama_vektoru tsvector,          -- Full-text arama için
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table ilanlar enable row level security;

-- Full-text search index (Türkçe)
create index if not exists idx_ilanlar_arama on ilanlar using gin(arama_vektoru);
create index if not exists idx_ilanlar_kategori on ilanlar(kategori);
create index if not exists idx_ilanlar_il on ilanlar(il);
create index if not exists idx_ilanlar_fiyat on ilanlar(fiyat);
create index if not exists idx_ilanlar_onay on ilanlar(onay_durumu, aktif);

-- Arama vektörü otomatik güncelleme
create or replace function update_ilan_arama_vektoru()
returns trigger as $$
begin
  new.arama_vektoru :=
    setweight(to_tsvector('simple', coalesce(new.baslik, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(new.aciklama, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(new.il, '')), 'C') ||
    setweight(to_tsvector('simple', coalesce(new.ilce, '')), 'C');
  return new;
end;
$$ language plpgsql;

create trigger ilanlar_arama_vektoru_guncelle
  before insert or update on ilanlar
  for each row execute function update_ilan_arama_vektoru();

-- RLS Policies
create policy if not exists "Onaylı ilanlar herkese açık" on ilanlar for select
  using (onay_durumu = 'onaylandi' and aktif = true);
create policy if not exists "Kendi ilanlarını gör" on ilanlar for select
  using (auth.uid() = kullanici_id);
create policy if not exists "İlan oluştur" on ilanlar for insert
  with check (auth.uid() = kullanici_id);
create policy if not exists "Kendi ilanını güncelle" on ilanlar for update
  using (auth.uid() = kullanici_id);
create policy if not exists "Admin tüm ilanlar" on ilanlar for all
  using (exists (select 1 from profiles where id = auth.uid() and rol = 'admin'));

-- 3. FAVORİLER
create table if not exists favoriler (
  id uuid default gen_random_uuid() primary key,
  kullanici_id uuid references profiles(id) on delete cascade,
  ilan_id uuid references ilanlar(id) on delete cascade,
  created_at timestamptz default now(),
  unique(kullanici_id, ilan_id)
);
alter table favoriler enable row level security;
create policy if not exists "Kendi favorileri" on favoriler for all using (auth.uid() = kullanici_id);

-- 4. MESAJLAR
create table if not exists mesajlar (
  id uuid default gen_random_uuid() primary key,
  gonderen_id uuid references profiles(id) on delete cascade,
  alici_id uuid references profiles(id) on delete cascade,
  ilan_id uuid references ilanlar(id) on delete set null,
  icerik text not null,
  okundu boolean default false,
  created_at timestamptz default now()
);
alter table mesajlar enable row level security;
create policy if not exists "Kendi mesajları" on mesajlar for select
  using (auth.uid() = gonderen_id or auth.uid() = alici_id);
create policy if not exists "Mesaj gönder" on mesajlar for insert
  with check (auth.uid() = gonderen_id);
create policy if not exists "Okundu işaretle" on mesajlar for update
  using (auth.uid() = alici_id);

-- 5. AI SOHBET GEÇMİŞİ
create table if not exists ai_gecmis (
  id uuid default gen_random_uuid() primary key,
  kullanici_id uuid references profiles(id) on delete cascade,
  kategori text,
  quiz_cevaplari jsonb,
  oneri_sonucu jsonb,
  created_at timestamptz default now()
);
alter table ai_gecmis enable row level security;
create policy if not exists "Kendi AI geçmişi" on ai_gecmis for all using (auth.uid() = kullanici_id);

-- 6. OTOMATİK GÜNCELLEME ZAMANI
create or replace function update_updated_at()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

drop trigger if exists ilanlar_updated_at on ilanlar;
create trigger ilanlar_updated_at before update on ilanlar
  for each row execute function update_updated_at();

-- 7. YENİ KULLANICI PROFİL OTO-OLUŞTUR
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, ad_soyad)
  values (new.id, coalesce(new.raw_user_meta_data->>'ad_soyad', split_part(new.email,'@',1)))
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- 8. GÖRÜNTÜLEME SAYACI
create or replace function increment_goruntuleme(ilan_id uuid)
returns void as $$
  update ilanlar set goruntuleme_sayisi = goruntuleme_sayisi + 1 where id = ilan_id;
$$ language sql security definer;

-- 9. METİN ARAMA FONKSİYONU (RPC)
create or replace function ilanlar_ara(
  arama_terimi text default '',
  p_kategori text default null,
  p_il text default null,
  p_ilce text default null,
  p_min_fiyat numeric default null,
  p_max_fiyat numeric default null,
  p_siralama text default 'yeni',
  p_limit int default 20,
  p_offset int default 0
)
returns table (
  id uuid, kullanici_id uuid, kategori text, baslik text, aciklama text,
  fiyat numeric, il text, ilce text, onay_durumu text, goruntuleme_sayisi int,
  ozellikler jsonb, resimler text[], created_at timestamptz,
  ad_soyad text, telefon text
) as $$
begin
  return query
  select
    i.id, i.kullanici_id, i.kategori, i.baslik, i.aciklama,
    i.fiyat, i.il, i.ilce, i.onay_durumu, i.goruntuleme_sayisi,
    i.ozellikler, i.resimler, i.created_at,
    p.ad_soyad, p.telefon
  from ilanlar i
  left join profiles p on p.id = i.kullanici_id
  where
    i.onay_durumu = 'onaylandi' and i.aktif = true
    and (p_kategori is null or i.kategori = p_kategori)
    and (p_il is null or i.il = p_il)
    and (p_ilce is null or i.ilce = p_ilce)
    and (p_min_fiyat is null or i.fiyat >= p_min_fiyat)
    and (p_max_fiyat is null or i.fiyat <= p_max_fiyat)
    and (
      arama_terimi = '' or arama_terimi is null
      or i.arama_vektoru @@ plainto_tsquery('simple', arama_terimi)
      or i.baslik ilike '%' || arama_terimi || '%'
    )
  order by
    case when p_siralama = 'fiyat_artan' then i.fiyat end asc nulls last,
    case when p_siralama = 'fiyat_azalan' then i.fiyat end desc nulls last,
    case when p_siralama = 'populer' then i.goruntuleme_sayisi end desc nulls last,
    i.created_at desc
  limit p_limit offset p_offset;
end;
$$ language plpgsql security definer;

-- 10. STORAGE BUCKET (Supabase Dashboard'dan yapılabilir, ya da burada)
-- Supabase > Storage > New bucket > "ilan-resimleri" > Public: true
-- Veya SQL:
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ilan-resimleri', 'ilan-resimleri', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do nothing;

-- Storage RLS — herkes okuyabilir, kayıtlı kullanıcı kendi klasörüne yazabilir
create policy if not exists "Herkes görebilir" on storage.objects for select
  using (bucket_id = 'ilan-resimleri');
create policy if not exists "Kayıtlı kullanıcı yükleyebilir" on storage.objects for insert
  with check (bucket_id = 'ilan-resimleri' and auth.uid() is not null);
create policy if not exists "Kendi dosyasını silebilir" on storage.objects for delete
  using (bucket_id = 'ilan-resimleri' and auth.uid()::text = (storage.foldername(name))[1]);

-- 11. ADMIN ROL ATAMA (email adresini kendininkiyle değiştir!)
-- update profiles set rol = 'admin'
-- where id = (select id from auth.users where email = 'senin@email.com');

select 'Kurulum tamamlandı! ✅ v2' as durum;
