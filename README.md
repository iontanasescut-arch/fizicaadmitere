# Fizică pentru Bacalaureat și Admitere – versiunea 3.8.0

Platformă educațională statică, gratuită, cu patru capitole: Mecanică, Termodinamică, Electricitate și Optică. Pentru GitHub Pages nu sunt necesare instrumente de compilare sau cont de elev.

## Nou în versiunea 3.8

**Corecturi didactice pentru Termodinamică:**

- Notăm **căldura molară la volum constant** cu `C_v` și **căldura molară la presiune constantă** cu `C_p` (J/(mol·K)). Nu o confundăm cu **capacitatea calorică** totală `C` (J/K) sau cu căldura specifică masică `c` (J/(kg·K)).
- Legea adiabatei reversibile a gazului ideal cu călduri molare constante: `pV^γ=constant`, cu `γ=C_p/C_v`.
- Legea politropei: `pV^n=constant`, unde `n` este **exponentul politropic**, distinct de cantitatea de substanță `ν` (niu).
- Temperatura în **°C** este `t`, iar temperatura absolută în **K** este `T`.
- Figura încălzirii gheții a fost redesenată: graficul `t(Q)` pornește din axa verticală, de la temperatura inițială negativă; axa orizontală `Q` trece prin `t=0 °C`, unde are loc topirea.

**Conținut nou – Principiul II și motoare termice:**

- 9 metode originale, 18 exemple rezolvate pas cu pas, 36 exerciții individuale cu indiciu și soluție.
- 16 probleme-grilă originale, dintre care 12 într-un test interactiv separat.
- Principiul al II-lea, randamentul motorului, ciclul Carnot, bilanțul caloric al ciclului, lucrul pe o diagramă `p–V`, puterea utilă, frigorifice și pompe de căldură, ciclurile idealizate Otto și Diesel.
- Noi scheme vectoriale și diagrame SVG integrate direct în `app.js`, fără fișiere externe: fluxurile energetice ale unui motor, ciclul Carnot și ciclul dreptunghiular în `p–V`.

**Conținut păstrat:** 4 capitole, cele 79 de metode anterioare și 161 probleme anterioare. Totalul versiunii 3.8: **88 metode**, **177 probleme** în banca de exerciții. 

## Convenții de notație

- `ν` — cantitate de substanță; `μ` — masă molară (în Termodinamică).
- `λ` — căldura latentă specifică; `L` — lucrul mecanic.
- `C_v`, `C_p` — călduri molare; `C` — capacitate calorică; `c` — căldură specifică masică.
- `t` — temperatura în °C, `T` — temperatura în K.
- `γ` — exponent adiabatic; `n` — exponent politropic.
- `Q₁` căldura absorbită, `Q₂` modulul **pozitiv** al căldurii cedate, `L=Q₁−Q₂` pe ciclu, `η=1−Q₂/Q₁`.
- În Mecanică, `E` desemnează energia mecanică, iar `E_c`, `E_p`, `E_pg`, `E_pe` au indici inferiori; `μ` și `F_f` notează coeficientul și forța de frecare la alunecare.

**Precizări:** Randamentul Carnot `1−T₂/T₁` este pentru ciclul reversibil cu două surse; ciclurile Otto și Diesel sunt modele idealizate cu ipoteze explicite, nu formule pentru randamentul real al automobilelor. Problemele originale sunt etichetate orientativ pentru traseele de admitere, nu sunt subiecte oficiale.

## Publicarea pe GitHub Pages

1. Dezarhivează arhiva site-ului.
2. Încarcă **direct în rădăcina** repository-ului `fizicaadmitere` cele cinci fișiere: `index.html`, `style.css`, `date.js`, `app.js` și `README.md`, înlocuindu-le pe cele vechi.
3. Confirmă **Commit changes**. Nu este necesară modificarea configurației GitHub Pages deja activate.
4. Verifică `https://iontanasescut-arch.github.io/fizicaadmitere/` și numărul **3.8.0** în subsol. În caz de cache folosește `Ctrl+F5` sau o fereastră Incognito.

## Verificări

- Am verificat sintaxa JavaScript cu Node.js, identificatorii unici, integritatea referințelor metodă–problemă și lungimea setului de teste.
- SVG-urile pentru motor, ciclul Carnot și încălzirea gheții au fost randate separat pentru verificarea lizibilității.
- **Limitare:** mediul de testare a blocat navigarea Chromium către fișiere locale și localhost. Prin urmare, nu pretindem că testarea vizuală și funcțională completă în browser a fost finalizată. Verificarea pe GitHub Pages rămâne necesară.
