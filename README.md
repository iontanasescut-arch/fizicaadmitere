# Fizică pentru Bacalaureat și Admitere — versiunea 3.6.0

Platformă statică educațională, găzduită gratuit pe GitHub Pages, fără cont obligatoriu și fără reclame adăugate de site.

## Nou în versiunea 3.6

- Corecție în schema recipientelor comunicante: **se conservă cantitatea totală de substanță** `ν_total = ν₁ + ν₂` în sistemul închis, dacă nu există scurgeri sau reacții. Ipoteza **T constantă** este precizată separat la formula presiunii finale pentru vasele rigide puse în comunicare.
- În Termodinamică se folosește **μ** (litera grecească miu) pentru **masa molară**, înlocuind `M`; cantitatea de substanță rămâne **ν** (niu): `ν=m/μ`, `pV=νRT`, `ρ=pμ/(RT)`. În Mecanică, `μ` rămâne coeficientul de frecare; sensul e dat de capitol.
- Graficul izotermelor este trasat folosind formula exactă `p=νRT/V`, în cadranul I, cu **V=0** ca asimptotă verticală și **p=0** ca asimptotă orizontală. Selectarea unei alte temperaturi schimbă izoterma; o transformare izotermă păstrează T constantă.
- Legendele diagramelor de Termodinamică sunt specifice figurilor, nu mai reciclează explicația pentru graficul cinematic `v(t)`.
- Subcapitolul **Coeficienți calorici și calorimetrie**: **10 metode**, **20 exemple rezolvate**, **40 exerciții individuale** (indicii + soluții), **16 grile originale**, dintre care 12 într-un test interactiv; două scheme SVG suplimentare.
- Laborator calorimetric interactiv: amestecul a două cantități de apă, bilanțul Q₁+Q₂=0, temperatura finală și căldurile algebrice.
- Toate materialele de Mecanică și secțiunea despre gaze ideale sunt păstrate.

## Convenții și condiții

- La calorimetrie, `Q>0` când sistemul primește căldură și `Q<0` când cedează; `ΣQ=0` numai pentru **sistemul termic izolat**, ținând seama și de calorimetru.
- `C` – capacitate calorică totală J/K; `c` – căldură specifică masică J/(kg·K); `C_V` și `C_p` – coeficienți calorici molari, J/(mol·K). Pentru gaz ideal: `C_p−C_V=R`.
- În Mecanică: `E` energia mecanică, `E_c` cinetică, `E_p` potențială, `E_pg` gravitațională, `E_pe` elastică; `μ` și `F_f` la frecarea de alunecare.
- Grilele noi sunt **originale**, nu reprezintă subiecte oficiale. Filtrele de admitere sunt orientative.

## Publicare pe GitHub Pages

Încarcă cele **cinci fișiere** `index.html`, `style.css`, `date.js`, `app.js`, `README.md` direct în rădăcina repository-ului `fizicaadmitere`, înlocuindu-le pe cele existente, apoi confirmă `Commit changes`. GitHub Pages: ramura `main`, folderul `/(root)`.

Pentru cache, toate fișierele CSS/JS din HTML au sufixul `?v=3.6.0`. Versiunea afișată în subsol trebuie să fie `3.6.0`.

## Continuare

Următorul pas: Principiul I și transformările simple ale gazului ideal (izocoră, izobară, izotermă, adiabatică) cu diagrame și bilanțuri energetice; apoi motoare termice și celelalte capitole.
