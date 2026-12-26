/* DATELE SITE-ULUI — ediția 3.0.0. Conținutul este separat de interfață, pentru extindere. */
window.FIZICA_DATE = {
 version:'2.2.0',
 lessons:[
  {id:'ix-miscare',grade:'IX',title:'Mișcarea rectilinie',subtitle:'Poziție, viteză și accelerație',summary:'Descriem mișcarea unui corp printr-un sistem de referință, coordonate, timp, viteză și accelerație.',points:['Viteza medie este raportul dintre distanța totală parcursă și durata totală, pentru rapiditatea medie.','În MRU, viteza este constantă; în MRUV, accelerația este constantă.','Graficul x(t) este o dreaptă pentru MRU și o parabolă pentru MRUV.'],formula:'v = v₀ + at;  x = x₀ + v₀t + at²/2',example:'Un corp pornește cu v₀ = 2 m/s și accelerația a = 1 m/s². După 4 s: v = 6 m/s, iar deplasarea este 2·4 + 4²/2 = 16 m.',mistake:'Nu confunda distanța parcursă cu deplasarea atunci când mișcarea își schimbă sensul.'},
  {id:'ix-forte',grade:'IX',title:'Principiile dinamicii',subtitle:'Forțe și legea a II-a Newton',summary:'Forța rezultantă determină accelerația, nu viteza în sine.',points:['Construim diagrama tuturor forțelor asupra unui singur corp.','Alegem axele în raport cu direcția mișcării sau cu planul înclinat.','Scriem proiecțiile ecuației vectoriale ΣF = ma pe axe.'],formula:'ΣFₓ = maₓ; ΣFᵧ = maᵧ; Ff = μN',example:'Pe un plan orizontal, un corp de 2 kg este tras cu 10 N, iar forța de frecare este 4 N. Rezultanta este 6 N, deci a = 3 m/s².',mistake:'Reacțiunea normală N nu este în orice situație egală cu mg.'},
  {id:'ix-energie',grade:'IX',title:'Lucru mecanic și energie',subtitle:'Teorema variației energiei cinetice',summary:'Legăm forțele de variația energiei și utilizăm conservarea energiei când este aplicabilă.',points:['Lucrul mecanic al unei forțe constante este L = Fd cosα.','Energia cinetică depinde de pătratul vitezei.','Energia mecanică se conservă doar când lucrul forțelor neconservative este nul.'],formula:'E_c = mv²/2;  Eₚ = mgh;  ΔE_c = Lrez',example:'La v = 3 m/s, un corp de 2 kg are E_c = 2·9/2 = 9 J.',mistake:'Nu aplica conservarea energiei mecanice fără a analiza frecările.'},
  {id:'x-termica',grade:'X',title:'Starea gazului ideal',subtitle:'Parametri și transformări',summary:'Un sistem termodinamic este caracterizat prin parametri de stare precum presiunea, volumul și temperatura.',points:['Cantitatea de substanță se notează ν (niu), se măsoară în moli și este ν = m/M. Pentru ν constantă, pV/T este constant.','La izotermă T este constantă, deci pV este constant.','Temperatura din relația gazului ideal este în kelvini.'],formula:'pV = νRT;  ν = m/M;  p₁V₁/T₁ = p₂V₂/T₂',example:'La o transformare izotermă, dacă volumul scade de la 3 L la 2 L, presiunea crește de 1,5 ori.',mistake:'Nu utiliza grade Celsius în rapoartele temperaturilor absolute.'},
  {id:'x-electric',grade:'X',title:'Curent electric continuu',subtitle:'Legea lui Ohm și conexiuni',summary:'Curentul electric este mișcarea ordonată a purtătorilor de sarcină.',points:['Intensitatea I = ΔQ/Δt se măsoară în amperi.','Pentru rezistorul ohmic, U = RI.','La serie rezistențele se adună; la paralel se adună conductanțele.'],formula:'I = U/R;  P = UI;  Q = I²Rt',example:'Două rezistoare de 6 Ω și 3 Ω conectate în paralel au 1/Req = 1/6 + 1/3 = 1/2, deci Req = 2 Ω.',mistake:'Nu aduna direct rezistențele într-o conexiune în paralel.'},
  {id:'x-energie',grade:'X',title:'Principiul I al termodinamicii',subtitle:'Căldură, energie internă și lucru mecanic',summary:'Energia internă variază prin transfer de căldură și lucru mecanic.',points:['Stabilește întâi convenția pentru semnul lucrului mecanic.','Pentru gaz ideal, energia internă depinde de temperatură.','Transformările izocore nu implică lucru mecanic de variație de volum.'],formula:'ΔU = Q − L  (L: lucrul efectuat de gaz)',example:'Un gaz primește Q = 300 J și efectuează L = 100 J: ΔU = 200 J.',mistake:'Nu combina convențiile de semn diferite fără a le explicita.'},
  {id:'xi-osc',grade:'XI',title:'Oscilații armonice',subtitle:'Amplitudine, perioadă, frecvență',summary:'Mișcarea armonică are accelerația proporțională și opusă elongației.',points:['Perioada T este durata unei oscilații complete.','Frecvența f = 1/T; pulsația ω = 2πf.','Într-o oscilație armonică ideală, energia se transformă între forma cinetică și potențială.'],formula:'x = A cos(ωt + φ);  a = −ω²x',example:'Dacă T = 0,25 s, frecvența oscilației este 4 Hz.',mistake:'Perioada și frecvența nu au aceleași unități de măsură.'},
  {id:'xi-unde',grade:'XI',title:'Unde mecanice',subtitle:'Viteză, lungime de undă și interferență',summary:'Undele transportă energie fără transport macroscopic net de materie.',points:['Lungimea de undă este distanța parcursă de undă într-o perioadă.','Frecvența este stabilită de sursă; viteza depinde de mediu.','Interferența cere suprapunerea undelor coerente pentru un desen stabil.'],formula:'v = λf;  λ = vT',example:'O undă cu viteza 12 m/s și frecvența 3 Hz are λ = 4 m.',mistake:'Nu confunda viteza de propagare a undei cu viteza de oscilație a unei particule.'},
  {id:'xi-opt',grade:'XI',title:'Optică ondulatorie',subtitle:'Interferență și difracție',summary:'Superpoziția undelor explică maximele și minimele de intensitate observate experimental.',points:['La interferență constructivă, diferența de drum este un multiplu întreg de λ.','La interferență distructivă, diferența de drum este (k + 1/2)λ.','Difracția este pronunțată când dimensiunea obstacolului/fantei este comparabilă cu λ.'],formula:'δ = kλ  (maxime);  δ = (k + 1/2)λ  (minime)',example:'Două unde în fază sosesc cu diferență de drum 2λ și se întăresc.',mistake:'Nu confunda diferența de fază cu diferența de drum optic.'},
  {id:'xii-rel',grade:'XII',title:'Relativitate restrânsă',subtitle:'Dilatarea timpului și contracția lungimilor',summary:'Viteza luminii în vid are aceeași valoare în toate sistemele inerțiale.',points:['Factorul Lorentz depinde de raportul v/c.','Timpul propriu este măsurat între evenimente în sistemul în care acestea au loc în același punct.','Formulele se aplică între sisteme inerțiale în mișcare relativă uniformă.'],formula:'γ = 1/√(1 − v²/c²);  Δt = γΔτ',example:'La v = 0,6c, γ = 1/√(1 − 0,36) = 1,25.',mistake:'Nu aplica formula clasică de compunere a vitezelor la viteze apropiate de c.'},
  {id:'xii-foto',grade:'XII',title:'Efect fotoelectric extern',subtitle:'Foton, lucru de extracție, frecvență de prag',summary:'Energia fotonilor explică emisia electronilor de pe suprafața metalelor.',points:['Fotonul are energia E = hf.','Emisia apare dacă hf ≥ Lextracție.','Intensitatea luminii influențează numărul de electroni emiși, nu energia maximă pentru frecvență fixă.'],formula:'hf = L + E_c,max;  E_c,max = eUₛ',example:'Dacă energia unui foton depășește lucrul de extracție cu 1 eV, energia cinetică maximă este 1 eV.',mistake:'Nu presupune că o intensitate oricât de mare poate compensa o frecvență sub prag.'}
 ],
 problems:[
  {id:'M01',title:'Viteza medie pe un traseu',topic:'Mecanică',level:'Fundamental',goals:['bac','poli','atm'],question:'Un automobil parcurge 180 km în 2,5 h. Care este viteza sa medie, exprimată în km/h?',options:['36 km/h','60 km/h','72 km/h','90 km/h'],correct:2,steps:['Folosim definiția: vmed = distanța totală / durata totală.','Înlocuim: vmed = 180 km / 2,5 h.','Rezultă vmed = 72 km/h.'],mistake:'Împarte distanța la timp, nu invers.'},
  {id:'M02',title:'Mișcare cu accelerație constantă',topic:'Mecanică',level:'Mediu',goals:['bac','poli','atm'],question:'Un corp are v₀ = 4 m/s și accelerația constantă a = 2 m/s². Ce deplasare are după 3 s?',options:['15 m','21 m','30 m','36 m'],correct:1,steps:['Scriem Δx = v₀t + at²/2.','Înlocuim: Δx = 4·3 + 2·3²/2 = 12 + 9.','Obținem Δx = 21 m.'],mistake:'Termenul cu accelerație este at²/2, nu at.'},
  {id:'M03',title:'Legea a II-a Newton',topic:'Mecanică',level:'Fundamental',goals:['bac','poli','atm'],question:'Forța rezultantă care produce accelerația de 2 m/s² unui corp de 5 kg este:',options:['2,5 N','7 N','10 N','25 N'],correct:2,steps:['Legea fundamentală a dinamicii este ΣF = ma.','Calcul: F = 5 kg · 2 m/s² = 10 N.'],mistake:'Forța rezultantă este suma vectorială a forțelor, nu neapărat una dintre ele.'},
  {id:'M04',title:'Forță de frecare pe orizontală',topic:'Mecanică',level:'Mediu',goals:['bac','poli','atm'],question:'Un corp de 2 kg este tras orizontal cu 10 N. Coeficientul de frecare este 0,2, iar g = 10 m/s². Accelerația este:',options:['1 m/s²','2 m/s²','2,5 m/s²','3 m/s²'],correct:3,steps:['Pe verticală: N = mg = 2·10 = 20 N.','Frecarea la alunecare este Ff = μN = 0,2·20 = 4 N.','Pe orizontală: ma = F − Ff = 10 − 4 = 6 N.','Accelerația a = 6/2 = 3 m/s².'],mistake:'Scade frecarea din forța aplicată înainte să împarți la masă.'},
  {id:'M05',title:'Viteză după cădere liberă',topic:'Mecanică',level:'Mediu',goals:['bac','poli','atm'],question:'Un corp este lăsat să cadă de la înălțimea de 20 m, din repaus, fără rezistența aerului. Pentru g = 10 m/s², viteza la sol este:',options:['10 m/s','14 m/s','20 m/s','40 m/s'],correct:2,steps:['Aplicăm conservarea energiei: mgh = mv²/2.','Simplificăm masa: v² = 2gh = 2·10·20 = 400.','Viteza este v = 20 m/s.'],mistake:'Viteza depinde de rădăcina pătrată a înălțimii, nu liniar.'},
  {id:'M06',title:'Componenta greutății pe plan înclinat',topic:'Mecanică',level:'Mediu',goals:['bac','poli','atm'],question:'Pentru un corp de 4 kg pe un plan înclinat la 30°, fără frecare, cât este componenta greutății paralelă cu planul? (g = 10 m/s²)',options:['10 N','20 N','30 N','40 N'],correct:1,steps:['Componenta de-a lungul planului este G∥ = mg sinα.','G∥ = 4·10·sin30° = 40·0,5 = 20 N.'],mistake:'Nu folosi cosα pentru proiecția paralelă cu planul când α este unghiul planului cu orizontala.'},
  {id:'M07',title:'Energia cinetică',topic:'Mecanică',level:'Fundamental',goals:['bac','poli','atm'],question:'Un corp de 2 kg are viteza de 3 m/s. Energia cinetică este:',options:['3 J','6 J','9 J','18 J'],correct:2,steps:['Formula: E_c = mv²/2.','Calcul: E_c = 2·3²/2 = 9 J.'],mistake:'Viteza se ridică la pătrat.'},
  {id:'M08',title:'Lucrul mecanic și puterea',topic:'Mecanică',level:'Fundamental',goals:['bac','poli','atm'],question:'Un mecanism funcționează cu putere constantă de 600 W timp de 10 s. Lucrul mecanic efectuat este:',options:['60 J','600 J','3000 J','6000 J'],correct:3,steps:['Puterea medie este P = L/Δt.','L = P·Δt = 600·10 = 6000 J.'],mistake:'1 watt înseamnă 1 joule pe secundă.'},
  {id:'M09',title:'Energia potențială gravitațională',topic:'Mecanică',level:'Fundamental',goals:['bac','poli','atm'],question:'Energia potențială a unui corp de 2 kg situat la 5 m deasupra nivelului de referință este (g = 10 m/s²):',options:['10 J','25 J','50 J','100 J'],correct:3,steps:['Eₚ = mgh.','Eₚ = 2·10·5 = 100 J.'],mistake:'Precizează întotdeauna nivelul de referință pentru energia potențială.'},
  {id:'E01',title:'Legea lui Ohm pentru un rezistor',topic:'Electricitate',level:'Fundamental',goals:['bac','poli','atm'],question:'La bornele unui rezistor de 10 Ω se aplică tensiunea de 20 V. Intensitatea curentului este:',options:['0,5 A','1 A','2 A','200 A'],correct:2,steps:['Legea lui Ohm: I = U/R.','I = 20 V / 10 Ω = 2 A.'],mistake:'Nu confunda rezistența R cu tensiunea U.'},
  {id:'E02',title:'Rezistențe legate în serie',topic:'Electricitate',level:'Fundamental',goals:['bac','poli','atm'],question:'Două rezistoare de 3 Ω și 6 Ω sunt conectate în serie. Rezistența echivalentă este:',options:['2 Ω','3 Ω','9 Ω','18 Ω'],correct:2,steps:['La conexiunea în serie, același curent străbate toate rezistoarele.','Req = R₁ + R₂ = 3 + 6 = 9 Ω.'],mistake:'La serie adunăm rezistențele, nu inversele lor.'},
  {id:'E03',title:'Rezistențe legate în paralel',topic:'Electricitate',level:'Mediu',goals:['bac','poli','atm'],question:'Două rezistoare de 6 Ω și 3 Ω sunt conectate în paralel. Rezistența echivalentă este:',options:['2 Ω','4,5 Ω','9 Ω','18 Ω'],correct:0,steps:['Pentru paralel: 1/Req = 1/R₁ + 1/R₂.','1/Req = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2.','Req = 2 Ω.'],mistake:'Rezistența echivalentă în paralel este mai mică decât cea mai mică rezistență.'},
  {id:'E04',title:'Puterea electrică',topic:'Electricitate',level:'Fundamental',goals:['bac','poli','atm'],question:'Un consumator electric este alimentat la 12 V și străbătut de un curent de 3 A. Puterea consumată este:',options:['4 W','9 W','15 W','36 W'],correct:3,steps:['P = UI.','P = 12·3 = 36 W.'],mistake:'Formula P = U/I nu reprezintă puterea.'},
  {id:'E05',title:'Circuit complet cu sursă reală',topic:'Electricitate',level:'Mediu',goals:['bac','poli','atm'],question:'O sursă are t.e.m. E = 12 V și rezistența internă r = 1 Ω. La ea se conectează rezistența R = 5 Ω. Curentul este:',options:['1 A','2 A','2,4 A','12 A'],correct:1,steps:['Legea lui Ohm pentru circuit complet: I = E/(R + r).','I = 12/(5 + 1) = 2 A.'],mistake:'Nu neglija rezistența internă când este dată în enunț.'},
  {id:'E06',title:'Căldura Joule–Lenz',topic:'Electricitate',level:'Mediu',goals:['bac','poli','atm'],question:'Un rezistor de 4 Ω este străbătut de un curent de 2 A, timp de 5 s. Căldura disipată este:',options:['20 J','40 J','80 J','160 J'],correct:2,steps:['Q = I²Rt.','Q = 2²·4·5 = 4·4·5 = 80 J.'],mistake:'Curentul este la pătrat în relația Q = I²Rt.'},
  {id:'E07',title:'Sarcina electrică transportată',topic:'Electricitate',level:'Fundamental',goals:['bac','poli','atm'],question:'Un curent electric constant de 0,5 A trece timp de 120 s. Sarcina electrică transportată este:',options:['30 C','60 C','120 C','240 C'],correct:1,steps:['Din I = Q/t rezultă Q = It.','Q = 0,5·120 = 60 C.'],mistake:'Transformă minutele în secunde înainte de calcul.'},
  {id:'E08',title:'Tensiunea pe un rezistor din serie',topic:'Electricitate',level:'Mediu',goals:['bac','poli','atm'],question:'Două rezistoare de 2 Ω și 4 Ω sunt legate în serie la o sursă ideală de 12 V. Tensiunea pe rezistorul de 4 Ω este:',options:['4 V','6 V','8 V','12 V'],correct:2,steps:['Rezistența totală: 2 + 4 = 6 Ω.','Intensitatea comună: I = 12/6 = 2 A.','Tensiunea pe 4 Ω: U = IR = 2·4 = 8 V.'],mistake:'Tensiunea se împarte între rezistoare, dar curentul este același în serie.'},
  {id:'T01',title:'Transformare izotermă',topic:'Termodinamică',level:'Mediu',goals:['bac','poli'],question:'Un gaz ideal are p₁ = 100 kPa, V₁ = 3 L. La temperatură constantă, volumul devine V₂ = 2 L. Presiunea finală este:',options:['66,7 kPa','100 kPa','150 kPa','200 kPa'],correct:2,steps:['Legea Boyle–Mariotte: p₁V₁ = p₂V₂.','p₂ = p₁V₁/V₂ = 100·3/2 = 150 kPa.'],mistake:'La izotermă, presiunea variază invers proporțional cu volumul.'},
  {id:'T02',title:'Lucrul mecanic la transformarea izobară',topic:'Termodinamică',level:'Mediu',goals:['bac','poli'],question:'Un gaz ideal se dilată la presiunea constantă de 200 kPa, volumul crescând cu 5 L. Lucrul mecanic efectuat de gaz este:',options:['40 J','200 J','1000 J','5000 J'],correct:2,steps:['La transformarea izobară, lucrul mecanic este L = pΔV.','Convertim în SI: p = 200 000 Pa, ΔV = 0,005 m³.','L = 200 000·0,005 = 1000 J.'],mistake:'Nu calcula cu volumul exprimat în litri când presiunea este în pascali.'},
  {id:'O01',title:'Lentilă subțire convergentă',topic:'Optică',level:'Mediu',goals:['bac'],question:'Un obiect este situat la 30 cm în fața unei lentile convergente cu distanța focală f = 10 cm. Distanța imaginii reale este:',options:['7,5 cm','10 cm','15 cm','30 cm'],correct:2,steps:['Formula lentilei pentru obiect și imagine reală: 1/f = 1/dₒ + 1/dᵢ.','1/dᵢ = 1/10 − 1/30 = 2/30 = 1/15.','dᵢ = 15 cm.'],mistake:'Verifică semnele și convenția adoptată pentru distanțe.'},
  {id:'U01',title:'Frecvența oscilațiilor',topic:'Oscilații și unde',level:'Fundamental',goals:['bac'],question:'Un oscilator are perioada T = 0,25 s. Frecvența este:',options:['0,25 Hz','2 Hz','4 Hz','8 Hz'],correct:2,steps:['Relația f = 1/T.','f = 1/0,25 = 4 Hz.'],mistake:'Frecvența și perioada sunt mărimi inverse.'},
  {id:'R01',title:'Factorul Lorentz',topic:'Fizică modernă',level:'Avansat',goals:[],question:'La viteza v = 0,6c față de un sistem inerțial, factorul Lorentz γ este:',options:['0,8','1','1,25','1,6'],correct:2,steps:['γ = 1/√(1−v²/c²).','γ = 1/√(1−0,36) = 1/0,8 = 1,25.'],mistake:'Factorul Lorentz este cel puțin egal cu 1 pentru v<c.'}
 ]
};

/* MECANICĂ — lecții, metode (două exemple fiecare), probleme de antrenament. */
window.FIZICA_DATE.lessons.splice(3, 0, ...[
  {
    "id": "ix-medie",
    "grade": "IX",
    "title": "Viteză medie și trasee",
    "subtitle": "Distanță totală, timp total, opriri",
    "summary": "Viteza medie scalară se calculează pe întregul traseu, incluzând toate intervalele de timp.",
    "points": [
      "La etape cu viteze constante: tᵢ = dᵢ/vᵢ.",
      "Viteza medie scalară nu este, în general, media aritmetică a vitezelor.",
      "Opririle cresc timpul total, dar nu distanța totală."
    ],
    "formula": "vₘ = (d₁ + d₂ + …)/(t₁ + t₂ + …)",
    "example": "60 km la 30 km/h și 60 km la 60 km/h: t = 2 + 1 = 3 h, vₘ = 120/3 = 40 km/h.",
    "mistake": "Nu face media 30 și 60 fără să analizezi duratele.",
    "method": "medie"
  },
  {
    "id": "ix-grafice",
    "grade": "IX",
    "title": "Graficele mișcării",
    "subtitle": "Interpretare x(t) și v(t)",
    "summary": "Panta graficului x(t) oferă viteza instantanee; panta lui v(t) oferă accelerația.",
    "points": [
      "Aria algebrică de sub v(t) este deplasarea.",
      "Aria de sub graficul modulului |v(t)| este distanța.",
      "O pantă negativă la v(t) indică accelerație negativă, nu obligatoriu deplasare spre stânga."
    ],
    "formula": "v = Δx/Δt (MRU); a = Δv/Δt; Δx = aria algebrică de sub v(t)",
    "example": "Dacă v crește de la 0 la 12 m/s în 4 s, deplasarea este aria triunghiului: 24 m.",
    "mistake": "Nu confunda panta graficului v(t) cu viteza însăși.",
    "method": "grafice"
  },
  {
    "id": "ix-verticala",
    "grade": "IX",
    "title": "Mișcarea verticală",
    "subtitle": "Cădere liberă și aruncare în sus",
    "summary": "În câmp gravitațional uniform, neglijând rezistența aerului, accelerația este constantă și orientată în jos.",
    "points": [
      "Dacă Oy este orientată în sus, accelerația este a = −g.",
      "La înălțimea maximă viteza este momentan zero.",
      "Pentru cădere din repaus: h = gt²/2."
    ],
    "formula": "y = y₀ + v₀t − gt²/2; v = v₀ − gt",
    "example": "Aruncare în sus cu 20 m/s: la g = 10 m/s², urcarea durează 2 s.",
    "mistake": "În punctul cel mai înalt accelerația rămâne −g, nu zero.",
    "method": "verticala"
  },
  {
    "id": "ix-frecare",
    "grade": "IX",
    "title": "Frecarea și forța elastică",
    "subtitle": "Reacțiune normală, legea lui Hooke",
    "summary": "Forța de frecare se opune alunecării relative; forța elastică a resortului se opune deformării.",
    "points": [
      "La alunecare: Ff = μN.",
      "La resort ideal: |Fel| = k|Δl|.",
      "Pe plan orizontal fără alte componente verticale, N = mg."
    ],
    "formula": "Ff = μN; F_el,x = −kx; Eₑₗ = kx²/2",
    "example": "La k = 200 N/m și alungire x = 0,05 m, forța elastică are modulul 10 N.",
    "mistake": "Frecarea statică nu este automat egală cu μsN.",
    "method": "orizontal"
  },
  {
    "id": "ix-plan",
    "grade": "IX",
    "title": "Planul înclinat",
    "subtitle": "Proiecția greutății și ecuații Newton",
    "summary": "Proiecțiile gravitației pe direcția pantei și perpendicular pe pantă simplifică ecuațiile mișcării.",
    "points": [
      "Componenta paralelă cu planul: mg sinα.",
      "Componenta normală: mg cosα.",
      "La coborâre cu alunecare: ma = mg sinα − μmg cosα."
    ],
    "formula": "a = g(sinα − μ cosα)",
    "example": "Fără frecare, la α = 30°, accelerația de coborâre este 5 m/s² pentru g = 10 m/s².",
    "mistake": "Nu inversa sinusul și cosinusul la proiecțiile greutății.",
    "method": "inclinat"
  },
  {
    "id": "ix-sisteme",
    "grade": "IX",
    "title": "Corpuri legate și scripeți",
    "subtitle": "Tensiunea firului și accelerația comună",
    "summary": "În modelele ideale, corpurile cuplate au accelerații corelate, iar tensiunile interne se elimină la analiza sistemului.",
    "points": [
      "Izolează fiecare corp într-o diagramă separată.",
      "Scrie legea a II-a a lui Newton pentru fiecare corp.",
      "Adună ecuațiile ca să determini accelerația sistemului."
    ],
    "formula": "a = (m₁ − m₂)g/(m₁ + m₂) (Atwood ideal)",
    "example": "Mase suspendate de 3 kg și 2 kg: a = (3 − 2)·10/5 = 2 m/s².",
    "mistake": "Nu trata tensiunea din fir ca forță exterioară asupra întregului sistem.",
    "method": "legate"
  },
  {
    "id": "ix-impuls",
    "grade": "IX",
    "title": "Impuls și ciocniri",
    "subtitle": "Conservarea impulsului",
    "summary": "Pentru un sistem izolat, suma vectorială a impulsurilor se conservă în timpul ciocnirii.",
    "points": [
      "Impulsul este o mărime vectorială. Pe fiecare axă: pₓ = mvₓ și pᵧ = mvᵧ.",
      "În ciocnirea perfect inelastică, corpurile se deplasează cu o viteză comună.",
      "Energia cinetică se conservă numai în ciocnirea elastică."
    ],
    "formula": "m₁v₁ᵢ + m₂v₂ᵢ = (m₁ + m₂)v (ciocnire perfect inelastică)",
    "example": "2 kg cu 6 m/s se cuplează cu 1 kg în repaus: v = 12/3 = 4 m/s.",
    "mistake": "Nu aplica simultan conservarea energiei cinetice la o ciocnire perfect inelastică.",
    "method": "impuls"
  },
  {
    "id": "ix-putere",
    "grade": "IX",
    "title": "Putere și randament",
    "subtitle": "Aplicații pentru motoare și dispozitive",
    "summary": "Puterea exprimă rapiditatea transferului de energie, iar randamentul ponderea energiei utile.",
    "points": [
      "Puterea medie este L/Δt.",
      "Puterea instantanee pentru o forță este P = Fv cosα.",
      "Randamentul este un raport fără unitate, exprimat adesea în procente."
    ],
    "formula": "P = L/t; η = Putil/Pabsorbit",
    "example": "Motor de 1000 J în 5 s: P = 200 W.",
    "mistake": "Nu inversa raportul la calculul randamentului.",
    "method": "putere"
  }
]);
window.FIZICA_DATE.mechanicsMethods = [
  {
    "id": "mruv",
    "title": "Ecuațiile mișcării rectilinii uniform variate",
    "topic": "Cinematică",
    "level": "Fundamental",
    "formula": "v = v₀ + at; Δx = v₀t + at²/2; v² − v₀² = 2aΔx",
    "guide": [
      "Alege sensul pozitiv al axei și scrie semnele lui v₀ și a.",
      "Identifică mărimile cunoscute și alege ecuația cu o singură necunoscută.",
      "Verifică unitățile și semnul rezultatului."
    ],
    "warning": "La frânare accelerația este negativă în raport cu sensul vitezei inițiale.",
    "examples": [
      {
        "q": "Un corp pleacă cu v₀ = 4 m/s și a = 2 m/s². Cât parcurge în 3 s și ce viteză are?",
        "steps": [
          "v = 4 + 2·3 = 10 m/s.",
          "Δx = 4·3 + 2·3²/2 = 12 + 9 = 21 m."
        ],
        "answer": "v = 10 m/s; Δx = 21 m."
      },
      {
        "q": "Un automobil frânează de la 18 m/s cu accelerație constantă a = −3 m/s². Determină timpul și distanța de oprire.",
        "steps": [
          "La oprire v = 0, deci 0 = 18 − 3t, de unde t = 6 s.",
          "Δx = 18·6 − 3·6²/2 = 108 − 54 = 54 m."
        ],
        "answer": "t = 6 s; d = 54 m."
      }
    ]
  },
  {
    "id": "medie",
    "title": "Viteza medie pe trasee cu mai multe etape",
    "topic": "Cinematică",
    "level": "Mediu",
    "formula": "vₘ = distanța totală / timpul total",
    "guide": [
      "Calculează timpul fiecărei etape cu tᵢ = dᵢ/vᵢ.",
      "Adună toate duratele, inclusiv opririle.",
      "Împarte distanța totală la timpul total; nu media aritmetic vitezele."
    ],
    "warning": "Pentru distanțe egale parcurse cu viteze diferite, media vitezelor nu este, în general, media aritmetică.",
    "examples": [
      {
        "q": "Un biciclist parcurge 60 km cu 30 km/h și încă 60 km cu 60 km/h. Determină viteza medie.",
        "steps": [
          "t₁ = 60/30 = 2 h; t₂ = 60/60 = 1 h.",
          "dₜ = 120 km; tₜ = 3 h.",
          "vₘ = 120/3 = 40 km/h."
        ],
        "answer": "vₘ = 40 km/h."
      },
      {
        "q": "Un autocar parcurge 90 km în 1,5 h și se oprește 0,5 h. Ce viteză medie are pe întreaga durată?",
        "steps": [
          "Timpul total include și staționarea: 1,5 + 0,5 = 2 h.",
          "vₘ = 90/2 = 45 km/h."
        ],
        "answer": "vₘ = 45 km/h."
      }
    ]
  },
  {
    "id": "grafice",
    "title": "Interpretarea graficului v(t)",
    "topic": "Cinematică",
    "level": "Mediu",
    "diagram": "vt",
    "formula": "a = Δv/Δt; Δx = aria algebrică dintre v(t) și axa timpului",
    "guide": [
      "Citește viteza din ordonată și timpul din abscisă.",
      "Panta segmentului dă accelerația.",
      "Calculează deplasarea ca arie cu semn; distanța ca sumă a ariilor în modul."
    ],
    "warning": "Dacă v trece sub axa timpului, aria negativă se scade din deplasare, dar se adună în distanță.",
    "examples": [
      {
        "q": "Viteza crește uniform de la 0 la 12 m/s în 4 s. Găsește a și deplasarea.",
        "graph": "vt-ex1",
        "steps": [
          "a = (12 − 0)/4 = 3 m/s².",
          "Aria triunghiului sub v(t) este Δx = 4·12/2 = 24 m."
        ],
        "answer": "a = 3 m/s²; Δx = 24 m."
      },
      {
        "q": "Un corp merge 3 s cu 6 m/s, apoi frânează uniform până la repaus în următoarele 2 s. Află distanța.",
        "graph": "vt-ex2",
        "steps": [
          "Prima porțiune: dreptunghi, d₁ = 3·6 = 18 m.",
          "A doua porțiune: triunghi, d₂ = 2·6/2 = 6 m.",
          "d = 18 + 6 = 24 m."
        ],
        "answer": "d = 24 m."
      }
    ]
  },
  {
    "id": "verticala",
    "title": "Căderea liberă și aruncarea verticală",
    "topic": "Cinematică",
    "level": "Mediu",
    "formula": "v = v₀ − gt; y = y₀ + v₀t − gt²/2 (axa pozitivă în sus)",
    "guide": [
      "Fixează axa verticală pozitivă în sus.",
      "Pentru aruncare în sus, folosește a = −g.",
      "La înălțimea maximă v = 0; la cădere din repaus v₀ = 0."
    ],
    "warning": "Semnul lui g din ecuația vectorială depinde de alegerea axei.",
    "examples": [
      {
        "q": "O bilă este lăsată să cadă de la 45 m, cu g = 10 m/s² și rezistența aerului neglijabilă. Găsește timpul și viteza la sol.",
        "steps": [
          "h = gt²/2 ⇒ 45 = 5t² ⇒ t² = 9 ⇒ t = 3 s.",
          "Modulul vitezei la impact: v = gt = 10·3 = 30 m/s."
        ],
        "answer": "t = 3 s; |v| = 30 m/s."
      },
      {
        "q": "O bilă este aruncată vertical în sus cu 20 m/s; g = 10 m/s². Determină timpul de urcare și înălțimea maximă.",
        "steps": [
          "În vârf v = 0: 0 = 20 − 10t ⇒ t = 2 s.",
          "hₘₐₓ = 20·2 − 10·2²/2 = 40 − 20 = 20 m."
        ],
        "answer": "tᵤ = 2 s; hₘₐₓ = 20 m."
      }
    ]
  },
  {
    "id": "orizontal",
    "title": "Aplicarea legii a II-a Newton pe orizontală",
    "topic": "Dinamică",
    "level": "Mediu",
    "diagram": "forces",
    "formula": "ΣFₓ = maₓ; ΣFᵧ = maᵧ = 0; N = mg; Ff = μN (la alunecare)",
    "guide": [
      "Desenează toate forțele asupra corpului.",
      "Pe verticală, dacă nu există accelerație, ΣFᵧ = 0.",
      "Pe orizontală, scrie ecuația cu semne corecte și calculează a."
    ],
    "warning": "Formula Ff = μN se aplică frecării la alunecare; frecarea statică se ajustează până la o valoare maximă.",
    "examples": [
      {
        "q": "Un corp de 4 kg este tras cu 20 N pe orizontală. μ = 0,2 și g = 10 m/s². Determină accelerația (corpul alunecă).",
        "steps": [
          "N = mg = 4·10 = 40 N.",
          "Ff = μN = 0,2·40 = 8 N.",
          "20 − 8 = 4a ⇒ a = 3 m/s²."
        ],
        "answer": "a = 3 m/s²."
      },
      {
        "q": "Un corp de 2 kg alunecă pe orizontală cu a = 2 m/s² sub acțiunea unei forțe orizontale F. μ = 0,3 și g = 10 m/s². Cât este F?",
        "steps": [
          "N = 2·10 = 20 N; Ff = 0,3·20 = 6 N.",
          "F − 6 = 2·2 ⇒ F = 10 N."
        ],
        "answer": "F = 10 N."
      }
    ]
  },
  {
    "id": "inclinat",
    "title": "Mișcare pe plan înclinat",
    "topic": "Dinamică",
    "level": "Mediu",
    "diagram": "incline",
    "formula": "G∥ = mg sinα; G⊥ = mg cosα; ΣFₓ = maₓ = G∥ − Ff; ΣFᵧ = maᵧ = 0; a = g(sinα − μ cosα) (alunecare în jos)",
    "guide": [
      "Pentru alunecarea în jos, alege Ox în jos pe pantă (în sensul accelerației) și Oy perpendiculară pe plan, spre exterior.",
      "Descompune doar greutatea G: G∥ = mg sinα în jos pe pantă, G⊥ = mg cosα spre plan. Componentele nu sunt forțe suplimentare.",
      "Stabilește sensul frecării opus alunecării și scrie G∥ − Ff = maₓ, respectiv N − G⊥ = maᵧ = 0."
    ],
    "warning": "Formula pentru accelerație presupune alunecare în jos și frecare de alunecare. Forța de frecare Ff nu trebuie confundată cu G∥. La repaus verifică frecarea statică.",
    "examples": [
      {
        "q": "Un corp de 2 kg coboară fără frecare pe un plan la 30°; g = 10 m/s². Află a și N.",
        "steps": [
          "Alegem Ox în jos pe pantă. Pe Ox: maₓ = mg sin30° ⇒ a = 10·0,5 = 5 m/s².",
          "N = mg cos30° = 20·√3/2 = 10√3 N ≈ 17,3 N."
        ],
        "answer": "a = 5 m/s²; N = 10√3 N."
      },
      {
        "q": "Un corp alunecă în jos pe un plan la 30°, cu μ = 0,2 și g = 10 m/s². Calculează a (sin30° = 0,5; cos30° ≈ 0,866).",
        "steps": [
          "Alegem Ox în jos pe pantă: mg sinα − μmg cosα = maₓ, deci a = g(sinα − μ cosα).",
          "a = 10·(0,5 − 0,2·0,866) = 10·0,3268 ≈ 3,27 m/s²."
        ],
        "answer": "a ≈ 3,27 m/s²."
      }
    ]
  },
  {
    "id": "legate",
    "title": "Sisteme de corpuri legate prin fire",
    "topic": "Dinamică",
    "level": "Avansat",
    "diagram": "atwood",
    "formula": "ΣFₑₓₜ, pe direcția mișcării = (m₁ + m₂)a",
    "guide": [
      "Izolează fiecare corp și desenează forțele sale.",
      "Scrie câte o ecuație Newton pentru fiecare corp folosind o accelerație comună în modul.",
      "Adună ecuațiile pentru a elimina tensiunea internă, apoi calculează T."
    ],
    "warning": "Tensiunile sunt egale doar pentru fir ideal și scripete ideal, cu ipotezele explicite ale modelului.",
    "examples": [
      {
        "q": "Două corpuri de 2 kg și 3 kg se deplasează împreună pe orizontală fără frecare. Primul (2 kg) este legat de al doilea și sistemul este tras de corpul de 3 kg cu F = 15 N. Află a și T.",
        "steps": [
          "Pe întreg sistemul: a = 15/(2 + 3) = 3 m/s².",
          "Pentru corpul de 2 kg: T = 2·3 = 6 N."
        ],
        "answer": "a = 3 m/s²; T = 6 N."
      },
      {
        "q": "Două mase suspendate m₁ = 3 kg și m₂ = 2 kg sunt legate peste un scripete ideal. g = 10 m/s². Află a și T.",
        "steps": [
          "Sistem: (m₁ − m₂)g = (m₁ + m₂)a.",
          "a = (3 − 2)·10/5 = 2 m/s².",
          "Pe masa de 2 kg, care urcă: T − 20 = 2·2 ⇒ T = 24 N."
        ],
        "answer": "a = 2 m/s²; T = 24 N."
      }
    ]
  },
  {
    "id": "energie",
    "title": "Lucrul mecanic și bilanțul de energie",
    "topic": "Energie",
    "level": "Mediu",
    "formula": "ΔE_c = L_rez; ΔE_m = L_neconservativ = −E_disipată (la frecare)",
    "guide": [
      "Alege sistemul și stările inițială/finală; notează E_c = mv²/2 și E_m = E_c + E_p.",
      "Identifică forțele conservative și lucrul neconservativ (cu semn).",
      "Aplică teorema variației energiei cinetice ΔE_c = L_rez sau variația energiei mecanice ΔE_m = L_nc. Nu confunda E_m cu E_tot."
    ],
    "warning": "L_neconservativ reprezintă lucru mecanic cu semn: la frecare este negativ. E_disipată este o mărime pozitivă, de aceea ΔE_m = −E_disipată. Energia totală a sistemului izolat se conservă: ΔE_tot = 0.",
    "examples": [
      {
        "q": "Un corp de 2 kg cade liber de la 5 m din repaus, fără rezistența aerului; g = 10 m/s². Cu ce viteză ajunge la sol?",
        "steps": [
          "mgh = mv²/2; masa se simplifică.",
          "v = √(2gh) = √(2·10·5) = 10 m/s."
        ],
        "answer": "v = 10 m/s."
      },
      {
        "q": "Un corp alunecă pe orizontală cu v₀ = 10 m/s; μ = 0,25 și g = 10 m/s². Calculează drumul de oprire.",
        "steps": [
          "Energia cinetică inițială se consumă prin frecare: mv₀²/2 = μmgd.",
          "d = v₀²/(2μg) = 100/(2·0,25·10) = 20 m."
        ],
        "answer": "d = 20 m."
      }
    ]
  },
  {
    "id": "impuls",
    "title": "Impuls și ciocniri",
    "topic": "Impuls",
    "level": "Avansat",
    "diagram": "collision",
    "formula": "pₓ = mvₓ; pᵧ = mvᵧ; Δpₓ = Fmed,x·Δt; Δpᵧ = Fmed,y·Δt; Σpₓ inițial = Σpₓ final (sistem izolat)",
    "guide": [
      "Alege sensul pozitiv al vitezelor.",
      "Identifică tipul ciocnirii: perfect inelastică sau elastică.",
      "Aplică conservarea impulsului; energia cinetică se conservă doar în ciocnirile elastice."
    ],
    "warning": "În ciocnirea perfect inelastică corpurile rămân împreună; energia cinetică nu se conservă.",
    "examples": [
      {
        "q": "O minge de 0,2 kg vine cu +10 m/s și ricoșează cu −5 m/s. Determină variația impulsului.",
        "steps": [
          "pᵢ = 0,2·10 = +2 kg·m/s; p𝒇 = 0,2·(−5) = −1 kg·m/s.",
          "Δp = p𝒇 − pᵢ = −1 − 2 = −3 kg·m/s."
        ],
        "answer": "Δp = −3 kg·m/s (modul 3 N·s)."
      },
      {
        "q": "Un cărucior de 2 kg la 6 m/s lovește unul de 1 kg în repaus; se cuplează. Găsește viteza comună.",
        "steps": [
          "Conservarea impulsului: 2·6 + 1·0 = (2 + 1)v.",
          "12 = 3v ⇒ v = 4 m/s."
        ],
        "answer": "v = 4 m/s."
      }
    ]
  },
  {
    "id": "putere",
    "title": "Putere și randament",
    "topic": "Energie",
    "level": "Mediu",
    "formula": "Pₘ = L/Δt; P = Fv cosα; η = Eutil/Econsumat = Putil/Pabsorbit",
    "guide": [
      "Distinge energia utilă de energia absorbită.",
      "Calculează puterea din lucru și timp, în sistemul SI.",
      "La randament, folosește raportul util / consumat și exprimă procentul doar la final."
    ],
    "warning": "Randamentul nu poate depăși 100% pentru un dispozitiv real analizat corect energetic.",
    "examples": [
      {
        "q": "Un motor efectuează 1000 J de lucru mecanic în 5 s. Care este puterea medie?",
        "steps": [
          "P = L/Δt = 1000/5 = 200 W."
        ],
        "answer": "P = 200 W."
      },
      {
        "q": "Un dispozitiv ridică 40 kg la 3 m în 6 s, cu randamentul η = 75%. Pentru g = 10 m/s², calculează puterea absorbită.",
        "steps": [
          "Lucrul util: mgh = 40·10·3 = 1200 J.",
          "Puterea utilă: Pᵤ = 1200/6 = 200 W.",
          "η = Pᵤ/Pₐ ⇒ Pₐ = 200/0,75 ≈ 266,7 W."
        ],
        "answer": "Pabsorbită ≈ 267 W."
      }
    ]
  }
];
window.FIZICA_DATE.problems.push(...[
  {
    "id": "M10",
    "title": "Viteză medie pe două intervale",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "medie",
    "question": "Se parcurg 60 km cu 30 km/h, apoi 60 km cu 60 km/h. Viteza medie scalară este:",
    "options": [
      "45 km/h",
      "40 km/h",
      "50 km/h",
      "30 km/h"
    ],
    "correct": 1,
    "steps": [
      "t₁ = 60/30 = 2 h; t₂ = 60/60 = 1 h.",
      "dₜ = 120 km și tₜ = 3 h.",
      "vₘ = 120/3 = 40 km/h."
    ],
    "mistake": "Nu utiliza media aritmetică a vitezelor.",
    "hint": "Calculează timpul tuturor etapelor, apoi împarte distanța totală la timpul total."
  },
  {
    "id": "M11",
    "title": "Viteza medie cu o oprire",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "medie",
    "question": "Un autocar parcurge 60 km într-o oră, apoi staționează 30 min. Viteza medie pe cele 1,5 h este:",
    "options": [
      "60 km/h",
      "30 km/h",
      "45 km/h",
      "40 km/h"
    ],
    "correct": 3,
    "steps": [
      "Timpul total este 1 + 0,5 = 1,5 h.",
      "vₘ = 60/1,5 = 40 km/h."
    ],
    "mistake": "Oprirea trebuie inclusă în timp.",
    "hint": "Calculează timpul tuturor etapelor, apoi împarte distanța totală la timpul total."
  },
  {
    "id": "M12",
    "title": "Timpul de frânare",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "mruv",
    "question": "Un vehicul merge cu 20 m/s și frânează uniform cu accelerație a = −4 m/s². Timpul până la oprire este:",
    "options": [
      "4 s",
      "5 s",
      "6 s",
      "8 s"
    ],
    "correct": 1,
    "steps": [
      "0 = 20 − 4t ⇒ t = 20/4 = 5 s."
    ],
    "mistake": "La oprire viteza finală este 0.",
    "hint": "Alege ecuația v = v₀ + at sau v² − v₀² = 2aΔx."
  },
  {
    "id": "M13",
    "title": "Distanța de frânare",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "mruv",
    "question": "Un corp are v₀ = 15 m/s și a = −1,5 m/s². Distanța de oprire este:",
    "options": [
      "50 m",
      "75 m",
      "100 m",
      "150 m"
    ],
    "correct": 1,
    "steps": [
      "0² − 15² = 2·(−1,5)·d.",
      "−225 = −3d ⇒ d = 75 m."
    ],
    "mistake": "Accelerația are semn negativ.",
    "hint": "Alege ecuația v = v₀ + at sau v² − v₀² = 2aΔx."
  },
  {
    "id": "M14",
    "title": "Aria triunghiului pe grafic",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "grafice",
    "question": "Viteza crește liniar de la 0 la 10 m/s în 5 s, fără schimbarea sensului. Deplasarea este:",
    "options": [
      "10 m",
      "20 m",
      "25 m",
      "50 m"
    ],
    "correct": 2,
    "steps": [
      "Graficul v(t) delimitează un triunghi cu bază 5 s și înălțime 10 m/s.",
      "Δx = 5·10/2 = 25 m."
    ],
    "mistake": "Nu confunda aria cu panta.",
    "hint": "Panta graficului v(t) oferă accelerația, iar aria de sub grafic oferă deplasarea."
  },
  {
    "id": "M15",
    "title": "Aria dreptunghiului",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "grafice",
    "question": "Un corp se deplasează cu v = 4 m/s constant timp de 5 s. Deplasarea este:",
    "options": [
      "9 m",
      "20 m",
      "25 m",
      "40 m"
    ],
    "correct": 1,
    "steps": [
      "Δx = v·t = 4·5 = 20 m."
    ],
    "mistake": "Pe v(t), aria dreptunghiului este deplasarea.",
    "hint": "Panta graficului v(t) oferă accelerația, iar aria de sub grafic oferă deplasarea."
  },
  {
    "id": "M16",
    "title": "Viteza descrescătoare",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "grafice",
    "question": "Viteza pozitivă scade liniar de la 12 m/s la 4 m/s în 4 s. Deplasarea este:",
    "options": [
      "16 m",
      "24 m",
      "32 m",
      "48 m"
    ],
    "correct": 2,
    "steps": [
      "Aria trapezului: Δx = (12 + 4)·4/2 = 32 m."
    ],
    "mistake": "Într-un grafic v(t) liniar, viteza medie este (v₀ + v)/2.",
    "hint": "Panta graficului v(t) oferă accelerația, iar aria de sub grafic oferă deplasarea."
  },
  {
    "id": "M17",
    "title": "Timp de cădere liberă",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "verticala",
    "question": "Un corp este lăsat să cadă de la 80 m, cu g = 10 m/s². Durata căderii, neglijând aerul, este:",
    "options": [
      "2 s",
      "4 s",
      "8 s",
      "16 s"
    ],
    "correct": 1,
    "steps": [
      "h = gt²/2 ⇒ 80 = 5t² ⇒ t² = 16.",
      "t = 4 s."
    ],
    "mistake": "Păstrează numai timpul pozitiv.",
    "hint": "Alege axa verticală pozitivă în sus: accelerația este −g."
  },
  {
    "id": "M18",
    "title": "Înălțimea maximă la aruncarea verticală",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "verticala",
    "question": "O bilă este aruncată vertical în sus cu 30 m/s. Pentru g = 10 m/s², cât urcă peste punctul de lansare?",
    "options": [
      "30 m",
      "40 m",
      "45 m",
      "90 m"
    ],
    "correct": 2,
    "steps": [
      "La vârf v = 0: 0 = v₀² − 2gh.",
      "h = 30²/(2·10) = 45 m."
    ],
    "mistake": "Nu presupune că accelerația se anulează în vârf.",
    "hint": "Alege axa verticală pozitivă în sus: accelerația este −g."
  },
  {
    "id": "M19",
    "title": "Durata completă a zborului vertical",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "verticala",
    "question": "O bilă este aruncată în sus cu v₀ = 20 m/s și revine la nivelul lansării. Pentru g = 10 m/s², timpul total este:",
    "options": [
      "2 s",
      "3 s",
      "4 s",
      "6 s"
    ],
    "correct": 2,
    "steps": [
      "Timpul de urcare tᵤ = v₀/g = 2 s.",
      "Timpul total este 2tᵤ = 4 s."
    ],
    "mistake": "Simetria se aplică pentru revenirea la același nivel și fără rezistența aerului.",
    "hint": "Alege axa verticală pozitivă în sus: accelerația este −g."
  },
  {
    "id": "M20",
    "title": "Accelerație sub acțiunea frecării",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "orizontal",
    "question": "Un corp de 3 kg este tras orizontal cu 18 N. Forța de frecare la alunecare este 6 N. Accelerația este:",
    "options": [
      "2 m/s²",
      "3 m/s²",
      "4 m/s²",
      "6 m/s²"
    ],
    "correct": 2,
    "steps": [
      "ΣF = 18 − 6 = 12 N.",
      "a = 12/3 = 4 m/s²."
    ],
    "mistake": "Folosește rezultanta, nu forța aplicată separat.",
    "hint": "Desenează forțele și scrie ΣF pe axa mișcării = ma."
  },
  {
    "id": "M21",
    "title": "Coeficientul de frecare la alunecare",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "orizontal",
    "question": "Un corp de 4 kg alunecă pe orizontală; forța de frecare este 12 N și g = 10 m/s². Coeficientul μ este:",
    "options": [
      "0,2",
      "0,3",
      "0,4",
      "0,5"
    ],
    "correct": 1,
    "steps": [
      "N = mg = 40 N.",
      "μ = Ff/N = 12/40 = 0,3."
    ],
    "mistake": "N = mg doar în situația verticală dată.",
    "hint": "Desenează forțele și scrie ΣF pe axa mișcării = ma."
  },
  {
    "id": "M22",
    "title": "Determinarea frecării din accelerație",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "orizontal",
    "question": "Un corp de 2 kg este tras orizontal cu 14 N și are accelerația 4 m/s². Frecarea opusă mișcării este:",
    "options": [
      "4 N",
      "6 N",
      "8 N",
      "10 N"
    ],
    "correct": 1,
    "steps": [
      "F − Ff = ma = 2·4 = 8 N.",
      "Ff = 14 − 8 = 6 N."
    ],
    "mistake": "Semnul frecării este opus mișcării.",
    "hint": "Desenează forțele și scrie ΣF pe axa mișcării = ma."
  },
  {
    "id": "M23",
    "title": "Accelerația pe plan înclinat fără frecare",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "inclinat",
    "question": "Un corp alunecă fără frecare pe un plan la 30°, g = 10 m/s². Accelerația de coborâre este:",
    "options": [
      "2,5 m/s²",
      "5 m/s²",
      "8,66 m/s²",
      "10 m/s²"
    ],
    "correct": 1,
    "steps": [
      "a = g sin30° = 10·0,5 = 5 m/s²."
    ],
    "mistake": "Proiecția paralelă este mg sinα.",
    "hint": "Proiectează greutatea: mg sinα pe pantă și mg cosα perpendicular pe pantă."
  },
  {
    "id": "M24",
    "title": "Greutatea paralelă cu planul",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "inclinat",
    "question": "Pentru m = 6 kg pe un plan înclinat la 30° și g = 10 m/s², componenta greutății pe pantă are modulul:",
    "options": [
      "15 N",
      "30 N",
      "52 N",
      "60 N"
    ],
    "correct": 1,
    "steps": [
      "G∥ = mg sin30° = 6·10·0,5 = 30 N."
    ],
    "mistake": "Sinus pentru componenta paralelă cu panta.",
    "hint": "Proiectează greutatea: mg sinα pe pantă și mg cosα perpendicular pe pantă."
  },
  {
    "id": "M25",
    "title": "Reacțiunea normală pe pantă",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "inclinat",
    "question": "Un corp de 4 kg stă pe un plan înclinat la 60°, fără alte forțe cu componentă normală. g = 10 m/s². Reacțiunea normală este:",
    "options": [
      "10 N",
      "20 N",
      "30 N",
      "40 N"
    ],
    "correct": 1,
    "steps": [
      "N = mg cos60° = 4·10·0,5 = 20 N."
    ],
    "mistake": "Reacțiunea normală nu este egală cu mg pe pantă.",
    "hint": "Proiectează greutatea: mg sinα pe pantă și mg cosα perpendicular pe pantă."
  },
  {
    "id": "M26",
    "title": "Plan înclinat cu frecare",
    "topic": "Mecanică",
    "level": "Avansat",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "inclinat",
    "question": "Un corp alunecă în jos pe o pantă de 30°, μ = 0,2, g = 10 m/s² (cos30° ≈ 0,866). Accelerația este aproximativ:",
    "options": [
      "1,73 m/s²",
      "3,27 m/s²",
      "5 m/s²",
      "6,73 m/s²"
    ],
    "correct": 1,
    "steps": [
      "a = g(sin30° − μ cos30°).",
      "a = 10·(0,5 − 0,2·0,866) ≈ 3,27 m/s²."
    ],
    "mistake": "Frecarea la coborâre este orientată în sus pe pantă.",
    "hint": "Proiectează greutatea: mg sinα pe pantă și mg cosα perpendicular pe pantă."
  },
  {
    "id": "M27",
    "title": "Două corpuri pe orizontală",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "legate",
    "question": "Două corpuri de 2 kg și 3 kg sunt legate și trase cu 20 N pe orizontală fără frecare. Accelerația comună este:",
    "options": [
      "2 m/s²",
      "3 m/s²",
      "4 m/s²",
      "5 m/s²"
    ],
    "correct": 2,
    "steps": [
      "Pentru întreg sistemul, mₜ = 2 + 3 = 5 kg.",
      "a = F/mₜ = 20/5 = 4 m/s²."
    ],
    "mistake": "Tensiunea firului este internă sistemului.",
    "hint": "Analizează mai întâi întregul sistem, apoi unul dintre corpuri."
  },
  {
    "id": "M28",
    "title": "Scripete ideal: accelerație",
    "topic": "Mecanică",
    "level": "Avansat",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "legate",
    "question": "Într-o mașină Atwood ideală, m₁ = 4 kg, m₂ = 2 kg și g = 10 m/s². Modulul accelerației este:",
    "options": [
      "2 m/s²",
      "3,33 m/s²",
      "5 m/s²",
      "10 m/s²"
    ],
    "correct": 1,
    "steps": [
      "a = (m₁ − m₂)g/(m₁ + m₂).",
      "a = (4 − 2)·10/6 = 20/6 ≈ 3,33 m/s²."
    ],
    "mistake": "Masa totală apare la numitor.",
    "hint": "Analizează mai întâi întregul sistem, apoi unul dintre corpuri."
  },
  {
    "id": "M29",
    "title": "Scripete ideal: tensiune",
    "topic": "Mecanică",
    "level": "Avansat",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "legate",
    "question": "Două mase de 3 kg și 2 kg sunt legate de un fir ideal peste un scripete ideal; g = 10 m/s². Tensiunea firului este:",
    "options": [
      "20 N",
      "22 N",
      "24 N",
      "30 N"
    ],
    "correct": 2,
    "steps": [
      "a = (3 − 2)·10/(3 + 2) = 2 m/s².",
      "Pe corpul de 2 kg care urcă: T − 20 = 2·2 ⇒ T = 24 N."
    ],
    "mistake": "Pentru corpul ușor, tensiunea depășește greutatea lui.",
    "hint": "Analizează mai întâi întregul sistem, apoi unul dintre corpuri."
  },
  {
    "id": "M30",
    "title": "Ciocnire perfect inelastică",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "impuls",
    "question": "Un cărucior de 1 kg cu 10 m/s lovește altul identic, aflat în repaus; se cuplează. Viteza comună este:",
    "options": [
      "0 m/s",
      "2,5 m/s",
      "5 m/s",
      "10 m/s"
    ],
    "correct": 2,
    "steps": [
      "1·10 + 1·0 = (1 + 1)v.",
      "v = 10/2 = 5 m/s."
    ],
    "mistake": "Impulsul se conservă, nu și energia cinetică.",
    "hint": "Conservă impulsul sistemului și ține cont de semnul vitezei."
  },
  {
    "id": "M31",
    "title": "Variația impulsului la ricoșeu",
    "topic": "Mecanică",
    "level": "Avansat",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "impuls",
    "question": "O minge de 0,1 kg are inițial viteza +20 m/s, iar după ricoșeu −10 m/s. Variația impulsului pe direcția aleasă este:",
    "options": [
      "−3 kg·m/s",
      "−1 kg·m/s",
      "+1 kg·m/s",
      "+3 kg·m/s"
    ],
    "correct": 0,
    "steps": [
      "Δp = m(vf − vi) = 0,1·(−10 − 20).",
      "Δp = −3 kg·m/s."
    ],
    "mistake": "Direcția vitezei la ricoșeu schimbă semnul.",
    "hint": "Conservă impulsul sistemului și ține cont de semnul vitezei."
  },
  {
    "id": "M32",
    "title": "Ciocnire elastică frontală",
    "topic": "Mecanică",
    "level": "Avansat",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "impuls",
    "question": "Două corpuri de mase egale se ciocnesc frontal elastic pe aceeași axă. Primul are 4 m/s, al doilea este în repaus. Viteza primului după ciocnire este:",
    "options": [
      "0 m/s",
      "2 m/s",
      "4 m/s",
      "−4 m/s"
    ],
    "correct": 0,
    "steps": [
      "În ciocnirea elastică unidimensională a două mase egale, vitezele se schimbă între corpuri.",
      "Primul preia viteza inițială a celui de-al doilea, adică 0 m/s."
    ],
    "mistake": "Proprietatea schimbului de viteze cere mase egale și ciocnire frontală elastică.",
    "hint": "Conservă impulsul sistemului și ține cont de semnul vitezei."
  },
  {
    "id": "M33",
    "title": "Energia potențială gravitațională",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "energie",
    "question": "Un corp de 4 kg se află la 5 m peste nivelul de referință. Pentru g = 10 m/s², energia potențială este:",
    "options": [
      "20 J",
      "100 J",
      "200 J",
      "400 J"
    ],
    "correct": 2,
    "steps": [
      "Eₚ = mgh = 4·10·5 = 200 J."
    ],
    "mistake": "Energia depinde de nivelul de referință.",
    "hint": "Folosește bilanțul de energie sau lucrul mecanic al rezultantei."
  },
  {
    "id": "M34",
    "title": "Frânare doar prin frecare",
    "topic": "Mecanică",
    "level": "Avansat",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "energie",
    "question": "Un corp alunecă pe orizontală cu 10 m/s. μ = 0,2 și g = 10 m/s². Distanța până la oprire este:",
    "options": [
      "10 m",
      "20 m",
      "25 m",
      "50 m"
    ],
    "correct": 2,
    "steps": [
      "mv₀²/2 = μmgd.",
      "d = v₀²/(2μg) = 100/(2·0,2·10) = 25 m."
    ],
    "mistake": "Masa se simplifică din bilanțul energetic.",
    "hint": "Folosește bilanțul de energie sau lucrul mecanic al rezultantei."
  },
  {
    "id": "M35",
    "title": "Lucru mecanic al unei forțe oblice",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "energie",
    "question": "O forță constantă de 10 N formează 60° cu deplasarea de 4 m. Lucrul mecanic este:",
    "options": [
      "10 J",
      "20 J",
      "40 J",
      "80 J"
    ],
    "correct": 1,
    "steps": [
      "L = Fd cosα = 10·4·cos60° = 20 J."
    ],
    "mistake": "Proiecția forței pe deplasare determină lucrul.",
    "hint": "Folosește bilanțul de energie sau lucrul mecanic al rezultantei."
  },
  {
    "id": "M36",
    "title": "Puterea medie a unui motor",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "putere",
    "question": "Un motor efectuează 1200 J de lucru în 6 s. Puterea medie este:",
    "options": [
      "120 W",
      "200 W",
      "600 W",
      "7200 W"
    ],
    "correct": 1,
    "steps": [
      "P = L/t = 1200/6 = 200 W."
    ],
    "mistake": "W = J/s.",
    "hint": "Identifică puterea utilă și absorbită; folosește P = L/t sau η = Eutil/Eabsorbită."
  },
  {
    "id": "M37",
    "title": "Randamentul mecanic",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "putere",
    "question": "Un dispozitiv primește 500 J și furnizează 400 J utili. Randamentul este:",
    "options": [
      "20%",
      "50%",
      "80%",
      "125%"
    ],
    "correct": 2,
    "steps": [
      "η = Eutil/Eabsorbită = 400/500 = 0,8 = 80%."
    ],
    "mistake": "Nu inversa raportul energiilor.",
    "hint": "Identifică puterea utilă și absorbită; folosește P = L/t sau η = Eutil/Eabsorbită."
  },
  {
    "id": "M38",
    "title": "Forța unui resort ideal",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "orizontal",
    "question": "Un resort cu k = 200 N/m este alungit cu 5 cm. Forța elastică are modulul:",
    "options": [
      "1 N",
      "5 N",
      "10 N",
      "20 N"
    ],
    "correct": 2,
    "steps": [
      "x = 5 cm = 0,05 m.",
      "F = kx = 200·0,05 = 10 N."
    ],
    "mistake": "Transformă cm în m.",
    "hint": "Desenează forțele și scrie ΣF pe axa mișcării = ma."
  },
  {
    "id": "M39",
    "title": "Energia potențială elastică",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "energie",
    "question": "Un resort cu k = 100 N/m este alungit cu 0,20 m. Energia sa potențială elastică este:",
    "options": [
      "1 J",
      "2 J",
      "4 J",
      "20 J"
    ],
    "correct": 1,
    "steps": [
      "Eₑₗ = kx²/2 = 100·(0,2)²/2 = 2 J."
    ],
    "mistake": "Elongația se ridică la pătrat.",
    "hint": "Folosește bilanțul de energie sau lucrul mecanic al rezultantei."
  },
  {
    "id": "M40",
    "title": "Panta graficului v(t)",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "method": "grafice",
    "question": "Pe un grafic v(t), viteza crește uniform de la 4 m/s la 16 m/s în 6 s. Accelerația este:",
    "options": [
      "1 m/s²",
      "2 m/s²",
      "3 m/s²",
      "12 m/s²"
    ],
    "correct": 1,
    "steps": [
      "a = Δv/Δt = (16 − 4)/6 = 2 m/s²."
    ],
    "mistake": "Panta graficului vitezei este accelerația.",
    "hint": "Panta graficului v(t) oferă accelerația, iar aria de sub grafic oferă deplasarea."
  }
]);
window.FIZICA_DATE.mechanicsTestIds = ["M12", "M14", "M17", "M20", "M23", "M27", "M28", "M30", "M34", "M36", "M38", "M40"];


/* v3.0.0 — Organizarea pe domenii, nu pe clase. Catalogul conține numai TIPURI, nu probleme publicate. */
window.FIZICA_DATE.version = '3.0.0';
window.FIZICA_DATE.chapters = [
  {
    "id": "mecanica",
    "title": "Mecanică",
    "icon": "↗",
    "description": "Cinematică, dinamică, energie, impuls și ciocniri.",
    "subchapters": [
      {
        "id": "cinematica",
        "title": "Cinematică",
        "desc": "Vectori, sisteme de referință, mișcare rectilinie, grafice și mișcare în câmp gravitațional.",
        "points": [
          "Vectorul de poziție și deplasarea sunt mărimi vectoriale; distanța parcursă este scalară.",
          "Pentru MRU: v = constantă; pentru MRUV: a = constantă.",
          "Aria algebrică sub graficul v(t) reprezintă deplasarea, iar aria în modul pe intervale reprezintă distanța."
        ],
        "formula": "v = v₀ + at;  x = x₀ + v₀t + at²/2;  v² − v₀² = 2aΔx",
        "lessons": [
          "ix-miscare",
          "ix-medie",
          "ix-grafice",
          "ix-verticala"
        ],
        "methods": [
          "mruv",
          "medie",
          "grafice",
          "verticala"
        ],
        "memorator": [
          "Alegerea sensului axei determină semnul vitezei și accelerației.",
          "Panta graficului x(t) oferă viteza; panta lui v(t) oferă accelerația."
        ]
      },
      {
        "id": "dinamica",
        "title": "Dinamică",
        "desc": "Principiile lui Newton, forțe reale, descompunerea lor, planul înclinat și sisteme de corpuri.",
        "points": [
          "Desenăm toate forțele care acționează efectiv asupra corpului.",
          "Alegem axele și proiectăm separat ΣFₓ = maₓ, ΣFᵧ = maᵧ.",
          "Pe plan înclinat: G∥ = mg sinα, G⊥ = mg cosα; acestea NU sunt forțe noi."
        ],
        "formula": "ΣFₓ = maₓ; ΣFᵧ = maᵧ; Ff = μN; G∥ = mg sinα; G⊥ = mg cosα",
        "lessons": [
          "ix-forte",
          "ix-frecare",
          "ix-plan",
          "ix-sisteme"
        ],
        "methods": [
          "orizontal",
          "inclinat",
          "legate"
        ],
        "memorator": [
          "Forțele reale: G, N, Ff, T, Fe. Componentele se colorează separat.",
          "Sensul forței de frecare este opus mișcării relative ori tendinței de alunecare."
        ]
      },
      {
        "id": "energie",
        "title": "Lucru mecanic și energie",
        "desc": "Lucru, putere, energia cinetică, energia potențială, frecări și randament.",
        "points": [
          "Teorema variației energiei cinetice: ΔE_c = L_rez.",
          "Energia mecanică E_m = E_c + E_p este constantă dacă lucrul forțelor neconservative este nul.",
          "Dacă notăm cu E_disipată energia pierdută prin frecare, ΔE_m = −E_disipată."
        ],
        "formula": "L = Fd cosα; E_c = mv²/2; E_p = mgh; ΔE_c = L_rez; P = L/Δt",
        "lessons": [
          "ix-energie",
          "ix-putere"
        ],
        "methods": [
          "energie",
          "putere"
        ],
        "memorator": [
          "Nu confunda lucrul algebric al frecării (negativ) cu energia disipată (pozitivă).",
          "Folosim un singur sistem de referință pentru nivelurile energiilor potențiale."
        ]
      },
      {
        "id": "impuls",
        "title": "Impuls și ciocniri",
        "desc": "Impuls, variația impulsului, conservare, ciocniri elastice și plastice.",
        "points": [
          "Impulsul mecanic este p = mv, cu orientare vectorială.",
          "În sistem izolat, suma vectorială a impulsurilor se conservă.",
          "În ciocniri perfect elastice se conservă și energia cinetică totală; în cele plastice, nu."
        ],
        "formula": "p = mv; Δp = F_rez Δt; Σp_inițial = Σp_final",
        "lessons": [
          "ix-impuls"
        ],
        "methods": [
          "impuls"
        ],
        "memorator": [
          "Scriem impulsul cu semne, pe o axă orientată.",
          "La ciocnire plastică, corpurile rămân împreună după impact."
        ]
      }
    ]
  },
  {
    "id": "termodinamica",
    "title": "Termodinamică",
    "icon": "◉",
    "description": "Gaz ideal, calorimetrie, transformări, principii și motoare termice.",
    "subchapters": [
      {
        "id": "notiuni",
        "title": "Noțiuni fundamentale",
        "desc": "Echilibru termic, parametri de stare, gaz ideal, teoria cinetico-moleculară.",
        "points": [
          "Cantitatea de substanță se notează ν (niu) și se măsoară în mol.",
          "Temperatura din ecuația termică de stare se exprimă în kelvini.",
          "Modelul gazului ideal descrie stările prin p, V, T și ν."
        ],
        "formula": "pV = νRT; ν = m/M; T(K) = t(°C) + 273,15",
        "lessons": [
          "x-termica"
        ],
        "methods": [],
        "memorator": [
          "ν, nu n, este simbolul folosit aici pentru cantitatea de substanță.",
          "Dacă ν este constantă, pV/T este constant pentru două stări."
        ]
      },
      {
        "id": "calorimetrie",
        "title": "Coeficienți calorici și calorimetrie",
        "desc": "Căldura schimbată, capacitate calorică, căldură specifică, bilanț calorimetric.",
        "points": [
          "Căldura Q este energie transferată prin diferență de temperatură.",
          "Capacitatea calorică C = Q/ΔT în condițiile procesului analizat.",
          "La sistem calorimetric izolat, suma algebrică a căldurilor schimbate este zero."
        ],
        "formula": "Q = mcΔT; C = mc; ΣQ = 0 (sistem izolat)",
        "lessons": [],
        "methods": [],
        "memorator": [
          "Stabilește cine cedează și cine primește căldură; ține cont de eventuale schimbări de fază."
        ]
      },
      {
        "id": "transformari",
        "title": "Principiul I și transformările gazului ideal",
        "desc": "Izocoră, izobară, izotermă, adiabatică, politropă și diagrame p–V.",
        "points": [
          "Cu L lucrul efectuat de gaz: ΔU = Q − L.",
          "La izocoră L = 0; la izobară L = pΔV; la izotermă ideală ΔU = 0.",
          "În diagrama p–V, aria algebrică de sub curbă reprezintă lucrul efectuat de gaz."
        ],
        "formula": "ΔU = Q − L; pV = νRT; L_izobar = p(V₂−V₁); pV^γ = constant (adiabatică reversibilă)",
        "lessons": [
          "x-energie",
          "x-termica"
        ],
        "methods": [],
        "memorator": [
          "Folosim ν pentru numărul de moli.",
          "La adiabatică Q = 0; politropa cere precizarea exponentului și a ipotezelor."
        ]
      },
      {
        "id": "motoare",
        "title": "Principiul II și motoare termice",
        "desc": "Randament, ciclul Carnot și ciclurile Otto și Diesel.",
        "points": [
          "O mașină termică primește căldură de la sursa caldă și cedează o parte sursei reci.",
          "Randamentul este raportul dintre lucrul util și căldura absorbită.",
          "Randamentul Carnot depinde de temperaturile absolute ale surselor."
        ],
        "formula": "η = L_util/Q_primit = 1 − |Q_cedat|/Q_primit; η_Carnot = 1 − T_rece/T_cald",
        "lessons": [],
        "methods": [],
        "memorator": [
          "În cicluri, ΔU = 0, astfel L_ciclu = Q_net.",
          "Ciclurile Otto și Diesel sunt modele idealizate; trebuie precizate procesele."
        ]
      }
    ]
  },
  {
    "id": "electricitate",
    "title": "Electricitate",
    "icon": "ϟ",
    "description": "Curent continuu, legea lui Ohm, rețele, surse și energie electrică.",
    "subchapters": [
      {
        "id": "ohm",
        "title": "Curent electric și legea lui Ohm",
        "desc": "Intensitate, rezistență, rezistivitate, tensiune la borne și sursă reală.",
        "points": [
          "Intensitatea I reprezintă sarcina transferată printr-o secțiune în unitatea de timp.",
          "Pentru rezistor ohmic: U = RI.",
          "Pentru un generator care debitează: I = E/(R+r), U = E − Ir."
        ],
        "formula": "I = Δq/Δt; R = ρl/S; U = RI; I = E/(R+r)",
        "lessons": [
          "x-electric"
        ],
        "methods": [],
        "memorator": [
          "Rezistivitatea ρ depinde de material și temperatură.",
          "Tensiunea electromotoare E nu este în general egală cu tensiunea U la borne în sarcină."
        ]
      },
      {
        "id": "retele",
        "title": "Rețele electrice și legile lui Kirchhoff",
        "desc": "Rezistoare și generatoare în serie, paralel și mixt; noduri, ochiuri și instrumente.",
        "points": [
          "La serie, aceeași intensitate străbate componentele; la paralel, tensiunile pe ramuri sunt egale.",
          "Legea I Kirchhoff: suma algebrică a intensităților într-un nod este zero.",
          "Legea II Kirchhoff se aplică pe ochiuri cu semne dependente de sensul ales."
        ],
        "formula": "R_serie = ΣRᵢ; 1/R_paralel = Σ(1/Rᵢ); ΣI_nod = 0; ΣΔU_ochi = 0",
        "lessons": [
          "x-electric"
        ],
        "methods": [],
        "memorator": [
          "Marchează sensurile de referință pe schemele circuitelor.",
          "Rezultatele negative ale curenților indică sens opus celui presupus."
        ]
      },
      {
        "id": "putere",
        "title": "Energie și putere electrică",
        "desc": "Efectul Joule, putere, randamentul sursei și transferul optim de putere.",
        "points": [
          "Puterea pe un rezistor este P = UI = I²R = U²/R.",
          "Energia electrică transferată în timp t este W = Pt când P este constantă.",
          "Într-o sursă reală o parte din energie se disipă pe rezistența internă."
        ],
        "formula": "P = UI = I²R = U²/R; Q_Joule = I²Rt; η_sursă = U/E",
        "lessons": [
          "x-electric"
        ],
        "methods": [],
        "memorator": [
          "Relația P = U²/R se aplică rezistorului pentru care U este tensiunea la borne.",
          "Puterea maximă pe rezistența exterioară apare pentru R = r, în circuitul simplu idealizat."
        ]
      }
    ]
  },
  {
    "id": "optica",
    "title": "Optică",
    "icon": "◈",
    "description": "Reflexie, refracție, lentile și fenomene ondulatorii.",
    "subchapters": [
      {
        "id": "reflexie",
        "title": "Reflexia și refracția luminii",
        "desc": "Legi, indice de refracție, reflexie totală, unghi limită, prismă optică.",
        "points": [
          "Unghiurile de incidență și reflexie se măsoară față de normală și sunt egale.",
          "La refracție: n₁sin i = n₂sin r.",
          "Reflexia totală este posibilă la trecerea dintr-un mediu cu indice mai mare spre unul cu indice mai mic."
        ],
        "formula": "i = r_reflexie; n₁ sin i = n₂ sin r; sin i_lim = n₂/n₁ (n₁>n₂)",
        "lessons": [],
        "methods": [],
        "memorator": [
          "Desenează normala la interfață, apoi raza incidentă și cea refractată.",
          "Indicele absolut n = c/v."
        ]
      },
      {
        "id": "lentile",
        "title": "Lentile și instrumente optice",
        "desc": "Lentile convergente și divergente, imagine, mărire, convergență, microscop.",
        "points": [
          "Folosește consecvent convenția de semne a formulei lentilelor subțiri.",
          "Construcția imaginii se face folosind raze principale.",
          "Convergența unei lentile se exprimă în dioptrii, ca inversul distanței focale (în metri)."
        ],
        "formula": "1/f = 1/d_o + 1/d_i (convenție cu distanțe algebrice); |m| = |d_i/d_o|; C = 1/f",
        "lessons": [],
        "methods": [],
        "memorator": [
          "Stabilește natura imaginii: reală/virtuală, dreaptă/răsturnată.",
          "Desenează întotdeauna axa optică și focarele."
        ]
      },
      {
        "id": "interferenta",
        "title": "Dispersia și interferența luminii",
        "desc": "Dispersie, suprapunere, dispozitivul Young și interferență localizată.",
        "points": [
          "În mediu dispersiv, indicele de refracție poate depinde de lungimea de undă.",
          "Pentru două surse coerente, diferența de drum determină maximele și minimele.",
          "În aproximația unghiurilor mici, interfranja Young este i = λD/a."
        ],
        "formula": "δ = kλ (maxime); δ = (k+1/2)λ (minime); i = λD/a",
        "lessons": [
          "xi-opt"
        ],
        "methods": [],
        "memorator": [
          "Precizează lungimea de undă în mediul de propagare.",
          "Nu confunda diferența de drum cu diferența de fază."
        ]
      },
      {
        "id": "difractie",
        "title": "Difracția și polarizarea",
        "desc": "Difracția prin fantă, rețele de difracție și noțiuni de polarizare.",
        "points": [
          "Difracția este importantă când deschiderea are dimensiuni comparabile cu lungimea de undă.",
          "La difracția Fraunhofer pe o fantă, minimele respectă aproximativ a sinθ = kλ, k nenul.",
          "Polarizarea caracterizează direcția oscilației câmpului electric al luminii."
        ],
        "formula": "a sinθ = kλ (minime, fantă unică, k = 1, 2, …)",
        "lessons": [
          "xi-opt"
        ],
        "methods": [],
        "memorator": [
          "Acest subcapitol se afișează ca aprofundare; relevanța pentru un examen se verifică în programa lui."
        ]
      }
    ]
  }
];
window.FIZICA_DATE.typeCatalog = [
  {
    "id": "FIZ-T001",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Compunerea a doi vectori sub un unghi",
    "reference": "ARS-IX, POLI"
  },
  {
    "id": "FIZ-T002",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Determinarea unghiului dintre vectori din rezultantă",
    "reference": "ARS-IX, POLI"
  },
  {
    "id": "FIZ-T003",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Proiecții vectoriale pe axe",
    "reference": "ARS-IX, POLI"
  },
  {
    "id": "FIZ-T004",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Rezultanta unui sistem de forțe concurente",
    "reference": "ARS-IX, POLI"
  },
  {
    "id": "FIZ-T005",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Reconstrucția vectorilor din sumă și diferență",
    "reference": "ARS-IX, POLI"
  },
  {
    "id": "FIZ-T006",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Viteză medie pe intervale de timp diferite",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T007",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Viteză medie pe porțiuni de drum diferite",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T008",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Mișcarea a două mobile și întâlnirea",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T009",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Urmărire cu plecări decalate",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T010",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Mișcare rectilinie uniform variată din condiții inițiale",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T011",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Interpretarea graficului x(t)",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T012",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Interpretarea graficului v(t) prin pante și arii",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T013",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Reconstrucția graficului accelerației a(t)",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T014",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Frânare uniformă și distanță de oprire",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T015",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Cădere liberă și aruncare verticală",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T016",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Aruncare oblică și proiecții",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T017",
    "chapter": "mecanica",
    "subchapter": "cinematica",
    "title": "Mișcare relativă între mobile sau pe apă",
    "reference": "ARS-IX, HUM-F1, POLI, POM"
  },
  {
    "id": "FIZ-T018",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Corp pe plan orizontal cu frecare",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T019",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Corp pe plan înclinat cu frecare",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T020",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Forță aplicată sub un unghi pe un plan rugos",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T021",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Sisteme de corpuri legate prin fir și scripete",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T022",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Mișcarea corpurilor în ascensor",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T023",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Determinarea coeficientului de frecare din mișcare",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T024",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Frecare statică și condiția de pornire",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T025",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Dinamica mișcării circulare",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T026",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Forța elastică și resorturi serie/paralel",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T027",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Condiții de echilibru static",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T028",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "title": "Forțe și tensiuni în sisteme cu mai multe corpuri",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T029",
    "chapter": "mecanica",
    "subchapter": "energie",
    "title": "Lucru mecanic al unei forțe variabile din grafic F(x)",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T030",
    "chapter": "mecanica",
    "subchapter": "energie",
    "title": "Teorema variației energiei cinetice",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T031",
    "chapter": "mecanica",
    "subchapter": "energie",
    "title": "Conservarea energiei mecanice",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T032",
    "chapter": "mecanica",
    "subchapter": "energie",
    "title": "Energie disipată prin frecare",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T033",
    "chapter": "mecanica",
    "subchapter": "energie",
    "title": "Randament și putere mecanică",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T034",
    "chapter": "mecanica",
    "subchapter": "impuls",
    "title": "Teorema variației impulsului",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T035",
    "chapter": "mecanica",
    "subchapter": "impuls",
    "title": "Ciocnire perfect elastică",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T036",
    "chapter": "mecanica",
    "subchapter": "impuls",
    "title": "Ciocnire perfect plastică",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T037",
    "chapter": "mecanica",
    "subchapter": "impuls",
    "title": "Ciocniri și pendul balistic",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T038",
    "chapter": "mecanica",
    "subchapter": "energie",
    "title": "Corp lansat pe plan și întoarcere după frecare",
    "reference": "ARS-IX, HUM-F1, POM, POLI"
  },
  {
    "id": "FIZ-T039",
    "chapter": "optica",
    "subchapter": "reflexie",
    "title": "Reflexia pe oglindă plană",
    "reference": "ARS-IX, POLI, MED"
  },
  {
    "id": "FIZ-T040",
    "chapter": "optica",
    "subchapter": "lentile",
    "title": "Oglinzi sferice și imagini",
    "reference": "ARS-IX, POLI, MED"
  },
  {
    "id": "FIZ-T041",
    "chapter": "optica",
    "subchapter": "reflexie",
    "title": "Refracția și legea Snell",
    "reference": "ARS-IX, POLI, MED"
  },
  {
    "id": "FIZ-T042",
    "chapter": "optica",
    "subchapter": "reflexie",
    "title": "Reflexie totală și unghi limită",
    "reference": "ARS-IX, POLI, MED"
  },
  {
    "id": "FIZ-T043",
    "chapter": "optica",
    "subchapter": "reflexie",
    "title": "Prisme optice și deviație",
    "reference": "ARS-IX, POLI, MED"
  },
  {
    "id": "FIZ-T044",
    "chapter": "optica",
    "subchapter": "lentile",
    "title": "Lentile subțiri și construcția imaginii",
    "reference": "ARS-IX, POLI, MED"
  },
  {
    "id": "FIZ-T045",
    "chapter": "optica",
    "subchapter": "lentile",
    "title": "Sisteme de lentile și mărirea",
    "reference": "ARS-IX, POLI, MED"
  },
  {
    "id": "FIZ-T046",
    "chapter": "termodinamica",
    "subchapter": "notiuni",
    "title": "Mol, masă molară și număr de molecule",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T047",
    "chapter": "termodinamica",
    "subchapter": "notiuni",
    "title": "Amestecuri de gaze și masă molară medie",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T048",
    "chapter": "termodinamica",
    "subchapter": "notiuni",
    "title": "Disociere moleculară și grad de disociere",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T049",
    "chapter": "termodinamica",
    "subchapter": "notiuni",
    "title": "Ecuația de stare a gazului ideal",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T050",
    "chapter": "termodinamica",
    "subchapter": "notiuni",
    "title": "Concentrație și densitate moleculară",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T051",
    "chapter": "termodinamica",
    "subchapter": "notiuni",
    "title": "Presiuni parțiale în amestecuri",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T052",
    "chapter": "termodinamica",
    "subchapter": "notiuni",
    "title": "Energie internă a unui gaz ideal",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T053",
    "chapter": "termodinamica",
    "subchapter": "notiuni",
    "title": "Călduri molare și relația Mayer",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T054",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Transformare izocoră",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T055",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Transformare izobară",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T056",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Transformare izotermă",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T057",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Transformare adiabatică",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T058",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Transformări descrise de p(V) liniară",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T059",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Transformări cu lege parametrică p(V)",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T060",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Determinarea lucrului mecanic din aria sub curba p(V)",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T061",
    "chapter": "termodinamica",
    "subchapter": "motoare",
    "title": "Transformări ciclice și aria ciclului",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T062",
    "chapter": "termodinamica",
    "subchapter": "motoare",
    "title": "Randamentul unui motor termic",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T063",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Transformări cu piston și resort",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T064",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Două recipiente puse în comunicare",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T065",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Termometre și tuburi cu lichid sau mercur",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T066",
    "chapter": "termodinamica",
    "subchapter": "transformari",
    "title": "Procese cu schimb de căldură și bilanț energetic",
    "reference": "GUG-T, POLI, POM, MED"
  },
  {
    "id": "FIZ-T067",
    "chapter": "electricitate",
    "subchapter": "ohm",
    "title": "Intensitate și sarcină din grafic I(t)",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T068",
    "chapter": "electricitate",
    "subchapter": "ohm",
    "title": "Legea lui Ohm pe o porțiune de circuit",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T069",
    "chapter": "electricitate",
    "subchapter": "ohm",
    "title": "Circuit cu sursă reală și rezistență internă",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T070",
    "chapter": "electricitate",
    "subchapter": "ohm",
    "title": "Rezistivitate și dependență de temperatură",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T071",
    "chapter": "electricitate",
    "subchapter": "ohm",
    "title": "Rezistoare grupate serie/paralel",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T072",
    "chapter": "electricitate",
    "subchapter": "ohm",
    "title": "Baterii grupate serie/paralel",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T073",
    "chapter": "electricitate",
    "subchapter": "ohm",
    "title": "Randamentul circuitului cu sursă reală",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T074",
    "chapter": "electricitate",
    "subchapter": "ohm",
    "title": "Putere maximă transferată consumatorului",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T075",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Prima lege Kirchhoff – noduri",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T076",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "A doua lege Kirchhoff – ochiuri",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T077",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Rețele cu surse electromotoare opuse",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T078",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Rețele cu simetrii și punți",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T079",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Rezistența echivalentă a unui cub sau rețele",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T080",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Divizoare de tensiune și de curent",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T081",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Șuntul ampermetrului",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T082",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Rezistență adițională pentru voltmetru",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T083",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Eroarea introdusă de aparatele de măsură",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T084",
    "chapter": "electricitate",
    "subchapter": "putere",
    "title": "Puterea și energia disipată Joule-Lenz",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T085",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Determinarea rezistenței interne a unei baterii din măsurători",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T086",
    "chapter": "electricitate",
    "subchapter": "retele",
    "title": "Interpretarea schemelor electrice cu întrerupătoare",
    "reference": "GUG-E, MED, POLI, POM"
  },
  {
    "id": "FIZ-T115",
    "chapter": "optica",
    "subchapter": "interferenta",
    "title": "Dispozitivul Young și interfranja",
    "reference": "ARS-XII, VLAD"
  },
  {
    "id": "FIZ-T116",
    "chapter": "optica",
    "subchapter": "interferenta",
    "title": "Diferență de drum și ordine de interferență",
    "reference": "ARS-XII, VLAD"
  },
  {
    "id": "FIZ-T117",
    "chapter": "optica",
    "subchapter": "interferenta",
    "title": "Dispozitive interferențiale",
    "reference": "ARS-XII, VLAD"
  },
  {
    "id": "FIZ-T118",
    "chapter": "optica",
    "subchapter": "difractie",
    "title": "Difracția prin fantă sau rețea",
    "reference": "ARS-XII, VLAD"
  },
  {
    "id": "FIZ-T119",
    "chapter": "optica",
    "subchapter": "difractie",
    "title": "Polarizarea luminii și legea Malus",
    "reference": "ARS-XII, VLAD"
  }
];
window.FIZICA_DATE.mechanicsMethods.forEach(method => {method.chapter='mecanica';method.subchapter={"mruv": "cinematica", "medie": "cinematica", "grafice": "cinematica", "verticala": "cinematica", "orizontal": "dinamica", "inclinat": "dinamica", "legate": "dinamica", "energie": "energie", "putere": "energie", "impuls": "impuls"}[method.id] || 'dinamica';});
window.FIZICA_DATE.problems.forEach(problem => {
 if(problem.topic==='Mecanică') {problem.chapter='mecanica'; problem.subchapter={"M01": "cinematica", "M02": "cinematica", "M03": "dinamica", "M04": "dinamica", "M05": "cinematica", "M06": "dinamica", "M07": "energie", "M08": "energie", "M09": "energie"}[problem.id] || {"mruv": "cinematica", "medie": "cinematica", "grafice": "cinematica", "verticala": "cinematica", "orizontal": "dinamica", "inclinat": "dinamica", "legate": "dinamica", "energie": "energie", "putere": "energie", "impuls": "impuls"}[problem.method] || 'cinematica';}
 else if(problem.topic==='Electricitate') {problem.chapter='electricitate'; problem.subchapter={"E01": "ohm", "E02": "retele", "E03": "retele", "E04": "putere", "E05": "ohm", "E06": "putere", "E07": "ohm", "E08": "retele"}[problem.id] || 'ohm';}
 else if(problem.topic==='Termodinamică') {problem.chapter='termodinamica'; problem.subchapter={"T01": "transformari", "T02": "transformari"}[problem.id] || 'transformari';}
 else if(problem.topic==='Optică') {problem.chapter='optica'; problem.subchapter={"O01": "lentile"}[problem.id] || 'lentile';}
 else {problem.chapter='arhiva'; problem.subchapter='arhiva';}
 if(problem.chapter==='electricitate'||problem.chapter==='termodinamica'||problem.chapter==='optica') {problem.goals=[...new Set([...problem.goals,'umf'])];}
 if(problem.chapter==='mecanica'||problem.chapter==='electricitate'||problem.chapter==='termodinamica') {problem.goals=[...new Set([...problem.goals,'pompieri'])];}
});
