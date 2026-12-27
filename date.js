/* DATELE SITE-ULUI — ediția 3.11.0. Conținutul este separat de interfață, pentru extindere. */
window.FIZICA_DATE = {
 version:'3.1.0',
 lessons:[
  {id:'ix-miscare',grade:'IX',title:'Mișcarea rectilinie',subtitle:'Poziție, viteză și accelerație',summary:'Descriem mișcarea unui corp printr-un sistem de referință, coordonate, timp, viteză și accelerație.',points:['Viteza medie este raportul dintre distanța totală parcursă și durata totală, pentru rapiditatea medie.','În MRU, viteza este constantă; în MRUV, accelerația este constantă.','Graficul x(t) este o dreaptă pentru MRU și o parabolă pentru MRUV.'],formula:'v = v₀ + at;  x = x₀ + v₀t + at²/2',example:'Un corp pornește cu v₀ = 2 m/s și accelerația a = 1 m/s². După 4 s: v = 6 m/s, iar deplasarea este 2·4 + 4²/2 = 16 m.',mistake:'Nu confunda distanța parcursă cu deplasarea atunci când mișcarea își schimbă sensul.'},
  {id:'ix-forte',grade:'IX',title:'Principiile dinamicii',subtitle:'Forțe și legea a II-a Newton',summary:'Forța rezultantă determină accelerația, nu viteza în sine.',points:['Construim diagrama tuturor forțelor asupra unui singur corp.','Alegem axele în raport cu direcția mișcării sau cu planul înclinat.','Scriem proiecțiile ecuației vectoriale ΣF = ma pe axe.'],formula:'ΣFₓ = maₓ; ΣFᵧ = maᵧ; Ff = μN',example:'Pe un plan orizontal, un corp de 2 kg este tras cu 10 N, iar forța de frecare este 4 N. Rezultanta este 6 N, deci a = 3 m/s².',mistake:'Reacțiunea normală N nu este în orice situație egală cu mg.'},
  {id:'ix-energie',grade:'IX',title:'Lucru mecanic și energie',subtitle:'Teorema variației energiei cinetice',summary:'Legăm forțele de variația energiei și utilizăm conservarea energiei când este aplicabilă.',points:['Lucrul mecanic al unei forțe constante este L = Fd cosα.','Energia cinetică depinde de pătratul vitezei.','Energia mecanică se conservă doar când lucrul forțelor neconservative este nul.'],formula:'E_c = mv²/2;  Eₚ = mgh;  ΔE_c = Lrez',example:'La v = 3 m/s, un corp de 2 kg are E_c = 2·9/2 = 9 J.',mistake:'Nu aplica conservarea energiei mecanice fără a analiza frecările.'},
  {id:'x-termica',grade:'X',title:'Starea gazului ideal',subtitle:'Parametri și transformări',summary:'Un sistem termodinamic este caracterizat prin parametri de stare precum presiunea, volumul și temperatura.',points:['Cantitatea de substanță se notează ν (niu), se măsoară în moli și este ν = m/μ. Pentru ν constantă, pV/T este constant.','La izotermă T este constantă, deci pV este constant.','Temperatura din relația gazului ideal este în kelvini.'],formula:'pV = νRT;  ν = m/μ;  p₁V₁/T₁ = p₂V₂/T₂',example:'La o transformare izotermă, dacă volumul scade de la 3 L la 2 L, presiunea crește de 1,5 ori.',mistake:'Nu utiliza grade Celsius în rapoartele temperaturilor absolute.'},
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
      "Pentru alunecarea în jos, alege Ox în jos pe pantă (în sensul vitezei de coborâre; accelerația poate avea alt sens) și Oy perpendiculară pe plan, spre exterior.",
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
        "formula": "pV = νRT; ν = m/μ; T(K) = t(°C) + 273,15",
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

/* V3.1: extinderea Cinematicii. Toate exemplele și exercițiile sunt originale. */
(()=>{
 const d=window.FIZICA_DATE;
 d.version='3.1.0';
 const c=d.chapters.find(c=>c.id==='mecanica').subchapters.find(s=>s.id==='cinematica');
 const newMethods = [
 {
  "id": "vectori",
  "title": "Vectorul deplasare și viteza medie vectorială",
  "topic": "Cinematică",
  "level": "Fundamental",
  "guide": [
   "Stabilește coordonatele inițiale A(x₁, y₁) și finale B(x₂, y₂) și sensurile axelor.",
   "Determină deplasarea vectorială: Δr = (x₂ − x₁, y₂ − y₁).",
   "Calculează modulul |Δr| prin teorema lui Pitagora și, dacă se cere, viteza medie vectorială Δr/Δt.",
   "Nu confunda distanța efectiv parcursă cu modulul deplasării."
  ],
  "formula": "Δr = (Δx, Δy); |Δr| = √(Δx² + Δy²); v̄ = Δr/Δt",
  "warning": "Distanța totală este egală cu |Δr| numai când traiectoria este rectilinie, fără schimbarea sensului.",
  "examples": [
   {
    "q": "Mobilul trece din A(2 m, −1 m) în B(8 m, 7 m) în 5 s. Află deplasarea și modulul vitezei medii.",
    "steps": [
     "Δx = 8 − 2 = 6 m; Δy = 7 − (−1) = 8 m.",
     "|Δr| = √(6² + 8²) = 10 m.",
     "v̄ = (6/5, 8/5) = (1,2; 1,6) m/s; |v̄| = 10/5 = 2 m/s."
    ],
    "answer": "Δr = (6; 8) m; |v̄| = 2 m/s."
   },
   {
    "q": "Un punct se deplasează din A(−4 m, 3 m) în B(1 m, −9 m) în 2 s. Calculează deplasarea vectorială și modulul vitezei medii.",
    "steps": [
     "Δr = (1 − (−4), −9 − 3) = (5, −12) m.",
     "|Δr| = √(5² + 12²) = 13 m.",
     "|v̄| = 13/2 = 6,5 m/s."
    ],
    "answer": "Δr = (5; −12) m; |v̄| = 6,5 m/s."
   }
  ],
  "practice": [
   {
    "q": "Din A(1, 2) în B(4, 6), în metri: află Δr și |Δr|.",
    "hint": "Scade coordonatele și folosește triunghiul 3–4–5.",
    "steps": [
     "Δx=3 m; Δy=4 m.",
     "|Δr|=√(9+16)=5 m."
    ],
    "answer": "Δr=(3;4) m; |Δr|=5 m."
   },
   {
    "q": "Din O(0,0) în B(−6,8) m, în 5 s: calculează viteza medie vectorială și modulul ei.",
    "hint": "Împarte fiecare coordonată a deplasării la 5 s.",
    "steps": [
     "v̄ = (−6/5; 8/5) m/s.",
     "|v̄|=√(1,44+2,56)=2 m/s."
    ],
    "answer": "v̄=(−1,2;1,6) m/s; |v̄|=2 m/s."
   },
   {
    "q": "Din A(3,−2) în B(−1,1) m: găsește modulul deplasării.",
    "hint": "Δx și Δy pot avea semne diferite.",
    "steps": [
     "Δx=−4 m, Δy=3 m.",
     "|Δr|=√(16+9)=5 m."
    ],
    "answer": "5 m."
   },
   {
    "q": "Un copil merge 120 m spre est și apoi 50 m spre vest. Calculează distanța și deplasarea.",
    "hint": "Distanța se adună; deplasarea are semn.",
    "steps": [
     "Distanța este 120+50=170 m.",
     "Deplasarea: 120−50=70 m spre est."
    ],
    "answer": "Distanță 170 m; deplasare 70 m spre est."
   }
  ],
  "chapter": "mecanica",
  "subchapter": "cinematica",
  "diagram": "vectori"
 },
 {
  "id": "intalnire",
  "title": "Întâlnirea și urmărirea a două mobile (MRU)",
  "topic": "Cinematică",
  "level": "Mediu",
  "guide": [
   "Alege aceeași axă Ox, aceeași origine a timpului și scrie pozițiile inițiale.",
   "Pentru fiecare mobil cu v constantă scrie x₁(t)=x₀₁+v₁t și x₂(t)=x₀₂+v₂t.",
   "Impunem întâlnirea x₁(t)=x₂(t); verificăm că t≥0 și că mobilele se află în mișcare în intervalul găsit.",
   "Calculează poziția întâlnirii cu oricare dintre ecuații."
  ],
  "formula": "x₁=x₀₁+v₁t; x₂=x₀₂+v₂t; la întâlnire x₁=x₂",
  "warning": "În aceeași axă, viteza are semn. A scrie ambele viteze pozitive când corpurile merg în sensuri opuse poate da rezultat greșit.",
  "examples": [
   {
    "q": "Două mobile pornesc simultan din x₁(0)=0 și x₂(0)=300 m, unul spre celălalt, cu viteze de 15 și 10 m/s. Când și unde se întâlnesc?",
    "steps": [
     "Alegem Ox spre dreapta. x₁(t)=15t, x₂(t)=300−10t.",
     "15t=300−10t, deci 25t=300 și t=12 s.",
     "x=15·12=180 m de primul punct de plecare."
    ],
    "answer": "t=12 s; x=180 m."
   },
   {
    "q": "Un alergător aflat la x=0 se deplasează cu 4 m/s. Un altul pleacă simultan cu 20 m în urma lui, cu 6 m/s. Când îl ajunge?",
    "steps": [
     "x₁(t)=4t și x₂(t)=−20+6t.",
     "Condiția întâlnirii: 4t=−20+6t, de unde 2t=20.",
     "t=10 s și x=40 m."
    ],
    "answer": "t=10 s; x=40 m."
   }
  ],
  "practice": [
   {
    "q": "Doi cicliști sunt la 200 m unul de altul și se îndreaptă unul spre altul cu 8 m/s și 12 m/s. Determină timpul întâlnirii.",
    "hint": "Viteza de apropiere este suma modulelor.",
    "steps": [
     "t=200/(8+12)=10 s."
    ],
    "answer": "10 s."
   },
   {
    "q": "Primul alergător pleacă din x=0 cu 5 m/s; al doilea din x=−30 m cu 8 m/s. Când se întâlnesc?",
    "hint": "Egalizează x₁=5t și x₂=−30+8t.",
    "steps": [
     "5t=−30+8t.",
     "t=10 s; x=50 m."
    ],
    "answer": "t=10 s; x=50 m."
   },
   {
    "q": "Două poziții sunt x₁=20+3t și x₂=100−5t (SI). Determină întâlnirea.",
    "hint": "Egalizează funcțiile poziției.",
    "steps": [
     "20+3t=100−5t ⇒ t=10 s.",
     "x=20+30=50 m."
    ],
    "answer": "t=10 s; x=50 m."
   },
   {
    "q": "x₁=−40+6t și x₂=10+t (SI). Determină momentul și locul întâlnirii.",
    "hint": "Termenul liber este poziția inițială.",
    "steps": [
     "−40+6t=10+t ⇒ 5t=50 ⇒ t=10 s.",
     "x=−40+60=20 m."
    ],
    "answer": "t=10 s; x=20 m."
   }
  ],
  "chapter": "mecanica",
  "subchapter": "cinematica",
  "diagram": "intalnire"
 },
 {
  "id": "relativa",
  "title": "Viteza relativă și mișcarea pe râu",
  "topic": "Cinematică",
  "level": "Mediu",
  "guide": [
   "Precizează sistemul de referință: față de sol, apă sau alt mobil.",
   "Pentru viteze coliniare, v_A/B = v_A/sol − v_B/sol, cu semne.",
   "La curenții de apă coliniari, viteza bărcii față de mal este suma vectorială dintre viteza față de apă și viteza apei.",
   "Transformă vitezele în aceeași unitate înainte de comparații."
  ],
  "formula": "v_A/B = v_A/sol − v_B/sol; v_barca/mal = v_barca/apă + v_apă/mal",
  "warning": "În aval vitezele se adună ca module, iar în amonte se scad doar când barca se deplasează efectiv împotriva curentului.",
  "examples": [
   {
    "q": "Un tren merge cu 25 m/s și urmărește un alt tren care se deplasează în același sens cu 20 m/s. Distanța inițială este 200 m. Cât durează apropierea?",
    "steps": [
     "Viteza relativă de apropiere este 25−20=5 m/s.",
     "Timpul până la ajungere este 200/5=40 s."
    ],
    "answer": "40 s."
   },
   {
    "q": "O barcă se mișcă față de apă cu 6 m/s, iar râul curge cu 2 m/s. Parcurge 800 m în amonte și 800 m în aval. Care este viteza medie scalară pe întregul traseu?",
    "steps": [
     "Față de mal: în amonte 6−2=4 m/s, în aval 6+2=8 m/s.",
     "Timpii sunt t_sus=800/4=200 s și t_jos=800/8=100 s.",
     "Viteza medie scalară este 1600/(200+100)=16/3 ≈ 5,33 m/s."
    ],
    "answer": "v_medie ≈ 5,33 m/s."
   }
  ],
  "practice": [
   {
    "q": "Două trenuri merg în același sens cu 72 km/h și 54 km/h. Determină viteza relativă în m/s.",
    "hint": "Diferența vitezelor este 18 km/h.",
    "steps": [
     "18/3,6 = 5 m/s."
    ],
    "answer": "5 m/s."
   },
   {
    "q": "O barcă are 5 m/s față de apă; râul curge cu 2 m/s. Care sunt vitezele față de mal în aval și amonte?",
    "hint": "Adună, respectiv scade, modulele coliniare.",
    "steps": [
     "v_aval=5+2=7 m/s.",
     "v_amonte=5−2=3 m/s."
    ],
    "answer": "7 m/s în aval; 3 m/s în amonte."
   },
   {
    "q": "Doi alergători se apropie din sensuri opuse cu 4 și 6 m/s, de la 300 m. După cât timp se întâlnesc?",
    "hint": "Rata de apropiere este 10 m/s.",
    "steps": [
     "t=300/(4+6)=30 s."
    ],
    "answer": "30 s."
   },
   {
    "q": "O barcă urcă râul cu 3 m/s față de mal; curentul este de 1 m/s. Cu cât se deplasează barca față de apă?",
    "hint": "În amonte: v_mal=v_apă−v_curent.",
    "steps": [
     "v_apă=3+1=4 m/s."
    ],
    "answer": "4 m/s."
   }
  ],
  "chapter": "mecanica",
  "subchapter": "cinematica",
  "diagram": "relativa"
 },
 {
  "id": "galilei",
  "title": "Relația lui Galilei: viteză și deplasare fără timp",
  "topic": "Cinematică",
  "level": "Mediu",
  "guide": [
   "Verifică dacă accelerația este constantă și fixează sensul axei.",
   "Folosește v²−v₀²=2aΔx atunci când timpul nu este cunoscut sau nu este cerut.",
   "La frânare în sens pozitiv, a este negativă și Δx pozitivă până la oprire.",
   "Dacă rezultă v², alegerea semnului lui v trebuie justificată prin sensul mișcării."
  ],
  "formula": "v² = v₀² + 2aΔx; la oprire d = v₀²/(2|a|)",
  "warning": "Relația implică viteza algebrică pătrată; ea singură nu stabilește sensul vitezei la final.",
  "examples": [
   {
    "q": "Un corp are v₀=3 m/s, accelerația a=2 m/s² și se deplasează 10 m. Află viteza finală.",
    "steps": [
     "v²=3²+2·2·10=9+40=49 (m/s)².",
     "Corpul accelerează în sensul pozitiv fără inversare: v=+7 m/s."
    ],
    "answer": "7 m/s."
   },
   {
    "q": "Un automobil cu v₀=25 m/s frânează uniform cu accelerația a=−5 m/s². Cât parcurge până la oprire?",
    "steps": [
     "La oprire v=0. Din 0²=25²+2·(−5)·d rezultă 10d=625.",
     "d=62,5 m."
    ],
    "answer": "62,5 m."
   }
  ],
  "practice": [
   {
    "q": "v₀=4 m/s, a=3 m/s², Δx=8 m. Află viteza finală.",
    "hint": "v²=16+2·3·8.",
    "steps": [
     "v²=64; v=8 m/s, sens pozitiv."
    ],
    "answer": "8 m/s."
   },
   {
    "q": "Un corp cu 20 m/s frânează cu a=−4 m/s². Află distanța de oprire.",
    "hint": "Pune v=0.",
    "steps": [
     "d=20²/(2·4)=50 m."
    ],
    "answer": "50 m."
   },
   {
    "q": "Din repaus, cu a=2 m/s², mobilul parcurge 25 m. Află viteza finală.",
    "hint": "v²=2aΔx.",
    "steps": [
     "v²=2·2·25=100 ⇒ v=10 m/s."
    ],
    "answer": "10 m/s."
   },
   {
    "q": "Viteza scade de la 12 la 6 m/s pe 18 m. Află accelerația constantă.",
    "hint": "a=(v²−v₀²)/(2Δx).",
    "steps": [
     "a=(36−144)/36=−3 m/s²."
    ],
    "answer": "−3 m/s²."
   }
  ],
  "chapter": "mecanica",
  "subchapter": "cinematica",
  "diagram": "galilei"
 },
 {
  "id": "xt",
  "title": "Graficul poziției x(t): panta, repausul și întoarcerea",
  "topic": "Cinematică",
  "level": "Mediu",
  "guide": [
   "Citește timpii pe axa orizontală și pozițiile pe axa verticală, inclusiv semnele lor.",
   "Pe un segment drept, viteza algebrică este panta: v=(x₂−x₁)/(t₂−t₁).",
   "Segmentul orizontal indică repausul; panta negativă indică mișcare în sensul negativ.",
   "Pentru distanță, adună modulele variațiilor de poziție pe fiecare segment."
  ],
  "formula": "v = Δx/Δt (pe un segment); d_total = Σ|Δx_i|",
  "warning": "Aria de sub x(t) NU reprezintă distanța; pentru aceasta folosim variațiile de poziție.",
  "examples": [
   {
    "q": "Graficul x(t) este o dreaptă de la (t=0 s, x=2 m) la (t=4 s, x=18 m). Determină viteza și ecuația mișcării.",
    "steps": [
     "Panta graficului este v=(18−2)/(4−0)=4 m/s.",
     "Poziția inițială este x₀=2 m, deci x(t)=2+4t (SI)."
    ],
    "answer": "v=4 m/s; x(t)=2+4t.",
    "graph": "xt-ex1"
   },
   {
    "q": "În grafic: x(0)=0, x(3 s)=12 m, x(5 s)=12 m și x(7 s)=4 m; segmentele sunt drepte. Determină vitezele pe etape, deplasarea și distanța.",
    "steps": [
     "Etapa 1: v₁=(12−0)/3=4 m/s; etapa 2: v₂=(12−12)/2=0.",
     "Etapa 3: v₃=(4−12)/(7−5)=−4 m/s.",
     "Deplasarea totală este 4−0=4 m; distanța totală este 12+0+8=20 m."
    ],
    "answer": "v₁=4, v₂=0, v₃=−4 m/s; Δx=4 m; d=20 m.",
    "graph": "xt-ex2"
   }
  ],
  "practice": [
   {
    "q": "Pe un grafic x(t), poziția crește liniar de la 3 la 18 m în 5 s. Află viteza.",
    "hint": "Panta segmentului este Δx/Δt.",
    "steps": [
     "v=(18−3)/5=3 m/s."
    ],
    "answer": "3 m/s."
   },
   {
    "q": "Un mobil trece liniar de la x=10 m la x=−2 m în 4 s. Află viteza algebrică.",
    "hint": "Δx este negativ.",
    "steps": [
     "v=(−2−10)/4=−3 m/s."
    ],
    "answer": "−3 m/s."
   },
   {
    "q": "Grafic în segmente: x(0)=0, x(2)=6 m, x(5)=6 m, x(7)=0. Află d și Δx.",
    "hint": "Adună modulele diferențelor pe segmente.",
    "steps": [
     "d=6+0+6=12 m.",
     "Δx=0−0=0."
    ],
    "answer": "d=12 m; Δx=0."
   },
   {
    "q": "x(t)=12−2t (SI). Când ajunge în origine și ce viteză are?",
    "hint": "x=0 și viteza este coeficientul lui t.",
    "steps": [
     "12−2t=0 ⇒ t=6 s.",
     "v=−2 m/s."
    ],
    "answer": "t=6 s; v=−2 m/s."
   }
  ],
  "chapter": "mecanica",
  "subchapter": "cinematica",
  "diagram": "xt"
 },
 {
  "id": "at",
  "title": "Graficul accelerației a(t): variația vitezei",
  "topic": "Cinematică",
  "level": "Mediu",
  "guide": [
   "Identifică nivelul accelerației și intervalul fiecărui segment.",
   "Calculează variația vitezei ca arie algebrică: Δv=∫a(t)dt; pentru dreptunghi, a·Δt.",
   "Adună ariile cu semn; obține v_final=v_inițial+ΣΔv.",
   "Pentru distanță sau deplasare trebuie să determini v(t); aria sub a(t) nu este distanța."
  ],
  "formula": "Δv = aria algebrică de sub a(t); v_f = v₀ + Σa_iΔt_i",
  "warning": "Când a<0, viteza algebrică scade, însă corpul poate să se deplaseze încă în sensul pozitiv.",
  "examples": [
   {
    "q": "Un mobil are v₀=1 m/s; accelerația este 2 m/s² în primele 3 s, apoi −1 m/s² în următoarele 2 s. Află viteza finală.",
    "steps": [
     "În prima etapă Δv₁=2·3=+6 m/s.",
     "În etapa a doua Δv₂=(−1)·2=−2 m/s.",
     "v_f=1+6−2=5 m/s."
    ],
    "answer": "5 m/s.",
    "graph": "at-ex1"
   },
   {
    "q": "Un corp are v₀=10 m/s și accelerație constantă a=−2 m/s², timp de 4 s. Determină viteza finală și deplasarea.",
    "steps": [
     "Aria sub a(t) oferă Δv=(−2)·4=−8 m/s; v_f=10−8=2 m/s.",
     "Pentru deplasare folosim viteza medie (accelerație constantă): Δx=(10+2)/2·4=24 m."
    ],
    "answer": "v_f=2 m/s; Δx=24 m.",
    "graph": "at-ex2"
   }
  ],
  "practice": [
   {
    "q": "a=3 m/s² timp de 4 s, iar v₀=2 m/s. Află v_f.",
    "hint": "Δv=aΔt.",
    "steps": [
     "v_f=2+3·4=14 m/s."
    ],
    "answer": "14 m/s."
   },
   {
    "q": "a=−2 m/s² timp de 3 s, v₀=8 m/s. Află v_f.",
    "hint": "Scade 6 m/s din viteza inițială.",
    "steps": [
     "v_f=8−6=2 m/s."
    ],
    "answer": "2 m/s."
   },
   {
    "q": "a=+2 m/s² timp de 2 s, apoi a=−1 m/s² timp de 4 s; v₀=0. Află v_f.",
    "hint": "Adună ariile cu semn.",
    "steps": [
     "Δv=2·2−1·4=0.",
     "v_f=0 m/s."
    ],
    "answer": "0 m/s."
   },
   {
    "q": "Un mobil are v₀=−3 m/s și a=0 timp de 5 s. Află viteza finală și deplasarea.",
    "hint": "Accelerația nulă înseamnă v constantă.",
    "steps": [
     "v_f=−3 m/s.",
     "Δx=(−3)·5=−15 m."
    ],
    "answer": "v_f=−3 m/s; Δx=−15 m."
   }
  ],
  "chapter": "mecanica",
  "subchapter": "cinematica",
  "diagram": "at"
 },
 {
  "id": "franare",
  "title": "Frânarea: distanță de reacție și distanță de oprire",
  "topic": "Cinematică",
  "level": "Mediu",
  "guide": [
   "Transformă viteza inițială în m/s și precizează timpul de reacție t_r.",
   "În intervalul de reacție presupunem mișcare uniformă: d_r=v₀t_r.",
   "În timpul frânării uniforme, cu decelerație de modul b>0: d_f=v₀²/(2b).",
   "Distanța totală de oprire este d=d_r+d_f; nu uita că depinde de pătratul vitezei la frânare."
  ],
  "formula": "d_total = v₀t_r + v₀²/(2b), cu b=|a_frânare|",
  "warning": "Formula presupune viteză aproximativ constantă în timpul reacției, urmată de frânare cu decelerație constantă; nu este o predicție exactă a accidentelor reale.",
  "examples": [
   {
    "q": "Un automobil circulă cu 72 km/h; timpul de reacție este 0,75 s, iar decelerația frânării 5 m/s². Calculează distanța de oprire.",
    "steps": [
     "72 km/h = 20 m/s.",
     "d_reacție=20·0,75=15 m.",
     "d_frânare=20²/(2·5)=40 m.",
     "d_total=15+40=55 m."
    ],
    "answer": "55 m."
   },
   {
    "q": "O mașină merge cu 90 km/h; reacția durează 1 s, iar decelerația frânării are modulul 5 m/s². Determină distanța de oprire.",
    "steps": [
     "90 km/h = 25 m/s.",
     "d_reacție=25·1=25 m.",
     "d_frânare=25²/(2·5)=62,5 m.",
     "d_total=25+62,5=87,5 m."
    ],
    "answer": "87,5 m."
   }
  ],
  "practice": [
   {
    "q": "v₀=10 m/s, t_r=1 s, b=5 m/s². Află distanța totală de oprire.",
    "hint": "Adună d_r și d_f.",
    "steps": [
     "d_r=10 m; d_f=100/10=10 m.",
     "d=20 m."
    ],
    "answer": "20 m."
   },
   {
    "q": "v₀=20 m/s, t_r=0,5 s, b=4 m/s². Află d_total.",
    "hint": "d_f=400/(2·4).",
    "steps": [
     "d_r=10 m; d_f=50 m.",
     "d=60 m."
    ],
    "answer": "60 m."
   },
   {
    "q": "v₀=15 m/s, t_r=1,2 s, b=3 m/s². Află d_total.",
    "hint": "Distanța de frânare este 225/6.",
    "steps": [
     "d_r=18 m; d_f=37,5 m.",
     "d=55,5 m."
    ],
    "answer": "55,5 m."
   },
   {
    "q": "v₀=30 m/s, t_r=0,8 s, b=6 m/s². Află d_total.",
    "hint": "Distanța de frânare crește cu pătratul vitezei.",
    "steps": [
     "d_r=24 m; d_f=900/12=75 m.",
     "d=99 m."
    ],
    "answer": "99 m."
   }
  ],
  "chapter": "mecanica",
  "subchapter": "cinematica",
  "diagram": "franare"
 },
 {
  "id": "orizontal-proiectil",
  "title": "Aruncarea orizontală: independența mișcărilor",
  "topic": "Cinematică",
  "level": "Avansat",
  "guide": [
   "Alege Ox orizontal și Oy vertical în jos, cu originea în punctul de lansare.",
   "Pe Ox mișcarea este uniformă: x=v₀t. Pe Oy, din repaus vertical: y=gt²/2.",
   "La sol y=h; determină t=√(2h/g) și bătaia orizontală R=v₀t.",
   "La impact, vₓ=v₀ și vᵧ=gt; modulul vitezei este √(vₓ²+vᵧ²)."
  ],
  "formula": "t=√(2h/g); R=v₀√(2h/g); |v_impact|=√(v₀²+2gh)",
  "warning": "Relațiile sunt valabile în câmp gravitațional uniform, fără rezistența aerului și pentru lansare inițial orizontală.",
  "examples": [
   {
    "q": "O bilă este lansată orizontal cu 15 m/s de la înălțimea de 20 m. Pentru g=10 m/s², află timpul, bătaia și modulul vitezei la impact.",
    "steps": [
     "Timpul: t=√(2·20/10)=2 s.",
     "Bătaia: R=15·2=30 m.",
     "vᵧ=gt=20 m/s; |v|=√(15²+20²)=25 m/s."
    ],
    "answer": "t=2 s; R=30 m; |v_impact|=25 m/s."
   },
   {
    "q": "O bilă este lansată orizontal cu 40 m/s de la h=45 m. Pentru g=10 m/s², determină timpul, bătaia și viteza la sol.",
    "steps": [
     "t=√(2·45/10)=3 s.",
     "R=40·3=120 m.",
     "vᵧ=10·3=30 m/s, deci |v|=√(40²+30²)=50 m/s."
    ],
    "answer": "t=3 s; R=120 m; |v_impact|=50 m/s."
   }
  ],
  "practice": [
   {
    "q": "Lansare orizontală cu 10 m/s de la h=5 m; g=10 m/s². Află bătaia.",
    "hint": "Mai întâi calculează timpul de cădere.",
    "steps": [
     "t=√(10/10)=1 s.",
     "R=10·1=10 m."
    ],
    "answer": "10 m."
   },
   {
    "q": "Lansare orizontală cu 5 m/s de la h=80 m; g=10. Află bătaia.",
    "hint": "t=√(2h/g).",
    "steps": [
     "t=√(160/10)=4 s.",
     "R=5·4=20 m."
    ],
    "answer": "20 m."
   },
   {
    "q": "Lansare orizontală cu 6 m/s de la h=20 m; g=10. Află timpul, bătaia și viteza verticală la impact.",
    "hint": "Viteza verticală inițială este zero.",
    "steps": [
     "t=√(40/10)=2 s.",
     "R=6·2=12 m; vᵧ=10·2=20 m/s."
    ],
    "answer": "t=2 s; R=12 m; vᵧ=20 m/s."
   },
   {
    "q": "Lansare orizontală cu 10 m/s de la h=45 m; g=10. Află bătaia și modulul vitezei la impact.",
    "hint": "La impact, componentele sunt perpendiculare.",
    "steps": [
     "t=√(90/10)=3 s; R=30 m.",
     "vᵧ=30 m/s; |v|=√(10²+30²)=10√10≈31,6 m/s."
    ],
    "answer": "R=30 m; |v_impact|≈31,6 m/s."
   }
  ],
  "chapter": "mecanica",
  "subchapter": "cinematica",
  "diagram": "proiectil"
 }
];
 const exercisesForExisting = {
 "mruv": [
  {
   "q": "v₀=2 m/s, a=3 m/s², t=4 s. Află v și Δx.",
   "hint": "Folosește v=v₀+at și Δx=v₀t+at²/2.",
   "steps": [
    "v=2+3·4=14 m/s.",
    "Δx=2·4+3·16/2=32 m."
   ],
   "answer": "v=14 m/s; Δx=32 m."
  },
  {
   "q": "Un mobil are v₀=20 m/s, a=−2 m/s², t=5 s. Află v și Δx.",
   "hint": "Accelerația este opusă vitezei.",
   "steps": [
    "v=20−10=10 m/s.",
    "Δx=20·5−2·25/2=75 m."
   ],
   "answer": "v=10 m/s; Δx=75 m."
  },
  {
   "q": "Din repaus, a=4 m/s² timp de 3 s. Află v și Δx.",
   "hint": "v₀=0.",
   "steps": [
    "v=4·3=12 m/s.",
    "Δx=4·9/2=18 m."
   ],
   "answer": "v=12 m/s; Δx=18 m."
  },
  {
   "q": "v₀=12 m/s și a=−3 m/s². Află momentul opririi și deplasarea până la oprire.",
   "hint": "La oprire, v=0.",
   "steps": [
    "t=12/3=4 s.",
    "Δx=12·4−3·16/2=24 m."
   ],
   "answer": "t=4 s; d=24 m."
  }
 ],
 "medie": [
  {
   "q": "Un automobil parcurge 50 km cu 25 km/h și încă 50 km cu 50 km/h. Află viteza medie.",
   "hint": "Adună timpii, nu vitezele.",
   "steps": [
    "t₁=2 h; t₂=1 h.",
    "v_med=100/3≈33,33 km/h."
   ],
   "answer": "≈33,33 km/h."
  },
  {
   "q": "Un biciclist merge 4 minute cu 3 m/s și stă pe loc 1 minut. Află viteza medie scalară.",
   "hint": "Oprirea intră în timpul total.",
   "steps": [
    "d=3·240=720 m.",
    "t=240+60=300 s; v_med=720/300=2,4 m/s."
   ],
   "answer": "2,4 m/s."
  },
  {
   "q": "Un tren merge 2 h cu 60 km/h și 3 h cu 40 km/h. Află viteza medie.",
   "hint": "Calculează distanțele pe etape.",
   "steps": [
    "d=2·60+3·40=240 km.",
    "t=5 h; v_med=240/5=48 km/h."
   ],
   "answer": "48 km/h."
  },
  {
   "q": "Un mobil parcurge două intervale de timp egale cu viteze de 10 și 20 m/s. Află viteza medie scalară.",
   "hint": "Aici timpii sunt egali.",
   "steps": [
    "d=(10+20)t; t_total=2t.",
    "v_med=30t/(2t)=15 m/s."
   ],
   "answer": "15 m/s."
  }
 ],
 "grafice": [
  {
   "q": "Viteza crește liniar de la 0 la 8 m/s în 4 s. Află accelerația și deplasarea.",
   "hint": "Panta și aria triunghiului.",
   "steps": [
    "a=8/4=2 m/s².",
    "Δx=4·8/2=16 m."
   ],
   "answer": "a=2 m/s²; Δx=16 m."
  },
  {
   "q": "Viteza este 5 m/s timp de 6 s. Ce deplasare reprezintă aria graficului v(t)?",
   "hint": "Aria unui dreptunghi.",
   "steps": [
    "Δx=5·6=30 m."
   ],
   "answer": "30 m."
  },
  {
   "q": "v(t) scade liniar de la +4 m/s la −2 m/s în 3 s. Află deplasarea și distanța.",
   "hint": "Axa vitezei se intersectează la t=2 s.",
   "steps": [
    "a=(−2−4)/3=−2 m/s²; v=0 la 2 s.",
    "Aria pozitivă: 2·4/2=4 m; negativă: 1·2/2=1 m.",
    "Δx=4−1=3 m; d=4+1=5 m."
   ],
   "answer": "Δx=3 m; d=5 m."
  },
  {
   "q": "Viteza scade liniar de la 6 m/s la 0 în 3 s; apoi rămâne zero 2 s. Află deplasarea totală.",
   "hint": "Aria sub grafic în intervalul de frânare.",
   "steps": [
    "Δx=3·6/2+0·2=9 m."
   ],
   "answer": "9 m."
  }
 ],
 "verticala": [
  {
   "q": "Un obiect este lăsat să cadă de la 80 m; g=10 m/s². Află timpul și viteza la sol.",
   "hint": "h=gt²/2; v=gt.",
   "steps": [
    "t=√(160/10)=4 s; v=10·4=40 m/s, în jos."
   ],
   "answer": "t=4 s; |v|=40 m/s."
  },
  {
   "q": "Un corp este aruncat vertical în sus cu 30 m/s; g=10. Află timpul urcării și înălțimea maximă.",
   "hint": "În vârf v=0.",
   "steps": [
    "t=30/10=3 s.",
    "h_max=30²/(2·10)=45 m."
   ],
   "answer": "t=3 s; h_max=45 m."
  },
  {
   "q": "Un obiect este lansat vertical în sus cu 20 m/s de la sol; g=10. Când revine la sol?",
   "hint": "Urcarea și coborârea au aceeași durată în modelul ideal.",
   "steps": [
    "t_urcare=20/10=2 s.",
    "t_total=4 s."
   ],
   "answer": "4 s."
  },
  {
   "q": "Un corp este aruncat vertical în jos cu 5 m/s de la h=60 m; g=10. Află timpul și viteza la impact.",
   "hint": "Alege Oy în jos: 60=5t+5t².",
   "steps": [
    "t²+t−12=0 ⇒ (t+4)(t−3)=0; t=3 s.",
    "v=5+10·3=35 m/s, în jos."
   ],
   "answer": "t=3 s; |v|=35 m/s."
  }
 ]
};
 for(const m of d.mechanicsMethods){if(exercisesForExisting[m.id])m.practice=exercisesForExisting[m.id];}
 d.mechanicsMethods.push(...newMethods);
 c.methods=[...c.methods,...newMethods.map(m=>m.id)];
 c.points.push('În mișcarea relativă se folosesc viteze algebrice față de aceeași axă; la aruncarea orizontală mișcările pe Ox și Oy sunt independente.');
 c.memorator.push('Pentru MRU: x=x₀+vt; întâlnire când x₁(t)=x₂(t).');
 c.memorator.push('Pentru grafice: panta lui x(t) este v; aria cu semn sub a(t) este Δv; aria cu semn sub v(t) este Δx.');
 c.memorator.push('Distanța de oprire (model ideal): d=v₀t_r+v₀²/(2b), unde b>0 este modulul decelerației.');
 c.memorator.push('Aruncare orizontală fără aer: t=√(2h/g), R=v₀t, v_y=gt.');
 d.problems.push(...[
 {
  "id": "C01",
  "title": "Deplasarea în coordonate",
  "topic": "Mecanică",
  "level": "Fundamental",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Un mobil trece din A(1 m, 1 m) în B(7 m, 9 m). Modulul deplasării este:",
  "options": [
   "8 m",
   "10 m",
   "12 m",
   "14 m"
  ],
  "correct": 1,
  "method": "vectori",
  "steps": [
   "Δx=6 m și Δy=8 m.",
   "|Δr|=√(6²+8²)=10 m."
  ],
  "mistake": "Nu confunda modulul deplasării cu suma modulelor componentelor.",
  "hint": "Folosește teorema lui Pitagora.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C02",
  "title": "Distanță și deplasare",
  "topic": "Mecanică",
  "level": "Fundamental",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Un copil merge 30 m spre est, apoi 12 m spre vest. Cât este distanța totală parcursă?",
  "options": [
   "18 m",
   "24 m",
   "30 m",
   "42 m"
  ],
  "correct": 3,
  "method": "vectori",
  "steps": [
   "Distanța adună lungimile traseului: 30+12=42 m.",
   "Deplasarea ar fi 18 m spre est, dar nu aceasta se cere."
  ],
  "mistake": "Distanța nu este totuna cu deplasarea.",
  "hint": "Adună lungimile ambelor etape.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C03",
  "title": "Întâlnire din sensuri opuse",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Două mobile pornesc simultan din puncte aflate la 100 m, unul spre celălalt, cu 6 m/s și 4 m/s. După cât timp se întâlnesc?",
  "options": [
   "5 s",
   "10 s",
   "16 s",
   "25 s"
  ],
  "correct": 1,
  "method": "intalnire",
  "steps": [
   "Viteza de apropiere este 6+4=10 m/s.",
   "t=100/10=10 s."
  ],
  "mistake": "Când se apropie din sensuri opuse, modulele vitezelor se adună.",
  "hint": "Scrie x₁=6t și x₂=100−4t.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C04",
  "title": "Urmărire pe direcție comună",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Un mobil se deplasează cu 5 m/s din x=0. Un al doilea pleacă simultan din x=−24 m, cu 8 m/s, în același sens. Cât durează până îl ajunge?",
  "options": [
   "3 s",
   "6 s",
   "8 s",
   "12 s"
  ],
  "correct": 2,
  "method": "intalnire",
  "steps": [
   "x₁=5t; x₂=−24+8t.",
   "5t=−24+8t ⇒ 3t=24 ⇒ t=8 s."
  ],
  "mistake": "Nu folosi suma vitezelor când mobilele merg în același sens.",
  "hint": "Folosește viteza relativă 8−5=3 m/s.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C05",
  "title": "Barcă în amonte",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "O barcă are viteza de 7 m/s față de apă, iar râul curge cu 2 m/s. Viteza bărcii față de mal în amonte este:",
  "options": [
   "2 m/s",
   "5 m/s",
   "7 m/s",
   "9 m/s"
  ],
  "correct": 1,
  "method": "relativa",
  "steps": [
   "Sensul amonte este opus curgerii.",
   "v_mal=7−2=5 m/s."
  ],
  "mistake": "Adunarea vectorială ține seama de sens, nu doar de module.",
  "hint": "În amonte, scazi viteza apei.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C06",
  "title": "Ecuația lui Galilei",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Un corp se deplasează inițial cu 4 m/s și accelerează uniform cu 2 m/s² pe distanța de 12 m. Ce viteză finală are?",
  "options": [
   "6 m/s",
   "8 m/s",
   "10 m/s",
   "12 m/s"
  ],
  "correct": 1,
  "method": "galilei",
  "steps": [
   "v²=4²+2·2·12=16+48=64.",
   "v=8 m/s (sens pozitiv)."
  ],
  "mistake": "Nu confunda v² cu v.",
  "hint": "Timpul nu este necesar.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C07",
  "title": "Distanța de frânare fără reacție",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Un mobil cu 16 m/s frânează uniform cu decelerația de 4 m/s². Distanța de frânare este:",
  "options": [
   "16 m",
   "24 m",
   "32 m",
   "64 m"
  ],
  "correct": 2,
  "method": "galilei",
  "steps": [
   "d=v₀²/(2b)=16²/(2·4).",
   "d=256/8=32 m."
  ],
  "mistake": "Decelerația se folosește în modul în formula distanței de frânare.",
  "hint": "v_final=0, deci aplică relația lui Galilei.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C08",
  "title": "Panta graficului poziției",
  "topic": "Mecanică",
  "level": "Fundamental",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Mișcarea este descrisă prin x(t)=−2+3t (m, s). Ce viteză algebrică are mobilul?",
  "options": [
   "−2 m/s",
   "2 m/s",
   "3 m/s",
   "5 m/s"
  ],
  "correct": 2,
  "method": "xt",
  "steps": [
   "La MRU, x(t)=x₀+vt.",
   "Coeficientul lui t este v=+3 m/s."
  ],
  "mistake": "Termenul liber este poziția inițială, nu viteza.",
  "hint": "Compară expresia cu x=x₀+vt.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C09",
  "title": "Aria de sub graficul accelerației",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Un mobil pornește cu v₀=0. Are a=+2 m/s² în primele 3 s și a=−1 m/s² în următoarele 2 s. Viteza finală este:",
  "options": [
   "2 m/s",
   "4 m/s",
   "6 m/s",
   "8 m/s"
  ],
  "correct": 1,
  "method": "at",
  "steps": [
   "Δv=2·3−1·2=6−2=4 m/s.",
   "v_final=0+4=4 m/s."
  ],
  "mistake": "Aria negativă se scade din variația algebrică a vitezei.",
  "hint": "Adună ariile cu semn: a·Δt.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C10",
  "title": "Distanța totală de oprire",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli",
   "atm"
  ],
  "question": "Un autoturism merge cu 20 m/s. Timpul de reacție este 1 s, iar decelerația la frânare are modulul de 4 m/s². Care este distanța totală de oprire, în modelul ideal?",
  "options": [
   "50 m",
   "60 m",
   "70 m",
   "90 m"
  ],
  "correct": 2,
  "method": "franare",
  "steps": [
   "d_r=20·1=20 m.",
   "d_f=20²/(2·4)=50 m.",
   "d_total=20+50=70 m."
  ],
  "mistake": "Nu omite distanța parcursă înainte de începerea frânării.",
  "hint": "d_total=v₀t_r+v₀²/(2b).",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C11",
  "title": "Bătaia la aruncarea orizontală",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli"
  ],
  "question": "O bilă este lansată orizontal cu 10 m/s de la h=20 m. Neglijând aerul și luând g=10 m/s², bătaia este:",
  "options": [
   "10 m",
   "15 m",
   "20 m",
   "40 m"
  ],
  "correct": 2,
  "method": "orizontal-proiectil",
  "steps": [
   "t=√(2h/g)=√(40/10)=2 s.",
   "R=v₀t=10·2=20 m."
  ],
  "mistake": "Timpul de cădere nu depinde de viteza orizontală inițială.",
  "hint": "Calculează întâi t din mișcarea verticală.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 },
 {
  "id": "C12",
  "title": "Viteza verticală la impact",
  "topic": "Mecanică",
  "level": "Mediu",
  "goals": [
   "bac",
   "poli"
  ],
  "question": "O bilă este lansată orizontal de la h=45 m. Pentru g=10 m/s² și fără aer, modulul componentei verticale a vitezei la impact este:",
  "options": [
   "15 m/s",
   "20 m/s",
   "30 m/s",
   "45 m/s"
  ],
  "correct": 2,
  "method": "orizontal-proiectil",
  "steps": [
   "t=√(2·45/10)=3 s.",
   "v_y=gt=10·3=30 m/s, în jos."
  ],
  "mistake": "Componenta verticală este independentă de viteza orizontală inițială.",
  "hint": "Din y=gt²/2 află t.",
  "chapter": "mecanica",
  "subchapter": "cinematica"
 }
]);
 d.kinematicsTestIds=["C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08", "C09", "C10", "C11", "C12"];
})();

/* DINAMICĂ — completări originale, versiunea 3.2.0. */
(()=>{
 const d=window.FIZICA_DATE;
 d.version='3.2.0';
 const newMethods = [
  {
    "id": "newton-vectorial",
    "title": "Principiul al II-lea: rezultanta și proiecțiile",
    "level": "Fundamental",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Desenează numai forțele reale exercitate asupra corpului ales și indică punctele de aplicare, dacă sunt relevante.",
      "Alege axele și proiectează fiecare forță cu semn; componentele vectorilor nu sunt forțe suplimentare.",
      "Calculează ΣFₓ și ΣFᵧ și scrie ΣFₓ=maₓ, ΣFᵧ=maᵧ.",
      "Stabilește modulul și sensul accelerației; dacă mișcarea este pe Ox, aᵧ=0."
    ],
    "formula": "ΣF = ma (relație vectorială); ΣFₓ=maₓ; ΣFᵧ=maᵧ; |a|=√(aₓ²+aᵧ²)",
    "warning": "Nu însuma modulele unor forțe orientate în sensuri opuse; forța rezultantă este suma vectorială.",
    "examples": [
      {
        "q": "Un corp de 4 kg este supus pe Ox la F₁=18 N spre dreapta și F₂=6 N spre stânga. Determină accelerația.",
        "steps": [
          "Alegem Ox spre dreapta: F₁ₓ=+18 N; F₂ₓ=−6 N.",
          "ΣFₓ=18−6=12 N.",
          "Din ΣFₓ=maₓ rezultă aₓ=12/4=3 m/s².",
          "Sensul este spre dreapta."
        ],
        "answer": "a=3 m/s², spre dreapta."
      },
      {
        "q": "Pe un corp de 2 kg acționează două forțe perpendiculare, de 6 N spre est și 8 N spre nord. Determină accelerația.",
        "steps": [
          "Alegem Ox spre est și Oy spre nord. Fₓ=6 N, Fᵧ=8 N.",
          "aₓ=6/2=3 m/s²; aᵧ=8/2=4 m/s².",
          "Modulul accelerației este √(3²+4²)=5 m/s².",
          "Sensul este orientat în primul cadran; tanθ=4/3."
        ],
        "answer": "a=(3;4) m/s², |a|=5 m/s²."
      }
    ],
    "practice": [
      {
        "q": "Un corp de 5 kg este tras cu 30 N spre dreapta, opus de o forță de 10 N. Află accelerația.",
        "hint": "Proiectează forțele cu semne.",
        "steps": [
          "ΣFₓ=30−10=20 N.",
          "a=20/5=4 m/s² spre dreapta."
        ],
        "answer": "4 m/s²."
      },
      {
        "q": "Asupra unui corp de 2 kg acționează Fₓ=−6 N și Fᵧ=+8 N. Află modulul accelerației.",
        "hint": "Întâi calculează modulul rezultantei.",
        "steps": [
          "|Frez|=√(36+64)=10 N.",
          "a=10/2=5 m/s²."
        ],
        "answer": "5 m/s²."
      },
      {
        "q": "Un corp de 3 kg se mișcă cu accelerația aₓ=−2 m/s². Care este rezultanta pe Ox?",
        "hint": "Aplică ΣFₓ=maₓ.",
        "steps": [
          "ΣFₓ=3·(−2)=−6 N."
        ],
        "answer": "−6 N."
      },
      {
        "q": "Două forțe de 12 N și 5 N sunt perpendiculare și acționează asupra unui corp de 13 kg. Află |a|.",
        "hint": "Folosește triunghiul 5–12–13.",
        "steps": [
          "|Frez|=√(12²+5²)=13 N.",
          "a=13/13=1 m/s²."
        ],
        "answer": "1 m/s²."
      }
    ],
    "diagram": "newton32"
  },
  {
    "id": "frecare-statica",
    "title": "Frecarea statică: pragul de alunecare",
    "level": "Mediu",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Stabilește dacă există repaus relativ la suprafață sau alunecare.",
      "Pentru contact static: |Ff,s|≤μsN; frecarea își adaptează modulul la echilibru, până la limită.",
      "Determină N din echilibrul perpendicular pe plan; compară forța care tinde să producă alunecarea cu μsN.",
      "Dacă pragul este depășit, aplică modelul de alunecare Ff,k=μkN, cu μk indicat."
    ],
    "formula": "0≤|Ff,s|≤μsN; Ff,s,max=μsN; la alunecare |Ff,k|=μkN",
    "warning": "Ff,s=μsN doar la limita alunecării, nu în orice problemă cu repaus.",
    "examples": [
      {
        "q": "Pe o masă orizontală stă un corp de 5 kg (g=10 m/s², μs=0,4). Îl împingem orizontal cu 12 N. Se mișcă?",
        "steps": [
          "Reacțiunea este N=mg=50 N.",
          "Frecarea statică maximă: Ff,s,max=μsN=0,4·50=20 N.",
          "Fiindcă 12 N<20 N, corpul rămâne în repaus.",
          "Frecarea statică efectivă este 12 N, opusă împingerii."
        ],
        "answer": "Nu; Ff,s=12 N; a=0."
      },
      {
        "q": "Un corp de 2 kg stă pe un plan la 30° (g=10 m/s², μs=0,6). Va aluneca fără altă forță?",
        "steps": [
          "Componenta greutății de-a lungul planului: G∥=mg sin30°=10 N.",
          "Normala: N=mg cos30°≈17,32 N.",
          "Frecarea statică maximă este μsN≈10,39 N.",
          "Deoarece 10 N≤10,39 N, corpul poate rămâne în repaus; frecarea efectivă este 10 N în sus pe pantă."
        ],
        "answer": "Nu alunecă; Ff,s=10 N în sus pe plan."
      }
    ],
    "practice": [
      {
        "q": "Un corp de 4 kg se află pe plan orizontal, μs=0,3, g=10 m/s². Ce forță orizontală maximă poate fi compensată de frecare?",
        "hint": "Pragul este μsN.",
        "steps": [
          "N=40 N.",
          "Fmax=0,3·40=12 N."
        ],
        "answer": "12 N."
      },
      {
        "q": "Pe un corp în repaus, cu Ff,s,max=15 N, acționează o forță tangențială de 7 N. Ce modul are frecarea statică?",
        "hint": "Frecarea statică se adaptează.",
        "steps": [
          "7 N este sub pragul 15 N.",
          "La echilibru |Ff,s|=7 N."
        ],
        "answer": "7 N."
      },
      {
        "q": "Un plan are μs=0,5. Care este cel mai mare unghi α al planului pentru menținerea repausului, fără alte forțe?",
        "hint": "La prag: mg sinα=μs mg cosα.",
        "steps": [
          "tanα=μs=0,5.",
          "α=arctan(0,5)≈26,6°."
        ],
        "answer": "α≈26,6°."
      },
      {
        "q": "Un corp de 3 kg stă pe orizontală cu μs=0,2, g=10 m/s². Poate sta în repaus sub o forță orizontală de 8 N?",
        "hint": "Compară 8 N cu μs mg.",
        "steps": [
          "Fmax=0,2·3·10=6 N.",
          "8 N>6 N, deci echilibrul static nu este posibil."
        ],
        "answer": "Nu."
      }
    ],
    "diagram": "static32"
  },
  {
    "id": "forta-oblica",
    "title": "Forță oblică: descompunere și normala",
    "level": "Mediu",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Alege Ox orizontal spre deplasare și Oy vertical în sus.",
      "Pentru o forță F aplicată sub α deasupra orizontalei: Fₓ=F cosα, Fᵧ=F sinα.",
      "Scrie ΣFᵧ=0 pentru un corp fără accelerație verticală: N+F sinα−mg=0.",
      "Pentru alunecare, Ff,k=μkN și ma=F cosα−Ff,k."
    ],
    "formula": "N=mg−F sinα; a=[F cosα−μk(mg−F sinα)]/m",
    "warning": "Nu lua N=mg când forța aplicată are componentă verticală; verifică N≥0 ca să existe contact.",
    "examples": [
      {
        "q": "Un corp de 4 kg este tras cu F=20 N la 30° deasupra orizontalei. μk=0,25, g=10; cos30°≈0,866. Află a.",
        "steps": [
          "Descompunem: Fₓ=20·0,866=17,32 N, Fᵧ=20·0,5=10 N.",
          "Pe verticală: N=mg−Fᵧ=40−10=30 N.",
          "Frecarea cinetică: Ff=0,25·30=7,5 N.",
          "Pe orizontală: ma=17,32−7,5=9,82 N; a=9,82/4≈2,455 m/s²."
        ],
        "answer": "a≈2,46 m/s²; N=30 N."
      },
      {
        "q": "Același corp de 4 kg este împins cu F=20 N la 30° sub orizontală, cu μk=0,25. Află a (g=10).",
        "steps": [
          "Componenta verticală a împingerii este orientată în jos: |Fᵧ|=20·sin30°=10 N.",
          "Normala: N=mg+|Fᵧ|=40+10=50 N.",
          "Ff=0,25·50=12,5 N; Fₓ=20·0,866=17,32 N.",
          "a=(17,32−12,5)/4≈1,205 m/s²."
        ],
        "answer": "a≈1,21 m/s²; N=50 N."
      }
    ],
    "practice": [
      {
        "q": "Un corp de 6 kg este tras cu F=30 N la 30° deasupra orizontalei. g=10. Află N.",
        "hint": "N=mg−F sin30°.",
        "steps": [
          "N=60−15=45 N."
        ],
        "answer": "45 N."
      },
      {
        "q": "Același corp de 6 kg este împins cu F=30 N la 30° sub orizontală. Află N.",
        "hint": "Componenta verticală crește normala.",
        "steps": [
          "N=60+15=75 N."
        ],
        "answer": "75 N."
      },
      {
        "q": "Un corp de 2 kg este tras cu F=10 N orizontal pe un plan cu μk=0,2; g=10. Află a.",
        "hint": "Orizontal: N=mg, ma=F−μN.",
        "steps": [
          "N=20 N, Ff=4 N.",
          "a=(10−4)/2=3 m/s²."
        ],
        "answer": "3 m/s²."
      },
      {
        "q": "Un corp de 5 kg este tras cu 30 N la 30° deasupra orizontalei. Cât este Fₓ? (cos30°≈0,866)",
        "hint": "Fₓ=F cosα.",
        "steps": [
          "Fₓ=30·0,866=25,98 N."
        ],
        "answer": "≈25,98 N."
      }
    ],
    "diagram": "oblica32"
  },
  {
    "id": "plan-urcare",
    "title": "Urcarea pe plan înclinat cu frecare",
    "level": "Mediu",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Fixează Ox în sus pe plan, orientat ca viteza inițială; Oy perpendicular spre exterior.",
      "Greutatea paralelă cu planul și frecarea cinetică sunt ambele orientate în jos pe pantă.",
      "Fără altă forță, ΣFₓ=−mg sinα−μkmg cosα=maₓ; accelerația este negativă pe Ox.",
      "Folosește ecuațiile de cinematică pentru timpul și distanța până la oprire; după oprire, sensul frecării trebuie reevaluat."
    ],
    "formula": "aₓ=−g(sinα+μk cosα); t_opr=v₀/|aₓ|; d_opr=v₀²/(2|aₓ|)",
    "warning": "Nu orienta frecarea în sus pe plan când corpul urcă; frecarea se opune alunecării.",
    "examples": [
      {
        "q": "Un corp pornește în sus pe planul de 30° cu v₀=10 m/s, μk=0,2, g=10; cos30°≈0,866. Află timpul până la oprire.",
        "steps": [
          "Alegem Ox în sus pe plan. Greutatea paralelă și frecarea sunt în jos.",
          "aₓ=−10(0,5+0,2·0,866)=−6,732 m/s².",
          "Din v=v₀+aₓt=0, t=10/6,732≈1,485 s."
        ],
        "answer": "t_opr≈1,49 s."
      },
      {
        "q": "Un corp este lansat în sus pe un plan la 30°, fără frecare, cu v₀=10 m/s; g=10. Află drumul parcurs până la oprire.",
        "steps": [
          "aₓ=−g sin30°=−5 m/s².",
          "Din 0=v₀²+2aₓd: 0=100−10d.",
          "d=10 m."
        ],
        "answer": "10 m."
      }
    ],
    "practice": [
      {
        "q": "Un corp urcă fără frecare un plan de 30° cu v₀=8 m/s (g=10). Află timpul de oprire.",
        "hint": "Decelerația este g sin30°.",
        "steps": [
          "|a|=5 m/s².",
          "t=8/5=1,6 s."
        ],
        "answer": "1,6 s."
      },
      {
        "q": "Un corp urcă fără frecare un plan de 30° cu v₀=10 m/s; g=10. Află distanța de oprire.",
        "hint": "d=v₀²/(2g sinα).",
        "steps": [
          "d=100/(2·10·0,5)=10 m."
        ],
        "answer": "10 m."
      },
      {
        "q": "Un corp urcă pe un plan la 30°, cu μk=0,2 și g=10. Află modulul accelerației. (cos30°≈0,866)",
        "hint": "Atât greutatea paralelă, cât și frecarea încetinesc urcarea.",
        "steps": [
          "|a|=10(0,5+0,2·0,866)=6,732 m/s²."
        ],
        "answer": "≈6,73 m/s²."
      },
      {
        "q": "Un corp de 2 kg urcă un plan la 30°, μk=0,1, g=10, cos30°≈0,866. Află modulul forței de frecare.",
        "hint": "N=mg cosα.",
        "steps": [
          "N≈2·10·0,866=17,32 N.",
          "Ff≈0,1·17,32=1,732 N."
        ],
        "answer": "≈1,73 N."
      }
    ],
    "diagram": "urcare32"
  },
  {
    "id": "ascensor-dinamic",
    "title": "Ascensorul și greutatea aparentă",
    "level": "Mediu",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Identifică accelerația cabinei, nu doar sensul vitezei.",
      "Asupra persoanei acționează greutatea G=mg în jos și reacțiunea N a podelei în sus.",
      "Alege Oy în sus. Ecuația este N−mg=maᵧ.",
      "Cântarul indică modulul reacțiunii N (în newtoni) sau masa echivalentă N/g."
    ],
    "formula": "N=m(g+aᵧ); la accelerație în jos de modul a: N=m(g−a)",
    "warning": "Când ascensorul urcă dar frânează, accelerația poate fi în jos, iar indicația cântarului scade.",
    "examples": [
      {
        "q": "O persoană de 60 kg se află într-un ascensor care accelerează în sus cu 2 m/s². g=10. Află indicația unui cântar calibrat în newtoni.",
        "steps": [
          "Ox vertical în sus: N−mg=ma.",
          "N=m(g+a)=60(10+2)=720 N."
        ],
        "answer": "720 N."
      },
      {
        "q": "Aceeași persoană de 60 kg se află într-un ascensor care urcă, dar încetinește cu 3 m/s². g=10. Află N.",
        "steps": [
          "Urcarea încetinită înseamnă accelerație în jos: aᵧ=−3 m/s².",
          "N=60(10−3)=420 N.",
          "Cântarul indică 420 N, deși viteza cabinei este încă în sus."
        ],
        "answer": "420 N."
      }
    ],
    "practice": [
      {
        "q": "O persoană de 50 kg accelerează în sus cu 2 m/s², g=10. Află N.",
        "hint": "N=m(g+a).",
        "steps": [
          "N=50(10+2)=600 N."
        ],
        "answer": "600 N."
      },
      {
        "q": "Un ascensor coboară uniform. Ce indică un cântar pentru o persoană de 70 kg, g=10?",
        "hint": "Mișcarea uniformă are a=0.",
        "steps": [
          "N=mg=70·10=700 N."
        ],
        "answer": "700 N."
      },
      {
        "q": "Un ascensor accelerează în jos cu 2 m/s². Ce indică cântarul pentru m=80 kg, g=10?",
        "hint": "N=m(g−a).",
        "steps": [
          "N=80(10−2)=640 N."
        ],
        "answer": "640 N."
      },
      {
        "q": "Un corp de 20 kg apasă pe cântar cu 240 N, g=10. Care este accelerația verticală a ascensorului?",
        "hint": "Din N−mg=maᵧ.",
        "steps": [
          "aᵧ=(240−200)/20=+2 m/s²."
        ],
        "answer": "2 m/s² în sus."
      }
    ],
    "diagram": "ascensor32"
  },
  {
    "id": "resort-dinamica",
    "title": "Resortul: legea lui Hooke și echilibrul",
    "level": "Fundamental",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Definește deformarea x față de lungimea nedeformată (x pozitiv la alungire, în convenția aleasă).",
      "Forța elastică este orientată spre poziția de echilibru și are proiecția F_el,x=−kx.",
      "Pentru echilibru static, scrie ΣF=0 pe direcția relevantă.",
      "Pentru două resorturi ideale: k_eq=k₁+k₂ în paralel, iar 1/k_eq=1/k₁+1/k₂ în serie."
    ],
    "formula": "F_el,x=−kx; |F_el|=k|x|; la echilibru vertical kΔl=mg",
    "warning": "x este deformația față de lungimea nedeformată; nu confunda forța elastică cu energia elastică.",
    "examples": [
      {
        "q": "Un resort se alungește cu 4 cm sub o forță de 12 N. Află constanta elastică.",
        "steps": [
          "În SI, Δl=0,04 m.",
          "Din k=F/Δl rezultă k=12/0,04=300 N/m."
        ],
        "answer": "k=300 N/m."
      },
      {
        "q": "Un corp de 0,5 kg stă suspendat în echilibru de un resort cu k=100 N/m. g=10. Află alungirea.",
        "steps": [
          "Pe verticală, la echilibru: kΔl=mg.",
          "Δl=mg/k=(0,5·10)/100=0,05 m=5 cm."
        ],
        "answer": "Δl=5 cm."
      }
    ],
    "practice": [
      {
        "q": "Forța elastică are modulul 15 N la o alungire de 3 cm. Află k.",
        "hint": "Transformă centimetrii în metri.",
        "steps": [
          "k=15/0,03=500 N/m."
        ],
        "answer": "500 N/m."
      },
      {
        "q": "Un resort cu k=200 N/m se comprimă 2 cm. Află modulul forței elastice.",
        "hint": "|F|=k|x|.",
        "steps": [
          "|F|=200·0,02=4 N."
        ],
        "answer": "4 N."
      },
      {
        "q": "Un corp de 2 kg atârnă în repaus de un resort cu k=400 N/m. g=10. Află Δl.",
        "hint": "kΔl=mg.",
        "steps": [
          "Δl=20/400=0,05 m=5 cm."
        ],
        "answer": "5 cm."
      },
      {
        "q": "Două resorturi cu k₁=100 N/m și k₂=300 N/m sunt legate în paralel. Află k_eq.",
        "hint": "În paralel, deformările sunt aceleași.",
        "steps": [
          "k_eq=k₁+k₂=400 N/m."
        ],
        "answer": "400 N/m."
      }
    ],
    "diagram": "resort32"
  },
  {
    "id": "atwood-extins",
    "title": "Mașina Atwood: două mase suspendate",
    "level": "Mediu",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Izolează fiecare masă într-o diagramă cu greutatea Gᵢ în jos și tensiunea T în sus.",
      "Alege pentru masa mai grea axa în jos, iar pentru masa mai ușoară axa în sus: modulele accelerațiilor sunt egale.",
      "Scrie m₂g−T=m₂a și T−m₁g=m₁a, pentru m₂>m₁.",
      "Adună ecuațiile pentru a obține a, apoi înlocuiește pentru T. Valabil pentru fir și scripete ideale."
    ],
    "formula": "a=(m₂−m₁)g/(m₁+m₂); T=2m₁m₂g/(m₁+m₂) (m₂>m₁)",
    "warning": "Tensiunea nu este egală cu mᵢg când corpurile accelerează; ipoteza de scripete ideal trebuie menționată.",
    "examples": [
      {
        "q": "Două mase m₁=2 kg, m₂=3 kg sunt legate peste un scripete ideal, din repaus; g=10. Află a și T.",
        "steps": [
          "Pentru masa de 3 kg: 30−T=3a; pentru masa de 2 kg: T−20=2a.",
          "Adunând: 10=5a ⇒ a=2 m/s².",
          "Din T−20=2·2 ⇒ T=24 N."
        ],
        "answer": "a=2 m/s²; T=24 N."
      },
      {
        "q": "Pentru două mase m₁=1 kg și m₂=4 kg (scripete ideal), determină a și T; g=10.",
        "steps": [
          "Ecuțiile sunt 40−T=4a și T−10=a.",
          "Adunând: 30=5a ⇒ a=6 m/s².",
          "T=10+1·6=16 N."
        ],
        "answer": "a=6 m/s²; T=16 N."
      }
    ],
    "practice": [
      {
        "q": "m₁=3 kg, m₂=5 kg, g=10: află accelerația Atwood.",
        "hint": "a=(m₂−m₁)g/(m₁+m₂).",
        "steps": [
          "a=2·10/8=2,5 m/s²."
        ],
        "answer": "2,5 m/s²."
      },
      {
        "q": "m₁=2 kg, m₂=6 kg, g=10: află T în sistem ideal.",
        "hint": "T=2m₁m₂g/(m₁+m₂).",
        "steps": [
          "T=2·2·6·10/8=30 N."
        ],
        "answer": "30 N."
      },
      {
        "q": "m₁=m₂ într-o mașină Atwood ideală, eliberată din repaus. Află a.",
        "hint": "Diferența greutăților este zero.",
        "steps": [
          "a=(m−m)g/(2m)=0."
        ],
        "answer": "0 m/s²."
      },
      {
        "q": "La Atwood ideal, m₁=1 kg, m₂=3 kg; g=10. Determină a și T.",
        "hint": "Aplică Newton celor două mase.",
        "steps": [
          "a=(3−1)·10/4=5 m/s².",
          "T=m₁(g+a)=1(10+5)=15 N."
        ],
        "answer": "a=5 m/s²; T=15 N."
      }
    ],
    "diagram": "atwood32"
  },
  {
    "id": "corpuri-contact",
    "title": "Două corpuri în contact pe plan orizontal",
    "level": "Mediu",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Desenează sistemul complet pentru calculul accelerației; forțele interne de contact se compensează.",
      "Pentru plan neted și forță F aplicată unuia dintre corpuri: a=F/(m₁+m₂).",
      "Izolează apoi un singur corp pentru a găsi modulul forței de contact.",
      "Sensurile forțelor de contact sunt opuse pe cele două corpuri, potrivit principiului acțiunii și reacțiunii."
    ],
    "formula": "a=F/(m₁+m₂); forță contact asupra corpului 2: F_c=m₂a (dacă F acționează asupra corpului 1)",
    "warning": "Forța de contact depinde de corpul asupra căruia aplicăm F; nu o confunda cu forța exterioară totală.",
    "examples": [
      {
        "q": "Pe plan neted, un corp de 2 kg împinge alt corp de 3 kg. O forță orizontală F=20 N acționează asupra celui de 2 kg. Află a și forța de contact.",
        "steps": [
          "Pentru sistem: a=F/(2+3)=20/5=4 m/s².",
          "Pentru corpul de 3 kg, singura forță orizontală este contactul: F_c=3·4=12 N.",
          "Corpul de 2 kg simte o forță de reacțiune de 12 N spre stânga."
        ],
        "answer": "a=4 m/s²; |F_c|=12 N."
      },
      {
        "q": "Două corpuri de 1 kg și 4 kg se mișcă pe plan neted sub F=15 N aplicată corpului de 4 kg, care îl împinge pe cel de 1 kg. Află contactul.",
        "steps": [
          "Accelerația comună: a=15/(1+4)=3 m/s².",
          "Pentru corpul de 1 kg, contactul este unica forță orizontală.",
          "F_c=1·3=3 N."
        ],
        "answer": "a=3 m/s²; |F_c|=3 N."
      }
    ],
    "practice": [
      {
        "q": "m₁=2 kg, m₂=4 kg, F=18 N pe primul corp, fără frecare. Află a.",
        "hint": "Consideră sistemul celor două corpuri.",
        "steps": [
          "a=18/(2+4)=3 m/s²."
        ],
        "answer": "3 m/s²."
      },
      {
        "q": "În problema precedentă, află contactul asupra corpului 2.",
        "hint": "Singura forță orizontală pe m₂ este contactul.",
        "steps": [
          "F_c=m₂a=4·3=12 N."
        ],
        "answer": "12 N."
      },
      {
        "q": "m₁=3 kg, m₂=2 kg, F=10 N pe corpul 1, fără frecare. Află contactul.",
        "hint": "Calculează a, apoi F_c=m₂a.",
        "steps": [
          "a=10/5=2 m/s².",
          "F_c=2·2=4 N."
        ],
        "answer": "4 N."
      },
      {
        "q": "m₁=1 kg, m₂=2 kg, F=9 N pe corpul de 2 kg, care îl împinge pe cel de 1 kg. Află contactul.",
        "hint": "Forța de contact accelerează masa de 1 kg.",
        "steps": [
          "a=9/3=3 m/s².",
          "F_c=1·3=3 N."
        ],
        "answer": "3 N."
      }
    ],
    "diagram": "contact32"
  },
  {
    "id": "miscare-circulara",
    "title": "Dinamică în mișcarea circulară uniformă",
    "level": "Avansat",
    "topic": "Dinamică",
    "chapter": "mecanica",
    "subchapter": "dinamica",
    "guide": [
      "Identifică raza R și viteza v a mișcării circulare (modul constant).",
      "Accelerația centripetă este a_c=v²/R=ω²R, orientată spre centrul traiectoriei.",
      "Proiectează forțele reale pe direcția radială spre centru: ΣF_rad=m v²/R.",
      "Nu adăuga o nouă forță „centripetă”: acesta este numele rezultantei radiale, nu un agent distinct."
    ],
    "formula": "a_c=v²/R=ω²R; ΣF_rad=m v²/R",
    "warning": "Forța centripetă nu este o forță suplimentară; poate fi furnizată de tensiune, frecare, gravitație etc.",
    "examples": [
      {
        "q": "Un corp de 2 kg se mișcă pe un cerc orizontal de rază R=4 m cu v=6 m/s, ținut de un fir ideal. Află tensiunea dacă firul asigură singur forța radială.",
        "steps": [
          "Accelerația centripetă este a_c=v²/R=36/4=9 m/s².",
          "Tensiunea radială este T=ma_c=2·9=18 N."
        ],
        "answer": "T=18 N."
      },
      {
        "q": "Un autoturism de 1000 kg ia o curbă orizontală de rază 50 m cu v=10 m/s. Care este coeficientul minim de frecare statică pentru a nu derapa, cu g=10?",
        "steps": [
          "Frecarea statică trebuie să poată furniza m v²/R.",
          "Limita maximă este Ff,s,max=μsN=μsmg.",
          "La prag: μsmg=mv²/R ⇒ μs=v²/(gR)=100/500=0,2."
        ],
        "answer": "μs,min=0,2."
      }
    ],
    "practice": [
      {
        "q": "Un corp se mișcă pe cerc cu R=2 m și v=4 m/s. Află a_c.",
        "hint": "a_c=v²/R.",
        "steps": [
          "a_c=16/2=8 m/s²."
        ],
        "answer": "8 m/s²."
      },
      {
        "q": "m=0,5 kg, R=1 m, v=2 m/s. Află forța radială rezultantă.",
        "hint": "F_rad=mv²/R.",
        "steps": [
          "F_rad=0,5·4/1=2 N."
        ],
        "answer": "2 N."
      },
      {
        "q": "R=5 m, ω=2 rad/s. Află a_c.",
        "hint": "a_c=ω²R.",
        "steps": [
          "a_c=4·5=20 m/s²."
        ],
        "answer": "20 m/s²."
      },
      {
        "q": "O mașină ia un viraj plan cu R=40 m, v=8 m/s, g=10. Află μs,min.",
        "hint": "μs,min=v²/(gR).",
        "steps": [
          "μs=64/(10·40)=0,16."
        ],
        "answer": "0,16."
      }
    ],
    "diagram": "cerc32"
  }
];
 const newProblems = [
  {
    "id": "D01",
    "title": "Accelerația din rezultantă",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp de 4 kg este acționat orizontal de două forțe opuse, 18 N și 6 N. Care este modulul accelerației?",
    "options": [
      "2 m/s²",
      "3 m/s²",
      "4 m/s²",
      "6 m/s²"
    ],
    "correct": 1,
    "steps": [
      "Frez=18−6=12 N.",
      "a=12/4=3 m/s²."
    ],
    "mistake": "Nu aduna modulele forțelor opuse.",
    "hint": "Frez=18−6=12 N.",
    "method": "newton-vectorial",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D02",
    "title": "Rezultanta vectorială",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Două forțe perpendiculare, de 6 N și 8 N, acționează asupra unui corp de 2 kg. Care este modulul accelerației?",
    "options": [
      "3 m/s²",
      "4 m/s²",
      "5 m/s²",
      "7 m/s²"
    ],
    "correct": 2,
    "steps": [
      "|Frez|=√(6²+8²)=10 N.",
      "a=10/2=5 m/s²."
    ],
    "mistake": "Forțele perpendiculare nu se adună scalar.",
    "hint": "|Frez|=√(6²+8²)=10 N.",
    "method": "newton-vectorial",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D03",
    "title": "Frecarea statică efectivă",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp rămâne în repaus pe orizontală. Este împins cu 8 N, iar forța maximă de frecare statică este 20 N. Cât este frecarea efectivă?",
    "options": [
      "0 N",
      "8 N",
      "12 N",
      "20 N"
    ],
    "correct": 1,
    "steps": [
      "Pentru repaus, forțele orizontale se compensează.",
      "Ff,s=8 N < 20 N."
    ],
    "mistake": "Frecarea statică nu este automat maximă.",
    "hint": "Pentru repaus, forțele orizontale se compensează.",
    "method": "frecare-statica",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D04",
    "title": "Pragul de alunecare",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp de 5 kg stă pe orizontală, μs=0,4, g=10. Care este forța orizontală maximă compatibilă cu repausul?",
    "options": [
      "10 N",
      "15 N",
      "20 N",
      "50 N"
    ],
    "correct": 2,
    "steps": [
      "N=mg=50 N.",
      "Ff,s,max=μsN=0,4·50=20 N."
    ],
    "mistake": "Nu confunda frecarea maximă cu cea efectivă.",
    "hint": "N=mg=50 N.",
    "method": "frecare-statica",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D05",
    "title": "Forță aplicată în sus față de orizontală",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp de 4 kg este tras cu 20 N la 30° deasupra orizontalei. Cu g=10 și fără accelerație verticală, cât este N?",
    "options": [
      "20 N",
      "25 N",
      "30 N",
      "50 N"
    ],
    "correct": 2,
    "steps": [
      "Fᵧ=20 sin30°=10 N în sus.",
      "N=mg−Fᵧ=40−10=30 N."
    ],
    "mistake": "Tracțiunea oblică reduce reacțiunea normală.",
    "hint": "Fᵧ=20 sin30°=10 N în sus.",
    "method": "forta-oblica",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D06",
    "title": "Forță aplicată sub orizontală",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp de 4 kg este împins cu 20 N la 30° sub orizontală. Cu g=10, cât este N?",
    "options": [
      "20 N",
      "30 N",
      "40 N",
      "50 N"
    ],
    "correct": 3,
    "steps": [
      "Componenta verticală în jos este 10 N.",
      "N=mg+10=50 N."
    ],
    "mistake": "Împingerea oblică în jos crește normala.",
    "hint": "Componenta verticală în jos este 10 N.",
    "method": "forta-oblica",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D07",
    "title": "Urcare pe plan fără frecare",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp urcă pe un plan de 30° fără frecare cu v₀=10 m/s. Dacă g=10 m/s², ce distanță parcurge până la oprire?",
    "options": [
      "5 m",
      "10 m",
      "15 m",
      "20 m"
    ],
    "correct": 1,
    "steps": [
      "aₓ=−g sin30°=−5 m/s².",
      "0=10²+2·(−5)·d ⇒ d=10 m."
    ],
    "mistake": "Frecarea este zero, dar gravitația încă frânează urcarea.",
    "hint": "aₓ=−g sin30°=−5 m/s².",
    "method": "plan-urcare",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D08",
    "title": "Sensul frecării la urcare",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp alunecă în sus pe un plan înclinat rugos. În ce sens acționează forța de frecare?",
    "options": [
      "În sus pe plan",
      "În jos pe plan",
      "Perpendicular pe plan",
      "Vertical în jos"
    ],
    "correct": 1,
    "steps": [
      "Frecarea cinetică se opune alunecării relative.",
      "Deoarece corpul urcă, Ff este în jos pe plan."
    ],
    "mistake": "Nu confunda direcția frecării cu direcția accelerației.",
    "hint": "Frecarea cinetică se opune alunecării relative.",
    "method": "plan-urcare",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D09",
    "title": "Indicația cântarului în ascensor",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "O persoană de 60 kg se află într-un ascensor care accelerează în sus cu 2 m/s², g=10. Cât este N?",
    "options": [
      "480 N",
      "600 N",
      "720 N",
      "840 N"
    ],
    "correct": 2,
    "steps": [
      "N−mg=ma.",
      "N=60(10+2)=720 N."
    ],
    "mistake": "Greutatea mg rămâne 600 N; cântarul indică N.",
    "hint": "N−mg=ma.",
    "method": "ascensor-dinamic",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D10",
    "title": "Constanta resortului",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un resort este alungit cu 4 cm de o forță de 12 N. Ce constantă elastică are?",
    "options": [
      "48 N/m",
      "75 N/m",
      "300 N/m",
      "480 N/m"
    ],
    "correct": 2,
    "steps": [
      "Δl=0,04 m.",
      "k=12/0,04=300 N/m."
    ],
    "mistake": "Transformă centimetrul în metru.",
    "hint": "Δl=0,04 m.",
    "method": "resort-dinamica",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D11",
    "title": "Mașina Atwood – accelerație",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Masele de 2 kg și 3 kg sunt suspendate de un fir pe un scripete ideal. g=10. Cât este a?",
    "options": [
      "1 m/s²",
      "2 m/s²",
      "3 m/s²",
      "5 m/s²"
    ],
    "correct": 1,
    "steps": [
      "a=(3−2)·10/(3+2)=2 m/s²."
    ],
    "mistake": "Nu folosi suma maselor la numărător.",
    "hint": "a=(3−2)·10/(3+2)=2 m/s².",
    "method": "atwood-extins",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D12",
    "title": "Contactul dintre două corpuri",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Pe plan neted, corpurile de 2 kg și 3 kg sunt în contact. O forță de 20 N împinge corpul de 2 kg spre cel de 3 kg. Forța de contact asupra masei de 3 kg este:",
    "options": [
      "8 N",
      "10 N",
      "12 N",
      "20 N"
    ],
    "correct": 2,
    "steps": [
      "a=20/(2+3)=4 m/s².",
      "Contactul accelerează masa de 3 kg: F_c=3·4=12 N."
    ],
    "mistake": "Nu folosi masa totală pentru calcularea contactului.",
    "hint": "a=20/(2+3)=4 m/s².",
    "method": "corpuri-contact",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D13",
    "title": "Accelerația centripetă",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp se mișcă circular cu v=6 m/s pe un cerc de rază R=4 m. Cât este a_c?",
    "options": [
      "1,5 m/s²",
      "6 m/s²",
      "9 m/s²",
      "24 m/s²"
    ],
    "correct": 2,
    "steps": [
      "a_c=v²/R=36/4=9 m/s²."
    ],
    "mistake": "a_c are direcție spre centru, chiar dacă modulul vitezei este constant.",
    "hint": "a_c=v²/R=36/4=9 m/s².",
    "method": "miscare-circulara",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D14",
    "title": "Coeficientul minim de frecare într-o curbă",
    "topic": "Mecanică",
    "level": "Avansat",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Pentru un viraj orizontal cu R=50 m, v=10 m/s și g=10, care este μs,min?",
    "options": [
      "0,10",
      "0,20",
      "0,50",
      "1,00"
    ],
    "correct": 1,
    "steps": [
      "μs mg≥mv²/R.",
      "μs,min=v²/(gR)=100/500=0,20."
    ],
    "mistake": "Frecarea statică poate furniza forța radială.",
    "hint": "μs mg≥mv²/R.",
    "method": "miscare-circulara",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D15",
    "title": "Tensiune în Atwood",
    "topic": "Mecanică",
    "level": "Mediu",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Masele 1 kg și 4 kg sunt legate de un scripete ideal, g=10. Tensiunea firului este:",
    "options": [
      "10 N",
      "12 N",
      "16 N",
      "20 N"
    ],
    "correct": 2,
    "steps": [
      "a=(4−1)·10/(4+1)=6 m/s².",
      "T=1·(10+6)=16 N."
    ],
    "mistake": "Tensiunea nu este egală cu greutatea când accelerația este nenulă.",
    "hint": "a=(4−1)·10/(4+1)=6 m/s².",
    "method": "atwood-extins",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  },
  {
    "id": "D16",
    "title": "Alungirea verticală",
    "topic": "Mecanică",
    "level": "Fundamental",
    "goals": [
      "bac",
      "poli",
      "atm"
    ],
    "question": "Un corp de 0,5 kg este suspendat în repaus de un resort k=100 N/m; g=10. Alungirea este:",
    "options": [
      "1 cm",
      "2 cm",
      "5 cm",
      "10 cm"
    ],
    "correct": 2,
    "steps": [
      "kΔl=mg=5 N.",
      "Δl=5/100=0,05 m=5 cm."
    ],
    "mistake": "Forța elastică este în sus, greutatea în jos.",
    "hint": "kΔl=mg=5 N.",
    "method": "resort-dinamica",
    "chapter": "mecanica",
    "subchapter": "dinamica"
  }
];
 d.mechanicsMethods.push(...newMethods);
 d.problems.push(...newProblems);
 const dyn=d.chapters.find(c=>c.id==='mecanica').subchapters.find(s=>s.id==='dinamica');
 dyn.methods=[...dyn.methods,...newMethods.map(x=>x.id)];
 dyn.points.push('Frecarea statică se adaptează până la pragul μsN; la alunecare folosim μkN.');
 dyn.points.push('Reacțiunea N se determină din proiecția perpendiculară pe suprafață, nu se presupune automat mg.');
 dyn.memorator.push('Pentru forța oblică: Fx=F cosα, Fy=F sinα; precizează convenția semnelor.');
 dyn.memorator.push('În ascensor, N=mg+maᵧ pentru Oy în sus; semnul accelerației contează.');
 dyn.memorator.push('Frecarea statică: |Ff,s|≤μsN; la alunecare |Ff,k|=μkN.');
 dyn.memorator.push('Mișcare circulară uniformă: ΣF_rad=m v²/R; nu adăuga forță centripetă separată.');
 d.dynamicsTestIds=newProblems.slice(0,12).map(x=>x.id);
})();

/* Exerciții individuale aferente metodelor de Dinamică din versiunea 3.0. */
(()=>{const d=window.FIZICA_DATE;const supplemental={
  "orizontal": [
    {
      "q": "Un corp de 3 kg alunecă pe orizontală. O forță de 18 N îl trage înainte; μk=0,2 și g=10. Află accelerația.",
      "hint": "N=mg; Ff=μkN.",
      "steps": [
        "N=3·10=30 N; Ff=0,2·30=6 N.",
        "a=(18−6)/3=4 m/s²."
      ],
      "answer": "4 m/s²."
    },
    {
      "q": "Un corp de 5 kg alunecă pe orizontală cu μk=0,1. Ce forță orizontală asigură mișcare uniformă, g=10?",
      "hint": "La mișcare uniformă, ΣFₓ=0.",
      "steps": [
        "N=50 N, Ff=0,1·50=5 N.",
        "F=Ff=5 N."
      ],
      "answer": "5 N."
    },
    {
      "q": "Un corp de 2 kg se deplasează pe orizontală cu F=14 N, a=4 m/s², g=10. Află coeficientul de frecare la alunecare.",
      "hint": "Din F−μkmg=ma.",
      "steps": [
        "μk=(F−ma)/(mg)=(14−8)/20.",
        "μk=0,3."
      ],
      "answer": "0,3."
    },
    {
      "q": "Un corp de 4 kg alunecă pe orizontală sub o forță de 12 N. Accelerația este 1 m/s²; g=10. Ce modul are frecarea?",
      "hint": "Newton: F−Ff=ma.",
      "steps": [
        "Ff=F−ma=12−4·1=8 N."
      ],
      "answer": "8 N."
    }
  ],
  "inclinat": [
    {
      "q": "Un corp coboară fără frecare pe un plan la 30° (g=10). Află a.",
      "hint": "Componenta paralelă: mg sinα.",
      "steps": [
        "a=g sin30°=10·0,5=5 m/s²."
      ],
      "answer": "5 m/s²."
    },
    {
      "q": "Pentru un corp de 4 kg pe plan la 60°, g=10, cât este N dacă nu există alte forțe normale?",
      "hint": "N=mg cosα.",
      "steps": [
        "N=4·10·cos60°=40·0,5=20 N."
      ],
      "answer": "20 N."
    },
    {
      "q": "Un corp alunecă în jos pe un plan la 30° cu μk=0,2; g=10, cos30°≈0,866. Află a.",
      "hint": "Axa Ox în jos: a=g(sinα−μk cosα).",
      "steps": [
        "a=10(0,5−0,2·0,866)=3,268 m/s²."
      ],
      "answer": "≈3,27 m/s² în jos pe plan."
    },
    {
      "q": "Un corp de 2 kg alunecă în jos pe un plan de 30°, cu μk=0,1; g=10, cos30°≈0,866. Cât este forța de frecare?",
      "hint": "Ff=μkmg cosα.",
      "steps": [
        "Ff=0,1·2·10·0,866≈1,732 N."
      ],
      "answer": "≈1,73 N, în sus pe plan."
    }
  ],
  "legate": [
    {
      "q": "Două corpuri de 2 kg și 4 kg sunt legate pe plan orizontal neted; o forță de 18 N trage corpul de 4 kg. Află a.",
      "hint": "Consideră sistemul total.",
      "steps": [
        "a=18/(2+4)=3 m/s²."
      ],
      "answer": "3 m/s²."
    },
    {
      "q": "În problema precedentă, află T în fir.",
      "hint": "T este singura forță orizontală asupra masei de 2 kg.",
      "steps": [
        "T=2·3=6 N."
      ],
      "answer": "6 N."
    },
    {
      "q": "În Atwood ideal m₁=2 kg, m₂=3 kg, g=10. Află accelerația.",
      "hint": "a=(m₂−m₁)g/(m₁+m₂).",
      "steps": [
        "a=(3−2)·10/5=2 m/s²."
      ],
      "answer": "2 m/s²."
    },
    {
      "q": "În Atwood ideal m₁=2 kg, m₂=3 kg, g=10. Află tensiunea.",
      "hint": "Pentru masa mai ușoară, T−m₁g=m₁a.",
      "steps": [
        "a=2 m/s².",
        "T=2(10+2)=24 N."
      ],
      "answer": "24 N."
    }
  ]
};d.mechanicsMethods.forEach(m=>{if(supplemental[m.id])m.practice=supplemental[m.id]});})();


// v3.3 – completează Energia și uniformizează notațiile didactice.
;(function(){
 const d=window.FIZICA_DATE;
 function clean(s){
   return s.replace(/Ff,s/g,'F_fs').replace(/Ff,k/g,'F_f')
     .replace(/μs/g,'μ_s').replace(/μk/g,'μ')
     .replace(/Ff/g,'F_f')
     .replace(/Mașina Atwood: două mase suspendate/g,'Două corpuri suspendate prin fir peste scripete ideal')
     .replace(/Mașina Atwood – accelerație/g,'Două mase peste scripete ideal – accelerația')
     .replace(/Tensiune în Atwood/g,'Tensiune în firul peste scripete ideal')
     .replace(/într-o mașină Atwood ideală/g,'într-un sistem cu scripete ideal')
     .replace(/Într-o mașină Atwood ideală/g,'Într-un sistem cu scripete ideal')
     .replace(/într-o mașină Atwood/g,'într-un sistem cu scripete ideal')
     .replace(/În Atwood ideal/g,'Într-un sistem cu scripete ideal,')
     .replace(/La Atwood ideal/g,'Într-un sistem cu scripete ideal,')
     .replace(/accelerația Atwood/g,'accelerația sistemului cu scripete ideal')
     .replace(/Atwood ideal/g,'sistemul cu scripete ideal')
     .replace(/mașină Atwood/g,'sistem cu scripete ideal');
 }
 function deep(x){
  if(Array.isArray(x)){for(let i=0;i<x.length;i++)x[i]=deep(x[i]);return x;}
  if(x&&typeof x==='object'){for(const k of Object.keys(x))x[k]=deep(x[k]);return x;}
  return typeof x==='string'?clean(x):x;
 }
 deep(d);
 // Precizează notarea statică chiar în enunțurile în care apare coeficientul.
 function defineStatic(obj,key){
  if(obj && typeof obj[key]==='string' && obj[key].includes('μ_s')){
   obj[key]='(μ_s este coeficientul de frecare statică.) '+obj[key];
  }
 }
 d.problems.forEach(p=>defineStatic(p,'question'));
 d.mechanicsMethods.forEach(m=>{(m.examples||[]).forEach(e=>defineStatic(e,'q'));(m.practice||[]).forEach(e=>defineStatic(e,'q'));});
 const newMethods=[{"id":"lucru-unghi","title":"Lucrul mecanic al unei forțe constante","topic":"Energie","level":"Fundamental","chapter":"mecanica","subchapter":"energie","guide":["Desenează deplasarea vectorială și forța; identifică unghiul θ dintre ele.","Aplică L_F=F·d·cosθ, unde d este modulul deplasării.","Verifică semnul: lucru pozitiv pentru cosθ>0, nul pentru θ=90°, negativ pentru cosθ<0."],"formula":"L_F=F·d·cosθ; 1 J=1 N·m","warning":"Nu înlocui unghiul dintre forță și deplasare cu unghiul dintre forță și verticală.","examples":[{"q":"Un cărucior se deplasează 8 m pe orizontală sub o forță de 25 N care face 60° cu deplasarea. Calculează lucrul forței.","steps":["Proiecția forței pe direcția deplasării este F_x=25 cos60°=12,5 N.","Lucrul mecanic este L_F=F_x·d=12,5·8=100 J."],"answer":"100 J","graph":"work_angle33"},{"q":"Un corp se deplasează 6 m la dreapta; asupra sa acționează o forță de 10 N la 120° față de deplasare. Calculează lucrul.","steps":["Unghiul relevant este θ=120°, cu cos120°=−1/2.","L_F=10·6·(−1/2)=−30 J; forța se opune parțial deplasării."],"answer":"−30 J","graph":"work_angle33"}],"practice":[{"q":"O forță de 12 N acționează în sensul deplasării pe 5 m. Ce lucru mecanic efectuează?","hint":"θ=0°, deci cosθ=1.","steps":["L=12·5=60 J."],"answer":"60 J"},{"q":"O forță de 40 N este perpendiculară pe o deplasare de 3 m. Calculează lucrul.","hint":"Ce valoare are cos90°?","steps":["L=40·3·0=0 J."],"answer":"0 J"},{"q":"Un corp se deplasează 4 m, iar o forță de 15 N este opusă deplasării. Află lucrul.","hint":"θ=180°, cosθ=−1.","steps":["L=15·4·(−1)=−60 J."],"answer":"−60 J"},{"q":"O forță de 30 N, înclinată la 60° față de deplasare, efectuează 90 J. Află deplasarea.","hint":"d=L/(F cosθ).","steps":["d=90/(30·0,5)=6 m."],"answer":"6 m"}],"diagram":"work_angle33"},{"id":"lucru-grafic","title":"Lucrul mecanic al forței variabile: aria de sub F(x)","topic":"Energie","level":"Mediu","chapter":"mecanica","subchapter":"energie","guide":["Reprezintă corect forța orientată pe direcția Ox în funcție de coordonata x.","Într-un grafic F_x(x), aria cu semn dintre curbă și axa Ox reprezintă lucrul mecanic.","Împarte figura în dreptunghiuri și triunghiuri; calculează separat ariile pozitive și negative."],"formula":"L=aria algebrică sub F_x(x); pentru un triunghi: L=F_max·d/2","warning":"Nu confunda aria graficului F(x), măsurată în jouli, cu panta sa, măsurată în N/m.","examples":[{"q":"Forța crește liniar de la 0 la 12 N pe intervalul x=0…5 m. Află lucrul mecanic.","steps":["Graficul este un triunghi cu baza 5 m și înălțimea 12 N.","L=(5·12)/2=30 J."],"answer":"30 J","graph":"force_x33"},{"q":"Pe primii 3 m forța este +8 N, apoi pe următorii 2 m este −3 N. Ce lucru total se efectuează?","steps":["Aria pozitivă: 8·3=24 J.","Aria negativă: (−3)·2=−6 J.","Lucrul total este 24−6=18 J."],"answer":"18 J"}],"practice":[{"q":"O forță constantă de 7 N acționează pe distanța de 9 m. Află aria graficului F(x).","hint":"Graficul este un dreptunghi.","steps":["L=7·9=63 J."],"answer":"63 J"},{"q":"Forța crește liniar de la 0 la 20 N pe 4 m. Află lucrul.","hint":"Aria triunghiului.","steps":["L=20·4/2=40 J."],"answer":"40 J"},{"q":"Forța scade liniar de la 10 N la 0 pe 6 m. Află lucrul.","hint":"Aria unui triunghi descrescător rămâne pozitivă.","steps":["L=10·6/2=30 J."],"answer":"30 J"},{"q":"O forță de −4 N acționează pe distanța de 5 m. Ce lucru mecanic efectuează?","hint":"Aria sub axa Ox are semn negativ.","steps":["L=−4·5=−20 J."],"answer":"−20 J"}],"diagram":"force_x33"},{"id":"teorema-energie-c","title":"Teorema variației energiei cinetice","topic":"Energie","level":"Fundamental","chapter":"mecanica","subchapter":"energie","guide":["Stabilește vitezele inițială și finală și masa corpului.","Calculează ΔE_c=mv_f²/2−mv_i²/2.","Echivalează variația cu lucrul mecanic al rezultantei tuturor forțelor: ΔE_c=L_rez."],"formula":"E_c=mv²/2; ΔE_c=L_rez; v_f²=v_i²+2L_rez/m","warning":"Lucrul rezultantei include și lucrul frecării; nu păstra doar forța motoare.","examples":[{"q":"Un corp de 3 kg își mărește viteza de la 2 la 6 m/s. Află lucrul rezultantei.","steps":["E_c,i=3·2²/2=6 J; E_c,f=3·6²/2=54 J.","L_rez=54−6=48 J."],"answer":"48 J"},{"q":"Asupra unui corp de 2 kg, inițial cu 3 m/s, rezultanta efectuează un lucru de 16 J. Află viteza finală.","steps":["E_c,i=2·9/2=9 J.","E_c,f=9+16=25 J.","Din 2v_f²/2=25 rezultă v_f=5 m/s."],"answer":"5 m/s"}],"practice":[{"q":"Un corp de 4 kg pornește din repaus și ajunge la 5 m/s. Află L_rez.","hint":"L_rez=mv²/2.","steps":["L_rez=4·25/2=50 J."],"answer":"50 J"},{"q":"Un corp de 2 kg încetinește de la 6 la 2 m/s. Află L_rez.","hint":"Calculează diferența energiilor cinetice.","steps":["L_rez=2(2²−6²)/2=−32 J."],"answer":"−32 J"},{"q":"Un corp de 1 kg are E_c=18 J. Ce viteză are?","hint":"v=√(2E_c/m).","steps":["v=√36=6 m/s."],"answer":"6 m/s"},{"q":"Un corp de 2 kg pornește din repaus; L_rez=49 J. Determină viteza.","hint":"mv²/2=49 J.","steps":["v=√(2·49/2)=7 m/s."],"answer":"7 m/s"}]},{"id":"potential-gravitational","title":"Energia potențială gravitațională și lucrul greutății","topic":"Energie","level":"Fundamental","chapter":"mecanica","subchapter":"energie","guide":["Alege nivelul de referință z=0 și notează înălțimile inițială și finală.","La g constant, E_p=mgz; diferența ΔE_p=mg(z_f−z_i).","Lucrul greutății este L_G=−ΔE_p=mg(z_i−z_f), indiferent de traiectorie."],"formula":"E_p=mgz; L_G=mg(z_i−z_f)=−ΔE_p","warning":"Energia potențială depinde de alegerea nivelului zero; variația sa nu depinde de această alegere.","examples":[{"q":"Un corp de 5 kg coboară de la 12 m la 7 m, pentru g=10 m/s². Află lucrul greutății.","steps":["Diferența de nivel este z_i−z_f=5 m.","L_G=5·10·5=250 J (pozitiv la coborâre)."],"answer":"250 J"},{"q":"Un corp de 2 kg este ridicat de la 1 m la 4 m; g=10 m/s². Află variația E_p și lucrul greutății.","steps":["ΔE_p=2·10·(4−1)=60 J.","Greutatea se opune ridicării: L_G=−60 J."],"answer":"ΔE_p=+60 J; L_G=−60 J"}],"practice":[{"q":"Un corp de 3 kg urcă cu 2 m, g=10. Află ΔE_p.","hint":"ΔE_p=mgΔh.","steps":["ΔE_p=3·10·2=60 J."],"answer":"60 J"},{"q":"Un corp de 1 kg coboară cu 6 m, g=10. Află lucrul greutății.","hint":"La coborâre lucrul greutății este pozitiv.","steps":["L_G=1·10·6=60 J."],"answer":"60 J"},{"q":"Un corp de 4 kg este ridicat cu 3 m, g=10. Află lucrul greutății.","hint":"Greutatea are sens opus deplasării.","steps":["L_G=−4·10·3=−120 J."],"answer":"−120 J"},{"q":"Corpul urcă de la 2 m la 5 m. Cu cât variază E_p pentru m=2 kg, g=10?","hint":"Contează doar Δh.","steps":["ΔE_p=2·10·3=60 J."],"answer":"60 J"}],"diagram":"energy_ramp33"},{"id":"energie-elastica","title":"Energia potențială elastică și lucrul forței elastice","topic":"Energie","level":"Mediu","chapter":"mecanica","subchapter":"energie","guide":["Măsoară deformarea x față de lungimea nedeformată a resortului.","Pentru resort ideal F_el=−kx; energia potențială elastică este E_p,el=kx²/2.","Lucrul forței elastice între două deformări este k(x_i²−x_f²)/2."],"formula":"E_p,el=kx²/2; L_el=k(x_i²−x_f²)/2","warning":"La dublarea deformării energia se înmulțește cu patru, nu cu doi.","examples":[{"q":"Un resort cu k=200 N/m este comprimat cu 0,10 m. Ce energie stochează?","steps":["Transformăm deformarea: 10 cm=0,10 m.","E_p,el=200·(0,10)²/2=1 J."],"answer":"1 J","graph":"spring_energy33"},{"q":"Un resort k=100 N/m revine de la deformarea x_i=0,20 m la x_f=0,10 m. Află lucrul forței elastice.","steps":["Energia inițială este 100·0,20²/2=2 J.","Energia finală este 100·0,10²/2=0,5 J.","Lucrul forței elastice este 2−0,5=1,5 J."],"answer":"1,5 J","graph":"spring_energy33"}],"practice":[{"q":"Un resort k=50 N/m se deformează cu 0,20 m. Află E_p,el.","hint":"E=kx²/2.","steps":["E=50·0,04/2=1 J."],"answer":"1 J"},{"q":"Un resort k=400 N/m se alungește 5 cm. Ce forță elastică are în modul?","hint":"Transformă 5 cm în 0,05 m.","steps":["F=kx=400·0,05=20 N."],"answer":"20 N"},{"q":"Ce energie stochează un resort k=80 N/m la deformarea 0,25 m?","hint":"E=kx²/2.","steps":["E=80·0,0625/2=2,5 J."],"answer":"2,5 J"},{"q":"Un resort își dublează deformarea. De câte ori crește energia potențială elastică?","hint":"Energia este proporțională cu pătratul deformării.","steps":["E(2x)/E(x)=4."],"answer":"De 4 ori."}],"diagram":"spring_energy33"},{"id":"conservare-em","title":"Conservarea energiei mecanice: transformări E_c ↔ E_p","topic":"Energie","level":"Mediu","chapter":"mecanica","subchapter":"energie","guide":["Alege două poziții, nivelul de referință și starea inițială și finală.","Verifică dacă lucrul forțelor neconservative este nul; numai atunci E_m,i=E_m,f.","Scrie mv_i²/2+mgz_i=mv_f²/2+mgz_f și rezolvă ecuația pentru necunoscută."],"formula":"E_m=E_c+E_p; E_m,i=E_m,f (dacă L_nc=0)","warning":"Nu presupune conservarea energiei mecanice când există frecare ce efectuează lucru nenul.","examples":[{"q":"Un corp pornește din repaus de la 20 m deasupra solului. Neglijând rezistența aerului și luând g=10, află viteza la nivelul solului.","steps":["Inițial E_c=0, E_p=mgh; la sol E_p=0.","mgh=mv²/2 ⇒ v=√(2·10·20)=20 m/s."],"answer":"20 m/s","graph":"energy_ramp33"},{"q":"Un corp este lansat vertical în sus cu 12 m/s. Până la ce înălțime maximă urcă? g=10, fără rezistența aerului.","steps":["În punctul cel mai înalt viteza se anulează, deci E_c,f=0.","mv₀²/2=mgΔh ⇒ Δh=12²/(2·10)=7,2 m."],"answer":"7,2 m"}],"practice":[{"q":"Un corp pleacă din repaus de la înălțimea 5 m și cade fără rezistența aerului (g=10). Află viteza la sol.","hint":"v=√(2gh).","steps":["v=√100=10 m/s."],"answer":"10 m/s"},{"q":"Un corp are 10 m/s în sus, fără frecare (g=10). Află creșterea maximă de înălțime.","hint":"v₀²/2=gΔh.","steps":["Δh=100/20=5 m."],"answer":"5 m"},{"q":"Pe un plan neted de înălțime 1,8 m, un corp pleacă din repaus. Află viteza la baza planului (g=10).","hint":"Forma planului nu influențează viteza în lipsa frecării.","steps":["v=√(2·10·1,8)=6 m/s."],"answer":"6 m/s"},{"q":"Un corp este aruncat vertical în sus cu 20 m/s. La ce înălțime are 10 m/s? g=10.","hint":"v₀²/2=v²/2+gh.","steps":["h=(400−100)/20=15 m."],"answer":"15 m"}],"diagram":"energy_ramp33"},{"id":"plan-energie","title":"Energia pe planul înclinat: lucru și diferență de nivel","topic":"Energie","level":"Mediu","chapter":"mecanica","subchapter":"energie","guide":["Desenează corpul pe suprafața planului și indică înălțimea h și lungimea parcursă d.","În absența frecării, folosește ΔE_c=mg(z_i−z_f), respectiv mgh=mv²/2 pentru pornire din repaus.","Dacă există frecare la alunecare, scade modulul lucrului acesteia μmg cosα·d."],"formula":"h=d sinα; L_G=mgd sinα; L_f=−μmgd cosα","warning":"Lucrul greutății depinde de diferența de nivel; lucrul frecării depinde de lungimea drumului.","examples":[{"q":"Un corp pornește din repaus de pe un plan înclinat neted, lung de 4 m și cu α=30°. Află viteza la bază (g=10).","steps":["Diferența de nivel: h=4 sin30°=2 m.","mgh=mv²/2 ⇒ v=√(40)=2√10≈6,32 m/s."],"answer":"≈6,32 m/s","graph":"energy_ramp33"},{"q":"Un corp de 2 kg coboară 5 m pe un plan cu α=30°, μ=0,2, g=10; cos30°≈0,866. Află variația energiei cinetice.","steps":["Lucrul greutății: L_G=2·10·5·0,5=50 J.","Normala: N=2·10·0,866≈17,32 N, deci L_f=−μNd≈−17,32 J.","ΔE_c=L_G+L_f≈50−17,32=32,68 J."],"answer":"≈32,68 J","graph":"energy_ramp33"}],"practice":[{"q":"Un corp de 1 kg coboară 10 m pe un plan neted cu α=30°, g=10. Află L_G.","hint":"L_G=mgd sinα.","steps":["L_G=1·10·10·0,5=50 J."],"answer":"50 J"},{"q":"Pe un plan neted de 6 m la 30° un corp pornește din repaus; g=10. Află v la bază.","hint":"h=6·0,5=3 m.","steps":["v=√(2·10·3)=√60≈7,75 m/s."],"answer":"≈7,75 m/s"},{"q":"Un corp de 2 kg alunecă 3 m pe plan la 60° cu μ=0,1, g=10, cos60°=0,5. Află L_f.","hint":"N=mg cosα; L_f=−μNd.","steps":["L_f=−0,1·2·10·0,5·3=−3 J."],"answer":"−3 J"},{"q":"Un corp de 4 kg coboară 2 m pe un plan la 30° (g=10). Cât este lucrul greutății?","hint":"L_G=mgd sinα.","steps":["L_G=4·10·2·0,5=40 J."],"answer":"40 J"}],"diagram":"energy_ramp33"},{"id":"energie-disipata","title":"Bilanț energetic cu frecare: variația energiei mecanice","topic":"Energie","level":"Avansat","chapter":"mecanica","subchapter":"energie","guide":["Stabilește în mod explicit sistemul și ceea ce numești energie mecanică E_m.","Calculează E_m,i și E_m,f din E_c+E_p.","Folosește ΔE_m=L_nc. Pentru frecarea la alunecare L_f<0, astfel E_disipată=−L_f>0."],"formula":"ΔE_m=L_nc; pentru frecare: ΔE_m=−E_disipată","warning":"Energia mecanică poate scădea fără încălcarea conservării energiei totale; energia disipată se transformă în energie internă.","examples":[{"q":"Un corp pornește cu E_c=100 J, alunecă orizontal și se oprește; nu există alt lucru mecanic. Află energia disipată.","steps":["Energia potențială gravitațională nu variază, deci ΔE_m=0−100=−100 J.","Pentru frecare, L_f=−100 J, iar energia disipată E_disipată=100 J."],"answer":"100 J","graph":"energy_bars33"},{"q":"Un corp coboară de la un nivel cu E_p=80 J și E_c=0. La baza planului are E_c=55 J. Află lucrul frecării.","steps":["Energia mecanică inițială E_m,i=80 J; finală E_m,f=55 J.","L_f=ΔE_m=55−80=−25 J.","Energia disipată este 25 J."],"answer":"L_f=−25 J; E_disipată=25 J","graph":"energy_bars33"}],"practice":[{"q":"Un corp coboară cu E_m,i=60 J, iar E_m,f=45 J. Află lucrul frecării.","hint":"ΔE_m=L_f.","steps":["L_f=45−60=−15 J."],"answer":"−15 J"},{"q":"Pe orizontală, E_c scade de la 25 J la 4 J doar prin frecare. Află energia disipată.","hint":"E_disipată=−ΔE_m.","steps":["E_disipată=25−4=21 J."],"answer":"21 J"},{"q":"Un corp are inițial E_m=200 J și pierde 30 J prin frecare. Cât este E_m finală?","hint":"E_m,f=E_m,i−E_disipată.","steps":["E_m,f=200−30=170 J."],"answer":"170 J"},{"q":"Un corp coboară 4 m cu o frecare de 3 N opusă deplasării. Care este L_f și E_disipată?","hint":"L_f=−F_f·d.","steps":["L_f=−3·4=−12 J; E_disipată=12 J."],"answer":"−12 J; 12 J"}],"diagram":"energy_bars33"},{"id":"franare-energetica","title":"Frânarea și distanța de oprire prin metoda energiei","topic":"Energie","level":"Mediu","chapter":"mecanica","subchapter":"energie","guide":["Desenează direcția mișcării și sensul forței de frânare sau de frecare.","Pe o suprafață orizontală, scrie 0−mv₀²/2=−F_f d (fără alte lucruri).","Pentru frecare la alunecare cu μ constant, înlocuiește F_f=μmg și obține d=v₀²/(2μg)."],"formula":"F_f=μmg; d_opr=v₀²/(2μg); L_f=−F_fd","warning":"Distanța de frânare nu include distanța parcursă în timpul reacției șoferului; aceasta se adaugă separat.","examples":[{"q":"Un corp alunecă pe orizontală cu 12 m/s, μ=0,3 și g=10. Calculează distanța până la oprire.","steps":["Frecarea realizează un lucru negativ egal cu −mv₀²/2.","d=v₀²/(2μg)=144/(2·0,3·10)=24 m."],"answer":"24 m","graph":"braking_ener33"},{"q":"Un automobil de 1000 kg circulă cu 20 m/s. O forță de frânare constantă de 5000 N îl oprește. Ce drum parcurge?","steps":["Energia cinetică inițială este 1000·20²/2=200000 J.","Lucrul frânării este −5000d, deci 5000d=200000.","Rezultă d=40 m."],"answer":"40 m","graph":"braking_ener33"}],"practice":[{"q":"Un corp alunecă cu 10 m/s pe orizontală, μ=0,2, g=10. Află d_opr.","hint":"d=v²/(2μg).","steps":["d=100/4=25 m."],"answer":"25 m"},{"q":"Un corp alunecă cu 6 m/s, μ=0,3, g=10. Află distanța de oprire.","hint":"Folosește energia cinetică și lucrul frecării.","steps":["d=36/6=6 m."],"answer":"6 m"},{"q":"Un corp cu m=2 kg, v₀=5 m/s este oprit printr-o forță constantă de 5 N. Află d.","hint":"F_fd=mv₀²/2.","steps":["d=(2·25/2)/5=5 m."],"answer":"5 m"},{"q":"Un automobil are v=15 m/s și d_frânare=45 m. Află modulul decelerației constante.","hint":"v²=2|a|d.","steps":["|a|=225/90=2,5 m/s²."],"answer":"2,5 m/s²"}],"diagram":"braking_ener33"},{"id":"putere-momentana","title":"Puterea mecanică instantanee: forță și viteză","topic":"Energie","level":"Mediu","chapter":"mecanica","subchapter":"energie","guide":["Alege puterea medie P_med=L/Δt sau puterea instantanee când cunoști forța și viteza.","Pentru forță și viteză înclinate cu θ, calculează P=Fv cosθ.","Verifică unitatea: 1 W = 1 J/s; pentru viteza constantă puterea necesară egalează lucrul rezistențelor pe unitatea de timp."],"formula":"P=Fv cosθ; P_med=L/Δt","warning":"Dacă forța este perpendiculară pe viteză, puterea sa este nulă, chiar dacă modulul forței este nenul.","examples":[{"q":"Un vehicul se deplasează uniform cu 15 m/s, iar forța de tracțiune este 800 N în sensul vitezei. Calculează puterea.","steps":["Forța este paralelă cu viteza: cosθ=1.","P=Fv=800·15=12000 W=12 kW."],"answer":"12 kW","graph":"power_force33"},{"q":"O forță de 100 N acționează la 60° față de viteza de 4 m/s. Află puterea instantanee.","steps":["Componenta pe direcția vitezei este 100 cos60°=50 N.","P=50·4=200 W."],"answer":"200 W","graph":"work_angle33"}],"practice":[{"q":"Un corp are v=8 m/s și este tras în direcția mișcării cu 40 N. Află P.","hint":"P=Fv.","steps":["P=40·8=320 W."],"answer":"320 W"},{"q":"Un motor efectuează un lucru de 900 J în 3 s. Află puterea medie.","hint":"P_med=L/Δt.","steps":["P_med=900/3=300 W."],"answer":"300 W"},{"q":"Un corp se deplasează cu 5 m/s, iar asupra lui acționează o forță de 20 N perpendiculară pe viteză. Află puterea acestei forțe.","hint":"cos90°=0.","steps":["P=20·5·0=0 W."],"answer":"0 W"},{"q":"Un vehicul are P=18 kW la v=10 m/s; tracțiunea este în sensul mișcării. Află F.","hint":"F=P/v; 18 kW=18000 W.","steps":["F=18000/10=1800 N."],"answer":"1800 N"}],"diagram":"power_force33"}];
 const newProblems=[{"id":"EN01","title":"Lucrul unei forțe oblice","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"question":"O forță de 30 N acționează la 60° față de deplasarea de 4 m. Lucrul forței este:","options":["30 J","60 J","90 J","120 J"],"correct":1,"steps":["L=Fd cos60°=30·4·0,5=60 J."],"mistake":"Nu lua cos60° egal cu 1.","method":"lucru-unghi","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN02","title":"Lucru mecanic rezistent","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"question":"Un corp se deplasează 3 m spre dreapta; o forță de 8 N este orientată spre stânga. Lucrul mecanic este:","options":["−24 J","0 J","+24 J","+8 J"],"correct":0,"steps":["θ=180°, deci cosθ=−1.","L=8·3·(−1)=−24 J."],"mistake":"Lucrul mecanic este algebric: forța opusă mișcării efectuează lucru negativ.","method":"lucru-unghi","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN03","title":"Aria triunghiului sub F(x)","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Mediu","goals":["bac","poli","atm","pompieri"],"question":"Forța variază liniar cu deplasarea de la 0 la 10 N pe intervalul 0–6 m. Lucrul mecanic este:","options":["60 J","15 J","30 J","10 J"],"correct":2,"steps":["Graficul F(x) este un triunghi cu bază 6 m și înălțime 10 N.","L=6·10/2=30 J."],"mistake":"Nu confunda aria triunghiului cu aria dreptunghiului.","method":"lucru-grafic","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN04","title":"Teorema variației energiei cinetice","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"question":"Un corp de 2 kg își mărește viteza de la 3 la 5 m/s. Lucrul rezultantei este:","options":["8 J","16 J","25 J","34 J"],"correct":1,"steps":["ΔE_c=2(5²−3²)/2=25−9=16 J.","Prin teorema variației energiei cinetice L_rez=16 J."],"mistake":"Se folosesc pătratele vitezelor, nu diferența vitezelor.","method":"teorema-energie-c","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN05","title":"Lucrul greutății la ridicare","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"question":"Un corp de 3 kg este ridicat cu 2 m (g=10 m/s²). Lucrul mecanic al greutății este:","options":["60 J","−60 J","30 J","0 J"],"correct":1,"steps":["Greutatea este vertical în jos, iar deplasarea vertical în sus.","L_G=−mgΔh=−3·10·2=−60 J."],"mistake":"Nu confunda lucrul greutății cu lucrul forței care ridică.","method":"potential-gravitational","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN06","title":"Deformare elastică","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Mediu","goals":["bac","poli","atm","pompieri"],"question":"Un resort ideal cu k=200 N/m este comprimat cu 10 cm. Energia potențială elastică este:","options":["0,1 J","1 J","10 J","20 J"],"correct":1,"steps":["10 cm=0,10 m.","E_p,el=kx²/2=200·(0,10)²/2=1 J."],"mistake":"Deformarea se exprimă în metri și se ridică la pătrat.","method":"energie-elastica","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN07","title":"Viteză la cădere liberă","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"question":"Un corp este lăsat din repaus de la h=20 m. Fără rezistența aerului și pentru g=10 m/s², viteza la sol este:","options":["10 m/s","14 m/s","20 m/s","40 m/s"],"correct":2,"steps":["mgh=mv²/2.","v=√(2gh)=√(400)=20 m/s."],"mistake":"Nu folosi v=gh; unitățile nu corespund.","method":"conservare-em","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN08","title":"Înălțimea planului înclinat","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Mediu","goals":["bac","poli","atm","pompieri"],"question":"Un corp alunecă fără frecare pe un plan de lungime d=8 m, înclinat la 30°. Diferența de nivel este:","options":["2 m","4 m","6 m","8 m"],"correct":1,"steps":["h=d sin30°=8·0,5=4 m."],"mistake":"Înălțimea nu este egală cu lungimea planului.","method":"plan-energie","hint":"Identifică principiul fizic și exprimă mărimile în SI.","diagram":"energy_ramp33"},{"id":"EN09","title":"Lucrul frecării pe plan","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Mediu","goals":["bac","poli","atm","pompieri"],"question":"Un corp de 2 kg alunecă 5 m pe un plan înclinat la 60°, cu μ=0,2, g=10 m/s² și cos60°=0,5. Lucrul frecării este:","options":["−10 J","+10 J","−20 J","−5 J"],"correct":0,"steps":["N=mg cos60°=2·10·0,5=10 N.","F_f=μN=0,2·10=2 N.","L_f=−F_fd=−2·5=−10 J."],"mistake":"Frecarea se opune alunecării, deci lucrul ei este negativ.","method":"plan-energie","hint":"Identifică principiul fizic și exprimă mărimile în SI.","diagram":"energy_ramp33"},{"id":"EN10","title":"Energia disipată","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Mediu","goals":["bac","poli","atm","pompieri"],"question":"Un corp are energia mecanică inițială 90 J și energia finală 65 J. Pierderea se datorează doar frecării. Energia disipată este:","options":["−25 J","25 J","155 J","0 J"],"correct":1,"steps":["ΔE_m=65−90=−25 J.","E_disipată=−ΔE_m=25 J."],"mistake":"Energia disipată se raportează ca mărime pozitivă.","method":"energie-disipata","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN11","title":"Distanța de frânare","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Mediu","goals":["bac","poli","atm","pompieri"],"question":"Un corp alunecă pe orizontală cu v₀=10 m/s. Coeficientul de frecare la alunecare este μ=0,25 și g=10 m/s². Drumul de oprire este:","options":["10 m","15 m","20 m","40 m"],"correct":2,"steps":["Energia cinetică inițială se transformă în energie internă prin frecare.","d=v₀²/(2μg)=100/(2·0,25·10)=20 m."],"mistake":"Distanța este proporțională cu pătratul vitezei.","method":"franare-energetica","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN12","title":"Puterea la viteză constantă","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"question":"Un motor exercită o forță de tracțiune de 500 N în direcția vitezei de 12 m/s. Puterea mecanică este:","options":["600 W","1200 W","6 kW","60 kW"],"correct":2,"steps":["P=Fv=500·12=6000 W=6 kW."],"mistake":"Convertește W în kW împărțind la 1000.","method":"putere-momentana","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN13","title":"Randamentul unei mașini","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"question":"Un dispozitiv absoarbe 800 J și furnizează 600 J lucru util. Randamentul este:","options":["60%","75%","80%","125%"],"correct":1,"steps":["η=L_util/E_absorbită=600/800=0,75.","η=75%."],"mistake":"Energia utilă trebuie pusă la numărător.","method":"putere","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN14","title":"Putere de ridicare","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Mediu","goals":["bac","poli","atm","pompieri"],"question":"Un troliu ridică uniform un corp de 20 kg pe înălțimea de 5 m în 10 s; g=10 m/s². Puterea utilă este:","options":["50 W","100 W","200 W","1000 W"],"correct":1,"steps":["L_util=mgh=20·10·5=1000 J.","P_util=1000/10=100 W."],"mistake":"Se cere puterea, nu lucrul mecanic.","method":"putere","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN15","title":"Energie potențială elastică comparată","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Mediu","goals":["bac","poli","atm","pompieri"],"question":"Dacă un resort ideal este comprimat de două ori mai mult, energia potențială elastică devine:","options":["de 2 ori mai mare","de 4 ori mai mare","de 2 ori mai mică","neschimbată"],"correct":1,"steps":["E_p,el=kx²/2.","E(2x)/E(x)=(2x)²/x²=4."],"mistake":"Dependența este pătratică, nu liniară.","method":"energie-elastica","hint":"Identifică principiul fizic și exprimă mărimile în SI."},{"id":"EN16","title":"Viteză după pierdere energetică","topic":"Mecanică","chapter":"mecanica","subchapter":"energie","level":"Avansat","goals":["bac","poli","atm","pompieri"],"question":"Un corp de 2 kg pornește din repaus la înălțimea de 5 m, apoi ajunge la sol după ce pierde 20 J prin frecare (g=10). Viteza finală este:","options":["2√5 m/s","4√10 m/s","4√5 m/s","10 m/s"],"correct":2,"steps":["Inițial E_m=mgh=2·10·5=100 J.","Energia cinetică la sol este 100−20=80 J.","mv²/2=80 ⇒ v²=80 ⇒ v=4√5≈8,94 m/s."],"mistake":"Nu aplica mgh=mv²/2 când există pierderi prin frecare.","method":"energie-disipata","hint":"Identifică principiul fizic și exprimă mărimile în SI."}];
 d.mechanicsMethods.push(...newMethods);
 d.problems.push(...newProblems);
 d.energyTestIds=["EN01","EN02","EN03","EN04","EN05","EN06","EN07","EN08","EN09","EN10","EN11","EN12"];
 d.version='3.3.0';
 const energie=d.chapters.find(c=>c.id==='mecanica').subchapters.find(s=>s.id==='energie');
 energie.methods.push(...newMethods.map(m=>m.id));
 energie.points.push('Lucrul forței poate fi pozitiv, nul sau negativ; în diagrama Fₓ(x), lucrul este aria algebrică.',
  'Pentru o forță de frecare la alunecare folosim F_f=μN, iar L_f=−F_f d când frecarea este opusă deplasării.');
 energie.formula += '; E_p,el=kx²/2; ΔE_m=L_nc; P=Fv cosθ';
 energie.memorator.push('Teorema variației energiei cinetice: ΔE_c=L_rez (suma lucrurilor tuturor forțelor).',
  'La resortul ideal E_p,el=kx²/2; energia depinde de pătratul deformării.',
  'Lucrul frecării la alunecare este negativ, iar energia disipată este pozitivă.',
  'La frânare pe orizontală: d=v₀²/(2μg), numai dacă forța de frecare la alunecare este singura forță ce efectuează lucru nenul.',
  'Puterea instantanee: P=Fv cosθ; randamentul: η=P_util/P_absorbită.');
 const dyn=d.chapters.find(c=>c.id==='mecanica').subchapters.find(s=>s.id==='dinamica');
 dyn.points.push('Notație: μ și F_f reprezintă coeficientul și forța de frecare la alunecare. Pentru frecarea statică utilizăm μ_s și F_fs, definite explicit, cu indice s.');
 dyn.memorator.push('Pentru două corpuri suspendate de un fir inextensibil trecut peste un scripete ideal, formulele rezultă din legea a II-a Newton aplicată fiecărui corp.');
 for(const m of d.mechanicsMethods){if({"energie":[{"q":"Un corp de 2 kg cade 3 m din repaus, g=10 și fără rezistența aerului. Află E_c chiar înainte de impact.","hint":"mgh=E_c.","steps":["E_c=2·10·3=60 J."],"answer":"60 J"},{"q":"Un corp de 1 kg își reduce viteza de la 8 la 4 m/s. Cât este L_rez?","hint":"ΔE_c=m(v_f²−v_i²)/2.","steps":["L_rez=(16−64)/2=−24 J."],"answer":"−24 J"},{"q":"Un corp are E_m,i=120 J, E_m,f=90 J. Află energia disipată prin frecare.","hint":"E_disipată=E_m,i−E_m,f.","steps":["E_disipată=120−90=30 J."],"answer":"30 J"},{"q":"Un corp cade fără frecare de la înălțimea 1,25 m. Calculează viteza la bază (g=10).","hint":"v²=2gh.","steps":["v=√25=5 m/s."],"answer":"5 m/s"}],"putere":[{"q":"Un troliu ridică uniform un corp de 30 kg cu 2 m în 5 s; g=10. Află puterea utilă.","hint":"P_util=mgh/t.","steps":["P_util=30·10·2/5=120 W."],"answer":"120 W"},{"q":"Un motor primește 2000 W și livrează mecanic 1500 W. Află randamentul.","hint":"η=P_util/P_abs.","steps":["η=1500/2000=0,75=75%."],"answer":"75%"},{"q":"Un dispozitiv are randament 80% și primește 500 J. Cât lucru util produce?","hint":"E_util=ηE_absorbită.","steps":["E_util=0,8·500=400 J."],"answer":"400 J"},{"q":"Un motor livrează 400 W utili, cu randament 50%. Ce putere absoarbe?","hint":"P_abs=P_util/η.","steps":["P_abs=400/0,5=800 W."],"answer":"800 W"}]}[m.id])m.practice={"energie":[{"q":"Un corp de 2 kg cade 3 m din repaus, g=10 și fără rezistența aerului. Află E_c chiar înainte de impact.","hint":"mgh=E_c.","steps":["E_c=2·10·3=60 J."],"answer":"60 J"},{"q":"Un corp de 1 kg își reduce viteza de la 8 la 4 m/s. Cât este L_rez?","hint":"ΔE_c=m(v_f²−v_i²)/2.","steps":["L_rez=(16−64)/2=−24 J."],"answer":"−24 J"},{"q":"Un corp are E_m,i=120 J, E_m,f=90 J. Află energia disipată prin frecare.","hint":"E_disipată=E_m,i−E_m,f.","steps":["E_disipată=120−90=30 J."],"answer":"30 J"},{"q":"Un corp cade fără frecare de la înălțimea 1,25 m. Calculează viteza la bază (g=10).","hint":"v²=2gh.","steps":["v=√25=5 m/s."],"answer":"5 m/s"}],"putere":[{"q":"Un troliu ridică uniform un corp de 30 kg cu 2 m în 5 s; g=10. Află puterea utilă.","hint":"P_util=mgh/t.","steps":["P_util=30·10·2/5=120 W."],"answer":"120 W"},{"q":"Un motor primește 2000 W și livrează mecanic 1500 W. Află randamentul.","hint":"η=P_util/P_abs.","steps":["η=1500/2000=0,75=75%."],"answer":"75%"},{"q":"Un dispozitiv are randament 80% și primește 500 J. Cât lucru util produce?","hint":"E_util=ηE_absorbită.","steps":["E_util=0,8·500=400 J."],"answer":"400 J"},{"q":"Un motor livrează 400 W utili, cu randament 50%. Ce putere absoarbe?","hint":"P_abs=P_util/η.","steps":["P_abs=400/0,5=800 W."],"answer":"800 W"}]}[m.id];}
 // Figura se vede și în banca de probleme sau la grilele referitoare la scripete.
 for(const p of d.problems){if(p.method==='atwood-extins'||p.title.includes('scripete ideal'))p.diagram='atwood32';}
})();


// v3.4 – Impuls și ciocniri + convenția de notații pentru energiile mecanice.
;(function(){
 const d=window.FIZICA_DATE;
 // E este ENERGIA MECANICĂ (nu E_m). Pentru energia potențială: E_p, E_pg, E_pe.
 function uniform(s){return s.replace(/E_p,el/g,'E_pe').replace(/Eₚ,ₑₗ/g,'E_pe').replace(/E_m,([if])/g,'E_$1').replace(/E_m/g,'E').replace(/Eₘ,([if])/g,'E_$1').replace(/Eₘ/g,'E');}
 function deep(x){if(Array.isArray(x)){for(let i=0;i<x.length;i++)x[i]=deep(x[i]);return x;}if(x&&typeof x==='object'){for(const k of Object.keys(x))x[k]=deep(x[k]);return x;}return typeof x==='string'?uniform(x):x;}
 deep(d);
 // În relațiile ce folosesc explicit nivelul în câmp gravitațional, precizăm E_pg.
 function grav(s){return s.replace(/E_p(?=\s*=\s*mg)/g,'E_pg').replace(/ΔE_p(?=\s*=\s*mg)/g,'ΔE_pg').replace(/E_p(?=\s+și lucrul greutății)/g,'E_pg');}
 const energy=d.chapters.find(c=>c.id==='mecanica').subchapters.find(s=>s.id==='energie');
 energy.points=energy.points.map(grav);energy.formula=grav(energy.formula);energy.memorator=energy.memorator.map(grav);
 energy.formula=energy.formula.replace(/E_p(?=\s*=\s*mg)/g,'E_pg');
 energy.points.unshift('Notații folosite: E = energia mecanică, E_p = energia potențială, E_pg = energia potențială gravitațională, E_pe = energia potențială elastică; E = E_c + E_p.');
 for(const m of d.mechanicsMethods.filter(x=>x.subchapter==='energie')){
   for(const k of ['formula','warning'])m[k]=grav(m[k]);
   m.guide=m.guide.map(grav);
   for(const e of [...m.examples,...(m.practice||[])]){if(e.q)e.q=grav(e.q);if(e.hint)e.hint=grav(e.hint);if(e.answer)e.answer=grav(e.answer);e.steps=e.steps.map(grav);}
 }
 const gravMethod=d.mechanicsMethods.find(m=>m.id==='potential-gravitational');
 if(gravMethod){gravMethod.formula=gravMethod.formula.replace(/E_p(?![a-z])/g,'E_pg');gravMethod.guide=gravMethod.guide.map(x=>x.replace(/E_p(?![a-z])/g,'E_pg'));gravMethod.examples.forEach(e=>{e.q=e.q.replace(/E_p(?![a-z])/g,'E_pg');e.answer=e.answer.replace(/E_p(?![a-z])/g,'E_pg');e.steps=e.steps.map(s=>s.replace(/E_p(?![a-z])/g,'E_pg'));});gravMethod.practice.forEach(e=>{e.q=e.q.replace(/E_p(?![a-z])/g,'E_pg');e.hint=e.hint.replace(/E_p(?![a-z])/g,'E_pg');e.answer=e.answer.replace(/E_p(?![a-z])/g,'E_pg');e.steps=e.steps.map(s=>s.replace(/E_p(?![a-z])/g,'E_pg'));});}
 const elMethod=d.mechanicsMethods.find(m=>m.id==='energie-elastica');
 if(elMethod){elMethod.formula=elMethod.formula.replace(/E_p(?![a-z])/g,'E_pe');elMethod.guide=elMethod.guide.map(x=>x.replace(/E_p(?![a-z])/g,'E_pe'));elMethod.examples.forEach(e=>{e.q=e.q.replace(/E_p(?![a-z])/g,'E_pe');e.answer=e.answer.replace(/E_p(?![a-z])/g,'E_pe');e.steps=e.steps.map(x=>x.replace(/E_p(?![a-z])/g,'E_pe'));});}
 // În exercițiile despre resort, E fără indice ar însemna energia mecanică, nu energia elastică.
 const spring=d.mechanicsMethods.find(m=>m.id==='energie-elastica');
 if(spring){for(const e of spring.practice){e.hint=e.hint.replace(/E=/g,'E_pe=');e.steps=e.steps.map(st=>st.replace(/E=/g,'E_pe='));}}
 // Specificăm forma gravitațională pentru toate energiile potențiale explicit gravitaționale.
 const cons=d.mechanicsMethods.find(m=>m.id==='conservare-em');
 if(cons){for(const e of cons.examples){e.steps=e.steps.map(st=>st.replace(/la sol E_p=0/g,'la sol E_pg=0'));}}
 const dissip=d.mechanicsMethods.find(m=>m.id==='energie-disipata');
 if(dissip){for(const e of [...dissip.examples,...dissip.practice]){e.q=e.q.replace(/de la un nivel cu E_p=/g,'de la un nivel cu E_pg=');}}
 const energyLesson=d.lessons.find(l=>l.id==='ix-energie');if(energyLesson){energyLesson.formula=energyLesson.formula.replace(/Eₚ(?=\s*=\s*mgh)/g,'E_pg');energyLesson.points.unshift('Energia mecanică se notează E; energia potențială E_p, cu formele E_pg (gravitațională) și E_pe (elastică).');}
 const imp=d.chapters.find(c=>c.id==='mecanica').subchapters.find(s=>s.id==='impuls');
 imp.points.push('Forța medie rezultantă se obține din Δp/Δt. Aria algebrică a graficului Fₓ(t) reprezintă Δpₓ.', 'În ciocnirile perfect inelastice se conservă impulsul total al sistemului izolat, nu și energia cinetică.', 'În ciocnirile perfect elastice se conservă atât impulsul total, cât și energia cinetică totală.', 'Pentru probleme în plan aplicăm conservarea impulsului separat pe Ox și Oy.');
 imp.formula+='; F_med=Δp/Δt; E_c=mv²/2; E_d=E_c,i−E_c,f';
 imp.memorator.push('Impulsul este vectorial: p⃗=m v⃗; pₓ=mvₓ, pᵧ=mvᵧ.', 'Ciocnire perfect inelastică: v=(m₁u₁+m₂u₂)/(m₁+m₂).', 'Ciocnire frontală elastică: conservăm impulsul și energia cinetică totală.', 'Pentru pendulul balistic: impulsul la impact, apoi energia mecanică în urcare.');
 const original=d.mechanicsMethods.find(m=>m.id==='impuls');
 if(original&&!original.practice)original.practice=[{"q":"Un corp de 0,5 kg cu +6 m/s ricoșează cu −2 m/s. Află Δp.","hint":"Δp=m(v_f−v_i).","steps":["Δp=0,5(−2−6)=−4 kg·m/s."],"answer":"−4 kg·m/s"},{"q":"Două corpuri identice, unul cu +10 m/s și unul în repaus, se cuplează. Află viteza comună.","hint":"Conservă impulsul total.","steps":["v=10/2=5 m/s."],"answer":"5 m/s"},{"q":"Un corp de 2 kg cu +3 m/s se cuplează cu altul de 1 kg cu v=−3 m/s. Află viteza comună.","hint":"Adună impulsurile algebric.","steps":["v=(2·3+1·(−3))/3=1 m/s."],"answer":"1 m/s"},{"q":"Un corp de 0,2 kg cu +10 m/s ricoșează cu −10 m/s. Află modulul variației impulsului.","hint":"Ține cont de sens.","steps":["Δp=0,2(−10−10)=−4 kg·m/s; |Δp|=4 N·s."],"answer":"4 N·s"}];
 const nextMethods=[{"id":"impuls-vectorial","title":"Impulsul mecanic: modul, sens și proiecții","topic":"Impuls","level":"Fundamental","chapter":"mecanica","subchapter":"impuls","guide":["Alege axele și stabilește componentele algebrice ale vitezei.","Calculează vectorul impuls mecanic p⃗=m·v⃗, pe fiecare axă: pₓ=mvₓ, pᵧ=mvᵧ.","La final, determină modulul p=√(pₓ²+pᵧ²) și unitatea kg·m/s (echivalent N·s)."],"formula":"p⃗=m·v⃗; pₓ=mvₓ; pᵧ=mvᵧ; p=√(pₓ²+pᵧ²)","warning":"Impulsul mecanic este vector; viteza cu semn minus înseamnă impuls în sens negativ, nu impuls negativ în modul.","examples":[{"q":"Un corp de 2 kg se deplasează cu componentele vₓ=3 m/s, vᵧ=4 m/s. Determină proiecțiile și modulul impulsului.","steps":["pₓ=2·3=6 kg·m/s și pᵧ=2·4=8 kg·m/s.","p=√(6²+8²)=10 kg·m/s."],"answer":"pₓ=6; pᵧ=8; p=10 kg·m/s","graph":"vector_p34"},{"q":"Un obiect de 0,5 kg are viteza de −12 m/s pe Ox. Calculează impulsul algebric și modulul lui.","steps":["pₓ=mvₓ=0,5·(−12)=−6 kg·m/s.","Modulul impulsului este |pₓ|=6 kg·m/s."],"answer":"pₓ=−6 kg·m/s; |p|=6 kg·m/s"}],"practice":[{"q":"Un corp de 4 kg are viteza +3 m/s pe Ox. Determină pₓ.","hint":"pₓ=mvₓ.","steps":["pₓ=4·3=12 kg·m/s."],"answer":"12 kg·m/s"},{"q":"Un corp de 3 kg se deplasează spre stânga cu 2 m/s, sensul pozitiv fiind spre dreapta. Află pₓ.","hint":"Viteza algebrică este −2 m/s.","steps":["pₓ=3·(−2)=−6 kg·m/s."],"answer":"−6 kg·m/s"},{"q":"Un corp de 2 kg are vₓ=−3 m/s și vᵧ=4 m/s. Determină modulul impulsului.","hint":"Calculează mai întâi viteza: √(3²+4²).","steps":["v=5 m/s, deci p=2·5=10 kg·m/s."],"answer":"10 kg·m/s"},{"q":"Două corpuri au p₁=8 kg·m/s și p₂=−5 kg·m/s pe aceeași axă. Află impulsul sistemului.","hint":"Adună algebric proiecțiile.","steps":["p_sistem=8−5=3 kg·m/s."],"answer":"3 kg·m/s"}],"diagram":"vector_p34"},{"id":"impuls-forta-medie","title":"Teorema variației impulsului și forța medie","topic":"Impuls","level":"Fundamental","chapter":"mecanica","subchapter":"impuls","guide":["Precizează sensul pozitiv al axei și vitezele algebrice dinainte și după interacțiune.","Aplică Δp=m(v_f−v_i). Pentru un interval Δt, F_med=Δp/Δt.","Interpretarea semnului: dacă F_med este negativă, forța medie este în sens opus axei pozitive."],"formula":"Δp=p_f−p_i=F_med·Δt; F_med=m(v_f−v_i)/Δt","warning":"La ricoșeu, viteza după impact își schimbă semnul; folosește vitezele algebrice, nu doar modulele.","examples":[{"q":"O minge de 0,15 kg lovește un perete cu +12 m/s și revine cu −8 m/s în 0,05 s. Află forța medie a peretelui.","steps":["Δp=0,15(−8−12)=−3 N·s.","F_med=−3/0,05=−60 N; modulul este 60 N."],"answer":"−60 N (modul 60 N)","graph":"collision34"},{"q":"Un corp de 0,4 kg își schimbă viteza de la +3 la −2 m/s în 0,1 s. Determină forța medie rezultantă.","steps":["Δp=0,4(−2−3)=−2 N·s.","F_med=−2/0,1=−20 N."],"answer":"−20 N"}],"practice":[{"q":"Un corp de 2 kg își schimbă viteza de la 1 la 6 m/s în 2 s. Află forța medie.","hint":"Δp=mΔv.","steps":["Δp=2·5=10 N·s; F_med=10/2=5 N."],"answer":"5 N"},{"q":"O minge de 0,2 kg vine cu +5 m/s și ricoșează cu −5 m/s. Determină Δp.","hint":"Ai grijă la semnul vitezei finale.","steps":["Δp=0,2(−5−5)=−2 N·s."],"answer":"−2 N·s"},{"q":"O forță medie de 30 N acționează 0,2 s asupra unui corp. Care este variația impulsului?","hint":"Δp=F_medΔt.","steps":["Δp=30·0,2=6 N·s."],"answer":"6 N·s"},{"q":"Un corp de 1 kg cu v_i=+4 m/s este oprit în 0,5 s. Află F_med.","hint":"v_f=0.","steps":["F_med=1(0−4)/0,5=−8 N."],"answer":"−8 N"}],"diagram":"collision34"},{"id":"impuls-grafic","title":"Impulsul unei forțe variabile: aria graficului F(t)","topic":"Impuls","level":"Mediu","chapter":"mecanica","subchapter":"impuls","guide":["Pe axa orizontală este timpul t (s), pe verticală componenta forței Fₓ (N).","Aria algebrică dintre grafic și axa timpului este impulsul forței, egal cu Δpₓ.","Pentru segmente orizontale folosește aria dreptunghiului, iar pentru rampe liniare aria triunghiului sau trapezului."],"formula":"Δpₓ=Jₓ=∫Fₓ dt; pentru un triunghi Jₓ=F_max·Δt/2","warning":"Aria sub axa timpului are semn negativ. Nu confunda graficul F(t) cu graficul F(x), care dă lucru mecanic.","examples":[{"q":"Forța crește liniar de la 0 la 80 N și revine la 0 în total 0,2 s, formând un triunghi F(t). Află Δp.","steps":["Aria triunghiului este F_max·Δt/2.","Δp=80·0,2/2=8 N·s."],"answer":"8 N·s","graph":"force_time34"},{"q":"O forță de −30 N acționează constant din t=0,1 s până în t=0,4 s. Află impulsul forței.","steps":["Durata este Δt=0,4−0,1=0,3 s.","Δp=FΔt=(−30)·0,3=−9 N·s."],"answer":"−9 N·s"}],"practice":[{"q":"Graficul F(t) este un dreptunghi de înălțime +20 N și bază 0,4 s. Află Δp.","hint":"Aria dreptunghiului.","steps":["Δp=20·0,4=8 N·s."],"answer":"8 N·s"},{"q":"O forță crește uniform de la 0 la 50 N timp de 0,2 s. Află Δp.","hint":"Aria triunghiului.","steps":["Δp=50·0,2/2=5 N·s."],"answer":"5 N·s"},{"q":"Forța este −10 N timp de 0,3 s. Află Δpₓ.","hint":"Aria semnată.","steps":["Δpₓ=(−10)·0,3=−3 N·s."],"answer":"−3 N·s"},{"q":"Forța crește liniar de la 10 N la 30 N pe parcursul a 0,5 s. Află Δp.","hint":"Aria trapezului: (F_i+F_f)Δt/2.","steps":["Δp=(10+30)·0,5/2=10 N·s."],"answer":"10 N·s"}],"diagram":"force_time34"},{"id":"impuls-plastic","title":"Ciocnire perfect inelastică: viteza comună","topic":"Impuls","level":"Mediu","chapter":"mecanica","subchapter":"impuls","guide":["Stabilește semnele vitezelor înaintea impactului, pe aceeași axă.","În timpul ciocnirii scurte, neglijează impulsul forțelor exterioare asupra sistemului.","După ciocnirea perfect inelastică, corpurile rămân împreună: (m₁+m₂)v=m₁u₁+m₂u₂."],"formula":"m₁u₁+m₂u₂=(m₁+m₂)v; v=(m₁u₁+m₂u₂)/(m₁+m₂)","warning":"Conservarea impulsului nu implică și conservarea energiei cinetice într-o ciocnire perfect inelastică.","examples":[{"q":"Un cărucior de 2 kg cu +6 m/s întâlnește unul de 1 kg cu −3 m/s. Corpurile se cuplează. Află viteza comună.","steps":["Păstrăm semnele algebrice: p_i=2·6+1·(−3)=9 kg·m/s.","(2+1)v=9 ⇒ v=3 m/s spre dreapta."],"answer":"v=+3 m/s","graph":"collision34"},{"q":"Un corp de 3 kg cu viteza +4 m/s lovește unul de 1 kg în repaus; se lipesc. Află viteza finală.","steps":["Impulsul inițial este 3·4+1·0=12 kg·m/s.","Masa comună este 4 kg; v=12/4=3 m/s."],"answer":"v=+3 m/s"}],"practice":[{"q":"Două corpuri identice: primul are +8 m/s, al doilea 0; se cuplează. Află v.","hint":"m·8=(2m)v.","steps":["v=4 m/s."],"answer":"4 m/s"},{"q":"Un corp de 2 kg cu +5 m/s se lipește de unul de 3 kg în repaus. Află v.","hint":"Conservă impulsul.","steps":["v=(2·5)/5=2 m/s."],"answer":"2 m/s"},{"q":"Două corpuri de 1 kg se ciocnesc plastic, cu viteze +4 m/s și −2 m/s. Află viteza comună.","hint":"Adună algebric impulsurile.","steps":["v=(4−2)/2=1 m/s."],"answer":"1 m/s"},{"q":"Un corp de 1 kg cu +6 m/s se cuplează cu un corp de 2 kg ce are −3 m/s. Află v.","hint":"Impulsul total inițial poate fi nul.","steps":["p_i=6−6=0 ⇒ v=0."],"answer":"0 m/s"}],"diagram":"collision34"},{"id":"impuls-pierdere","title":"Energia cinetică pierdută la ciocnirea perfect inelastică","topic":"Impuls","level":"Mediu","chapter":"mecanica","subchapter":"impuls","guide":["Calculează viteza comună folosind conservarea impulsului.","Calculează energia cinetică totală inițială și energia cinetică finală.","Diferența E_c,i−E_c,f≥0 reprezintă energia transformată în alte forme (deformări, căldură, sunet)."],"formula":"E_d=E_c,i−E_c,f; E_c=mv²/2; E_c,f=(m₁+m₂)v²/2","warning":"Energia totală a sistemului se conservă, dar energia cinetică totală nu se conservă la ciocnirea plastică.","examples":[{"q":"Un corp de 2 kg cu +4 m/s lovește un corp identic în repaus și rămân lipite. Află energia cinetică transformată.","steps":["Din impuls: v=(2·4)/(2+2)=2 m/s.","E_c,i=2·4²/2=16 J; E_c,f=4·2²/2=8 J.","E_d=16−8=8 J."],"answer":"8 J","graph":"energy_collision34"},{"q":"Un corp de 1 kg cu +6 m/s se cuplează cu unul de 2 kg aflat în repaus. Calculează pierderea de energie cinetică.","steps":["v=(1·6)/(1+2)=2 m/s.","E_c,i=1·36/2=18 J; E_c,f=3·4/2=6 J.","E_d=18−6=12 J."],"answer":"12 J"}],"practice":[{"q":"Două corpuri identice: 4 m/s și repaus, ciocnire perfect inelastică. Ce fracție din energia cinetică inițială se transformă?","hint":"Viteza finală este 2 m/s.","steps":["E_c,i=8m; E_c,f=4m; fracția=1/2."],"answer":"50%"},{"q":"Un corp de 1 kg cu 2 m/s se lipește de unul de 1 kg în repaus. Află E_d.","hint":"v comună=1 m/s.","steps":["E_c,i=2 J, E_c,f=1 J ⇒ E_d=1 J."],"answer":"1 J"},{"q":"Un corp de 3 kg cu 4 m/s se cuplează cu unul de 1 kg în repaus. Află E_d.","hint":"Află mai întâi v.","steps":["v=3 m/s; E_c,i=24 J; E_c,f=18 J; E_d=6 J."],"answer":"6 J"},{"q":"Două corpuri identice cu viteze +5 și −5 m/s se cuplează. Care este energia cinetică finală?","hint":"Impulsul total inițial este nul.","steps":["v=0; E_c,f=0 J."],"answer":"0 J"}],"diagram":"energy_collision34"},{"id":"impuls-elastic-repaus","title":"Ciocnire elastică frontală: al doilea corp inițial în repaus","topic":"Impuls","level":"Avansat","chapter":"mecanica","subchapter":"impuls","guide":["Scrie simultan conservarea impulsului și a energiei cinetice.","Pentru m₂ inițial în repaus, aplică formulele rezultate pentru v₁ și v₂.","Verifică substituind în ambele legi de conservare; semnul negativ indică ricoșeu."],"formula":"v₁=(m₁−m₂)u₁/(m₁+m₂); v₂=2m₁u₁/(m₁+m₂)","warning":"Formulele presupun impact frontal elastic, mișcare pe aceeași axă și impuls exterior neglijabil în intervalul ciocnirii.","examples":[{"q":"Două corpuri cu mase egale se ciocnesc frontal elastic: primul are 5 m/s, al doilea este în repaus. Află vitezele finale.","steps":["Pentru m₁=m₂, rezultă v₁=0.","v₂=2m/(2m)·5=5 m/s: vitezele se schimbă."],"answer":"v₁=0; v₂=5 m/s","graph":"collision34"},{"q":"Un corp de 2 kg cu +6 m/s lovește frontal elastic un corp de 1 kg în repaus. Află vitezele finale.","steps":["v₁=(2−1)/(2+1)·6=2 m/s.","v₂=2·2/(2+1)·6=8 m/s.","Verificare: p_i=12, p_f=2·2+1·8=12 kg·m/s."],"answer":"v₁=2 m/s; v₂=8 m/s"}],"practice":[{"q":"Două mase egale se ciocnesc frontal elastic; prima are 8 m/s, a doua este în repaus. Află v₂.","hint":"Vitezele se schimbă la impact.","steps":["v₂=8 m/s."],"answer":"8 m/s"},{"q":"Un corp de 1 kg cu 6 m/s lovește elastic frontal unul de 2 kg în repaus. Află v₁.","hint":"v₁=(m₁−m₂)u₁/(m₁+m₂).","steps":["v₁=(1−2)·6/3=−2 m/s."],"answer":"−2 m/s"},{"q":"Un corp de 3 kg cu 4 m/s lovește elastic frontal unul de 1 kg în repaus. Află v₂.","hint":"v₂=2m₁u₁/(m₁+m₂).","steps":["v₂=2·3·4/4=6 m/s."],"answer":"6 m/s"},{"q":"Un corp de 1 kg cu +4 m/s lovește elastic frontal un perete fix ideal. Ce viteză are după ricoșeu?","hint":"Peretele are masă efectiv foarte mare; modulul vitezei se păstrează.","steps":["v_f=−4 m/s."],"answer":"−4 m/s"}],"diagram":"collision34"},{"id":"impuls-elastic-doua","title":"Ciocnire elastică frontală: două viteze inițiale","topic":"Impuls","level":"Avansat","chapter":"mecanica","subchapter":"impuls","guide":["Stabilește valorile algebrice u₁ și u₂; vitezele în sens opus au semne opuse.","Combină conservarea impulsului cu relația vitezelor relative: v₂−v₁=u₁−u₂.","Aplică expresiile vitezelor finale și verifică impulsul, apoi energia cinetică."],"formula":"v₁=[(m₁−m₂)u₁+2m₂u₂]/(m₁+m₂); v₂=[2m₁u₁+(m₂−m₁)u₂]/(m₁+m₂)","warning":"Conservarea energiei cinetice este valabilă numai pentru o ciocnire elastică; nu o aplica automat la orice impact.","examples":[{"q":"Două corpuri de mase egale au vitezele +6 și −2 m/s înainte de o ciocnire elastică frontală. Află vitezele finale.","steps":["La mase egale, corpurile schimbă vitezele.","Prin urmare v₁=−2 m/s și v₂=+6 m/s."],"answer":"v₁=−2 m/s; v₂=+6 m/s","graph":"collision34"},{"q":"Un corp de 3 kg cu +4 m/s se ciocnește frontal elastic cu unul de 1 kg având −2 m/s. Află vitezele finale.","steps":["v₁=[(3−1)·4+2·1·(−2)]/4=(8−4)/4=1 m/s.","v₂=[2·3·4+(1−3)·(−2)]/4=(24+4)/4=7 m/s.","Verificare impuls: 3·4−2=10; după impact 3·1+7=10 kg·m/s."],"answer":"v₁=+1 m/s; v₂=+7 m/s"}],"practice":[{"q":"Două corpuri egale cu viteze +7 și −3 m/s se ciocnesc frontal elastic. Află v₁.","hint":"Vitezele se schimbă.","steps":["v₁=−3 m/s."],"answer":"−3 m/s"},{"q":"La o ciocnire elastică frontală masele sunt egale, iar u₁=2 m/s, u₂=5 m/s. Află v₂.","hint":"După impact se schimbă vitezele.","steps":["v₂=u₁=2 m/s."],"answer":"2 m/s"},{"q":"Un corp de 2 kg cu u₁=4 m/s se ciocnește elastic frontal cu unul de 1 kg cu u₂=1 m/s. Află v₁.","hint":"Folosește formula generală.","steps":["v₁=[(2−1)·4+2·1·1]/3=6/3=2 m/s."],"answer":"2 m/s"},{"q":"În problema anterioară, află v₂.","hint":"v₂=[2m₁u₁+(m₂−m₁)u₂]/(m₁+m₂).","steps":["v₂=[2·2·4+(1−2)·1]/3=15/3=5 m/s."],"answer":"5 m/s"}],"diagram":"collision34"},{"id":"impuls-recul","title":"Recul și separare: sistem inițial în repaus","topic":"Impuls","level":"Mediu","chapter":"mecanica","subchapter":"impuls","guide":["Alege un sistem izolat pe direcția mișcării în timpul separării.","Scrie impulsul total inițial (adesea zero) și conservă suma impulsurilor vectoriale.","La două fragmente: m₁v₁+m₂v₂=0; vitezele au sensuri opuse."],"formula":"m₁v₁+m₂v₂=0 ⇒ v₂=−(m₁/m₂)v₁","warning":"Nu confunda masele fragmentelor cu masa totală; impulsul lor total este zero doar dacă sistemul era inițial în repaus.","examples":[{"q":"Două fragmente de 0,4 kg și 0,6 kg se separă din repaus. Primul pleacă cu +3 m/s. Află viteza celui de-al doilea.","steps":["Impuls inițial nul: 0,4·3+0,6v₂=0.","0,6v₂=−1,2 ⇒ v₂=−2 m/s."],"answer":"v₂=−2 m/s","graph":"recoil34"},{"q":"Doi patinatori de 50 kg și 75 kg se împing reciproc, pornind din repaus. Primul pleacă cu +3 m/s. Află viteza celui de-al doilea.","steps":["50·3+75v₂=0.","v₂=−150/75=−2 m/s."],"answer":"v₂=−2 m/s"}],"practice":[{"q":"Un corp inițial în repaus se desparte în mase de 1 kg și 2 kg. Prima are +6 m/s. Află viteza celeilalte.","hint":"Impulsul inițial este zero.","steps":["v₂=−1·6/2=−3 m/s."],"answer":"−3 m/s"},{"q":"Doi patinatori au masele 40 kg și 80 kg; primul pleacă cu +4 m/s din repaus. Află viteza celui de-al doilea.","hint":"40·4+80v₂=0.","steps":["v₂=−2 m/s."],"answer":"−2 m/s"},{"q":"Două fragmente cu mase egale se separă din repaus; primul are +10 m/s. Află viteza celuilalt.","hint":"Impulsurile trebuie să se anuleze.","steps":["v₂=−10 m/s."],"answer":"−10 m/s"},{"q":"Fragmente de mase 2 kg și 3 kg pleacă în sensuri opuse din repaus; viteza primului este 9 m/s. Determină modulul vitezei celuilalt.","hint":"m₁|v₁|=m₂|v₂|.","steps":["|v₂|=2·9/3=6 m/s."],"answer":"6 m/s"}],"diagram":"recoil34"},{"id":"impuls-pendul","title":"Pendul balistic: conservarea impulsului, apoi a energiei mecanice","topic":"Impuls","level":"Avansat","chapter":"mecanica","subchapter":"impuls","guide":["Separă fenomenul în două etape: impact scurt și urcare ulterioară.","În impactul plastic aplică conservarea impulsului: mu=(M+m)v, nu conservarea energiei cinetice.","În urcarea fără pierderi aplică E_i=E_f, astfel v²/2=gh; combină rezultatele."],"formula":"mu=(M+m)v; (M+m)v²/2=(M+m)gh; u=(M+m)/m·√(2gh)","warning":"Nu aplica conservarea energiei mecanice de la glontele înaintea ciocnirii până la vârful pendulului: în ciocnirea plastică energia cinetică scade.","examples":[{"q":"Un proiectil de 0,02 kg cu 200 m/s rămâne fixat într-un bloc suspendat de 1,98 kg. Fără pierderi în urcare, la ce înălțime urcă ansamblul? g=10.","steps":["La impact: 0,02·200=(0,02+1,98)v ⇒ v=4/2=2 m/s.","După impact: v²/2=gh ⇒ h=4/20=0,20 m."],"answer":"0,20 m","graph":"pendulum34"},{"q":"Un proiectil de 0,01 kg cu 100 m/s pătrunde și rămâne într-un corp suspendat de 0,99 kg. Află înălțimea maximă în urcarea fără pierderi, g=10.","steps":["Impact: v=(0,01·100)/(1,00)=1 m/s.","Urcare: h=v²/(2g)=1/20=0,05 m."],"answer":"0,05 m"}],"practice":[{"q":"Un corp de 0,1 kg cu 10 m/s se lipește de un bloc suspendat de 0,9 kg. Ce viteză comună au imediat după impact?","hint":"Conservă impulsul în impact.","steps":["v=0,1·10/1,0=1 m/s."],"answer":"1 m/s"},{"q":"Un pendul balistic are viteza imediat după ciocnire 2 m/s. La ce înălțime urcă fără pierderi? g=10.","hint":"h=v²/(2g).","steps":["h=4/20=0,2 m."],"answer":"0,2 m"},{"q":"Un proiectil de 0,02 kg se fixează într-un bloc de 0,98 kg; ansamblul pleacă cu 3 m/s. Află viteza inițială a proiectilului.","hint":"mu=(M+m)v.","steps":["u=1·3/0,02=150 m/s."],"answer":"150 m/s"},{"q":"Un ansamblu de pendul balistic se ridică cu 0,45 m; g=10. Ce viteză a avut imediat după impact?","hint":"v=√(2gh).","steps":["v=√(2·10·0,45)=3 m/s."],"answer":"3 m/s"}],"diagram":"pendulum34"},{"id":"impuls-2d","title":"Conservarea impulsului în două dimensiuni","topic":"Impuls","level":"Avansat","chapter":"mecanica","subchapter":"impuls","guide":["Alege axele Ox și Oy și reprezintă săgețile vitezelor pe aceeași diagramă.","Aplică separat conservarea impulsului pe Ox și Oy (în lipsa impulsului exterior).","Determină viteza rezultantă prin compunere: v=√(vₓ²+vᵧ²)."],"formula":"Σmᵢvᵢₓ (inițial)=Σmᵢvᵢₓ (final); idem Oy","warning":"Conservarea impulsului este vectorială: nu aduna modulele vitezelor sau impulsurilor orientate diferit.","examples":[{"q":"Două corpuri de câte 1 kg au vitezele (3,4) m/s și (−3,0) m/s și se cuplează. Determină viteza comună.","steps":["Impuls pe Ox: pₓ=1·3+1·(−3)=0; pe Oy: pᵧ=1·4+1·0=4 kg·m/s.","Masa totală este 2 kg, deci vₓ=0 și vᵧ=2 m/s; modulul este 2 m/s."],"answer":"v⃗=(0; 2) m/s; |v|=2 m/s","graph":"vector_p34"},{"q":"Un corp de 3 kg, inițial în repaus, se fragmentează în trei bucăți egale de 1 kg. Primele două au vitezele (2,0) și (0,2) m/s. Află viteza celei de-a treia.","steps":["Pe Ox: 0=1·2+1·0+1·v₃ₓ ⇒ v₃ₓ=−2 m/s.","Pe Oy: 0=1·0+1·2+1·v₃ᵧ ⇒ v₃ᵧ=−2 m/s.","|v₃|=√(4+4)=2√2≈2,83 m/s."],"answer":"v⃗₃=(−2; −2) m/s; |v₃|≈2,83 m/s"}],"practice":[{"q":"Două corpuri egale de 1 kg au viteze (2,0) și (0,2) m/s; se cuplează. Află v⃗ comun.","hint":"Conservă pₓ și pᵧ separat.","steps":["vₓ=(2+0)/2=1; vᵧ=(0+2)/2=1 m/s."],"answer":"(1;1) m/s"},{"q":"Un corp de 2 kg are viteza (3,4) m/s. Află modulul impulsului.","hint":"Modulul vitezei este 5 m/s.","steps":["p=2·5=10 kg·m/s."],"answer":"10 kg·m/s"},{"q":"Două corpuri de 1 kg au vitezele (4,0) și (0,4) m/s și se lipesc. Află modulul vitezei finale.","hint":"Viteza finală are proiecțiile (2,2).","steps":["v=√(2²+2²)=2√2≈2,83 m/s."],"answer":"≈2,83 m/s"},{"q":"Trei fragmente de 1 kg se separă din repaus. Două au vitezele (+3,0) și (−1,+2) m/s. Află viteza celui de-al treilea.","hint":"Suma proiecțiilor impulsului trebuie să fie zero.","steps":["v₃ₓ=−(3−1)=−2; v₃ᵧ=−(0+2)=−2 m/s."],"answer":"(−2;−2) m/s"}],"diagram":"vector_p34"}]; const nextProblems=[{"id":"IM01","title":"Impulsul unui corp","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"method":"impuls-vectorial","question":"Un corp de 3 kg are viteza +4 m/s. Proiecția impulsului pe direcția mișcării este:","options":["7 kg·m/s","12 kg·m/s","−12 kg·m/s","0 kg·m/s"],"correct":1,"steps":["p=mv=3·4=12 kg·m/s."],"mistake":"Nu confunda impulsul mecanic cu energia cinetică."},{"id":"IM02","title":"Semnul impulsului","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"method":"impuls-vectorial","question":"Un corp de 2 kg se mișcă spre stânga cu 5 m/s. Axă pozitivă spre dreapta. Proiecția impulsului este:","options":["+10 kg·m/s","−5 kg·m/s","−10 kg·m/s","+5 kg·m/s"],"correct":2,"steps":["vₓ=−5 m/s; pₓ=2·(−5)=−10 kg·m/s."],"mistake":"Impulsul este vector și proiecția sa poate fi negativă."},{"id":"IM03","title":"Forță medie la oprire","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Fundamental","goals":["bac","poli","atm","pompieri"],"method":"impuls-forta-medie","question":"Un obiect de 0,5 kg trece de la +8 m/s la repaus în 0,2 s. Forța medie rezultantă pe Ox este:","options":["−20 N","−2 N","+20 N","−40 N"],"correct":0,"steps":["Δp=0,5(0−8)=−4 N·s.","F_med=−4/0,2=−20 N."],"mistake":"Nu ignora semnul forței de frânare."},{"id":"IM04","title":"Minge care ricoșează","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-forta-medie","question":"O minge de 0,2 kg lovește un perete cu +10 m/s și revine cu −5 m/s. Δpₓ este:","options":["+1 kg·m/s","−1 kg·m/s","+3 kg·m/s","−3 kg·m/s"],"correct":3,"steps":["Δp=0,2(−5−10)=−3 kg·m/s."],"mistake":"Schimbarea sensului mișcării schimbă semnul vitezei."},{"id":"IM05","title":"Forță variabilă triunghiulară","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-grafic","question":"Graficul Fₓ(t) este un triunghi cu baza de 0,2 s și înălțimea de 40 N (forța pornește de la zero și revine la zero). Variația impulsului este:","options":["8 N·s","4 N·s","2 N·s","40 N·s"],"correct":1,"steps":["Δp=aria triunghiului=40·0,2/2=4 N·s."],"mistake":"Nu calcula aria graficului ca pe un dreptunghi.","diagram":"force_time34"},{"id":"IM06","title":"Ciocnire perfect inelastică","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-plastic","question":"Un corp de 2 kg cu 6 m/s lovește unul de 1 kg aflat în repaus și se cuplează. Viteza comună este:","options":["2 m/s","3 m/s","6 m/s","4 m/s"],"correct":3,"steps":["v=(2·6)/(2+1)=4 m/s."],"mistake":"Impulsul se conservă; energia cinetică nu."},{"id":"IM07","title":"Ciocnire cu viteze opuse","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-plastic","question":"Două corpuri de câte 1 kg cu viteze +6 și −2 m/s se cuplează. Viteza comună este:","options":["4 m/s","2 m/s","−2 m/s","0 m/s"],"correct":1,"steps":["v=(1·6+1·(−2))/2=2 m/s."],"mistake":"Viteza în sens opus este negativă."},{"id":"IM08","title":"Energie transformată la impact","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-pierdere","question":"Un corp de 1 kg cu 4 m/s se lipește de un corp identic în repaus. Câtă energie cinetică se transformă în alte forme?","options":["2 J","8 J","4 J","16 J"],"correct":2,"steps":["v_final=2 m/s.","E_c,i=8 J; E_c,f=2·2²/2=4 J; E_d=4 J."],"mistake":"La ciocnirea plastică E_c nu se conservă."},{"id":"IM09","title":"Schimb de viteze","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-elastic-repaus","question":"Două corpuri identice se ciocnesc frontal perfect elastic; primul are 5 m/s, al doilea este în repaus. Viteza finală a primului este:","options":["0 m/s","2,5 m/s","5 m/s","−5 m/s"],"correct":0,"steps":["Mase egale și impact frontal elastic: vitezele se schimbă; v₁=0."],"mistake":"Condiția mase egale este esențială."},{"id":"IM10","title":"Ciocnire elastică – corpul al doilea","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Avansat","goals":["bac","poli","atm","pompieri"],"method":"impuls-elastic-repaus","question":"Un corp de 2 kg cu 6 m/s lovește frontal elastic un corp de 1 kg în repaus. Viteza celui de-al doilea după impact este:","options":["4 m/s","6 m/s","8 m/s","2 m/s"],"correct":2,"steps":["v₂=2m₁u₁/(m₁+m₂)=2·2·6/3=8 m/s."],"mistake":"Nu aplica formula pentru ciocniri plastice."},{"id":"IM11","title":"Ciocnire elastică – viteze opuse","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Avansat","goals":["bac","poli","atm","pompieri"],"method":"impuls-elastic-doua","question":"Două mase egale au vitezele +4 și −3 m/s înainte de impact frontal elastic. Viteza finală a primei mase este:","options":["+3 m/s","−3 m/s","+4 m/s","−4 m/s"],"correct":1,"steps":["Masele egale schimbă vitezele: v₁=u₂=−3 m/s."],"mistake":"Vitezele sunt mărimi algebrice pe axa aleasă."},{"id":"IM12","title":"Reculul unui fragment","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-recul","question":"Un corp aflat în repaus se divide în două fragmente de 2 kg și 3 kg. Primul pleacă cu +6 m/s. Viteza celui de-al doilea este:","options":["−4 m/s","−6 m/s","+4 m/s","+9 m/s"],"correct":0,"steps":["2·6+3v₂=0 ⇒ v₂=−4 m/s."],"mistake":"Impulsul inițial al sistemului este nul."},{"id":"IM13","title":"Înălțimea pendulului balistic","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Avansat","goals":["bac","poli","atm","pompieri"],"method":"impuls-pendul","question":"Un ansamblu de pendul balistic are 2 m/s imediat după impact. Ce înălțime maximă atinge fără pierderi la urcare? (g=10 m/s²)","options":["0,10 m","0,20 m","0,40 m","2,0 m"],"correct":1,"steps":["h=v²/(2g)=4/20=0,20 m."],"mistake":"Conservarea energiei mecanice se aplică la urcare, nu în ciocnirea plastică.","diagram":"pendulum34"},{"id":"IM14","title":"Impuls în plan","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-2d","question":"Un corp de 2 kg are vₓ=3 m/s și vᵧ=4 m/s. Modulul impulsului este:","options":["5 kg·m/s","14 kg·m/s","10 kg·m/s","7 kg·m/s"],"correct":2,"steps":["|v|=√(9+16)=5 m/s.","|p|=m|v|=2·5=10 kg·m/s."],"mistake":"Nu aduna modulele componentelor ca numere scalare."},{"id":"IM15","title":"Două corpuri în plan","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Avansat","goals":["bac","poli","atm","pompieri"],"method":"impuls-2d","question":"Două corpuri de câte 1 kg au vitezele (2,0) și (0,2) m/s și se cuplează. Modulul vitezei comune este:","options":["1 m/s","2 m/s","√2 m/s","2√2 m/s"],"correct":2,"steps":["Proiecții finale: vₓ=2/2=1, vᵧ=2/2=1.","|v|=√(1²+1²)=√2 m/s."],"mistake":"Conservă impulsul separat pe Ox și Oy."},{"id":"IM16","title":"Raportul impulsurilor la recul","topic":"Mecanică","chapter":"mecanica","subchapter":"impuls","level":"Mediu","goals":["bac","poli","atm","pompieri"],"method":"impuls-recul","question":"Un sistem inițial în repaus se separă în două fragmente fără impuls exterior semnificativ. Raportul modulelor impulsurilor finale este:","options":["1","Raportul maselor","Raportul vitezelor","0"],"correct":0,"steps":["Din p⃗₁+p⃗₂=0 rezultă p⃗₁=−p⃗₂; modulele sunt egale."],"mistake":"Impulsurile sunt egale în modul, nu vitezele."}];
 d.mechanicsMethods.push(...nextMethods);d.problems.push(...nextProblems);
 imp.methods.push(...nextMethods.map(m=>m.id));
 d.impulseTestIds=nextProblems.slice(0,12).map(p=>p.id);d.version='3.4.0';
})();

;(()=>{
 const d=window.FIZICA_DATE;
 const additions={"methods":[{"id":"th-temp","title":"Temperatura absolută și diferența de temperatură","topic":"Termodinamică","level":"Fundamental","chapter":"termodinamica","subchapter":"notiuni","guide":["Identifică dacă sunt date temperaturi t în °C sau T în K.","Transformă temperatura absolută cu T=t+273,15.","Pentru diferențe, ΔT (în K) are aceeași valoare numerică precum Δt (în °C)."],"formula":"T(K)=t(°C)+273,15; ΔT(K)=Δt(°C)","warning":"Nu înlocui T în kelvini cu t în grade Celsius în rapoarte sau în ecuația de stare.","examples":[{"q":"Un gaz are temperatura de 27 °C. Calculează T în kelvini.","steps":["Folosim T=t+273,15.","T=27+273,15=300,15 K."],"answer":"300,15 K"},{"q":"Un gaz se răcește de la 400 K la 300 K. Ce variație de temperatură are în K și °C?","steps":["ΔT=T_final−T_inițial=300−400=−100 K.","Diferența numerică este tot −100 °C; temperatura scade cu 100 grade."],"answer":"ΔT=−100 K; Δt=−100 °C"}],"practice":[{"q":"Cât este 0 °C în kelvini?","hint":"Adună 273,15.","steps":["T=0+273,15=273,15 K."],"answer":"273,15 K"},{"q":"Cât este 350 K în °C?","hint":"Scade 273,15.","steps":["t=350−273,15=76,85 °C."],"answer":"76,85 °C"},{"q":"Temperatura crește de la 20 °C la 80 °C. Cât este ΔT în K?","hint":"Diferența Celsius este egală numeric cu diferența Kelvin.","steps":["ΔT=80−20=60 K."],"answer":"60 K"},{"q":"Un gaz se răcește de la 500 K la 450 K. Ce valoare are Δt?","hint":"ΔT=T_f−T_i.","steps":["Δt=450−500=−50 °C."],"answer":"−50 °C"}]},{"id":"th-nu","title":"Cantitatea de substanță ν, masa și masa molară","topic":"Termodinamică","level":"Fundamental","chapter":"termodinamica","subchapter":"notiuni","guide":["Notează cu ν cantitatea de substanță în mol, cu m masa probei și cu μ masa molară.","Adu m și M în unități compatibile: g cu g/mol sau kg cu kg/mol.","Aplică ν=m/μ; verifică unitatea mol."],"formula":"ν=m/μ; m=νM; [ν]=mol","warning":"Nu scriem n pentru cantitatea de substanță; în site folosim ν (niu) peste tot.","examples":[{"q":"O probă conține 44 g de CO₂ (μ=44 g/mol). Află ν.","steps":["Masa este 44 g și masa molară 44 g/mol.","ν=m/μ=44/44=1 mol."],"answer":"1 mol"},{"q":"Ce masă de O₂ există într-o probă cu ν=0,25 mol? μ=32 g/mol.","steps":["Din ν=m/μ rezultă m=νM.","m=0,25·32=8 g."],"answer":"8 g"}],"practice":[{"q":"Determină ν pentru 18 g de H₂O, μ=18 g/mol.","hint":"ν=m/μ.","steps":["ν=18/18=1 mol."],"answer":"1 mol"},{"q":"Calculează masa pentru ν=2 mol de N₂, μ=28 g/mol.","hint":"m=νM.","steps":["m=2·28=56 g."],"answer":"56 g"},{"q":"Cât este ν pentru 8 g de He, μ=4 g/mol?","hint":"Împarte masa la masa molară.","steps":["ν=8/4=2 mol."],"answer":"2 mol"},{"q":"O probă are m=0,06 kg și μ=0,030 kg/mol. Află ν.","hint":"Unitățile sunt deja compatibile.","steps":["ν=0,06/0,030=2 mol."],"answer":"2 mol"}]},{"id":"th-molecule","title":"Numărul de molecule și constanta lui Avogadro","topic":"Termodinamică","level":"Fundamental","chapter":"termodinamica","subchapter":"notiuni","guide":["Determină ν în moli sau extrage cantitatea din N.","Folosește N=νN_A, unde N este numărul de particule, fără unitate.","Dacă se cere masa, aplică m=νM; N_A≈6,022·10²³ mol⁻¹."],"formula":"N=νN_A; N_A≈6,022·10²³ mol⁻¹; ν=N/N_A","warning":"N este număr de molecule; N_A este constanta lui Avogadro, iar ν este cantitatea de substanță.","examples":[{"q":"Câte molecule sunt în 0,50 mol de gaz ideal?","steps":["N=νN_A.","N=0,50·6,022·10²³=3,011·10²³ molecule."],"answer":"3,011·10²³ molecule"},{"q":"O probă de N₂ are 1,2044·10²⁴ molecule. Află ν și masa (μ=28 g/mol).","steps":["ν=N/N_A=1,2044·10²⁴/(6,022·10²³)=2 mol.","m=νM=2·28=56 g."],"answer":"ν=2 mol; m=56 g"}],"practice":[{"q":"Câte molecule conține 1 mol de gaz?","hint":"Definiția lui N_A.","steps":["N=N_A=6,022·10²³."],"answer":"6,022·10²³"},{"q":"Câte molecule sunt în 0,10 mol?","hint":"N=νN_A.","steps":["N=0,10·6,022·10²³=6,022·10²²."],"answer":"6,022·10²²"},{"q":"Ce cantitate de substanță conține 3,011·10²³ molecule?","hint":"ν=N/N_A.","steps":["ν=0,5 mol."],"answer":"0,5 mol"},{"q":"Câte molecule sunt în 4 g de He (μ=4 g/mol)?","hint":"Mai întâi ν=m/μ.","steps":["ν=4/4=1 mol.","N=1·N_A=6,022·10²³."],"answer":"6,022·10²³"}]},{"id":"th-ideal","title":"Ecuația termică de stare pV=νRT","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"notiuni","guide":["Transformă p în Pa, V în m³ și T în K.","Stabilește mărimea necunoscută în pV=νRT.","Calculează folosind R≈8,31 J/(mol·K); verifică unitățile."],"formula":"pV=νRT; R=8,31 J/(mol·K); 1 L=10⁻³ m³; 1 kPa=10³ Pa","warning":"Nu combina litri cu Pa și R în SI fără conversie.","examples":[{"q":"0,50 mol de gaz ideal ocupă 10 L la 300 K. Află presiunea.","steps":["V=10 L=0,010 m³.","p=νRT/V=0,50·8,31·300/0,010=124650 Pa.","p=124,65 kPa."],"answer":"124,65 kPa","graph":"thermo_piston35"},{"q":"Un gaz are p=166,2 kPa, V=5 L, T=400 K. Află cantitatea ν.","steps":["p=166200 Pa; V=0,005 m³.","ν=pV/(RT)=166200·0,005/(8,31·400)=831/3324=0,25 mol."],"answer":"0,25 mol"}],"practice":[{"q":"Un mol ocupă 8,31 L la 300 K. Află p.","hint":"V=0,00831 m³; p=νRT/V.","steps":["p=8,31·300/0,00831=300000 Pa."],"answer":"300 kPa"},{"q":"Un gaz ν=0,2 mol, T=300 K, p=83,1 kPa. Află V.","hint":"V=νRT/p.","steps":["V=0,2·8,31·300/83100=0,006 m³.","V=6 L."],"answer":"6 L"},{"q":"Un gaz p=100 kPa, V=2,493 L și T=300 K. Află ν.","hint":"Transformă V în m³.","steps":["ν=100000·0,002493/(8,31·300)=0,10 mol."],"answer":"0,10 mol"},{"q":"Un gaz ν=1 mol ocupă 10 L sub p=249,3 kPa. Află T.","hint":"T=pV/(νR).","steps":["T=249300·0,010/8,31=300 K."],"answer":"300 K"}],"diagram":"thermo_piston35"},{"id":"th-two-states","title":"Două stări ale aceleiași cantități de gaz ideal","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"notiuni","guide":["Verifică dacă gazul este închis și ν rămâne constantă.","Scrie p₁V₁/T₁=p₂V₂/T₂ cu temperaturi absolute.","Izolează necunoscuta, urmărește cum variază p și V."],"formula":"p₁V₁/T₁=p₂V₂/T₂ (ν constantă)","warning":"Relația dintre două stări nu se aplică fără corecție dacă gazul intră sau iese din recipient.","examples":[{"q":"Un gaz are p₁=100 kPa, V₁=2 L, T₁=300 K. Devine V₂=3 L și T₂=450 K. Află p₂.","steps":["p₂=p₁(V₁/V₂)(T₂/T₁).","p₂=100·(2/3)·(450/300)=100 kPa."],"answer":"100 kPa"},{"q":"La V constant, presiunea crește de la 100 la 150 kPa. Dacă T₁=300 K, află T₂.","steps":["Pentru V constant, p/T=constant.","T₂=T₁p₂/p₁=300·150/100=450 K."],"answer":"450 K"}],"practice":[{"q":"La T constant, volumul crește de la 2 L la 5 L. p₁=200 kPa. Află p₂.","hint":"p₁V₁=p₂V₂.","steps":["p₂=200·2/5=80 kPa."],"answer":"80 kPa"},{"q":"Un gaz dublează T (în K) la p constant. Ce se întâmplă cu V?","hint":"V/T=constant.","steps":["V₂/V₁=T₂/T₁=2."],"answer":"V₂=2V₁"},{"q":"La V constant, T scade de la 600 la 300 K; p₁=160 kPa. Află p₂.","hint":"p/T=constant.","steps":["p₂=160·300/600=80 kPa."],"answer":"80 kPa"},{"q":"Gazul are p₁=120 kPa, V₁=4 L, T₁=300 K; p₂=160 kPa, T₂=400 K. Află V₂.","hint":"V₂=V₁(p₁/p₂)(T₂/T₁).","steps":["V₂=4·120/160·400/300=4 L."],"answer":"4 L"}],"diagram":"thermo_pv35"},{"id":"th-density","title":"Densitatea gazului ideal","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"notiuni","guide":["Pornește de la ν=m/μ și ρ=m/V.","Înlocuiește în pV=νRT, apoi obține ρ=pM/(RT).","Folosește M în kg/mol dacă dorești ρ în kg/m³."],"formula":"ρ=m/V=pM/(RT); M=ρRT/p","warning":"μ=28 g/mol trebuie introdus ca 0,028 kg/mol pentru a obține kg/m³.","examples":[{"q":"Determină densitatea unui gaz cu M=0,028 kg/mol la p=99,72 kPa și T=300 K.","steps":["ρ=pM/(RT).","ρ=99720·0,028/(8,31·300)=2792,16/2493=1,12 kg/m³."],"answer":"1,12 kg/m³"},{"q":"Un gaz cu M=0,032 kg/mol și densitatea ρ=1,6 kg/m³ are T=300 K. Află p.","steps":["p=ρRT/M.","p=1,6·8,31·300/0,032=124650 Pa=124,65 kPa."],"answer":"124,65 kPa"}],"practice":[{"q":"Gazul ideal își dublează presiunea la T constantă. Cum variază ρ?","hint":"ρ proporțional cu p pentru M, T constante.","steps":["ρ₂/ρ₁=p₂/p₁=2."],"answer":"Se dublează"},{"q":"Un gaz are ρ=2 kg/m³ și V=5 L. Ce masă are?","hint":"m=ρV.","steps":["m=2·0,005=0,010 kg."],"answer":"10 g"},{"q":"Densitatea este 1 kg/m³ la 300 K. La p constant, T devine 600 K. Cât este ρ₂?","hint":"ρ proporțional cu 1/T.","steps":["ρ₂=1·300/600=0,5 kg/m³."],"answer":"0,5 kg/m³"},{"q":"La p=83,1 kPa, T=300 K, ρ=1 kg/m³. Află M.","hint":"M=ρRT/p.","steps":["M=1·8,31·300/83100=0,030 kg/mol."],"answer":"30 g/mol"}]},{"id":"th-mixture-molar","title":"Masa molară medie a unui amestec de gaze","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"notiuni","guide":["Determină molii νᵢ ai fiecărui component.","Calculează masa totală m_total=ΣνᵢMᵢ și ν_total=Σνᵢ.","Împarte: M_med=m_total/ν_total; folosește fracțiile molare xᵢ."],"formula":"M_med=(ΣνᵢMᵢ)/(Σνᵢ)=ΣxᵢMᵢ; xᵢ=νᵢ/ν_total","warning":"Nu face media aritmetică a maselor molare când cantitățile componentelor diferă.","examples":[{"q":"Amestec: 2 mol He (4 g/mol) și 1 mol N₂ (28 g/mol). Află M_med.","steps":["m_total=2·4+1·28=36 g.","ν_total=3 mol; M_med=36/3=12 g/mol."],"answer":"12 g/mol","graph":"thermo_mix35"},{"q":"Amestec: 25% molar O₂ (32 g/mol) și 75% N₂ (28 g/mol). Află M_med.","steps":["x_O₂=0,25 și x_N₂=0,75.","M_med=0,25·32+0,75·28=8+21=29 g/mol."],"answer":"29 g/mol"}],"practice":[{"q":"1 mol He și 1 mol N₂. Află M_med (4 și 28 g/mol).","hint":"M_med=ΣνM/Σν.","steps":["M_med=(4+28)/2=16 g/mol."],"answer":"16 g/mol"},{"q":"3 mol He și 1 mol O₂. Află M_med.","hint":"Masele molare: 4 și 32 g/mol.","steps":["M_med=(3·4+32)/4=11 g/mol."],"answer":"11 g/mol"},{"q":"Un amestec are 50% molar H₂ (2 g/mol) și 50% N₂ (28 g/mol). Află M_med.","hint":"Folosește fracții molare.","steps":["M_med=0,5·2+0,5·28=15 g/mol."],"answer":"15 g/mol"},{"q":"2 mol O₂ și 3 mol N₂. Află M_med (32; 28 g/mol).","hint":"Împarte masa totală la numărul total de moli.","steps":["M_med=(2·32+3·28)/5=148/5=29,6 g/mol."],"answer":"29,6 g/mol"}],"diagram":"thermo_mix35"},{"id":"th-dalton","title":"Presiunile parțiale și legea lui Dalton","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"notiuni","guide":["Pentru amestec ideal în echilibru, fiecare gaz ocupă întregul volum la aceeași temperatură.","Calculează ν_total și fracțiile molare xᵢ=νᵢ/ν_total.","Aplică pᵢ=xᵢp_total; suma presiunilor parțiale este p_total."],"formula":"p_total=Σpᵢ; pᵢ=xᵢp_total=νᵢRT/V","warning":"Nu folosi fracția masică în locul fracției molare.","examples":[{"q":"Un amestec are 2 mol He și 1 mol N₂; p_total=150 kPa. Află p_He.","steps":["Fracția molară a heliului este x_He=2/(2+1)=2/3.","p_He=(2/3)·150=100 kPa; p_N₂=50 kPa."],"answer":"p_He=100 kPa"},{"q":"În 10 L, la 300 K, sunt 0,20 mol He și 0,30 mol N₂. Determină p_total.","steps":["ν_total=0,50 mol, V=0,010 m³.","p_total=0,50·8,31·300/0,010=124650 Pa."],"answer":"124,65 kPa"}],"practice":[{"q":"Presiunea totală este 100 kPa, iar x_O₂=0,2. Află p_O₂.","hint":"pᵢ=xᵢp_total.","steps":["p_O₂=0,2·100=20 kPa."],"answer":"20 kPa"},{"q":"p_He=40 kPa și p_N₂=60 kPa. Află presiunea totală.","hint":"Dalton: p_total=Σpᵢ.","steps":["p_total=40+60=100 kPa."],"answer":"100 kPa"},{"q":"Amestec ideal: 1 mol He și 4 mol Ne, p_total=200 kPa. Află p_He.","hint":"x_He=1/5.","steps":["p_He=200/5=40 kPa."],"answer":"40 kPa"},{"q":"p_A=90 kPa, p_B=30 kPa. Află fracția molară x_A.","hint":"x_A=p_A/p_total.","steps":["x_A=90/(90+30)=0,75."],"answer":"0,75"}],"diagram":"thermo_mix35"},{"id":"th-connected","title":"Două recipiente rigide puse în comunicare (temperatură constantă)","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"notiuni","guide":["Scrie νᵢ=pᵢVᵢ/(RT) pentru fiecare recipient la aceeași temperatură T.","După deschiderea robinetului, ν_total este constantă și V_total=V₁+V₂.","La echilibru izoterm p_f=(p₁V₁+p₂V₂)/(V₁+V₂)."],"formula":"p_f=(p₁V₁+p₂V₂)/(V₁+V₂) (aceeași T, volume rigide)","warning":"Dacă temperaturile inițiale sunt diferite, formula simplă nu este în general valabilă fără alte condiții.","examples":[{"q":"Recipiente rigide: 2 L la 100 kPa și 3 L la 200 kPa. Se conectează izoterm. Află p_f.","steps":["Presiunea finală: p_f=(100·2+200·3)/(2+3).","p_f=800/5=160 kPa."],"answer":"160 kPa","graph":"thermo_tanks35"},{"q":"Două recipiente de câte 4 L se află la 80 și 120 kPa, aceeași T. Ce presiune au după conectare?","steps":["Volumele fiind egale, presiunea finală este media ponderată cu volumele.","p_f=(80·4+120·4)/8=100 kPa."],"answer":"100 kPa"}],"practice":[{"q":"1 L la 100 kPa și 1 L la 300 kPa; ambele la aceeași T. Află p_f.","hint":"Volume egale.","steps":["p_f=(100+300)/2=200 kPa."],"answer":"200 kPa"},{"q":"2 L la 200 kPa și 2 L evacuate (p≈0). Izoterm. Află p_f.","hint":"Conservă ν totală.","steps":["p_f=(200·2+0·2)/4=100 kPa."],"answer":"100 kPa"},{"q":"3 L la 60 kPa și 1 L la 100 kPa, aceeași T. Află p_f.","hint":"Media ponderată cu volumele.","steps":["p_f=(60·3+100·1)/4=70 kPa."],"answer":"70 kPa"},{"q":"1 L la 50 kPa și 4 L la 100 kPa, aceeași T. Află p_f.","hint":"p_f=ΣpV/ΣV.","steps":["p_f=(50+400)/5=90 kPa."],"answer":"90 kPa"}],"diagram":"thermo_tanks35"},{"id":"th-kinetic","title":"Teoria cinetico-moleculară: presiunea și viteza eficace","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"notiuni","guide":["Folosim modelul gazului ideal: particule punctiforme, coliziuni elastice și mișcare dezordonată.","Presiunea rezultă din impulsurile transferate pereților: p=(1/3)ρv_ef².","Pentru viteza eficace v_ef (rădăcina mediei pătratelor vitezelor), v_ef=√(3RT/M)."],"formula":"p=ρv_ef²/3; v_ef=√(3RT/M), M în kg/mol","warning":"Viteza eficace nu este aceeași cu viteza medie scalară a moleculelor; nu confunda cu viteza de propagare a sunetului.","examples":[{"q":"Un gaz cu ρ=1,2 kg/m³ are v_ef=500 m/s. Află presiunea.","steps":["p=(1/3)ρv_ef².","p=1,2·500²/3=100000 Pa."],"answer":"100 kPa"},{"q":"Calculează viteza eficace a He ideal la T=300 K, M=0,004 kg/mol.","steps":["v_ef=√(3RT/M)=√(3·8,31·300/0,004).","v_ef=√1869750≈1367 m/s."],"answer":"≈1367 m/s"}],"practice":[{"q":"Gaz ideal ρ=1 kg/m³, v_ef=600 m/s. Cât este p?","hint":"p=ρv_ef²/3.","steps":["p=1·360000/3=120000 Pa."],"answer":"120 kPa"},{"q":"La aceeași M, T crește de 4 ori. De câte ori crește v_ef?","hint":"v_ef proporțional cu √T.","steps":["v_ef,2/v_ef,1=√4=2."],"answer":"De 2 ori"},{"q":"La aceeași T, M se mărește de 9 ori. Cum variază v_ef?","hint":"v_ef proporțional cu 1/√M.","steps":["v_ef,2/v_ef,1=1/√9=1/3."],"answer":"Scade de 3 ori"},{"q":"ρ=3 kg/m³ și p=90000 Pa. Află v_ef.","hint":"v_ef=√(3p/ρ).","steps":["v_ef=√(270000/3)=300 m/s."],"answer":"300 m/s"}]},{"id":"th-graphs","title":"Interpretarea graficelor p–V și p–T ale gazului ideal","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"notiuni","guide":["Identifică axele, unitățile și mărimea menținută constantă.","Pentru ν,T constante, p(V) este hiperbolă și pV=constant.","Pentru ν,V constante, p(T) este o dreaptă prin origine în scala Kelvin."],"formula":"izotermă: pV=const.; izocoră: p/T=const.; izobară: V/T=const.","warning":"O dreaptă p(t în °C) nu trece prin origine, spre deosebire de p(T în K).","examples":[{"q":"Pe o izotermă, starea A are V_A=2 L, p_A=120 kPa. La V_B=6 L, află p_B.","steps":["Pe aceeași izotermă, p_AV_A=p_BV_B.","p_B=120·2/6=40 kPa."],"answer":"40 kPa","graph":"thermo_pv35"},{"q":"În diagrama p–T (temperatură absolută), o izocoră trece prin (300 K, 100 kPa). Află p la 600 K.","steps":["Pe izocoră, p/T=constant.","p₂=100·600/300=200 kPa."],"answer":"200 kPa","graph":"thermo_pt35"}],"practice":[{"q":"La ν și T constante, V se înjumătățește. Cum variază p?","hint":"pV=constant.","steps":["p₂=2p₁."],"answer":"Se dublează"},{"q":"Pe o izocoră, T crește de la 250 la 500 K. Cum variază p?","hint":"p/T=constant.","steps":["p₂=2p₁."],"answer":"Se dublează"},{"q":"La p constantă, T devine de trei ori mai mare în K. Cum variază V?","hint":"V/T=constant.","steps":["V₂=3V₁."],"answer":"Se triplează"},{"q":"O izotermă trece prin p=60 kPa și V=4 L. La V=8 L ce presiune are?","hint":"p₂=p₁V₁/V₂.","steps":["p₂=60·4/8=30 kPa."],"answer":"30 kPa"}],"diagram":"thermo_pv35"}],"problems":[{"id":"TH01","title":"Temperatura absolută","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"th-temp","question":"La temperatura t=27 °C, valoarea absolută T este aproximativ:","options":["246 K","273 K","300 K","327 K"],"correct":2,"steps":["T=27+273,15=300,15 K≈300 K."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH02","title":"Variația temperaturii","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"th-temp","question":"Gazul se răcește de la 90 °C la 30 °C. ΔT este:","options":["−60 K","+60 K","−333 K","−30 K"],"correct":0,"steps":["ΔT=T₂−T₁=t₂−t₁=30−90=−60 K."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH03","title":"Molii din masă","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"th-nu","question":"Ce cantitate de substanță reprezintă 64 g de O₂ (μ=32 g/mol)?","options":["0,5 mol","1 mol","4 mol","2 mol"],"correct":3,"steps":["ν=m/μ=64/32=2 mol."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH04","title":"Masă din moli","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"th-nu","question":"Masa unei probe cu ν=0,5 mol de N₂ (μ=28 g/mol) este:","options":["7 g","14 g","28 g","56 g"],"correct":1,"steps":["m=νM=0,5·28=14 g."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH05","title":"Constanta lui Avogadro","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-molecule","question":"Numărul de molecule din 0,25 mol este aproximativ:","options":["1,51·10²³","6,02·10²³","2,41·10²⁴","0,25·10²³"],"correct":0,"steps":["N=νN_A≈0,25·6,022·10²³=1,5055·10²³."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH06","title":"Presiunea din ecuația de stare","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-ideal","question":"Un gaz ideal cu ν=0,10 mol, T=300 K și V=2,493 L are presiunea (R=8,31 SI):","options":["10 kPa","50 kPa","100 kPa","200 kPa"],"correct":2,"steps":["V=0,002493 m³.","p=0,10·8,31·300/0,002493=100000 Pa."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul.","diagram":"thermo_piston35"},{"id":"TH07","title":"Volumul gazului ideal","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-ideal","question":"Pentru ν=0,20 mol, T=300 K și p=83,1 kPa, volumul este:","options":["2 L","6 L","12 L","60 L"],"correct":1,"steps":["V=νRT/p=0,20·8,31·300/83100=0,006 m³=6 L."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH08","title":"Legea generală a gazului","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-two-states","question":"Pentru o cantitate fixă de gaz, V se dublează și T(K) se dublează. Presiunea:","options":["Se dublează","Scade la jumătate","Rămâne aceeași","Se înmulțește cu patru"],"correct":2,"steps":["p₂/p₁=(T₂/T₁)(V₁/V₂)=2·1/2=1."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH09","title":"Presiunea pe izotermă","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-graphs","question":"Un gaz trece izoterm de la V=3 L, p=120 kPa la V=6 L. Ce presiune are?","options":["240 kPa","120 kPa","30 kPa","60 kPa"],"correct":3,"steps":["p₂=p₁V₁/V₂=120·3/6=60 kPa."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul.","diagram":"thermo_pv35"},{"id":"TH10","title":"Densitatea gazului","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-density","question":"La M=0,028 kg/mol, p=99,72 kPa, T=300 K, densitatea ideală este:","options":["0,56 kg/m³","1,12 kg/m³","2,24 kg/m³","11,2 kg/m³"],"correct":1,"steps":["ρ=pM/(RT)=99720·0,028/(8,31·300)=1,12 kg/m³."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH11","title":"Masa molară a amestecului","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Avansat","goals":["bac","poli","umf","pompieri"],"method":"th-mixture-molar","question":"2 mol de He (4 g/mol) și 1 mol de N₂ (28 g/mol) dau M_med:","options":["8 g/mol","12 g/mol","16 g/mol","32 g/mol"],"correct":1,"steps":["M_med=(2·4+1·28)/(2+1)=36/3=12 g/mol."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul.","diagram":"thermo_mix35"},{"id":"TH12","title":"Dalton și fracție molară","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-dalton","question":"Amestecul are 1 mol He și 3 mol N₂. La p_total=200 kPa, p_He este:","options":["25 kPa","50 kPa","100 kPa","150 kPa"],"correct":1,"steps":["x_He=1/4; p_He=(1/4)·200=50 kPa."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH13","title":"Recipiente comunicante","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Avansat","goals":["bac","poli","umf","pompieri"],"method":"th-connected","question":"2 L la 100 kPa și 3 L la 200 kPa, la aceeași T, sunt puse în comunicare izotermă. p_f este:","options":["120 kPa","150 kPa","160 kPa","200 kPa"],"correct":2,"steps":["p_f=(100·2+200·3)/(2+3)=160 kPa."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul.","diagram":"thermo_tanks35"},{"id":"TH14","title":"Viteza eficace și temperatura","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-kinetic","question":"Pentru același gaz ideal, dacă T absolută se quadruplează, viteza eficace:","options":["Scade de 4 ori","Crește de 2 ori","Crește de 4 ori","Rămâne aceeași"],"correct":1,"steps":["v_ef∝√T; √4=2."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."},{"id":"TH15","title":"Grafic izocor p–T","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"th-graphs","question":"Într-o transformare izocoră, p=100 kPa la T=250 K. La 500 K, p devine:","options":["50 kPa","100 kPa","150 kPa","200 kPa"],"correct":3,"steps":["p/T=constant; p₂=100·500/250=200 kPa."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul.","diagram":"thermo_pt35"},{"id":"TH16","title":"Numărul moleculelor și masa","topic":"Termodinamică","chapter":"termodinamica","subchapter":"notiuni","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"th-nu","question":"O probă de 0,5 mol de CO₂ (μ=44 g/mol) are masa:","options":["11 g","22 g","44 g","88 g"],"correct":1,"steps":["m=νM=0,5·44=22 g."],"mistake":"Verifică unitățile, ipotezele și sensul mărimilor înainte de calcul."}]};
 d.mechanicsMethods.push(...additions.methods);
 d.problems.push(...additions.problems);
 const t=d.chapters.find(c=>c.id==='termodinamica').subchapters.find(s=>s.id==='notiuni');
 t.methods.push(...additions.methods.map(m=>m.id));
 t.points=[
  'Parametrii de stare ai gazului ideal: presiunea p, volumul V, temperatura absolută T și cantitatea de substanță ν (niu).',
  'Cantitatea de substanță: ν=m/μ și N=νN_A, cu N_A≈6,022·10²³ mol⁻¹.',
  'Ecuația termică de stare: pV=νRT, în SI (p în Pa, V în m³, T în K).',
  'Pentru o cantitate fixă de gaz: p₁V₁/T₁=p₂V₂/T₂; formulele se aplică numai în condițiile precizate.',
  'La amestecuri ideale: M_med=ΣνᵢMᵢ/Σνᵢ și p_total=Σpᵢ (legea lui Dalton).',
  'Gazul ideal este un model: interacțiunile dintre particule sunt neglijate, iar coliziunile sunt elastice.'
 ];
 t.formula='ν=m/μ; N=νN_A; pV=νRT; ρ=pM/(RT); p_total=Σpᵢ';
 t.memorator=[
  'ν (niu) – cantitatea de substanță, în mol; N – numărul de particule; N_A – constanta lui Avogadro.',
  'm – masă, M – masă molară; M_med este media ponderată cu numărul de moli.',
  'T(K)=t(°C)+273,15; ΔT(K)=Δt(°C).',
  'R=8,31 J/(mol·K); 1 L=10⁻³ m³; 1 bar=10⁵ Pa.',
  'Pentru amestec ideal: pᵢ=xᵢp_total, xᵢ=νᵢ/ν_total; pe izotermă pV=constant.',
  'La vase rigide conectate izoterm: p_f=(p₁V₁+p₂V₂)/(V₁+V₂).',
  'În diagrame p(V) punctele de pe aceeași izotermă au pV egal.'
 ];
 d.thermoTestIds=additions.problems.slice(0,12).map(p=>p.id);
 d.version='3.5.0';
})();


/* Fizică – actualizare v3.6.0: convenții, calibrare și calorimetrie */
(() => {
 const d=window.FIZICA_DATE;
 // Aici μ înseamnă masa molară; în capitolul Dinamică aceeași literă desemnează coeficientul de frecare.
 const massMolar = text => typeof text === 'string'
   ? text.replace(/pM/g,'pμ').replace(/\bM\b/g,'μ').replace(/M_med/g,'μ_med').replace(/Mᵢ/g,'μᵢ')
   : text;
 const transform = value => {
   if(typeof value==='string') return massMolar(value);
   if(Array.isArray(value)) return value.map(transform);
   if(value && typeof value==='object'){
     for(const [key,val] of Object.entries(value)) value[key]=transform(val);
   }
   return value;
 };
 d.mechanicsMethods.filter(m=>m.chapter==='termodinamica').forEach(transform);
 d.problems.filter(p=>p.chapter==='termodinamica').forEach(transform);
 d.lessons.filter(l=>l.topic==='Termodinamică' || l.id?.startsWith('x-')).forEach(l=>{
   if(l.id==='x-termica')transform(l);
 });
 const c=d.chapters.find(ch=>ch.id==='termodinamica');
 c.subchapters.forEach(transform);
 const intro=c.subchapters.find(s=>s.id==='notiuni');
 intro.points.push('În două vase închise puse în comunicare, se conservă cantitatea totală de substanță: ν_total=ν₁+ν₂ (dacă nu există scurgeri sau reacții). Pentru formula presiunii finale prezentată aici, T este și ea constantă.');
 intro.memorator.push('Masa molară se notează μ (miu): ν=m/μ; densitatea gazului ideal ρ=pμ/(RT).');
 const calor=c.subchapters.find(s=>s.id==='calorimetrie');
 calor.points=[
   'Căldura Q este transferul de energie datorat diferenței de temperatură; Q>0 când sistemul primește căldură, Q<0 când cedează.',
   'Fără schimbare de fază: Q=mcΔT; capacitatea calorică totală C=mc; c are unitatea J/(kg·K).',
   'Într-un sistem izolat termic: ΣQ=0, incluzând calorimetrul când capacitatea sa calorică nu este neglijabilă.',
   'La schimbare de stare la temperatură constantă: topire Q=mλ; vaporizare Q=mλ_v; semnele se inversează la solidificare și condensare.',
   'Pentru gaze ideale: căldurile molare C_v, C_p satisfac C_p−C_v=R; căldura specifică masică c_V=C_v/μ.',
   'Pentru un amestec fără pierderi, temperatura de echilibru se determină din bilanțul căldurilor schimbate.'
 ];
 calor.formula='Q=mcΔT; C=mc; ΣQ=0 (sistem izolat); Q_topire=mλ; Q_vap=mλ_v; C_p−C_v=R';
 calor.memorator=[
   'Q>0 la încălzire / absorbție și Q<0 la răcire / cedare (convenția pentru sistemul studiat).',
   'C (J/K) – capacitatea calorică; c (J/(kg·K)) – căldura specifică masică; C_v, C_p – călduri molare (J/(mol·K)).',
   'În bilanț: Q_corpuri+Q_calorimetru+Q_exterior=0; dacă sistemul este izolat Q_exterior=0.',
   'Pentru același lichid fără pierderi: T_f=(m₁T₁+m₂T₂)/(m₁+m₂).',
   'La schimbări de fază, se însumează etapele cu mcΔT și cele cu mλ sau mλ_v.',
   'Pentru un amestec ideal de gaze: C_v,med=Σν_i C_v,i /Σν_i.',
   'Când μ apare în Termodinamică semnifică masa molară; la frecarea din Mecanică, μ este coeficientul de frecare.'
 ];
 const add={"methods":[{"id":"cal-calor-simplu","title":"Căldura schimbată fără schimbare de stare","topic":"Calorimetrie","level":"Fundamental","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Identifică masa m, căldura specifică c și temperaturile inițială și finală.","Calculează ΔT=T_f−T_i (diferența este aceeași în K și °C).","Aplică Q=mcΔT; semnul lui Q arată dacă corpul primește sau cedează căldură."],"formula":"Q=mc(T_f−T_i); [Q]=J; [c]=J/(kg·K)","warning":"Q<0 la răcire: nu înlocuim automat Q cu modulul fără să precizăm „căldură cedată”.","examples":[{"q":"Încălzim 2 kg de oțel (c=500 J/(kg·K)) de la 20 °C la 40 °C. Calculează căldura primită.","steps":["ΔT=40−20=20 K.","Q=mcΔT=2·500·20=20 000 J."],"answer":"20 kJ"},{"q":"0,5 kg de apă (c=4200 J/(kg·K)) se răcește de la 80 °C la 50 °C. Află Q al apei.","steps":["ΔT=50−80=−30 K.","Q=0,5·4200·(−30)=−63 000 J; corpul cedează 63 kJ."],"answer":"Q=−63 kJ (cedată: 63 kJ)"}],"practice":[{"q":"Câtă căldură primește 1 kg de apă când temperatura crește cu 10 K? c=4200 J/(kg·K).","hint":"Folosește Q=mcΔT.","steps":["Q=1·4200·10=42 000 J."],"answer":"42 kJ"},{"q":"O piesă de 0,2 kg cu c=500 J/(kg·K) se încălzește cu 30 K. Află Q.","hint":"Cântărește masa în kilograme.","steps":["Q=0,2·500·30=3000 J."],"answer":"3 kJ"},{"q":"Câtă căldură cedează 2 kg de apă răcită cu 5 K?","hint":"Semnul lui ΔT este negativ.","steps":["Q=2·4200·(−5)=−42 000 J."],"answer":"−42 kJ (modul 42 kJ)"},{"q":"Pentru Q=8400 J, m=0,5 kg și ΔT=4 K, află c.","hint":"Izolează c=Q/(mΔT).","steps":["c=8400/(0,5·4)=4200 J/(kg·K)."],"answer":"4200 J/(kg·K)"}]},{"id":"cal-capacitate","title":"Capacitatea calorică și căldura specifică","topic":"Calorimetrie","level":"Fundamental","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Distinge capacitatea calorică C (J/K) de căldura specifică c (J/(kg·K)).","Pentru un corp omogen, fără schimbare de stare: C=mc.","Apoi aplică Q=CΔT."],"formula":"C=mc; Q=CΔT","warning":"Capacitatea calorică C depinde de masa corpului; căldura specifică c este raportată la unitatea de masă.","examples":[{"q":"Un vas conține 0,25 kg apă, c=4200 J/(kg·K). Află capacitatea calorică a apei (fără vas).","steps":["C=mc=0,25·4200=1050 J/K."],"answer":"1050 J/K"},{"q":"Un corp cu C=800 J/K este încălzit cu 15 K. Câtă căldură primește?","steps":["Q=CΔT=800·15=12 000 J."],"answer":"12 kJ"}],"practice":[{"q":"0,5 kg de aluminiu cu c=900 J/(kg·K). Află C.","hint":"C=mc.","steps":["C=0,5·900=450 J/K."],"answer":"450 J/K"},{"q":"Un corp cu C=250 J/K se încălzește cu 8 K. Află Q.","hint":"Q=CΔT.","steps":["Q=250·8=2000 J."],"answer":"2 kJ"},{"q":"Un corp de 2 kg are capacitatea calorică 1000 J/K. Află c.","hint":"c=C/m.","steps":["c=1000/2=500 J/(kg·K)."],"answer":"500 J/(kg·K)"},{"q":"Un corp primește 3600 J și se încălzește cu 12 K. Află C.","hint":"C=Q/ΔT.","steps":["C=3600/12=300 J/K."],"answer":"300 J/K"}]},{"id":"cal-amestec","title":"Amestecul a două cantități ale aceluiași lichid","topic":"Calorimetrie","level":"Mediu","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Presupune amestec termic izolat, fără schimbare de stare și fără pierderi.","Scrie Q_cedat+Q_primit=0, folosind temperaturi cu semn.","Pentru același c, simplifică: T_f=(m₁T₁+m₂T₂)/(m₁+m₂)."],"formula":"m₁c(T_f−T₁)+m₂c(T_f−T₂)=0","warning":"T_f trebuie să fie între temperaturile inițiale când nu există reacții, pierderi sau schimbări de fază.","examples":[{"q":"Amestecăm 0,2 kg apă la 80 °C cu 0,3 kg apă la 20 °C. Află temperatura finală.","steps":["Bilanț: 0,2c(T_f−80)+0,3c(T_f−20)=0.","T_f=(0,2·80+0,3·20)/0,5=44 °C."],"answer":"44 °C","graph":"cal_mix36"},{"q":"0,4 kg apă la 60 °C și 0,6 kg apă la 20 °C sunt amestecate într-un vas ideal. Află T_f.","steps":["T_f=(m₁T₁+m₂T₂)/(m₁+m₂).","T_f=(0,4·60+0,6·20)/(1,0)=36 °C."],"answer":"36 °C"}],"practice":[{"q":"0,1 kg apă la 90 °C și 0,1 kg apă la 10 °C: T_f?","hint":"Masele sunt egale.","steps":["T_f=(90+10)/2=50 °C."],"answer":"50 °C"},{"q":"0,3 kg apă la 50 °C și 0,2 kg apă la 20 °C: T_f?","hint":"Medie ponderată cu masele.","steps":["T_f=(0,3·50+0,2·20)/0,5=38 °C."],"answer":"38 °C"},{"q":"Se amestecă mase egale de apă la 20 °C și 70 °C. T_f?","hint":"Media aritmetică.","steps":["T_f=(20+70)/2=45 °C."],"answer":"45 °C"},{"q":"0,5 kg apă la 60 °C se amestecă cu apă la 20 °C; temperatura finală este 40 °C. Află masa apei reci.","hint":"Scrie bilanțul: 0,5(40−60)+m(40−20)=0.","steps":["−10+20m=0 ⇒ m=0,5 kg."],"answer":"0,5 kg"}],"diagram":"cal_mix36"},{"id":"cal-calorimetru","title":"Bilanțul termic cu calorimetru","topic":"Calorimetrie","level":"Mediu","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Stabilește temperatura inițială a calorimetrului și capacitatea sa calorică C_cal.","Adaugă Q_cal=C_cal(T_f−T_cal,i) în bilanțul termic.","Scrie ΣQ=0 numai dacă sistemul total este izolat termic."],"formula":"Σmc(T_f−T_i)+C_cal(T_f−T_cal,i)=0","warning":"Calorimetrul nu este întotdeauna neglijabil; dacă absoarbe căldură, trebuie inclus în bilanț.","examples":[{"q":"Calorimetru cu C_cal=420 J/K și 0,2 kg apă la 20 °C primește 0,1 kg apă la 100 °C (c=4200). Află T_f.","steps":["Apa caldă: Q₁=0,1·4200(T_f−100).","Apa rece și vasul: Q₂=(0,2·4200+420)(T_f−20).","420(T_f−100)+1260(T_f−20)=0 ⇒ T_f=40 °C."],"answer":"40 °C"},{"q":"Calorimetrul este inițial la 20 °C și conține 0,2 kg apă la 20 °C. Se adaugă 0,1 kg apă la 80 °C; T_f=35 °C. Află C_cal.","steps":["Căldura cedată de apa caldă: 0,1·4200·(80−35)=18 900 J.","Apa rece primește 0,2·4200·(35−20)=12 600 J.","Vasul primește 6300 J la ΔT=15 K ⇒ C_cal=6300/15=420 J/K."],"answer":"420 J/K"}],"practice":[{"q":"Un vas cu C_cal=100 J/K se încălzește cu 10 K. Află Q_cal.","hint":"Q_cal=C_calΔT.","steps":["Q_cal=100·10=1000 J."],"answer":"1 kJ"},{"q":"0,1 kg apă (c=4200) și calorimetru cu C_cal=80 J/K sunt încălzite cu 5 K. Află Q_total.","hint":"Capacitățile se adună.","steps":["Q=(420+80)·5=2500 J."],"answer":"2,5 kJ"},{"q":"Un calorimetru primește 2000 J și se încălzește cu 20 K. Află C_cal.","hint":"C_cal=Q/ΔT.","steps":["C_cal=2000/20=100 J/K."],"answer":"100 J/K"},{"q":"Ce capacitate calorică are un vas de 0,5 kg cu c=400 J/(kg·K)?","hint":"C_cal=mc.","steps":["C_cal=0,5·400=200 J/K."],"answer":"200 J/K"}]},{"id":"cal-topire","title":"Topire și solidificare la temperatură constantă","topic":"Calorimetrie","level":"Mediu","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Verifică dacă substanța se află la temperatura de topire.","Pentru topire, Q_topire=mλ; pentru solidificare, Q=−mλ (algebric).","Dacă temperatura se modifică înainte ori după topire, adaugă segmente de tip mcΔT."],"formula":"Q_topire=mλ; Q_solidificare=−mλ","warning":"În timpul topirii unei substanțe pure la presiune constantă, temperatura rămâne constantă până la terminarea schimbării de fază.","examples":[{"q":"Se topesc complet 0,1 kg gheață la 0 °C. Se dă λ=334 kJ/kg. Câtă căldură este necesară?","steps":["Q=mλ=0,1·334=33,4 kJ."],"answer":"33,4 kJ","graph":"cal_phase36"},{"q":"Se solidifică 0,25 kg apă la 0 °C. λ=334 kJ/kg. Calculează Q al apei.","steps":["La solidificare corpul cedează căldură.","Q=−mλ=−0,25·334=−83,5 kJ."],"answer":"Q=−83,5 kJ"}],"practice":[{"q":"Câtă căldură necesită topirea a 0,2 kg gheață la 0 °C? λ=334 kJ/kg.","hint":"Q=mλ.","steps":["Q=0,2·334=66,8 kJ."],"answer":"66,8 kJ"},{"q":"Câtă căldură cedează 0,05 kg apă care îngheață la 0 °C?","hint":"Q=−mλ.","steps":["Q=−0,05·334=−16,7 kJ."],"answer":"−16,7 kJ"},{"q":"Dacă o masă de 0,3 kg necesită 90 kJ la topire, află λ.","hint":"λ=Q/m.","steps":["λ=90/0,3=300 kJ/kg."],"answer":"300 kJ/kg"},{"q":"Dacă λ=250 kJ/kg și Q=50 kJ, ce masă se topește?","hint":"m=Q/λ.","steps":["m=50/250=0,2 kg."],"answer":"0,2 kg"}],"diagram":"cal_phase36"},{"id":"cal-vaporizare","title":"Vaporizare și condensare","topic":"Calorimetrie","level":"Mediu","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Identifică temperatura de fierbere corespunzătoare presiunii.","La vaporizare izotermă: Q=mλ_v; la condensare: Q=−mλ_v.","Dacă lichidul se răcește ulterior, adaugă m c ΔT cu semnul corect."],"formula":"Q_vap=mλ_v; Q_cond=−mλ_v","warning":"La condensare căldura este cedată mediului; nu o confunda cu încălzirea sensibilă.","examples":[{"q":"Vaporizăm 0,02 kg apă la 100 °C. Se dă λ_v=2,26 MJ/kg. Află căldura absorbită.","steps":["Q=0,02·2,26·10⁶=45 200 J."],"answer":"45,2 kJ"},{"q":"Se condensează 0,01 kg vapori de apă la 100 °C, iar apa formată se răcește la 20 °C. Află Q (c=4200, λ_v=2,26 MJ/kg).","steps":["Condensare: Q₁=−0,01·2,26·10⁶=−22 600 J.","Răcirea apei: Q₂=0,01·4200·(20−100)=−3360 J.","Q_total=−25 960 J."],"answer":"Q=−25,96 kJ"}],"practice":[{"q":"Câtă căldură necesită vaporizarea a 0,1 kg apă la fierbere? λ_v=2,26 MJ/kg.","hint":"Q=mλ_v.","steps":["Q=0,1·2,26 MJ=226 kJ."],"answer":"226 kJ"},{"q":"Ce masă de apă se vaporizează cu 113 kJ? λ_v=2260 kJ/kg.","hint":"m=Q/λ_v.","steps":["m=113/2260=0,05 kg."],"answer":"0,05 kg"},{"q":"Prin condensarea a 0,05 kg de vapori se cedează 100 kJ. Află λ_v.","hint":"λ_v=|Q|/m.","steps":["λ_v=100/0,05=2000 kJ/kg."],"answer":"2 MJ/kg"},{"q":"Ce căldură cedează 0,02 kg abur prin condensare la temperatura de fierbere? λ_v=2,26 MJ/kg.","hint":"Căldura algebrică e negativă.","steps":["Q=−0,02·2260=−45,2 kJ."],"answer":"−45,2 kJ"}]},{"id":"cal-etape","title":"Încălzire în etape și graficul temperatură–căldură","topic":"Calorimetrie","level":"Avansat","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Împarte procesul în încălzire sensibilă, schimbări de fază și eventual alte încălziri.","Pentru etapele cu variația temperaturii folosește mcΔT; pentru platouri folosește mλ ori mλ_v.","Adună căldurile algebrice și interpretează segmentele graficului T(Q)."],"formula":"Q_total=ΣQ_i; Q_i=mcΔT sau mλ sau mλ_v","warning":"Pe platoul de topire, temperatura este constantă, dar căldura primită crește.","examples":[{"q":"Încălzim 0,2 kg gheață de la −10 °C până la apă la +20 °C. c_gheață=2100, c_apă=4200 J/(kg·K), λ=334 kJ/kg.","steps":["Gheață: Q₁=0,2·2100·10=4200 J.","Topire: Q₂=0,2·334 000=66 800 J.","Apă: Q₃=0,2·4200·20=16 800 J.","Q_total=87 800 J."],"answer":"87,8 kJ","graph":"cal_phase36"},{"q":"Se încălzesc 0,05 kg apă de la 20 °C până la vapori la 100 °C. c=4200, λ_v=2,26 MJ/kg.","steps":["Încălzirea lichidului: Q₁=0,05·4200·80=16,8 kJ.","Vaporizarea: Q₂=0,05·2260=113 kJ.","Q_total=129,8 kJ."],"answer":"129,8 kJ"}],"practice":[{"q":"Pentru 0,1 kg gheață −10→0 °C cu c_gheață=2100, află Q.","hint":"Nu are loc încă topirea.","steps":["Q=0,1·2100·10=2100 J."],"answer":"2,1 kJ"},{"q":"Pentru 0,1 kg gheață la 0 °C, λ=334 kJ/kg, află Q_topire.","hint":"Q=mλ.","steps":["Q=0,1·334=33,4 kJ."],"answer":"33,4 kJ"},{"q":"0,1 kg apă este încălzită de la 0 la 40 °C; c=4200. Află Q.","hint":"Q=mcΔT.","steps":["Q=0,1·4200·40=16 800 J."],"answer":"16,8 kJ"},{"q":"0,1 kg gheață la 0 °C se transformă în apă la 10 °C. λ=334 kJ/kg, c=4200. Află Q_total.","hint":"Adună topirea și încălzirea.","steps":["Q=0,1·334+0,1·4,2·10=33,4+4,2=37,6 kJ."],"answer":"37,6 kJ"}],"diagram":"cal_phase36"},{"id":"cal-joule","title":"Încălzirea electrică și randamentul transferului de căldură","topic":"Calorimetrie","level":"Mediu","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Calculează energia electrică furnizată Q_e=Pt=UIt.","Pentru randamentul η, numai Q_util=ηPt ajunge în corpul încălzit.","Egalizează Q_util=mcΔT (fără schimbări de fază)."],"formula":"Q_util=ηPt=mcΔT; P=UI","warning":"Fără a preciza η=1, nu presupunem automat că toată energia electrică ajunge în apă.","examples":[{"q":"Un încălzitor de 500 W funcționează 3 minute și transmite integral căldura către 1 kg apă (c=4200). Află ΔT.","steps":["t=3·60=180 s; Q=Pt=500·180=90 000 J.","ΔT=Q/(mc)=90 000/(1·4200)≈21,43 K."],"answer":"ΔT≈21,43 K"},{"q":"Un aparat cu P=1000 W și η=70% încălzește 2 kg apă timp de 5 minute. Află creșterea temperaturii (c=4200).","steps":["Q_util=0,70·1000·300=210 000 J.","ΔT=210 000/(2·4200)=25 K."],"answer":"25 K"}],"practice":[{"q":"Un radiator de 200 W funcționează 2 minute. Câtă energie furnizează?","hint":"Q=Pt.","steps":["Q=200·120=24 000 J."],"answer":"24 kJ"},{"q":"Încălzirea necesită 60 kJ; sursa are P=500 W, η=1. Cât durează?","hint":"t=Q/P.","steps":["t=60000/500=120 s."],"answer":"120 s"},{"q":"Sursa furnizează 100 kJ, din care apa primește 80 kJ. Determină η.","hint":"η=Q_util/Q_furnizat.","steps":["η=80/100=0,8=80%."],"answer":"80%"},{"q":"0,5 kg apă primește 42 kJ, c=4200 J/(kg·K). Află ΔT.","hint":"ΔT=Q/(mc).","steps":["ΔT=42000/(0,5·4200)=20 K."],"answer":"20 K"}]},{"id":"cal-coefmol","title":"Căldurile molare C_v și C_p","topic":"Calorimetrie","level":"Mediu","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Pentru gaz ideal, precizează tipul procesului: la volum constant Q=νC_vΔT, la presiune constantă Q=νC_pΔT.","Pentru un gaz ideal, capacitățile calorice molare satisfac C_p−C_v=R (relația Mayer).","Atenție la unități: C_v și C_p în J/(mol·K), iar căldura specifică masică c_V=C_v/μ."],"formula":"Q_V=νC_vΔT; Q_p=νC_pΔT; C_p−C_v=R","warning":"C_v și C_p sunt călduri molare; C fără indice, al unui corp, este capacitatea calorică totală.","examples":[{"q":"2 mol de gaz ideal monoatomic se încălzesc izocor cu 10 K. C_v=3R/2, R=8,31. Află Q.","steps":["C_v=3·8,31/2=12,465 J/(mol·K).","Q=νC_vΔT=2·12,465·10=249,3 J."],"answer":"249,3 J"},{"q":"1 mol de gaz ideal diatomic, fără vibrații activate, este încălzit izobar cu 20 K. C_p=7R/2. Află Q.","steps":["C_p=7·8,31/2=29,085 J/(mol·K).","Q=1·29,085·20=581,7 J."],"answer":"581,7 J"}],"practice":[{"q":"Gaz ideal monoatomic: C_v=3R/2, R=8,31. Află C_v.","hint":"C_v=1,5R.","steps":["C_v=12,465 J/(mol·K)."],"answer":"12,465 J/(mol·K)"},{"q":"Gaz ideal monoatomic: află C_p dacă C_v=3R/2.","hint":"C_p=C_v+R.","steps":["C_p=5R/2."],"answer":"5R/2"},{"q":"ν=0,5 mol, C_v=20 J/(mol·K), ΔT=10 K. Află Q_V.","hint":"Q_V=νC_vΔT.","steps":["Q_V=0,5·20·10=100 J."],"answer":"100 J"},{"q":"Gaz ideal: C_p=29 J/(mol·K) și R=8,31. Află C_v.","hint":"Mayer: C_v=C_p−R.","steps":["C_v=29−8,31=20,69 J/(mol·K)."],"answer":"20,69 J/(mol·K)"}]},{"id":"cal-amestec-gaze","title":"căldura molară a amestecurilor de gaze","topic":"Calorimetrie","level":"Avansat","chapter":"termodinamica","subchapter":"calorimetrie","guide":["Pentru amestec de gaze ideale, energia internă este suma energiilor interne ale componentelor.","Calculează ΔU=Σν_i C_v,i ΔT, dacă toate componentele au aceeași ΔT.","Coeficientul molar mediu: C_v,med=Σν_i C_v,i/Σν_i."],"formula":"C_v,med=(Σν_i C_v,i)/(Σν_i); ΔU=ν_total C_v,med ΔT","warning":"Nu face media aritmetică simplă a coeficienților când cantitățile de substanță diferă.","examples":[{"q":"Un amestec de 1 mol He (C_v=3R/2) și 2 mol N₂ (C_v=5R/2) este încălzit cu 10 K. Află ΔU (R=8,31).","steps":["Contribuții: ν₁C_v,1=1·1,5R; ν₂C_v,2=2·2,5R.","ΔU=(1,5+5)·8,31·10=540,15 J."],"answer":"540,15 J"},{"q":"1 mol He și 1 mol N₂, la temperaturi pentru care C_v,He=3R/2 și C_v,N₂=5R/2, cresc cu 20 K. Află ΔU.","steps":["ν₁C_v,1+ν₂C_v,2=(1,5+2,5)R=4R.","ΔU=4·8,31·20=664,8 J."],"answer":"664,8 J"}],"practice":[{"q":"1 mol He și 1 mol N₂ cu C_v=1,5R și 2,5R. Află C_v,med.","hint":"Medie ponderată cu molii.","steps":["C_v,med=(1,5R+2,5R)/2=2R."],"answer":"2R"},{"q":"2 mol He și 1 mol N₂ cu C_v=1,5R și 2,5R. Află C_v,med.","hint":"Adună ν_i C_v,i.","steps":["C_v,med=(3R+2,5R)/3=11R/6."],"answer":"11R/6"},{"q":"Un gaz ideal cu ν=2 mol, C_v=20 J/(mol·K) se încălzește cu 5 K. Află ΔU.","hint":"ΔU=νC_vΔT.","steps":["ΔU=2·20·5=200 J."],"answer":"200 J"},{"q":"Două gaze ideale, fiecare 1 mol, au C_v de 12 și 20 J/(mol·K). Află C_v,med.","hint":"Media este ponderată, aici mase molare nu contează.","steps":["C_v,med=(12+20)/2=16 J/(mol·K)."],"answer":"16 J/(mol·K)"}]}],"problems":[{"id":"CAL01","title":"Căldură primită","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"cal-calor-simplu","question":"1 kg apă (c=4200 J/(kg·K)) este încălzită cu 5 K. Căldura primită este:","options":["4,2 kJ","21 kJ","42 kJ","210 kJ"],"correct":1,"steps":["Q=mcΔT=1·4200·5=21 000 J."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL02","title":"Răcirea unui corp","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"cal-calor-simplu","question":"0,2 kg de metal (c=500 J/(kg·K)) se răcește cu 10 K. Căldura algebrică este:","options":["−1000 J","+1000 J","−100 J","+100 J"],"correct":0,"steps":["Q=mcΔT=0,2·500·(−10)=−1000 J."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL03","title":"Capacitate calorică","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"cal-capacitate","question":"Capacitatea calorică a 2 kg de material cu c=300 J/(kg·K) este:","options":["150 J/K","300 J/K","600 J/K","1200 J/K"],"correct":2,"steps":["C=mc=2·300=600 J/K."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL04","title":"Temperatura amestecului","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"cal-amestec","question":"Mase egale de apă la 20 °C și 80 °C se amestecă adiabatic. T_f este:","options":["20 °C","40 °C","50 °C","80 °C"],"correct":2,"steps":["Pentru mase egale și același c, T_f=(20+80)/2=50 °C."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL05","title":"Căldura calorimetrului","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"cal-calorimetru","question":"Un calorimetru cu C_cal=150 J/K se încălzește cu 20 K. Câtă căldură primește?","options":["150 J","300 J","1,5 kJ","3 kJ"],"correct":3,"steps":["Q_cal=C_calΔT=150·20=3000 J."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL06","title":"Topirea gheții","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"cal-topire","question":"Pentru topirea a 0,1 kg gheață la 0 °C (λ=334 kJ/kg), Q este:","options":["3,34 kJ","33,4 kJ","334 kJ","3340 kJ"],"correct":1,"steps":["Q=mλ=0,1·334=33,4 kJ."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL07","title":"Condensarea vaporilor","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"cal-vaporizare","question":"La condensarea a 0,02 kg vapori la temperatura de fierbere, λ_v=2,26 MJ/kg. Q al vaporilor este:","options":["+45,2 kJ","−4,52 kJ","−45,2 kJ","+4,52 kJ"],"correct":2,"steps":["Q=−mλ_v=−0,02·2260 kJ=−45,2 kJ."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL08","title":"Trei etape de încălzire","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Avansat","goals":["bac","poli","umf","pompieri"],"method":"cal-etape","question":"0,1 kg de gheață la 0 °C se topește și apa se încălzește la 10 °C; λ=334 kJ/kg, c=4200 J/(kg·K). Q total:","options":["33,4 kJ","37,6 kJ","42 kJ","75,4 kJ"],"correct":1,"steps":["Q=0,1·334+0,1·4,2·10=33,4+4,2=37,6 kJ."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL09","title":"Energie electrică","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"cal-joule","question":"Un rezistor de încălzire de 300 W funcționează 2 minute. Energia furnizată este:","options":["600 J","3600 J","36 kJ","60 kJ"],"correct":2,"steps":["Q=Pt=300·120=36 000 J."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL10","title":"Randament încălzire","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"cal-joule","question":"Un aparat furnizează 100 kJ electrici, iar apa primește 75 kJ. Randamentul este:","options":["25%","50%","75%","100%"],"correct":2,"steps":["η=75/100=0,75=75%."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL11","title":"Coeficienți molari","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"cal-coefmol","question":"Pentru un gaz ideal, relația Mayer dintre Căldurile molare este:","options":["C_p−C_v=R","C_p+C_v=R","C_v−C_p=R","C_p/C_v=R"],"correct":0,"steps":["C_p−C_v=R, cu R în J/(mol·K)."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL12","title":"Gaz monoatomic izocor","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"cal-coefmol","question":"1 mol gaz ideal monoatomic este încălzit izocor cu 10 K; C_v=3R/2, R=8,31. Q este:","options":["83,1 J","124,65 J","249,3 J","415,5 J"],"correct":1,"steps":["Q=νC_vΔT=1·(3·8,31/2)·10=124,65 J."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL13","title":"Bilanț termic","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"cal-amestec","question":"0,2 kg apă la 80 °C și 0,3 kg apă la 20 °C sunt amestecate fără pierderi. T_f:","options":["36 °C","40 °C","44 °C","50 °C"],"correct":2,"steps":["T_f=(0,2·80+0,3·20)/0,5=44 °C."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL14","title":"Încălzire cu topire","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Avansat","goals":["bac","poli","umf","pompieri"],"method":"cal-etape","question":"0,1 kg gheață la −10 °C se încălzește până la 0 °C și se topește. c_gheață=2100 J/(kg·K), λ=334 kJ/kg. Q este:","options":["33,4 kJ","35,5 kJ","37,6 kJ","54,4 kJ"],"correct":1,"steps":["Încălzire: 0,1·2100·10=2,1 kJ; topire: 33,4 kJ; total 35,5 kJ."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL15","title":"Amestec de gaze","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Avansat","goals":["bac","poli","umf","pompieri"],"method":"cal-amestec-gaze","question":"Un mol He (C_v=3R/2) și un mol N₂ (C_v=5R/2) au aceeași creștere ΔT. C_v,med este:","options":["R","3R/2","2R","5R/2"],"correct":2,"steps":["C_v,med=(1,5R+2,5R)/2=2R."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."},{"id":"CAL16","title":"Calorimetrul neglijat","topic":"Termodinamică","chapter":"termodinamica","subchapter":"calorimetrie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"cal-calorimetru","question":"Într-un calorimetru neizolat termic, ce relație este sigur valabilă?","options":["ΣQ=0 pentru corpuri","Q_cedat=Q_primit întotdeauna","ΣQ poate fi nenulă din cauza schimbului cu mediul","T_f este mereu media aritmetică"],"correct":2,"steps":["Când există schimb de căldură cu mediul, bilanțul intern include și căldura schimbată cu exteriorul; suma doar pentru corpurile analizate nu este obligatoriu zero."],"mistake":"Verifică unitățile, semnul lui Q și ipotezele de izolare termică."}]};
 d.mechanicsMethods.push(...add.methods);
 d.problems.push(...add.problems);
 calor.methods.push(...add.methods.map(m=>m.id));
 d.calorimetryTestIds=add.problems.slice(0,12).map(p=>p.id);
 d.version='3.6.0';
})();


/* TERMODINAMICĂ — v3.7: Principiul I și transformările gazului ideal. */
(()=>{
 const d=window.FIZICA_DATE;
 const tr=d.chapters.find(c=>c.id==='termodinamica').subchapters.find(x=>x.id==='transformari');
 const update={"methods":[{"id":"tr-principiul-I","title":"Principiul I: convenția semnelor","topic":"Termodinamică","level":"Fundamental","chapter":"termodinamica","subchapter":"transformari","guide":["Alegem convenția: L>0 când gazul efectuează lucru mecanic; Q>0 când gazul primește căldură.","Scriem ΔU=Q−L, unde U este energia internă, diferită de energia mecanică E.","Înlocuim mărimile algebrice și verificăm semnele."],"formula":"ΔU=Q−L; Q=ΔU+L; [Q]=[L]=[U]=J","warning":"L din termodinamică este lucrul mecanic efectuat de gaz; nu reprezintă căldura latentă λ.","examples":[{"q":"Un gaz primește Q=350 J și efectuează L=120 J. Calculează ΔU.","steps":["Q=+350 J, fiind primit de gaz; L=+120 J, fiind efectuat de gaz.","ΔU=Q−L=350−120=230 J."],"answer":"ΔU=+230 J"},{"q":"Un gaz cedează 80 J și este comprimat, asupra sa efectuându-se un lucru de 200 J. Află ΔU.","steps":["Căldura cedată: Q=−80 J. La comprimare, lucrul efectuat de gaz este L=−200 J.","ΔU=−80−(−200)=+120 J."],"answer":"ΔU=+120 J"}],"practice":[{"q":"Q=500 J, L=175 J. Află ΔU.","hint":"ΔU=Q−L.","steps":["ΔU=500−175=325 J."],"answer":"325 J"},{"q":"ΔU=80 J și gazul efectuează L=40 J. Calculează Q.","hint":"Q=ΔU+L.","steps":["Q=80+40=120 J."],"answer":"120 J"},{"q":"Gazul cedează Q=−150 J și se destinde efectuând L=50 J. Află ΔU.","hint":"Înlocuiește semnele algebrice.","steps":["ΔU=−150−50=−200 J."],"answer":"−200 J"},{"q":"Asupra gazului se efectuează 60 J și acesta primește Q=20 J. Află ΔU.","hint":"L<0 pentru lucru făcut asupra gazului.","steps":["L=−60 J; ΔU=20−(−60)=80 J."],"answer":"80 J"}]},{"id":"tr-energia-interna","title":"Variația energiei interne a unui gaz ideal","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"transformari","guide":["Identificăm căldura molară C_v și cantitatea de substanță ν.","Folosim faptul că U depinde numai de temperatura absolută pentru gazul ideal.","Calculăm ΔU=νC_v(T₂−T₁), indiferent de tipul transformării."],"formula":"ΔU=νC_vΔT; monoatomic: C_v=3R/2; diatomic (fără vibrații): C_v=5R/2","warning":"Gazul ideal își poate modifica energia internă și când presiunea sau volumul nu sunt constante; ΔU depinde numai de ΔT.","examples":[{"q":"Un mol de gaz ideal monoatomic se încălzește cu 40 K. R=8,31 J/(mol·K). Determină ΔU.","steps":["C_v=3R/2=12,465 J/(mol·K).","ΔU=1·12,465·40=498,6 J."],"answer":"ΔU=+498,6 J"},{"q":"Doi moli de gaz ideal diatomic se răcesc cu 10 K; C_v=5R/2. Calculează ΔU.","steps":["C_v=5·8,31/2=20,775 J/(mol·K).","ΔT=−10 K, deci ΔU=2·20,775·(−10)=−415,5 J."],"answer":"ΔU=−415,5 J"}],"practice":[{"q":"ν=1 mol, C_v=20 J/(mol·K), ΔT=15 K. Află ΔU.","hint":"Produsul νC_vΔT.","steps":["ΔU=1·20·15=300 J."],"answer":"300 J"},{"q":"ν=2 mol, C_v=12,5 J/(mol·K), ΔT=−8 K. Află ΔU.","hint":"Temperatura scade.","steps":["ΔU=2·12,5·(−8)=−200 J."],"answer":"−200 J"},{"q":"Gaz ideal cu ν=0,5 mol, C_v=3R/2, R=8,31, ΔT=20 K. Află ΔU.","hint":"ΔU=ν·(3R/2)·ΔT.","steps":["ΔU=0,5·12,465·20=124,65 J."],"answer":"124,65 J"},{"q":"ΔU=240 J, ν=2 mol, C_v=20 J/(mol·K). Află ΔT.","hint":"Izolează ΔT.","steps":["ΔT=240/(2·20)=6 K."],"answer":"6 K"}]},{"id":"tr-izocora","title":"Transformarea izocoră: V constant","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"transformari","guide":["Verificăm V₁=V₂; în diagrama p–V izocora este o dreaptă verticală.","La ν constantă, p/T este constant, cu T în kelvini.","Lucrul mecanic L=0; din Principiul I rezultă Q=ΔU=νC_vΔT."],"formula":"V=const.; p₁/T₁=p₂/T₂; L=0; Q=ΔU=νC_vΔT","warning":"Izocoră nu înseamnă presiune constantă. Q=0 numai dacă ΔT=0 pentru un gaz ideal cu C_v>0.","examples":[{"q":"Un gaz ideal într-un vas rigid are p₁=100 kPa la T₁=300 K. Este încălzit la T₂=450 K. Determină p₂.","steps":["V și ν sunt constante, astfel p₂=p₁T₂/T₁.","p₂=100·450/300=150 kPa."],"answer":"p₂=150 kPa","graph":"tr_pt37"},{"q":"Un mol de gaz ideal monoatomic se încălzește izocor cu 40 K. Calculează Q și L (R=8,31).","steps":["La izocoră L=0.","Q=νC_vΔT=1·(3·8,31/2)·40=498,6 J."],"answer":"Q=+498,6 J; L=0"}],"practice":[{"q":"p₁=120 kPa, T₁=300 K, T₂=350 K, V constant. Află p₂.","hint":"p/T=constant.","steps":["p₂=120·350/300=140 kPa."],"answer":"140 kPa"},{"q":"Un gaz se răcește izocor cu 20 K; ν=1 mol, C_v=20 J/(mol·K). Află Q.","hint":"L=0.","steps":["Q=ΔU=1·20·(−20)=−400 J."],"answer":"−400 J"},{"q":"Un vas rigid conține gaz ideal cu p₁=200 kPa, T₁=400 K. La p₂=150 kPa, află T₂.","hint":"T₂=T₁p₂/p₁.","steps":["T₂=400·150/200=300 K."],"answer":"300 K"},{"q":"La o izocoră, gazul primește Q=150 J. Află L și ΔU.","hint":"L=0 și ΔU=Q.","steps":["L=0; ΔU=+150 J."],"answer":"0 J; 150 J"}],"diagram":"tr_izocor37"},{"id":"tr-izobara","title":"Transformarea izobară: p constant","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"transformari","guide":["Verificăm p₁=p₂; în diagrama p–V izobara este orizontală.","La ν constantă, V/T este constant; ΔT se ia în kelvini.","Lucrul mecanic efectuat de gaz: L=p(V₂−V₁)=νRΔT; apoi Q=νC_pΔT."],"formula":"p=const.; V₁/T₁=V₂/T₂; L=pΔV=νRΔT; Q=νC_pΔT","warning":"Când gazul este comprimat izobar, ΔV<0, astfel L<0. Folosește Pa și m³ sau echivalența 1 kPa·L=1 J.","examples":[{"q":"Un gaz se destinde izobar la p=200 kPa de la V₁=2 L la V₂=5 L. Află L.","steps":["ΔV=5−2=3 L=0,003 m³.","L=pΔV=200 000·0,003=600 J."],"answer":"L=+600 J","graph":"tr_izobar37"},{"q":"Un mol de gaz ideal monoatomic se încălzește izobar cu 20 K. Calculează ΔU, L și Q (R=8,31).","steps":["ΔU=ν(3R/2)ΔT=249,3 J.","L=νRΔT=166,2 J.","Q=ΔU+L=415,5 J (=ν·5R/2·ΔT)."],"answer":"ΔU=249,3 J; L=166,2 J; Q=415,5 J"}],"practice":[{"q":"La p=100 kPa, volumul crește cu 4 L. Află L.","hint":"1 kPa·L=1 J.","steps":["L=100·4=400 J."],"answer":"400 J"},{"q":"Gazul se comprimă izobar de la 6 L la 2 L, p=150 kPa. Află L.","hint":"ΔV=−4 L.","steps":["L=150·(−4)=−600 J."],"answer":"−600 J"},{"q":"La p constant, gazul trece din (V₁=3 L,T₁=300 K) la T₂=400 K. Află V₂.","hint":"V₂=V₁T₂/T₁.","steps":["V₂=3·400/300=4 L."],"answer":"4 L"},{"q":"ν=2 mol, R=8,31, încălzire izobară ΔT=10 K. Află L.","hint":"L=νRΔT.","steps":["L=2·8,31·10=166,2 J."],"answer":"166,2 J"}],"diagram":"tr_izobar37"},{"id":"tr-izoterma","title":"Transformarea izotermă: T constant","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"transformari","guide":["Temperatura absolută și cantitatea de substanță rămân constante; pV=constant.","Pe diagrama p–V, izoterma este hiperbolă echilateră, cu asimptotele axelor p=0 și V=0.","La gaz ideal ΔU=0; în proces cvasistatic izoterm L=νRT ln(V₂/V₁)=p₁V₁ ln(V₂/V₁), deci Q=L."],"formula":"T=const.; p₁V₁=p₂V₂; ΔU=0; Q=L=νRT ln(V₂/V₁)","warning":"Formula logaritmică a lucrului presupune transformare cvasistatică a gazului ideal; graficul nu trece prin V=0.","examples":[{"q":"Un mol de gaz ideal se destinde izoterm la 300 K, volumul dublându-se. Află L și Q, cu ln2≈0,693, R=8,31.","steps":["ΔU=0 fiindcă T este constantă.","L=νRT ln2=1·8,31·300·0,693≈1727,6 J.","Q=L>0: gazul primește căldură."],"answer":"L≈Q≈1,728 kJ","graph":"tr_izoterm37"},{"q":"Un gaz ideal cu p₁=300 kPa, V₁=2 L se destinde izoterm la V₂=6 L. Află p₂ și L, ln3≈1,099.","steps":["p₂=p₁V₁/V₂=300·2/6=100 kPa.","p₁V₁=300·2=600 J; L=600 ln3≈659,4 J."],"answer":"p₂=100 kPa; L≈659,4 J"}],"practice":[{"q":"p₁=200 kPa, V₁=3 L; izoterm, V₂=6 L. Află p₂.","hint":"p₁V₁=p₂V₂.","steps":["p₂=200·3/6=100 kPa."],"answer":"100 kPa"},{"q":"Un mol de gaz ideal la 300 K este comprimat izoterm la jumătate din volum. Determină semnul lui Q.","hint":"ln(1/2)<0.","steps":["L=νRT ln(1/2)<0, ΔU=0 și Q=L<0: gazul cedează căldură."],"answer":"Q<0"},{"q":"La destindere izotermă, gazul efectuează L=500 J. Află ΔU și Q.","hint":"Pentru gaz ideal ΔU=0.","steps":["Q=ΔU+L=500 J."],"answer":"ΔU=0; Q=500 J"},{"q":"p₁=150 kPa la V₁=4 L; comprimare izotermă la V₂=2 L. Află p₂.","hint":"Raportul volumelor.","steps":["p₂=150·4/2=300 kPa."],"answer":"300 kPa"}],"diagram":"tr_izoterm37"},{"id":"tr-grafice","title":"Lucrul mecanic dintr-un grafic p(V)","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"transformari","guide":["Într-o transformare cvasistatică, L este aria algebrică dintre curba p(V) și axa volumului.","La destindere dV>0 rezultă L>0; la comprimare dV<0 rezultă L<0.","Pentru o dreaptă p(V), aria este trapezul: L=(p₁+p₂)(V₂−V₁)/2."],"formula":"L=∫p dV; linie dreaptă: L=(p₁+p₂)(V₂−V₁)/2","warning":"Aria geometrică este pozitivă; semnul lucrului depinde de sensul parcurs de transformare.","examples":[{"q":"Presiunea crește liniar de la 100 la 200 kPa când V trece de la 2 L la 4 L. Calculează L.","steps":["Graficul p(V) delimitează un trapez.","L=(100+200)/2·(4−2)=150·2=300 J."],"answer":"L=+300 J","graph":"tr_trapez37"},{"q":"Un gaz este comprimat liniar de la (V₁=5 L,p₁=300 kPa) la (V₂=2 L,p₂=100 kPa). Calculează L.","steps":["Presiunea medie pe segmentul drept este (300+100)/2=200 kPa.","ΔV=2−5=−3 L, deci L=200·(−3)=−600 J."],"answer":"L=−600 J"}],"practice":[{"q":"Presiune constantă 250 kPa, ΔV=2 L. Află aria și L.","hint":"Dreptunghi.","steps":["L=250·2=500 J."],"answer":"500 J"},{"q":"Segment drept: p₁=100 kPa, p₂=300 kPa, V₁=1 L, V₂=3 L. Află L.","hint":"Trapez.","steps":["L=(100+300)/2·(3−1)=400 J."],"answer":"400 J"},{"q":"Un gaz este comprimat la p=100 kPa de la 5 L la 2 L. Află L.","hint":"ΔV<0.","steps":["L=100·(2−5)=−300 J."],"answer":"−300 J"},{"q":"O izocoră se trasează vertical pe diagrama p–V. Cât este L?","hint":"ΔV=0.","steps":["L=0: nu există arie cu lățime în V."],"answer":"0 J"}],"diagram":"tr_trapez37"},{"id":"tr-adiabata","title":"Transformarea adiabatică reversibilă","topic":"Termodinamică","level":"Avansat","chapter":"termodinamica","subchapter":"transformari","guide":["Într-o adiabatică, Q=0; din Principiul I ΔU=−L.","Pentru gaz ideal cu C_p, C_v constante și adiabatică reversibilă, pV^γ=constant, unde γ=C_p/C_v.","Determinăm presiunea sau temperatura finală și lucrul mecanic din variația energiei interne."],"formula":"Q=0; pV^γ=const. (reversibil); TV^(γ−1)=const.; L=−νC_vΔT","warning":"pV^γ=const. nu este valabilă pentru orice adiabatică ireversibilă; este necesară ipoteza de reversibilitate (cvasistatică).","examples":[{"q":"Un gaz ideal se comprimă adiabatic reversibil cu exponent γ=2: p₁=100 kPa, V₁=2 L, V₂=1 L. Află p₂.","steps":["p₁V₁²=p₂V₂².","p₂=100·(2/1)²=400 kPa."],"answer":"p₂=400 kPa","graph":"tr_adiabat37"},{"q":"Un mol de gaz ideal monoatomic (C_v=3R/2) se răcește adiabatic de la 300 K la 240 K. Află L, R=8,31.","steps":["Q=0.","ΔU=νC_v(T₂−T₁)=1·12,465·(−60)=−747,9 J.","L=−ΔU=+747,9 J."],"answer":"L=+747,9 J"}],"practice":[{"q":"O destindere adiabatică are ΔU=−150 J. Află L.","hint":"Q=0 și ΔU=−L.","steps":["L=150 J."],"answer":"150 J"},{"q":"Comprimare adiabatică: L=−250 J. Află ΔU.","hint":"ΔU=−L.","steps":["ΔU=250 J."],"answer":"+250 J"},{"q":"p₁=100 kPa, V₁=4 L, V₂=2 L, γ=2, proces adiabatic reversibil. Află p₂.","hint":"pV²=const.","steps":["p₂=100·(4/2)²=400 kPa."],"answer":"400 kPa"},{"q":"Într-o adiabatică, câtă căldură trece prin pereți?","hint":"Definiția Q=0.","steps":["Q=0, indiferent dacă T variază."],"answer":"0 J"}],"diagram":"tr_adiabat37"},{"id":"tr-doua-stari","title":"Recunoașterea transformărilor în diagrame p–V, V–T, p–T","topic":"Termodinamică","level":"Mediu","chapter":"termodinamica","subchapter":"transformari","guide":["Identifică mărimile de pe fiecare axă și unitățile lor.","Izocoră: p∝T, izobară: V∝T, izotermă: p∝1/V (ν constantă).","Folosește temperaturi absolute; la reprezentări în °C, extrapolarea spre origine nu este validă."],"formula":"izocoră: p/T=const.; izobară: V/T=const.; izotermă: pV=const.","warning":"O dreaptă prin originea unui grafic p–T (T în K) este izocoră, nu izobară.","examples":[{"q":"În diagrama p–T, un gaz evoluează pe o dreaptă care trece prin origine (T în K). Ce mărime rămâne constantă?","steps":["Din pV=νRT rezultă p=(νR/V)T.","Panta p/T=νR/V este constantă, deci V este constant."],"answer":"Transformare izocoră","graph":"tr_pt37"},{"q":"În diagrama V–T (T în K), graficul este o dreaptă prin origine. Ce mărime rămâne constantă?","steps":["Din V=(νR/p)T rezultă că V/T=νR/p.","Panta constantă implică p constant."],"answer":"Transformare izobară"}],"practice":[{"q":"Pe p–V se vede un segment orizontal. Ce transformare este?","hint":"p nu variază.","steps":["p=constant: izobară."],"answer":"Izobară"},{"q":"Pe p–V se vede un segment vertical. Ce transformare este?","hint":"V nu variază.","steps":["V=constant: izocoră."],"answer":"Izocoră"},{"q":"Pe V–T (T în K) o dreaptă trece prin origine. Ce transformare este?","hint":"V/T const.","steps":["La ν fixă, p=constant."],"answer":"Izobară"},{"q":"Pe p–V, p este invers proporțională cu V. Ce transformare este?","hint":"pV const.","steps":["Pentru gaz ideal și ν fixă, T=constant."],"answer":"Izotermă"}],"diagram":"tr_pt37"},{"id":"tr-ciclu","title":"Lucrul mecanic într-un ciclu în diagrama p(V)","topic":"Termodinamică","level":"Avansat","chapter":"termodinamica","subchapter":"transformari","guide":["Un ciclu închide curba: starea finală coincide cu cea inițială, astfel ΔU_ciclu=0.","Lucrul mecanic al ciclului este aria algebrică încadrată de contur: sens orar L>0, sens antiorar L<0.","Prin Principiul I, Q_total=L_total."],"formula":"ΔU_ciclu=0; L_ciclu=∮p dV; Q_total=L_ciclu","warning":"L_ciclu este lucru algebric; căldura totală Q_total este bilanțul Q_primite+Q_cedate, nu doar căldura primită de la sursă.","examples":[{"q":"Un ciclu dreptunghiular orar are p_sus=300 kPa, p_jos=100 kPa, V_st=2 L, V_dr=4 L. Află L_ciclu.","steps":["Aria = (300−100)·(4−2)=400 kPa·L=400 J.","Parcurgerea este orară, deci L_ciclu=+400 J.","ΔU_ciclu=0 și Q_total=+400 J."],"answer":"L_ciclu=+400 J","graph":"tr_ciclu37"},{"q":"Același ciclu este parcurs în sens antiorar. Află lucrul și căldura totală.","steps":["Aria geometrică rămâne 400 J.","Sensul este antiorar: L_ciclu=−400 J.","La ciclu ΔU=0, deci Q_total=−400 J."],"answer":"L_ciclu=Q_total=−400 J"}],"practice":[{"q":"Ciclu dreptunghiular orar: Δp=50 kPa, ΔV=3 L. Află L.","hint":"Aria dreptunghiului.","steps":["L=50·3=150 J."],"answer":"150 J"},{"q":"Un ciclu complet are L_ciclu=200 J. Cât este ΔU?","hint":"Starea finală=inițială.","steps":["ΔU_ciclu=0."],"answer":"0 J"},{"q":"Într-un ciclu L_ciclu=−80 J. Află Q_total.","hint":"Q_total=ΔU+L.","steps":["Q_total=−80 J."],"answer":"−80 J"},{"q":"Ciclu dreptunghiular antiorar: p_sus=250 kPa,p_jos=150 kPa, V₂−V₁=2 L. Află L.","hint":"Aria și semnul.","steps":["L=−(250−150)·2=−200 J."],"answer":"−200 J"}],"diagram":"tr_ciclu37"},{"id":"tr-succesiune","title":"Transformări succesive și bilanțul energetic","topic":"Termodinamică","level":"Avansat","chapter":"termodinamica","subchapter":"transformari","guide":["Desenăm toate stările și indicăm ce parametru rămâne constant pe fiecare segment.","Pe fiecare etapă calculăm ΔU_i, L_i, Q_i, cu aceeași convenție de semn.","Adunăm algebric: ΔU_total=ΣΔU_i, L_total=ΣL_i, Q_total=ΣQ_i."],"formula":"ΔU_total=ΣΔU_i; L_total=ΣL_i; Q_total=ΔU_total+L_total","warning":"Nu presupune că suma lucrurilor este zero doar pentru că starea finală revine la temperatura inițială.","examples":[{"q":"Un mol de gaz monoatomic este încălzit izocor cu 20 K, apoi izobar cu încă 20 K. Determină ΔU_total,L_total,Q_total; R=8,31.","steps":["Etapa 1: ΔU₁=1·(3R/2)·20=249,3 J; L₁=0; Q₁=249,3 J.","Etapa 2: ΔU₂=249,3 J; L₂=νR·20=166,2 J; Q₂=415,5 J.","Total: ΔU=498,6 J; L=166,2 J; Q=664,8 J."],"answer":"ΔU=498,6 J; L=166,2 J; Q=664,8 J"},{"q":"Un gaz ideal primește Q₁=100 J într-o izocoră, apoi efectuează L₂=60 J într-o destindere izotermă. Află bilanțul total.","steps":["Izocoră: ΔU₁=Q₁=100 J, L₁=0.","Izotermă ideală: ΔU₂=0; Q₂=L₂=60 J.","În total: ΔU=100 J, L=60 J, Q=160 J."],"answer":"ΔU=100 J; L=60 J; Q=160 J"}],"practice":[{"q":"Etapa 1: ΔU₁=50 J,L₁=0; etapa 2: ΔU₂=0,L₂=30 J. Află Q_total.","hint":"Adună ΔU și L.","steps":["Q_total=(50+0)+(0+30)=80 J."],"answer":"80 J"},{"q":"Două etape au L₁=100 J și L₂=−40 J. Află L_total.","hint":"Sumă algebrică.","steps":["L_total=100−40=60 J."],"answer":"60 J"},{"q":"Etapa 1: Q₁=80 J,L₁=30 J; etapa 2: Q₂=−20 J,L₂=−10 J. Află ΔU_total.","hint":"ΔU_i=Q_i−L_i.","steps":["ΔU₁=50 J; ΔU₂=−10 J; total 40 J."],"answer":"40 J"},{"q":"Un sistem revine la temperatura inițială a gazului ideal; Q_total=90 J. Află L_total.","hint":"ΔU_total=0.","steps":["Din Q=ΔU+L rezultă L_total=90 J."],"answer":"90 J"}]},{"id":"tr-politropa","title":"Transformare politropică: pVⁿ = constant","topic":"Termodinamică","level":"Avansat","chapter":"termodinamica","subchapter":"transformari","guide":["Definim exponentul politropic n; nu îl confundăm cu cantitatea de substanță ν.","Din p₁V₁^n=p₂V₂^n aflăm p₂.","La proces cvasistatic, dacă n≠1, L=(p₂V₂−p₁V₁)/(1−n). Pentru n=1 se folosește logaritmul."],"formula":"pVⁿ = const.; n≠1: L=(p₂V₂−p₁V₁)/(1−n); n=1: L=p₁V₁ ln(V₂/V₁)","warning":"Relația generală este a unei politrope cvasistatice; exponentul n nu reprezintă numărul de moli (cantitatea de substanță se notează ν).","examples":[{"q":"O politropă cu n=2 pornește din p₁=200 kPa, V₁=2 L și ajunge la V₂=4 L. Află p₂ și L.","steps":["p₂=p₁(V₁/V₂)^2=200·(2/4)²=50 kPa.","p₁V₁=400 J, p₂V₂=200 J.","L=(200−400)/(1−2)=200 J."],"answer":"p₂=50 kPa; L=+200 J"},{"q":"La o politropă cu n=0, p₁=150 kPa, V₁=2 L, V₂=5 L. Află L.","steps":["Pentru n=0 rezultă p=constant, deci este izobară.","L=p(V₂−V₁)=150·3=450 J."],"answer":"L=450 J"}],"practice":[{"q":"Politropă n=2: p₁=100 kPa,V₁=4 L,V₂=2 L. Află p₂.","hint":"pV² constant.","steps":["p₂=100·(4/2)²=400 kPa."],"answer":"400 kPa"},{"q":"Politropă n=0: p=100 kPa,ΔV=3 L. Află L.","hint":"n=0 înseamnă izobară.","steps":["L=100·3=300 J."],"answer":"300 J"},{"q":"Politropă n=1: ce relație leagă p și V și ce mărime e constantă pentru gaz ideal cu ν fixă?","hint":"pV=constant.","steps":["pV=constant; rezultă T=constant."],"answer":"T constantă"},{"q":"Politropă n=2: p₁V₁=600 J,p₂V₂=300 J. Află L.","hint":"L=(p₂V₂−p₁V₁)/(1−n).","steps":["L=(300−600)/(1−2)=300 J."],"answer":"300 J"}]}],"problems":[{"id":"TR01","title":"Principiul I – căldură primită","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"tr-principiul-I","question":"Gazul primește Q=300 J și efectuează L=80 J. Care este ΔU?","options":["220 J","380 J","−220 J","80 J"],"correct":0,"steps":["ΔU=Q−L=300−80=220 J."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR02","title":"Principiul I – comprimare","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-principiul-I","question":"Asupra unui gaz se efectuează un lucru de 100 J, iar gazul cedează 40 J. ΔU este:","options":["−140 J","−60 J","60 J","140 J"],"correct":2,"steps":["Q=−40 J; L=−100 J; ΔU=−40−(−100)=60 J."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR03","title":"Energia internă gaz monoatomic","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-energia-interna","question":"Un mol de gaz ideal monoatomic se încălzește cu 20 K. R=8,31 J/(mol·K). ΔU este:","options":["83,1 J","166,2 J","249,3 J","415,5 J"],"correct":2,"steps":["ΔU=ν·3R/2·ΔT=1·12,465·20=249,3 J."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR04","title":"Izocoră – presiune","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"tr-izocora","question":"Un gaz se încălzește izocor de la T₁=300 K la T₂=600 K, pornind de la p₁=100 kPa. p₂ este:","options":["50 kPa","100 kPa","150 kPa","200 kPa"],"correct":3,"steps":["p/T=constant; p₂=100·600/300=200 kPa."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR05","title":"Izocoră – lucru mecanic","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"tr-izocora","question":"Lucrul mecanic efectuat de un gaz ideal într-o transformare izocoră este:","options":["0 J","Q","νRΔT","pV"],"correct":0,"steps":["Volumul nu se schimbă: L=∫p dV=0."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR06","title":"Izobară – lucru","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"tr-izobara","question":"La p=100 kPa, volumul gazului crește cu 5 L. Lucrul efectuat de gaz este:","options":["20 J","100 J","500 J","5000 J"],"correct":2,"steps":["L=pΔV=100 kPa·5 L=500 J."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR07","title":"Izobară – temperatură și volum","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-izobara","question":"Un gaz ideal se încălzește izobar de la 300 K la 450 K. Dacă V₁=2 L, V₂ este:","options":["1 L","2 L","3 L","4 L"],"correct":2,"steps":["V₂=V₁T₂/T₁=2·450/300=3 L."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR08","title":"Izotermă – presiune","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-izoterma","question":"Un gaz ideal este comprimat izoterm de la 4 L la 2 L, având inițial p₁=150 kPa. p₂ este:","options":["75 kPa","150 kPa","225 kPa","300 kPa"],"correct":3,"steps":["p₁V₁=p₂V₂; p₂=150·4/2=300 kPa."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR09","title":"Izotermă – bilanț energetic","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-izoterma","question":"Un gaz ideal efectuează L=250 J într-o destindere izotermă. Căldura Q primită este:","options":["0 J","+250 J","−250 J","500 J"],"correct":1,"steps":["ΔU=0 la T constantă, deci Q=L=250 J."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR10","title":"Grafic p(V) – trapez","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-grafice","question":"O transformare liniară în p(V) pornește la p₁=100 kPa,V₁=2 L și ajunge la p₂=300 kPa,V₂=4 L. Lucrul gazului este:","options":["200 J","300 J","400 J","800 J"],"correct":2,"steps":["L=(p₁+p₂)(V₂−V₁)/2=(100+300)·2/2=400 J."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR11","title":"Adiabatică – bilanț","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-adiabata","question":"Într-o destindere adiabatică gazul efectuează L=100 J. ΔU este:","options":["−100 J","0 J","+100 J","+200 J"],"correct":0,"steps":["Q=0; ΔU=−L=−100 J."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR12","title":"Adiabatică reversibilă","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Avansat","goals":["bac","poli","umf","pompieri"],"method":"tr-adiabata","question":"Pentru adiabatică reversibilă cu γ=2, p₁=50 kPa,V₁=4 L,V₂=2 L. p₂ este:","options":["25 kPa","100 kPa","200 kPa","400 kPa"],"correct":2,"steps":["p₂=p₁(V₁/V₂)^γ=50·4=200 kPa."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR13","title":"Ciclu termodinamic","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-ciclu","question":"Un ciclu dreptunghiular orar are Δp=200 kPa și ΔV=3 L. Lucrul mecanic pe ciclu este:","options":["−600 J","0 J","+300 J","+600 J"],"correct":3,"steps":["L_ciclu=+Δp·ΔV=+200·3=+600 J."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR14","title":"Ciclu – energia internă","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"tr-ciclu","question":"La sfârșitul unui ciclu termodinamic complet, variația energiei interne a gazului ideal este:","options":["−L","0","Q","pV"],"correct":1,"steps":["Energia internă este funcție de stare; în ciclu starea finală coincide cu cea inițială."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR15","title":"Identificarea izocorei","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"tr-doua-stari","question":"În diagrama p–T (T în kelvini), graficul gazului ideal cu ν constantă este o dreaptă prin origine. Transformarea este:","options":["izotermă","izobară","izocoră","adiabatică"],"correct":2,"steps":["p/T=νR/V constant, deci V=constant."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."},{"id":"TR16","title":"Politropă n=2","topic":"Termodinamică","chapter":"termodinamica","subchapter":"transformari","level":"Avansat","goals":["bac","poli","umf","pompieri"],"method":"tr-politropa","question":"Pe o politropă pV²=constant, p₁=200 kPa, V₁=2 L, V₂=4 L. Presiunea finală este:","options":["50 kPa","100 kPa","200 kPa","800 kPa"],"correct":0,"steps":["p₂=200·(2/4)²=50 kPa."],"mistake":"Verifică tipul transformării, unitățile și convenția Q>0 primit, L>0 efectuat de gaz."}]};
 d.mechanicsMethods.push(...update.methods);
 d.problems.push(...update.problems);
 tr.methods.push(...update.methods.map(m=>m.id));
 tr.points=[
   'Principiul I: ΔU=Q−L; Q este căldura primită de gaz, iar L este lucrul mecanic efectuat de gaz (semne algebrice).',
   'Pentru un gaz ideal: ΔU=νC_vΔT; la izocoră L=0, la izobară L=pΔV=νRΔT, la izotermă ΔU=0.',
   'În adiabatică Q=0; pentru adiabatică reversibilă cu C_p și C_v constante, pV^γ este constant, γ=C_p/C_v.',
   'În diagrama p–V, lucrul gazului este aria algebrică; la un ciclu complet ΔU=0, deci Q_total=L_total.'
 ];
 tr.formula='ΔU=Q−L; ΔU=νC_vΔT; L=∫p dV; izocoră L=0; izobară L=pΔV; izotermă Q=L=νRT ln(V₂/V₁); adiabatică Q=0';
 tr.memorator=[
   'Q>0: căldură primită de gaz; Q<0: cedată. L>0: lucrul efectuat de gaz la destindere; L<0: lucru efectuat asupra lui la comprimare.',
   'Izocoră: V=constant, p/T=constant, L=0, Q=ΔU.',
   'Izobară: p=constant, V/T=constant, L=νRΔT, Q=νC_pΔT.',
   'Izotermă: T=constant, pV=constant, ΔU=0; pentru proces cvasistatic Q=L=νRT ln(V₂/V₁).',
   'Adiabatică: Q=0; pentru proces reversibil, pV^γ=constant.',
   'Pentru un ciclu: ΔU_ciclu=0; L_ciclu este aria algebrică în p–V (orar: pozitiv, antiorar: negativ).',
   'Unități: 1 kPa·L=1 J, 1 atm≈101325 Pa. Temperatura T este în K; cantitatea de substanță se notează ν, masa molară μ.'
 ];
 const l=d.lessons.find(x=>x.id==='x-energie');
 if(l){l.points=['Convenția folosită: Q>0 primit de gaz și L>0 efectuat de gaz.','Gaz ideal: energia internă U depinde de temperatură, astfel ΔU=νC_vΔT.','Transformările izocore au L=0, iar izotermele de gaz ideal au ΔU=0.'];l.formula='ΔU=Q−L; ΔU=νC_vΔT; pV=νRT';}
 d.thermoTransformTestIds=update.problems.slice(0,12).map(p=>p.id);
 d.version='3.7.0';
})();

/* TERMODINAMICĂ — v3.8.0: convenții, Principiul II și motoare termice. */
(()=>{
 const d=window.FIZICA_DATE;
 // Corecții de limbaj și de notație pentru conținutul termodinamic deja publicat.
 const term=d.chapters.find(c=>c.id==='termodinamica');
 const calor=term.subchapters.find(s=>s.id==='calorimetrie');
 calor.title='Călduri molare și calorimetrie';
 calor.desc='Căldura specifică, căldura molară C_v și C_p, bilanț calorimetric și schimbări de stare.';
 calor.points=calor.points.map(s=>s.replace(/coeficienții molari/gi,'căldurile molare').replace(/coeficienți molari/gi,'călduri molare').replace(/Căldurile molare/gi,'căldurile molare'));
 calor.points.push('Notare: C_v – căldura molară la volum constant, C_p – căldura molară la presiune constantă (J/(mol·K)).');
 calor.memorator=calor.memorator.map(s=>s.replace(/coeficienți molari/gi,'călduri molare'));
 const tr=term.subchapters.find(s=>s.id==='transformari');
 tr.points.push('Politropică: pVⁿ = const., cu n exponentul politropic (nu este cantitatea de substanță ν). Adiabatică reversibilă: pV^γ=const., unde γ=C_p/C_v.');
 tr.memorator.push('C_v și C_p sunt călduri molare, nu capacități calorice totale; C_p−C_v=R pentru gaz ideal.');
 // În secțiunea despre gaze, temperatura Celsius este t, cea absolută este T.
 calor.memorator.push('Pentru graficele de încălzire t(Q), axa orizontală Q trece prin t=0 °C, iar curba pornește din Q=0 la t inițială.');
 const motor=term.subchapters.find(s=>s.id==='motoare');
 motor.points=[
 'Principiul al II-lea: nu există motor termic ciclic care să transforme integral căldura absorbită dintr-o singură sursă în lucru mecanic.',
 'Motorul termic absoarbe căldura Q₁>0, cedează o cantitate de căldură cu modulul Q₂>0 și produce lucrul mecanic L=Q₁−Q₂.',
 'Randament: η=L/Q₁=1−Q₂/Q₁, cu 0<η<1 pentru motor cu două surse la temperaturi finite.',
 'Motor Carnot reversibil între T₁>T₂: η_C=1−T₂/T₁. Temperaturile sunt absolute, în K.',
 'Într-un ciclu complet ΔU=0, iar L=Q_net; pe diagrama p–V lucrul este aria algebrică închisă de ciclu.',
 'Otto și Diesel sunt modele idealizate; pentru formulele propuse, gazul ideal are γ=C_p/C_v constant, iar transformările adiabatice sunt reversibile.'
 ];
 motor.formula='L=Q₁−Q₂; η=1−Q₂/Q₁; η_C=1−T₂/T₁; Otto: η=1−1/r^(γ−1)';
 motor.memorator=[
 'Q₁: căldura absorbită de motor; Q₂: MODULUL căldurii cedate, deci ambele valori Q₁ și Q₂ sunt pozitive în formula randamentului.',
 'Pe un ciclu ΔU=0: L_ciclu=Q₁−Q₂. Randament η=L/Q₁.',
 'Carnot reversibil: η_C=1−T₂/T₁; orice motor între aceleași două surse respectă η≤η_C.',
 'Carnot: Q₂/Q₁=T₂/T₁; formula raportului căldurilor nu caracterizează automat motoarele reale.',
 'Diagramă p–V: ciclu orar produce L>0; ciclu antiorar are L<0. 1 kPa·L=1 J.',
 'Otto ideal: r=V_max/V_min; η_O=1−1/r^(γ−1). Diesel ideal: raportul de tăiere ρ=V₃/V₂; η_D=1−(ρ^γ−1)/(γ(ρ−1)r^(γ−1)).',
 'C_v și C_p: căldurile molare (la volum, respectiv presiune constante). Exponentul adiabatic γ=C_p/C_v; politropică pVⁿ = const.',
 'Temperatura în grade Celsius se notează t, iar în kelvini T.'
 ];
 const methods=[{"id":"mt-principiul-II","title":"Principiul al II-lea: sensul proceselor termice","topic":"Motoare termice","level":"Fundamental","chapter":"termodinamica","subchapter":"motoare","guide":["Identifică sursa caldă, sursa rece și sensul transferului de căldură.","O mașină termică ciclică nu poate transforma integral căldura primită de la o singură sursă în lucru mecanic.","Căldura trece spontan de la cald la rece; transferul invers necesită un aport de lucru mecanic."],"formula":"Motor ciclic: Q₁=L+Q₂, cu Q₁>0, Q₂>0 (modulul căldurii cedate).","warning":"Principiul I interzice crearea energiei; Principiul al II-lea limitează transformarea căldurii în lucru.","examples":[{"q":"Un motor ciclic primește 500 J de la o singură sursă și pretinde că produce 500 J lucru fără a ceda căldură. Este posibil?","steps":["Ar rezulta Q₂=0 și η=100%.","Este imposibil pentru o mașină termică ciclică ce schimbă căldură doar cu o singură sursă, conform enunțului Kelvin–Planck al Principiului al II-lea."],"answer":"Nu, randamentul 100% în aceste condiții este imposibil.","graph":"engine38"},{"q":"Un frigider transferă 600 J din interior spre mediul ambiant, consumând 200 J energie electrică. Câtă căldură cedează mediului?","steps":["La un ciclu complet, variația energiei interne a agentului frigorific este nulă.","Q_cald=Q_rece+L=600+200=800 J.","Transferul de căldură de la rece la cald este posibil datorită lucrului furnizat."],"answer":"800 J"}],"practice":[{"q":"Poate un motor ciclic să aibă η=100% folosind o singură sursă de căldură?","hint":"Gândește-te la enunțul Kelvin–Planck.","steps":["Nu. O parte din căldură trebuie cedată mediului rece în acest model."],"answer":"Nu."},{"q":"Un frigider absoarbe 250 J din interior și consumă lucru de 50 J. Ce căldură cedează exteriorului?","hint":"Bilanț pe ciclu: Q_cald=Q_rece+L.","steps":["Q_cald=250+50=300 J."],"answer":"300 J"},{"q":"Poate căldura să treacă spontan, fără niciun efect exterior, de la un corp de 280 K la unul de 300 K?","hint":"Sensul transferului spontan.","steps":["Nu, ar încălca enunțul Clausius."],"answer":"Nu."},{"q":"Un motor primește 900 J, cedează 650 J. Ce lucru produce?","hint":"Din bilanț L=Q₁−Q₂.","steps":["L=900−650=250 J."],"answer":"250 J"}],"diagram":"engine38"},{"id":"mt-randament","title":"Randamentul motorului termic","topic":"Motoare termice","level":"Fundamental","chapter":"termodinamica","subchapter":"motoare","guide":["Notează Q₁>0 drept căldura absorbită și Q₂>0 drept modulul căldurii cedate.","Din bilanțul pe ciclu: L=Q₁−Q₂.","Calculează η=L/Q₁=1−Q₂/Q₁ și convertește în procente."],"formula":"η=L/Q₁=(Q₁−Q₂)/Q₁=1−Q₂/Q₁; η% = 100η","warning":"Nu introduce Q₂ cu semn negativ în formula 1−Q₂/Q₁: aici Q₂ este modul pozitiv.","examples":[{"q":"Un motor primește Q₁=1500 J și produce L=600 J. Determină Q₂ și randamentul.","steps":["Q₂=Q₁−L=1500−600=900 J.","η=L/Q₁=600/1500=0,4=40%."],"answer":"Q₂=900 J; η=40%.","graph":"engine38"},{"q":"Un motor absoarbe 2,4 kJ și cedează 1,5 kJ. Calculează lucrul și randamentul.","steps":["L=2,4−1,5=0,9 kJ.","η=0,9/2,4=0,375=37,5%."],"answer":"L=0,9 kJ; η=37,5%."}],"practice":[{"q":"Q₁=1000 J, Q₂=700 J. Află η.","hint":"η=1−Q₂/Q₁.","steps":["η=1−700/1000=0,30."],"answer":"30%"},{"q":"Q₁=1600 J, L=400 J. Află η.","hint":"η=L/Q₁.","steps":["η=400/1600=0,25."],"answer":"25%"},{"q":"L=300 J, η=20%. Află Q₁.","hint":"Q₁=L/η.","steps":["Q₁=300/0,2=1500 J."],"answer":"1500 J"},{"q":"Q₂=600 J, η=40%. Află Q₁.","hint":"1−η=Q₂/Q₁.","steps":["Q₁=600/(1−0,4)=1000 J."],"answer":"1000 J"}],"diagram":"engine38"},{"id":"mt-carnot","title":"Randamentul maxim al ciclului Carnot","topic":"Motoare termice","level":"Mediu","chapter":"termodinamica","subchapter":"motoare","guide":["Identifică temperaturile absolute T₁ (sursa caldă) și T₂ (sursa rece), cu T₁>T₂>0.","Pentru motor reversibil Carnot: η_C=1−T₂/T₁.","Randamentul unui motor între aceleași surse nu poate depăși η_C."],"formula":"η_C=1−T₂/T₁; temperaturile în K","warning":"Nu folosi temperaturi în °C în raportul lui Carnot și nu confunda randamentul maxim cu randamentul real.","examples":[{"q":"O mașină Carnot funcționează între T₁=600 K și T₂=300 K. Ce randament are?","steps":["η_C=1−300/600=0,5.","În procente, η_C=50%."],"answer":"50%.","graph":"carnot38"},{"q":"Sursele au T₁=500 K, T₂=350 K. Care este randamentul maxim posibil?","steps":["η_C=1−350/500=0,30.","Orice motor real între aceste surse are η≤30%."],"answer":"30%"}],"practice":[{"q":"T₁=450 K și T₂=300 K. Află η_C.","hint":"1−T₂/T₁.","steps":["η_C=1−300/450=1/3."],"answer":"33,33%"},{"q":"T₁=600 K, T₂=450 K. Află η_C.","hint":"Temperaturi absolute.","steps":["η_C=1−450/600=0,25."],"answer":"25%"},{"q":"T₂=300 K, η_C=40%. Află T₁.","hint":"T₁=T₂/(1−η_C).","steps":["T₁=300/0,6=500 K."],"answer":"500 K"},{"q":"T₁=800 K, η_C=25%. Află T₂.","hint":"T₂=T₁(1−η_C).","steps":["T₂=800·0,75=600 K."],"answer":"600 K"}],"diagram":"carnot38"},{"id":"mt-carnot-caldura","title":"Căldura absorbită și cedată în ciclul Carnot","topic":"Motoare termice","level":"Mediu","chapter":"termodinamica","subchapter":"motoare","guide":["Într-un motor Carnot reversibil, Q₂/Q₁=T₂/T₁ (Q₂ modulul căldurii cedate).","Determină căldura lipsă din raportul temperaturilor.","Calculează lucrul L=Q₁−Q₂ și verifică randamentul."],"formula":"Q₂/Q₁=T₂/T₁; L=Q₁−Q₂","warning":"Relația Q₂/Q₁=T₂/T₁ este pentru ciclul reversibil Carnot, nu pentru orice motor real.","examples":[{"q":"Carnot: T₁=500 K, T₂=300 K, Q₁=1000 J. Găsește Q₂ și L.","steps":["Q₂=Q₁·T₂/T₁=1000·300/500=600 J.","L=1000−600=400 J."],"answer":"Q₂=600 J; L=400 J.","graph":"carnot38"},{"q":"Un Carnot absoarbe Q₁=1800 J între 900 K și 450 K. Calculează Q₂ și L.","steps":["Q₂=1800·450/900=900 J.","L=1800−900=900 J; η=50%."],"answer":"Q₂=900 J; L=900 J."}],"practice":[{"q":"T₁=400 K,T₂=200 K,Q₁=500 J. Află Q₂ și L.","hint":"Q₂=Q₁T₂/T₁.","steps":["Q₂=250 J; L=250 J."],"answer":"250 J; 250 J"},{"q":"T₁=600 K,T₂=450 K,Q₁=1200 J. Află L.","hint":"L=Q₁(1−T₂/T₁).","steps":["L=1200·0,25=300 J."],"answer":"300 J"},{"q":"T₁=500 K,T₂=400 K,Q₂=800 J. Află Q₁.","hint":"Q₁=Q₂T₁/T₂.","steps":["Q₁=800·500/400=1000 J."],"answer":"1000 J"},{"q":"T₁=900 K,T₂=300 K,L=600 J. Află Q₁.","hint":"η_C=2/3; Q₁=L/η_C.","steps":["Q₁=600/(2/3)=900 J."],"answer":"900 J"}],"diagram":"carnot38"},{"id":"mt-ciclu","title":"Lucrul unui ciclu în diagrama p–V","topic":"Motoare termice","level":"Mediu","chapter":"termodinamica","subchapter":"motoare","guide":["Identifică sensul de parcurgere a ciclului în diagrama p(V).","La un ciclu închis, ΔU_ciclu=0 și L_ciclu=Q_net.","Pentru un dreptunghi, |L|=(p_mare−p_mică)(V_mare−V_mic); semnul este pozitiv în sens orar."],"formula":"ΔU_ciclu=0; L_ciclu=Q_net; |L|=Δp·ΔV","warning":"Aria ciclului nu este energia internă; unitatea kPa·L = J.","examples":[{"q":"Un ciclu dreptunghiular orar are p_mare=300 kPa, p_mică=100 kPa, V_max=3 L, V_min=1 L. Află L.","steps":["Δp=200 kPa; ΔV=2 L.","L_ciclu=+200·2=400 J (sens orar)."],"answer":"+400 J.","graph":"cycle38"},{"q":"Același dreptunghi este parcurs antiorar. Cât este lucrul și Q_net?","steps":["La sens antiorar, lucrul pe ciclu este negativ: L=−400 J.","ΔU_ciclu=0 ⇒ Q_net=L=−400 J."],"answer":"L=−400 J; Q_net=−400 J.","graph":"cycle38"}],"practice":[{"q":"Ciclu dreptunghiular orar: Δp=150 kPa, ΔV=2 L. Află L.","hint":"L=ΔpΔV.","steps":["L=150·2=300 J."],"answer":"+300 J"},{"q":"Ciclu antiorar: Δp=100 kPa, ΔV=3 L. Află L.","hint":"Schimbă semnul ariei.","steps":["L=−100·3=−300 J."],"answer":"−300 J"},{"q":"Ciclu: totalul căldurilor algebrice este Q_net=150 J. Află L.","hint":"ΔU_ciclu=0.","steps":["L=Q_net=150 J."],"answer":"150 J"},{"q":"Ciclu: L=−80 J. Care este Q_net?","hint":"Principiul I pe ciclu.","steps":["Q_net=L=−80 J."],"answer":"−80 J"}],"diagram":"cycle38"},{"id":"mt-putere","title":"Puterea utilă și combustibilul unui motor","topic":"Motoare termice","level":"Mediu","chapter":"termodinamica","subchapter":"motoare","guide":["Determină energia termică primită din combustibil: Q₁=m_c·q, unde q este puterea calorifică masică.","Calculează lucrul mecanic util L_util=ηQ₁.","Împarte la timp pentru puterea utilă P=L_util/Δt, folosind unități SI."],"formula":"Q₁=m_c q; L_util=ηQ₁; P=L_util/Δt","warning":"Nu confunda q (J/kg), puterea calorifică masică, cu Q (J), căldura totală.","examples":[{"q":"Un motor primește 2 MJ de la combustibil în 100 s și are randament 30%. Află puterea utilă.","steps":["L_util=0,30·2 MJ=0,6 MJ=600000 J.","P=600000/100=6000 W=6 kW."],"answer":"6 kW."},{"q":"Se consumă m_c=0,5 kg combustibil cu q=40 MJ/kg. Randamentul este 25%. Află lucrul util.","steps":["Q₁=m_c q=0,5·40=20 MJ.","L_util=0,25·20=5 MJ."],"answer":"5 MJ."}],"practice":[{"q":"Q₁=100 kJ, η=20%, Δt=10 s. Află P.","hint":"L=ηQ, P=L/Δt.","steps":["L=20 kJ; P=2000 W."],"answer":"2 kW"},{"q":"m_c=2 kg, q=10 MJ/kg, η=40%. Află lucrul util.","hint":"Q₁=m_cq.","steps":["Q₁=20 MJ; L=8 MJ."],"answer":"8 MJ"},{"q":"Un motor furnizează 9 kJ în 3 s. Află P.","hint":"P=L/Δt.","steps":["P=9000/3=3000 W."],"answer":"3 kW"},{"q":"Un motor de 10 kW funcționează 20 s la η=25%. Află căldura absorbită.","hint":"Q₁=PΔt/η.","steps":["L=200 kJ; Q₁=800 kJ."],"answer":"800 kJ"}]},{"id":"mt-frigider","title":"Frigiderul și pompa de căldură","topic":"Motoare termice","level":"Avansat","chapter":"termodinamica","subchapter":"motoare","guide":["Un frigider extrage Q_rece din incinta rece și consumă lucru mecanic L>0.","Bilanț: Q_cald=Q_rece+L. Definim coeficientul frigorific ε_f=Q_rece/L, iar al pompei de căldură ε_p=Q_cald/L.","Pentru ciclul Carnot inversat, ε_f=T_rece/(T_cald−T_rece), ε_p=T_cald/(T_cald−T_rece)."],"formula":"ε_f=Q_rece/L; ε_p=Q_cald/L; Q_cald=Q_rece+L","warning":"Coeficientul de performanță poate fi mai mare decât 1; nu îl numi randament termic η.","examples":[{"q":"Un frigider extrage 300 J din interior pentru un consum de 50 J. Calculează ε_f și Q_cald.","steps":["ε_f=300/50=6.","Q_cald=300+50=350 J."],"answer":"ε_f=6; Q_cald=350 J."},{"q":"O pompă de căldură furnizează 240 J spre încăpere consumând 80 J. Calculează ε_p și Q_rece.","steps":["ε_p=240/80=3.","Q_rece=240−80=160 J."],"answer":"ε_p=3; Q_rece=160 J."}],"practice":[{"q":"Q_rece=400 J, L=100 J. Află ε_f.","hint":"ε_f=Q_rece/L.","steps":["ε_f=400/100=4."],"answer":"4"},{"q":"Q_cald=1000 J, L=250 J. Află ε_p.","hint":"ε_p=Q_cald/L.","steps":["ε_p=1000/250=4."],"answer":"4"},{"q":"Frigider Carnot: T_rece=270 K,T_cald=300 K. Află ε_f.","hint":"270/(300−270).","steps":["ε_f=270/30=9."],"answer":"9"},{"q":"Pompă Carnot: T_cald=300 K, T_rece=270 K. Află ε_p.","hint":"300/(300−270).","steps":["ε_p=10."],"answer":"10"}],"diagram":"engine38"},{"id":"mt-otto","title":"Ciclul Otto ideal: raportul de comprimare","topic":"Motoare termice","level":"Avansat","chapter":"termodinamica","subchapter":"motoare","guide":["Consideră ciclul Otto idealizat cu două adiabatice reversibile și două izocore; gaz ideal cu γ constant.","Raportul de comprimare este r=V_max/V_min>1.","Randamentul ideal este η_O=1−1/r^(γ−1)."],"formula":"η_O=1−1/r^(γ−1); r=V_max/V_min","warning":"Formula este pentru modelul Otto ideal, nu pentru randamentul real al unui motor; nu confunda r cu raportul de presiune.","examples":[{"q":"Un motor Otto ideal are r=10 și γ=1,4. Află randamentul.","steps":["η_O=1−10^(−0,4).","10^(−0,4)≈0,3981, deci η_O≈0,6019."],"answer":"≈60,2%."},{"q":"Pentru r=16 și γ=1,4, află η_O.","steps":["16^(0,4)≈3,0314.","η_O=1−1/3,0314≈0,6701."],"answer":"≈67,0%."}],"practice":[{"q":"Otto ideal: r=8, γ=1,4. Află η_O.","hint":"1−8^(−0,4).","steps":["η_O≈0,5647."],"answer":"≈56,5%"},{"q":"Otto ideal: r=10, γ=1,4. Află η_O.","hint":"1−10^(−0,4).","steps":["η_O≈0,6019."],"answer":"≈60,2%"},{"q":"Otto ideal: r=16, γ=1,4. Află η_O.","hint":"1−16^(−0,4).","steps":["η_O≈0,6701."],"answer":"≈67,0%"},{"q":"Otto ideal: r=20, γ=1,4. Află η_O.","hint":"1−20^(−0,4).","steps":["η_O≈0,6983."],"answer":"≈69,8%"}]},{"id":"mt-diesel","title":"Ciclul Diesel ideal: comprimare și ardere izobară","topic":"Motoare termice","level":"Avansat","chapter":"termodinamica","subchapter":"motoare","guide":["Modelul Diesel ideal cu gaz ideal și γ constant are două adiabatice reversibile, o izobară și o izocoră.","Stabilește raportul de comprimare r=V₁/V₂ și raportul de tăiere ρ=V₃/V₂, cu ρ>1.","Aplică η_D=1−[(ρ^γ−1)/(γ(ρ−1)r^(γ−1))]."],"formula":"η_D=1−(ρ^γ−1)/(γ(ρ−1)r^(γ−1))","warning":"Modelul Diesel ideal nu descrie integral motorul real; rezultatul este orientativ și presupune γ constant.","examples":[{"q":"Ciclu Diesel ideal: r=16, ρ=2, γ=1,4. Calculează randamentul.","steps":["ρ^γ≈2,6390 și r^(γ−1)≈3,0314.","η_D=1−(2,6390−1)/(1,4·(2−1)·3,0314)≈0,6138."],"answer":"≈61,4%."},{"q":"Ciclu Diesel ideal: r=12, ρ=1,5, γ=1,4. Calculează randamentul.","steps":["ρ^γ≈1,7641; r^(γ−1)≈2,702.","η_D≈1−0,7641/(1,4·0,5·2,702)≈0,596."],"answer":"≈59,6%."}],"practice":[{"q":"Diesel ideal: r=10, ρ=2, γ=1,4. Află η_D.","hint":"Înlocuiește în formula modelului Diesel.","steps":["η_D≈0,5339."],"answer":"≈53,4%"},{"q":"Diesel ideal: r=16, ρ=3, γ=1,4. Află η_D.","hint":"Folosește ρ^γ și r^(γ−1).","steps":["η_D≈0,5693."],"answer":"≈56,9%"},{"q":"Diesel ideal: r=20, ρ=2, γ=1,4. Află η_D.","hint":"Calculează r^0,4.","steps":["η_D≈0,6468."],"answer":"≈64,7%"},{"q":"La r și γ fixe, ce efect are creșterea raportului de tăiere ρ asupra randamentului Diesel ideal (în domeniul obișnuit ρ>1)?","hint":"Compară formula pentru ρ=2 și ρ=3.","steps":["Factorul (ρ^γ−1)/(ρ−1) crește pentru γ>1, deci η_D scade."],"answer":"Scade."}]}];
 const problems=[{"id":"MT01","title":"Randamentul unui motor","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Fundamental","goals":["bac","poli"],"method":"mt-randament","question":"Un motor primește Q₁=2000 J și produce L=600 J. Randamentul este:","options":["20%","30%","40%","70%"],"correct":1,"steps":["η=L/Q₁=600/2000=0,30=30%."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT02","title":"Căldura cedată de motor","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Fundamental","goals":["bac","poli"],"method":"mt-randament","question":"Un motor absoarbe 1500 J și cedează 900 J. Randamentul este:","options":["25%","35%","40%","60%"],"correct":2,"steps":["L=1500−900=600 J.","η=600/1500=40%."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT03","title":"Ciclu Carnot 600 K–300 K","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Fundamental","goals":["bac","poli"],"method":"mt-carnot","question":"Un motor Carnot operează între 600 K și 300 K. Randamentul este:","options":["25%","40%","50%","75%"],"correct":2,"steps":["η_C=1−300/600=50%."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT04","title":"Ciclu Carnot 600 K–480 K","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Mediu","goals":["bac","poli"],"method":"mt-carnot","question":"Temperaturile surselor unui ciclu Carnot sunt 600 K și 480 K. Randamentul este:","options":["10%","20%","25%","80%"],"correct":1,"steps":["η_C=1−480/600=0,20."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT05","title":"Lucru în ciclul Carnot","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Mediu","goals":["bac","poli"],"method":"mt-carnot-caldura","question":"T₁=800 K, T₂=400 K, Q₁=1000 J. Ce lucru produce motorul Carnot?","options":["250 J","400 J","500 J","800 J"],"correct":2,"steps":["η_C=1−400/800=0,5.","L=η_C·Q₁=500 J."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT06","title":"Principiul al II-lea: sensul spontan","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Fundamental","goals":["bac","poli"],"method":"mt-principiul-II","question":"Care proces poate avea loc spontan, fără aport de lucru mecanic?","options":["Transferul de căldură de la 280 K la 300 K","Transferul de căldură de la 300 K la 280 K","Transformarea integrală a căldurii dintr-o singură sursă în lucru de către un motor ciclic","Transferul permanent de lucru mecanic fără sursă de energie"],"correct":1,"steps":["Căldura trece spontan de la corpul mai cald la cel mai rece."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT07","title":"Aria unui ciclu dreptunghiular","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Mediu","goals":["bac","poli"],"method":"mt-ciclu","question":"Un ciclu dreptunghiular orar are Δp=200 kPa și ΔV=2 L. Lucrul mecanic efectuat pe ciclu este:","options":["−400 J","200 J","400 J","400 kJ"],"correct":2,"steps":["L=Δp·ΔV=200·2=400 J; sensul orar dă semn pozitiv."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT08","title":"Variația energiei interne pe ciclu","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Fundamental","goals":["bac","poli"],"method":"mt-ciclu","question":"După un ciclu termodinamic complet, ΔU este:","options":["Q₁","−L","0","Q₂"],"correct":2,"steps":["Energia internă este funcție de stare; după un ciclu, starea finală coincide cu cea inițială."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT09","title":"Puterea utilă","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Mediu","goals":["bac","poli"],"method":"mt-putere","question":"Un motor primește 1 MJ în 100 s și are randament 25%. Puterea utilă este:","options":["0,25 kW","2,5 kW","25 kW","250 kW"],"correct":1,"steps":["L=0,25·10⁶=250000 J.","P=L/100 s=2500 W=2,5 kW."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT10","title":"Coeficient frigorific","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Mediu","goals":["bac","poli"],"method":"mt-frigider","question":"Un frigider extrage 500 J din interior și consumă 100 J lucru. Coeficientul frigorific este:","options":["0,2","1","5","6"],"correct":2,"steps":["ε_f=Q_rece/L=500/100=5."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT11","title":"Frigider Carnot","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Avansat","goals":["bac","poli"],"method":"mt-frigider","question":"Un frigider Carnot funcționează între T_rece=270 K și T_cald=300 K. Coeficientul frigorific este:","options":["0,1","3","9","10"],"correct":2,"steps":["ε_f=T_rece/(T_cald−T_rece)=270/30=9."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT12","title":"Ciclul Otto ideal","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Avansat","goals":["bac","poli"],"method":"mt-otto","question":"Pentru un ciclu Otto ideal cu r=16 și γ=1,4, randamentul este aproximativ:","options":["45%","56,5%","61,4%","67,0%"],"correct":3,"steps":["η_O=1−1/16^0,4≈0,6701=67,0%."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT13","title":"Otto r=10","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Avansat","goals":["bac","poli"],"method":"mt-otto","question":"Ciclul Otto ideal: r=10, γ=1,4. Randamentul aproximativ este:","options":["40,0%","50,0%","60,2%","75,0%"],"correct":2,"steps":["η_O=1−10^(−0,4)≈60,2%."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT14","title":"Diesel ideal","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Avansat","goals":["bac","poli"],"method":"mt-diesel","question":"Pentru ciclul Diesel ideal cu r=16, ρ=2 și γ=1,4, randamentul este aproximativ:","options":["40,0%","53,4%","61,4%","67,0%"],"correct":2,"steps":["η_D=1−(2^1,4−1)/(1,4·(2−1)·16^0,4)≈61,4%."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT15","title":"Temperatura sursei calde","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Mediu","goals":["bac","poli"],"method":"mt-carnot","question":"Un motor Carnot are T₂=300 K și η_C=40%. Temperatura sursei calde este:","options":["400 K","450 K","500 K","750 K"],"correct":2,"steps":["T₁=T₂/(1−η_C)=300/0,60=500 K."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."},{"id":"MT16","title":"Diesel ideal r=10","topic":"Termodinamică","chapter":"termodinamica","subchapter":"motoare","level":"Avansat","goals":["bac","poli"],"method":"mt-diesel","question":"Pentru ciclul Diesel ideal cu r=10, ρ=2 și γ=1,4, randamentul este aproximativ:","options":["43,4%","53,4%","61,4%","67,0%"],"correct":1,"steps":["η_D=1−(2^1,4−1)/(1,4·(2−1)·10^0,4)≈53,4%."],"mistake":"Alege convenția pentru căldură și lucru, verifică unitățile și ipotezele modelului; grila este originală, nu subiect oficial."}];
 d.mechanicsMethods.push(...methods); d.problems.push(...problems); motor.methods.push(...methods.map(m=>m.id));
 d.motorsTestIds=problems.slice(0,12).map(p=>p.id);
 d.version='3.8.0';
})();


/* Fizică 3.9 – corecții globale și convenții de notație, verificate didactic. */
(()=>{
  const d=window.FIZICA_DATE;
  const change=s=>s.replace(/capacitat(?:ea|e) calorică molară/gi,'căldură molară')
   .replace(/coeficienții calorici molari/gi,'căldurile molare')
   .replace(/Coeficienți calorici molari/g,'Călduri molare')
   .replace(/pV\^n/g,'pVⁿ');
  function walk(x){if(typeof x==='string')return change(x);if(Array.isArray(x))return x.map(walk);if(x&&typeof x==='object'){for(const k of Object.keys(x))x[k]=walk(x[k]);}return x;}
  walk(d);
  // Electricitate: distingem tensiunea electromotoare ℰ de energia mecanică E.
  const el=d.chapters.find(c=>c.id==='electricitate').subchapters.find(s=>s.id==='ohm');
  el.points=el.points.map(x=>x.replace(/I = E\/\(R\+r\)/g,'I = ℰ/(R+r)').replace(/U = E − Ir/g,'U = ℰ − Ir'));
  el.formula=el.formula.replace(/I = E\/\(R\+r\)/g,'I = ℰ/(R+r)');
  for(const lesson of d.lessons.filter(l=>l.id==='x-electric')){
    const replacer=x=>x.replace(/E\/\(R\+r\)/g,'ℰ/(R+r)').replace(/E − Ir/g,'ℰ − Ir');
    if(lesson.formula)lesson.formula=replacer(lesson.formula);
    if(Array.isArray(lesson.points))lesson.points=lesson.points.map(replacer);
  }
  const motorMethods=d.mechanicsMethods.filter(m=>m.subchapter==='motoare');
  const motorProblems=d.problems.filter(p=>p.subchapter==='motoare');
  const transformHeat=s=>s.replace(/(?<!\|)Q₂(?!\|)/g,'|Q₂|')
    .replace(/\|Q₂\|>0\s*\(modulul căldurii cedate\)/g,'|Q₂|>0 (căldura cedată, în modul)');
  function motorFix(x){if(typeof x==='string')return transformHeat(x);if(Array.isArray(x))return x.map(motorFix);if(x&&typeof x==='object')for(const k of Object.keys(x))x[k]=motorFix(x[k]);return x;}
  motorMethods.forEach(motorFix);motorProblems.forEach(motorFix);
  // Pentru raportul de comprimare al ciclurilor Otto/Diesel, nu r, ci ε.
  const replaceRatio=s=>s.replace(/\br\b/g,'ε');
  function ratioFix(x){if(typeof x==='string')return replaceRatio(x);if(Array.isArray(x))return x.map(ratioFix);if(x&&typeof x==='object')for(const k of Object.keys(x))x[k]=ratioFix(x[k]);return x;}
  motorMethods.filter(m=>['mt-otto','mt-diesel'].includes(m.id)).forEach(ratioFix);
  motorProblems.filter(p=>['mt-otto','mt-diesel'].includes(p.method)).forEach(ratioFix);
  // Legea politropei: titlu lizibil cu n exponent, în restul formulelor rămâne superscript.
  for(const m of d.mechanicsMethods)if(m.id==='tr-politropa')m.title='Transformare politropică: pVⁿ = constant';
  for(const m of motorMethods)if(m.id==='mt-carnot')m.guide.unshift('Pe diagrama folosită: starea 1 este pe izoterma caldă T₁; starea 2 este pe izoterma rece T₂; 1→2 este destindere adiabatică.');
})();


/* Electricitate – etapa I: curent electric și legea lui Ohm (v3.9.0). */
(()=>{
 const d=window.FIZICA_DATE;
 const methods=[{"id":"el-sarcina","title":"Intensitatea curentului și sarcina electrică","topic":"Electricitate","level":"Fundamental","chapter":"electricitate","subchapter":"ohm","guide":["Identifică sarcina electrică Δq care trece printr-o secțiune a conductorului.","Pentru curent constant, aplică I=Δq/Δt.","Transformă minutele în secunde și exprimă sarcina în coulombi."],"formula":"I=Δq/Δt; Δq=IΔt; 1 A=1 C/s","warning":"Intensitatea nu este cantitatea de sarcină: amperul este C/s, nu C.","examples":[{"q":"Prin secțiunea unui fir trec 24 C în 8 s. Calculează intensitatea.","steps":["I=Δq/Δt.","I=24 C/8 s=3 A."],"answer":"3 A"},{"q":"Un curent constant de 0,25 A străbate un fir timp de 2 minute. Ce sarcină se transferă?","steps":["Δt=2 min=120 s.","Δq=IΔt=0,25·120=30 C."],"answer":"30 C"}],"practice":[{"q":"Se transferă 15 C în 5 s. Află I.","hint":"Împarte sarcina la timp.","steps":["I=15/5=3 A."],"answer":"3 A"},{"q":"Un curent de 2 A trece 30 s. Determină Δq.","hint":"Δq=IΔt.","steps":["Δq=2·30=60 C."],"answer":"60 C"},{"q":"90 C străbat o secțiune în 1,5 min. Află I.","hint":"1,5 min=90 s.","steps":["I=90/90=1 A."],"answer":"1 A"},{"q":"Cât timp este necesar ca un curent de 0,4 A să transfere 20 C?","hint":"Δt=Δq/I.","steps":["Δt=20/0,4=50 s."],"answer":"50 s"}]},{"id":"el-ohm","title":"Legea lui Ohm pe o porțiune de circuit","topic":"Electricitate","level":"Fundamental","chapter":"electricitate","subchapter":"ohm","guide":["Identifică tensiunea U la bornele rezistorului și rezistența R.","Scrie U=RI și izolează necunoscuta.","Controlează unitățile: V, A, Ω."],"formula":"U=RI; I=U/R; R=U/I","warning":"Tensiunea U este la bornele rezistorului; nu o confunda cu tensiunea electromotoare a sursei reale.","examples":[{"q":"Un rezistor de 4 Ω este conectat la 12 V. Ce curent îl străbate?","steps":["I=U/R.","I=12/4=3 A."],"answer":"3 A","graph":"el_simple39"},{"q":"Prin rezistorul de 20 Ω trece un curent de 0,60 A. Ce tensiune este la bornele lui?","steps":["U=RI.","U=20·0,60=12 V."],"answer":"12 V"}],"practice":[{"q":"R=8 Ω și U=24 V. Calculează I.","hint":"I=U/R.","steps":["I=24/8=3 A."],"answer":"3 A"},{"q":"I=0,20 A și R=50 Ω. Calculează U.","hint":"U=RI.","steps":["U=50·0,20=10 V."],"answer":"10 V"},{"q":"U=9 V, I=0,30 A. Calculează R.","hint":"R=U/I.","steps":["R=9/0,30=30 Ω."],"answer":"30 Ω"},{"q":"R=2 kΩ la U=10 V. Calculează I în mA.","hint":"2 kΩ=2000 Ω.","steps":["I=10/2000=0,005 A=5 mA."],"answer":"5 mA"}],"diagram":"el_simple39"},{"id":"el-grafic","title":"Caracteristica ohmică I(U) și U(I)","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"ohm","guide":["Recunoaște o dreaptă care trece prin origine pentru un rezistor ohmic la temperatură constantă.","Pe I(U), panta este 1/R; pe U(I), panta este R.","Alege două puncte și calculează variațiile, cu unități."],"formula":"I(U)=U/R; ΔI/ΔU=1/R; ΔU/ΔI=R","warning":"Nu confunda panta graficului I(U) cu aceea a lui U(I).","examples":[{"q":"Graficul I(U) trece prin (U=6 V, I=0,30 A). Află R.","steps":["I=U/R ⇒ R=U/I.","R=6/0,30=20 Ω."],"answer":"20 Ω","graph":"el_graph39"},{"q":"Pe graficul U(I), între I₁=0,20 A și I₂=0,50 A tensiunea crește de la 4 V la 10 V. Află R.","steps":["R=ΔU/ΔI.","R=(10−4)/(0,50−0,20)=6/0,30=20 Ω."],"answer":"20 Ω"}],"practice":[{"q":"I(U): U=12 V, I=0,40 A. Află R.","hint":"R=U/I.","steps":["R=12/0,40=30 Ω."],"answer":"30 Ω"},{"q":"U(I): ΔU=8 V, ΔI=0,20 A. Află R.","hint":"Panta U(I) este R.","steps":["R=8/0,20=40 Ω."],"answer":"40 Ω"},{"q":"Un rezistor are R=10 Ω. Cât este panta I(U)?","hint":"Panta este 1/R.","steps":["1/R=0,10 A/V."],"answer":"0,10 A/V"},{"q":"La R=25 Ω și I=0,16 A, ce punct (I,U) este pe graficul U(I)?","hint":"U=RI.","steps":["U=25·0,16=4 V."],"answer":"(0,16 A; 4 V)"}],"diagram":"el_graph39"},{"id":"el-rezistivitate","title":"Rezistența electrică a unui fir uniform","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"ohm","guide":["Transformă lungimea l în m și secțiunea S în m².","Identifică rezistivitatea ρ în Ω·m.","Aplică R=ρl/S; deduce raporturi fără calcule inutile."],"formula":"R=ρl/S; 1 mm²=10⁻⁶ m²","warning":"Rezistivitatea ρ (Ω·m) nu se confundă cu rezistența R (Ω).","examples":[{"q":"Un fir de cupru are ρ=1,7·10⁻⁸ Ω·m, l=10 m, S=1 mm². Află R.","steps":["S=10⁻⁶ m².","R=1,7·10⁻⁸·10/10⁻⁶=0,17 Ω."],"answer":"0,17 Ω"},{"q":"Două fire sunt din același material. Al doilea are lungimea dublă și secțiunea la jumătate. Cât este R₂/R₁?","steps":["R este direct proporțională cu l și invers proporțională cu S.","R₂/R₁=(2l/l)·(S/(S/2))=2·2=4."],"answer":"4"}],"practice":[{"q":"Un fir are ρ=2·10⁻⁸ Ω·m, l=5 m, S=1 mm². Află R.","hint":"S=10⁻⁶ m².","steps":["R=2·10⁻⁸·5/10⁻⁶=0,10 Ω."],"answer":"0,10 Ω"},{"q":"Dacă lungimea firului se triplează, cu S și ρ constante, cum se modifică R?","hint":"R∝l.","steps":["R crește de 3 ori."],"answer":"3R₀"},{"q":"Dacă diametrul firului se dublează, cu l și ρ constante, cât devine R?","hint":"Secțiunea circulară este proporțională cu d².","steps":["S devine 4S₀, deci R=R₀/4."],"answer":"R₀/4"},{"q":"Un conductor are R=6 Ω. Dacă se dublează l și se triplează S, cât devine R?","hint":"R′/R=(l′/l)(S/S′).","steps":["R′=6·2/3=4 Ω."],"answer":"4 Ω"}]},{"id":"el-temperatura","title":"Variația rezistenței cu temperatura","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"ohm","guide":["Identifică valoarea de referință R₀ la t₀ și coeficientul α în K⁻¹.","Folosim modelul liniar R=R₀[1+α(t−t₀)] pentru intervalul admis.","Izolează Δt sau R și verifică sensul variației."],"formula":"R=R₀[1+α(t−t₀)] (aproximație liniară)","warning":"Relația aproximativă nu se aplică automat semiconductorilor și intervalelor foarte mari de temperatură.","examples":[{"q":"Un conductor are R₀=100 Ω la 0 °C și α=0,004 K⁻¹. Cât este R la 50 °C?","steps":["Δt=50 °C, numeric 50 K.","R=100·(1+0,004·50)=120 Ω."],"answer":"120 Ω"},{"q":"Un rezistor metalic are R₀=40 Ω la 20 °C, α=0,005 K⁻¹. La ce temperatură rezistența ajunge la 50 Ω?","steps":["R/R₀=1+α(t−20).","50/40−1=0,25 ⇒ t−20=0,25/0,005=50 °C.","t=70 °C."],"answer":"70 °C"}],"practice":[{"q":"R₀=200 Ω la 0 °C, α=0,004 K⁻¹. Află R la 25 °C.","hint":"R=R₀(1+αΔt).","steps":["R=200(1+0,004·25)=220 Ω."],"answer":"220 Ω"},{"q":"R₀=50 Ω la 20 °C, α=0,002 K⁻¹. Calculează R la 70 °C.","hint":"Δt=50 °C.","steps":["R=50(1+0,002·50)=55 Ω."],"answer":"55 Ω"},{"q":"R₀=80 Ω, R=88 Ω, α=0,005 K⁻¹. Află Δt.","hint":"Δt=(R/R₀−1)/α.","steps":["Δt=(1,1−1)/0,005=20 K."],"answer":"20 K"},{"q":"În modelul liniar α>0, rezistența metalului crește sau scade la încălzire?","hint":"Analizează factorul 1+αΔt.","steps":["Pentru Δt>0 și α>0, R crește."],"answer":"Crește"}]},{"id":"el-sursa","title":"Legea lui Ohm pentru circuitul întreg, sursă reală","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"ohm","guide":["Desenează sursa cu tensiune electromotoare ℰ și rezistență internă r, legată la R.","Scrie I=ℰ/(R+r), apoi U=IR=ℰ−Ir.","Verifică relația ℰ=U+Ir."],"formula":"I=ℰ/(R+r); U=IR=ℰ−Ir; ℰ=U+Ir","warning":"În Electricitate folosim ℰ pentru tensiunea electromotoare, ca să nu se confunde cu E – energia mecanică din Mecanică.","examples":[{"q":"O sursă are ℰ=12 V, r=1 Ω și alimentează R=5 Ω. Calculează I și U.","steps":["I=12/(5+1)=2 A.","U=IR=2·5=10 V; verificare: ℰ−Ir=12−2=10 V."],"answer":"I=2 A; U=10 V","graph":"el_source39"},{"q":"O baterie are ℰ=9 V, r=0,5 Ω și R=4 Ω. Calculează I și U.","steps":["I=9/(4+0,5)=2 A.","U=IR=2·4=8 V; Ir=1 V."],"answer":"I=2 A; U=8 V"}],"practice":[{"q":"ℰ=6 V, r=1 Ω, R=2 Ω. Calculează I.","hint":"I=ℰ/(R+r).","steps":["I=6/3=2 A."],"answer":"2 A"},{"q":"ℰ=15 V, r=1 Ω, R=4 Ω. Calculează U.","hint":"Mai întâi I, apoi U=IR.","steps":["I=15/5=3 A; U=3·4=12 V."],"answer":"12 V"},{"q":"ℰ=10 V, I=2 A, r=1 Ω. Calculează U.","hint":"U=ℰ−Ir.","steps":["U=10−2·1=8 V."],"answer":"8 V"},{"q":"ℰ=12 V, U=9 V, I=1,5 A. Calculează r.","hint":"r=(ℰ−U)/I.","steps":["r=(12−9)/1,5=2 Ω."],"answer":"2 Ω"}],"diagram":"el_source39"},{"id":"el-gol-scurt","title":"Mersul în gol și scurtcircuitul unei surse reale","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"ohm","guide":["La mersul în gol, I=0 și tensiunea la borne este U₀=ℰ.","În modelul scurtcircuitului, R=0, deci I_sc=ℰ/r.","Interpretarea este numai teoretică; nu realiza scurtcircuite experimentale."],"formula":"I_gol=0; U_gol=ℰ; I_sc=ℰ/r (model idealizat)","warning":"Scurtcircuitul real este periculos și poate produce încălzire, incendiu sau distrugerea sursei.","examples":[{"q":"O sursă de ℰ=6 V și r=1,5 Ω este scurtcircuitată în modelul teoretic. Cât este I_sc?","steps":["R=0, deci I_sc=ℰ/r.","I_sc=6/1,5=4 A."],"answer":"4 A"},{"q":"O sursă are I_sc=8 A și r=0,75 Ω. Află tensiunea electromotoare și tensiunea în gol.","steps":["ℰ=I_sc·r=8·0,75=6 V.","La mersul în gol, U_gol=ℰ=6 V."],"answer":"ℰ=U_gol=6 V"}],"practice":[{"q":"ℰ=9 V, r=3 Ω. Cât este I_sc în model?","hint":"I_sc=ℰ/r.","steps":["I_sc=9/3=3 A."],"answer":"3 A"},{"q":"ℰ=12 V, r=2 Ω. Cât este U_gol?","hint":"I_gol=0.","steps":["U_gol=ℰ=12 V."],"answer":"12 V"},{"q":"I_sc=5 A, r=0,4 Ω. Calculează ℰ.","hint":"ℰ=rI_sc.","steps":["ℰ=0,4·5=2 V."],"answer":"2 V"},{"q":"O sursă ideală are r=0. Este realist să folosim I_sc=ℰ/r pentru un scurtcircuit fizic?","hint":"Modelul conduce la intensitate nemărginită.","steps":["Nu. Modelul ideal este inaplicabil unui scurtcircuit real, unde intervin rezistențe finite și protecții."],"answer":"Nu"}]},{"id":"el-doua-masurari","title":"Determinarea tensiunii electromotoare și rezistenței interne","topic":"Electricitate","level":"Avansat","chapter":"electricitate","subchapter":"ohm","guide":["Măsoară două perechi de valori (I₁,U₁) și (I₂,U₂) la două sarcini.","Scrie U₁=ℰ−rI₁, U₂=ℰ−rI₂.","Scade ecuațiile și determină r=(U₁−U₂)/(I₂−I₁), apoi ℰ=U₁+rI₁."],"formula":"U=ℰ−rI; r=(U₁−U₂)/(I₂−I₁); ℰ=U₁+rI₁","warning":"Curentul se măsoară cu ampermetrul în serie, tensiunea cu voltmetrul în paralel; aparatele sunt presupuse ideale.","examples":[{"q":"La I₁=1 A se măsoară U₁=11 V; la I₂=2 A se măsoară U₂=10 V. Determină ℰ și r.","steps":["r=(11−10)/(2−1)=1 Ω.","ℰ=11+1·1=12 V."],"answer":"r=1 Ω; ℰ=12 V","graph":"el_source39"},{"q":"Pentru I₁=1 A, U₁=9,5 V; pentru I₂=3 A, U₂=8,5 V. Determină ℰ și r.","steps":["r=(9,5−8,5)/(3−1)=0,5 Ω.","ℰ=9,5+0,5·1=10 V."],"answer":"r=0,5 Ω; ℰ=10 V"}],"practice":[{"q":"I₁=1 A,U₁=7 V; I₂=2 A,U₂=6 V. Determină r și ℰ.","hint":"Scade relațiile pentru U.","steps":["r=(7−6)/(2−1)=1 Ω; ℰ=7+1=8 V."],"answer":"r=1 Ω; ℰ=8 V"},{"q":"I₁=2 A,U₁=14 V; I₂=4 A,U₂=12 V. Află r.","hint":"r=(U₁−U₂)/(I₂−I₁).","steps":["r=(14−12)/(4−2)=1 Ω."],"answer":"1 Ω"},{"q":"ℰ=12 V, r=1 Ω, I=3 A. Cât este U?","hint":"U=ℰ−rI.","steps":["U=12−3=9 V."],"answer":"9 V"},{"q":"Date: I₁=0,5 A,U₁=4,5 V; I₂=1,5 A,U₂=3,5 V. Află ℰ.","hint":"Determină întâi r.","steps":["r=(4,5−3,5)/(1,5−0,5)=1 Ω; ℰ=4,5+0,5=5 V."],"answer":"5 V"}],"diagram":"el_source39"},{"id":"el-randament","title":"Randamentul energetic al unei surse reale","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"ohm","guide":["Definește puterea furnizată de sursă P_total=ℰI și puterea utilă P_u=UI.","Pentru circuit simplu, U=IR și ℰ=I(R+r).","Aplică η=P_u/P_total=U/ℰ=R/(R+r)."],"formula":"η=U/ℰ=R/(R+r); P_u=UI; P_total=ℰI","warning":"Randamentul sursei nu este același lucru cu randamentul unui motor termic.","examples":[{"q":"ℰ=12 V, r=2 Ω și R=4 Ω. Află randamentul sursei.","steps":["η=R/(R+r).","η=4/(4+2)=2/3≈66,7%."],"answer":"≈66,7%"},{"q":"ℰ=15 V, r=1 Ω și R=4 Ω. Ce randament are sursa?","steps":["η=R/(R+r)=4/5.","η=0,8=80%."],"answer":"80%"}],"practice":[{"q":"R=9 Ω, r=1 Ω. Află η.","hint":"η=R/(R+r).","steps":["η=9/10=90%."],"answer":"90%"},{"q":"ℰ=10 V, U=8 V. Află η.","hint":"η=U/ℰ.","steps":["η=8/10=80%."],"answer":"80%"},{"q":"R=r>0. Ce randament are sursa?","hint":"η=R/(R+r).","steps":["η=R/(2R)=1/2=50%."],"answer":"50%"},{"q":"R=3 Ω, r=2 Ω. Ce procent din puterea totală se disipă în sursă?","hint":"Partea pierdută este r/(R+r).","steps":["100·2/(3+2)=40%."],"answer":"40%"}],"diagram":"el_source39"},{"id":"el-intersectie","title":"Rezolvare grafică: generator și rezistor de sarcină","topic":"Electricitate","level":"Avansat","chapter":"electricitate","subchapter":"ohm","guide":["Reprezintă pe același grafic (I,U) caracteristica sursei U=ℰ−rI.","Reprezintă caracteristica rezistorului exterior U=RI.","Intersecția celor două drepte determină intensitatea de funcționare și tensiunea la borne."],"formula":"U_sursă=ℰ−rI; U_rezistor=RI; I=ℰ/(R+r)","warning":"U(I) al generatorului este descrescătoare, iar al rezistorului pornește din origine și este crescătoare.","examples":[{"q":"Generatorul are ℰ=12 V și r=2 Ω; sarcina are R=4 Ω. Determină grafic punctul de funcționare.","steps":["Egalăm cele două tensiuni: 12−2I=4I.","6I=12 ⇒ I=2 A; U=4·2=8 V."],"answer":"(I=2 A; U=8 V)","graph":"el_source39"},{"q":"ℰ=9 V, r=1 Ω, R=2 Ω. Află intersecția caracteristicilor U(I).","steps":["9−I=2I.","I=3 A; U=2·3=6 V."],"answer":"(I=3 A; U=6 V)"}],"practice":[{"q":"ℰ=6 V,r=1 Ω,R=2 Ω. Află I și U.","hint":"ℰ−rI=RI.","steps":["I=6/3=2 A; U=4 V."],"answer":"2 A; 4 V"},{"q":"ℰ=10 V,r=2 Ω,R=3 Ω. Află tensiunea la borne.","hint":"I=ℰ/(R+r).","steps":["I=10/5=2 A; U=RI=6 V."],"answer":"6 V"},{"q":"Generator ℰ=8 V,r=1 Ω. Cât este U când I=2 A?","hint":"U=ℰ−rI.","steps":["U=8−2=6 V."],"answer":"6 V"},{"q":"Sarcină R=5 Ω, I=0,4 A. Ce tensiune trebuie să corespundă la intersecție?","hint":"U=RI.","steps":["U=5·0,4=2 V."],"answer":"2 V"}],"diagram":"el_source39"}];
 const problems=[{"id":"EL39-01","title":"Sarcină și intensitate","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"el-sarcina","question":"Prin secțiunea unui conductor trec 36 C în 12 s. Intensitatea curentului este:","options":["2 A","3 A","12 A","432 A"],"correct":1,"steps":["I=Δq/Δt=36/12=3 A."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-02","title":"Sarcină în două minute","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"el-sarcina","question":"Un curent de 0,5 A circulă timp de 2 minute. Sarcina transferată este:","options":["1 C","30 C","60 C","120 C"],"correct":2,"steps":["2 min=120 s; Δq=0,5·120=60 C."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-03","title":"Rezistor la tensiune constantă","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"el-ohm","question":"Un rezistor de 6 Ω este alimentat la 18 V. Intensitatea este:","options":["2 A","3 A","6 A","108 A"],"correct":1,"steps":["I=U/R=18/6=3 A."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-04","title":"Tensiune pe rezistor","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"el-ohm","question":"Un curent de 0,25 A trece prin R=40 Ω. Tensiunea este:","options":["4 V","8 V","10 V","160 V"],"correct":2,"steps":["U=RI=0,25·40=10 V."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-05","title":"Graficul I(U)","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"el-grafic","question":"Pe caracteristica unui rezistor, la U=8 V intensitatea este I=0,4 A. Rezistența este:","options":["3,2 Ω","20 Ω","40 Ω","0,05 Ω"],"correct":1,"steps":["R=U/I=8/0,4=20 Ω."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-06","title":"Panta caracteristicii U(I)","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"el-grafic","question":"La un rezistor, tensiunea crește cu 6 V când intensitatea crește cu 0,2 A. Panta graficului U(I) este:","options":["0,033 Ω","1,2 Ω","12 Ω","30 Ω"],"correct":3,"steps":["ΔU/ΔI=6/0,2=30 Ω."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-07","title":"Fir uniform","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"el-rezistivitate","question":"Pentru un conductor cu ρ=2·10⁻⁸ Ω·m, l=5 m și S=1 mm², rezistența este:","options":["0,10 Ω","1 Ω","10 Ω","100 Ω"],"correct":0,"steps":["S=10⁻⁶ m²; R=2·10⁻⁸·5/10⁻⁶=0,10 Ω."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-08","title":"Secțiunea conductorului","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"el-rezistivitate","question":"Pentru același material și aceeași lungime, dacă diametrul firului se dublează, rezistența devine:","options":["2R","4R","R/2","R/4"],"correct":3,"steps":["S∝d², deci S crește de 4 ori; R∝1/S, deci R scade de 4 ori."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-09","title":"Variația rezistenței","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"el-temperatura","question":"La 0 °C, R₀=100 Ω; α=0,004 K⁻¹. La 50 °C rezistența este:","options":["80 Ω","100 Ω","120 Ω","150 Ω"],"correct":2,"steps":["R=100(1+0,004·50)=120 Ω."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-10","title":"Circuit întreg","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"diagram":"el_source39","method":"el-sursa","question":"O sursă reală cu ℰ=12 V și r=1 Ω este legată la R=5 Ω. Intensitatea este:","options":["1 A","2 A","2,4 A","12 A"],"correct":1,"steps":["I=ℰ/(R+r)=12/6=2 A."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-11","title":"Tensiunea la borne","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"el-sursa","question":"În circuitul precedent (ℰ=12 V, r=1 Ω, R=5 Ω), tensiunea la bornele sursei este:","options":["2 V","10 V","11 V","12 V"],"correct":1,"steps":["I=2 A, U=IR=2·5=10 V."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-12","title":"Determinarea rezistenței interne","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Avansat","goals":["bac","poli","atm","umf","pompieri"],"method":"el-doua-masurari","question":"Pentru o sursă: (I₁=1 A,U₁=11 V), (I₂=2 A,U₂=10 V). Rezistența internă este:","options":["0,5 Ω","1 Ω","2 Ω","12 Ω"],"correct":1,"steps":["r=(U₁−U₂)/(I₂−I₁)=1/(2−1)=1 Ω."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-13","title":"Tensiunea în gol","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"el-gol-scurt","question":"O sursă cu tensiunea electromotoare ℰ=9 V funcționează în gol (I=0). Tensiunea la borne este:","options":["0 V","4,5 V","9 V","Depinde de r"],"correct":2,"steps":["La I=0, U_gol=ℰ−rI=ℰ=9 V."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-14","title":"Randamentul sursei","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"el-randament","question":"O sursă reală alimentează R=9 Ω și are r=1 Ω. Randamentul sursei este:","options":["10%","50%","80%","90%"],"correct":3,"steps":["η=R/(R+r)=9/10=90%."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-15","title":"Punctul de funcționare","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Avansat","goals":["bac","poli","atm","umf","pompieri"],"method":"el-intersectie","question":"Caracteristica sursei este U=10−2I (SI), iar a rezistorului U=3I. Intensitatea de funcționare este:","options":["1 A","2 A","3 A","5 A"],"correct":1,"steps":["10−2I=3I ⇒ 5I=10 ⇒ I=2 A."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."},{"id":"EL39-16","title":"Scurtcircuit teoretic","topic":"Electricitate","chapter":"electricitate","subchapter":"ohm","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"el-gol-scurt","question":"Într-un model teoretic, o sursă cu ℰ=6 V, r=2 Ω este scurtcircuitată. Intensitatea este:","options":["0 A","2 A","3 A","12 A"],"correct":2,"steps":["I_sc=ℰ/r=6/2=3 A.","Aceasta este o situație teoretică: nu se efectuează practic scurtcircuitul."],"mistake":"Verifică unitățile, identifică tensiunile la bornele corecte și justifică semnele înainte de a alege varianta."}];
 const el=d.chapters.find(c=>c.id==='electricitate').subchapters.find(s=>s.id==='ohm');
 el.methods.push(...methods.map(m=>m.id));
 el.points.push('Conductori ohmici: U=RI; pentru sursă reală ℰ=U+Ir, unde ℰ este tensiunea electromotoare.');
 el.memorator.push('Pe graficul I(U), panta unui rezistor ohmic este 1/R; pe U(I), panta este R.');
 el.memorator.push('Scurtcircuitul se discută exclusiv ca model teoretic; nu se realizează practic.');
 d.mechanicsMethods.push(...methods);
 d.problems.push(...problems);
 d.electricityTestIds=problems.slice(0,12).map(p=>p.id);
 d.version='3.9.0';
})();

/* Extindere v3.10.0 — Rețele electrice și Kirchhoff, 11 metode originale. */
(()=>{
 const d=window.FIZICA_DATE;
 const methods=[{"id":"re-serie","title":"Rezistoare legate în serie","topic":"Electricitate","level":"Fundamental","chapter":"electricitate","subchapter":"retele","guide":["Redesenează schema și identifică rezistoarele prin care trece aceeași intensitate.","Calculează rezistența echivalentă: R_e=R_1+R_2+… .","Aplică I=U/R_e, apoi U_i=IR_i și verifică U=ΣU_i."],"formula":"R_e=ΣR_i; I=U/R_e; U=ΣU_i","warning":"La legarea în serie intensitatea este aceeași, nu tensiunea.","examples":[{"q":"La U=24 V sunt legate în serie R_1=2 Ω, R_2=4 Ω, R_3=6 Ω. Determină I și căderile de tensiune.","steps":["R_e=2+4+6=12 Ω.","I=24/12=2 A.","U_1=4 V, U_2=8 V, U_3=12 V; suma este 24 V."],"answer":"I=2 A; U_1=4 V, U_2=8 V, U_3=12 V","graph":"net_ser41"},{"q":"Doi rezistori R_1=3 Ω și R_2=5 Ω sunt la U=16 V. Calculează intensitatea și fiecare tensiune.","steps":["R_e=8 Ω.","I=16/8=2 A.","U_1=6 V și U_2=10 V."],"answer":"I=2 A; U_1=6 V, U_2=10 V"}],"practice":[{"q":"R_1=2 Ω, R_2=4 Ω și U=18 V. Află I.","hint":"Rezistențele se adună.","steps":["R_e=6 Ω; I=18/6=3 A."],"answer":"3 A"},{"q":"R_1=6 Ω, R_2=3 Ω, I=2 A. Cât este U?","hint":"U=I(R_1+R_2).","steps":["U=2·9=18 V."],"answer":"18 V"},{"q":"Trei rezistoare de 2 Ω sunt în serie, U=12 V. Află căderea pe unul.","hint":"R_e=6 Ω; toate au același I.","steps":["I=2 A; U_i=2·2=4 V."],"answer":"4 V"},{"q":"R_1=5 Ω, R_2=10 Ω, U=30 V. Află U_2.","hint":"Mai întâi I.","steps":["I=30/15=2 A; U_2=2·10=20 V."],"answer":"20 V"}],"diagram":"net_ser41"},{"id":"re-paralel","title":"Rezistoare legate în paralel","topic":"Electricitate","level":"Fundamental","chapter":"electricitate","subchapter":"retele","guide":["Identifică ramurile conectate între aceleași două noduri: au aceeași tensiune U.","Calculează 1/R_e=Σ(1/R_i); la două rezistoare: R_e=R_1R_2/(R_1+R_2).","Determină curenții I_i=U/R_i și verifică I=ΣI_i."],"formula":"1/R_e=Σ(1/R_i); I=ΣI_i","warning":"La paralel se adună intensitățile, nu căderile de tensiune.","examples":[{"q":"R_1=6 Ω și R_2=3 Ω sunt conectate în paralel la U=12 V. Află R_e și curenții.","steps":["R_e=6·3/(6+3)=2 Ω.","I_1=12/6=2 A; I_2=12/3=4 A.","I=I_1+I_2=6 A; verificare I=U/R_e=6 A."],"answer":"R_e=2 Ω; I=6 A","graph":"net_par41"},{"q":"Două rezistoare, 4 Ω și 12 Ω, sunt în paralel la U=24 V. Calculează intensitatea totală.","steps":["R_e=4·12/(4+12)=3 Ω.","I_1=6 A; I_2=2 A.","I=6+2=8 A."],"answer":"8 A"}],"practice":[{"q":"Doi rezistori de 6 Ω sunt în paralel la 12 V. Află R_e și I.","hint":"La două valori egale, R_e=R/2.","steps":["R_e=3 Ω; I=12/3=4 A."],"answer":"3 Ω; 4 A"},{"q":"Doi rezistori de 8 Ω sunt în paralel la 16 V. Află curentul total.","hint":"Câte 2 A prin fiecare ramură.","steps":["I=16/8+16/8=4 A."],"answer":"4 A"},{"q":"R_1=10 Ω, R_2=5 Ω, U=10 V. Află curenții pe ramuri.","hint":"Se aplică aceeași U pentru ambele.","steps":["I_1=1 A; I_2=2 A."],"answer":"1 A și 2 A"},{"q":"R_1=2 Ω, R_2=3 Ω, U=6 V. Află R_e și I.","hint":"R_e=R_1R_2/(R_1+R_2).","steps":["R_e=6/5=1,2 Ω; I=6/1,2=5 A."],"answer":"1,2 Ω; 5 A"}],"diagram":"net_par41"},{"id":"re-mixt","title":"Grupări mixte: reducere succesivă","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"retele","guide":["Marchează nodurile și identifică grupări simple de serie/paralel.","Înlocuiește doar o grupare justificată cu rezistența sa echivalentă.","Refă traseul în sens invers pentru tensiunile și curenții fiecărei ramuri."],"formula":"R_e=R_1+(R_2R_3)/(R_2+R_3)","warning":"Nu declara două rezistoare „în serie” doar pentru că sunt desenate unul după altul: la nodul comun nu trebuie să existe ramificații.","examples":[{"q":"R_1=2 Ω în serie cu paralelul R_2=6 Ω și R_3=3 Ω, la U=16 V. Află intensitățile.","steps":["R_23=(6·3)/(6+3)=2 Ω; R_e=4 Ω.","I=16/4=4 A; U_1=4·2=8 V; U_23=8 V.","I_2=8/6=4/3 A; I_3=8/3 A; suma=4 A."],"answer":"I=4 A; I_2=4/3 A; I_3=8/3 A","graph":"net_mix41"},{"q":"R_1=4 Ω în serie cu paralelul de 6 Ω și 3 Ω, U=18 V. Determină curenții de ramură.","steps":["R_23=2 Ω, R_e=6 Ω și I=3 A.","U_23=I·R_23=6 V.","I_2=6/6=1 A; I_3=6/3=2 A."],"answer":"I_2=1 A; I_3=2 A"}],"practice":[{"q":"R_1=2 Ω cu (4 Ω ∥ 4 Ω), U=12 V. Află I.","hint":"Paralelul este 2 Ω.","steps":["R_e=4 Ω; I=12/4=3 A."],"answer":"3 A"},{"q":"R_1=3 Ω cu (6 Ω ∥ 3 Ω), U=15 V. Află I și tensiunea pe paralel.","hint":"R_23=2 Ω.","steps":["R_e=5 Ω; I=3 A; U_23=3·2=6 V."],"answer":"3 A; 6 V"},{"q":"R_1=1 Ω cu (4 Ω ∥ 4 Ω), U=9 V. Află curentul pe o ramură de 4 Ω.","hint":"I=3 A; U_23=6 V.","steps":["I_ramură=6/4=1,5 A."],"answer":"1,5 A"},{"q":"R_1=2 Ω cu (6 Ω ∥ 6 Ω), U=15 V. Cât este I pe ramura de 6 Ω?","hint":"R_23=3 Ω; I_total=3 A.","steps":["U_23=9 V; I_6=9/6=1,5 A."],"answer":"1,5 A"}],"diagram":"net_mix41"},{"id":"re-k1","title":"Legea I a lui Kirchhoff – ecuația unui nod","topic":"Electricitate","level":"Fundamental","chapter":"electricitate","subchapter":"retele","guide":["Alege convențional sensul fiecărui curent în raport cu nodul.","Scrie suma curenților care intră egală cu suma curenților care ies.","Dacă rezultatul este negativ, curentul real are sens opus celui presupus."],"formula":"ΣI_intrare=ΣI_ieșire; ΣI_algebric=0","warning":"Nu considera un rezultat negativ drept curent imposibil; indică orientarea reală inversă.","examples":[{"q":"Într-un nod intră curenții I_1=3 A și I_2=2 A. Iese I_3=4 A. Cât este I_4 care iese?","steps":["I_1+I_2=I_3+I_4.","3+2=4+I_4.","I_4=1 A, în sensul ales, spre exterior."],"answer":"I_4=1 A","graph":"net_node41"},{"q":"Într-un nod intră 2 A și 1 A. Un curent necunoscut a fost presupus ieșind alături de un curent de 5 A. Află semnul său.","steps":["2+1=5+I.","I=−2 A.","Sensul real al curentului este de intrare și modulul său este 2 A."],"answer":"I=−2 A (sens real spre nod)"}],"practice":[{"q":"Intră 6 A și 1 A; ies 4 A și I. Află I.","hint":"6+1=4+I.","steps":["I=3 A."],"answer":"3 A"},{"q":"Intră 5 A, iar 1,2 A și I ies. Află I.","hint":"Aplică egalitatea curenților.","steps":["I=5−1,2=3,8 A."],"answer":"3,8 A"},{"q":"Intră 3 A și 1 A; ies 2 A și I. Află I.","hint":"3+1=2+I.","steps":["I=2 A."],"answer":"2 A"},{"q":"Intră 1 A și 2 A; ies 7 A și I presupus. Care este sensul real al lui I?","hint":"Rezultatul I va fi negativ.","steps":["I=1+2−7=−4 A: curent real de 4 A intră."],"answer":"4 A intră în nod"}],"diagram":"net_node41"},{"id":"re-k2","title":"Legea a II-a a lui Kirchhoff – un singur ochi","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"retele","guide":["Alege un sens de parcurgere a ochiului și un sens de referință al curentului.","La traversarea sursei de la minus la plus, treci +ℰ; pentru o rezistență străbătută în sensul curentului, căderea este IR.","Închide ecuația de ochi și verifică bilanțul tensiunilor."],"formula":"Σℰ_algebric=Σ(IR); ℰ=I(R_1+R_2+r)","warning":"Rezistența internă r a sursei face parte din ecuația ochiului, dacă sursa este reală.","examples":[{"q":"O sursă ℰ=12 V, r=1 Ω alimentează două rezistoare în serie, R_1=2 Ω și R_2=3 Ω. Află I și U la borne.","steps":["Sensul curentului este impus de sursa unică.","Ecuație de ochi: 12=I(1+2+3).","I=2 A; tensiunea la borne U=ℰ−Ir=12−2=10 V."],"answer":"I=2 A; U=10 V","graph":"net_loop41"},{"q":"Sursa ℰ=18 V, r=1 Ω, R_1=3 Ω, R_2=5 Ω. Determină I și căderea internă.","steps":["R_total=1+3+5=9 Ω.","18=9I ⇒ I=2 A.","Căderea internă u_r=Ir=2 V."],"answer":"I=2 A; u_r=2 V"}],"practice":[{"q":"ℰ=10 V,r=1 Ω,R_1=1 Ω,R_2=3 Ω. Află I.","hint":"ℰ=I(r+R_1+R_2).","steps":["I=10/(1+1+3)=2 A."],"answer":"2 A"},{"q":"ℰ=20 V,r=2 Ω,R_1=3 Ω,R_2=5 Ω. Află I.","hint":"Adună toate rezistențele.","steps":["I=20/10=2 A."],"answer":"2 A"},{"q":"ℰ=9 V,r=1 Ω,R_1=2 Ω,R_2=6 Ω. Află U la borne.","hint":"I=9/9=1 A.","steps":["U=ℰ−Ir=9−1=8 V."],"answer":"8 V"},{"q":"ℰ=16 V,r=1 Ω,R_1=2 Ω,R_2=5 Ω. Află căderea pe R_2.","hint":"I=16/8=2 A.","steps":["U_2=I·R_2=10 V."],"answer":"10 V"}],"diagram":"net_loop41"},{"id":"re-surse-opuse","title":"Două generatoare în același ochi: t.e.m. opuse","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"retele","guide":["Arată explicit plusul și minusul fiecărui generator pe schemă.","Alege sensul curentului produs de generatorul cu t.e.m. mai mare.","Scrie ℰ_1−ℰ_2=I(R+r_1+r_2) pentru orientarea din figură."],"formula":"I=(ℰ_1−ℰ_2)/(R+r_1+r_2), pentru ℰ_1>ℰ_2","warning":"Nu aduna t.e.m. ale surselor care sunt montate în opoziție.","examples":[{"q":"Două surse în opoziție au ℰ_1=12 V, ℰ_2=4 V, r_1=r_2=1 Ω; rezistor exterior R=2 Ω. Determină I.","steps":["T.e.m. rezultantă: 12−4=8 V.","Rezistența totală: 1+1+2=4 Ω.","I=8/4=2 A, în sensul generatorului de 12 V."],"answer":"2 A","graph":"net_sources41"},{"q":"ℰ_1=20 V și ℰ_2=8 V se opun. r_1=r_2=1 Ω, R=4 Ω. Află intensitatea.","steps":["ℰ_rez=20−8=12 V.","R_total=4+1+1=6 Ω.","I=12/6=2 A."],"answer":"2 A"}],"practice":[{"q":"ℰ_1=9 V,ℰ_2=3 V,r_1=r_2=1 Ω,R=1 Ω. Află I.","hint":"Diferența electromotoarelor.","steps":["I=(9−3)/(1+1+1)=2 A."],"answer":"2 A"},{"q":"ℰ_1=15 V,ℰ_2=5 V,r_1=r_2=1 Ω,R=3 Ω. Află I.","hint":"ℰ_rez=10 V; R_total=5 Ω.","steps":["I=10/5=2 A."],"answer":"2 A"},{"q":"ℰ_1=12 V,ℰ_2=6 V,r_1=r_2=1 Ω,R=4 Ω. Află I.","hint":"ℰ_rez=6 V; R_total=6 Ω.","steps":["I=1 A."],"answer":"1 A"},{"q":"ℰ_1=6 V,ℰ_2=10 V,r_1=r_2=1 Ω,R=2 Ω. Ce sens are curentul?","hint":"Semnul lui I pentru sensul presupus de ℰ_1 este negativ.","steps":["I=(6−10)/4=−1 A; sensul real este cel impus de ℰ_2."],"answer":"1 A, sensul lui ℰ_2"}],"diagram":"net_sources41"},{"id":"re-doua-ochiuri","title":"Kirchhoff: două ochiuri cu rezistență comună","topic":"Electricitate","level":"Avansat","chapter":"electricitate","subchapter":"retele","guide":["Atribuie două intensități fictive de ochi, I_1 și I_2, ambele în sens orar.","Pe rezistența comună, curentul real (în sensul ochiului stâng) este I_1−I_2.","Scrie pentru figura dată: (R_1+R_0)I_1−R_0I_2=ℰ_1; −R_0I_1+(R_2+R_0)I_2=ℰ_2.","Rezolvă sistemul și verifică atât ecuațiile de ochi, cât și legea nodurilor."],"formula":"(R_1+R_0)I_1−R_0I_2=ℰ_1; −R_0I_1+(R_2+R_0)I_2=ℰ_2","warning":"În rezistorul comun NU circulă suma curenților de ochi dacă sensurile lor prin această ramură sunt opuse.","examples":[{"q":"Două ochiuri, R_1=R_2=R_0=2 Ω, ℰ_1=8 V și ℰ_2=2 V, polarizate ca în figură. Află curenții de ochi și prin R_0.","steps":["Ecuațiile: 4I_1−2I_2=8 și −2I_1+4I_2=2.","Din prima: 2I_1−I_2=4; prin înlocuire rezultă I_1=3 A, I_2=2 A.","Prin rezistența comună, în jos: I_0=I_1−I_2=1 A."],"answer":"I_1=3 A; I_2=2 A; I_0=1 A","graph":"net_mesh41"},{"q":"Aceeași rețea are ℰ_1=10 V și ℰ_2=4 V; rezistoarele rămân de 2 Ω. Determină curenții de ochi.","steps":["4I_1−2I_2=10; −2I_1+4I_2=4.","Se obțin I_1=4 A și I_2=3 A.","Curentul real prin ramura comună este 1 A în jos."],"answer":"I_1=4 A; I_2=3 A; I_0=1 A"}],"practice":[{"q":"R_1=R_2=R_0=2 Ω, ℰ_1=8 V,ℰ_2=2 V. Află I_0.","hint":"Rezolvă 4I_1−2I_2=8 și −2I_1+4I_2=2.","steps":["I_1=3 A,I_2=2 A, I_0=1 A în jos."],"answer":"1 A"},{"q":"Aceeași rețea, ℰ_1=10 V,ℰ_2=4 V. Află I_1.","hint":"4I_1−2I_2=10 și −2I_1+4I_2=4.","steps":["I_1=4 A, I_2=3 A."],"answer":"4 A"},{"q":"Aceeași rețea, ℰ_1=14 V,ℰ_2=2 V. Află I_0.","hint":"Curenții de ochi sunt 5 A și 3 A.","steps":["I_0=5−3=2 A în jos."],"answer":"2 A"},{"q":"Aceeași rețea, ℰ_1=12 V,ℰ_2=6 V. Află I_2.","hint":"Sistem: 4I_1−2I_2=12; −2I_1+4I_2=6.","steps":["I_1=5 A,I_2=4 A."],"answer":"4 A"}],"diagram":"net_mesh41"},{"id":"re-nod-pot","title":"Metoda potențialelor nodale – un nod necunoscut","topic":"Electricitate","level":"Avansat","chapter":"electricitate","subchapter":"retele","guide":["Alege nodul inferior ca referință, cu potențial 0 V.","Scrie curentul care vine de la generator prin R_1: (ℰ−U_A)/R_1.","Scrie curenții care pleacă prin R_2 și R_3: U_A/R_2 și U_A/R_3.","Aplică legea nodurilor și află U_A, apoi curenții."],"formula":"(ℰ−U_A)/R_1=U_A/R_2+U_A/R_3","warning":"Nu pune aceeași tensiune pe toate cele trei rezistoare; R_1 este alimentat prin diferența ℰ−U_A.","examples":[{"q":"Sursa ideală ℰ=12 V alimentează prin R_1=2 Ω nodul A, legat la referință prin R_2=3 Ω și R_3=6 Ω. Află U_A.","steps":["(12−U_A)/2=U_A/3+U_A/6=U_A/2.","12−U_A=U_A, deci U_A=6 V.","I_1=3 A, I_2=2 A, I_3=1 A."],"answer":"U_A=6 V; I_1=3 A","graph":"net_potential41"},{"q":"ℰ=18 V, R_1=3 Ω, R_2=6 Ω și R_3=6 Ω. Determină potențialul nodului A.","steps":["(18−U_A)/3=U_A/6+U_A/6=U_A/3.","18−U_A=U_A, deci U_A=9 V.","Curent de alimentare I_1=(18−9)/3=3 A."],"answer":"U_A=9 V"}],"practice":[{"q":"ℰ=10 V,R_1=2 Ω,R_2=4 Ω,R_3=4 Ω. Află U_A.","hint":"1/R_2+1/R_3=1/2.","steps":["(10−U_A)/2=U_A/2 ⇒ U_A=5 V."],"answer":"5 V"},{"q":"ℰ=12 V,R_1=3 Ω,R_2=6 Ω,R_3=6 Ω. Află U_A.","hint":"Conductanța paralelului =1/3 S.","steps":["(12−U_A)/3=U_A/3 ⇒ U_A=6 V."],"answer":"6 V"},{"q":"ℰ=20 V,R_1=2 Ω,R_2=4 Ω,R_3=4 Ω. Află I_1.","hint":"U_A=ℰ/2=10 V.","steps":["I_1=(20−10)/2=5 A."],"answer":"5 A"},{"q":"ℰ=24 V,R_1=3 Ω,R_2=6 Ω,R_3=6 Ω. Află curentul prin R_3.","hint":"U_A=12 V.","steps":["I_3=12/6=2 A."],"answer":"2 A"}],"diagram":"net_potential41"},{"id":"re-punte","title":"Punte Wheatstone în echilibru","topic":"Electricitate","level":"Avansat","chapter":"electricitate","subchapter":"retele","guide":["Identifică rezistențele superioare și inferioare ale celor două ramuri ale punții.","La echilibru, potențialele celor două puncte mediane sunt egale și curentul prin ramura transversală este zero.","Folosește R_1/R_2=R_3/R_4, cu notația precisă din figură."],"formula":"R_1/R_2=R_3/R_4 ⇒ I_punte=0","warning":"O punte neechilibrată nu permite eliminarea rezistenței transversale; regula raporturilor este condiția de echilibru, nu lege generală.","examples":[{"q":"Puntea are R_1=2 Ω, R_2=4 Ω, R_3=3 Ω și R_4=6 Ω. Tensiunea între borne este 12 V. Arată dacă există curent transversal.","steps":["R_1/R_2=2/4=1/2.","R_3/R_4=3/6=1/2.","Potențialele nodurilor A și B sunt egale; I_punte=0."],"answer":"Punte echilibrată; I_punte=0","graph":"net_bridge41"},{"q":"Puntea are R_1=5 Ω,R_2=10 Ω,R_3=2 Ω,R_4=4 Ω, alimentată la 18 V. Află curenții pe ramurile exterioare.","steps":["Raporturi egale: 5/10=2/4=1/2 ⇒ curent transversal zero.","I_stânga=18/(5+10)=1,2 A.","I_dreapta=18/(2+4)=3 A."],"answer":"I_stânga=1,2 A; I_dreapta=3 A"}],"practice":[{"q":"R_1=2 Ω,R_2=6 Ω,R_3=1 Ω. Ce R_4 echilibrează puntea?","hint":"R_4=R_2R_3/R_1.","steps":["R_4=6·1/2=3 Ω."],"answer":"3 Ω"},{"q":"R_1=4 Ω,R_2=8 Ω,R_3=3 Ω. Află R_4 pentru echilibru.","hint":"4/8=3/R_4.","steps":["R_4=6 Ω."],"answer":"6 Ω"},{"q":"R_1=3 Ω,R_2=9 Ω,R_3=2 Ω. Află R_4.","hint":"Raportul este 1/3.","steps":["R_4=2·9/3=6 Ω."],"answer":"6 Ω"},{"q":"R_1=5 Ω,R_2=10 Ω,R_3=4 Ω. Află R_4.","hint":"R_1/R_2=R_3/R_4.","steps":["R_4=4·10/5=8 Ω."],"answer":"8 Ω"}],"diagram":"net_bridge41"},{"id":"re-grup-surse","title":"Gruparea generatoarelor identice în serie și paralel","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"retele","guide":["Verifică dacă sursele sunt identice și dacă polaritățile lor sunt concordante.","Pentru N surse identice în serie: ℰ_e=Nℰ, r_e=Nr.","Pentru N surse identice în paralel, cu aceeași polaritate: ℰ_e=ℰ, r_e=r/N.","Leagă gruparea la rezistența exterioară R și aplică I=ℰ_e/(R+r_e)."],"formula":"serie: ℰ_e=Nℰ, r_e=Nr; paralel: ℰ_e=ℰ, r_e=r/N","warning":"Formulele pentru paralel presupun generatoare identice, conectate cu aceeași polaritate; nu se aplică automat unor surse diferite.","examples":[{"q":"Două surse identice cu ℰ=1,5 V și r=0,5 Ω sunt legate în serie, alimentând R=5 Ω. Află I.","steps":["ℰ_e=2·1,5=3 V.","r_e=2·0,5=1 Ω.","I=3/(5+1)=0,5 A."],"answer":"0,5 A","graph":"net_batteries41"},{"q":"Trei surse identice ℰ=1,5 V, r=0,6 Ω sunt conectate în paralel la R=2,8 Ω. Află I.","steps":["ℰ_e=1,5 V; r_e=0,6/3=0,2 Ω.","Rezistență totală 2,8+0,2=3 Ω.","I=1,5/3=0,5 A."],"answer":"0,5 A"}],"practice":[{"q":"Trei surse în serie: fiecare ℰ=2 V,r=0,2 Ω, R=5,4 Ω. Află I.","hint":"ℰ_e=6 V; r_e=0,6 Ω.","steps":["I=6/(5,4+0,6)=1 A."],"answer":"1 A"},{"q":"Două surse în serie: ℰ=3 V,r=0,5 Ω fiecare, R=5 Ω. Află I.","hint":"ℰ_e=6 V,r_e=1 Ω.","steps":["I=6/6=1 A."],"answer":"1 A"},{"q":"Două surse identice în paralel: ℰ=6 V,r=2 Ω fiecare,R=2 Ω. Află I.","hint":"ℰ_e=6 V,r_e=1 Ω.","steps":["I=6/3=2 A."],"answer":"2 A"},{"q":"Trei surse în paralel: ℰ=1,5 V,r=0,9 Ω fiecare,R=2,7 Ω. Află I.","hint":"r_e=0,3 Ω.","steps":["I=1,5/(2,7+0,3)=0,5 A."],"answer":"0,5 A"}],"diagram":"net_batteries41"},{"id":"re-aparate","title":"Extinderea domeniului aparatelor de măsură","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"retele","guide":["Un ampermetru real se extinde cu un șunt R_s legat în paralel, astfel încât I_aR_a=I_sR_s.","Un voltmetru real se extinde cu o rezistență suplimentară legată în serie.","Verifică domeniul inițial al aparatului și consideră că noua rezistență modifică circuitul măsurat."],"formula":"R_s=R_a I_a/(I_max−I_a); R_serie=R_v(U_max/U_v−1)","warning":"Nu lega ampermetrul direct în paralel cu sursa; schemele sunt modele teoretice, nu instrucțiuni de cablare sub tensiune.","examples":[{"q":"Un ampermetru are I_a=0,1 A la deviația maximă, R_a=1 Ω. Cu ce șunt se extinde la I_max=1 A?","steps":["Prin instrument curg 0,1 A, iar prin șunt I_s=1−0,1=0,9 A.","Căderile de tensiune sunt egale: I_aR_a=I_sR_s.","R_s=0,1·1/0,9=1/9 Ω≈0,111 Ω."],"answer":"R_s≈0,111 Ω","graph":"net_meters41"},{"q":"Un voltmetru are U_v=10 V și R_v=1000 Ω. Calculează rezistența serie pentru a măsura până la 100 V.","steps":["Curentul maxim prin aparat: I_v=10/1000=0,01 A.","Căderea necesară pe rezistența suplimentară: 100−10=90 V.","R_serie=90/0,01=9000 Ω."],"answer":"9 kΩ"}],"practice":[{"q":"Ampermetru I_a=0,1 A,R_a=2 Ω; domeniu extins la 1 A. Află R_s.","hint":"I_s=0,9 A.","steps":["R_s=0,1·2/0,9=2/9 Ω≈0,222 Ω."],"answer":"≈0,222 Ω"},{"q":"Ampermetru I_a=0,05 A,R_a=1 Ω; domeniu extins la 0,5 A. Află R_s.","hint":"I_s=0,45 A.","steps":["R_s=0,05/0,45=1/9 Ω."],"answer":"≈0,111 Ω"},{"q":"Voltmetru U_v=5 V,R_v=500 Ω; domeniu dorit 50 V. Află R_serie.","hint":"Factorul de extindere este 10.","steps":["R_serie=500·(10−1)=4500 Ω."],"answer":"4,5 kΩ"},{"q":"Voltmetru U_v=10 V,R_v=2000 Ω; domeniu 30 V. Află R_serie.","hint":"Factorul de extindere este 3.","steps":["R_serie=2000·(3−1)=4000 Ω."],"answer":"4 kΩ"}],"diagram":"net_meters41"}];
 const problems=[{"id":"RE310-01","title":"Legare în serie","topic":"Electricitate","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"R_1=3 Ω și R_2=5 Ω sunt în serie la U=16 V. Intensitatea este:","options":["1 A","2 A","4 A","8 A"],"correct":1,"steps":["R_e=3+5=8 Ω.","I=16/8=2 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-serie"},{"id":"RE310-02","title":"Legare în paralel","topic":"Electricitate","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"R_1=6 Ω și R_2=3 Ω sunt în paralel la 12 V. Rezistența echivalentă este:","options":["1 Ω","2 Ω","3 Ω","9 Ω"],"correct":1,"steps":["R_e=6·3/(6+3)=2 Ω."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-paralel"},{"id":"RE310-03","title":"Curenți în paralel","topic":"Electricitate","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"R_1=4 Ω și R_2=12 Ω sunt în paralel la 24 V. Curentul total este:","options":["2 A","6 A","8 A","12 A"],"correct":2,"steps":["I_1=24/4=6 A, I_2=24/12=2 A.","I_total=8 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-paralel"},{"id":"RE310-04","title":"Grupare mixtă","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"R_1=4 Ω este în serie cu paralelul (6 Ω ∥ 3 Ω), la 18 V. Curentul prin R_1 este:","options":["1 A","2 A","3 A","6 A"],"correct":2,"steps":["Paralelul este 2 Ω; R_e=6 Ω.","I=18/6=3 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-mixt"},{"id":"RE310-05","title":"Nod Kirchhoff","topic":"Electricitate","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"Într-un nod intră curenți de 3 A și 2 A, iar pe o ramură ies 4 A. Curentul care iese pe cealaltă ramură este:","options":["1 A","2 A","4 A","9 A"],"correct":0,"steps":["3+2=4+I.","I=1 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-k1"},{"id":"RE310-06","title":"Sens curent","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"În nod intră 2 A și 1 A. Ies 5 A și un curent necunoscut presupus pozitiv spre exterior. Valoarea algebrică a necunoscutei este:","options":["+2 A","−2 A","+8 A","−8 A"],"correct":1,"steps":["2+1=5+I ⇒ I=−2 A; sensul real este spre nod."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-k1"},{"id":"RE310-07","title":"Ochi simplu","topic":"Electricitate","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"ℰ=12 V,r=1 Ω,R_1=2 Ω,R_2=3 Ω, toate în același ochi. Intensitatea este:","options":["1 A","1,5 A","2 A","3 A"],"correct":2,"steps":["I=12/(1+2+3)=2 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-k2"},{"id":"RE310-08","title":"Sursă reală","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"ℰ=18 V,r=1 Ω,R_1=3 Ω,R_2=5 Ω în serie. Tensiunea la bornele sursei este:","options":["2 V","9 V","16 V","18 V"],"correct":2,"steps":["I=18/(1+3+5)=2 A.","U=ℰ−Ir=18−2=16 V."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-k2"},{"id":"RE310-09","title":"Surse opuse","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"ℰ_1=12 V, ℰ_2=4 V opuse, r_1=r_2=1 Ω, R=2 Ω. Curentul are modulul:","options":["1 A","2 A","3 A","4 A"],"correct":1,"steps":["I=(12−4)/(1+1+2)=2 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-surse-opuse"},{"id":"RE310-10","title":"Două ochiuri","topic":"Electricitate","level":"Avansat","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"Două ochiuri cu R_1=R_2=R_0=2 Ω și ℰ_1=8 V,ℰ_2=2 V (polarități ca în metodă). Curentul prin R_0, în jos, este:","options":["0 A","1 A","2 A","3 A"],"correct":1,"steps":["4I_1−2I_2=8 și −2I_1+4I_2=2.","I_1=3 A,I_2=2 A ⇒ I_0=1 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-doua-ochiuri"},{"id":"RE310-11","title":"Potențial nodal","topic":"Electricitate","level":"Avansat","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"ℰ=12 V,R_1=2 Ω, R_2=3 Ω,R_3=6 Ω în montajul nodal prezentat. U_A este:","options":["3 V","4 V","6 V","9 V"],"correct":2,"steps":["(12−U_A)/2=U_A/3+U_A/6=U_A/2.","U_A=6 V."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-nod-pot"},{"id":"RE310-12","title":"Punte echilibrată","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"Punte Wheatstone: R_1=2 Ω,R_2=4 Ω,R_3=3 Ω,R_4=6 Ω. Curentul transversal este:","options":["0 A","1 A","2 A","nu se poate determina nici măcar în echilibru"],"correct":0,"steps":["2/4=3/6, deci nodurile mediane au potențiale egale.","I_punte=0."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-punte"},{"id":"RE310-13","title":"Echilibrare punte","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"R_1=3 Ω,R_2=9 Ω,R_3=2 Ω. Pentru echilibru, R_4 trebuie să fie:","options":["3 Ω","4 Ω","6 Ω","9 Ω"],"correct":2,"steps":["R_1/R_2=R_3/R_4 ⇒ R_4=2·9/3=6 Ω."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-punte"},{"id":"RE310-14","title":"Surse în serie","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"Două surse identice ℰ=1,5 V,r=0,5 Ω sunt în serie concordantă, cu R=5 Ω. Curentul este:","options":["0,25 A","0,5 A","1 A","1,5 A"],"correct":1,"steps":["ℰ_e=3 V,r_e=1 Ω ⇒ I=3/(5+1)=0,5 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-grup-surse"},{"id":"RE310-15","title":"Surse în paralel","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"Trei surse identice ℰ=1,5 V,r=0,6 Ω sunt în paralel la R=2,8 Ω. Intensitatea este:","options":["0,2 A","0,3 A","0,5 A","1,5 A"],"correct":2,"steps":["ℰ_e=1,5 V,r_e=0,2 Ω.","I=1,5/(2,8+0,2)=0,5 A."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-grup-surse"},{"id":"RE310-16","title":"Voltmeter","topic":"Electricitate","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"chapter":"electricitate","subchapter":"retele","question":"Un voltmetru de 10 V cu rezistența internă 1000 Ω trebuie extins la 100 V. Rezistența serie este:","options":["1 kΩ","5 kΩ","9 kΩ","10 kΩ"],"correct":2,"steps":["R_serie=1000·(100/10−1)=9000 Ω=9 kΩ."],"hint":"Identifică nodurile, ramurile și legea corespunzătoare înainte de calcul.","mistake":"Citește cu atenție schema și distinge curenții de ramură de curenții de ochi.","method":"re-aparate"}];
 const s=d.chapters.find(c=>c.id==='electricitate').subchapters.find(s=>s.id==='retele');
 s.methods.push(...methods.map(m=>m.id));
 s.points.push('Într-un nod, suma curenților care intră este egală cu suma celor care ies.');
 s.points.push('Sunt prezentate separat: reducerea rețelelor, legea nodurilor și legea ochiurilor.');
 s.points.push('Simbolul sursei: două bare paralele inegale; bara lungă este borna pozitivă.');
 s.memorator.push('Serie: R_e=ΣR_i; paralel: 1/R_e=Σ(1/R_i).');
 s.memorator.push('Kirchhoff I: ΣI_intrare=ΣI_ieșire; Kirchhoff II: Σℰ_algebric=ΣIR pe ochiul ales.');
 s.memorator.push('Pentru două ochiuri cu ramură comună, sensurile curenților de ochi pe ramura comună sunt opuse.');
 d.mechanicsMethods.push(...methods); d.problems.push(...problems);
 d.networkTestIds=problems.slice(0,12).map(p=>p.id);
 d.version='3.10.0';
})();

/* Ajustarea figurilor în metoda de rezolvare grafică U(I). */
(()=>{const m=window.FIZICA_DATE.mechanicsMethods.find(x=>x.id==='el-intersectie');if(m){m.diagram='el_load39'; m.examples[0].graph='el_load_12_4_2';m.examples[1].graph='el_load_9_2_1';}})();

/* Fiecare schemă de rețea este prezentată o singură dată, înaintea exemplelor. */
(()=>{for(const m of window.FIZICA_DATE.mechanicsMethods){if(m.subchapter==='retele'&&m.diagram){for(const e of m.examples){if(e.graph===m.diagram)delete e.graph;}}}const m=window.FIZICA_DATE.mechanicsMethods.find(x=>x.id==='el-intersectie');if(m)delete m.diagram;})();

/* Electricitate – v3.11: energie, putere și efect Joule. Date și grile originale. */
(()=>{
 const d=window.FIZICA_DATE;
 const methods=[{"id":"pw-putere","title":"Puterea electrică pe un rezistor","topic":"Electricitate","level":"Fundamental","chapter":"electricitate","subchapter":"putere","guide":["Identifică tensiunea U la bornele rezistorului și intensitatea I care îl străbate.","Calculează puterea absorbită: P=UI. Dacă rezistorul este ohmic, folosește U=RI.","Alege forma cu mărimile cunoscute: P=I²R sau P=U²/R și verifică unitatea watt (W)."],"formula":"P=UI=I²R=U²/R; 1 W=1 J/s","warning":"Formulele P=I²R și P=U²/R se aplică rezistorului ohmic; U este tensiunea la bornele lui.","examples":[{"q":"Un rezistor este alimentat la U=12 V și străbătut de I=2 A. Calculează puterea.","steps":["Date: U=12 V și I=2 A.","Puterea electrică este P=UI.","P=12·2=24 W."],"answer":"24 W","graph":"pw_simple311"},{"q":"Printr-un rezistor de R=8 Ω trece I=3 A. Ce putere disipă?","steps":["Pentru rezistorul ohmic, P=I²R.","P=3²·8=9·8=72 W.","Verificare: U=IR=24 V, UI=24·3=72 W."],"answer":"72 W"}],"practice":[{"q":"La U=5 V și I=2 A, află P.","hint":"P=UI.","steps":["P=5·2=10 W."],"answer":"10 W"},{"q":"Rezistor R=4 Ω, I=2 A. Află P.","hint":"P=I²R.","steps":["P=4·4=16 W."],"answer":"16 W"},{"q":"Rezistor R=10 Ω, U=20 V. Află P.","hint":"P=U²/R.","steps":["P=400/10=40 W."],"answer":"40 W"},{"q":"Rezistor R=6 Ω, I=3 A. Află P.","hint":"Înmulțește I² cu R.","steps":["P=9·6=54 W."],"answer":"54 W"}],"diagram":"pw_simple311"},{"id":"pw-joule","title":"Efectul Joule: căldura degajată","topic":"Electricitate","level":"Fundamental","chapter":"electricitate","subchapter":"putere","guide":["Delimitează conductorul ohmic în care curentul produce încălzire.","Pentru I și R constante, aplică legea Joule–Lenz: Q=I²Rt.","Convertește timpul în secunde; în cazul rezistorului ideal, Q=W=Pt."],"formula":"Q=I²Rt=UIt=U²t/R (rezistor ohmic, regim constant)","warning":"Nu folosi Q=I²Rt pentru energia mecanică utilă a unui motor; relația dă căldura disipată pe rezistența electrică.","examples":[{"q":"Prin R=5 Ω trece I=2 A timp de 3 minute. Află căldura degajată.","steps":["Transformăm durata: t=3·60=180 s.","Aplicăm Q=I²Rt=2²·5·180.","Q=3600 J=3,6 kJ."],"answer":"3600 J","graph":"pw_heat311"},{"q":"Un rezistor R=4 Ω este străbătut de I=3 A timp de 20 s. Află Q.","steps":["P=I²R=9·4=36 W.","Q=Pt=36·20.","Q=720 J."],"answer":"720 J"}],"practice":[{"q":"I=2 A, R=3 Ω, t=10 s. Află Q.","hint":"Q=I²Rt.","steps":["Q=4·3·10=120 J."],"answer":"120 J"},{"q":"I=1 A, R=4 Ω, t=60 s. Află Q.","hint":"P=4 W.","steps":["Q=4·60=240 J."],"answer":"240 J"},{"q":"U=12 V, R=6 Ω, t=30 s. Află Q.","hint":"Folosește U²t/R.","steps":["Q=144·30/6=720 J."],"answer":"720 J"},{"q":"I=0,5 A, R=8 Ω, t=120 s. Află Q.","hint":"I²=0,25 A².","steps":["Q=0,25·8·120=240 J."],"answer":"240 J"}],"diagram":"pw_heat311"},{"id":"pw-kwh","title":"Energia electrică și kilowatt-ora","topic":"Electricitate","level":"Fundamental","chapter":"electricitate","subchapter":"putere","guide":["Calculează energia transferată W=Pt când puterea este constantă.","Transformă puterea în kW și durata în ore pentru a obține energia în kWh.","Dacă este nevoie de jouli, înmulțește valoarea în kWh cu 3,6·10⁶."],"formula":"W=Pt; 1 kWh=3,6·10⁶ J","warning":"kWh este unitate de energie, nu de putere; nu se confundă kW cu kWh.","examples":[{"q":"Un aparat de 1000 W funcționează 2 h. Află energia consumată în kWh și MJ.","steps":["P=1000 W=1 kW.","W=P·t=1·2=2 kWh.","2·3,6 MJ=7,2 MJ."],"answer":"2 kWh = 7,2 MJ"},{"q":"Un bec de 60 W funcționează 5 h. Câtă energie consumă?","steps":["Puterea este P=0,060 kW.","W=0,060·5=0,30 kWh.","În jouli: 0,30·3,6·10⁶=1,08·10⁶ J."],"answer":"0,30 kWh=1,08 MJ"}],"practice":[{"q":"Un radiator de 2 kW funcționează 3 h. Află energia.","hint":"W=P·t.","steps":["W=2·3=6 kWh."],"answer":"6 kWh"},{"q":"O lampă de 100 W merge 10 h. Află energia.","hint":"100 W=0,1 kW.","steps":["W=0,1·10=1 kWh."],"answer":"1 kWh"},{"q":"Un aparat de 1500 W funcționează 20 min. Află energia.","hint":"20 min=1/3 h.","steps":["W=1,5·(1/3)=0,5 kWh."],"answer":"0,5 kWh"},{"q":"Un aparat de 80 W funcționează 2 h. Află energia.","hint":"80 W=0,08 kW.","steps":["W=0,08·2=0,16 kWh."],"answer":"0,16 kWh"}]},{"id":"pw-serie-paralel","title":"Distribuția puterii în serie și în paralel","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"putere","guide":["Determină dacă rezistorii sunt în serie (același I) sau în paralel (același U).","În serie, P_i=I²R_i: rezistorul mai mare disipă mai mult la același I.","În paralel, P_i=U²/R_i: rezistorul mai mic disipă mai mult la același U.","Verifică P_total=ΣP_i=UI pentru gruparea întreagă."],"formula":"serie: P_1/P_2=R_1/R_2; paralel: P_1/P_2=R_2/R_1","warning":"Nu transfera regula de proporționalitate în serie la paralel: condițiile de egalitate sunt diferite.","examples":[{"q":"R_1=2 Ω și R_2=4 Ω sunt în serie și sunt străbătuți de I=2 A. Determină puterile.","steps":["În serie I este comun.","P_1=I²R_1=4·2=8 W; P_2=4·4=16 W.","P_total=24 W; verificare U=I(R_1+R_2)=12 V și UI=24 W."],"answer":"8 W; 16 W","graph":"pw_groups311"},{"q":"R_1=6 Ω și R_2=3 Ω sunt în paralel la U=12 V. Află puterile.","steps":["În paralel U=12 V pe fiecare.","P_1=12²/6=24 W; P_2=12²/3=48 W.","P_total=72 W; rezistorul cu R mai mic disipă mai mult."],"answer":"24 W; 48 W"}],"practice":[{"q":"La I=2 A, R_1=3 Ω și R_2=6 Ω în serie. Află P_total.","hint":"P_total=I²(R_1+R_2).","steps":["P_total=4·9=36 W."],"answer":"36 W"},{"q":"Două rezistoare 4 Ω și 12 Ω în paralel, la U=12 V. Află P_total.","hint":"Adună U²/R_i.","steps":["P=144/4+144/12=36+12=48 W."],"answer":"48 W"},{"q":"Două rezistoare 2 Ω și 8 Ω în serie, la I=1 A. Află P_2.","hint":"În serie I este identic.","steps":["P_2=1²·8=8 W."],"answer":"8 W"},{"q":"Două rezistoare 6 Ω și 12 Ω în paralel la 12 V. Află raportul P_6/P_12.","hint":"P∝1/R la U constant.","steps":["(144/6)/(144/12)=24/12=2."],"answer":"2"}],"diagram":"pw_groups311"},{"id":"pw-generator","title":"Bilanțul puterilor pentru generatorul real","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"putere","guide":["Consideră sursa reală cu tensiunea electromotoare ℰ și rezistența internă r, alimentând R.","Calculează I=ℰ/(R+r) și tensiunea la borne U=ℰ−Ir=IR.","Separă puterea totală furnizată de generator P_g=ℰI, puterea disipată intern P_int=I²r și puterea externă P_ext=UI=I²R.","Verifică bilanțul: P_g=P_ext+P_int."],"formula":"ℰI=UI+I²r; I=ℰ/(R+r)","warning":"Nu numi puterea generatorului ℰI „putere utilă”; doar UI este transferată circuitului exterior.","examples":[{"q":"Generator ℰ=12 V, r=1 Ω, rezistor exterior R=5 Ω. Calculează cele trei puteri.","steps":["I=12/(5+1)=2 A; U=IR=10 V.","P_g=ℰI=12·2=24 W și P_int=I²r=4·1=4 W.","P_ext=UI=10·2=20 W; 24=20+4."],"answer":"P_g=24 W; P_int=4 W; P_ext=20 W","graph":"pw_balance311"},{"q":"Generator ℰ=18 V, r=2 Ω, sarcină R=4 Ω. Află P_g, P_int și P_ext.","steps":["I=18/(4+2)=3 A.","P_g=18·3=54 W; P_int=3²·2=18 W.","P_ext=3²·4=36 W; 54=18+36."],"answer":"54 W; 18 W; 36 W"}],"practice":[{"q":"ℰ=10 V,r=1 Ω,R=4 Ω. Determină P_ext.","hint":"I=10/(1+4)=2 A.","steps":["P_ext=2²·4=16 W."],"answer":"16 W"},{"q":"ℰ=15 V,r=1 Ω,R=4 Ω. Află P_int.","hint":"I=15/5=3 A.","steps":["P_int=3²·1=9 W."],"answer":"9 W"},{"q":"ℰ=24 V,r=2 Ω,R=6 Ω. Află P_g.","hint":"I=24/8=3 A.","steps":["P_g=ℰI=24·3=72 W."],"answer":"72 W"},{"q":"ℰ=9 V,r=1 Ω,R=2 Ω. Află P_ext și P_int.","hint":"I=9/3=3 A.","steps":["P_ext=9·2=18 W; P_int=9·1=9 W."],"answer":"18 W; 9 W"}],"diagram":"pw_balance311"},{"id":"pw-randament","title":"Randamentul generatorului în sarcină","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"putere","guide":["Consideră că generatorul debitează într-un rezistor exterior R>0.","Randamentul este raportul puterii utile externe la puterea totală furnizată: η=P_ext/P_g.","Din U=IR, ℰ=I(R+r) obții η=U/ℰ=R/(R+r); exprimă procentual dacă este cerut."],"formula":"η=UI/(ℰI)=U/ℰ=R/(R+r)","warning":"Randamentul generatorului nu este randamentul unui motor termic; nu folosi formula Carnot aici.","examples":[{"q":"O sursă ℰ=12 V, r=2 Ω alimentează R=10 Ω. Determină randamentul.","steps":["η=R/(R+r)=10/(10+2)=10/12.","η=5/6≈0,8333.","Randament ≈83,3%."],"answer":"83,3%","graph":"pw_source311"},{"q":"ℰ=10 V, r=1 Ω, R=4 Ω. Află randamentul generatorului.","steps":["I=10/(4+1)=2 A; U=IR=8 V.","η=U/ℰ=8/10=0,8.","Randamentul generatorului este 80%."],"answer":"80%"}],"practice":[{"q":"R=9 Ω, r=1 Ω. Află η.","hint":"η=R/(R+r).","steps":["η=9/10=90%."],"answer":"90%"},{"q":"R=3 Ω, r=1 Ω. Află η.","hint":"Împarte R la R+r.","steps":["η=3/4=75%."],"answer":"75%"},{"q":"ℰ=20 V, U=15 V. Află η.","hint":"η=U/ℰ.","steps":["η=15/20=75%."],"answer":"75%"},{"q":"R=2 Ω,r=2 Ω. Află η.","hint":"R=r.","steps":["η=2/(2+2)=50%."],"answer":"50%"}],"diagram":"pw_source311"},{"id":"pw-max","title":"Transferul maxim de putere către sarcină","topic":"Electricitate","level":"Avansat","chapter":"electricitate","subchapter":"putere","guide":["Generatorul real are ℰ și r fixe și alimentează un rezistor exterior variabil R>0.","Scrie puterea externă: P(R)=ℰ²R/(R+r)².","Aplică inegalitatea (R+r)²≥4Rr: P≤ℰ²/(4r). Egalitatea apare dacă R=r.","În această condiție randamentul generatorului este η=1/2, nu randamentul maxim posibil."],"formula":"P_ext(R)=ℰ²R/(R+r)²; P_max=ℰ²/(4r), pentru R=r","warning":"Puterea utilă maximă și randamentul maxim NU apar în aceeași condiție; pentru R=r randamentul este 50%.","examples":[{"q":"O sursă ℰ=12 V și r=3 Ω alimentează un rezistor variabil. Află P_ext maximă.","steps":["Puterea sarcinii este maximă la R=r=3 Ω.","P_max=ℰ²/(4r)=144/(4·3)=12 W.","I=ℰ/(R+r)=12/6=2 A; U=IR=6 V; η=50%."],"answer":"R=3 Ω; P_max=12 W","graph":"pw_max311"},{"q":"O sursă ℰ=20 V și r=5 Ω. Determină sarcina optimă și puterea maximă.","steps":["Condiția este R=r=5 Ω.","P_max=20²/(4·5)=400/20=20 W.","La maxim I=20/(5+5)=2 A și U=10 V."],"answer":"R=5 Ω; P_max=20 W"}],"practice":[{"q":"ℰ=8 V,r=2 Ω. Află P_max.","hint":"ℰ²/(4r).","steps":["P_max=64/8=8 W."],"answer":"8 W"},{"q":"ℰ=16 V,r=4 Ω. Află P_max.","hint":"R trebuie ales egal cu r.","steps":["P_max=256/16=16 W."],"answer":"16 W"},{"q":"ℰ=10 V,r=1 Ω. Află P_max.","hint":"Împarte ℰ² la 4r.","steps":["P_max=100/4=25 W."],"answer":"25 W"},{"q":"ℰ=6 V,r=3 Ω. Află P_max.","hint":"P_max=36/12.","steps":["3 W, pentru R=3 Ω."],"answer":"3 W"}],"diagram":"pw_max311"},{"id":"pw-grafic","title":"Interpretarea graficului P_ext(R)","topic":"Electricitate","level":"Avansat","chapter":"electricitate","subchapter":"putere","guide":["Pentru generatorul fix, funcția P_ext(R)=ℰ²R/(R+r)² pornește din P(0)=0 (limită de scurtcircuit idealizat).","Graficul crește până la maximul din R=r și apoi scade spre zero când R tinde la infinit.","Identifică maximul și citește valorile folosind formula, nu confunda ordonata cu randamentul."],"formula":"P_ext=ℰ²R/(R+r)²; maxim la R=r; η(r)=50%","warning":"În cazul R=0, puterea externă este zero, dar sursa poate disipa o putere internă mare: nu realiza scurtcircuit practic.","examples":[{"q":"Pentru ℰ=12 V și r=2 Ω, găsește punctul de maxim al graficului P_ext(R) și P(6 Ω).","steps":["Maximul se află la R=r=2 Ω.","P_max=12²/(4·2)=18 W.","P(6)=12²·6/(6+2)²=864/64=13,5 W."],"answer":"Maxim (2 Ω,18 W); P(6 Ω)=13,5 W","graph":"pw_max311"},{"q":"ℰ=8 V, r=2 Ω. Compară puterea la R=r cu puterea la R=6 Ω.","steps":["La R=2 Ω, P_max=64/(4·2)=8 W.","La R=6 Ω, P=64·6/(8²)=6 W.","Curba a coborât sub maxim pentru R>r."],"answer":"8 W și 6 W"}],"practice":[{"q":"ℰ=12 V, r=1 Ω. La ce R este maximul și cât este P_max?","hint":"Maximul este la R=r.","steps":["R=1 Ω; P_max=144/4=36 W."],"answer":"1 Ω; 36 W"},{"q":"ℰ=12 V,r=1 Ω,R=3 Ω. Află P_ext.","hint":"P=ℰ²R/(R+r)².","steps":["P=144·3/16=27 W."],"answer":"27 W"},{"q":"ℰ=12 V,r=2 Ω,R=6 Ω. Află P_ext.","hint":"P=144·6/64.","steps":["P=13,5 W."],"answer":"13,5 W"},{"q":"ℰ=10 V,r=5 Ω. La ce R este maximul și cât este P_max?","hint":"P_max=ℰ²/(4r).","steps":["R=5 Ω; P_max=100/20=5 W."],"answer":"5 Ω; 5 W"}],"diagram":"pw_max311"},{"id":"pw-motor","title":"Receptor electric: putere utilă și pierderi","topic":"Electricitate","level":"Avansat","chapter":"electricitate","subchapter":"putere","guide":["Modelăm un motor de curent continuu în regim staționar printr-o tensiune contraelectromotoare ℰ′ și rezistența internă r_m.","Ecuația receptorului este U=ℰ′+Ir_m; deci I=(U−ℰ′)/r_m.","Puterea absorbită P_el=UI se împarte în P_conv=ℰ′I și pierderile Joule P_J=I²r_m.","Doar dacă neglijăm pierderile mecanice, puterea convertită P_conv este și puterea mecanică utilă."],"formula":"UI=ℰ′I+I²r_m; η=ℰ′/U (dacă pierderile mecanice sunt neglijate)","warning":"Nu confunda tensiunea contraelectromotoare a motorului cu t.e.m. a unei surse care debitează.","examples":[{"q":"Motor idealizat: U=12 V, ℰ′=8 V, r_m=2 Ω. Află intensitatea și puterile.","steps":["I=(U−ℰ′)/r_m=(12−8)/2=2 A.","P_el=UI=24 W; P_conv=ℰ′I=16 W.","P_J=I²r_m=4·2=8 W; 24=16+8; η=16/24=2/3."],"answer":"I=2 A; P_conv=16 W; P_J=8 W","graph":"pw_motor311"},{"q":"Motor idealizat: U=24 V, ℰ′=18 V, r_m=3 Ω. Determină randamentul fără pierderi mecanice.","steps":["I=(24−18)/3=2 A.","P_el=24·2=48 W, P_conv=18·2=36 W, P_J=2²·3=12 W.","η=36/48=75%."],"answer":"75%"}],"practice":[{"q":"Motor: U=10 V, ℰ′=6 V,r_m=2 Ω. Află P_conv.","hint":"I=(10−6)/2=2 A.","steps":["P_conv=6·2=12 W."],"answer":"12 W"},{"q":"Motor: U=18 V, ℰ′=12 V,r_m=3 Ω. Află P_J.","hint":"I=2 A.","steps":["P_J=I²r_m=4·3=12 W."],"answer":"12 W"},{"q":"Motor: U=20 V, ℰ′=16 V,r_m=2 Ω. Află P_conv.","hint":"I=2 A.","steps":["P_conv=16·2=32 W."],"answer":"32 W"},{"q":"Motor: U=15 V, ℰ′=9 V,r_m=3 Ω. Află randamentul idealizat.","hint":"η=ℰ′/U.","steps":["η=9/15=60%."],"answer":"60%"}],"diagram":"pw_motor311"},{"id":"pw-limita","title":"Alegerea rezistorului după puterea nominală","topic":"Electricitate","level":"Mediu","chapter":"electricitate","subchapter":"putere","guide":["Identifică rezistența R și puterea maxim admisă P_nom în condițiile precizate.","Din P=I²R rezultă I_max=√(P_nom/R).","Din P=U²/R rezultă U_max=√(P_nomR); respectă ambele limite."],"formula":"I_max=√(P_nom/R); U_max=√(P_nom·R)","warning":"Nu aplica tensiuni peste limita nominală; calculele sunt teoretice și nu înlocuiesc indicațiile producătorului.","examples":[{"q":"Un rezistor are R=4 Ω și puterea nominală P_nom=9 W. Află I_max și U_max.","steps":["I_max=√(9/4)=1,5 A.","U_max=√(9·4)=√36=6 V.","Verificare: U_max·I_max=6·1,5=9 W."],"answer":"I_max=1,5 A; U_max=6 V","graph":"pw_rating311"},{"q":"Un rezistor R=25 Ω suportă cel mult 4 W. Ce intensitate și tensiune maxime admitem?","steps":["I_max=√(4/25)=0,4 A.","U_max=√(4·25)=10 V.","Verificare: P=10²/25=4 W."],"answer":"0,4 A; 10 V"}],"practice":[{"q":"R=16 Ω, P_nom=4 W. Află U_max.","hint":"U_max=√(PR).","steps":["U_max=√64=8 V."],"answer":"8 V"},{"q":"R=100 Ω, P_nom=1 W. Află I_max.","hint":"I_max=√(P/R).","steps":["I_max=√(1/100)=0,1 A."],"answer":"0,1 A"},{"q":"R=9 Ω, P_nom=4 W. Află U_max.","hint":"√(4·9).","steps":["U_max=6 V."],"answer":"6 V"},{"q":"R=4 Ω, P_nom=16 W. Află I_max.","hint":"√(16/4).","steps":["I_max=2 A."],"answer":"2 A"}],"diagram":"pw_rating311"}];
 const problems=[{"id":"PW311-01","title":"Puterea unui rezistor","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-putere","question":"La U=12 V și I=3 A, puterea absorbită de un rezistor este:","options":["12 W","24 W","36 W","48 W"],"correct":2,"steps":["P=UI=12·3=36 W."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-02","title":"Putere din I și R","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-putere","question":"Un rezistor R=5 Ω este străbătut de I=2 A. Puterea disipată este:","options":["10 W","20 W","25 W","40 W"],"correct":1,"steps":["P=I²R=4·5=20 W."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-03","title":"Efect Joule","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-joule","question":"Prin R=2 Ω trece I=3 A timp de 10 s. Căldura Joule este:","options":["60 J","90 J","180 J","360 J"],"correct":2,"steps":["Q=I²Rt=9·2·10=180 J."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-04","title":"Energie în kWh","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Fundamental","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-kwh","question":"Un dispozitiv de 500 W funcționează 4 h. Energia consumată este:","options":["0,5 kWh","1 kWh","2 kWh","4 kWh"],"correct":2,"steps":["500 W=0,5 kW; W=0,5·4=2 kWh."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-05","title":"Serie: comparația puterilor","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-serie-paralel","question":"Două rezistoare de 3 Ω și 6 Ω sunt legate în serie. Raportul P_6/P_3 este:","options":["1/2","1","2","4"],"correct":2,"steps":["La aceeași intensitate, P=I²R; raportul este 6/3=2."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-06","title":"Paralel: comparația puterilor","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-serie-paralel","question":"Două rezistoare de 3 Ω și 6 Ω sunt legate în paralel. Raportul P_3/P_6 este:","options":["1/2","1","2","4"],"correct":2,"steps":["La aceeași tensiune, P=U²/R; raportul este 6/3=2."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-07","title":"Pierdere internă a generatorului","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-generator","question":"Generatorul ℰ=12 V, r=1 Ω alimentează R=5 Ω. Puterea disipată intern este:","options":["2 W","4 W","12 W","24 W"],"correct":1,"steps":["I=12/6=2 A; P_int=I²r=4 W."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-08","title":"Putere externă a generatorului","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-generator","question":"Generatorul ℰ=12 V, r=1 Ω alimentează R=5 Ω. Puterea utilă externă este:","options":["4 W","12 W","20 W","24 W"],"correct":2,"steps":["I=2 A; P_ext=I²R=4·5=20 W."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-09","title":"Randamentul sursei","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-randament","question":"Un generator cu R=3 Ω și r=1 Ω are randamentul:","options":["25%","50%","75%","100%"],"correct":2,"steps":["η=R/(R+r)=3/4=75%."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-10","title":"Condiția de putere maximă","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["bac","poli","atm","umf","pompieri"],"method":"pw-max","question":"Pentru transfer maxim de putere de la o sursă reală cu r=2 Ω, sarcina trebuie să aibă:","options":["R=0 Ω","R=1 Ω","R=2 Ω","R=4 Ω"],"correct":2,"steps":["Puterea externă P(R) are maxim la R=r=2 Ω."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-11","title":"Valoarea puterii maxime","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Avansat","goals":["poli","atm","pompieri"],"method":"pw-max","question":"Pentru ℰ=10 V și r=2 Ω, puterea maximă livrată sarcinii este:","options":["10 W","12,5 W","20 W","25 W"],"correct":1,"steps":["P_max=ℰ²/(4r)=100/8=12,5 W."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-12","title":"Graficul puterii externe","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Avansat","goals":["poli","atm","pompieri"],"method":"pw-grafic","question":"La un generator real simplu cu ℰ,r>0 constante, P_ext(R) pentru R→∞:","options":["crește fără limită","tinde la ℰ²/r","tinde la zero","rămâne egală cu P_max"],"correct":2,"steps":["P_ext=ℰ²R/(R+r)²≈ℰ²/R→0."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-13","title":"Puterea convertită de motor","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Avansat","goals":["poli","atm","pompieri"],"method":"pw-motor","question":"Motor idealizat U=12 V, ℰ′=8 V și I=2 A. Puterea convertită în energie mecanică este:","options":["8 W","16 W","20 W","24 W"],"correct":1,"steps":["P_conv=ℰ′I=8·2=16 W."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-14","title":"Pierderile motorului","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["poli","atm","pompieri"],"method":"pw-motor","question":"Motor idealizat cu I=2 A și r_m=3 Ω. Pierderea electrică Joule este:","options":["6 W","9 W","12 W","24 W"],"correct":2,"steps":["P_J=I²r_m=4·3=12 W."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-15","title":"Putere nominală","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["poli","atm","pompieri"],"method":"pw-limita","question":"Rezistorul R=9 Ω admite P_nom=4 W. Tensiunea maximă calculată este:","options":["3 V","4 V","6 V","9 V"],"correct":2,"steps":["U_max=√(P_nomR)=√36=6 V."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."},{"id":"PW311-16","title":"Randament la putere maximă","topic":"Electricitate","chapter":"electricitate","subchapter":"putere","level":"Mediu","goals":["poli","atm","pompieri"],"method":"pw-randament","question":"Pentru generator real cu r>0, la sarcina R=r randamentul generatorului este:","options":["25%","50%","75%","100%"],"correct":1,"steps":["η=R/(R+r)=r/(2r)=50%."],"hint":"Identifică mărimile, unitățile și relația de putere adecvată situației.","mistake":"Nu confunda puterea utilă externă cu puterea totală a generatorului sau cu pierderile Joule."}];
 const sc=d.chapters.find(c=>c.id==='electricitate').subchapters.find(s=>s.id==='putere');
 sc.title='Energia și puterea electrică';
 sc.desc='Puterea în rezistoare, efectul Joule, energie în kWh, generatoare reale, randament și transfer maxim de putere.';
 sc.points=[
  'Pe un rezistor ohmic: P=UI=I²R=U²/R; energia electrică la putere constantă este W=Pt.',
  'Efect Joule: Q=I²Rt. Unitatea kWh este unitate de energie: 1 kWh=3,6·10⁶ J.',
  'Generator real care debitează: ℰI=UI+I²r, cu U=ℰ−Ir. Puterea utilă externă este P_ext=UI.',
  'Randamentul generatorului este η=P_ext/(ℰI)=U/ℰ=R/(R+r), pentru o sarcină rezistivă R.',
  'Puterea transmisă sarcinii P_ext(R)=ℰ²R/(R+r)² este maximă la R=r, când η=50%.',
  'Un receptor cu tensiune contraelectromotoare ℰ′ și rezistență r_m satisface U=ℰ′+Ir_m; conversia de energie este P_conv=ℰ′I.'
 ];
 sc.formula='P=UI=I²R=U²/R; W=Pt; Q=I²Rt; ℰI=UI+I²r; P_max=ℰ²/(4r) (R=r)';
 sc.memorator=[
  'Rezistor ohmic: P=UI=I²R=U²/R; SI: W (watt) și J (joule).',
  'Energie la putere constantă W=Pt; 1 kWh=3,6·10⁶ J.',
  'Efect Joule: Q=I²Rt pentru I și R constante.',
  'Generator real: P_g=ℰI, P_int=I²r, P_ext=UI și P_g=P_int+P_ext.',
  'Generator: η=U/ℰ=R/(R+r); la R=r, puterea pe sarcină este maximă, dar η=50%.',
  'La serie: P_i∝R_i (I constant); la paralel: P_i∝1/R_i (U constant).',
  'Receptor idealizat: U=ℰ′+Ir_m; UI=ℰ′I+I²r_m; puterea mecanică utilă coincide cu ℰ′I doar dacă pierderile mecanice sunt neglijate.',
  'Siguranță: scurtcircuitul este doar un caz matematic limită în probleme; nu se realizează practic.'
 ];
 sc.methods.push(...methods.map(m=>m.id));
 d.mechanicsMethods.push(...methods); d.problems.push(...problems);
 d.powerTestIds=problems.slice(0,12).map(p=>p.id);
 d.version='3.11.0';
})();

/* Evităm reprezentarea dublă a aceleiași diagrame în metoda de putere și primul exemplu. */
(()=>{for(const m of window.FIZICA_DATE.mechanicsMethods){if(m.subchapter==='putere'&&m.diagram){for(const ex of m.examples){if(ex.graph===m.diagram)delete ex.graph;}}}})();

/* Extindere 3.12.0 — Optică: reflexie, refracție, reflexie totală, prismă (enunțuri originale). */
(()=>{
 const d=window.FIZICA_DATE;
 const sub=d.chapters.find(c=>c.id==='optica').subchapters.find(s=>s.id==='reflexie');
 const ms=[{"id":"op312-reflexie","title":"Reflexia pe o oglindă plană: unghiuri și normale","topic":"Optică","level":"Fundamental","chapter":"optica","subchapter":"reflexie","guide":["Desenează suprafața reflectantă și normala la punctul de incidență.","Măsoară unghiurile față de normală, nu față de suprafața oglinzii.","Aplică legea reflexiei: i=r; raza incidentă și cea reflectată sunt de aceeași parte a suprafeței."],"formula":"i = r;  unghiul cu suprafața = 90° − i","warning":"Unghiul de incidență este față de normală; dacă enunțul dă unghiul față de oglindă, întâi află complementul.","examples":[{"q":"Raza incidentă face 35° cu normala unei oglinzi plane. Ce unghi formează raza reflectată cu suprafața?","steps":["i=35°; legea reflexiei dă r=35°.","Unghiul cu suprafața este 90°−35°=55°."],"answer":"55°","graph":"opt_reflex312"},{"q":"Raza incidentă face 20° cu suprafața oglinzii. Determină unghiul dintre raza incidentă și cea reflectată.","steps":["Față de normală: i=90°−20°=70°.","Unghiul dintre raze este 2i=140°."],"answer":"140°","graph":"opt_reflex312"}],"practice":[{"q":"i=25°. Află unghiul de reflexie.","hint":"Folosește i=r.","steps":["r=25°."],"answer":"25°"},{"q":"Raza face 40° cu oglinda. Află i.","hint":"Normala este perpendiculară pe oglindă.","steps":["i=90°−40°=50°."],"answer":"50°"},{"q":"i=30°. Află unghiul dintre raza incidentă și cea reflectată.","hint":"Unghiul dintre raze este 2i.","steps":["2·30°=60°."],"answer":"60°"},{"q":"Raza reflectată face 65° cu normala. Ce unghi face raza incidentă cu oglinda?","hint":"i=r și folosește complementul.","steps":["i=65°; față de oglindă: 90°−65°=25°."],"answer":"25°"}],"diagram":"opt_reflex312"},{"id":"op312-oglinda","title":"Imaginea într-o oglindă plană","topic":"Optică","level":"Fundamental","chapter":"optica","subchapter":"reflexie","guide":["Trasează normala la oglindă prin obiect.","Imaginea este virtuală și simetrică față de planul oglinzii: distanțele obiect–oglindă și oglindă–imagine sunt egale.","Pentru distanța obiect–imagine adună cele două distanțe egale."],"formula":"d_imagine = d_obiect;  D_obiect–imagine=2d","warning":"Imaginea din oglinda plană este virtuală; nu se formează pe un ecran în spatele oglinzii.","examples":[{"q":"Un punct luminos este la 0,40 m în fața unei oglinzi plane. Cât este distanța punct–imagine?","steps":["Imaginea se află la 0,40 m în spatele oglinzii.","D=0,40+0,40=0,80 m."],"answer":"0,80 m","graph":"opt_mirror312"},{"q":"Un elev se apropie cu 0,30 m de o oglindă plană fixă. Cu cât scade distanța dintre elev și imagine?","steps":["D=2d, deci variația distanței este dublă față de variația distanței elev–oglindă.","ΔD=2·0,30=0,60 m."],"answer":"0,60 m","graph":"opt_mirror312"}],"practice":[{"q":"Un obiect este la 25 cm de oglindă. Cât de departe este imaginea de oglindă?","hint":"Simetrie față de oglindă.","steps":["d_i=25 cm."],"answer":"25 cm"},{"q":"Un obiect e la 15 cm de oglindă. Distanța obiect–imagine?","hint":"D=2d.","steps":["D=30 cm."],"answer":"30 cm"},{"q":"Distanța obiect–imagine e 1,2 m. Cât este d?","hint":"d=D/2.","steps":["d=0,6 m."],"answer":"0,6 m"},{"q":"Obiectul se îndepărtează cu 10 cm de oglindă. Cu cât crește distanța obiect–imagine?","hint":"D=2d.","steps":["ΔD=20 cm."],"answer":"20 cm"}],"diagram":"opt_mirror312"},{"id":"op312-snell","title":"Refracția: legea Snell–Descartes","topic":"Optică","level":"Mediu","chapter":"optica","subchapter":"reflexie","guide":["Desenează normala la dioptru și orientează razele incidente și refractate.","Notează indicii absoluți n₁ și n₂, apoi scrie n₁ sin i=n₂ sin r.","Dacă n₂>n₁, raza refractată se apropie de normală; verifică domeniul sinusului."],"formula":"n₁ sin i = n₂ sin r","warning":"Nu presupune i=r la refracție; această egalitate este valabilă doar în condiții particulare (ex. incidență normală).","examples":[{"q":"Din aer (n₁=1), o rază intră într-un mediu cu n₂=1,5 sub unghiul i=30°. Determină r.","steps":["sin r=(n₁/n₂)sin i=(1/1,5)·0,5=1/3.","r=arcsin(1/3)≈19,47°."],"answer":"r≈19,47°","graph":"opt_snell312"},{"q":"O rază trece din sticlă (n₁=1,5) în aer (n₂=1), având i=30°. Determină r.","steps":["sin r=(1,5/1)·sin30°=0,75.","r=arcsin(0,75)≈48,59°; raza se îndepărtează de normală."],"answer":"r≈48,59°","graph":"opt_snell312"}],"practice":[{"q":"n₁=1, n₂=2, i=30°. Află sin r.","hint":"Aplică n₁sin i=n₂sin r.","steps":["sin r=0,5/2=0,25."],"answer":"1/4"},{"q":"n₁=1, n₂=√2, i=45°. Determină r.","hint":"sin r=sin45°/√2.","steps":["sin r=1/2 ⇒ r=30°."],"answer":"30°"},{"q":"n₁=√2, n₂=1, i=30°. Determină r.","hint":"sin r=√2·sin30°.","steps":["sin r=√2/2 ⇒ r=45°."],"answer":"45°"},{"q":"Raza trece din aer în apă n=4/3 cu i=30°. Află sin r.","hint":"sin r=sin30°/(4/3).","steps":["sin r=(1/2)(3/4)=3/8."],"answer":"3/8"}],"diagram":"opt_snell312"},{"id":"op312-indice","title":"Indice de refracție, viteză și lungime de undă","topic":"Optică","level":"Fundamental","chapter":"optica","subchapter":"reflexie","guide":["Aplică n=c/v pentru viteza luminii în mediul transparent.","La trecerea dintr-un mediu în altul, frecvența rămâne constantă.","Din v=λf rezultă λ₂/λ₁=v₂/v₁=n₁/n₂."],"formula":"n=c/v;  f=constantă la dioptru;  λ₂/λ₁=n₁/n₂","warning":"La refracție se modifică viteza și lungimea de undă, nu frecvența.","examples":[{"q":"Lumina intră într-o sticlă cu indice n=1,5. Află viteza de propagare (c=3·10⁸ m/s).","steps":["v=c/n=3·10⁸/1,5.","v=2·10⁸ m/s."],"answer":"2·10⁸ m/s","graph":"opt_snell312"},{"q":"O undă luminoasă are în aer lungimea λ₀=600 nm. Află lungimea de undă într-un mediu cu n=1,5 (n_aer≈1).","steps":["Frecvența rămâne aceeași.","λ=λ₀/n=600/1,5=400 nm."],"answer":"400 nm","graph":"opt_snell312"}],"practice":[{"q":"Pentru n=2, află v dacă c=3·10⁸ m/s.","hint":"v=c/n.","steps":["v=1,5·10⁸ m/s."],"answer":"1,5·10⁸ m/s"},{"q":"λ₀=500 nm, n=1,25. Află λ.","hint":"λ=λ₀/n.","steps":["λ=500/1,25=400 nm."],"answer":"400 nm"},{"q":"Indicele este n=1,5. Află raportul v/c.","hint":"v/c=1/n.","steps":["v/c=2/3."],"answer":"2/3"},{"q":"Lumina trece din n₁=1,5 în n₂=1. Află λ₂/λ₁.","hint":"Raportul este n₁/n₂.","steps":["λ₂/λ₁=1,5."],"answer":"1,5"}],"diagram":"opt_snell312"},{"id":"op312-limit","title":"Unghi limită și reflexia totală","topic":"Optică","level":"Mediu","chapter":"optica","subchapter":"reflexie","guide":["Verifică întâi dacă lumina trece dintr-un mediu mai refringent spre unul mai puțin refringent (n₁>n₂).","Determină unghiul limită folosind sin i_lim=n₂/n₁.","Compară i cu i_lim: pentru i>i_lim are loc reflexia totală, pentru i=i_lim refracția este razantă."],"formula":"sin i_lim=n₂/n₁ (n₁>n₂)","warning":"Reflexia totală nu apare la trecerea dintr-un mediu cu n mai mic într-unul cu n mai mare.","examples":[{"q":"O rază merge dintr-un mediu cu n₁=√2 spre aer (n₂=1). Calculează unghiul limită.","steps":["sin i_lim=1/√2=√2/2.","i_lim=45°."],"answer":"45°","graph":"opt_total312"},{"q":"Din sticlă cu n₁=1,5 spre aer, o rază ajunge la dioptru cu i=50°. Există reflexie totală?","steps":["sin i_lim=1/1,5=2/3 ⇒ i_lim≈41,81°.","50°>41,81° ⇒ are loc reflexie totală."],"answer":"Da, deoarece i>i_lim","graph":"opt_total312"}],"practice":[{"q":"n₁=2, n₂=1. Află i_lim.","hint":"sin i_lim=1/2.","steps":["i_lim=30°."],"answer":"30°"},{"q":"Pentru n₁=1,5 și n₂=1, i=20°. Există reflexie totală?","hint":"Compară i cu aprox. 41,8°.","steps":["20°<41,8° ⇒ nu."],"answer":"Nu"},{"q":"n₁=√2, n₂=1, i=60°. Există reflexie totală?","hint":"i_lim=45°.","steps":["60°>45° ⇒ da."],"answer":"Da"},{"q":"Din aer în sticlă, poate avea loc reflexie totală?","hint":"Verifică ordinea indicilor.","steps":["n₁<n₂ ⇒ nu există reflexie totală."],"answer":"Nu"}],"diagram":"opt_total312"},{"id":"op312-lama","title":"Lama cu fețe plan-paralele: deplasarea laterală","topic":"Optică","level":"Avansat","chapter":"optica","subchapter":"reflexie","guide":["Desenează cele două dioptre paralele, normalele și traseul razei; raza emergentă este paralelă cu cea incidentă, dacă mediul exterior este același.","Din Snell determină unghiul refractat r.","Pentru grosime e, deplasarea laterală d=e·sin(i−r)/cos r."],"formula":"d=e sin(i−r)/cos r","warning":"Nu confunda deplasarea laterală cu distanța parcursă de rază în interiorul lamei.","examples":[{"q":"O lamă cu grosimea e=6 cm produce unghiurile i=60° și r=30°. Calculează deplasarea laterală.","steps":["d=6·sin(60°−30°)/cos30°=6·0,5/(√3/2).","d=2√3 cm≈3,46 cm."],"answer":"≈3,46 cm","graph":"opt_plate312"},{"q":"Pentru e=4 cm, i=45°, r=30°, află deplasarea laterală.","steps":["d=4·sin15°/cos30°.","sin15°≈0,2588; cos30°≈0,8660 ⇒ d≈1,20 cm."],"answer":"≈1,20 cm","graph":"opt_plate312"}],"practice":[{"q":"La incidență normală i=0°, cât este d?","hint":"Atunci r=0°.","steps":["d=0."],"answer":"0"},{"q":"e=2 cm, i=60°, r=30°. Află d.","hint":"d=e·sin30°/cos30°.","steps":["d=2/√3 cm≈1,15 cm."],"answer":"≈1,15 cm"},{"q":"e=3 cm, i=r. Află d.","hint":"Dacă i−r=0°, sin0°=0.","steps":["d=0."],"answer":"0"},{"q":"La aceeași incidență și aceiași indici, dacă grosimea se dublează, cum se modifică d?","hint":"d este proporțională cu e.","steps":["d se dublează."],"answer":"Se dublează"}],"diagram":"opt_plate312"},{"id":"op312-prisma","title":"Prisma optică: deviația și deviația minimă","topic":"Optică","level":"Avansat","chapter":"optica","subchapter":"reflexie","guide":["Identifică unghiul refringent A și unghiurile de refracție din prismă r₁ și r₂: A=r₁+r₂.","Deviația totală este δ=i₁+i₂−A.","La deviația minimă (simetrie): i₁=i₂, r₁=r₂=A/2 și n=sin((A+δ_min)/2)/sin(A/2), pentru prismă în aer."],"formula":"A=r₁+r₂;  δ=i₁+i₂−A;  n=sin[(A+δ_min)/2]/sin(A/2)","warning":"Formula indicelui prin deviația minimă presupune prismă în aer și traseu simetric.","examples":[{"q":"O prismă are A=60°, i₁=45° și i₂=55°. Află deviația totală.","steps":["δ=i₁+i₂−A.","δ=45°+55°−60°=40°."],"answer":"40°","graph":"opt_prism312"},{"q":"Pentru o prismă în aer cu A=60° și δ_min=30°, află indicele optic.","steps":["n=sin((60°+30°)/2)/sin(60°/2).","n=sin45°/sin30°=(√2/2)/(1/2)=√2≈1,414."],"answer":"n=√2≈1,414","graph":"opt_prism312"}],"practice":[{"q":"A=40°, i₁=40°, i₂=50°. Află δ.","hint":"δ=i₁+i₂−A.","steps":["δ=50°."],"answer":"50°"},{"q":"A=60°, r₁=20°. Află r₂.","hint":"A=r₁+r₂.","steps":["r₂=40°."],"answer":"40°"},{"q":"A=60°, δ_min=60°. Află indicele n.","hint":"n=sin60°/sin30°.","steps":["n=√3≈1,732."],"answer":"√3"},{"q":"La deviația minimă, A=50°. Află r₁ și r₂.","hint":"r₁=r₂=A/2.","steps":["r₁=r₂=25°."],"answer":"25° fiecare"}],"diagram":"opt_prism312"},{"id":"op312-aparenta","title":"Adâncimea aparentă la observare aproape normală","topic":"Optică","level":"Mediu","chapter":"optica","subchapter":"reflexie","guide":["Identifică mediul în care este obiectul (indice n₂) și mediul observatorului (indice n₁).","Pentru raze apropiate de normală la suprafața plană, adâncimea aparentă este h_ap=h·n₁/n₂.","Precizează că relația este paraxială; la unghiuri mari apar diferențe."],"formula":"h_ap = h·n₁/n₂ (aproximație paraxială)","warning":"Relația pentru adâncime aparentă se aplică la observație aproape normală, nu oricărei raze oblice.","examples":[{"q":"Un obiect se află la h=1,20 m sub apă cu n_apă=4/3 și este observat din aer, aproape normal. Află h_ap.","steps":["h_ap=h·n_aer/n_apă=1,20·1/(4/3).","h_ap=0,90 m."],"answer":"0,90 m","graph":"opt_depth312"},{"q":"Un obiect din sticlă cu indice n=1,5 se află la adâncimea reală 60 cm, observat din aer aproape normal. Află adâncimea aparentă.","steps":["h_ap=60·1/1,5 cm.","h_ap=40 cm."],"answer":"40 cm","graph":"opt_depth312"}],"practice":[{"q":"h=80 cm în apă n=4/3, observare din aer. Află h_ap.","hint":"Înmulțește cu 3/4.","steps":["h_ap=60 cm."],"answer":"60 cm"},{"q":"h=30 cm într-un mediu n=1,5, observat din aer. Află h_ap.","hint":"Împarte h la n.","steps":["h_ap=20 cm."],"answer":"20 cm"},{"q":"Adâncimea aparentă este 45 cm într-un lichid n=4/3, observat din aer. Află adâncimea reală.","hint":"h=h_ap·n.","steps":["h=45·4/3=60 cm."],"answer":"60 cm"},{"q":"h=1 m într-un mediu n=2, observat din aer. Află h_ap.","hint":"h_ap=h/n.","steps":["h_ap=0,5 m."],"answer":"0,5 m"}],"diagram":"opt_depth312"}];
 const ps=[{"id":"OP312-01","title":"Legea reflexiei","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"op312-reflexie","question":"Pentru i=35°, unghiul de reflexie este:","options":["25°","35°","55°","70°"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["i=r=35°."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-02","title":"Incidență față de oglindă","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"op312-reflexie","question":"O rază formează 20° cu suprafața oglinzii. Unghiul de incidență este:","options":["20°","40°","70°","90°"],"correct":2,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["i=90°−20°=70°."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-03","title":"Oglindă plană","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"op312-oglinda","question":"Un obiect este la 40 cm de oglinda plană. Distanța obiect–imagine este:","options":["20 cm","40 cm","80 cm","160 cm"],"correct":2,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["D=2d=80 cm."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-04","title":"Deplasarea obiectului","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"op312-oglinda","question":"Un obiect se apropie cu 15 cm de oglinda plană. Cu cât se micșorează distanța obiect–imagine?","options":["7,5 cm","15 cm","30 cm","60 cm"],"correct":2,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["D=2d ⇒ ΔD=30 cm."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-05","title":"Legea refracției","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"op312-snell","question":"Din aer (n₁=1) spre mediu n₂=2, i=30°. Valoarea sin r este:","options":["1/2","1/4","1/3","3/4"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["sin r=(1/2)sin30°=1/4."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-06","title":"Reflexia vs refracția","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"op312-snell","question":"Din aer într-un mediu cu n mai mare, raza refractată:","options":["se depărtează de normală","se apropie de normală","rămâne mereu paralelă cu raza incidentă","se reflectă total"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["Conform legii Snell, n₂>n₁ ⇒ r<i."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-07","title":"Viteza luminii în sticlă","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"op312-indice","question":"Pentru n=1,5, c=3·10⁸ m/s, viteza luminii este:","options":["1,5·10⁸ m/s","2·10⁸ m/s","3·10⁸ m/s","4,5·10⁸ m/s"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["v=c/n=2·10⁸ m/s."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-08","title":"Lungimea de undă","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Fundamental","goals":["bac","poli","umf","pompieri"],"method":"op312-indice","question":"λ₀=600 nm în aer și n=1,5. Lungimea de undă în mediu este:","options":["300 nm","400 nm","600 nm","900 nm"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["λ=λ₀/n=400 nm."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-09","title":"Unghi limită","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"op312-limit","question":"Din n₁=2 în aer n₂=1, unghiul limită este:","options":["15°","30°","45°","60°"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["sin i_lim=1/2 ⇒ i_lim=30°."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-10","title":"Condiția reflexiei totale","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Mediu","goals":["bac","poli","umf","pompieri"],"method":"op312-limit","question":"Reflexia totală este posibilă când:","options":["n₁<n₂ și i>i_lim","n₁>n₂ și i>i_lim","n₁=n₂ la orice i","n₁<n₂ la i=0°"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["Pentru reflexie totală trebuie n₁>n₂ și i>i_lim."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-11","title":"Lamă plan-paralelă","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Mediu","goals":["poli","umf","pompieri"],"method":"op312-lama","question":"O rază traversează o lamă cu fețe paralele, înconjurată de același mediu. Raza emergentă este:","options":["perpendiculară pe raza incidentă","paralelă cu raza incidentă","reflectată total întotdeauna","identică cu normala"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["La ieșire în același mediu, unghiul de emergență este egal cu cel de incidență."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-12","title":"Lama la incidență normală","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Mediu","goals":["poli","umf","pompieri"],"method":"op312-lama","question":"La incidență normală pe o lamă plan-paralelă, deplasarea laterală este:","options":["0","egală cu grosimea","dublul grosimii","infinită"],"correct":0,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["i=r=0 ⇒ sin(i−r)=0 și d=0."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-13","title":"Deviația prismei","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Avansat","goals":["poli","umf","pompieri"],"method":"op312-prisma","question":"Pentru A=60°, i₁=50°, i₂=40°, deviația totală δ este:","options":["20°","30°","60°","90°"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["δ=i₁+i₂−A=50+40−60=30°."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-14","title":"Prismă la deviație minimă","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Avansat","goals":["poli","umf","pompieri"],"method":"op312-prisma","question":"În condiția de deviație minimă, pentru prismă în aer:","options":["r₁+r₂=2A","r₁=r₂=A/2","i₁=0°","δ=0° pentru orice n"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["Traseul în prismă este simetric: r₁=r₂=A/2."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-15","title":"Adâncime aparentă","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Avansat","goals":["poli","umf","pompieri"],"method":"op312-aparenta","question":"Un obiect se află la 80 cm sub apă (n=4/3), observat din aer aproape normal. Adâncimea aparentă este:","options":["40 cm","60 cm","80 cm","≈107 cm"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["h_ap=80·3/4=60 cm."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."},{"id":"OP312-16","title":"Aproximarea paraxială","topic":"Optică","chapter":"optica","subchapter":"reflexie","level":"Avansat","goals":["poli","umf","pompieri"],"method":"op312-aparenta","question":"Formula h_ap=h·n₁/n₂ pentru un dioptru plan este valabilă:","options":["numai în vid","pentru raze aproape normale","doar la reflexie totală","la orice unghi, exact"],"correct":1,"hint":"Identifică legea fizică, indică mediile și raportează toate unghiurile față de normală.","steps":["Formula se deduce în aproximația unghiurilor mici, aproape de normală."],"mistake":"Verifică sistemul de referință al unghiurilor și condițiile de aplicare ale formulei."}];
 sub.methods.push(...ms.map(m=>m.id));
 sub.lessons=sub.lessons||[];
 sub.points.push('La reflexie și refracție unghiurile se măsoară întotdeauna față de normală; în definițiile de pe site n reprezintă indicele de refracție, nu exponentul politropic.');
 sub.memorator.push('La trecerea între medii frecvența luminii rămâne constantă, iar viteza și lungimea de undă se pot modifica.','La reflexie totală: n₁>n₂ și i>i_lim. La unghiul limită, raza refractată este razantă.','Pentru prisma în aer la deviație minimă: n=sin[(A+δ_min)/2]/sin(A/2).');
 d.mechanicsMethods.push(...ms); d.problems.push(...ps);
 d.opticsTestIds=ps.slice(0,12).map(p=>p.id);
 d.version='3.12.0';
})();

/* Corecție didactică: figura celui de-al doilea exemplu Snell arată n₁>n₂, nu n₂>n₁. */
(()=>{const m=window.FIZICA_DATE.mechanicsMethods.find(m=>m.id==='op312-snell'); if(m)m.examples[1].graph='opt_snell_reverse312';})();

/* 3.13.0 — Lentile și instrumente optice. Metode, exemple și grile originale. */
(()=>{
 const d=window.FIZICA_DATE;
 const s=d.chapters.find(c=>c.id==='optica').subchapters.find(x=>x.id==='lentile');
 const methods=[{"id":"op313-conv-real","title":"Lentila convergentă: imagini reale și raze principale","topic":"Optică","level":"Fundamental","chapter":"optica","subchapter":"lentile","guide":["Desenează axa optică, lentila și focarele F și F′ la distanța f de centru.","Pentru un obiect real situat la d_o>f, trasează raza paralelă cu axa, refractată prin F′, și raza prin centrul optic, nedeviată.","Intersecția razelor emergente determină imaginea reală, răsturnată; verifică rezultatul folosind 1/f=1/d_o+1/d_i."],"formula":"1/f = 1/d_o + 1/d_i;  β = −d_i/d_o;  d_o>f ⇒ d_i>0","warning":"Raza paralelă trece prin focarul-imagine F′ după lentilă; raza prin centrul optic nu este deviată în aproximația lentilei subțiri.","examples":[{"q":"Un obiect se află la 30 cm de o lentilă convergentă cu f=10 cm. Construiește imaginea și determină poziția.","steps":["d_o=30 cm>2f; imaginea este reală, răsturnată, micșorată.","1/d_i=1/10−1/30=1/15 cm⁻¹, deci d_i=15 cm.","β=−15/30=−0,5; imaginea se formează între F′ și 2F′."],"answer":"d_i=15 cm; β=−0,5","graph":"lens_conv_real313"},{"q":"Un obiect este la 15 cm de o lentilă convergentă cu f=10 cm. Determină poziția și mărirea imaginii.","steps":["f<d_o<2f; imaginea va fi reală, răsturnată și mărită.","1/d_i=1/10−1/15=1/30 cm⁻¹ ⇒ d_i=30 cm.","β=−30/15=−2."],"answer":"d_i=30 cm; β=−2"}],"practice":[{"q":"f=8 cm, d_o=24 cm. Determină d_i.","hint":"Folosește 1/d_i=1/f−1/d_o.","steps":["1/d_i=1/8−1/24=1/12.","d_i=12 cm; imagine reală."],"answer":"12 cm"},{"q":"f=12 cm, d_o=36 cm. Determină mărirea β.","hint":"Calculează întâi d_i.","steps":["d_i=18 cm.","β=−18/36=−0,5."],"answer":"−0,5"},{"q":"f=15 cm și d_o=30 cm. Unde este imaginea?","hint":"Obiectul se află la 2f.","steps":["1/d_i=1/15−1/30=1/30.","d_i=30 cm; aceeași mărime, răsturnată."],"answer":"30 cm"},{"q":"f=20 cm și d_o=60 cm. Precizează natura imaginii.","hint":"Compară d_o cu f și 2f.","steps":["d_o>2f ⇒ imagine reală, răsturnată, micșorată.","d_i=30 cm."],"answer":"Reală, răsturnată, micșorată; d_i=30 cm"}],"diagram":"lens_conv_real313"},{"id":"op313-conv-virtual","title":"Lentila convergentă: imagine virtuală când obiectul este între lentilă și focar","topic":"Optică","level":"Mediu","chapter":"optica","subchapter":"lentile","guide":["Pentru 0<d_o<f, razele emergente sunt divergente și nu se întâlnesc la dreapta lentilei.","Prelungește înapoi cu linie întreruptă cele două raze: prelungirile se întâlnesc în imaginea virtuală, dreaptă, mărită.","Calculează d_i<0 și β=−d_i/d_o>0 în convenția algebrică."],"formula":"1/f=1/d_o+1/d_i;  0<d_o<f ⇒ d_i<0, β>0","warning":"Nu desena o imagine reală pe ecran pentru obiectul plasat între lentila convergentă și focar.","examples":[{"q":"f=10 cm și d_o=6 cm. Ce fel de imagine se formează?","steps":["1/d_i=1/10−1/6=−1/15 cm⁻¹ ⇒ d_i=−15 cm.","Prelungirile razelor emergente se întâlnesc în partea obiectului.","β=−(−15)/6=+2,5: imagine dreaptă, virtuală și mărită."],"answer":"d_i=−15 cm; β=+2,5","graph":"lens_conv_virtual313"},{"q":"O lentilă convergentă are f=12 cm, iar obiectul este la d_o=9 cm. Calculează mărirea.","steps":["1/d_i=1/12−1/9=−1/36 ⇒ d_i=−36 cm.","β=−(−36)/9=+4."],"answer":"Imagine virtuală, dreaptă; β=+4"}],"practice":[{"q":"f=8 cm, d_o=4 cm. Află d_i.","hint":"d_o<f.","steps":["1/d_i=1/8−1/4=−1/8."],"answer":"−8 cm"},{"q":"f=20 cm, d_o=10 cm. Determină mărirea.","hint":"Aplică formula lentilei.","steps":["d_i=−20 cm; β=2."],"answer":"β=+2"},{"q":"f=15 cm, d_o=10 cm. Unde se află imaginea?","hint":"Distanța-imagine va fi negativă.","steps":["1/d_i=1/15−1/10=−1/30."],"answer":"d_i=−30 cm"},{"q":"Un obiect este exact în focarul unei lentile convergente. Se obține o imagine la distanță finită?","hint":"Razele emergente devin paralele.","steps":["Pentru d_o=f, 1/d_i=0.","Imaginea este la infinit; nu se obține imagine reală pe un ecran aflat la distanță finită."],"answer":"Nu"}],"diagram":"lens_conv_virtual313"},{"id":"op313-div","title":"Lentila divergentă: imagine virtuală, dreaptă și micșorată","topic":"Optică","level":"Mediu","chapter":"optica","subchapter":"lentile","guide":["Pentru lentila divergentă, distanța focală algebrică este f<0.","Raza paralelă cu axa iese divergent, ca și cum ar proveni din focarul dinspre obiect; raza prin centrul optic merge nedeviată.","Prelungirile spre stânga ale razelor emergente dau imaginea virtuală (d_i<0)."],"formula":"f<0; 1/f=1/d_o+1/d_i; β=−d_i/d_o>0","warning":"Nu folosi f pozitiv pentru o lentilă divergentă în relația cu distanțe algebrice.","examples":[{"q":"Lentilă divergentă cu f=−10 cm, obiect la 30 cm. Determină imaginea.","steps":["1/d_i=−1/10−1/30=−2/15 ⇒ d_i=−7,5 cm.","β=−(−7,5)/30=+0,25.","Imaginea este virtuală, dreaptă, de patru ori mai mică."],"answer":"d_i=−7,5 cm; β=+0,25","graph":"lens_div_virtual313"},{"q":"f=−15 cm, d_o=15 cm. Ce mărire are imaginea?","steps":["1/d_i=−1/15−1/15=−2/15 ⇒ d_i=−7,5 cm.","β=−(−7,5)/15=+0,5."],"answer":"Virtuală, dreaptă; β=+0,5"}],"practice":[{"q":"f=−20 cm, d_o=20 cm. Află d_i.","hint":"1/d_i=1/f−1/d_o.","steps":["1/d_i=−1/20−1/20=−1/10."],"answer":"−10 cm"},{"q":"f=−12 cm, d_o=24 cm. Află β.","hint":"Întâi află d_i.","steps":["1/d_i=−1/12−1/24=−1/8 ⇒ d_i=−8 cm.","β=+8/24=1/3."],"answer":"+1/3"},{"q":"Lentilă divergentă f=−10 cm, d_o=10 cm. Natura imaginii?","hint":"Pentru obiect real, imaginea divergentă este virtuală.","steps":["d_i=−5 cm; β=+0,5."],"answer":"Virtuală, dreaptă, micșorată"},{"q":"f=−15 cm și d_o=30 cm. Află d_i.","hint":"Folosește semnul negativ al lui f.","steps":["1/d_i=−1/15−1/30=−1/10."],"answer":"−10 cm"}],"diagram":"lens_div_virtual313"},{"id":"op313-inversa","title":"Ecuația lentilei: determinarea focalei din pozițiile obiectului și imaginii","topic":"Optică","level":"Mediu","chapter":"optica","subchapter":"lentile","guide":["Alege semnele: d_o>0 pentru obiect real; d_i>0 pentru imagine reală, d_i<0 pentru imagine virtuală.","Scrie 1/f=1/d_o+1/d_i și calculează f în aceeași unitate cu distanțele.","Interpretează semnul lui f: pozitiv pentru lentilă convergentă, negativ pentru divergentă."],"formula":"1/f=1/d_o+1/d_i;  f=d_o d_i/(d_o+d_i) (d_o+d_i≠0)","warning":"Nu trata distanța unei imagini virtuale ca pozitivă în convenția algebrică definită.","examples":[{"q":"Obiectul real și imaginea reală sunt fiecare la 20 cm de lentilă. Determină f.","steps":["1/f=1/20+1/20=1/10.","f=10 cm, lentilă convergentă."],"answer":"f=+10 cm"},{"q":"Un obiect se află la 30 cm de lentilă, iar imaginea sa virtuală la 60 cm pe aceeași parte. Află f.","steps":["d_o=+30 cm, d_i=−60 cm.","1/f=1/30−1/60=1/60.","f=+60 cm; obiectul este în interiorul distanței focale."],"answer":"f=+60 cm"}],"practice":[{"q":"d_o=12 cm, d_i=12 cm. Determină f.","hint":"Inversează formula.","steps":["1/f=1/12+1/12=1/6."],"answer":"+6 cm"},{"q":"d_o=30 cm, d_i=60 cm. Determină f.","hint":"Adună inversele.","steps":["1/f=1/30+1/60=1/20."],"answer":"+20 cm"},{"q":"d_o=20 cm, d_i=−40 cm. Determină f.","hint":"Imaginea virtuală are d_i<0.","steps":["1/f=1/20−1/40=1/40."],"answer":"+40 cm"},{"q":"d_o=20 cm, d_i=−10 cm. Ce tip de lentilă?","hint":"Calculează semnul lui f.","steps":["1/f=1/20−1/10=−1/20 ⇒ f=−20 cm."],"answer":"Divergentă; f=−20 cm"}]},{"id":"op313-marire","title":"Mărirea transversală și dimensiunea imaginii","topic":"Optică","level":"Mediu","chapter":"optica","subchapter":"lentile","guide":["Calculează d_i din relația lentilei sau citește-l din enunț.","Determină mărirea algebrică β=−d_i/d_o.","Aplică h_i=βh_o; semnul lui h_i arată orientarea față de obiect."],"formula":"β=h_i/h_o=−d_i/d_o;  h_i=βh_o","warning":"Un rezultat β<0 înseamnă imagine răsturnată, nu înălțime fizică negativă.","examples":[{"q":"Un obiect de înălțime 4 cm este plasat la 45 cm de o lentilă convergentă cu f=15 cm. Află înălțimea imaginii.","steps":["1/d_i=1/15−1/45=2/45 ⇒ d_i=22,5 cm.","β=−22,5/45=−0,5.","h_i=−0,5·4=−2 cm; imaginea are 2 cm și este răsturnată."],"answer":"h_i=−2 cm (2 cm, răsturnată)","graph":"lens_conv_real313"},{"q":"Obiectul de 2 cm se află la 5 cm de o lentilă convergentă cu f=10 cm. Determină înălțimea imaginii.","steps":["1/d_i=1/10−1/5=−1/10 ⇒ d_i=−10 cm.","β=−(−10)/5=+2.","h_i=2·2=+4 cm: imagine dreaptă și mărită."],"answer":"h_i=+4 cm","graph":"lens_conv_virtual313"}],"practice":[{"q":"h_o=6 cm, β=−1/3. Află h_i.","hint":"h_i=βh_o.","steps":["h_i=−2 cm."],"answer":"−2 cm"},{"q":"d_o=40 cm, d_i=20 cm. Află β.","hint":"β=−d_i/d_o.","steps":["β=−20/40=−0,5."],"answer":"−0,5"},{"q":"h_o=3 cm, d_o=20 cm, d_i=−30 cm. Află h_i.","hint":"Întâi calculează β.","steps":["β=−(−30)/20=+1,5; h_i=4,5 cm."],"answer":"+4,5 cm"},{"q":"d_o=30 cm, d_i=15 cm. Imaginea este dreaptă sau răsturnată?","hint":"Semnul lui β arată orientarea.","steps":["β=−15/30=−0,5."],"answer":"Răsturnată"}]},{"id":"op313-convergenta","title":"Convergența unei lentile și dioptria","topic":"Optică","level":"Fundamental","chapter":"optica","subchapter":"lentile","guide":["Exprimă distanța focală algebrică în metri.","Aplică C=1/f, iar unitatea de măsură este dioptria (D).","Convergența este pozitivă pentru lentile convergente și negativă pentru cele divergente."],"formula":"C = 1/f (f în metri);  [C]=D=m⁻¹","warning":"Nu calcula dioptriile din f exprimată în centimetri fără conversie la metri.","examples":[{"q":"O lentilă convergentă are C=+4 D. Află distanța focală.","steps":["f=1/C=1/4 m=0,25 m.","f=+25 cm."],"answer":"f=+25 cm"},{"q":"O lentilă divergentă are f=−50 cm. Determină convergența.","steps":["f=−0,50 m.","C=1/(−0,50)=−2 D."],"answer":"C=−2 D"}],"practice":[{"q":"f=+20 cm. Află C.","hint":"Transformă centimetrii în metri.","steps":["f=0,20 m ⇒ C=+5 D."],"answer":"+5 D"},{"q":"f=−25 cm. Află C.","hint":"f<0 pentru lentila divergentă.","steps":["C=1/(−0,25)=−4 D."],"answer":"−4 D"},{"q":"C=−5 D. Află f.","hint":"f=1/C.","steps":["f=−0,20 m."],"answer":"−20 cm"},{"q":"C=+2,5 D. Află f.","hint":"f în metri.","steps":["f=1/2,5=0,40 m."],"answer":"+40 cm"}]},{"id":"op313-contact","title":"Sistem de lentile subțiri în contact","topic":"Optică","level":"Avansat","chapter":"optica","subchapter":"lentile","guide":["Pentru lentile subțiri în contact, aflate în același mediu, convergențele se adună algebric.","Calculează C_1=1/f_1 și C_2=1/f_2, cu distanțele focale în metri.","Află convergența echivalentă C=C_1+C_2 și apoi f=1/C, dacă C≠0."],"formula":"C_eq=C_1+C_2;  f_eq=1/C_eq  (lentile subțiri în contact)","warning":"Adunarea simplă a convergențelor nu este validă în general pentru două lentile depărtate.","examples":[{"q":"Două lentile în contact au convergențele C_1=+5 D și C_2=−2 D. Determină convergența și focala sistemului.","steps":["C_eq=+5−2=+3 D.","f_eq=1/3 m≈0,333 m."],"answer":"C_eq=+3 D; f_eq≈33,3 cm"},{"q":"Două lentile convergente în contact au f_1=20 cm și f_2=50 cm. Determină C_eq.","steps":["C_1=1/0,20=5 D și C_2=1/0,50=2 D.","C_eq=5+2=7 D; f_eq≈0,143 m."],"answer":"C_eq=+7 D; f_eq≈14,3 cm"}],"practice":[{"q":"C_1=3 D, C_2=2 D. Află C_eq.","hint":"Adună algebric.","steps":["C_eq=3+2=5 D."],"answer":"+5 D"},{"q":"C_1=+6 D, C_2=−4 D. Află f_eq.","hint":"Mai întâi C_eq.","steps":["C_eq=+2 D ⇒ f_eq=0,50 m."],"answer":"+50 cm"},{"q":"C_1=+2 D, C_2=−2 D. Ce sistem echivalent rezultă?","hint":"Convergențele se anulează.","steps":["C_eq=0 D; sistem afocal în aproximația lentilelor în contact."],"answer":"C_eq=0 D (afocal)"},{"q":"f_1=+25 cm, f_2=−50 cm. Determină C_eq.","hint":"Treci la dioptrii.","steps":["C_1=+4 D, C_2=−2 D.","C_eq=+2 D."],"answer":"+2 D"}]},{"id":"op313-separate","title":"Două lentile succesive: imagine intermediară","topic":"Optică","level":"Avansat","chapter":"optica","subchapter":"lentile","guide":["Rezolvă prima lentilă: obține d_i1 cu semn și mărirea β_1.","Pentru a doua lentilă, distanța obiectului intermediar este d_o2=L−d_i1, unde L este distanța între lentile; în exemplele de aici d_o2>0.","Rezolvă a doua lentilă și află mărirea totală β=β_1β_2. Poziția finală față de prima lentilă este L+d_i2."],"formula":"d_o2=L−d_i1;  β_total=β_1β_2;  x_final=L+d_i2","warning":"Nu aduna convergențele lentilelor separate; imaginea primei lentile este obiect pentru a doua.","examples":[{"q":"Prima lentilă are f_1=10 cm, obiect la 30 cm. A doua lentilă convergentă are f_2=10 cm și se află la L=35 cm de prima. Determină imaginea finală.","steps":["Prima lentilă: d_i1=15 cm, β_1=−15/30=−0,5.","Pentru a doua: d_o2=35−15=20 cm; d_i2=20 cm și β_2=−1.","Imaginea finală: x_final=35+20=55 cm față de prima; β_total=(−0,5)(−1)=+0,5."],"answer":"x_final=55 cm; β_total=+0,5"},{"q":"O lentilă convergentă cu f_1=12 cm primește un obiect la 36 cm. La 42 cm spre dreapta este o lentilă divergentă cu f_2=−12 cm. Determină poziția imaginii finale.","steps":["Prima lentilă: d_i1=18 cm și β_1=−18/36=−0,5.","Obiectul pentru lentila 2: d_o2=42−18=24 cm.","1/d_i2=−1/12−1/24=−1/8 ⇒ d_i2=−8 cm; β_2=+8/24=1/3.","x_final=42−8=34 cm față de prima lentilă; β_total=−1/6."],"answer":"x_final=34 cm; β_total=−1/6"}],"practice":[{"q":"L=30 cm, prima imagine d_i1=10 cm. Află d_o2.","hint":"d_o2=L−d_i1.","steps":["d_o2=20 cm."],"answer":"20 cm"},{"q":"β_1=−2 și β_2=+0,5. Află β_total.","hint":"Înmulțește măririle.","steps":["β_total=−1."],"answer":"−1"},{"q":"L=25 cm, d_i2=−5 cm. Poziția finală față de prima lentilă?","hint":"x_final=L+d_i2.","steps":["x_final=25−5=20 cm."],"answer":"20 cm"},{"q":"L=40 cm, d_i1=15 cm. A doua lentilă f_2=10 cm. Află d_i2.","hint":"d_o2=40−15=25 cm.","steps":["1/d_i2=1/10−1/25=3/50 ⇒ d_i2=50/3 cm."],"answer":"≈16,67 cm"}]},{"id":"op313-ochi","title":"Ochiul: corecția miopiei și hipermetropiei (model idealizat)","topic":"Optică","level":"Mediu","chapter":"optica","subchapter":"lentile","guide":["Pentru miopie, o lentilă divergentă formează imaginea virtuală a unui obiect îndepărtat în punctul remotum (punctul cel mai depărtat văzut clar).","Pentru hipermetropie, o lentilă convergentă poate forma imaginea virtuală a unui obiect la 25 cm în punctul proxim al ochiului.","Consideră, numai în modelul școlar simplificat, lentila corectoare în contact cu ochiul și neglijează distanța dintre lentilă și cornee."],"formula":"Miopie (infinit): C≈−1/D_remotum;  hipermetropie la 25 cm: C=1/0,25−1/D_proxim  (distanțe în metri)","warning":"Aceste formule sunt modele școlare, nu rețete de ochelari; în practică sunt necesare măsurători optometrice.","examples":[{"q":"O persoană miopă vede clar cel mai departe la 2 m. Ce convergență trebuie să aibă lentila corectoare pentru obiecte foarte depărtate, în modelul simplificat?","steps":["Pentru obiect la infinit, imaginea virtuală trebuie să fie la d_i=−2 m.","1/f=0+(−1/2)=−0,5 m⁻¹ ⇒ C=−0,5 D."],"answer":"C=−0,5 D"},{"q":"O persoană are punctul proxim la 50 cm și dorește să citească la 25 cm. Calculează C a lentilei în contact cu ochiul (aproximație).","steps":["Obiectul este la d_o=+0,25 m, iar imaginea virtuală trebuie să fie la d_i=−0,50 m.","C=1/0,25−1/0,50=4−2=+2 D."],"answer":"C=+2 D"}],"practice":[{"q":"Punctul remotum este la 0,50 m. C pentru depărtare?","hint":"C≈−1/D.","steps":["C=−1/0,5=−2 D."],"answer":"−2 D"},{"q":"Punctul remotum este la 1 m. C?","hint":"Imaginea virtuală a infinitului trebuie la −1 m.","steps":["C=−1 D."],"answer":"−1 D"},{"q":"Punct proxim 1 m, carte la 25 cm. Află C.","hint":"C=4−1/D_proxim.","steps":["C=4−1=+3 D."],"answer":"+3 D"},{"q":"Punct proxim 0,40 m, citire la 0,25 m. Află C.","hint":"C=1/0,25−1/0,40.","steps":["C=4−2,5=+1,5 D."],"answer":"+1,5 D"}]},{"id":"op313-lupa-microscop","title":"Lupa și microscopul: mărirea unghiulară","topic":"Optică","level":"Avansat","chapter":"optica","subchapter":"lentile","guide":["Pentru o lupă și un ochi relaxat, folosește G_∞≈D/f, cu D=25 cm (distanța convențională de vedere distinctă).","Pentru imaginea virtuală în punctul proxim, în modelul idealizat, G_D≈1+D/f.","Pentru un microscop compus, mărirea unghiulară totală este aproximativ produsul dintre modulul măririi transversale a obiectivului și mărirea unghiulară a ocularului."],"formula":"D=25 cm;  G_lupă,∞≈D/f;  G_microscop≈|β_obiectiv|·G_ocular","warning":"Mărirea unghiulară (fără unitate) nu este aceeași cu mărirea transversală a unei imagini.","examples":[{"q":"O lupă convergentă are distanța focală f=5 cm. Calculează mărirea unghiulară pentru observarea cu ochiul relaxat.","steps":["Folosește D=25 cm.","G_∞≈D/f=25/5=5."],"answer":"G_∞≈5"},{"q":"Obiectivul unui microscop produce o imagine intermediară răsturnată, cu β_obiectiv=−4. Ocularul, de focală 5 cm, este folosit cu ochiul relaxat. Determină modulul măririi totale.","steps":["Ocularul are mărirea unghiulară G_ocular≈25/5=5.","|G_total|≈|β_obiectiv|·G_ocular=4·5=20."],"answer":"|G_total|≈20"}],"practice":[{"q":"Lupă f=10 cm; ochi relaxat. Află G.","hint":"G≈25/f, cu f în cm.","steps":["G≈25/10=2,5."],"answer":"≈2,5"},{"q":"Lupă f=5 cm; imaginea la D=25 cm. Află G_D.","hint":"G_D≈1+D/f.","steps":["G_D≈1+25/5=6."],"answer":"≈6"},{"q":"Obiectiv microscop |β|=3; ocular G=5. Află |G_total|.","hint":"Înmulțește.","steps":["|G_total|≈3·5=15."],"answer":"≈15"},{"q":"Lupă f=2,5 cm; ochi relaxat. Află G.","hint":"D=25 cm.","steps":["G≈25/2,5=10."],"answer":"≈10"}]}];
 const problems=[{"id":"OP313-01","title":"Imagine reală în lentila convergentă","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Fundamental","goals":["bac","poli","umf"],"method":"op313-conv-real","question":"Pentru f=10 cm și d_o=30 cm, distanța imaginii este:","options":["10 cm","15 cm","20 cm","30 cm"],"correct":1,"hint":"Formula lentilei.","steps":["1/d_i=1/10−1/30=1/15.","d_i=15 cm."]},{"id":"OP313-02","title":"Obiect între F și 2F","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-conv-real","question":"Pentru f=10 cm și d_o=15 cm, d_i este:","options":["−30 cm","10 cm","20 cm","30 cm"],"correct":3,"hint":"Folosim inversul distanțelor.","steps":["1/d_i=1/10−1/15=1/30."]},{"id":"OP313-03","title":"Imagine virtuală convergentă","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-conv-virtual","question":"Pentru f=10 cm și d_o=6 cm, distanța algebrică d_i este:","options":["−15 cm","−6 cm","+15 cm","+30 cm"],"correct":0,"hint":"Imagine virtuală: semn negativ.","steps":["1/d_i=1/10−1/6=−1/15."]},{"id":"OP313-04","title":"Lentilă divergentă","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-div","question":"O lentilă are f=−10 cm, d_o=30 cm. Distanța imaginii este:","options":["+7,5 cm","−7,5 cm","−15 cm","+15 cm"],"correct":1,"hint":"Focala negativă.","steps":["1/d_i=−1/10−1/30=−2/15; d_i=−7,5 cm."]},{"id":"OP313-05","title":"Mărire transversală","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Fundamental","goals":["bac","poli","umf"],"method":"op313-marire","question":"O imagine reală se află la d_i=15 cm pentru d_o=30 cm. Mărirea β este:","options":["+0,5","−0,5","−2","+2"],"correct":1,"hint":"Semnul minus în formulă.","steps":["β=−d_i/d_o=−15/30=−0,5."]},{"id":"OP313-06","title":"Imagine dreaptă mărită","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-conv-virtual","question":"Pentru f=10 cm și d_o=5 cm, mărirea β este:","options":["−2","+2","+0,5","−0,5"],"correct":1,"hint":"Imagine virtuală convergentă.","steps":["d_i=−10 cm; β=−(−10)/5=+2."]},{"id":"OP313-07","title":"Convergența în dioptrii","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Fundamental","goals":["bac","poli","umf"],"method":"op313-convergenta","question":"O lentilă are C=+5 D. Focala este:","options":["5 cm","10 cm","20 cm","50 cm"],"correct":2,"hint":"f în metri.","steps":["f=1/C=0,2 m=20 cm."]},{"id":"OP313-08","title":"Focală negativă","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Fundamental","goals":["bac","poli","umf"],"method":"op313-convergenta","question":"O lentilă divergentă are f=−25 cm. Convergența C este:","options":["−4 D","−0,25 D","+4 D","+0,25 D"],"correct":0,"hint":"Lentila divergentă are f negativ.","steps":["f=−0,25 m ⇒ C=−4 D."]},{"id":"OP313-09","title":"Lentile în contact","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-contact","question":"Două lentile în contact au C_1=+3 D și C_2=−1 D. Convergența sistemului este:","options":["+2 D","−2 D","+4 D","−4 D"],"correct":0,"hint":"Adunare algebrică.","steps":["C_eq=C_1+C_2=3−1=+2 D."]},{"id":"OP313-10","title":"Două focale","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-contact","question":"Două lentile convergente în contact au f_1=20 cm și f_2=50 cm. Convergența sistemului este:","options":["2 D","3 D","5 D","7 D"],"correct":3,"hint":"Transformă în metri.","steps":["C_1=5 D, C_2=2 D; C_eq=7 D."]},{"id":"OP313-11","title":"Miopie – modelul punctului remotum","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-ochi","question":"Ochi miop cu punct remotum la 2 m necesită aproximativ, pentru depărtare, o lentilă cu:","options":["+0,5 D","−0,5 D","−2 D","+2 D"],"correct":1,"hint":"Imagine virtuală în punctul remotum.","steps":["C≈−1/2=−0,5 D."]},{"id":"OP313-12","title":"Citit la 25 cm – model școlar","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-ochi","question":"Punctul proxim se află la 50 cm. Pentru citit la 25 cm, modelul școlar cu lentila lipită de ochi dă:","options":["−2 D","+1 D","+2 D","+4 D"],"correct":2,"hint":"Imagine virtuală la −0,50 m.","steps":["C=1/0,25−1/0,50=4−2=+2 D."]},{"id":"OP313-13","title":"Mărirea unei lupe","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Fundamental","goals":["bac","poli","umf"],"method":"op313-lupa-microscop","question":"O lupă de f=5 cm, folosită cu ochiul relaxat, are mărirea unghiulară aproximativă:","options":["2","5","10","25"],"correct":1,"hint":"D=25 cm.","steps":["G_∞≈D/f=25/5=5."]},{"id":"OP313-14","title":"Microscop compus – model idealizat","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Avansat","goals":["bac","poli","umf"],"method":"op313-lupa-microscop","question":"Obiectivul are |β|=3, iar ocularul G=5. Modulul măririi microscopului este aproximativ:","options":["8","10","15","25"],"correct":2,"hint":"Produsul măririlor.","steps":["|G_total|≈3·5=15."]},{"id":"OP313-15","title":"Obiect la 2f","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Fundamental","goals":["bac","poli","umf"],"method":"op313-conv-real","question":"O lentilă convergentă cu f=12 cm primește obiectul la d_o=24 cm. Imaginea este la:","options":["12 cm","24 cm","48 cm","Infinit"],"correct":1,"hint":"Obiectul la 2f, imaginea la 2f.","steps":["1/d_i=1/12−1/24=1/24 ⇒ d_i=24 cm."]},{"id":"OP313-16","title":"Determinați focala","topic":"Optică","chapter":"optica","subchapter":"lentile","level":"Mediu","goals":["bac","poli","umf"],"method":"op313-inversa","question":"Pentru d_o=20 cm și d_i=−40 cm, distanța focală este:","options":["−40 cm","+20 cm","+40 cm","−20 cm"],"correct":2,"hint":"Semnul virtual d_i<0.","steps":["1/f=1/20−1/40=1/40 ⇒ f=+40 cm."]}];
 s.methods.push(...methods.map(x=>x.id));
 s.points=['Fiecare lentilă subțire este caracterizată prin distanța focală algebrică f: f>0 pentru convergentă, f<0 pentru divergentă.','Convenție: obiect real la d_o>0; imagine reală la d_i>0 (dincolo de lentilă), virtuală la d_i<0 (spre obiect).','Raza paralelă cu axa și raza prin centrul optic permit construirea imaginii; prelungirile virtuale se desenează întrerupt.','La sistemele de lentile se disting clar lentilele în contact de cele separate.'];
 s.formula='1/f = 1/d_o + 1/d_i; β = −d_i/d_o = h_i/h_o; C = 1/f (f în metri); C_eq = C_1 + C_2 (doar pentru lentile în contact)';
 s.memorator=['Obiectul dincolo de focar pentru lentila convergentă: imagine reală și răsturnată; obiectul între centru și focar: imagine virtuală, dreaptă și mărită.','Lentila divergentă cu obiect real: imagine virtuală, dreaptă și micșorată.','Raza paralelă este refractată prin focarul imagine (convergentă), respectiv iese ca și cum ar veni din focarul obiect (divergentă).','Folosim distanțe algebrice și verificăm semnele înainte de a interpreta rezultatele.','Convergența C este în dioptrii (D=m⁻¹); la lentilele în contact C_eq=C_1+C_2.'];
 const types=[['Construcția imaginii într-o lentilă convergentă','ARS-IX'],['Lentila convergentă: imagine virtuală și lupa','ARS-IX'],['Imaginea produsă de o lentilă divergentă','ARS-IX'],['Convergență, distanță focală și dioptrii','ARS-IX'],['Mărire transversală și dimensiunea imaginii','ARS-IX'],['Lentile în contact și sisteme optice','ARS-IX'],['Lentile separate și imagine intermediară','ARS-IX'],['Ochiul și modelul corecției vederii','ARS-IX'],['Lupa și mărirea unghiulară','ARS-IX'],['Microscop: obiectiv și ocular','ARS-IX']];
 if(Array.isArray(d.typeCatalog)) d.typeCatalog.push(...types.map((t,i)=>({id:'FIZ-T313-'+(i+1),chapter:'optica',subchapter:'lentile',title:t[0],reference:t[1]})));
 d.mechanicsMethods.push(...methods); d.problems.push(...problems);
 d.lensesTestIds=problems.slice(0,12).map(x=>x.id); d.version="3.13.0";
})();

/* 3.13: evităm repetarea identică a schemei lângă metoda și exemplul ei. */
(()=>{for(const m of window.FIZICA_DATE.mechanicsMethods){if(m.id.startsWith('op313-')&&m.diagram){for(const ex of m.examples){if(ex.graph===m.diagram)delete ex.graph;}}}})();
