# Fizică pentru Bacalaureat și Admitere — 2027

Site educațional static, gratuit, fără reclame și fără necesitatea unui cont. **Versiunea 2.2.0 – 24 decembrie 2026.**

## Actualizare v2.2.0 — corecturi de fizică și grafică (după observațiile profesorului)

- Notația energiei cinetice este `E_c`, nu `E_k`, iar teorema se numește *Teorema variației energiei cinetice*: `ΔE_c = L_rez`.
- Bilanțul energetic distinge `ΔE_m = L_nc` (lucru mecanic **algebric**) și `ΔE_m = −E_disipată` (energie disipată pozitivă). Pentru un sistem izolat, `ΔE_tot = 0`.
- Au fost eliminate caracterele de săgeată vectorială combinată care apăreau ca dreptunghiuri. Proiecțiile pe axe sunt scrise explicit (`ΣFₓ = maₓ` și `ΣFᵧ = maᵧ`).
- Am introdus **câte un grafic numeric v(t)** la ambele exemple rezolvate ale metodei de interpretare grafică, cu aria triunghiului/dreptunghiului indicată.
- La planul înclinat, pentru coborâre, axa `Ox` este orientată **în jos pe plan**, în sensul accelerației.
- Se păstrează culorile forțelor reale (albastru) și ale componentelor (portocaliu), precum și notația `ν` pentru cantitatea de substanță.

## Anterior, în v2.1 — schema corectă pentru planul înclinat

- Corpul este desenat **deasupra suprafeței** și sprijinit pe plan, nu în interiorul lui.
- Toate **forțele reale** sunt albastre: greutatea `G`, reacțiunea `N` și frecarea `Ff`.
- Componentele greutății sunt portocalii: `G∥ = mg sinα`, `G⊥ = mg cosα`; paralelogramul descompunerii este marcat cu linii portocalii întrerupte.
- Axele locale x și y sunt gri. Legenda și explicația arată că proiecțiile nu reprezintă forțe suplimentare.
- Sensul frecării din schemă corespunde **tendinței de alunecare în jos**; pentru suprafață netedă `Ff = 0`.
- Este păstrată notația **ν (niu)** pentru cantitatea de substanță din Termodinamică.

## Nou în versiunea 2 — Mecanică

- 10 metode de rezolvare, **20 de exemple rezolvate pas cu pas** (câte două la fiecare metodă).
- 8 lecții noi la clasa a IX-a: viteza medie, grafice, mișcare verticală, frecare/elasticitate, plan înclinat, sisteme cuplate, impuls/ciocniri, putere/randament.
- 31 de probleme noi, originale, cu variante A–D, rezolvări argumentate și referință la metoda aferentă.
- 53 de probleme în total (22 din v1 + 31 noi), 19 lecții de teorie în total (11 din v1 + 8 noi).
- Filtre după obiectiv (Bacalaureat, POLITEHNICA, ATM), capitol și nivel; butoane pentru indicii, soluții și metode.
- Desene explicative la planul înclinat, sistem cu scripete, diagrame de forțe, v(t) și ciocnire.
- Test ATM de antrenament (9 grile: 5 mecanică + 4 electricitate), plus test nou de Mecanică (12 grile). **Niciunul nu este subiect oficial sau examenul complet.**
- Corecție de notație pentru Termodinamică: cantitatea de substanță este **ν (niu)**, nu n, inclusiv `pV = νRT` și `ν = m/M`.
- Cache busting: fișiere încărcate cu `?v=2.2.0`.

## Publicarea actualizării pe GitHub Pages

Repository-ul existent: `https://github.com/iontanasescut-arch/fizicaadmitere`

1. Dezarhivează arhiva v2.1.
2. În repository, încarcă prin **Add file → Upload files** fișierele `index.html`, `style.css`, `date.js`, `app.js`, `README.md` la rădăcină.
3. GitHub va recunoaște fișiere cu aceleași nume și le va **suprascrie printr-un nou commit** după apăsarea `Commit changes` (nu șterge repository-ul).
4. Nu schimba **Settings → Pages**: `main`, `/(root)` rămân corecte.
5. Accesează `https://iontanasescut-arch.github.io/fizicaadmitere/` și verifică în subsol `Versiunea 2.2.0`. Dacă se afișează versiunea 1, încearcă fereastră Incognito sau Ctrl+F5.

## Arhitectura datelor

- `index.html`: secțiunile, navigarea și testele.
- `style.css`: stiluri responsive.
- `app.js`: logică pentru lecții, metode, filtre, soluții, teste și simularea de cinematică.
- `date.js`: toate lecțiile, metodele și problemele. Metodele sunt în `window.FIZICA_DATE.mechanicsMethods` și sunt legate prin `method` de lecții și probleme.
- `README.md`: documentația vizibilă pe GitHub (nu elevilor pe site).

Salvarea problemelor favorite rămâne locală în browser, fără creare de cont.

## Condițiile de admitere

- ATM 2027–2028: regulament și calendar: https://mta.ro/admitere; regulament: https://mta.ro/wp-content/uploads/2026/12/Regulament_Admitere_ATM_2027-site.pdf
- ATM: test comun cu 27 de itemi — 9 Matematică, 9 Informatică, 9 Fizică (5 mecanică, 4 curent continuu), 180 min. Testele noastre acoperă **numai fizica** sau **numai mecanica**.
- POLITEHNICA: https://admitere.pub.ro/; regulile 2027 diferă posibil de cele din 2026 și trebuie verificate pentru fiecare facultate/program înainte de înscriere.

Materialele de aici sunt originale și nu reproduc subiectele instituțiilor. Se vor adăuga treptat variante din arhive oficiale, citate și tratate conform drepturilor aplicabile.
