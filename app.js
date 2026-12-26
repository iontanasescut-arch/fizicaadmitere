/* Fizică pentru Bacalaureat și Admitere – interfața, v3.1.0 */
(() => {
 'use strict';
 const data = window.FIZICA_DATE;
 if (!data) { console.error('Nu s-a încărcat date.js'); return; }
 const $ = (selector, root = document) => root.querySelector(selector);
 const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
 const h = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 // Subscripturi HTML reale; evităm glife Unicode combinate, afișate ca pătrate pe unele dispozitive.
 const mathText = value => h(value)
   .replace(/(Δ?E)_(c|m|tot|disipată)/g, '$1<sub>$2</sub>')
   .replace(/L_(rez|nc|neconservativ)/g, 'L<sub>$1</sub>')
   .replace(/F_el,x/g, 'F<sub>el,x</sub>')
   .replace(/Fmed,([xy])/g, 'F<sub>med,$1</sub>');
 const norm = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const labels = {bac:'Bacalaureat',poli:'POLITEHNICA',atm:'ATM',umf:'UMF · orientativ',pompieri:'Pompieri · orientativ'};
 const byMethod = new Map((data.mechanicsMethods || []).map(m=>[m.id,m]));
 const versionEl = $('#appVersion'); if (versionEl) versionEl.textContent = data.version;

 // Navigare pe mobil, închisă automat după selectarea unei secțiuni.
 const menuToggle = $('#menuToggle'), nav = $('#mainNav');
 menuToggle.addEventListener('click', () => {
   const open = nav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open));
 });
 $$('a[data-nav]').forEach(a => a.addEventListener('click', () => {
   nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
   $$('a[data-nav]').forEach(el => el.classList.toggle('active', el === a));
 }));

 // Navigarea principală: 4 capitole și subcapitole. Fișele vechi rămân accesibile tematic.
 const chapterCards = $('#chapterCards'), chapterTitle = $('#currentChapterTitle');
 const chapterDesc = $('#currentChapterDescription'), subchapterMenu = $('#subchapterMenu'), chapterStudy = $('#chapterStudy');
 const chapters = data.chapters || [];
 const byChapter = new Map(chapters.map(c=>[c.id,c]));
 let activeChapter='mecanica', activeSubchapter='cinematica', allTypesShown=false;
 const publicProblems = data.problems.filter(p=>byChapter.has(p.chapter));
 function currentSection(){return byChapter.get(activeChapter).subchapters.find(s=>s.id===activeSubchapter);}
 function publishedFor(cid,sid){return publicProblems.filter(p=>p.chapter===cid && (!sid||p.subchapter===sid));}
 function publishedMethods(s){return (data.mechanicsMethods||[]).filter(m=>s.methods.includes(m.id));}
 function chapterCardHtml(c){
   const n=publishedFor(c.id).length;
   return `<button type="button" class="chapter-card ${c.id===activeChapter?'selected':''}" data-chapter="${h(c.id)}" aria-pressed="${c.id===activeChapter}"><span class="chapter-card-icon" aria-hidden="true">${h(c.icon)}</span><strong>${h(c.title)}</strong><small>${h(c.description)}</small><span class="chapter-card-foot">${c.subchapters.length} subcapitole · ${n} probleme publicate <span aria-hidden="true">→</span></span></button>`;
 }
 function renderChapterTabs(){
   chapterCards.innerHTML=chapters.map(chapterCardHtml).join('');
   const c=byChapter.get(activeChapter), selected=currentSection();
   chapterTitle.textContent=c.title;
   chapterDesc.textContent=c.description;
   subchapterMenu.innerHTML=c.subchapters.map((s,i)=>`<button type="button" class="subchapter-tab ${s.id===selected.id?'selected':''}" aria-pressed="${s.id===selected.id}" data-subchapter="${h(s.id)}"><span class="subchapter-num">${String(i+1).padStart(2,'0')}</span><span><strong>${h(s.title)}</strong><small>${publishedFor(c.id,s.id).length} probleme · ${publishedMethods(s).length} metode complete</small></span><span class="subchapter-arrow" aria-hidden="true">›</span></button>`).join('');
 }
 function renderChapter(){
   const s=currentSection(), c=byChapter.get(activeChapter), problems=publishedFor(c.id,s.id), methods=publishedMethods(s), lessons=s.lessons.map(id=>data.lessons.find(l=>l.id===id)).filter(Boolean);
   const types=data.typeCatalog.filter(item=>item.chapter===c.id && item.subchapter===s.id);
   renderChapterTabs();
   const lessonMarkup=lessons.length?lessons.map(l=>`<details class="chapter-lesson"><summary>${h(l.title)} <span>Breviar existent ↗</span></summary><p>${mathText(l.summary)}</p><ul>${l.points.map(x=>`<li>${mathText(x)}</li>`).join('')}</ul><div class="lesson-formula">${mathText(l.formula)}</div><p><strong>Exemplu:</strong> ${mathText(l.example)}</p><p class="chapter-caution"><strong>Greșeală frecventă:</strong> ${mathText(l.mistake)}</p></details>`).join(''):'<p class="chapter-muted">Breviarul de bază este afișat mai sus; fișele detaliate se vor completa treptat.</p>';
   const methodMarkup=methods.length?methods.map(m=>`<button type="button" class="chapter-method-entry" data-chapter-method="${h(m.id)}"><span><strong>${h(m.title)}</strong><small>${m.examples.length} exemple rezolvate pas cu pas</small></span><span aria-hidden="true">↗</span></button>`).join(''):'<p class="chapter-muted">Metodele detaliate pentru acest subcapitol sunt în pregătire. Nu sunt prezentate ca rezolvări existente.</p>';
   const allTypes=allTypesShown?types:types.slice(0,5);
   const typeMarkup=types.length?`<ol class="type-list">${allTypes.map(t=>`<li><strong>${h(t.title)}</strong><small>${h(t.id)} · tipologie de referință, fără enunț reprodus</small></li>`).join('')}</ol>${types.length>5?`<button type="button" class="inline-action" data-toggle-types>${allTypesShown?'Arată mai puține tipologii ↑':`Arată toate cele ${types.length} tipologii ↓`}</button>`:''}`:'<p class="chapter-muted">Catalogul de tipologii pentru această temă este în curs de detaliere.</p>';
   const problemMarkup=problems.length?`<ul class="chapter-problem-links">${problems.slice(0,6).map(p=>`<li><button type="button" data-chapter-problem="${h(p.id)}"><span><strong>${h(p.title)}</strong><small>${h(p.level)} · ${h(p.id)}</small></span><span aria-hidden="true">↗</span></button></li>`).join('')}</ul>${problems.length>6?`<p class="chapter-muted">Alte ${problems.length-6} probleme sunt în banca de exerciții.</p>`:''}`:'<p class="chapter-muted">Nicio problemă publicată aici încă. Mai jos vezi tipurile de probleme planificate.</p>';
   chapterStudy.innerHTML=`<div class="chapter-study-intro"><span class="section-kicker">${h(c.title.toUpperCase())} • SUBCAPITOL</span><h3>${h(s.title)}</h3><p>${h(s.desc)}</p><div class="study-stats"><span>${methods.length} metode complete</span><span>${problems.length} probleme originale</span><span>${types.length} tipologii de referință</span></div></div>
   <section class="study-part"><h4>1. Breviar teoretic</h4><ul class="study-points">${s.points.map(x=>`<li>${mathText(x)}</li>`).join('')}</ul><div class="lesson-formula">${mathText(s.formula)}</div>${lessonMarkup}</section>
   <section class="study-part"><h4>2. Metode de rezolvare și exemple</h4>${methodMarkup}<p class="chapter-muted">Fiecare metodă completată din Cinematică include acum 4 exerciții individuale cu indiciu și rezolvare; apasă pe numele metodei pentru a le deschide.</p></section>
   <section class="study-part"><h4>3. Tipuri de probleme pentru antrenament</h4><p class="chapter-muted">Inventar inspirat din culegerile oferite. Exercițiile sunt redactate separat și verificate înainte de publicare.</p>${typeMarkup}</section>
   <section class="study-part"><h4>4. Probleme de admitere și olimpiadă</h4><p class="chapter-muted">Problemele de admitere sunt filtrate după obiectiv; problemele olimpice vor fi selectate pe teme și marcate separat după verificarea rezolvărilor. Nu există încă un set olimpic publicat pentru acest subcapitol.</p><button class="btn secondary" type="button" data-chapter-filter="${h(s.id)}">Deschide grilele pe tema aceasta →</button></section>
   <section class="study-part"><h4>5. Probleme deja publicate</h4>${problemMarkup}<button class="btn secondary chapter-wide-action" type="button" data-chapter-filter="${h(s.id)}">Deschide banca de probleme pentru subcapitol →</button></section>
   <section class="study-part"><h4>6. Reprezentări grafice și evaluare</h4><p class="chapter-muted">Schemele, graficele și diagramele apar în metodele deja dezvoltate; poți explora și experimentul virtual al mișcării rectilinii uniform variate.</p><div class="study-foot-actions"><button type="button" class="btn secondary" data-study-test>Teste interactive →</button><a class="btn secondary" href="#laborator">Laborator virtual ↗</a></div></section>
   <section class="study-part"><h4>7. Memorator și recapitulare</h4><ul class="study-points">${s.memorator.map(x=>`<li>${mathText(x)}</li>`).join('')}</ul><div class="study-foot-actions"><button type="button" class="btn secondary" data-study-test>Testează-te →</button><button type="button" class="btn secondary" data-study-print>Imprimă / Salvează PDF ↓</button></div><p class="chapter-muted">Funcția de imprimare folosește dialogul browserului; alege „Salvare ca PDF” pentru a obține un fișier PDF.</p></section>`;
 }
 chapterCards.addEventListener('click',e=>{const b=e.target.closest('[data-chapter]');if(!b)return;activeChapter=b.dataset.chapter;activeSubchapter=byChapter.get(activeChapter).subchapters[0].id;allTypesShown=false;renderChapter();document.querySelector('#chapterWorkbench').scrollIntoView({behavior:'smooth',block:'start'});});
 subchapterMenu.addEventListener('click',e=>{const b=e.target.closest('[data-subchapter]');if(!b)return;activeSubchapter=b.dataset.subchapter;allTypesShown=false;renderChapter();});
 chapterStudy.addEventListener('click',e=>{
   const method=e.target.closest('[data-chapter-method]'); if(method){showMethod(method.dataset.chapterMethod);return;}
   const problem=e.target.closest('[data-chapter-problem]');if(problem){goToChapterProblems(problem.dataset.chapterProblem);return;}
   const filter=e.target.closest('[data-chapter-filter]');if(filter){goToChapterProblems(null);return;}
   if(e.target.closest('[data-toggle-types]')){allTypesShown=!allTypesShown;renderChapter();return;}
   if(e.target.closest('[data-study-print]')){printActiveChapter();return;}
   if(e.target.closest('[data-study-test]')){location.hash='#teste';}
 });
 function printActiveChapter(){
   const c=byChapter.get(activeChapter), sList=c.subchapters;
   const sheet=$('#chapterPrintSheet');
   sheet.innerHTML=`<h1>Fizică – ${h(c.title)}</h1><p>Bacalaureat și Admitere · Fișă de recapitulare · versiunea ${h(data.version)}</p>`+sList.map(s=>{
     const methods=publishedMethods(s), problems=publishedFor(c.id,s.id);
     return `<section class="print-section"><h2>${h(s.title)}</h2><p>${h(s.desc)}</p><h3>Breviar</h3><ul>${s.points.map(x=>`<li>${mathText(x)}</li>`).join('')}</ul><p><strong>Formule:</strong> ${mathText(s.formula)}</p><h3>Memorator</h3><ul>${s.memorator.map(x=>`<li>${mathText(x)}</li>`).join('')}</ul>${methods.map(m=>`<h3>Metodă: ${h(m.title)}</h3><ol>${m.guide.map(x=>`<li>${mathText(x)}</li>`).join('')}</ol>${m.diagram&&figureSvgs[m.diagram]?`<figure class="print-figure">${figureSvgs[m.diagram]}</figure>`:''}${m.examples.map((e,i)=>`<h4>Exemplul ${i+1}</h4><p>${h(e.q)}</p>${e.graph&&figureSvgs[e.graph.replace(/-/g,'_')]?`<figure class="print-figure">${figureSvgs[e.graph.replace(/-/g,'_')]}</figure>`:''}<ol>${e.steps.map(x=>`<li>${mathText(x)}</li>`).join('')}</ol><p><strong>Răspuns: ${mathText(e.answer)}</strong></p>`).join('')}${m.practice&&m.practice.length?`<h4>Exerciții individuale</h4><ol>${m.practice.map(x=>`<li>${mathText(x.q)}</li>`).join('')}</ol><h4>Indicații și soluții</h4><ol>${m.practice.map(x=>`<li><em>Indiciu:</em> ${mathText(x.hint)}<br><strong>Rezolvare:</strong> ${x.steps.map(mathText).join(' ')} <strong>Răspuns:</strong> ${mathText(x.answer)}</li>`).join('')}</ol>`:''}`).join('')}${problems.length?`<h3>Probleme originale</h3>${problems.map(p=>`<div class="print-problem"><strong>${h(p.id)}. ${h(p.title)}</strong><p>${mathText(p.question)}</p><ol>${p.steps.map(x=>`<li>${mathText(x)}</li>`).join('')}</ol><p><strong>Răspuns:</strong> ${h(p.options[p.correct])}</p></div>`).join('')}`:''}</section>`;
   }).join('');
   document.body.classList.add('print-chapter-mode');
   const cleanup=()=>{document.body.classList.remove('print-chapter-mode');window.removeEventListener('afterprint',cleanup);};
   window.addEventListener('afterprint',cleanup);
   window.print();
   // Browserul decide când închide dialogul; afterprint curăță forma de tipărire.
 }
 $('#printChapter').addEventListener('click',printActiveChapter);
 renderChapter();

 // Metode de mecanică: Cinematica extinsă, două exemple + patru exerciții individuale per metodă.
 let methodTopic='Toate', focusedMethod=null;
 const methodFilterEl=$('#methodFilter'), methodGridEl=$('#methodGrid');
 const methodList=data.mechanicsMethods || [];
 const allMethodTopics=['Toate',...new Set(methodList.map(m=>m.topic))];
 const figureSvgs={
 incline:`<svg class="method-figure" viewBox="0 0 620 356" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="incline-title-21 incline-desc-21">
 <title id="incline-title-21">Corp sprijinit pe plan înclinat, forțe reale și descompunerea greutății</title>
 <desc id="incline-desc-21">Un bloc este așezat DEASUPRA suprafeței planului înclinat. Vectorii albaștri sunt forțele reale: G vertical în jos, N perpendiculară spre exterior, Ff orientată în sus pe plan pentru tendința de alunecare în jos. Vectorii portocalii G paralel și G perpendicular sunt componente ale greutății. Liniile portocalii întrerupte închid paralelogramul descompunerii. Axa gri x este orientată în jos pe pantă, în sensul accelerației de coborâre; axa y este perpendiculară spre exterior.</desc>
 <defs>
  <marker id="blueArrow21" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#1f65c1"/></marker>
  <marker id="orangeArrow21" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#c75c06"/></marker>
  <marker id="greyArrow21" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#677c93"/></marker>
 </defs>
 <rect x="1" y="1" width="618" height="354" rx="13" fill="#fcfeff"/>
 <!-- Planul este desenat înaintea corpului, pentru a arăta clar contactul. -->
 <path d="M90 300 L510 57.5 L510 300 Z" fill="#f0f3f7" stroke="none"/>
 <path d="M90 300 L510 57.5" fill="none" stroke="#60748b" stroke-width="3.5" stroke-linecap="round"/>
 <path d="M50 300 H550" stroke="#9caabb" stroke-width="2"/>
 <path d="M90 300 L90 332" stroke="#9caabb" stroke-width="1" stroke-dasharray="3 4"/>
 <!-- Unghiul dintre plan și orizontală. -->
 <path d="M132 300 A42 42 0 0 0 126.37 279" stroke="#66798e" stroke-width="1.7" fill="none"/>
 <text x="143" y="289" fill="#485b70" font-family="DejaVu Sans, sans-serif" font-size="19" font-style="italic">α</text>
 <!-- Axele alese pentru proiecții, gri, fără semnificație de forță. -->
 <path d="M178 218 L115 254.4" stroke="#677c93" stroke-width="1.7" marker-end="url(#greyArrow21)"/>
 <path d="M178 218 L150 169.5" stroke="#677c93" stroke-width="1.7" marker-end="url(#greyArrow21)"/>
 <text x="100" y="270" font-family="DejaVu Sans, sans-serif" font-size="16" fill="#677c93">x</text>
 <text x="139" y="166" font-family="DejaVu Sans, sans-serif" font-size="16" fill="#677c93">y</text>
 <!-- Corpul este deasupra planului: latura inferioară coincide cu suprafața de sprijin. -->
 <polygon points="285.4,187.2 344.3,153.2 321.3,113.4 262.4,147.4" fill="#bfe9e2" stroke="#16786b" stroke-width="3" stroke-linejoin="round"/>
 <path d="M285.4 187.2 L344.3 153.2" stroke="#0d655c" stroke-width="4" stroke-linecap="round"/>
 <!-- Originea greutății este centrul geometric al corpului. -->
 <circle cx="303.35" cy="150.3" r="3.5" fill="#29435e"/>
 <!-- Paralelogram de descompunere al lui G; segmentele ajutătoare sunt întrerupte. -->
 <path d="M247.05 182.8 L303.35 280.3 M359.65 247.8 L303.35 280.3" fill="none" stroke="#d9965c" stroke-width="2" stroke-dasharray="5 5" opacity=".8"/>
 <!-- Componentele lui G, PORTOCALIU: rezultate din proiecție, nu forțe suplimentare. -->
 <path d="M303.35 150.3 L247.05 182.8" stroke="#c75c06" stroke-width="3.6" marker-end="url(#orangeArrow21)" fill="none"/>
 <path d="M303.35 150.3 L359.65 247.8" stroke="#c75c06" stroke-width="3.6" marker-end="url(#orangeArrow21)" fill="none"/>
 <text x="194" y="178" font-family="DejaVu Sans, sans-serif" font-size="20" fill="#a84900" font-weight="700">G∥</text>
 <text x="369" y="253" font-family="DejaVu Sans, sans-serif" font-size="20" fill="#a84900" font-weight="700">G⊥</text>
 <!-- Forțe REALE, ALBASTRU. G este verticală, N normală în exterior și Ff paralelă cu panta. -->
 <path d="M303.35 150.3 V280.3" stroke="#1f65c1" stroke-width="3.8" marker-end="url(#blueArrow21)" fill="none"/>
 <text x="311" y="294" font-family="DejaVu Sans, sans-serif" font-size="21" fill="#174d98" font-weight="700">G</text>
 <path d="M314.85 170.3 L261.85 78.5" stroke="#1f65c1" stroke-width="3.8" marker-end="url(#blueArrow21)" fill="none"/>
 <text x="249" y="67" font-family="DejaVu Sans, sans-serif" font-size="21" fill="#174d98" font-weight="700">N</text>
 <path d="M314.85 170.3 L422.2 108.3" stroke="#1f65c1" stroke-width="3.8" marker-end="url(#blueArrow21)" fill="none"/>
 <text x="435" y="90" font-family="DejaVu Sans, sans-serif" font-size="20" fill="#174d98" font-weight="700">Ff</text>
 <circle cx="314.85" cy="170.3" r="3.4" fill="#174d98"/>
 <text x="343" y="323" font-family="DejaVu Sans, sans-serif" font-size="14" fill="#66798e">Plan înclinat (α)</text>
</svg>`,
 forces:`<svg class="method-figure" viewBox="0 0 360 155" role="img" aria-label="Corp pe plan orizontal: toate cele patru forțe reale sunt albastre și sunt orientate corect. N vertical în sus, G vertical în jos, F spre dreapta și Ff spre stânga."><defs><marker id="realArrowHorizontal21" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#1f65c1"/></marker></defs><path d="M12 116 H345" stroke="#9db2c9" stroke-width="3"/><rect x="150" y="79" width="62" height="37" rx="5" fill="#bfe9e2" stroke="#16786b" stroke-width="2"/><g stroke="#1f65c1" fill="none" stroke-width="3" marker-end="url(#realArrowHorizontal21)"><path d="M181 116 V25"/><path d="M181 96 V151"/><path d="M212 96 H296"/><path d="M150 96 H65"/></g><g font-family="DejaVu Sans, sans-serif" font-size="15" fill="#174d98" font-weight="700"><text x="189" y="31">N</text><text x="190" y="147">G</text><text x="305" y="91">F</text><text x="23" y="89">Ff</text></g></svg>`,
 atwood:`<svg class="method-figure" viewBox="0 0 360 160" role="img" aria-label="Mașină Atwood: două mase suspendate prin fir peste scripete"><circle cx="180" cy="38" r="24" fill="#eaf3ff" stroke="#557ca7" stroke-width="3"/><path d="M156 38 V100 M204 38 V83 M156 38 A24 24 0 0 1 204 38" fill="none" stroke="#324d68" stroke-width="3"/><rect x="137" y="100" width="38" height="38" rx="6" fill="#41cbb5"/><rect x="185" y="83" width="38" height="38" rx="6" fill="#9c8ce1"/><text x="146" y="123" font-size="15" fill="#11263a">m₁</text><text x="194" y="106" font-size="15" fill="#11263a">m₂</text><text x="226" y="65" font-size="13">T</text><text x="110" y="93" font-size="13">T</text></svg>`,
 vt:`<svg class="method-figure" viewBox="0 0 360 155" role="img" aria-label="Grafic schematic v în funcție de t; aria de sub grafic reprezintă deplasarea"><path d="M41 14 V129 H335" fill="none" stroke="#5d7691" stroke-width="2.5"/><path d="M42 129 L287 28 L287 129 Z" fill="#d6f5ec" stroke="none"/><path d="M42 129 L287 28" stroke="#218e8b" stroke-width="3.5"/><text x="17" y="23" font-size="15">v</text><text x="329" y="145" font-size="15">t</text><text x="148" y="100" font-size="13" fill="#246c65">Δx = aria</text></svg>`,

 vt_ex1:`<svg class="example-graph" viewBox="0 0 430 244" role="img" aria-label="Grafic v(t) pentru exemplul 1: segment de la t=0, v=0 la t=4 s, v=12 m/s; aria triunghiului este 24 de metri."><rect width="430" height="244" rx="12" fill="#fff"/><path d="M65 19 V200 H405" fill="none" stroke="#60748b" stroke-width="2"/><path d="M65 200 L345 47 V200 Z" fill="#d5f3ec" stroke="none"/><path d="M65 200 L345 47" fill="none" stroke="#087e78" stroke-width="4"/><path d="M65 47 H345 V200" fill="none" stroke="#91bdc0" stroke-dasharray="5 5" stroke-width="2"/><g fill="#264763" font-family="Arial,sans-serif" font-size="14"><text x="14" y="22">v (m/s)</text><text x="369" y="222">t (s)</text><text x="50" y="205">0</text><text x="39" y="52">12</text><text x="338" y="221">4</text></g><text x="178" y="148" fill="#0a6d61" font-size="15" font-weight="bold">A = 24 m</text><path d="M62 47 h7 M345 197 v6" stroke="#60748b" stroke-width="2"/></svg>`,
 vt_ex2:`<svg class="example-graph" viewBox="0 0 430 244" role="img" aria-label="Grafic v(t) pentru exemplul 2: v=6 m/s între 0 și 3 s; apoi scade uniform la zero la t=5 s. Aria dreptunghiului este 18 m; aria triunghiului este 6 m."><rect width="430" height="244" rx="12" fill="#fff"/><path d="M61 20 V198 H413" fill="none" stroke="#60748b" stroke-width="2"/><path d="M61 56 H258 V198 H61Z" fill="#e2f0ff" stroke="none"/><path d="M258 56 L390 198 H258Z" fill="#d5f3ec" stroke="none"/><path d="M61 56 H258 L390 198" fill="none" stroke="#087e78" stroke-width="4"/><path d="M61 56 H390" stroke="#91bdc0" stroke-dasharray="5 5" stroke-width="1.6"/><path d="M258 56 V198" stroke="#60748b" stroke-dasharray="4 5" stroke-width="2"/><g fill="#264763" font-family="Arial,sans-serif" font-size="14"><text x="12" y="20">v (m/s)</text><text x="380" y="239">t (s)</text><text x="45" y="204">0</text><text x="44" y="61">6</text><text x="251" y="219">3</text><text x="383" y="219">5</text></g><text x="109" y="134" fill="#174d98" font-size="14" font-weight="bold">18 m</text><text x="283" y="169" fill="#0a6d61" font-size="14" font-weight="bold">6 m</text></svg>`,
 collision:`<svg class="method-figure" viewBox="0 0 360 130" role="img" aria-label="Două cărucioare într-o ciocnire unidimensională"><path d="M12 111 H345" stroke="#a8b8cb" stroke-width="3"/><rect x="65" y="70" width="65" height="34" rx="6" fill="#4bcdb5"/><rect x="255" y="70" width="65" height="34" rx="6" fill="#a89ce4"/><circle cx="83" cy="110" r="8" fill="#54728d"/><circle cx="114" cy="110" r="8" fill="#54728d"/><circle cx="272" cy="110" r="8" fill="#54728d"/><circle cx="301" cy="110" r="8" fill="#54728d"/><path d="M139 89 H210" stroke="#147f72" stroke-width="4"/><path d="M210 89 l-11 -7 v14 Z" fill="#147f72"/><text x="82" y="91" font-size="15">m₁</text><text x="274" y="91" font-size="15">m₂</text><text x="148" y="79" font-size="13">v₁ →</text></svg>`
 };

 // Scheme vectoriale și grafice originale; etichetele reprezintă mărimi și valori reale ale exemplelor.
 Object.assign(figureSvgs, {
  vectori:`<svg class="method-figure" viewBox="0 0 360 172" role="img" aria-label="Vectorul de poziție rA, rB și deplasarea vectorială Δr; săgețile de vector sunt distincte de forțele reale."><defs><marker id="vecArrow31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#16798b"/></marker></defs><path d="M30 147 H340 M45 165 V16" stroke="#71839c" stroke-width="2"/><text x="328" y="162">x</text><text x="26" y="17">y</text><circle cx="115" cy="117" r="4" fill="#245f8e"/><circle cx="290" cy="35" r="4" fill="#245f8e"/><path d="M45 147L115 117 M45 147L290 35" fill="none" stroke="#8aa4ba" stroke-width="2" stroke-dasharray="5 5"/><path d="M115 117L290 35" fill="none" stroke="#16798b" stroke-width="4" marker-end="url(#vecArrow31)"/><text x="95" y="109" fill="#205c80" font-weight="bold">A</text><text x="297" y="29" fill="#205c80" font-weight="bold">B</text><text x="188" y="60" fill="#086b7b" font-size="17" font-weight="bold">Δr</text><text x="68" y="120" fill="#617588" font-size="12">rA</text><text x="171" y="76" fill="#617588" font-size="12">rB</text></svg>`,
  intalnire:`<svg class="method-figure" viewBox="0 0 360 160" role="img" aria-label="Grafic schematic a două poziții x1(t) și x2(t): intersecția graficelor marchează întâlnirea."><path d="M43 14V139H343" fill="none" stroke="#70839b" stroke-width="2"/><path d="M43 126L325 23" stroke="#167f7b" stroke-width="3.5"/><path d="M43 27L325 130" stroke="#4873b6" stroke-width="3.5"/><circle cx="184" cy="75" r="5" fill="#dc7f35"/><text x="193" y="72" fill="#a95020" font-size="12">x₁=x₂</text><text x="324" y="156">t</text><text x="19" y="22">x</text><text x="288" y="23" fill="#0c716b">x₁(t)</text><text x="286" y="139" fill="#315ea1">x₂(t)</text></svg>`,
  relativa:`<svg class="method-figure" viewBox="0 0 360 150" role="img" aria-label="Două viteze coliniare în același sens; viteza relativă este diferența modulelor."><rect x="22" y="33" width="75" height="32" rx="8" fill="#d5f3ed" stroke="#16867e"/><rect x="22" y="92" width="75" height="32" rx="8" fill="#e2e8ff" stroke="#6e73b4"/><text x="38" y="54" font-size="12">Mobil A</text><text x="38" y="112" font-size="12">Mobil B</text><path d="M113 49H304" stroke="#198a7b" stroke-width="5"/><path d="M304 49l-14 -8 v16z" fill="#198a7b"/><path d="M113 108H250" stroke="#6172b7" stroke-width="5"/><path d="M250 108l-14 -8 v16z" fill="#6172b7"/><text x="184" y="35" font-size="13" fill="#13796c">vA</text><text x="170" y="95" font-size="13" fill="#525ea4">vB</text><text x="141" y="145" font-size="12" fill="#506578">vA/B = vA − vB</text></svg>`,
  galilei:`<svg class="method-figure" viewBox="0 0 360 144" role="img" aria-label="Corpul se deplasează pe distanța Δx și viteza se schimbă de la v0 la v, cu accelerație constantă."><path d="M20 115H340" stroke="#99aabc" stroke-width="3"/><rect x="49" y="73" width="53" height="39" rx="6" fill="#d9efe8" stroke="#357f7c"/><rect x="259" y="73" width="53" height="39" rx="6" fill="#d9efe8" stroke="#357f7c"/><path d="M102 91H160" stroke="#278879" stroke-width="4"/><path d="M160 91l-11 -7 v14z" fill="#278879"/><path d="M312 91H344" stroke="#278879" stroke-width="4"/><path d="M344 91l-11 -7 v14z" fill="#278879"/><text x="116" y="79" font-size="13">v₀</text><text x="324" y="78" font-size="13">v</text><path d="M76 130H285" stroke="#697c90" stroke-width="2" stroke-dasharray="4 5"/><text x="153" y="138" font-size="12" fill="#4d6177">Δx</text></svg>`,
  xt:`<svg class="method-figure" viewBox="0 0 360 160" role="img" aria-label="Grafic x(t) pe segmente: panta pozitivă indică mișcare pozitivă, orizontală indică repaus, negativă indică întoarcere."><path d="M42 14V138H336" fill="none" stroke="#72839c" stroke-width="2"/><path d="M42 130L160 37H250L320 96" fill="none" stroke="#178579" stroke-width="4"/><text x="12" y="23">x</text><text x="334" y="154">t</text><text x="111" y="53" font-size="12">v&gt;0</text><text x="175" y="27" font-size="12">v=0</text><text x="281" y="47" font-size="12">v&lt;0</text></svg>`,
  at:`<svg class="method-figure" viewBox="0 0 360 160" role="img" aria-label="Grafic a(t) cu accelerație pozitivă pe prima etapă și negativă pe a doua; ariile cu semn reprezintă Δv."><path d="M42 13V140H344" fill="none" stroke="#72839c" stroke-width="2"/><path d="M42 95H343" stroke="#788da2" stroke-width="1.7"/><path d="M42 41H210V95H42Z" fill="#bfe9e2"/><path d="M210 95H330V129H210Z" fill="#ffe8d1"/><path d="M42 41H210V129H330" fill="none" stroke="#207e7c" stroke-width="3"/><text x="18" y="20">a</text><text x="332" y="153">t</text><text x="99" y="73" font-size="12">+Δv</text><text x="250" y="117" font-size="12">−Δv</text></svg>`,
  franare:`<svg class="method-figure" viewBox="0 0 360 155" role="img" aria-label="Distanța totală de oprire este suma distanței de reacție și a distanței de frânare."><path d="M26 112H344" stroke="#abb7c4" stroke-width="3"/><path d="M36 86H341" stroke="#526a80" stroke-width="1.5" stroke-dasharray="4 7"/><rect x="35" y="61" width="54" height="34" rx="7" fill="#d4f1ea" stroke="#188779" stroke-width="2"/><rect x="297" y="61" width="47" height="34" rx="7" fill="#d4f1ea" stroke="#188779" stroke-width="2"/><path d="M92 121V136H206V121 M208 121V136H344V121" fill="none" stroke="#5d748d" stroke-width="2"/><text x="114" y="151" font-size="12" fill="#45617d">reacție dᵣ</text><text x="234" y="151" font-size="12" fill="#45617d">frânare d_f</text><text x="101" y="51" font-size="13" fill="#0e7770">v₀ constantă</text><text x="244" y="51" font-size="13" fill="#b7682a">v → 0</text></svg>`,
  proiectil:`<svg class="method-figure" viewBox="0 0 360 195" role="img" aria-label="Aruncare orizontală: traiectorie parabolică, viteza inițială orizontală și forța gravitațională vertical în jos. Axele Ox orizontal și Oy vertical în jos."><defs><marker id="grv31" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#246dc4"/></marker></defs><path d="M52 25H332 M52 25V175" fill="none" stroke="#70849b" stroke-width="1.6" stroke-dasharray="5 5"/><path d="M52 25Q205 25 316 174" fill="none" stroke="#15877a" stroke-width="3.5"/><circle cx="52" cy="25" r="5" fill="#15877a"/><circle cx="316" cy="174" r="5" fill="#15877a"/><path d="M59 25H130" stroke="#15877a" stroke-width="3.5"/><path d="M130 25l-11 -7v14z" fill="#15877a"/><path d="M173 69V119" stroke="#246dc4" stroke-width="3.5" marker-end="url(#grv31)"/><path d="M31 25V174H330" stroke="#788ca2" stroke-width="1.2"/><text x="105" y="18" font-size="13" fill="#116b65">v₀</text><text x="182" y="103" font-size="14" fill="#1c64b0">G</text><text x="20" y="177" font-size="12">y</text><text x="334" y="182" font-size="12">x</text><text x="317" y="190" font-size="12">sol</text></svg>`,
  xt_ex1:`<svg class="example-graph" viewBox="0 0 430 244" role="img" aria-label="Grafic poziție x(t), dreaptă de la x=2 m la t=0 s până la x=18 m la t=4 s; panta este 4 m/s."><rect width="430" height="244" rx="12" fill="#fff"/><path d="M60 19V200H402" stroke="#708399" stroke-width="2" fill="none"/><path d="M60 177L355 48" stroke="#0d8078" stroke-width="4"/><path d="M60 48H355V177" stroke="#93b5b3" stroke-width="1.5" stroke-dasharray="5 5" fill="none"/><text x="10" y="20" font-size="14">x (m)</text><text x="367" y="225" font-size="14">t (s)</text><text x="40" y="205">0</text><text x="38" y="184">2</text><text x="29" y="53">18</text><text x="347" y="220">4</text><text x="175" y="103" font-size="16" fill="#0d706a">v = 4 m/s</text></svg>`,
  xt_ex2:`<svg class="example-graph" viewBox="0 0 430 244" role="img" aria-label="Grafic x(t) pentru x0=0, x3=12, x5=12 și x7=4. Pantele sunt 4, 0 și minus 4 m/s."><rect width="430" height="244" rx="12" fill="#fff"/><path d="M61 18V195H410" stroke="#71849a" stroke-width="2" fill="none"/><path d="M61 195L198 49H296L386 146" stroke="#0d8078" stroke-width="4" fill="none"/><path d="M198 49V195 M296 49V195 M386 146V195" stroke="#a1b9c9" stroke-dasharray="5 5"/><text x="10" y="20">x (m)</text><text x="375" y="225">t (s)</text><text x="43" y="200">0</text><text x="34" y="54">12</text><text x="42" y="153">4</text><text x="190" y="214">3</text><text x="291" y="214">5</text><text x="379" y="214">7</text><text x="108" y="104" font-size="13">v₁=4</text><text x="218" y="38" font-size="13">v₂=0</text><text x="321" y="98" font-size="13">v₃=−4</text></svg>`,
  at_ex1:`<svg class="example-graph" viewBox="0 0 430 244" role="img" aria-label="Grafic a(t): 2 m/s² pentru 0–3 s, apoi −1 m/s² pentru 3–5 s. Δv este 6−2=4 m/s."><rect width="430" height="244" rx="12" fill="#fff"/><path d="M62 15V222H413" fill="none" stroke="#708399" stroke-width="2"/><path d="M62 131H412" stroke="#708399" stroke-width="1.5"/><path d="M62 47H265V131H62Z" fill="#d4f2e7"/><path d="M265 131H393V174H265Z" fill="#ffe4ca"/><path d="M62 47H265V174H393" fill="none" stroke="#158179" stroke-width="3.5"/><text x="11" y="19">a (m/s²)</text><text x="396" y="238">t (s)</text><text x="45" y="134">0</text><text x="48" y="52">2</text><text x="35" y="179">−1</text><text x="258" y="148">3</text><text x="385" y="148">5</text><text x="111" y="97" fill="#167068">+6 m/s</text><text x="289" y="163" fill="#a86627">−2 m/s</text></svg>`,
  at_ex2:`<svg class="example-graph" viewBox="0 0 430 244" role="img" aria-label="Grafic a(t): accelerație constantă −2 m/s² în 0–4 s; aria este Δv=−8 m/s."><rect width="430" height="244" rx="12" fill="#fff"/><path d="M60 20V220H410" fill="none" stroke="#708399" stroke-width="2"/><path d="M60 69H410" stroke="#708399" stroke-width="1.7"/><path d="M60 69H355V175H60Z" fill="#ffe4ca"/><path d="M60 175H355" stroke="#b56f2e" stroke-width="4"/><text x="10" y="19">a (m/s²)</text><text x="390" y="88">t (s)</text><text x="44" y="74">0</text><text x="34" y="181">−2</text><text x="345" y="86">4</text><text x="137" y="131" fill="#a66123" font-weight="bold">Δv=−8 m/s</text></svg>`
 });
 function renderPractice(m){
  if(!Array.isArray(m.practice)||!m.practice.length) return '';
  return `<section class="practice-set" aria-label="Exerciții individuale pentru metoda ${h(m.title)}"><div class="practice-head"><h4>Exerciții individuale</h4><span>${m.practice.length} exerciții • rezolvări la cerere</span></div><div class="practice-grid">${m.practice.map((p,i)=>`<article class="practice-card"><div class="practice-card-kicker">EXERCIȚIUL ${i+1}</div><p class="practice-question">${mathText(p.q)}</p><details class="practice-hint"><summary>Arată indiciul</summary><p>${mathText(p.hint)}</p></details><details class="practice-solution"><summary>Arată rezolvarea pas cu pas</summary><ol>${p.steps.map(st=>`<li>${mathText(st)}</li>`).join('')}</ol><p><strong>Răspuns:</strong> ${mathText(p.answer)}</p></details></article>`).join('')}</div></section>`;
 }
 function renderMethodFilters(){
  methodFilterEl.innerHTML=allMethodTopics.map(t=>`<button type="button" data-method-topic="${h(t)}" class="${t===methodTopic?'selected':''}" aria-pressed="${t===methodTopic}">${h(t)}</button>`).join('');
 }
 function renderMethods(){
  renderMethodFilters();
  const visible=methodList.filter(m=>methodTopic==='Toate'||m.topic===methodTopic);
  $('#methodsCount').textContent=`${visible.length} metode · ${visible.reduce((n,m)=>n+m.examples.length,0)} exemple`;
  methodGridEl.innerHTML=visible.map((m,i)=>{
   const open=focusedMethod===m.id || (focusedMethod===null&&i===0);
   return `<article class="method-card" id="metoda-${h(m.id)}"><button type="button" class="method-head" data-toggle-method="${h(m.id)}" aria-expanded="${open}" aria-controls="method-body-${h(m.id)}"><span class="method-number">${String(i+1).padStart(2,'0')}</span><span class="method-title"><strong>${h(m.title)}</strong><small>${h(m.topic)} · ${h(m.level)} · ${m.examples.length} exemple rezolvate</small></span><span class="method-plus" aria-hidden="true">${open?'−':'+'}</span></button>${open?`<div class="method-body" id="method-body-${h(m.id)}"><div class="method-intro"><div><h4>Algoritm de rezolvare</h4><ol>${m.guide.map(s=>`<li>${mathText(s)}</li>`).join('')}</ol><div class="method-equations">${mathText(m.formula)}</div></div>${m.diagram && figureSvgs[m.diagram]?m.diagram==='incline'?`<figure class="incline-diagram">${figureSvgs[m.diagram]}<div class="vector-key" aria-label="Legenda culorilor"><span><i class="vector-dot real" aria-hidden="true"></i> Forțe reale: G, N, Ff</span><span><i class="vector-dot component" aria-hidden="true"></i> Componente: G∥, G⊥</span><span><i class="vector-dot axis" aria-hidden="true"></i> Axe: x, y</span></div><figcaption><strong>Corpul este sprijinit pe suprafața planului.</strong> G acționează vertical în jos; G∥ = mg sinα acționează în jos pe pantă, iar G⊥ = mg cosα spre plan. <strong>G∥ și G⊥ sunt componente ale aceleiași greutăți, nu forțe suplimentare.</strong> Am ales Ox în jos pe pantă, în sensul accelerației când corpul coboară; Ff este în sus pe pantă. Astfel, G∥ − Ff = maₓ, cu aₓ pozitivă când corpul accelerează în jos. Pe un plan fără frecare, Ff = 0. Dacă nu există alte forțe cu componentă normală și accelerația normală este zero, N = G⊥.</figcaption></figure>`:figureSvgs[m.diagram]:''}</div><div class="worked-examples">${m.examples.map((e,j)=>`<article class="worked-example"><span class="example-tag">EXEMPLUL ${j+1}</span><p class="example-q">${h(e.q)}</p>${e.graph && figureSvgs[e.graph.replace(/-/g,"_")]?`<figure class="worked-graph">${figureSvgs[e.graph.replace(/-/g,"_")]}<figcaption>${e.graph.startsWith('xt-')?'Graficul x(t): panta fiecărui segment reprezintă viteza algebrică.':e.graph.startsWith('at-')?'Graficul a(t): aria algebrică reprezintă variația vitezei (nu deplasarea).':'Graficul v(t): panta reprezintă accelerația, iar aria algebrică deplasarea.'}</figcaption></figure>`:""}<ol>${e.steps.map(s=>`<li>${mathText(s)}</li>`).join('')}</ol><p class="example-answer"><strong>Răspuns:</strong> ${mathText(e.answer)}</p></article>`).join('')}</div><div class="method-caution"><strong>Greșeală frecventă:</strong> ${mathText(m.warning)}</div>${renderPractice(m)}<button type="button" class="method-to-problems" data-method-problems="${h(m.id)}">Exersează problemele acestei metode →</button></div>`:''}</article>`;
  }).join('');
 }
 methodFilterEl.addEventListener('click',e=>{const b=e.target.closest('[data-method-topic]');if(!b)return;methodTopic=b.dataset.methodTopic;focusedMethod=null;renderMethods();});
 methodGridEl.addEventListener('click',e=>{
  const t=e.target.closest('[data-toggle-method]');if(t){focusedMethod=focusedMethod===t.dataset.toggleMethod?'__closed__':t.dataset.toggleMethod;renderMethods();return;}
  const p=e.target.closest('[data-method-problems]');if(p){goalEl.value='toate';topicEl.value='Mecanică';updateSubtopicOptions();levelEl.value='toate';searchEl.value='';selectedProblemMethod=p.dataset.methodProblems;renderProblems();location.hash='#probleme';}
 });
 function showMethod(id){if(!byMethod.has(id))return;methodTopic='Toate';focusedMethod=id;renderMethods();location.hash='#metode';requestAnimationFrame(()=>document.getElementById('metoda-'+id)?.scrollIntoView({behavior:'smooth',block:'start'}));}
 renderMethods();

 // Probleme, cu filtrare și salvare locală în browser, fără cont.
 const goalEl = $('#goalFilter'), topicEl = $('#topicFilter'), subtopicEl = $('#subtopicFilter'), levelEl = $('#levelFilter'), searchEl = $('#searchInput');
 const gridEl = $('#problemsGrid'), emptyEl = $('#emptyProblems'), countEl = $('#problemCount');
 let saved = new Set();
 try { const content = JSON.parse(localStorage.getItem('fizica_saved_v1') || '[]'); if (Array.isArray(content)) saved = new Set(content.filter(x=>typeof x==='string')); } catch (_) {}
 const expanded = new Set();
 const hinted = new Set();
 let selectedProblemMethod = null;
 function updateSubtopicOptions(preferred='toate') {
   const chapter=chapters.find(c=>c.title===topicEl.value);
   const subs=chapter?chapter.subchapters:chapters.flatMap(c=>c.subchapters);
   const unique=new Map(subs.map(s=>[s.id,s]));
   subtopicEl.innerHTML='<option value="toate">Toate subcapitolele</option>'+[...unique.values()].map(s=>`<option value="${h(s.id)}">${h(s.title)}</option>`).join('');
   subtopicEl.value=unique.has(preferred)?preferred:'toate';
 }
 updateSubtopicOptions();
 function goToChapterProblems(focusId){
   const chapter=byChapter.get(activeChapter);
   topicEl.value=chapter.title; updateSubtopicOptions(activeSubchapter);goalEl.value='toate';levelEl.value='toate';searchEl.value='';selectedProblemMethod=null;
   if(focusId){expanded.add(focusId);searchEl.value=focusId;}
   renderProblems();location.hash='#probleme';
 }
 function visibleProblems() {
   const search = norm(searchEl.value.trim());
   return publicProblems.filter(p => {
     if (goalEl.value === 'salvate' && !saved.has(p.id)) return false;
     if (selectedProblemMethod && p.method !== selectedProblemMethod) return false;
     if (goalEl.value !== 'toate' && goalEl.value !== 'salvate' && !p.goals.includes(goalEl.value)) return false;
     if (topicEl.value !== 'toate' && p.topic !== topicEl.value) return false;
     if (subtopicEl.value !== 'toate' && p.subchapter !== subtopicEl.value) return false;
     if (levelEl.value !== 'toate' && p.level !== levelEl.value) return false;
     if (search && !norm([p.title,p.question,p.topic,p.level,p.id,...p.options].join(' ')).includes(search)) return false;
     return true;
   });
 }
 function problemCard(p) {
   const open = expanded.has(p.id), bookmarked = saved.has(p.id), hintOpen=hinted.has(p.id);
   const solution = `<div class="problem-sol" id="sol-${h(p.id)}"><strong>Răspuns: ${String.fromCharCode(65+p.correct)}. ${h(p.options[p.correct])}</strong><ol>${p.steps.map(s => `<li>${mathText(s)}</li>`).join('')}</ol><div class="wrong"><strong>Greșeală frecventă:</strong> ${mathText(p.mistake)}</div></div>`;
   return `<article class="problem-card"><div class="problem-top"><span class="problem-id">${h(p.id)} · ${h(p.topic)}</span><button type="button" class="favorite" data-save="${h(p.id)}" aria-label="${bookmarked?'Elimină de la salvate':'Salvează problema'} ${h(p.id)}" aria-pressed="${bookmarked}">${bookmarked?'★ Salvată':'☆ Salvează'}</button></div><h3>${h(p.title)}</h3><p>${mathText(p.question)}</p><div class="problem-labels"><span>${h(p.level)}</span>${p.goals.map(g => `<span>${h(labels[g])}</span>`).join('')}</div><div class="problem-actions">${p.hint?`<button type="button" data-hint="${h(p.id)}" aria-expanded="${hintOpen}">${hintOpen?'Ascunde indiciul ↑':'Indiciu ?'}</button>`:''}${p.method&&byMethod.has(p.method)?`<button type="button" data-open-method="${h(p.method)}">Vezi metoda ↗</button>`:''}<button type="button" data-expand="${h(p.id)}" aria-expanded="${open}" aria-controls="sol-${h(p.id)}">${open?'Ascunde rezolvarea ↑':'Rezolvare pas cu pas ↓'}</button></div>${hintOpen&&p.hint?`<div class="problem-hint">${mathText(p.hint)}</div>`:''}${open?solution:''}</article>`;
 }
 function renderProblems() {
   const result = visibleProblems();
   countEl.textContent = `${result.length} / ${publicProblems.length} probleme${selectedProblemMethod?' · metoda selectată':''}`;
   gridEl.innerHTML = result.map(problemCard).join('');
   emptyEl.hidden = result.length !== 0;
 }
 [goalEl,levelEl,subtopicEl].forEach(el => el.addEventListener('change',()=>{selectedProblemMethod=null;renderProblems();}));
 topicEl.addEventListener('change',()=>{selectedProblemMethod=null;updateSubtopicOptions();renderProblems();});
 searchEl.addEventListener('input',()=>{selectedProblemMethod=null;renderProblems();});
 $('#clearFilters').addEventListener('click',() => {selectedProblemMethod=null;goalEl.value = 'toate';topicEl.value='toate';updateSubtopicOptions();levelEl.value='toate';searchEl.value='';renderProblems();searchEl.focus();});
 gridEl.addEventListener('click',e => {
   const om=e.target.closest('[data-open-method]');if(om){showMethod(om.dataset.openMethod);return;}
   const hint=e.target.closest('[data-hint]');if(hint){const id=hint.dataset.hint;if(hinted.has(id))hinted.delete(id);else hinted.add(id);renderProblems();return;}
   const bookmark = e.target.closest('[data-save]');
   if (bookmark) {const id=bookmark.dataset.save;if(saved.has(id))saved.delete(id);else saved.add(id);try{localStorage.setItem('fizica_saved_v1',JSON.stringify([...saved]));}catch(_){}renderProblems();return;}
   const expand = e.target.closest('[data-expand]');
   if(expand){const id=expand.dataset.expand;if(expanded.has(id))expanded.delete(id);else expanded.add(id);renderProblems();}
 });
 $$('[data-preset]').forEach(b=>b.addEventListener('click',()=> {selectedProblemMethod=null;goalEl.value=b.dataset.preset;topicEl.value='toate';updateSubtopicOptions();levelEl.value='toate';searchEl.value='';renderProblems();location.hash='#probleme';}));
 renderProblems();

 // Testul de antrenament pentru secțiunea Fizică a ATM: 5 mecanică + 4 electricitate.
 const testSets={atm:['M01','M02','M03','M04','M05','E01','E02','E03','E04'],mecanica:data.mechanicsTestIds,cinematica:data.kinematicsTestIds};
 let activeTest='atm', quizItems=testSets.atm.map(id=>data.problems.find(p=>p.id===id));
 let currentQuestion = 0, answers = Array(quizItems.length).fill(null);
 const introEl = $('.test-intro'), quizEl = $('#quizArea'), resultEl = $('#quizResult');
 $$('[data-test]').forEach(b=>b.addEventListener('click',()=>{activeTest=b.dataset.test;quizItems=testSets[activeTest].map(id=>data.problems.find(p=>p.id===id));$$('[data-test]').forEach(el=>{el.classList.toggle('selected',el===b);el.setAttribute('aria-pressed',String(el===b));});$('#testIntroTitle').textContent=activeTest==='atm'?'9 probleme · mecanică și electricitate':activeTest==='cinematica'?'12 probleme · Cinematică':'12 probleme · Mecanică, din toate capitolele';$('#testIntroDescription').textContent=activeTest==='atm'?'5 întrebări de mecanică și 4 de electricitate. Exercițiu de antrenament pentru secțiunea de fizică ATM; nu reprezintă testul oficial sau examenul complet.':activeTest==='cinematica'?'12 grile originale despre vectori, mobile, grafice, frânare și mișcare gravitațională. Nu sunt subiecte oficiale.':'12 grile originale de consolidare: cinematică, dinamică, energie, impuls, forțe elastice și grafice. Este un test de antrenament pe capitol, nu o variantă oficială de admitere.';}));
 function renderQuestion() {
   const p = quizItems[currentQuestion], chosen = answers[currentQuestion];
   $('#quizProgressText').textContent = `Întrebarea ${currentQuestion+1} din ${quizItems.length}`;
   $('#quizProgressBar').style.width = `${100*(currentQuestion+1)/quizItems.length}%`;
   $('#quizQuestion').innerHTML = `<div class="quiz-topic">${h(p.topic)} · ${h(p.level)}</div><div class="quiz-prompt">${currentQuestion+1}. ${mathText(p.question)}</div><div class="option-list">${p.options.map((o,i)=>`<label class="option-item"><input type="radio" name="choice" value="${i}" ${chosen===i?'checked':''}><span><strong>${String.fromCharCode(65+i)}.</strong> ${h(o)}</span></label>`).join('')}</div>`;
   $('#prevQuestion').disabled = currentQuestion === 0;
   $('#prevQuestion').style.opacity = currentQuestion === 0 ? '.45' : '1';
   $('#nextQuestion').textContent = currentQuestion === quizItems.length-1 ? 'Corectează testul ✓' : 'Următoarea →';
 }
 $('#startTest').addEventListener('click',() => {currentQuestion=0;answers=Array(quizItems.length).fill(null);introEl.hidden=true;resultEl.hidden=true;quizEl.hidden=false;renderQuestion();});
 $('#quizQuestion').addEventListener('change',e=>{if(e.target.name==='choice')answers[currentQuestion]=Number(e.target.value);});
 $('#prevQuestion').addEventListener('click',() => {if(currentQuestion>0){currentQuestion--;renderQuestion();}});
 $('#nextQuestion').addEventListener('click',() => {if(currentQuestion<quizItems.length-1){currentQuestion++;renderQuestion();}else showQuizResults();});
 function showQuizResults() {
   quizEl.hidden=true;resultEl.hidden=false;
   const score=quizItems.filter((p,i)=>answers[i]===p.correct).length;
   const review=quizItems.map((p,i)=> {
     const right=answers[i]===p.correct;
     const myAnswer=answers[i]===null?'Necompletat':`${String.fromCharCode(65+answers[i])}. ${p.options[answers[i]]}`;
     return `<div class="review-item"><strong>${i+1}. ${h(p.title)} <span class="${right?'right':'incorrect'}">${right?'✓ Corect':'✗ De revăzut'}</span></strong><p>Alegerea ta: ${h(myAnswer)}. Corect: ${String.fromCharCode(65+p.correct)}. ${h(p.options[p.correct])}.</p><p><strong>Explicație:</strong> ${h(p.steps.join(' '))}</p></div>`;
   }).join('');
   resultEl.innerHTML=`<div class="test-overline">REZULTATUL TĂU · ${activeTest==='atm'?'ATM – fizică':'Mecanică'}</div><div class="score-big">${score} / ${quizItems.length}</div><p class="score-detail">${score===quizItems.length?'Excelent! Toate răspunsurile sunt corecte.':'Analizează explicațiile și repetă problemele la care ai greșit.'}</p><button class="btn primary" type="button" id="retakeQuiz">Refă testul ↻</button><h3>Verificarea răspunsurilor</h3>${review}`;
   $('#retakeQuiz').addEventListener('click',() => {currentQuestion=0;answers=Array(quizItems.length).fill(null);resultEl.hidden=true;quizEl.hidden=false;renderQuestion();});
 }

 // Laborator virtual: grafice x(t), v(t) cu scalare automată și suport pentru ecrane Retina.
 const speedEl=$('#speedSlider'),accelEl=$('#accelSlider'),timeEl=$('#timeSlider');
 const numberFormat=new Intl.NumberFormat('ro-RO',{maximumFractionDigits:2});
 function chart(canvas,func,color,selected,label) {
   const width=Math.max(210,Math.round(canvas.getBoundingClientRect().width));
   const height=220;
   const pixelRatio=Math.min(window.devicePixelRatio || 1,2);
   canvas.width=Math.round(width*pixelRatio); canvas.height=Math.round(height*pixelRatio);
   const ctx=canvas.getContext('2d');ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
   ctx.clearRect(0,0,width,height);
   const margins={l:43,r:14,t:18,b:33}, plotW=width-margins.l-margins.r,plotH=height-margins.t-margins.b;
   const values=Array.from({length:101},(_,i)=>func(i/10));
   let minimum=Math.min(0,...values),maximum=Math.max(0,...values);
   if(maximum-minimum<1){maximum+=1;minimum-=1;}
   const pad=(maximum-minimum)*.08; minimum-=pad;maximum+=pad;
   const px=t=>margins.l+plotW*t/10, py=y=>margins.t+plotH*(maximum-y)/(maximum-minimum);
   ctx.font='11px system-ui, sans-serif';ctx.lineWidth=1;
   for(let i=0;i<=4;i++){
     const y=margins.t+i*plotH/4;
     ctx.strokeStyle='#e8eef5';ctx.beginPath();ctx.moveTo(margins.l,y);ctx.lineTo(width-margins.r,y);ctx.stroke();
     ctx.fillStyle='#74879a';ctx.textAlign='right';ctx.fillText(numberFormat.format(maximum-(maximum-minimum)*i/4),margins.l-7,y+4);
   }
   [0,2,4,6,8,10].forEach(t=>{ctx.fillStyle='#74879a';ctx.textAlign='center';ctx.fillText(`${t}s`,px(t),height-10);});
   ctx.strokeStyle=color;ctx.lineWidth=2.7;ctx.lineJoin='round';ctx.beginPath();
   values.forEach((v,i)=>{const x=px(i/10),y=py(v);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();
   ctx.setLineDash([4,4]);ctx.strokeStyle='#9aafc7';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px(selected),margins.t);ctx.lineTo(px(selected),margins.t+plotH);ctx.stroke();ctx.setLineDash([]);
   const sx=px(selected),sy=py(func(selected));ctx.beginPath();ctx.arc(sx,sy,5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke();
   ctx.fillStyle='#536c84';ctx.font='10px system-ui, sans-serif';ctx.textAlign='left';ctx.fillText(label,margins.l,10);
 }
 function renderLab(){
   const v0=Number(speedEl.value),a=Number(accelEl.value),t=Number(timeEl.value);
   $('#speedValue').textContent=numberFormat.format(v0);$('#accelValue').textContent=numberFormat.format(a);$('#timeValue').textContent=numberFormat.format(t);
   $('#positionResult').textContent=`${numberFormat.format(v0*t+a*t*t/2)} m`;
   $('#velocityResult').textContent=`${numberFormat.format(v0+a*t)} m/s`;
   chart($('#positionChart'),x=>v0*x+a*x*x/2,'#2d7ddd',t,'x (m)');
   chart($('#velocityChart'),x=>v0+a*x,'#29aa94',t,'v (m/s)');
 }
 [speedEl,accelEl,timeEl].forEach(input=>input.addEventListener('input',renderLab));
 let resizePending=false;
 window.addEventListener('resize',()=>{if(resizePending)return;resizePending=true;requestAnimationFrame(()=>{resizePending=false;renderLab();});});
 renderLab();
})();
