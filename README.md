# Fizică pentru Bacalaureat și Admitere — 2027

Site educațional static, gratuit, fără reclame și fără necesitatea unui cont. Prima versiune (1.0.0), datată 24 decembrie 2026.

## Conținutul versiunii 1

- Lecții introductive pentru clasele IX–XII (11 fișe de teorie).
- Secțiuni distincte de pregătire pentru POLITEHNICA București și Academia Tehnică Militară „Ferdinand I”.
- 22 de probleme originale cu grile, rezolvare pas cu pas și greșeli frecvente.
- Căutare și filtre după obiectiv, capitol și nivel; posibilitatea de a salva local probleme.
- Un test interactiv cu 9 grile de fizică (5 mecanică + 4 electricitate), ca exercițiu de antrenament pentru secțiunea de fizică a ATM. Acesta **nu** este subiect oficial și **nu** reprezintă examenul complet.
- Laborator virtual: graficele mișcării rectilinii uniform variate.
- Linkuri către regulamente și materiale oficiale.

## Cum se publică pe GitHub Pages

1. Deschide GitHub folosind contul tău `iontanasescut-arch`.
2. Creează un repository **Public** nou, recomandat: `fizicaadmitere` (separat de `mateadmitere`).
3. Încarcă cele patru fișiere **direct la rădăcina repository-ului**: `index.html`, `style.css`, `date.js`, `app.js`, precum și `README.md`.
4. Intră în **Settings → Pages**, selectează **Deploy from a branch**, `main`, `/(root)` și salvează.
5. URL-ul va avea forma `https://iontanasescut-arch.github.io/fizicaadmitere/` după activare. Acesta este un URL anticipat, nu un site confirmat ca publicat.

Pentru a verifica funcționarea înainte de publicare, deschide `index.html` în browser.

## Cum adaugi conținut

- În `date.js`, adaugă un obiect în `lessons` pentru fiecare lecție sau în `problems` pentru fiecare problemă.
- `goals` poate conține `bac`, `poli`, `atm`, în orice combinație. O problemă poate apărea în mai multe trasee de pregătire.
- Pentru alte universități, extinde lista `goals` și introdu filtrul corespunzător în `index.html` + eticheta în `app.js`.
- Ai grijă ca fiecare problemă să aibă **4 variante** și un răspuns `correct` între 0 și 3.
- Problemele și soluțiile din această ediție sunt originale; documentele oficiale sunt doar linkuite, nu reproduse.

## Evitarea problemei cu cache-ul

La fiecare actualizare a codului, modifică versiunea `?v=1.0.0` pentru `style.css`, `date.js` și `app.js` în `index.html`, precum și numărul din `date.js`. După publicare verifică și într-o fereastră Incognito. Versiunea afișată în subsolul site-ului confirmă ce fișiere rulează.

## Documente oficiale verificate la 24 decembrie 2026

- ATM: https://mta.ro/admitere
- Regulament ATM 2027–2028: https://mta.ro/wp-content/uploads/2026/12/Regulament_Admitere_ATM_2027-site.pdf
- Culegeri oficiale ATM: https://mta.ro/culegeri-de-probleme-pentru-admitere
- POLITEHNICA: https://admitere.pub.ro/
- Regulament POLITEHNICA 2026: https://upb.ro/wp-content/uploads/2026/01/Regulament_admitere_licenta_2026.pdf

**Atenție:** nu extrapola automat condițiile POLITEHNICA 2026 pentru admiterea 2027. Fiecare facultate și domeniu pot avea reguli diferite. Conținutul site-ului este pentru învățare și nu substituie documentele oficiale.
