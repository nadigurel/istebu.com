const fs = require('fs');

// 1. Update quiz.js
let quiz = fs.readFileSync('js/quiz.js', 'utf8');
quiz = quiz.replace(/İzmir'de hangi bölgeler seni çekiyor\?/, "Türkiye'de hangi bölgeler seni çekiyor?");
quiz = quiz.replace(
  /opts:\[\{e:'🌊',t:'Sahil \(Alsancak, Karşıyaka\)',d:'Deniz manzarası, canlı'\},\{e:'🌿',t:'Sakin \(Bornova, Buca\)',d:'Huzurlu, ulaşılabilir'\},\{e:'💎',t:'Prestij \(Narlıdere, Çeşme\)',d:'Üst segment, villa'\},\{e:'🏗️',t:'Gelişen \(Gaziemir, Torbalı\)',d:'Yatırım potansiyeli'\}\]/,
  `opts:[{e:'🏙️',t:'Metropol & Merkez (İstanbul, Ankara, İzmir)',d:'Canlı hayat, iş imkanları'},{e:'🌊',t:'Kıyı Şeridi (Ege, Akdeniz)',d:'Deniz, yazlık, turizm'},{e:'🌿',t:'Sakin Şehirler & Anadolu',d:'Daha sakin, uygun maliyet'},{e:'🏡',t:'Banliyö & Doğa',d:'Şehre yakın ama doğa içinde'}]`
);
fs.writeFileSync('js/quiz.js', quiz, 'utf8');

// 2. Update home.js
let home = fs.readFileSync('js/home.js', 'utf8');
const newHomeData = `const HomeData = [
  // İSTANBUL
  { id:'kadikoy-2-1-kira', name:'Kadıköy (İstanbul)', district:'İstanbul', type:'kira', rooms:'2+1', propertyType:'daire',
    rentPrice:35000, buyPrice:null, m2:85, aidat: 1500, utilities: 2500,
    img:'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80',
    tags:['Merkezi','Canlı sosyal hayat','Metro yakın'], commute:'🚇 Metro 5 dk',
    investScore:88, lifeScore:92, quietScore:35,
    reason:'İstanbul\\'un Anadolu yakasının kalbi. Ulaşım ağlarının merkezinde.',
    pros:['Kültür ve sanat','Yoğun ulaşım ağı','Sosyal olanaklar'],
    cons:['Gürültülü gece hayatı','Park yeri kıtlığı','Kira çok yüksek'] },
  { id:'beylikduzu-3-1-satin', name:'Beylikdüzü (İstanbul)', district:'İstanbul', type:'satin', rooms:'3+1', propertyType:'daire',
    rentPrice:null, buyPrice:5500000, m2:130, aidat: 2200, utilities: 2800,
    img:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    tags:['Site yaşamı','Uygun m2','Metrobüs'], commute:'🚌 Metrobüs 10 dk',
    investScore:75, lifeScore:80, quietScore:60,
    reason:'Site içi düzenli yaşam arayan aileler için fiyat avantajı.',
    pros:['Yeni binalar','Geniş parklar','Metrobüs ile kesintisiz ulaşım'],
    cons:['Şehir merkezine çok uzak','Trafik yoğunluğu'] },
  { id:'zekeriyakoy-villa-satin', name:'Zekeriyaköy (İstanbul)', district:'İstanbul', type:'satin', rooms:'3+1 veya üzeri', propertyType:'mustakil',
    rentPrice:null, buyPrice:25000000, m2:250, aidat: 8000, utilities: 5000,
    img:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    tags:['Müstakil','Doğa içi','Prestij'], commute:'🚗 Araçla 45 dk',
    investScore:90, lifeScore:95, quietScore:90,
    reason:'Orman içinde lüks villa hayatı.',
    pros:['Müstakil yaşam','Doğa ile iç içe','Prestijli bölge'],
    cons:['Yüksek aidat','Arabasız ulaşım imkansız'] },

  // ANKARA
  { id:'cankaya-3-1-kira', name:'Çankaya (Ankara)', district:'Ankara', type:'kira', rooms:'3+1', propertyType:'daire',
    rentPrice:28000, buyPrice:null, m2:120, aidat: 1800, utilities: 3000,
    img:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    tags:['Merkezi','Güvenli','Prestijli'], commute:'🚗 Araçla 15 dk',
    investScore:85, lifeScore:88, quietScore:65,
    reason:'Başkentin en elit bölgesi, bürokrasi ve elçiliklerin merkezi.',
    pros:['Güvenli bölge','Seçkin komşular','Büyük parklar'],
    cons:['Eski binalar','Trafik sorunu'] },
  { id:'cayyolu-villa-satin', name:'Çayyolu (Ankara)', district:'Ankara', type:'satin', rooms:'3+1 veya üzeri', propertyType:'mustakil',
    rentPrice:null, buyPrice:18000000, m2:220, aidat: 5000, utilities: 4000,
    img:'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80',
    tags:['Site yaşamı','Geniş evler','Huzur'], commute:'🚇 Metro 20 dk',
    investScore:82, lifeScore:90, quietScore:85,
    reason:'Ankara\\'da batıya doğru büyümenin en başarılı lüks yerleşimi.',
    pros:['Düzenli kentleşme','Sessizlik','AVM ve okullara yakınlık'],
    cons:['Merkeze uzak','Araç bağımlılığı'] },

  // İZMİR
  { id:'alsancak-1-1-kira', name:'Alsancak (İzmir)', district:'İzmir', type:'kira', rooms:'1+1', propertyType:'daire',
    rentPrice:22000, buyPrice:null, m2:65, aidat: 800, utilities: 1500,
    img:'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    tags:['Deniz manzarası','Metro yakın','Canlı sosyal hayat'], commute:'🚶 Yürüme mesafesi',
    investScore:88, lifeScore:92, quietScore:35,
    reason:'Deniz kenarı, kafeler, metro — sosyal ve dinamik yaşam arayanlar için.',
    pros:['Denize yürüme mesafesi','Yoğun ulaşım ağı','Kafeler kapı önünde'],
    cons:['Gürültülü gece hayatı','Park yeri kıtlığı','Eski binalar'] },
  { id:'urla-mustakil-satin', name:'Urla (İzmir)', district:'İzmir', type:'satin', rooms:'3+1 veya üzeri', propertyType:'mustakil',
    rentPrice:null, buyPrice:15000000, m2:180, aidat: 3000, utilities: 3500,
    img:'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    tags:['Doğa','Gastronomi','Müstakil'], commute:'🚗 Araçla 35 dk',
    investScore:92, lifeScore:95, quietScore:90,
    reason:'Ege\\'nin yeni cazibe merkezi, bağ yolları ve gastronomi.',
    pros:['Müstakil yaşam','Temiz hava','Hızlı değer artışı'],
    cons:['Merkeze uzak','Yazın kalabalık'] },

  // ANTALYA (Yazlık & Daire)
  { id:'muratpasa-2-1-kira', name:'Muratpaşa (Antalya)', district:'Antalya', type:'kira', rooms:'2+1', propertyType:'daire',
    rentPrice:20000, buyPrice:null, m2:95, aidat: 1000, utilities: 2000,
    img:'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
    tags:['Merkezi','Sahil yakın','Sıcak iklim'], commute:'🚶 Yürüme mesafesi',
    investScore:80, lifeScore:85, quietScore:60,
    reason:'Antalya\\'nın kalbi, Kaleiçi ve denize yürüme mesafesinde yaşam.',
    pros:['Denize yakınlık','Tarihi doku','Sürekli turizm'],
    cons:['Yazın aşırı sıcak','Nem'] },
  { id:'alanya-yazlik-satin', name:'Alanya (Antalya)', district:'Antalya', type:'satin', rooms:'2+1', propertyType:'yazlik', bestSeason:'Nisan - Kasım',
    rentPrice:null, buyPrice:4500000, m2:110, aidat: 1500, utilities: 1800,
    img:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    tags:['Yazlık','Havuzlu Site','Turistik'], commute:'🚗 Araçla 10 dk',
    investScore:86, lifeScore:82, quietScore:70,
    reason:'Hem tatil evi hem de yüksek yabancı talebi ile döviz bazlı kira getirisi.',
    pros:['Kira getirisi yüksek','Uzun yaz sezonu','Plajlara yakınlık'],
    cons:['Turist kalabalığı','Yazın bunaltıcı sıcak'] },

  // BURSA
  { id:'nilufer-3-1-satin', name:'Nilüfer (Bursa)', district:'Bursa', type:'satin', rooms:'3+1', propertyType:'daire',
    rentPrice:null, buyPrice:4200000, m2:140, aidat: 1200, utilities: 2500,
    img:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    tags:['Modern','Sanayi kenti','Geniş'], commute:'🚇 Metro 10 dk',
    investScore:78, lifeScore:86, quietScore:75,
    reason:'Bursa\\'nın en modern ve planlı yerleşim bölgesi.',
    pros:['Düzenli altyapı','Geniş sosyal alanlar','Metromal yakınlığı'],
    cons:['Sanayi yoğunluğu kaynaklı hava kalitesi','Artan trafik'] }
];`;

const newScoreHome = `function scoreHome(home, answers){
  let score = 50;
  const budget = parseInt(answers.home_budget || 0);
  const type = answers.home_type;
  const purpose = answers.home_purpose;
  const rooms = answers.home_rooms;
  const districts = answers.home_district || [];
  const commute = answers.home_commute;
  const feature = answers.home_feature;

  // Tip uyumu
  if(type === 'Kiralamak istiyorum' && home.type === 'kira') score += 20;
  else if(type === 'Satın almak istiyorum' && home.type === 'satin') score += 20;
  else if(type === 'İkisini de değerlendiririm') score += 10;
  else score -= 15;

  // Bütçe uyumu
  const price = home.type === 'kira' ? home.rentPrice : home.buyPrice;
  if(price && budget > 0){
    const ratio = price / budget;
    if(ratio <= 0.85) score += 18;
    else if(ratio <= 1.0) score += 14;
    else if(ratio <= 1.15) score += 5;
    else score -= 20;
  }

  // Oda sayısı
  const roomMap = {'Stüdyo / 1+0':'1+0', '1+1':'1+1', '2+1':'2+1', '3+1 veya üzeri':['3+1','3+1 veya üzeri']};
  if(home.rooms === roomMap[rooms] || (Array.isArray(roomMap[rooms]) && roomMap[rooms].includes(home.rooms))) score += 15;
  else score -= 5;

  // Bölge
  const districtKeywords = {
    'Metropol & Merkez (İstanbul, Ankara, İzmir)': ['İstanbul','Ankara','İzmir'],
    'Kıyı Şeridi (Ege, Akdeniz)': ['İzmir','Antalya'],
    'Sakin Şehirler & Anadolu': ['Bursa'],
    'Banliyö & Doğa': ['mustakil', 'Urla', 'Zekeriyaköy', 'Çayyolu']
  };
  
  let districtMatch = false;
  for(const d of districts){
    const keywords = districtKeywords[d] || [];
    if(keywords.some(k => home.district.includes(k) || home.tags.includes('Doğa') || home.name.includes(k) || home.propertyType.includes(k))){ districtMatch = true; break; }
  }
  if(districtMatch) score += 12;

  // Ulaşım tercihi
  if(commute === 'Yürüme mesafesi şart' && home.commute.includes('🚶')) score += 10;
  else if(commute === 'Araçla 20 dk kabul ederim') score += 5;
  else if(commute === 'Lokasyon ikincil') score += 3;

  // Amaç
  if(purpose === 'Yatırım aracı') score += Math.round((home.investScore - 70) / 4);
  if(purpose === 'Yaşam yuvam' || purpose === 'Aile yuvası') score += Math.round((home.lifeScore - 70) / 4);
  if(purpose === 'Geçici konut' && home.type === 'kira') score += 8;

  // Özellik tercihi
  if(feature === 'Deniz / doğa manzarası' && home.tags.some(t => t.toLowerCase().includes('manzara') || t.toLowerCase().includes('sahil') || t.toLowerCase().includes('deniz') || t.toLowerCase().includes('doğa'))) score += 10;
  if(feature === 'Sessizlik & huzur') score += Math.round((home.quietScore - 60) / 5);
  if(feature === 'Site içi havuz / spor' && home.tags.some(t => t.toLowerCase().includes('site'))) score += 8;

  return Math.min(Math.max(score, 42), 97);
}`;

// Replace HomeData
home = home.replace(/const HomeData = \[[\s\S]*?\];\s*\/\/\s*───\s*EV\s*SCORING\s*───/, newHomeData + '\n\n// ─── EV SCORING ───');

// Replace scoreHome
home = home.replace(/function scoreHome\([\s\S]*?return Math\.min\(Math\.max\(score, 42\), 97\);\n\}/, newScoreHome);

// Replace "İzmir gayrimenkul uzmanısın" with "Türkiye gayrimenkul uzmanısın"
home = home.replace(/Sen İzmir gayrimenkul uzmanısın/g, 'Sen Türkiye gayrimenkul uzmanısın');

// Add computeCarMonthlyBuckets update in home.js as well
home = home.replace(
  /let bakimYillik=15000;[\s\S]*?const digerYillik=sigortaYillik\+kaskoYillik\+bakimYillik\+mtvYillik;/,
  `const sigortaYillik = car.sigorta || Math.round(price*sigortaOran);
  const kaskoYillik = car.kasko || Math.round(price*kaskoOran);
  const n=String(car.name||'').toLowerCase();
  let bakimYillik=car.bakim || 15000;
  if(!car.bakim) {
    if(/bmw|mercedes|audi/.test(n))bakimYillik=45000;
    else if(/volvo/.test(n))bakimYillik=38000;
    else if(/volkswagen|skoda/.test(n))bakimYillik=22000;
    else if(/toyota|honda/.test(n))bakimYillik=12000;
    else if(/hyundai|nissan/.test(n))bakimYillik=14000;
    else if(/renault|fiat|dacia/.test(n))bakimYillik=10000;
    if(isUsed)bakimYillik=Math.round(bakimYillik*1.35);
  }
  let mtvYillik = car.mtv || (price>6000000?25000:price>3000000?16000:price>2000000?12000:8000);
  const digerYillik=sigortaYillik+kaskoYillik+bakimYillik+mtvYillik;`
);

fs.writeFileSync('js/home.js', home, 'utf8');
console.log('Successfully updated home.js and quiz.js');
