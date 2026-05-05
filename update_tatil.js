const fs = require('fs');

let tatil = fs.readFileSync('js/tatil.js', 'utf8');

const newTatilData = `const TatilData=[
  // AKDENİZ
  {id:'kas',name:'Kaş',district:'Antalya',tip:'deniz-doga',sure:'uzun',kimle:'cift-arkadaslar',
   fiyatAralik:'2.500–12.000 TL/gece',img:'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80',
   tags:['Dalış','Sakin koylar','Boutique'],mesafe:'✈️ Dalaman 150 km', ulasimMaliyeti: 3000, enIyiSezon: 'Haziran - Ekim', oneCikanAktiviteler: ['Tüplü Dalış', 'Kaputaş Plajı', 'Meis Turu'],
   investScore:85,lifeScore:90,quietScore:75, minPrice: 2500,
   reason:"Akdeniz'in en bohem ve berrak sularına sahip beldesi, dalış tutkunlarının favorisi.",
   pros:['Muazzam deniz altı zenginliği','Küçük butik işletmeler','Doğal güzellik'],
   cons:['Ulaşım zorluğu (havalimanına uzak)','Büyük kum plajı az','Yazın çok sıcak']},
  {id:'kemer',name:'Kemer',district:'Antalya',tip:'deniz-eglence',sure:'kisa-uzun',kimle:'aile-arkadaslar',
   fiyatAralik:'4.000–25.000 TL/gece',img:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
   tags:['Resort','Her şey dahil','Gece hayatı'],mesafe:'✈️ Antalya 60 km', ulasimMaliyeti: 1500, enIyiSezon: 'Mayıs - Ekim', oneCikanAktiviteler: ['Olympos Teleferik', 'Kulüpler', 'Phaselis'],
   investScore:75,lifeScore:80,quietScore:40, minPrice: 4000,
   reason:"Lüks resortlar, her şey dahil konforu ve sabaha kadar süren eğlencenin adresi.",
   pros:['Kesintisiz hizmet','Havalimanına yakın','Dağ ve deniz bir arada'],
   cons:['Çok turistik','Otellerden çıkmama eğilimi','Nem oranı yüksek']},
  {id:'alanya',name:'Alanya',district:'Antalya',tip:'deniz-eglence',sure:'uzun',kimle:'aile-cift',
   fiyatAralik:'2.000–10.000 TL/gece',img:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
   tags:['Uzun plajlar','Tarihi kale','Ekonomik'],mesafe:'✈️ Gazipaşa 40 km', ulasimMaliyeti: 2000, enIyiSezon: 'Nisan - Kasım', oneCikanAktiviteler: ['Alanya Kalesi', 'Kleopatra Plajı', 'Dim Çayı'],
   investScore:80,lifeScore:82,quietScore:50, minPrice: 2000,
   reason:"Avrupalı turistlerin gözdesi; sıcak deniz, uzun sahil şeridi ve uygun fiyatlı oteller.",
   pros:['Uygun fiyatlı konaklama seçenekleri','Çok uzun yaz sezonu','Gazipaşa havalimanı avantajı'],
   cons:['Aşırı nem ve sıcak','Aşırı kalabalık']},

  // EGE
  {id:'bodrum',name:'Bodrum',district:'Muğla',tip:'deniz-eglence-gastro',sure:'hafta-sonu-uzun',kimle:'herkes',
   fiyatAralik:'4.000–30.000 TL/gece',img:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
   tags:['Lüks','Gece Hayatı','Beach Club'],mesafe:'✈️ Milas-Bodrum 35 km', ulasimMaliyeti: 2500, enIyiSezon: 'Mayıs - Eylül', oneCikanAktiviteler: ['Bodrum Kalesi', 'Beach Clublar', 'Yalıkavak'],
   investScore:90,lifeScore:88,quietScore:45, minPrice: 4000,
   reason:"Türkiye'nin tartışmasız lüks tatil ve eğlence başkenti.",
   pros:['Sayısız koy ve lüks beach club','Kaliteli restoranlar','Havalimanı rahatlığı'],
   cons:['Çok pahalı','Trafik sıkıntısı (özellikle Yalıkavak)']},
  {id:'cesme',name:'Çeşme / Alaçatı',district:'İzmir',tip:'deniz-gastro',sure:'kisa-uzun',kimle:'herkes',
   fiyatAralik:'3.000–20.000 TL/gece',img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
   tags:['Sörf','Butik','Taş Sokaklar'],mesafe:'✈️ Adnan Menderes 80 km', ulasimMaliyeti: 1200, enIyiSezon: 'Haziran - Eylül', oneCikanAktiviteler: ['Ilıca Plajı', 'Alaçatı Sörf', 'Marina'],
   investScore:92,lifeScore:90,quietScore:38, minPrice: 3000,
   reason:"Serin ve berrak suyu, sörf imkanları ve Alaçatı'nın dar taş sokakları.",
   pros:['Muazzam rüzgar sörfü ortamı','İzmir\\'e otoyol ile yakınlık','Trend mekanlar'],
   cons:['Aşırı rüzgarlı olabilir','Yüksek fiyatlar']},
  {id:'datca',name:'Datça',district:'Muğla',tip:'doga-deniz',sure:'kisa',kimle:'aile-cift',
   fiyatAralik:'1.500–8.000 TL/gece',img:'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
   tags:['Sakinlik','Badem ağaçları','Bükler'],mesafe:'✈️ Dalaman 160 km', ulasimMaliyeti: 2500, enIyiSezon: 'Mayıs - Ekim', oneCikanAktiviteler: ['Knidos Antik Kenti', 'Palamutbükü', 'Eski Datça'],
   investScore:82,lifeScore:85,quietScore:85, minPrice: 1500,
   reason:"Ege ile Akdeniz'in kesiştiği noktada, badem ve zeytin ağaçları içinde huzur.",
   pros:['Oksijeni bol temiz hava','Bakir koylar (bükler)','Sakin ve sessiz'],
   cons:['Ulaşım virajlı ve uzun','Gece hayatı kısıtlı']},

  // KARADENİZ
  {id:'trabzon_ayder',name:'Trabzon / Ayder',district:'Rize & Trabzon',tip:'doga',sure:'kisa',kimle:'aile-arkadaslar',
   fiyatAralik:'1.500–6.000 TL/gece',img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
   tags:['Yaylalar','Yeşilin her tonu','Serinlik'],mesafe:'✈️ Trabzon / Rize Havalimanı', ulasimMaliyeti: 3500, enIyiSezon: 'Haziran - Ağustos', oneCikanAktiviteler: ['Sümela Manastırı', 'Ayder Yaylası', 'Zilkale'],
   investScore:70,lifeScore:80,quietScore:90, minPrice: 1500,
   reason:"Sıcaktan bunalanlar için şelaleler, ormanlar ve yaylalar ile dolu Karadeniz rüyası.",
   pros:['Bunaltmayan serin hava','Muhteşem doğa ve yöresel lezzetler','Ahşap bungalovlar'],
   cons:['Yağmur riski yüksek','Denize girme imkanı az']},

  // İÇ ANADOLU & DOĞU
  {id:'kapadokya',name:'Kapadokya',district:'Nevşehir',tip:'gastro-doga',sure:'hafta-sonu',kimle:'cift-arkadaslar',
   fiyatAralik:'2.500–15.000 TL/gece',img:'https://images.unsplash.com/photo-1516594798947-e65505dbb29d?w=800&q=80',
   tags:['Balon Turu','Peri Bacaları','Mağara Oteller'],mesafe:'✈️ Nevşehir / Kayseri', ulasimMaliyeti: 2000, enIyiSezon: 'Nisan-Mayıs, Eylül-Ekim', oneCikanAktiviteler: ['Sıcak Hava Balonu', 'Göreme Açık Hava', 'Avanos Çömlek'],
   investScore:85,lifeScore:88,quietScore:78, minPrice: 2500,
   reason:"Dünyada eşi benzeri olmayan jeolojik oluşumlar, mağara otelleri ve mistik atmosfer.",
   pros:['Mağara otel deneyimi','Eşsiz balon manzarası','Fotoğraf severler için cennet'],
   cons:['Deniz yok','Balon turları çok pahalı']},
  {id:'kars',name:'Kars / Sarıkamış',district:'Kars',tip:'doga-gastro',sure:'kisa',kimle:'cift-arkadaslar',
   fiyatAralik:'1.200–5.000 TL/gece',img:'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80',
   tags:['Doğu Ekspresi','Kış Sporları','Baltık Mimarisi'],mesafe:'🚆 Doğu Ekspresi / ✈️ Kars', ulasimMaliyeti: 2500, enIyiSezon: 'Aralık - Mart', oneCikanAktiviteler: ['Ani Harabeleri', 'Çıldır Gölü', 'Sarıkamış Kayak'],
   investScore:72,lifeScore:80,quietScore:85, minPrice: 1200,
   reason:"Doğu Ekspresi nostaljisi, donmuş Çıldır Gölü ve Alpler kalitesinde kar.",
   pros:['Kış masalı atmosferi','Uygun fiyatlı kayak imkanı','Tarihi doku'],
   cons:['Yaz aylarında alternatif az','Aşırı soğuk']}
];`;

tatil = tatil.replace(/const TatilData=\[[\s\S]*?\];/, newTatilData);

const newScoreTatil = `function scoreTatil(t,A){
  let s=50;
  const tip=A.tatil_tip||'',kimle=A.tatil_kimle||'',sure=A.tatil_sure||'',bud=parseInt(A.tatil_budget||0);
  if(tip.includes('Deniz')&&t.tip.includes('deniz'))s+=22;
  if(tip.includes('Doğa')&&t.tip.includes('doga'))s+=22;
  if(tip.includes('Gastronomi')&&t.tip.includes('gastro'))s+=22;
  if(tip.includes('Eğlence')&&t.quietScore<50)s+=16;
  if(kimle.includes('Aile')&&t.kimle.includes('aile'))s+=14;
  if((kimle.includes('İkimiz')||kimle.includes('Çift'))&&t.kimle.includes('cift'))s+=12;
  if(kimle.includes('Arkadaş')&&t.kimle.includes('arkadaslar'))s+=12;
  if(sure.includes('Hafta sonu')&&t.sure.includes('hafta-sonu'))s+=10;
  if(sure.includes('Kısa tatil')&&t.sure.includes('kisa'))s+=10;
  if(sure.includes('Uzun tatil')&&t.sure.includes('uzun'))s+=10;
  // bütçe uyumu
  const minP=t.minPrice||1500;
  if(bud>=minP)s+=8; else s-=15;
  return Math.min(Math.max(s,40),97);
}`;

tatil = tatil.replace(/function scoreTatil\(t,A\){\n[\s\S]*?return Math\.min\(Math\.max\(s,40\),97\);\n}/, newScoreTatil);

// Fix "İzmir" texts
tatil = tatil.replace(/İzmir tatil uzmanısın/g, 'Türkiye tatil uzmanısın');
tatil = tatil.replace(/İzmir çevresi tatil/g, 'Türkiye tatil rotası');

// Update _tatilHeroCard to show new fields and remove "İzmir" from links
tatil = tatil.replace(
  /<div class="car-model" style="margin-bottom:6px">\$\{t.district\} · \$\{t.mesafe\}<\/div>/g,
  `<div class="car-model" style="margin-bottom:6px">\${t.district} · \${t.mesafe}</div>
   <div style="font-size:13px;color:var(--muted);margin-bottom:8px">🗓️ En İyi Sezon: \${t.enIyiSezon||'Tüm Yıl'} | ✈️ Ulaşım: ~\${t.ulasimMaliyeti||0} TL</div>`
);

tatil = tatil.replace(/encodeURIComponent\(t.name\+' İzmir'\)/g, 'encodeURIComponent(t.name)');

fs.writeFileSync('js/tatil.js', tatil, 'utf8');
console.log('Successfully updated tatil.js');
