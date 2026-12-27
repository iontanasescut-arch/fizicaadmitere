# Fizică pentru Bacalaureat și Admitere – versiunea 3.10.0

Platformă statică gratuită, cu patru capitole și subcapitole. Pachetul se publică direct în GitHub Pages.

## Nou în 3.10 — Rețele electrice și legile lui Kirchhoff
- **11 metode noi**, **22 exemple explicate**, **44 exerciții individuale** (cu indicii și soluții) și **16 grile originale**; un test nou de 12 grile.
- Serie, paralel și mixt; noduri, ochiuri, două generatoare opuse; rețele cu două ochiuri, potențiale nodale, punte Wheatstone, surse identice și extinderea domeniului aparatelor.
- Simbol standard al sursei: două bare paralele inegale; bara lungă reprezintă borna pozitivă. Polaritățile și orientările curenților sunt arătate explicit.
- Diagrama Carnot refăcută folosind izoterme pV=constant și adiabate pV^γ=constant. Transformările 1→2 și 2→3 au concavitatea corectă, iar T₁ corespunde stării 1, T₂ stării 2.
- La „Rezolvare grafică: generator și rezistor de sarcină”, **fiecare exemplu are graficul U(I)** cu ambele caracteristici și intersecția (punctul de funcționare), nu schema circuitului în locul graficului.
- Indicii numerici din expresii (I₁, R₂, ℰ₁ etc.) sunt generați ca indici inferiori reali în HTML.

## Nou în 3.9
- Electricitate → Curent electric și legea lui Ohm: **10 metode originale**, **20 exemple rezolvate**, **40 exerciții individuale** (indicii + soluții), **16 grile originale**, dintre care 12 în testul nou „Curent electric”.
- Două scheme de circuit electric (rezistor simplu, sursă reală), caracteristica I(U), laborator interactiv U–R cu calculul I și P.
- Problemele și metodele anterioare sunt păstrate.

## Corecții solicitate și păstrate
- **Căldură molară** `C_v` și `C_p`, nu „capacitate calorică molară”. Capacitatea calorică totală `C` (J/K) rămâne un concept distinct.
- **Politropă** `pVⁿ=constant`, cu `n` exponent politropic; **adiabată** `pV^γ=constant`.
- **Carnot**: diagrama este renumerotată, starea 1 pe izoterma caldă `T₁`, starea 2 pe izoterma rece `T₂` (procesul 1→2 este destindere adiabatică). Randamentul: `η_C=1−T₂/T₁`.
- **Otto**: raport de comprimare `ε`, nu `r`. Căldura cedată de motor este notată `|Q₂|`, iar `Q₁` reprezintă căldura absorbită.
- Păstrăm **semnul standard de proporționalitate ∝**.
- Cantitate de substanță `ν`, masă molară `μ`, căldură latentă specifică `λ`, temperaturi `t` în °C și `T` în K.
- Energie mecanică `E`, energii `E_c`, `E_p`, `E_pg`, `E_pe`; frecare la alunecare `μ` și `F_f`.
- Pentru surse electrice, folosim simbolul `ℰ` pentru tensiunea electromotoare, evitând ambiguitatea cu energia mecanică `E`.

## Publicare
1. Dezarhivează pachetul și încarcă **index.html**, **style.css**, **date.js**, **app.js**, **README.md** direct în repository-ul `fizicaadmitere`, înlocuindu-le pe cele vechi.
2. Alege **Commit changes**. GitHub Pages rămâne configurat `main / (root)`.
3. Verifică apariția **3.10.0** în subsolul site-ului; dacă rămâne versiunea veche, folosește Ctrl+F5 sau Incognito.

## Atenție didactică
Problemele sunt originale și clasificate orientativ pentru examen, nu sunt subiecte oficiale. Scurtcircuitul este discutat doar ca model matematic; nu trebuie realizat experimental. Relațiile gazului ideal și ciclurile termice au ipotezele indicate la metode.
