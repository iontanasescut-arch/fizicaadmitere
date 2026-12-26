# Fizică pentru Bacalaureat și Admitere — versiunea 3.0.0

Platformă educațională statică, gratuită, fără reclame și fără necesitatea unui cont.

## Noua structură (26 decembrie 2026)

Organizare pe **patru capitole**: Mecanică, Termodinamică, Electricitate, Optică. Fără navigare după clase. Fiecare capitol este împărțit în subcapitole și include în aceeași pagină un breviar teoretic, linkuri către metode rezolvate, tipologii de probleme, exerciții publicate și memorator.

- 15 subcapitole, fiecare cu formule și notații esențiale.
- 91 tipologii de referință din catalogul de 142 (numai cele aferente celor patru capitole). **Tipologie nu înseamnă problemă rezolvată/publicată.**
- 10 metode de Mecanică cu 20 exemple pas cu pas, preluate din versiunea 2.2 fără eliminări.
- 51 probleme originale publicate în cele patru capitole (celelalte două probleme din versiunea veche, despre oscilații și relativitate, rămân arhivate în `date.js`, dar nu apar în navigarea site-ului dedicat Bacalaureatului/admiterei).
- Test ATM de antrenament cu 9 grile de fizică și test Mecanică cu 12 grile, ambele originale, neoficiale.
- Laborator virtual pentru mișcarea uniform variată.
- Fiecare capitol poate fi **imprimat sau salvat ca PDF** folosind dialogul de imprimare al browserului. PDF-urile nu sunt încă fișiere individuale descărcabile automat.

## Admitere și surse

Filtre pedagogice pentru Bacalaureat, POLITEHNICA București, Academia Tehnică Militară, Medicină–UMF și Pompieri. Etichetele UMF/Pompieri sunt orientative, fiind inspirate din tipologii de grile istorice: nu certifică actualitatea examenului sau cerințele unei universități. Consultați întotdeauna regula și programa oficială din anul concursului.

## Convenții științifice

- Cantitatea de substanță se notează **ν** (niu), nu `n`: `pV = νRT`, `ν=m/M`.
- Forțe reale în albastru și componentele lor în portocaliu în diagramele de Mecanică.
- Energia cinetică este **E_c**, iar relația corectă este `ΔE_c = L_rez`.
- Pentru energia mecanică, `ΔE_m = L_nc` dacă L_nc este lucrul algebric al forțelor neconservative; `ΔE_m = −E_disipată` dacă energia disipată este o mărime pozitivă.

## Publicare pe GitHub Pages

Repository: https://github.com/iontanasescut-arch/fizicaadmitere

1. Dezarhivați ZIP-ul.
2. În repository, încărcați cele **cinci fișiere** `index.html`, `style.css`, `date.js`, `app.js`, `README.md` la rădăcină (înlocuiți versiunile existente).
3. Apăsați **Commit changes**. Nu este necesar să modificați din nou **Settings → Pages**, dacă este configurat `main / (root)`.
4. Deschideți https://iontanasescut-arch.github.io/fizicaadmitere/ și verificați în subsol versiunea **3.0.0**. Dacă este încă afișată versiunea veche, încercați în fereastră Incognito.

Codul poate fi extins completând `chapters` și `typeCatalog` din `date.js` și problemele originale din `problems`.

## Limitări ale versiunii 3.0

Reorganizarea pe capitole și breviarele sunt funcționale; nu toate subcapitolele au încă metode, exemple și probleme proprii. Un subcapitol fără conținut complet este marcat transparent ca „în pregătire”. Nu toate traseele sunt programe oficiale de admitere pentru 2027.
