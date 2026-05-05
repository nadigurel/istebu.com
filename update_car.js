const fs = require('fs');

const carJsPath = 'js/car.js';
let content = fs.readFileSync(carJsPath, 'utf8');

// We will replace DB_NEW and DB_USED blocks.
const newDbNewStr = `const DB_NEW = {
  entry: {
    suv: [
      { name:'Dacia Duster', model:'1.0 TCe 100 Expression', price:1450000, engine:'1.0 Turbo', tags:['Bütçe Dostu','SUV','Ekonomik'], fuel:'6.2L/100km', warranty:'3 yıl / 100.000 km', dealer:'Dacia Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/2022_Dacia_Duster_Expression_TCe_150_4x4_front.jpg/1200px-2022_Dacia_Duster_Expression_TCe_150_4x4_front.jpg', reason:'Türkiye\\'nin en uygun SUV\\'u. Fiyat/performans şampiyonu.', riskLevel:'low', marketNote:'Piyasa ortalamasında', mtv: 5800, kasko: 22000, sigorta: 8000, bakim: 9000 },
      { name:'Fiat Egea Cross', model:'1.4 Fire Street', price:1250000, engine:'1.4 Benzinli', tags:['Crossover','Uygun Fiyat','Türk Üretimi'], fuel:'6.8L/100km', warranty:'5 yıl / 100.000 km', dealer:'Fiat Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Fiat_Tipo_Cross_2021.jpg/1200px-Fiat_Tipo_Cross_2021.jpg', reason:'SUV havası, şehir bütçesi. Geniş servis ağı.', riskLevel:'low', marketNote:'Piyasa ortalamasında', mtv: 5800, kasko: 18000, sigorta: 7500, bakim: 8000 },
      { name:'MG ZS', model:'1.5 Comfort', price:1350000, engine:'1.5 Benzinli', tags:['Fiyat/Performans','İngiliz/Çin','Geniş'], fuel:'7.2L/100km', warranty:'7 yıl / 150.000 km', dealer:'MG Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/2020_MG_ZS_Exclusive_VTi-Tech_1.5_Front.jpg/1200px-2020_MG_ZS_Exclusive_VTi-Tech_1.5_Front.jpg', reason:'Fiyatına göre çok donanımlı ve geniş garanti süresi.', riskLevel:'mid', marketNote:'Hızlı yükselen marka', mtv: 5800, kasko: 20000, sigorta: 8000, bakim: 10000 }
    ],
    sedan: [
      { name:'Renault Clio', model:'1.0 TCe 90 Evolution', price:1250000, engine:'1.0 Turbo', tags:['Şehirli','Ekonomik','Popüler'], fuel:'5.2L/100km', warranty:'3 yıl / 100.000 km', dealer:'Renault Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/2019_Renault_Clio_V_1.0_SCe_65_Expression_%28facelift%2C_white%29%2C_front_8.15.19.jpg/1200px-2019_Renault_Clio_V.jpg', reason:'Şehir içinin ustası. Düşük tüketim ve park kolaylığı.', riskLevel:'low', marketNote:'Uygun fiyatlı', mtv: 5800, kasko: 17000, sigorta: 7000, bakim: 8500 },
      { name:'Volkswagen Polo', model:'1.0 TSI Life', price:1550000, engine:'1.0 Turbo', tags:['Alman Kalitesi','Şehirli','Değer Korur'], fuel:'5.4L/100km', warranty:'2 yıl / 60.000 km', dealer:'Volkswagen Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/2021_Volkswagen_Polo_Style_1.0_TSI_Front.jpg/1200px-2021_Volkswagen_Polo_Style_1.0_TSI_Front.jpg', reason:'Alman mühendisliği. Sağlam yapısı ve kaliteli iç mekan.', riskLevel:'low', marketNote:'İkinci elde çok güçlü', mtv: 5800, kasko: 21000, sigorta: 8500, bakim: 12000 },
      { name:'Hyundai i20', model:'1.4 MPI Jump', price:1150000, engine:'1.4 Benzinli', tags:['Bütçe Dostu','5 Yıl Garanti'], fuel:'6.5L/100km', warranty:'5 yıl / 100.000 km', dealer:'Hyundai Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/2020_Hyundai_i20_SE_Connect_MHEV_1.0_Front.jpg/1200px-2020_Hyundai_i20_SE_Connect_MHEV_1.0_Front.jpg', reason:'Uygun fiyatlı, sorunsuz motor ve uzun garanti.', riskLevel:'low', marketNote:'Piyasa ortalamasında', mtv: 5800, kasko: 16000, sigorta: 7000, bakim: 8000 }
    ]
  },
  mid: {
    suv: [
      { name:'Chery Tiggo 8 Pro', model:'1.6 TGDI Luxury', price:1950000, engine:'1.6 Turbo', tags:['7 Koltuk','Full Donanım','Fiyat/Performans'], fuel:'8.1L/100km', warranty:'5 yıl / 150.000 km', dealer:'Chery Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Chery_Tiggo_8_Pro_001.jpg/1200px-Chery_Tiggo_8_Pro_001.jpg', reason:'Bu fiyata 7 koltuklu ve en dolu SUV deneyimi.', riskLevel:'mid', marketNote:'Çok satıyor', mtv: 10200, kasko: 28000, sigorta: 9000, bakim: 12000 },
      { name:'Peugeot 3008', model:'1.2 PureTech Allure', price:2400000, engine:'1.2 Turbo', tags:['Tasarım','Avrupalı','Konfor'], fuel:'6.1L/100km', warranty:'3 yıl / 100.000 km', dealer:'Peugeot Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Peugeot_3008_II_Facelift_IMG_4807.jpg/1200px-Peugeot_3008_II_Facelift_IMG_4807.jpg', reason:'Segmentin en şık tasarımlarından biri ve i-Cockpit.', riskLevel:'low', marketNote:'Değer koruyor', mtv: 5800, kasko: 30000, sigorta: 9500, bakim: 14000 },
      { name:'Toyota Corolla Cross', model:'1.8 Hybrid Flame', price:2450000, engine:'1.8 Hibrit', tags:['Hibrit','SUV','Toyota Güveni'], fuel:'4.5L/100km', warranty:'5 yıl / 100.000 km', dealer:'Toyota Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/2021_Toyota_Corolla_Cross_Hybrid_%28facelift%2C_white%29%2C_front_8.15.21.jpg/1200px-2021_Toyota_Corolla_Cross_Hybrid.jpg', reason:'SUV görünümü + hibrit ekonomisi. 5 yıl garanti.', riskLevel:'low', marketNote:'Değer koruyor', mtv: 10200, kasko: 26000, sigorta: 9000, bakim: 11000 },
      { name:'Kia Sportage', model:'1.6 T-GDI Elegance', price:2600000, engine:'1.6 Turbo', tags:['Geniş İç Mekan','Modern','Konforlu'], fuel:'7.2L/100km', warranty:'5 yıl / 150.000 km', dealer:'Kia Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/2022_Kia_Sportage_%28Europe%29.jpg/1200px-2022_Kia_Sportage_%28Europe%29.jpg', reason:'Modern tasarım ve çok geniş iç hacim.', riskLevel:'low', marketNote:'Popüler tercih', mtv: 10200, kasko: 29000, sigorta: 9500, bakim: 13000 }
    ],
    sedan: [
      { name:'Toyota Corolla', model:'1.5 Vision Plus', price:1650000, engine:'1.5 Benzinli', tags:['En Güvenilir','Sorunsuz','Geniş'], fuel:'6.2L/100km', warranty:'5 yıl / 100.000 km', dealer:'Toyota Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/2022_Toyota_Corolla_Hybrid_%28facelift%2C_white%29%2C_front_8.15.22.jpg/1200px-2022_Toyota_Corolla_Hybrid.jpg', reason:'Türkiye\\'nin en çok satan sedanı. Sorunsuzluk abidesi.', riskLevel:'low', marketNote:'Değer koruyor', mtv: 5800, kasko: 20000, sigorta: 8000, bakim: 9000 },
      { name:'Honda Civic', model:'1.5 VTEC Elegance CVT', price:2150000, engine:'1.5 Turbo', tags:['Dinamik','Şık','Performans'], fuel:'6.5L/100km', warranty:'6 yıl / 150.000 km', dealer:'Honda Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/2022_Honda_Civic_Sedan_e-HEV_%28facelift%2C_platinum_white%29%2C_front_9.13.22.jpg/1200px-2022_Honda_Civic_Sedan.jpg', reason:'Dinamik sürüş ve şık tasarımın buluşması.', riskLevel:'low', marketNote:'Gençlerin favorisi', mtv: 5800, kasko: 25000, sigorta: 9000, bakim: 12000 },
      { name:'Citroen C4 X', model:'1.2 PureTech Feel', price:1750000, engine:'1.2 Turbo', tags:['Fastback','Konforlu','Yüksek'], fuel:'6.0L/100km', warranty:'3 yıl / 100.000 km', dealer:'Citroen Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Citroen_C4_X_1.2_PureTech.jpg/1200px-Citroen_C4_X_1.2_PureTech.jpg', reason:'Sedan rahatlığı ve SUV yüksekliği bir arada.', riskLevel:'mid', marketNote:'Yenilikçi tasarım', mtv: 5800, kasko: 23000, sigorta: 8500, bakim: 11000 }
    ]
  },
  premium: {
    suv: [
      { name:'Volkswagen Tiguan', model:'1.5 eTSI Elegance', price:3550000, engine:'1.5 Mild Hybrid', tags:['Premium SUV','Yeni Kasa','DSG'], fuel:'6.5L/100km', warranty:'2 yıl / 60.000 km', dealer:'Volkswagen Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/VW_Tiguan_II_facelift_IMG_3832.jpg/1200px-VW_Tiguan_II.jpg', reason:'Yeni nesil Tiguan deneyimi. Kaliteli malzeme ve mükemmel yalıtım.', riskLevel:'low', marketNote:'Premium segmentin lideri', mtv: 5800, kasko: 45000, sigorta: 12000, bakim: 18000 },
      { name:'Volvo XC40', model:'T2 Plus Dark', price:3800000, engine:'1.5 Turbo', tags:['İskandinav','Güvenlik','Prestij'], fuel:'7.2L/100km', warranty:'3 yıl / 100.000 km', dealer:'Volvo Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Volvo_XC40_2020.jpg/1200px-Volvo_XC40_2020.jpg', reason:'Güvenlikte tartışmasız lider. İskandinav minimalizmi.', riskLevel:'low', marketNote:'Değeri çok yüksek', mtv: 5800, kasko: 55000, sigorta: 14000, bakim: 25000 }
    ],
    sedan: [
      { name:'BMW 3 Serisi', model:'320i M Sport', price:4800000, engine:'1.6 Turbo', tags:['M Sport','Prestij','Dinamik Sürüş'], fuel:'7.5L/100km', warranty:'2 yıl / Sınırsız km', dealer:'BMW Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/2022_BMW_320i_%28G20%2C_facelift%29_M_Sport%2C_front_8.26.22.jpg/1200px-2022_BMW_320i.jpg', reason:'Sürüş dinamiğinin simgesi.', riskLevel:'mid', marketNote:'Bakım maliyeti yüksek', mtv: 10200, kasko: 65000, sigorta: 16000, bakim: 30000 },
      { name:'Mercedes C Serisi', model:'C200 AMG', price:5200000, engine:'1.5 Mild Hybrid', tags:['Lüks','AMG','Mercedes'], fuel:'6.8L/100km', warranty:'2 yıl / Sınırsız km', dealer:'Mercedes Bayii — İzmir', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/2021_Mercedes-Benz_C200_AMG_Line_%28W206%29_sedan_%28facelift%2C_white%29%2C_front_8.27.22.jpg/1200px-Mercedes-C200.jpg', reason:'Gerçek lüks deneyimi.', riskLevel:'high', marketNote:'Yıllık maliyet yüksek', mtv: 5800, kasko: 75000, sigorta: 18000, bakim: 35000 }
    ]
  }
};`;

const newDbUsedStr = `const DB_USED = {
  budget: {
    suv: [
      { name:'Dacia Duster', model:'1.5 dCi Laureate (2018)', price:850000, origPrice:1450000, year:2018, km:'120.000 km', tags:['SUV','Dizel','Ucuz Parça'], fuel:'5.5L/100km', color:'Beyaz', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/2022_Dacia_Duster_Expression_TCe_150_4x4_front.jpg/1200px-2022_Dacia_Duster_Expression_TCe_150_4x4_front.jpg', reason:'Parçası ucuz, az yakan, gerçekçi 2. el SUV.', riskLevel:'low', marketNote:'Çok hızlı satılır', platform:'sahibinden.com', ekspertiz:'Motor testi önemli', valueTip:'Ekspertizde enjektör ve turboya dikkat edin.' },
      { name:'Nissan Qashqai', model:'1.5 dCi Tekna (2016)', price:980000, origPrice:2200000, year:2016, km:'145.000 km', tags:['Açılır Tavan','Geniş','Aile'], fuel:'5.8L/100km', color:'Gri', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/2021_Nissan_Qashqai_%28J12%29_1.3_DIG-T_Acenta_Premium_%28facelift%2C_Machine_Grey%29%2C_front_8.26.21.jpg/1200px-2021_Nissan_Qashqai.jpg', reason:'Ailelerin vazgeçilmezi. Cam tavan ve yüksek sürüş.', riskLevel:'mid', marketNote:'Piyasaya uygun', platform:'arabam.com', ekspertiz:'Kavrama kontrolü şart', valueTip:'Ağır bakımları (triger vb.) yapılmış olanı tercih edin.' }
    ],
    sedan: [
      { name:'Renault Megane', model:'1.5 dCi Touch (2019)', price:900000, origPrice:1500000, year:2019, km:'110.000 km', tags:['Dizel Otomatik','Geniş Bagaj'], fuel:'4.8L/100km', color:'Gümüş', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/2019_Renault_Clio_V_1.0_SCe_65_Expression_%28facelift%2C_white%29%2C_front_8.15.19.jpg/1200px-2019_Renault_Clio_V.jpg', reason:'Türkiye 2. elinin kralı. Çok satar, kolay el değiştirir.', riskLevel:'low', marketNote:'Nakit gibi araç', platform:'arabam.com', ekspertiz:'Şanzıman kontrolü', valueTip:'Filo çıkışlı olmamasına (tek elden kullanılmış olmasına) özen gösterin.' },
      { name:'Fiat Egea', model:'1.4 Fire Urban (2020)', price:780000, origPrice:1150000, year:2020, km:'85.000 km', tags:['Uygun Fiyat','Düşük KM'], fuel:'6.5L/100km', color:'Kurşun Gri', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Fiat_Tipo_Cross_2021.jpg/1200px-Fiat_Tipo_Cross_2021.jpg', reason:'En uygun fiyatlı model yılı yüksek sedan.', riskLevel:'low', marketNote:'Hızlı satılır', platform:'sahibinden.com', ekspertiz:'Otonet önerilir', valueTip:'Yağ yakma durumu kontrol edilmeli.' }
    ]
  },
  mid: {
    suv: [
      { name:'Peugeot 3008', model:'1.5 BlueHDi Allure (2020)', price:1550000, origPrice:2400000, year:2020, km:'75.000 km', tags:['Tasarım','Dizel Otomatik'], fuel:'5.2L/100km', color:'Beyaz', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Peugeot_3008_II_Facelift_IMG_4807.jpg/1200px-Peugeot_3008_II_Facelift_IMG_4807.jpg', reason:'Modern iç mekan ve EAT8 şanzıman uyumu.', riskLevel:'mid', marketNote:'Piyasası canlı', platform:'arabam.com', ekspertiz:'AdBlue sistemi kontrolü', valueTip:'AdBlue deposu kronik sorunu için servise gösterilmeli.' },
      { name:'Hyundai Tucson', model:'1.6 T-GDI Elite (2021)', price:1750000, origPrice:2800000, year:2021, km:'50.000 km', tags:['Cam Tavan','Güçlü Motor'], fuel:'7.5L/100km', color:'Siyah', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/2021_Hyundai_Tucson_NX4_1.6_T-GDi_48V_%28facelift%2C_white%29%2C_front_8.26.22.jpg/1200px-2021_Hyundai_Tucson.jpg', reason:'Az KM\\'li ve yüksek performanslı SUV.', riskLevel:'low', marketNote:'İyi fiyat', platform:'sahibinden.com', ekspertiz:'Kavrama durumu', valueTip:'Çift kavramalı şanzımanda titreme olup olmadığı test edilmeli.' }
    ],
    sedan: [
      { name:'Toyota Corolla', model:'1.8 Hybrid Dream (2022)', price:1450000, origPrice:1950000, year:2022, km:'45.000 km', tags:['Hibrit','Ekonomik'], fuel:'4.2L/100km', color:'Beyaz', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/2022_Toyota_Corolla_Hybrid_%28facelift%2C_white%29%2C_front_8.15.22.jpg/1200px-2022_Toyota_Corolla_Hybrid.jpg', reason:'Sıfır ayarında hibrit ekonomisi.', riskLevel:'low', marketNote:'Değer koruyor', platform:'arabam.com', ekspertiz:'Hibrit pil testi', valueTip:'Toyota Garanti Onaylı pil testi yapılmış olanlara yönelin.' },
      { name:'Honda Civic', model:'1.6 i-VTEC Eco Elegance (2021)', price:1350000, origPrice:1850000, year:2021, km:'60.000 km', tags:['LPG\\'li','Sorunsuz'], fuel:'8.0L/100km (LPG)', color:'Mavi', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/2022_Honda_Civic_Sedan_e-HEV_%28facelift%2C_platinum_white%29%2C_front_9.13.22.jpg/1200px-2022_Honda_Civic_Sedan.jpg', reason:'Fabrika çıkışlı LPG ile yakıt cimrisi.', riskLevel:'low', marketNote:'Çok tercih ediliyor', platform:'sahibinden.com', ekspertiz:'Şasi kontrolü', valueTip:'FC5 kasa Civic\\'lerde C sütunu dalgalanması var mı bakılmalı.' }
    ]
  },
  premium: {
    suv: [
      { name:'Volvo XC90', model:'B5 Inscription (2021)', price:4200000, origPrice:6500000, year:2021, km:'65.000 km', tags:['Güvenlik','Lüks','Geniş Aile'], fuel:'7.5L/100km', color:'Siyah', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Volvo_XC40_2020.jpg/1200px-Volvo_XC40_2020.jpg', reason:'Lüks ve güvenliğin zirvesi, 7 koltuk opsiyonu.', riskLevel:'mid', marketNote:'Alıcısı özel', platform:'arabam.com', ekspertiz:'Yetkili servis bakımlı olmalı', valueTip:'Sadece yetkili servis geçmişi olan araçlara bakılmalı.' },
      { name:'Audi Q3', model:'1.5 TFSI Advanced (2022)', price:2850000, origPrice:3800000, year:2022, km:'35.000 km', tags:['Premium','Az KM'], fuel:'6.2L/100km', color:'Beyaz', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/VW_Tiguan_II_facelift_IMG_3832.jpg/1200px-VW_Tiguan_II.jpg', reason:'Kompakt premium SUV, çok temiz.', riskLevel:'low', marketNote:'Değerini korur', platform:'sahibinden.com', ekspertiz:'Audi yetkili servis', valueTip:'Hasar kaydı ve boya durumuna hassasiyet gösterilmeli.' }
    ],
    sedan: [
      { name:'BMW 5 Serisi', model:'520i M Sport (2020)', price:3400000, origPrice:5000000, year:2020, km:'85.000 km', tags:['Executive','M Sport'], fuel:'8.0L/100km', color:'Karbon Siyah', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/2022_BMW_320i_%28G20%2C_facelift%29_M_Sport%2C_front_8.26.22.jpg/1200px-2022_BMW_320i.jpg', reason:'Makam aracı konforu, M sport dinamiği.', riskLevel:'high', marketNote:'Ağır bakım zamanı gelebilir', platform:'arabam.com', ekspertiz:'Detaylı motor testi', valueTip:'Yetkili servis dışı işlem görmüş araçlardan uzak durulmalı.' }
    ]
  }
};`;

const regex = /const DB_NEW\s*=\s*\{[\s\S]*?\};\s*\/\/\s*───\s*2\.\s*EL\s*VERİTABANI\s*───\s*const DB_USED\s*=\s*\{[\s\S]*?\};/;
const replacement = `${newDbNewStr}\n\n// ─── 2. EL VERİTABANI ───\n${newDbUsedStr}`;
if(regex.test(content)){
  content = content.replace(regex, replacement);
  fs.writeFileSync(carJsPath, content, 'utf8');
  console.log('Successfully updated DB_NEW and DB_USED in car.js');
} else {
  console.log('Regex did not match DB_NEW and DB_USED');
}
