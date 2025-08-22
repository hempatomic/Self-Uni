
const TOTAL_WEEKS = 52, EXAM_WEEKS=[12,24,36,52], STORAGE_KEY='classInMyPhone_teacher_worksheets_v1';
function buildTitles(){
  const wtQ=[[
    "Intro to safety, warm-ups, movement patterns","Form: Squat/hinge; mobility basics","Form: Push/pull; core activation","Injury prevention; warm-up/cool-down","Progressive overload; tracking volume","Macronutrients I: proteins/carbs/fats","Hydration & electrolytes","Program templates: FBW & Upper/Lower","Recovery: sleep, deloads, HRV basics","Supplements 101 (creatine, whey, caffeine)","Assessment & technique review","Quarter Exam Prep & Practical"
  ],[
    "Periodization I (linear/undulating)","Rep ranges & tempo; RPE/RIR","Hypertrophy principles; mind–muscle connection","Strength blocks; 5x5 vs 3x5","Conditioning: HIIT vs LIS","Meal planning & portion control","Micronutrients & gut health","Body comp: energy balance & metabolism","Program design: 4-week plan","Injury modifications & regressions","Coaching cues & spotting","Quarter Exam & Portfolio Review"
  ],[
    "Sports-specific: endurance base","Plyometrics & speed; landing mechanics","Power development & Olympic variations (PVC)","Circuit design & work:rest ratios","Advanced recovery: mobility flows","Fueling training vs rest days","Cutting vs bulking; refeeds/diet breaks","Habit systems: adherence psychology","Case study lab (athlete)","Case study lab (general population)","Write 12-week macrocycle","Quarter Exam (case + presentation)"
  ],[
    "Peak performance: tapering","Technique deep dive: squat patterns","Technique deep dive: hinge/deadlift","Technique deep dive: press","Technique deep dive: pull","Coaching practicum: cueing clients","Metrics & dashboards","Testing week: 1RM/rep max safely","Capstone building: draft","Capstone coaching rehearsal","Capstone finalization","Final Exam & Capstone Presentation"
  ]],
  deQ=[[
    "Alphabet & greetings; Ich heiße …","Numbers/days/months; sein/haben","Articles & gender; plurals","Present tense regular verbs","Modal verbs (können, wollen, müssen)","Question words & word order","Nominative/Accusative cases","Family & hobbies vocab","Food & café roleplays","Travel basics: tickets/directions","Listening: slow news A1","Quarter Exam (A1)"
  ],[
    "Perfekt (past) with haben/sein","Separable verbs & time phrases","Dative case; two-way prepositions","Comparatives & superlatives","Future (werden) & plans","At the doctor & emergencies","Shopping & complaints","Housing & renting vocabulary","Work & school phrases","Writing: emails/messages","Listening: short dialogues","Quarter Exam (A2)"
  ],[
    "Subordinate clauses (weil, dass)","Adjective endings overview","Reflexive verbs & daily routines","Media & opinions; giving reasons","Culture & holidays; short texts","News summaries (B1)","Debates: pros/cons structures","Presentations: structure & signposting","Idioms & colloquialisms (B1)","Job interviews practice","Reading: short stories","Quarter Exam (B1)"
  ],[
    "Complex connectors & register","Passive voice & nominalization","Reported speech & nuance","Article analysis (Zeit, FAZ)","Literature excerpts & themes","Academic writing structures","Professional emails & CVs","Debate: ethics & society","Business German basics","Presentation week (20 min)","Exam practice (mock C1)","Final Exam (B2–C1)"
  ]],
  bsQ=[[
    "Canon overview: OT/NT timeline","Genesis–Exodus themes","Historical books highlights","Wisdom literature (Psalms, Proverbs)","Prophets overview","Gospels overview","Life & teachings of Jesus","Acts & early church","Pauline epistles themes","General epistles & Hebrews","Revelation genres & imagery","Quarter Exam (Foundations)"
  ],[
    "Creation & Imago Dei","Covenant & Promise","Sin, fall, and redemption","Grace, faith, and works","Church history I (Patristics)","Canon & translations","Hermeneutics basics","Prayer & spiritual disciplines","Ethics I (justice, mercy)","Ethics II (life, family, society)","Apologetics intro","Quarter Exam (Theology)"
  ],[
    "Parables & application","Sermon on the Mount","Acts in context: mission","Romans deep dive","James & practical faith","1 Peter & suffering","Comparative religions intro","Faith & culture today","Leadership & service","Small group facilitation","Teaching lab: 10‑min lesson","Quarter Exam (Applied)"
  ],[
    "Exegesis method (inductive)","OT word study (Hebrew/Greek terms)","NT word study & intertextuality","Biblical theology themes","Systematic theology synthesis","Difficult passages workshop","Pastoral care basics","Lesson planning final","Capstone draft & feedback","Capstone peer review","Capstone polish","Final Project (Teach 30‑min + paper)"
  ]];
  function pick(arr,w){const q=Math.floor((w-1)/12),i=(w-1)%12;return arr[q][i];}
  const map={}; for(let w=1;w<=52;w++){ map[w]={weight:pick(wtQ,w),german:pick(deQ,w),bible:pick(bsQ,w)}; } return map;
}
const TITLES = buildTitles();

const GERMAN_VOCAB = {
  q1:["hallo","tschüss","bitte","danke","Entschuldigung","Kaffee","Wasser","Brot","Haus","Stadt","lernen","sprechen","lesen","schreiben","essen","trinken","arbeiten","spielen","gehen","kommen"],
  q2:["Arzt","Krankenhaus","Apotheke","Schmerz","Rezept","Wohnung","Miete","Schlüssel","Fenster","Tür","Reise","Fahrkarte","Bahnhof","Flughafen","Koffer","Hotel","Reservierung","Pass","Grenze","Polizei"],
  q3:["Meinung","Zeitung","Artikel","Nachrichten","Umwelt","Gesellschaft","Politik","Kultur","Feiertag","Tradition","Erfahrung","Fähigkeit","Vorstellung","Vortrag","Bewerbung","Lebenslauf","Gespräch","Team","Ziel","Entscheidung"],
  q4:["Unternehmen","Abteilung","Vertrag","Verhandlung","Verantwortung","Fortschritt","Zusammenarbeit","Forschung","Analyse","Ergebnis","Ethik","Gerechtigkeit","Freiheit","Auswirkung","Diskussion","Zusammenfassung","Argument","Beispiel","Begriff","Zitat"]
};
function vocabForWeek(w){
  const q=Math.floor((w-1)/12)+1;
  const pool=(q===1?GERMAN_VOCAB.q1:q===2?GERMAN_VOCAB.q2:q===3?GERMAN_VOCAB.q3:GERMAN_VOCAB.q4);
  const start=((w-1)%12)*10 % pool.length;
  return pool.slice(start,start+10).concat(pool.slice(0,Math.max(0,start+10-pool.length)));
}
const DE_EN={
"hallo":"hello","tschüss":"bye","bitte":"please","danke":"thanks","Entschuldigung":"sorry","Kaffee":"coffee","Wasser":"water","Brot":"bread","Haus":"house","Stadt":"city",
"Arzt":"doctor","Krankenhaus":"hospital","Apotheke":"pharmacy","Schmerz":"pain","Rezept":"prescription","Wohnung":"apartment","Miete":"rent","Schlüssel":"key","Fenster":"window","Tür":"door",
"Reise":"trip","Fahrkarte":"ticket","Bahnhof":"train station","Flughafen":"airport","Koffer":"suitcase","Hotel":"hotel","Reservierung":"reservation","Pass":"passport","Grenze":"border","Polizei":"police",
"Meinung":"opinion","Zeitung":"newspaper","Artikel":"article","Nachrichten":"news","Umwelt":"environment","Gesellschaft":"society","Politik":"politics","Kultur":"culture","Feiertag":"holiday","Tradition":"tradition",
"Erfahrung":"experience","Fähigkeit":"ability","Vorstellung":"presentation","Vortrag":"lecture","Bewerbung":"application","Lebenslauf":"CV","Gespräch":"conversation","Team":"team","Ziel":"goal","Entscheidung":"decision",
"Unternehmen":"company","Abteilung":"department","Vertrag":"contract","Verhandlung":"negotiation","Verantwortung":"responsibility","Fortschritt":"progress","Zusammenarbeit":"collaboration","Forschung":"research","Analyse":"analysis","Ergebnis":"result",
"Ethik":"ethics","Gerechtigkeit":"justice","Freiheit":"freedom","Auswirkung":"impact","Diskussion":"discussion","Zusammenfassung":"summary","Argument":"argument","Beispiel":"example","Begriff":"term","Zitat":"quote"
};

const defaultWeekState=()=>({weight:{text:'',done:false,quizAnswers:{},rpeLog:[],formChecks:{}},german:{text:'',done:false,quizAnswers:{},worksheetScore:0},bible:{text:'',done:false,quizAnswers:{}},notes:{text:'',done:false}});
const defaultExamState=()=>({fitness:{text:'',done:false},german:{text:'',done:false},bible:{text:'',done:false},rubric:{plan:0,execution:0,reflection:0}});

function loadState(){try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw){const weeks={};for(let i=1;i<=TOTAL_WEEKS;i++)weeks[i]=defaultWeekState();const exams={};EXAM_WEEKS.forEach(w=>exams[w]=defaultExamState());return{weeks,exams,theme:'dark'};}return JSON.parse(raw);}catch(e){return{weeks:{},exams:{},theme:'dark'};}}
let state=loadState();
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));showToast('Saved');updateProgress();}
function el(tag,attrs={},children=[]){const n=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>{if(k==='class')n.className=v;else if(k==='text')n.textContent=v;else if(k.startsWith('on')&&typeof v==='function')n.addEventListener(k.substring(2),v);else n.setAttribute(k,v);});(Array.isArray(children)?children:[children]).forEach(c=>{if(typeof c==='string')n.appendChild(document.createTextNode(c));else if(c)n.appendChild(c);});return n;}
function debounce(fn,ms){let t=null;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms);};}
function showToast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1100);}
function percent(n,d){return d?Math.round(n/d*100):0;}
function updateProgress(){const tasksPerWeek=4,examTasks=3*EXAM_WEEKS.length,total=(TOTAL_WEEKS*tasksPerWeek)+examTasks;let done=0;for(let w=1;w<=TOTAL_WEEKS;w++){const wk=state.weeks[w];if(wk.weight.done)done++;if(wk.german.done)done++;if(wk.bible.done)done++;if(wk.notes.done)done++;}for(const ew of EXAM_WEEKS){const ex=state.exams[ew];if(ex.fitness.done)done++;if(ex.german.done)done++;if(ex.bible.done)done++;}const p=percent(done,total);document.getElementById('progressFill').style.width=p+'%';document.getElementById('progressText').textContent=p+'%';}

function renderOrientation(){const root=document.getElementById('orientation');root.innerHTML='';root.appendChild(el('h2',{text:'📋 Orientation & Syllabus'}));root.appendChild(el('div',{class:'small',text:'How to use online worksheets each evening.'}));const grid=el('div',{class:'grid-2'});
  grid.appendChild(el('div',{class:'section'},[el('h3',{text:'Mission'}),el('ul',{},[el('li',{text:'🏋️ Build strength safely & design programs.'}),el('li',{text:'🇩🇪 Reach conversational German (A2→B1+).'}),el('li',{text:'📖 Read, interpret, and teach scripture responsibly.'})])]));
  grid.appendChild(el('div',{class:'section'},[el('h3',{text:'Evening Flow'}),el('ul',{},[el('li',{text:'4:30–6:00 🎮 Gaming'}),el('li',{text:'6:00–7:00 🏋️ Fitness & Nutrition'}),el('li',{text:'7:00–7:30 🍽️ Break'}),el('li',{text:'7:30–8:30 🇩🇪 German'}),el('li',{text:'8:30–9:30 📖 Bible Study'})])]));
  grid.appendChild(el('div',{class:'section'},[el('h3',{text:'Completion Model'}),el('ul',{},[el('li',{text:'Weekly work & participation — 40%'}),el('li',{text:'Quizzes & worksheets — 20%'}),el('li',{text:'Quarter exams — 20%'}),el('li',{text:'Capstones — 20%'})])]));
  grid.appendChild(el('div',{class:'section'},[el('h3',{text:'Using Online Worksheets'}),el('ul',{},[el('li',{text:'Open any Week → German or Fitness → “Online Worksheet”.'}),el('li',{text:'Each item checks instantly and saves to your device.'}),el('li',{text:'Scores contribute to progress.'})])]));
  root.appendChild(grid);
}

function notesArea(week,key,ph){const id=`w${week}_${key}`,ta=el('textarea',{id,placeholder:ph});ta.value=state.weeks[week][key].text;ta.addEventListener('input',debounce(()=>{state.weeks[week][key].text=ta.value;saveState();},300));return el('div',{class:'section'},[el('label',{for:id,text:'Notes'}),ta]);}
function completionRow(week,subject){const chk=el('input',{type:'checkbox'});chk.checked=!!state.weeks[week][subject].done;chk.addEventListener('change',()=>{state.weeks[week][subject].done=chk.checked;saveState();});return el('div',{class:'section'},[el('div',{class:'kicker'},[chk,document.createTextNode(' Mark complete')])]);}

function germanWorksheet(week){
  const wrap=el('div',{class:'quiz'});const vocab=vocabForWeek(week);wrap.appendChild(el('div',{class:'small',text:'Vocab: '+vocab.join(', ')}));
  const mcq=vocab.slice(0,3);
  mcq.forEach((word,i)=>{const row=el('div',{class:'q-row'});const en=(DE_EN[word]||'(meaning)');row.appendChild(el('div',{text:`${i+1}. Choose the German for “${en}”`}));const opts=[word,...vocab.filter(w=>w!==word).slice(0,2)];for(let j=opts.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[opts[j],opts[k]]=[opts[k],opts[j]];}
    const sel=el('select',{});sel.appendChild(el('option',{value:'',text:'— select —'}));opts.forEach(o=>sel.appendChild(el('option',{value:o,text:o})));sel.addEventListener('change',()=>{const ok=sel.value===word;row.classList.toggle('correct',ok);row.classList.toggle('incorrect',!ok&&sel.value);saveState();});row.appendChild(el('div',{class:'q-actions'},[sel]));wrap.appendChild(row);});
  const q=Math.floor((week-1)/12)+1;
  const GRAMMAR={1:{name:'A1 Basics',patterns:[{p:"Conjugate 'sein' (ich) in Present",a:'bin'},{p:"Conjugate 'haben' (wir) in Present",a:'haben'},{p:"Build a sentence: Ich _____ Kaffee. (trinken)",a:'Ich trinke Kaffee.'}]},
                 2:{name:'A2 Structures',patterns:[{p:"Perfekt of 'gehen' (ich bin …)",a:'ich bin gegangen'},{p:"Dative article for 'der Arzt' (zu ____ Arzt)",a:'zum'},{p:"Word order: Morgen / ich / fahre / nach Berlin.",a:'Morgen fahre ich nach Berlin.'}]},
                 3:{name:'B1 Connectors',patterns:[{p:"Fill: Ich bleibe zu Hause, ____ es regnet. (weil/obwohl)",a:'weil'},{p:"Adjective ending: ein ____ Tag (schön)",a:'schöner'},{p:"Subordinate clause: Ich glaube, ____ er kommt.",a:'dass'}]},
                 4:{name:'B2–C1 Advanced',patterns:[{p:"Passive: Man löst das Problem → Das Problem ____ gelöst.",a:'wird'},{p:"Reported speech: Er sagt: 'Ich komme.' → Er sagt, ____ er ____.",a:'dass, kommt'},{p:"Nominalization of 'diskutieren' →",a:'die Diskussion'}]}}[q];
  wrap.appendChild(el('div',{class:'badge-mini',text:GRAMMAR.name}));
  GRAMMAR.patterns.forEach((it,i)=>{const row=el('div',{class:'q-row'});row.appendChild(el('div',{text:`${i+1+mcq.length}. ${it.p}`}));const inp=el('input',{type:'text',placeholder:'Type answer…'});const btn=el('button',{class:'btn',text:'Check'});btn.addEventListener('click',()=>{const ok=normalize(inp.value)===normalize(it.a);row.classList.toggle('correct',ok);row.classList.toggle('incorrect',!ok);saveState();});row.appendChild(el('div',{class:'q-actions'},[inp,btn,el('span',{class:'small',text:'Hint: '+it.a})]));wrap.appendChild(row);});
  wrap.appendChild(el('div',{class:'small',text:'Your worksheet saves automatically.'}));
  return wrap;
}
function normalize(s){return (s||'').toLowerCase().replace(/\s+/g,' ').trim();}

function epley1RM(weight,reps){return Math.round(weight*(1+reps/30));}
function trainingMax(oneRM){return Math.round(oneRM*0.9);}
function suggestLoads(oneRM){return {'5x5 (~80%)':Math.round(oneRM*0.80),'3x5 (~85%)':Math.round(oneRM*0.85),'3x3 (~90%)':Math.round(oneRM*0.90)};}
function macroPlan(bwLbs,goal='maintain',proteinPerLb=0.9){const calPerLb=goal==='cut'?12:goal==='gain'?16:14;const cals=Math.round(bwLbs*calPerLb);const protein=Math.round(bwLbs*proteinPerLb);const fat=Math.round(bwLbs*0.35);const carbs=Math.round((cals-(protein*4+fat*9))/4);return {cals,protein,fat,carbs};}

function fitnessWorksheet(week){
  const wrap=el('div',{class:'quiz'});
  const rm=el('div',{class:'q-row'});rm.appendChild(el('div',{text:'1RM Estimator (Epley)'}));const w=el('input',{type:'number',placeholder:'Weight',style:'width:100px'});const r=el('input',{type:'number',placeholder:'Reps',style:'width:100px'});const out=el('span',{class:'badge-mini',text:'—'});const sug=el('div',{class:'small',text:''});
  const calc=()=>{const one=epley1RM(Number(w.value||0),Number(r.value||0));if(one){out.textContent=one+' (1RM) | TM '+trainingMax(one);const loads=suggestLoads(one);sug.textContent='Suggested loads: '+Object.keys(loads).map(k=>k+': '+loads[k]).join(' • ');}};
  rm.appendChild(el('div',{class:'q-actions'},[w,r,el('button',{class:'btn',text:'Calculate',onclick:calc}),out]));rm.appendChild(sug);wrap.appendChild(rm);
  const mac=el('div',{class:'q-row'});mac.appendChild(el('div',{text:'Macro Planner (quick estimate)'}));const bw=el('input',{type:'number',placeholder:'Bodyweight (lb)',style:'width:140px'});const goal=el('select',{});['cut','maintain','gain'].forEach(g=>goal.appendChild(el('option',{value:g,text:g})));const out2=el('div',{class:'small',text:''});const calc2=()=>{const p=macroPlan(Number(bw.value||0),goal.value);out2.textContent=`Calories: ${p.cals} • Protein: ${p.protein}g • Fat: ${p.fat}g • Carbs: ${p.carbs}g`;};
  mac.appendChild(el('div',{class:'q-actions'},[bw,goal,el('button',{class:'btn',text:'Plan',onclick:calc2})]));mac.appendChild(out2);wrap.appendChild(mac);
  const form=el('div',{class:'q-row'});form.appendChild(el('div',{text:'Form Checklist'}));const checks=['Neutral spine','Braced core','Bar path close','Full foot pressure','Control tempo','Spotting safety'];const row=el('div',{class:'q-actions'});
  checks.forEach(n=>{const id=n.replace(/\s+/g,'_');const box=el('input',{type:'checkbox'});box.checked=!!state.weeks[week].weight.formChecks[id];box.addEventListener('change',()=>{state.weeks[week].weight.formChecks[id]=box.checked;saveState();});row.appendChild(el('label',{},[box,document.createTextNode(' '+n+' ')]));});form.appendChild(row);wrap.appendChild(form);
  const log=el('div',{class:'q-row'});log.appendChild(el('div',{text:'RPE Log'}));const ex=el('input',{type:'text',placeholder:'Exercise'}),load=el('input',{type:'number',placeholder:'Load',style:'width:100px'}),reps=el('input',{type:'number',placeholder:'Reps',style:'width:100px'}),rpe=el('input',{type:'number',placeholder:'RPE',style:'width:80px'});const list=el('div',{class:'small',text:''});
  const add=()=>{const item={ex:ex.value,load:Number(load.value||0),reps:Number(reps.value||0),rpe:Number(rpe.value||0)};state.weeks[week].weight.rpeLog.push(item);saveState();renderLog();};
  function renderLog(){const arr=state.weeks[week].weight.rpeLog;if(!arr.length){list.textContent='';return;}const avg=(arr.reduce((s,a)=>s+(a.rpe||0),0)/arr.length).toFixed(1);list.textContent='Entries: '+arr.length+' • Avg RPE: '+avg;}
  renderLog();log.appendChild(el('div',{class:'q-actions'},[ex,load,reps,rpe,el('button',{class:'btn',text:'Add',onclick:add})]));log.appendChild(list);wrap.appendChild(log);
  return wrap;
}

function renderWeekCard(w){
  if(!state.weeks[w]) state.weeks[w]=defaultWeekState();
  const titles=TITLES[w];const card=el('section',{class:'card'});card.appendChild(el('h2',{text:'📚 Week '+w}));
  const fit=el('div',{class:'section'});fit.appendChild(el('h3',{text:'🏋️ Weight Training & Nutrition — '+titles.weight}));fit.appendChild(el('div',{text:'Lesson: demo + coached practice; recap and assign micro‑plan.'}));fit.appendChild(el('label',{text:'Online Worksheet'}));fit.appendChild(fitnessWorksheet(w));fit.appendChild(notesArea(w,'weight','Coaching cues, PRs, meal notes…'));fit.appendChild(completionRow(w,'weight'));card.appendChild(fit);
  const de=el('div',{class:'section'});de.appendChild(el('h3',{text:'🇩🇪 German — '+titles.german}));de.appendChild(el('div',{class:'small',text:'Goal: 10 words + target grammar practice'}));de.appendChild(el('label',{text:'Online Worksheet'}));de.appendChild(germanWorksheet(w));de.appendChild(notesArea(w,'german','Vocab list, sentences, corrections…'));de.appendChild(completionRow(w,'german'));card.appendChild(de);
  const bs=el('div',{class:'section'});bs.appendChild(el('h3',{text:'📖 Bible Study — '+titles.bible}));bs.appendChild(notesArea(w,'bible','Key verses, cross‑refs, applications…'));bs.appendChild(completionRow(w,'bible'));card.appendChild(bs);
  card.appendChild(notesArea(w,'notes','Anything else for this week…'));return card;
}
function renderWeeks(){const root=document.getElementById('weeks');root.innerHTML='';for(let w=1;w<=TOTAL_WEEKS;w++){root.appendChild(renderWeekCard(w));if(EXAM_WEEKS.includes(w)) root.appendChild(renderExamCard(w));}}
function renderExamCard(w){if(!state.exams[w]) state.exams[w]=defaultExamState();const c=el('section',{class:'card'});c.appendChild(el('h2',{text:`📘 End of Quarter Exam — Week ${w}`}));c.appendChild(examSection(w,'fitness','🏋️ Fitness & Nutrition','12‑week plan or case study; include deloads and nutrition overview.'));c.appendChild(examSection(w,'german','🇩🇪 German','5‑minute oral + 1–2 page essay with quarter grammar.'));c.appendChild(examSection(w,'bible','📖 Bible','10–30 minute lesson + 1–2 page paper with references.'));return c;
  function examSection(week,key,title,desc){const sec=el('div',{class:'section'});sec.appendChild(el('h3',{text:title}));sec.appendChild(el('div',{text:desc}));const id=`exam${week}_${key}`,ta=el('textarea',{id,placeholder:'Type your submission/outline…'});ta.value=state.exams[week][key].text;ta.addEventListener('input',debounce(()=>{state.exams[week][key].text=ta.value;saveState();},300));const chk=el('input',{type:'checkbox'});chk.checked=!!state.exams[week][key].done;chk.addEventListener('change',()=>{state.exams[week][key].done=chk.checked;saveState();});sec.appendChild(ta);sec.appendChild(el('div',{class:'kicker'},[chk,document.createTextNode(' Mark complete')]));return sec;}
}

document.querySelectorAll('.tab').forEach(btn=>{btn.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const id=btn.dataset.tab;document.getElementById('orientation').classList.toggle('hidden',id!=='orientation');document.getElementById('weeks').classList.toggle('hidden',id!=='weeks');document.getElementById('resources').classList.toggle('hidden',id!=='resources');window.scrollTo({top:0,behavior:'smooth'});});});
document.getElementById('exportBtn').addEventListener('click',()=>{const data=JSON.stringify(state,null,2);const url=URL.createObjectURL(new Blob([data],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='class-in-my-phone-backup.json';a.click();URL.revokeObjectURL(url);});
document.getElementById('importInput').addEventListener('change',(e)=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{state=JSON.parse(r.result);saveState();renderAll();}catch(err){alert('Import failed.');}};r.readAsText(f);});
document.getElementById('printBtn').addEventListener('click',()=>window.print());
document.getElementById('resetBtn').addEventListener('click',()=>{if(confirm('Reset all data?')){localStorage.removeItem(STORAGE_KEY);state=loadState();renderAll();}});
document.getElementById('modeBtn').addEventListener('click',()=>{state.theme=(state.theme==='dark'?'light':'dark');saveState();applyTheme();});
let deferredPrompt=null;window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault();deferredPrompt=e;});document.getElementById('installBtn').addEventListener('click',async()=>{if(/iphone|ipad|ipod/i.test(navigator.userAgent)){alert('On iPhone: Share → “Add to Home Screen”.');return;} if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;}});
function applyTheme(){document.body.style.background=state.theme==='dark'?'var(--bg)':'#fff';}
function renderResources(){const root=document.getElementById('resources');root.innerHTML='';root.appendChild(el('h2',{text:'📚 Resources'}));root.appendChild(el('div',{class:'section'},[el('h3',{text:'German Worksheet Tips'}),el('ul',{},[el('li',{text:'Say answers aloud before typing; practice pronunciation.'}),el('li',{text:'Build your own Anki deck with the 10 weekly words.'}),el('li',{text:'Write one small paragraph each week using the new grammar.'})])]));
  root.appendChild(el('div',{class:'section'},[el('h3',{text:'Fitness Worksheet Tips'}),el('ul',{},[el('li',{text:'Use RPE log to keep effort in the 6–9 range for main lifts.'}),el('li',{text:'Recalculate 1RM every 4–6 weeks.'}),el('li',{text:'Adjust macros when weekly weight changes >1%.'})])]));
}
function renderAll(){renderOrientation();renderWeeks();renderResources();applyTheme();updateProgress();}
renderAll();
