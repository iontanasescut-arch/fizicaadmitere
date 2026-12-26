# Fizică pentru Bacalaureat și Admitere — versiunea 3.7.0

Platformă statică educațională în română, proiectată pentru publicare pe GitHub Pages.

## Nou în versiunea 3.7

- **Notație unitară pentru căldura latentă specifică**: litera grecească **λ**, nu L. Exemple: `Q_topire = mλ`, `Q_vaporizare = mλ_v`; `λ_v` se afișează cu indice tipografic. Litera **L** rămâne rezervată lucrului mecanic.
- Extinderea subcapitolului **Termodinamică → Principiul I și transformările gazului ideal** cu **11 metode**, **22 de exemple rezolvate**, **44 de exerciții individuale** (cu indiciu și rezolvare) și **16 grile originale** (12 incluse într-un test nou).
- Metode noi: convenția de semne a Principiului I, variația energiei interne, izocora, izobara, izoterma, lucrul mecanic în grafice p(V), adiabata reversibilă, recunoașterea diagramelor, ciclurile, transformările succesive și politropa cu exponent β.
- Desene și grafice SVG scalabile: transformări în p–V, relația p(T), arii ale lucrului mecanic și cicluri.
- **Laborator interactiv pentru 4 transformări**: alegerea procesului, modificarea parametrilor, graficul p(V) și calculul valorilor p₂, T₂, L, ΔU și Q, cu verificarea ΔU=Q−L. Izoterma este reprezentată prin ramură de hiperbolă și indicarea asimptotelor `V=0` și `p=0`.
- Conservă conținutul mecanicii, al gazelor ideale și al calorimetriei din edițiile anterioare.

## Convenții de notație

- **ν (niu)** — cantitatea de substanță, în mol.
- **μ (miu)** — masa molară, în g/mol sau kg/mol; `ν=m/μ`.
- **Q** — căldura transferată, pozitivă când este primită de gaz.
- **λ**, respectiv **λ_v** — căldură latentă specifică (λ pentru topire, λ_v pentru vaporizare, când se disting cele două).
- **L** — lucrul mecanic efectuat de gaz; pozitiv la destindere, negativ la comprimare.
- **U** — energia internă; `ΔU=Q−L`, pentru gaz ideal `ΔU=νC_VΔT`.
- **E** — energia mecanică, iar în mecanică `E_c`, `E_p`, `E_pg`, `E_pe` sunt notate cu indici inferiori.
- **μ**, **F_f** în mecanică — coeficient și forță de frecare la alunecare (contextul diferențiază μ față de masa molară).

**Ipoteze fizice:** formula logaritmică a lucrului izoterm presupune proces cvasistatic; `pV^γ=constant` este folosită numai pentru o adiabatică reversibilă a unui gaz ideal cu coeficienți calorici constanți. În laborator, modelul utilizează `γ=1,4`, `p₁=100 kPa`, `V₁=2,0 L`, `T₁=300 K` și cantitatea de substanță dedusă din ecuația gazului ideal.

## Publicare pe GitHub Pages

1. Dezarhivează arhiva site-ului.
2. Încarcă **direct în rădăcina** repository-ului `fizicaadmitere` cele cinci fișiere `index.html`, `style.css`, `date.js`, `app.js`, `README.md`, înlocuindu-le pe cele vechi.
3. Confirmă **Commit changes**. Setările Pages deja activate rămân: branch `main`, folder `/(root)`.
4. Verifică pe `https://iontanasescut-arch.github.io/fizicaadmitere/` versiunea **3.7.0** în subsol. Pentru cache folosește o filă incognito sau Ctrl+F5.

## Verificări

- Sintaxă JavaScript verificată cu Node.js.
- Structura datelor: 79 metode, 158 exemple, 161 probleme publicate, fără identificatori dublați și fără referințe la metode inexistente.
- Testare în Chromium pe desktop și pe mobil: navigare, formulare, diagrame, formule cu indice inferior și testul interactiv nou; fără erori JavaScript și fără overflow orizontal.
- Verificare a relației `Q=ΔU+L` la cele patru transformări, inclusiv `Q=0` la adiabatica reversibilă.

Următoarea etapă recomandată: Principiul al II-lea și motoare termice (Carnot, randament, cicluri termice).
