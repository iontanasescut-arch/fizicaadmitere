/* Fizică pentru Bacalaureat și Admitere – interfața, v1.0.0 */
(() => {
 'use strict';
 const data = window.FIZICA_DATE;
 if (!data) { console.error('Nu s-a încărcat date.js'); return; }
 const $ = (selector, root = document) => root.querySelector(selector);
 const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
 const h = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const norm = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const labels = {bac:'Bacalaureat',poli:'POLITEHNICA',atm:'ATM'};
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

 // Lecții
 let currentGrade = 'IX', currentLessonId = 'ix-miscare';
 const grades = ['IX','X','XI','XII'];
 const tabsEl = $('#gradeTabs'), listEl = $('#lessonList'), detailEl = $('#lessonDetail');
 function renderGradeTabs() {
   tabsEl.innerHTML = grades.map(grade => `<button type="button" class="${grade === currentGrade?'selected':''}" data-grade="${grade}" aria-pressed="${grade === currentGrade}">Clasa a ${grade}-a</button>`).join('');
 }
 function renderLessons() {
   const group = data.lessons.filter(l => l.grade === currentGrade);
   if (!group.some(l => l.id === currentLessonId)) currentLessonId = group[0].id;
   listEl.innerHTML = group.map((l,i) => `<button type="button" class="${l.id===currentLessonId?'selected':''}" aria-pressed="${l.id===currentLessonId}" data-lesson="${h(l.id)}"><span class="lesson-number">${String(i+1).padStart(2,'0')}</span><span><strong>${h(l.title)}</strong><small>${h(l.subtitle)}</small></span></button>`).join('');
   const l = data.lessons.find(x => x.id === currentLessonId);
   detailEl.innerHTML = `<span class="section-kicker">FIȘĂ DE TEORIE • CLASA A ${h(l.grade)}-A</span><h3>${h(l.title)}</h3><p>${h(l.summary)}</p><ul>${l.points.map(point => `<li>${h(point)}</li>`).join('')}</ul><div class="lesson-formula">${h(l.formula)}</div><p><strong>Exemplu rezolvat:</strong> ${h(l.example)}</p><div class="lesson-warning"><strong>Atenție la greșeli:</strong> ${h(l.mistake)}</div>`;
 }
 tabsEl.addEventListener('click', event => { const button = event.target.closest('[data-grade]'); if (!button) return; currentGrade = button.dataset.grade; currentLessonId = ''; renderGradeTabs(); renderLessons(); });
 listEl.addEventListener('click', event => { const button = event.target.closest('[data-lesson]'); if (!button) return; currentLessonId = button.dataset.lesson; renderLessons(); });
 renderGradeTabs(); renderLessons();

 // Probleme, cu filtrare și salvare locală în browser, fără cont.
 const goalEl = $('#goalFilter'), topicEl = $('#topicFilter'), levelEl = $('#levelFilter'), searchEl = $('#searchInput');
 const gridEl = $('#problemsGrid'), emptyEl = $('#emptyProblems'), countEl = $('#problemCount');
 let saved = new Set();
 try { const content = JSON.parse(localStorage.getItem('fizica_saved_v1') || '[]'); if (Array.isArray(content)) saved = new Set(content.filter(x=>typeof x==='string')); } catch (_) {}
 const expanded = new Set();
 function visibleProblems() {
   const search = norm(searchEl.value.trim());
   return data.problems.filter(p => {
     if (goalEl.value === 'salvate' && !saved.has(p.id)) return false;
     if (goalEl.value !== 'toate' && goalEl.value !== 'salvate' && !p.goals.includes(goalEl.value)) return false;
     if (topicEl.value !== 'toate' && p.topic !== topicEl.value) return false;
     if (levelEl.value !== 'toate' && p.level !== levelEl.value) return false;
     if (search && !norm([p.title,p.question,p.topic,p.level,p.id,...p.options].join(' ')).includes(search)) return false;
     return true;
   });
 }
 function problemCard(p) {
   const open = expanded.has(p.id), bookmarked = saved.has(p.id);
   const solution = `<div class="problem-sol" id="sol-${h(p.id)}"><strong>Răspuns: ${'ABCD'[p.correct]}. ${h(p.options[p.correct])}</strong><ol>${p.steps.map(s => `<li>${h(s)}</li>`).join('')}</ol><div class="wrong"><strong>Greșeală frecventă:</strong> ${h(p.mistake)}</div></div>`;
   return `<article class="problem-card"><div class="problem-top"><span class="problem-id">${h(p.id)} · ${h(p.topic)}</span><button type="button" class="favorite" data-save="${h(p.id)}" aria-label="${bookmarked?'Elimină de la salvate':'Salvează problema'} ${h(p.id)}" aria-pressed="${bookmarked}">${bookmarked?'★ Salvată':'☆ Salvează'}</button></div><h3>${h(p.title)}</h3><p>${h(p.question)}</p><div class="problem-labels"><span>${h(p.level)}</span>${p.goals.map(g => `<span>${h(labels[g])}</span>`).join('')}</div><div class="problem-actions"><button type="button" data-expand="${h(p.id)}" aria-expanded="${open}" aria-controls="sol-${h(p.id)}">${open?'Ascunde rezolvarea ↑':'Rezolvare pas cu pas ↓'}</button></div>${open?solution:''}</article>`;
 }
 function renderProblems() {
   const result = visibleProblems();
   countEl.textContent = `${result.length} / ${data.problems.length} probleme`;
   gridEl.innerHTML = result.map(problemCard).join('');
   emptyEl.hidden = result.length !== 0;
 }
 [goalEl,topicEl,levelEl].forEach(el => el.addEventListener('change',renderProblems));
 searchEl.addEventListener('input',renderProblems);
 $('#clearFilters').addEventListener('click',() => {goalEl.value = 'toate';topicEl.value='toate';levelEl.value='toate';searchEl.value='';renderProblems();searchEl.focus();});
 gridEl.addEventListener('click',e => {
   const bookmark = e.target.closest('[data-save]');
   if (bookmark) {const id=bookmark.dataset.save;if(saved.has(id))saved.delete(id);else saved.add(id);try{localStorage.setItem('fizica_saved_v1',JSON.stringify([...saved]));}catch(_){}renderProblems();return;}
   const expand = e.target.closest('[data-expand]');
   if(expand){const id=expand.dataset.expand;if(expanded.has(id))expanded.delete(id);else expanded.add(id);renderProblems();}
 });
 $$('[data-preset]').forEach(b=>b.addEventListener('click',()=> {goalEl.value=b.dataset.preset;topicEl.value='toate';levelEl.value='toate';searchEl.value='';renderProblems();location.hash='#probleme';}));
 renderProblems();

 // Testul de antrenament pentru secțiunea Fizică a ATM: 5 mecanică + 4 electricitate.
 const quizItems = ['M01','M02','M03','M04','M05','E01','E02','E03','E04'].map(id=>data.problems.find(p=>p.id===id));
 let currentQuestion = 0, answers = Array(quizItems.length).fill(null);
 const introEl = $('.test-intro'), quizEl = $('#quizArea'), resultEl = $('#quizResult');
 function renderQuestion() {
   const p = quizItems[currentQuestion], chosen = answers[currentQuestion];
   $('#quizProgressText').textContent = `Întrebarea ${currentQuestion+1} din ${quizItems.length}`;
   $('#quizProgressBar').style.width = `${100*(currentQuestion+1)/quizItems.length}%`;
   $('#quizQuestion').innerHTML = `<div class="quiz-topic">${h(p.topic)} · ${h(p.level)}</div><div class="quiz-prompt">${currentQuestion+1}. ${h(p.question)}</div><div class="option-list">${p.options.map((o,i)=>`<label class="option-item"><input type="radio" name="choice" value="${i}" ${chosen===i?'checked':''}><span><strong>${'ABCD'[i]}.</strong> ${h(o)}</span></label>`).join('')}</div>`;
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
     const myAnswer=answers[i]===null?'Necompletat':`${'ABCD'[answers[i]]}. ${p.options[answers[i]]}`;
     return `<div class="review-item"><strong>${i+1}. ${h(p.title)} <span class="${right?'right':'incorrect'}">${right?'✓ Corect':'✗ De revăzut'}</span></strong><p>Alegerea ta: ${h(myAnswer)}. Corect: ${'ABCD'[p.correct]}. ${h(p.options[p.correct])}.</p><p><strong>Explicație:</strong> ${h(p.steps.join(' '))}</p></div>`;
   }).join('');
   resultEl.innerHTML=`<div class="test-overline">REZULTATUL TĂU</div><div class="score-big">${score} / ${quizItems.length}</div><p class="score-detail">${score===quizItems.length?'Excelent! Toate răspunsurile sunt corecte.':'Analizează explicațiile și repetă problemele la care ai greșit.'}</p><button class="btn primary" type="button" id="retakeQuiz">Refă testul ↻</button><h3>Verificarea răspunsurilor</h3>${review}`;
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
