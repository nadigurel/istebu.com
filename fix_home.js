const fs = require('fs');
let home = fs.readFileSync('js/home.js', 'utf8');

const oldRegex = /let sigortaOran=\.018;[\s\S]*?const n=String\(car\.name\|\|''\)\.toLowerCase\(\);\n  const sigortaYillik = car\.sigorta \|\| Math\.round\(price\*sigortaOran\);\n  const kaskoYillik = car\.kasko \|\| Math\.round\(price\*kaskoOran\);\n  const n=String\(car\.name\|\|''\)\.toLowerCase\(\);\n  let bakimYillik=car\.bakim \|\| 15000;\n  if\(\!car\.bakim\) \{\n    if\(\/bmw\|mercedes\|audi\/\.test\(n\)\)bakimYillik=45000;\n    else if\(\/volvo\/\.test\(n\)\)bakimYillik=38000;\n    else if\(\/volkswagen\|skoda\/\.test\(n\)\)bakimYillik=22000;\n    else if\(\/toyota\|honda\/\.test\(n\)\)bakimYillik=12000;\n    else if\(\/hyundai\|nissan\/\.test\(n\)\)bakimYillik=14000;\n    else if\(\/renault\|fiat\|dacia\/\.test\(n\)\)bakimYillik=10000;\n    if\(isUsed\)bakimYillik=Math\.round\(bakimYillik\*1\.35\);\n  \}\n  let mtvYillik = car\.mtv \|\| \(price>6000000\?25000:price>3000000\?16000:price>2000000\?12000:8000\);\n  const digerYillik=sigortaYillik\+kaskoYillik\+bakimYillik\+mtvYillik;/;

const newString = `let sigortaOran=.018;if(price>5000000)sigortaOran=.025;else if(price>3000000)sigortaOran=.022;else if(price<2000000)sigortaOran=.015;
  let kaskoOran=.035;if(price>5000000)kaskoOran=.05;else if(price>3000000)kaskoOran=.04;else if(isUsed)kaskoOran=.03;
  const sigortaYillik = car.sigorta || Math.round(price*sigortaOran);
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
  const digerYillik=sigortaYillik+kaskoYillik+bakimYillik+mtvYillik;`;

if (oldRegex.test(home)) {
  home = home.replace(oldRegex, newString);
  fs.writeFileSync('js/home.js', home, 'utf8');
  console.log('Fixed syntax error in home.js');
} else {
  console.log('Regex did not match!');
}
