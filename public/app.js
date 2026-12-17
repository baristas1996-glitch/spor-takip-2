(()=>{'use strict';
const $=s=>document.querySelector(s),uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now()+Math.random(),today=()=>new Date().toISOString().slice(0,10),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const EXERCISE_CATEGORIES=['Omuz','Biceps','Triceps','Göğüs','Sırt','Bacak','Karın'];
const APP_ICONS={
 workout:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="dumbbellFill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8ff3e8"/><stop offset="1" stop-color="#13aa9f"/></linearGradient></defs><g transform="rotate(-24 24 24)" stroke="#078e87" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M14 24h20" stroke-width="5"/><rect x="4" y="15" width="8" height="18" rx="4" fill="url(#dumbbellFill)"/><rect x="12" y="10" width="8" height="28" rx="4" fill="#23c5b8"/><rect x="28" y="10" width="8" height="28" rx="4" fill="#23c5b8"/><rect x="36" y="15" width="8" height="18" rx="4" fill="url(#dumbbellFill)"/></g></svg>',
 programs:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="8" width="32" height="37" rx="7" fill="#dff8f4" stroke="currentColor" stroke-width="3.4"/><path d="M17 8V6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" fill="#8ce7dc" stroke="currentColor" stroke-width="3.2"/><path d="m14 20 3 3 5-6m3 4h9m-20 9 3 3 5-6m3 4h9" fill="none" stroke="#079b91" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 calendar:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="9" width="38" height="34" rx="7" fill="#dff7f3" stroke="currentColor" stroke-width="3.5"/><path d="M14 5v9M34 5v9M6 18h36" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M15 26h5m8 0h5M15 34h5m8 0h5" stroke="#079b91" stroke-width="3.2" stroke-linecap="round"/></svg>',
 history:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#dff7f3" stroke="currentColor" stroke-width="3.8"/><circle cx="24" cy="24" r="14" fill="#f7fffd" opacity=".75"/><path d="M24 12v13l9 6" fill="none" stroke="#078f87" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="24" r="2.8" fill="#16b9ad"/></svg>',
 progress:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="29" width="9" height="14" rx="4" fill="#a5eee5" stroke="currentColor" stroke-width="2.4"/><rect x="19" y="21" width="9" height="22" rx="4" fill="#54d5c8" stroke="currentColor" stroke-width="2.4"/><rect x="33" y="11" width="9" height="32" rx="4" fill="#16b5aa" stroke="currentColor" stroke-width="2.4"/><path d="m6 20 12-9 10 3L42 3m-9 0h9v9" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', compare:'<svg class="app-icon-svg compare-icon" viewBox="0 0 48 48" aria-hidden="true"><rect x="3.5" y="8" width="16" height="32" rx="4" fill="#dff8f4" stroke="currentColor" stroke-width="2.8"/><rect x="28.5" y="8" width="16" height="32" rx="4" fill="#c8f2ec" stroke="currentColor" stroke-width="2.8"/><path d="M8 16h7M8 22h7M8 28h7M33 16h7M33 22h7M33 28h7" stroke="#078f87" stroke-width="2.2" stroke-linecap="round"/><path d="M17 5h14l-4-4m4 4-4 4M31 43H17l4-4m-4 4 4 4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',

 home:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><path d="m4 22 20-17 20 17v19a3 3 0 0 1-3 3H29V29H19v15H7a3 3 0 0 1-3-3Z" fill="#c9f4ed" stroke="currentColor" stroke-width="3.8" stroke-linejoin="round"/><path d="M19 44V29h10v15" fill="#16b9ad" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/><path d="m10 18 14-12 14 12" fill="none" stroke="#16b9ad" stroke-width="2.4" stroke-linecap="round"/></svg>',
 layers:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><path d="m24 4 20 10-20 11L4 14 24 4Z" fill="#c9f1ec" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><path d="m5 23 19 10 19-10M5 32l19 11 19-11" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 clock:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#dff7f3" stroke="currentColor" stroke-width="3.8"/><circle cx="24" cy="24" r="14" fill="#ffffff"/><path d="M24 12v13l9 6" fill="none" stroke="#078f87" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="24" r="2.8" fill="#16b9ad"/></svg>',
 stopwatch:'<svg class="app-icon-svg stopwatch-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="27" r="17" fill="#e1f8f4" stroke="#079f91" stroke-width="3.8"/><path d="M19 5h10M24 5v5M36 13l4-4" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M24 16v11l8 5" fill="none" stroke="#078f87" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 scale:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="7" width="38" height="37" rx="9" fill="#dff7f3" stroke="currentColor" stroke-width="3.5"/><rect x="11" y="13" width="26" height="17" rx="7" fill="#f8fffd" stroke="#13a99f" stroke-width="2.6"/><path d="M24 16v7m0 0 5-4" fill="none" stroke="#078f87" stroke-width="3.2" stroke-linecap="round"/><path d="M15 36h18" stroke="#13a99f" stroke-width="2.8" stroke-linecap="round"/></svg>',
 volume:'<svg class="app-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><path d="M17 12V9a7 7 0 0 1 14 0v3" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><rect x="8" y="12" width="32" height="33" rx="9" fill="#d8f6f1" stroke="currentColor" stroke-width="3.5"/><g fill="none" stroke="#067c76" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v9m0-4 7-5m-7 5 7 4"/><path d="M33 22.5c-1.1-1.1-2.4-1.6-4-1.6-3.1 0-5.2 2.1-5.2 5.2s2.1 5.2 5.2 5.2c1.6 0 3-.5 4-1.6v-3.1h-3.6"/></g></svg>'
};
const appIcon=(name)=>APP_ICONS[name]||'';
const categoryOptions=(selected='')=>`<option value="">Kategori seç</option>${EXERCISE_CATEGORIES.map(c=>`<option value="${c}" ${selected===c?'selected':''}>${c}</option>`).join('')}`;
const DEFAULT_EXERCISES=['Bench Press','Incline Dumbbell Press','Chest Fly','Shoulder Press','Lateral Raise','Lat Pulldown','Seated Row','Barbell Row','Biceps Curl','Hammer Curl','Triceps Pushdown','Squat','Leg Press','Leg Curl','Calf Raise','Plank'];
const cleanExercises=(items=[])=>{const byName=new Map();(Array.isArray(items)?items:[]).forEach(e=>{const name=String(e?.name||'').trim(),key=name.toLocaleLowerCase('tr');if(!name)return;const old=byName.get(key);byName.set(key,old?{...e,...old,...Object.fromEntries(Object.entries(e).filter(([k,v])=>v!==''&&v!=null)),name:old.name||name}:{...e,name})});return [...byName.values()]};
const ensureRequestedExercises=items=>cleanExercises(items);
const seed=()=>({exercises:[],programs:[],workouts:[],weights:[],deletedExerciseIds:[],deletedProgramIds:[]});
const ADJUSTABLE_EXERCISES=['Chest Supported Seated Row','Leg Curl','Leg Extension','Preacher Dumbbell Curl','Calf Raise'];
const isDeadHang=name=>String(name||'').trim().toLocaleLowerCase('tr')==='dead hang';
const isTimeBasedExercise=name=>/(dead\s*hang|plank|wall\s*sit|hollow\s*hold|l[- ]?sit|static\s*hold|isometric\s*hold)/i.test(String(name||''));
const exerciseSetsComplete=e=>Array.isArray(e?.sets)&&e.sets.length>0&&e.sets.every(s=>Number(s?.reps)>0&&Number(s?.kg)>0);
let completionClock=Date.now();
const nextCompletionTime=()=>{const stored=[...state.workouts.flatMap(w=>(w.exercises||[]).map(e=>Number(e.completedAt)||0)),...(draft?.exercises||[]).map(e=>Number(e.completedAt)||0)];completionClock=Math.max(Date.now(),completionClock+1,...stored.map(t=>t+1));return completionClock};
const hasAdjustments=name=>ADJUSTABLE_EXERCISES.some(x=>x.toLocaleLowerCase('tr')===String(name||'').trim().toLocaleLowerCase('tr'));
const adjustmentFields=(e)=>`${e.seatSetting?`Koltuk: ${esc(e.seatSetting)}`:''}${e.seatSetting&&e.footSetting?' · ':''}${e.footSetting?`Ayak: ${esc(e.footSetting)}`:''}`;
let state=seed(),tab='home',draft=null,homeMessage='',homeMessageType='info',token=localStorage.getItem('st2_token')||'',username=localStorage.getItem('st2_user')||'',expandedExerciseIds=new Set(),homeCalendarSelected=today();
function load(){try{let x=JSON.parse(localStorage.getItem('st2_state')||'null');if(x){const deleted=Array.isArray(x.deletedExerciseIds)?x.deletedExerciseIds:[],deletedPrograms=Array.isArray(x.deletedProgramIds)?x.deletedProgramIds:[];state={...seed(),...x,deletedExerciseIds:deleted,deletedProgramIds:deletedPrograms,exercises:ensureRequestedExercises(x.exercises).filter(e=>!deleted.includes(e.id)),programs:(Array.isArray(x.programs)?x.programs:[]).filter(p=>!deletedPrograms.includes(p.id))}}}catch{}}
const DRAFT_STORAGE_KEY='st2_workout_draft_v1';
function persistDraft(){if(!draft)return;try{localStorage.setItem(DRAFT_STORAGE_KEY,JSON.stringify({...draft,_savedAt:Date.now()}))}catch(e){console.warn('Antrenman taslağı yerel olarak saklanamadı:',e)}}
function restoreDraft(){try{const raw=localStorage.getItem(DRAFT_STORAGE_KEY);if(!raw)return;const saved=JSON.parse(raw);if(saved&&typeof saved==='object'&&Array.isArray(saved.exercises)){delete saved._savedAt;draft=saved}}catch(e){console.warn('Antrenman taslağı okunamadı:',e)}}
function clearDraft(){try{localStorage.removeItem(DRAFT_STORAGE_KEY)}catch(e){console.warn('Antrenman taslağı temizlenemedi:',e)}}
let syncTimer=null,syncBusy=false;
function save(){if(!token)return;localStorage.setItem('st2_state',JSON.stringify(state));clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncUp(false).catch(e=>toast('Bulut kaydı başarısız: '+e.message)),700)}
async function syncUp(show=true){if(!token)throw Error('Önce bulut hesabına giriş yap');if(syncBusy)throw Error('Eşitleme sürüyor, biraz sonra tekrar dene');syncBusy=true;try{await api('/api/state',{method:'PUT',body:JSON.stringify({state})});let check=await api('/api/state');if(!check.state)throw Error('Sunucu kaydı doğrulayamadı');localStorage.setItem('st2_state',JSON.stringify(state));if(show)toast('Bulut kaydı doğrulandı ✓')}finally{syncBusy=false}}

function toast(t){if(/silindi|kaydedildi|güncellendi|bulut kaydı doğrulandı/i.test(String(t)))return;let x=$('#toast');if(!x)return;x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),2200)}
async function api(path,opt={}){let h={'Content-Type':'application/json',...(opt.headers||{})};if(token)h.Authorization='Bearer '+token;const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);try{let r=await fetch(path,{...opt,headers:h,signal:controller.signal}),d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||d.message||'Sunucu hatası '+r.status);return d}catch(e){if(e.name==='AbortError')throw Error('Sunucu yanıt vermedi. İnternet bağlantını kontrol edip tekrar dene.');throw e}finally{clearTimeout(timeout)}}
function mergeCloud(c){let old=state,base=seed(),merge=(a,b)=>[...new Map([...(a||[]),...(b||[])].map(x=>[x.id||JSON.stringify(x),x])).values()],deleted=[...new Set([...(old.deletedExerciseIds||[]),...(c.deletedExerciseIds||[])])],deletedPrograms=[...new Set([...(old.deletedProgramIds||[]),...(c.deletedProgramIds||[])])];state={...base,...c,deletedExerciseIds:deleted,deletedProgramIds:deletedPrograms,exercises:ensureRequestedExercises(merge(old.exercises,c.exercises)).filter(e=>!deleted.includes(e.id)),programs:merge(old.programs,c.programs).filter(p=>!deletedPrograms.includes(p.id)),workouts:merge(old.workouts,c.workouts),weights:merge(old.weights,c.weights)}}
async function syncDown(){let r=await api('/api/state');if(r.state)mergeCloud(r.state);localStorage.setItem('st2_state',JSON.stringify(state));render()}
function date(d){return new Date(d+'T12:00:00').toLocaleDateString('tr-TR')}
function sets(w){return(Array.isArray(w?.exercises)?w.exercises:[]).reduce((n,e)=>n+(Array.isArray(e?.sets)?e.sets.length:0),0)}
function volume(w){return(Array.isArray(w?.exercises)?w.exercises:[]).reduce((n,e)=>n+(isTimeBasedExercise(e?.name)?0:(Array.isArray(e?.sets)?e.sets:[]).reduce((m,s)=>m+(+s?.reps||0)*(+s?.kg||0),0)),0)}
function durationText(seconds){const n=Math.max(0,Math.floor(Number(seconds)||0)),h=Math.floor(n/3600),m=Math.floor((n%3600)/60),sec=n%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`}
function workoutDurationText(w){const raw=Number(w?.durationSeconds)>0?Number(w.durationSeconds):(Number(w?.startedAt)>0&&Number(w?.finishedAt)>Number(w.startedAt)?(Number(w.finishedAt)-Number(w.startedAt))/1000:Number(w?.duration)>0?Number(w.duration):0);if(!(raw>0))return '—';const sec=Math.floor(raw),h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),r=sec%60;return h?`${h} sa ${m} dk`:m?`${m} dk`:`${r} sn`} 
function workoutEndSummaryHtml(w){
 const validSets=(w.exercises||[]).reduce((n,e)=>n+(e.sets||[]).filter(s=>(+s.reps||0)>0||(+s.kg||0)>0).length,0);
 const fullSets=(w.exercises||[]).reduce((n,e)=>n+(e.sets||[]).filter(s=>(+s.reps||0)>0&&(+s.kg||0)>0).length,0);
 const exCount=(w.exercises||[]).filter(e=>(e.sets||[]).some(s=>(+s.reps||0)>0||(+s.kg||0)>0)).length;
 const sameProgram=x=>x.id!==w.id&&(w.programId?x.programId===w.programId:x.name===w.name);
 const prev=[...state.workouts].filter(sameProgram).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(Number(b.finishedAt)||0)-(Number(a.finishedAt)||0))[0];
 const currentVol=volume(w),prevVol=prev?volume(prev):null;
 const pct=(cur,old)=>old>0?Math.round((cur-old)/old*100):null;
 const fmtPct=n=>n===null?'':`${n>0?'+':''}${n}%`;
 const trend=prev&&prevVol>0?`${currentVol>prevVol?'▲':currentVol<prevVol?'▼':'＝'} ${fmtPct(pct(currentVol,prevVol))} hacim (önceki aynı program)`:'';
 const tips=[];
 if(!prev)tips.push('Bu program için karşılaştırılabilir önceki kayıt bulunamadı. Bir sonraki aynı program antrenmanında set, tekrar ve ağırlık değişimleri hesaplanacak.');
 else if(fullSets<validSets)tips.push('Bazı setlerde tekrar veya ağırlık eksik. Bu setlerin gelişim oranı güvenilir biçimde hesaplanamadı.');
 const normName=n=>String(n||'').trim().toLocaleLowerCase('tr-TR').replace(/\s+/g,' ');
 const exerciseRows=(w.exercises||[]).filter(e=>(e.sets||[]).some(s=>(+s.reps||0)>0||(+s.kg||0)>0)).map(e=>{
   const currentSets=(e.sets||[]).filter(s=>(+s.reps||0)>0||(+s.kg||0)>0);
   const oldEx=prev?.exercises?.find(x=>normName(x.name)===normName(e.name));
   const oldSets=(oldEx?.sets||[]).filter(s=>(+s.reps||0)>0||(+s.kg||0)>0);
   const curVol=currentSets.reduce((n,s)=>n+(+s.reps||0)*(+s.kg||0),0);
   const oldVol=oldSets.reduce((n,s)=>n+(+s.reps||0)*(+s.kg||0),0);
   const volChange=oldEx&&oldVol>0?pct(curVol,oldVol):null;
   const details=currentSets.map((s,i)=>{
     const old=oldSets[i];
     if(!old)return `<div class="end-summary-set"><b>Set ${i+1}</b><span>${(+s.kg||0)} kg × ${(+s.reps||0)} tekrar</span><em class="neutral">Önceki set yok</em></div>`;
     const kgChange=pct(+s.kg||0,+old.kg||0),repChange=pct(+s.reps||0,+old.reps||0);
     const kgText=(+old.kg||0)!==(+s.kg||0)?`Ağırlık ${old.kg||0} → ${s.kg||0} kg (${fmtPct(kgChange)})`:`Ağırlık ${s.kg||0} kg (sabit)`;
     const repText=(+old.reps||0)!==(+s.reps||0)?`Tekrar ${old.reps||0} → ${s.reps||0} (${fmtPct(repChange)})`:`Tekrar ${s.reps||0} (sabit)`;
     const classes=(kgChange>0||repChange>0)?'positive':(kgChange<0||repChange<0)?'negative':'neutral';
     return `<div class="end-summary-set"><b>Set ${i+1}</b><span>${kgText}; ${repText}</span><em class="${classes}">${classes==='positive'?'İlerleme':classes==='negative'?'Düşüş':'Değişmedi'}</em></div>`;
   }).join('');
   let tip='';
   if(prev&&oldEx){
     const repGains=currentSets.reduce((n,s,i)=>n+((+s.reps||0)>(+oldSets[i]?.reps||0)?1:0),0);
     const kgGains=currentSets.reduce((n,s,i)=>n+((+s.kg||0)>(+oldSets[i]?.kg||0)?1:0),0);
     const declines=currentSets.reduce((n,s,i)=>n+((+s.reps||0)<(+oldSets[i]?.reps||0)||(+s.kg||0)<(+oldSets[i]?.kg||0)?1:0),0);
     if(kgGains>0)tip=`${e.name}: ${kgGains} sette ağırlık artışı var. Formu koruyup bu yükte tekrar kalitesini izle.`;
     else if(repGains>0)tip=`${e.name}: ${repGains} sette tekrar artışı var. Mevcut ağırlıkla bu tekrarları tutarlı hale getir; hedef aralığının üst ucuna ulaştıysan küçük yük artışını değerlendir.`;
     else if(declines>0)tip=`${e.name}: ${declines} sette performans düşüşü görünüyor. Tek bir seans üzerinden karar verme; sonraki kayıtta trendi kontrol et.`;
     else tip=`${e.name}: setlerde ağırlık ve tekrarlar önceki kayıtla aynı. İlerleme için teknik ve tekrar kalitesini koruyarak takip et.`;
   }
   return `<div class="end-summary-exercise"><div class="end-summary-ex"><b>${esc(e.name)}</b><span>${currentSets.length} set · ${Math.round(curVol).toLocaleString('tr-TR')} kg hacim${volChange!==null?` · ${fmtPct(volChange)} hacim`:''}</span></div>${details}${tip?`<p class="end-summary-personal-tip">${esc(tip)}</p>`:''}</div>`;
 }).join('');
 const summaryTitle=prev?'Önceki aynı program antrenmanıyla karşılaştırma':'Hareket özeti';
 return `<div class="end-summary"><div class="end-summary-head"><div class="end-summary-mark">✓</div><h2>Antrenman gün sonu özeti</h2><p>${esc(w.name||'Antrenman')} · ${date(w.date)}</p></div><div class="end-summary-stats"><div><small>Süre</small><b>${workoutDurationText(w)}</b></div><div><small>Hareket</small><b>${exCount}</b></div><div><small>Set</small><b>${validSets}</b></div><div><small>Toplam hacim</small><b>${Math.round(currentVol).toLocaleString('tr-TR')} kg</b></div></div>${trend?`<div class="end-summary-trend"><b>Önceki kayıtla:</b> ${trend}</div>`:''}<h3>${summaryTitle}</h3>${exerciseRows||'<p>Kaydedilen set verisi bulunamadı.</p>'}${tips.length?`<h3>Veriye dayalı notlar</h3><ul>${tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}<p class="end-summary-note">Değişim oranları aynı programın önceki kaydıyla set/set kıyaslanır. Öneriler kayıtlı verilere dayanır; teknik, yorgunluk ve toparlanma durumunu da gözet.</p><button class="wide" id="endSummaryClose">Tamam</button></div>`;
}

function page(t,s='',icon='✦',cls=''){return `<section class="page ${cls}"><div class="page-heading"><span class="page-icon">${icon}</span><div><h1>${t}</h1><p class="sub">${s}</p></div></div>`}
function stat(t,v,icon='✦',note=''){return `<div class="card stat"><span class="stat-icon">${icon}</span><div><small>${t}</small><strong>${v}</strong>${note?`<em>${note}</em>`:''}</div></div>`}
function miniCalendarHtml(){
 const selected=new Date((homeCalendarSelected||today())+'T12:00:00');
 const month=new Date(selected.getFullYear(),selected.getMonth(),1);
 const monthLabel=month.toLocaleDateString('tr-TR',{month:'long',year:'numeric'});
 const mondayOffset=(selected.getDay()+6)%7;
 const weekStart=new Date(selected);weekStart.setDate(selected.getDate()-mondayOffset);
 const recordsByDay=new Map();(state.workouts||[]).forEach(w=>{const key=String(w.date||'').slice(0,10);if(key)recordsByDay.set(key,(recordsByDay.get(key)||0)+1)});
 const weekdays=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
 const days=Array.from({length:7},(_,i)=>{const d=new Date(weekStart);d.setDate(weekStart.getDate()+i);const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,count=recordsByDay.get(key)||0;return `<button type="button" class="home-mini-day ${key===homeCalendarSelected?'selected':''} ${count?'has-workout':''}" data-home-cal-day="${key}" aria-label="${date(key)}${count?`, ${count} antrenman`:''}"><small>${weekdays[i]}</small><b>${d.getDate()}</b>${count?`<i>${Array.from({length:Math.min(count,4)},()=>'<span></span>').join('')}</i>`:'<i class="no-dot"></i>'}</button>`}).join('');
 return `<section class="card home-mini-calendar" aria-label="Antrenman takvimi"><div class="home-mini-calendar-head"><button type="button" class="home-calendar-open-icon" data-home-calendar-open aria-label="Antrenman takvimini aç" title="Antrenman takvimini aç"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18M8 14h2m4 0h2m-8 3h2"/></svg></button><button type="button" data-home-cal-month="-1" aria-label="Önceki ay">‹</button><strong>${monthLabel}</strong><button type="button" data-home-cal-month="1" aria-label="Sonraki ay">›</button></div><div class="home-mini-calendar-days">${days}</div></section>`;
}
function home(){
 if(!draft)draft={id:uid(),name:'Serbest antrenman',date:today(),programId:'',exercises:[]};
 const ordered=[...state.workouts].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(Number(b.finishedAt)||0)-(Number(a.finishedAt)||0));
 const last=ordered[0]||null;
 const currentWeight=state.weights.length?state.weights.slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))).at(-1).kg+' kg':'—';
 const dumbbell=appIcon('workout');
 const homeIcon=appIcon('home');
 return `<section class="page home-page">
 <div class="home-intro"><span class="home-intro-icon">${homeIcon}</span><div><h1>Ana Sayfa</h1><p>Antrenman özetin ve gelişim durumun.</p></div></div>
 <div class="home-metrics home-metrics-calendar">${miniCalendarHtml()}<div class="home-metric home-weight-metric"><span class="home-metric-icon">${appIcon('scale')}</span><div class="home-metric-copy"><small>Vücut Ağırlığı</small><strong>${currentWeight}</strong></div></div></div>
 <section class="card home-latest"><div class="home-section-title"><span class="home-section-icon">${appIcon('clock')}</span><div><h2>Son Antrenman</h2>${last?`<small class="latest-date">${date(last.date)}</small>${last.name?`<small class="latest-program">${esc(last.name)}</small>`:''}`:'<small>Henüz antrenman kaydı yok.</small>'}</div>${last?`<button type="button" class="home-open-latest" data-a="last-workout" data-id="${last.id}" aria-label="Son antrenmanı görüntüle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:''}</div>
 ${last?`<div class="home-latest-stats"><div><span class="home-latest-label"><span class="home-inline-icon">${dumbbell}</span>Hareket</span><b>${(last.exercises||[]).length}</b></div><i></i><div><span class="home-latest-label"><span class="home-inline-icon">${appIcon('layers')}</span>Set</span><b>${sets(last)}</b></div><i></i><div><span class="home-latest-label"><span class="home-inline-icon">${appIcon('volume')}</span>Hacim</span><b>${Math.round(volume(last)).toLocaleString('tr-TR')} kg</b></div><i></i><div><span class="home-latest-label"><span class="home-inline-icon">${appIcon('stopwatch')}</span>Süre</span><b>${workoutDurationText(last)}</b></div></div>`:'<div class="empty">İlk antrenmanını kaydettiğinde özetin burada görünecek.</div>'}
 </section>
 <section class="card home-workout-controls"><div class="home-workout-field"><span class="home-workout-icon">${appIcon('programs')}</span><div><label for="programSelect">Program seçin</label><select id="programSelect"><option value="">-</option>${state.programs.map(p=>`<option value="${p.id}" ${draft?.programId===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div></div><div class="home-workout-divider"></div><div class="home-workout-field"><span class="home-workout-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18M8 14h2m4 0h2m-8 3h2"/></svg></span><div><label for="wdate">Tarih</label><input id="wdate" type="date" value="${draft?.date||today()}"></div></div></section>${draft?.programId&&state.programs.some(p=>p.id===draft.programId)?workoutBuilder():''}
 </section>`
}
function start(p=null,useGivenOrder=false){
 let programExercises=[...(p?.exercises||[])];
 if(p&&!useGivenOrder){
  const previous=[...state.workouts].map((w,i)=>({...w,_saveOrder:i})).filter(w=>w.programId===p.id||(!w.programId&&w.name===p.name)).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(Number(b.finishedAt)||0)-(Number(a.finishedAt)||0)||b._saveOrder-a._saveOrder)[0];
  if(previous?.exercises?.length){
   const sequence=previous.exercises.map((e,i)=>({...e,_i:i})).sort((a,b)=>{
    const at=Number(a.completedAt)||0,bt=Number(b.completedAt)||0;
    if(at&&bt&&at!==bt)return at-bt;
    if(at&&!bt)return -1;if(bt&&!at)return 1;
    return a._i-b._i;
   }).map(e=>e.name);
   const rank=new Map(sequence.map((name,i)=>[String(name).toLocaleLowerCase('tr'),i]));
   programExercises.sort((a,b)=>{const ai=rank.get(String(a.name).toLocaleLowerCase('tr')),bi=rank.get(String(b.name).toLocaleLowerCase('tr'));return (ai??Number.MAX_SAFE_INTEGER)-(bi??Number.MAX_SAFE_INTEGER)});
  }
 }
 draft={id:uid(),name:p?.name||'Serbest antrenman',date:today(),programId:p?.id||'',exercises:programExercises.map(e=>{let lib=state.exercises.find(x=>x.name.toLocaleLowerCase('tr')===String(e.name).toLocaleLowerCase('tr'));const {completedAt,...exercise}=e;return {...exercise,seatSetting:lib?.seatSetting||e.seatSetting||'',footSetting:lib?.footSetting||e.footSetting||'',id:uid(),sets:(e.sets||[]).map(s=>({...s,id:uid(),reps:0,kg:0,done:false}))}})};persistDraft();tab='programs';render()
}
function lastExerciseSummary(name){let found=[...state.workouts].filter(w=>(w.exercises||[]).some(e=>e.name===name)).sort((a,b)=>b.date.localeCompare(a.date))[0];if(!found)return '<small>Henüz kayıt yok</small>';let ex=found.exercises.find(e=>e.name===name);let lines=(ex.sets||[]).map(s=>`<div>${isDeadHang(name)?`${s.reps||0} sn × ${s.kg||0} kg`:`${s.reps||0} tekrar × ${s.kg||0} kg`}</div>`).join('');return `<div class="last-date">Son antrenman: ${date(found.date)}</div><div class="last-sets">${lines}</div>`}
function exerciseGlyph(name){let n=String(name||'').toLowerCase(),p='';if(n.includes('row'))p='<path d="M5 18h14M7 18l2-7 4-3 4 3 1 7M4 8h5M15 8h5M7 5v5m10-5v5"/>';else if(n.includes('curl'))p='<path d="M5 18 18 5M4 14l6 6M14 4l6 6M8 10l6 6"/>';else if(n.includes('squat')||n.includes('leg'))p='<circle cx="12" cy="5" r="2"/><path d="m10 8-2 5 4 2 3-4m-7 1-3 5m7-2 4 5m-7-5-2 5"/>';else if(n.includes('pulldown')||n.includes('pull'))p='<path d="M5 5v4m14-4v4M5 9h14M12 9v5m-4-1 4 4 4-4M7 19h10"/>';else if(n.includes('hang'))p='<path d="M4 5h16M7 5v3m10-3v3M12 8v11m-4-4 4 4 4-4"/>';else if(n.includes('press'))p='<path d="M4 7h16M7 7v5m10-5v5M12 12v7m-4-3 4 4 4-4"/>';else p='<path d="M4 12h16M7 8v8m10-8v8M4 10v4m16-4v4"/>';return `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`}
function workoutBuilder(){
 const categoryOf=e=>state.exercises.find(x=>x.name===e.name)?.category||'Kategorisiz';
 const ordered=[...(draft?.exercises||[])];
 const categoryCounts={};
 return `<div class="workout-builder"><div class="section-toolbar train-toolbar"><div><h2>Hareketler</h2><p class="muted">Seçtiğin programın hareketlerini düzenle veya yeni hareket ekle.</p></div><button class="secondary" data-a="add-ex">＋ Hareket ekle</button></div>${ordered.map(e=>{let dead=isDeadHang(e.name),settings=hasAdjustments(e.name)?adjustmentFields(e):'',last=[...state.workouts].filter(w=>(w.exercises||[]).some(x=>x.name===e.name)).sort((a,b)=>b.date.localeCompare(a.date))[0],lastEx=last?.exercises.find(x=>x.name===e.name),cat=categoryOf(e);const catNo=categoryCounts[cat]=(categoryCounts[cat]||0)+1,complete=exerciseSetsComplete(e),partial=!complete&&(e.sets||[]).some(s=>Number(s?.reps)>0||Number(s?.kg)>0);return `<article class="card exercise-card ${complete?'is-complete':''} ${partial?'is-partial':''} ${expandedExerciseIds.has(e.id)?'':'is-collapsed'}" data-ex="${e.id}" data-manual-open="${expandedExerciseIds.has(e.id)?'1':'0'}"><div class="exercise-left"><div class="exercise-icon exercise-category-label ${complete?'is-complete':''} ${partial?'is-partial':''}">${catNo}. ${esc(cat)}</div><div class="exercise-info"><b>${esc(e.name)}</b></div><div class="last-date exercise-last-date">${last?`<span class="last-date-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6v6l4 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span> Son antrenman: ${date(last.date)}`:'Henüz kayıt yok'}</div>${(last||(settings))?`<div class="exercise-history-chips">${last?`<div class="last-sets">${(lastEx?.sets||[]).slice(-3).map(x=>`<span class="last-set-chip">${dead?`${x.reps||0} sn × ${x.kg||0} kg`:`${x.reps||0} tekrar × ${x.kg||0} kg`}</span>`).join('')}</div>`:''}${settings?`<div class="machine-settings-display">⚙ ${settings}</div>`:''}</div>`:''}</div><div class="exercise-actions"><button class="secondary small exercise-toggle" data-a="show-ex" data-id="${e.id}">Göster</button><button class="danger exercise-delete" data-a="remove-ex" data-id="${e.id}">Sil</button></div><div class="exercise-entry"><div class="exercise-table-head"><span>Set</span><span>${dead?'Süre (sn)':'Tekrar'}</span><span>Ağırlık (kg)</span></div>${e.sets.map((s,i)=>`<div class="set" data-set="${s.id}"><span>${i+1}</span><input type="number" min="0" inputmode="decimal" data-f="reps" value="${s.reps||''}" placeholder="0" aria-label="${dead?'Süre saniye':'Tekrar'}"><input type="number" min="0" step=".5" inputmode="decimal" data-f="kg" value="${s.kg||''}" placeholder="0" aria-label="Ağırlık kg"></div>`).join('')}<button class="secondary small add-set-button" data-a="add-set" data-id="${e.id}">＋ Set ekle</button></div></article>`}).join('')||'<div class="card empty">Hareket ekle ile başlayabilirsin.</div>'}<button class="wide save-workout" data-a="finish" ${draft?.exercises.length?'':'disabled'}>✓ Antrenmanı kaydet</button></div>`
}
function programs(){const sorted=state.exercises.slice().sort((a,b)=>String(a.category||'').localeCompare(String(b.category||''),'tr')||a.name.localeCompare(b.name,'tr'));return page('Programlar','Egzersiz programlarını oluştur, düzenle ve kullan.',appIcon('programs'),'programs-page')+`<div class="section-toolbar"><div><h2>Programlarım</h2><p class="muted">Antrenman planlarını tek dokunuşla başlat.</p></div><button data-a="new-program">＋ Program oluştur</button></div><div class="program-list">${state.programs.map(p=>`<article class="card program-row"><span class="program-mark">${appIcon('programs')}</span><div class="program-info"><b>${esc(p.name)}</b><small>${p.exercises.length} hareket · ${p.exercises.reduce((n,e)=>n+(e.sets||[]).length,0)} set</small><p>${p.exercises.slice(0,3).map(e=>esc(e.name)).join(' · ')}</p></div><div class="program-actions"><button class="secondary small" data-a="edit-program" data-id="${p.id}">Düzenle</button><button class="danger small" data-a="del-program" data-id="${p.id}">Sil</button></div></article>`).join('')||'<div class="card empty">Henüz program oluşturmadın.</div>'}</div><div class="card library-panel"><div class="card-title"><div><h2>Egzersiz Kütüphanem</h2><small>Hareket isimlerini kendin yönet ve kas grubuna göre sınıflandır</small></div><span class="round-icon">＋</span></div><div class="inline-add library-add"><input id="newExerciseName" maxlength="60" placeholder="Yeni egzersiz adı"><select id="newExerciseCategory">${categoryOptions()}</select><button data-a="add-library-ex">Ekle</button></div><div class="exercise-library">${EXERCISE_CATEGORIES.map(cat=>{const items=sorted.filter(e=>e.category===cat).sort((a,b)=>a.name.localeCompare(b.name,'tr'));return items.length?`<details class="library-group"><summary><span>${cat}</span><small>${items.length} egzersiz</small></summary><div class="library-group-items">${items.map(e=>`<div class="item library-exercise"><div class="row"><span>${esc(e.name)}</span><button class="danger small" data-a="delete-library-ex" data-id="${e.id}">Sil</button></div><div class="library-category"><label>Kas grubu</label><select data-library-category data-id="${e.id}">${categoryOptions(e.category||'')}</select></div>${hasAdjustments(e.name)?`<div class="library-settings"><div class="field"><label>Koltuk ayarı</label><input type="text" data-library-setting="seatSetting" data-id="${e.id}" value="${esc(e.seatSetting||'')}"></div><div class="field"><label>Ayak ayarı</label><input type="text" data-library-setting="footSetting" data-id="${e.id}" value="${esc(e.footSetting||'')}"></div></div>`:''}</div>`).join('')}</div></details>`:''}).join('')||'<div class="empty">Henüz egzersiz yok.</div>'}</div></div></section>`}
function history(){
 let ws=[...state.workouts].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(Number(b.finishedAt)||0)-(Number(a.finishedAt)||0));
 const workoutEntry=w=>{const exercises=Array.isArray(w.exercises)?w.exercises:[];const duration=workoutDurationText(w);const metricIcon={set:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5"/></svg>',movement:appIcon('workout'),volume:appIcon('volume'),time:appIcon('stopwatch')};return `<details class="history-entry"><summary><div class="history-entry-heading"><span class="history-date">${date(w.date)}</span><div class="history-program"><b>${esc(w.name||'Serbest antrenman')}</b></div><span class="chevron" aria-hidden="true">⌄</span></div><div class="history-entry-metrics"><div><span>${metricIcon.movement}Hareket</span><b>${exercises.length}</b></div><div><span>${metricIcon.set}Set</span><b>${sets(w)}</b></div><div><span>${metricIcon.volume}Hacim</span><b>${volume(w).toLocaleString('tr-TR')} kg</b></div><div><span>${metricIcon.time}Süre</span><b>${duration}</b></div></div></summary><div class="history-detail">${exercises.map((e,i)=>({...e,_originalIndex:i,_completed:exerciseSetsComplete(e)||!!e.completedAt})).sort((a,b)=>{if(a._completed!==b._completed)return a._completed?-1:1;if(a._completed&&b._completed){const at=Number(a.completedAt)||0,bt=Number(b.completedAt)||0;if(at!==bt){if(at&&bt)return at-bt;if(at)return -1;if(bt)return 1}}return a._originalIndex-b._originalIndex}).map((e,i,arr)=>`<div class="history-movement"><b>${e._completed?`<span class="history-movement-number">${arr.slice(0,i+1).filter(x=>x._completed).length}.</span>`:''} ${esc(e.name)}</b><span>${(Array.isArray(e.sets)?e.sets:[]).map((s,j)=>`${j+1}. set: ${isDeadHang(e.name)?`${s?.reps||0} sn`:`${s?.reps||0} tekrar`} × ${s?.kg||0} kg`).join(' · ')}</span></div>`).join('')}<div class="row history-actions"><button class="secondary small" data-a="edit-workout" data-id="${w.id}">Düzenle</button><button class="secondary small" data-a="repeat" data-id="${w.id}">Tekrar başlat</button><button class="danger small" data-a="del-workout" data-id="${w.id}">Sil</button></div></div></details>`};
 const allWeights=[...state.weights].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const weightRow=x=>`<div class="item row weight-history-row"><div><b>${esc(x.kg)} kg</b><small>${date(x.date)}</small></div><button class="danger small" data-a="del-weight" data-id="${x.id}">Sil</button></div>`;
 return page('Geçmiş','Antrenman ve vücut ağırlığı kayıtlarını görüntüle ve düzenle.',appIcon('history'),'history-page')+
 `<div class="card history-table-card"><h2 class="history-section-title">Antrenman geçmişi</h2><small class="history-count">${ws.length} antrenman kaydı</small>${ws.slice(0,3).map(workoutEntry).join('')||'<div class="empty">Henüz antrenman kaydı yok.</div>'}${ws.length>3?`<details class="history-more"><summary><span class="more-open">Tümünü göster</span><span class="more-close">Daha az göster</span></summary>${ws.slice(3).map(workoutEntry).join('')}</details>`:''}</div>`+
 `<div class="card history-weight-card"><div class="card-title"><div><h2>Vücut ağırlığı geçmişi</h2><small>${allWeights.length} ölçüm kaydı</small></div><button data-a="add-weight">＋ Ağırlık ekle</button></div>${allWeights.slice(0,3).map(weightRow).join('')||'<div class="empty">Henüz kilo kaydı yok.</div>'}${allWeights.length>3?`<details class="history-more"><summary><span class="more-open">Tümünü göster</span><span class="more-close">Daha az göster</span></summary>${allWeights.slice(3).map(weightRow).join('')}</details>`:''}</div></section>`;
}
function durationGraphHtml(programId){
 if(!programId)return '<div class="empty duration-select-prompt">Grafiği görmek için önce bir program seç.</div>';
 const program=state.programs.find(p=>p.id===programId);
 if(!program)return '<div class="empty duration-select-prompt">Grafiği görmek için önce bir program seç.</div>';
 const points=(state.workouts||[]).filter(w=>(w.programId===program.id||(!w.programId&&w.name===program.name))&&w.durationSeconds!=null&&Number.isFinite(Number(w.durationSeconds))).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))||(Number(a.finishedAt)||0)-(Number(b.finishedAt)||0)).slice(-7).map(w=>({d:w.date,v:Math.max(0,Math.floor(Number(w.durationSeconds)||0))}));
 return points.length?chart(points,'saat:dakika:saniye',`Antrenman süresi ${program.name}`,durationText):'<div class="empty">Bu program için henüz süre kaydı yok.</div>';
}
function comparisonWorkouts(programId){
 const program=state.programs.find(p=>String(p.id)===String(programId));
 if(!program)return [];
 const matches=(state.workouts||[]).filter(w=>String(w.programId||'')===String(program.id)||(!w.programId&&String(w.name||'')===String(program.name)));
 const byDate=new Map();
 matches.forEach(w=>{const key=String(w.date||'');if(!key)return;const old=byDate.get(key);if(!old||(Number(w.finishedAt)||0)>(Number(old.finishedAt)||0))byDate.set(key,w)});
 return [...byDate.entries()].sort((a,b)=>b[0].localeCompare(a[0])).map(([date,workout])=>({date,workout}));
}
function comparisonProgramOptions(selected=''){
 return `<option value="">Program seçin</option>${(state.programs||[]).map(p=>`<option value="${esc(p.id)}" ${String(p.id)===String(selected)?'selected':''}>${esc(p.name)}</option>`).join('')}`;
}
function comparisonDateOptions(programId,selected='',excludedDate=''){
 const dates=comparisonWorkouts(programId).filter(x=>!excludedDate||x.date!==excludedDate);
 return `<option value="">Tarih seçin</option>${dates.map(x=>`<option value="${esc(x.date)}" ${x.date===selected?'selected':''}>${date(x.date)}</option>`).join('')}`;
}
function comparisonSideHtml(side){
 return `<div class="program-compare-side"><div class="program-compare-side-title"><span class="compare-workout-icon">${appIcon('workout')}</span>${side==='a'?'1. Antrenman':'2. Antrenman'}</div><label for="compareProgram${side}"><span class="compare-field-icon">${appIcon('programs')}</span> Program</label><select id="compareProgram${side}">${comparisonProgramOptions()}</select><label for="compareDate${side}"><span class="compare-field-icon">${appIcon('calendar')}</span> Tarih</label><select id="compareDate${side}" disabled><option value="">Önce program seçin</option></select></div>`;
}
function comparisonExerciseSummary(exercise){
 const rows=Array.isArray(exercise?.sets)?exercise.sets:[];
 return {sets:rows.map((s,i)=>({number:i+1,reps:Number(s?.reps)||0,kg:Number(s?.kg)||0})),timeBased:isTimeBasedExercise(exercise?.name)};
}
function comparisonChange(a,b){
 if(!a||!b)return '<span class="compare-neutral">—</span>';
 const count=Math.max(a.sets.length,b.sets.length),parts=[];
 for(let i=0;i<count;i++){
  const x=a.sets[i],y=b.sets[i],label=`${i+1}. Set:`;
  if(!x||!y){parts.push(`<span class="compare-change-set ${y?'has-increase':'has-decrease'}"><b>${label}</b><strong class="${y?'compare-up':'compare-down'}">${y?'↑ Set eklendi':'↓ Set çıkarıldı'}</strong></span>`);continue;}
  const changes=[];
  if(x.reps!==y.reps){const d=y.reps-x.reps;changes.push(`<strong class="${d>0?'compare-up':'compare-down'}">${d>0?'↑':'↓'} ${Math.abs(d)} ${a.timeBased||b.timeBased?'sn':'tekrar'}</strong>`)}
  if(!a.timeBased&&!b.timeBased&&x.kg!==y.kg){const d=y.kg-x.kg;changes.push(`<strong class="${d>0?'compare-up':'compare-down'}">${d>0?'↑':'↓'} ${Math.abs(d)} kg</strong>`)}
  if(changes.length){const hasUp=changes.some(x=>x.includes("compare-up")),hasDown=changes.some(x=>x.includes("compare-down"));const tone=hasUp&&hasDown?"has-mixed":hasUp?"has-increase":"has-decrease";parts.push(`<span class="compare-change-set ${tone}"> <b>${label}</b> ${changes.join('<i aria-hidden="true">·</i>')}</span>`)}
  else parts.push(`<span class="compare-change-set no-change"><b>${label}</b><strong class="compare-neutral">= Değişiklik yok</strong></span>`);
 }
 return parts.length?parts.join(''):'<span class="compare-neutral">= Değişiklik yok</span>';
}
function comparisonResultHtml(workoutA,workoutB,programNameA,programNameB){
 if(!workoutA||!workoutB)return '<div class="empty">İki program ve tarih seçip Karşılaştır butonuna bas.</div>';
 const mapA=new Map((workoutA.exercises||[]).map(e=>[String(e.name||'').trim().toLocaleLowerCase('tr'),e]));
 const mapB=new Map((workoutB.exercises||[]).map(e=>[String(e.name||'').trim().toLocaleLowerCase('tr'),e]));
 const keys=[...new Set([...mapA.keys(),...mapB.keys()])];
 const setLines=(exercise)=>{
  if(!exercise)return '<span class="compare-missing">—</span>';
  const summary=comparisonExerciseSummary(exercise);
  if(!summary.sets.length)return '<span class="compare-missing">Set kaydı yok</span>';
  return `<div class="compare-set-list">${summary.sets.map(s=>`<div class="compare-set-line"><b class="compare-set-number">${s.number}. Set</b><span>${s.reps||'—'} ${summary.timeBased?'sn':'tekrar'}</span><span>${summary.timeBased||!s.kg?'—':`${s.kg} kg`}</span></div>`).join('')}</div>`;
 };
 const rows=keys.map(k=>{
  const a=mapA.get(k),b=mapB.get(k),sa=a?comparisonExerciseSummary(a):null,sb=b?comparisonExerciseSummary(b):null;
  const olderIsA=String(workoutA.date||'')<=String(workoutB.date||'');
  const olderSummary=olderIsA?sa:sb,newerSummary=olderIsA?sb:sa;
  return `<tbody class="compare-exercise-card"><tr class="compare-exercise-row"><th scope="row">${esc(a?.name||b?.name||'Hareket')}</th><td>${setLines(a)}</td><td>${setLines(b)}</td></tr><tr class="compare-delta-row"><td colspan="3"><div class="compare-delta"><b class="compare-delta-label">Değişim:</b>${comparisonChange(olderSummary,newerSummary)}</div></td></tr></tbody>`;
 }).join('');
 const nameA=programNameA||workoutA.name||'Program';
 const nameB=programNameB||workoutB.name||'Program';
 return `<div class="program-compare-result"><h3>${appIcon('compare')} Program Karşılaştırması</h3><div class="program-compare-programs"><span><b>1. Program:</b> ${esc(nameA)} <small>(${date(workoutA.date)})</small></span><i aria-hidden="true">|</i><span><b>2. Program:</b> ${esc(nameB)} <small>(${date(workoutB.date)})</small></span></div><div class="program-compare-table-wrap"><table class="program-compare-table"><colgroup><col class="compare-col-exercise"><col class="compare-col-date"><col class="compare-col-date"></colgroup><thead><tr><th>Hareket</th><th>${appIcon('calendar')} ${date(workoutA.date)}</th><th>${appIcon('calendar')} ${date(workoutB.date)}</th></tr></thead>${rows||'<tbody><tr><td colspan="3" class="compare-empty">Bu antrenmanlarda hareket kaydı yok.</td></tr></tbody>'}</table></div></div>`;
}
function bindProgramComparison(){
 const programA=$('#comparePrograma'),programB=$('#compareProgramb'),dateA=$('#compareDatea'),dateB=$('#compareDateb'),button=$('#compareWorkoutsButton'),result=$('#compareWorkoutsResult');
 if(!programA||!programB||!dateA||!dateB||!button||!result)return;
 const refresh=(side)=>{
  const program=side==='a'?programA:programB,select=side==='a'?dateA:dateB,other=side==='a'?dateB:dateA;
  const previous=select.value;
  select.innerHTML=comparisonDateOptions(program.value,previous,other.value);
  select.disabled=!program.value;
  if(previous&&!Array.from(select.options).some(o=>o.value===previous))select.value='';
 };
 const refreshBoth=()=>{refresh('a');refresh('b')};
 programA.onchange=()=>refreshBoth();programB.onchange=()=>refreshBoth();
 dateA.onchange=()=>refresh('b');dateB.onchange=()=>refresh('a');
 button.onclick=()=>{
  if(dateA.value&&dateB.value&&dateA.value===dateB.value){result.innerHTML='<div class="empty">Karşılaştırmak için farklı tarihler seçmelisin.</div>';return;}
  const a=comparisonWorkouts(programA.value).find(x=>x.date===dateA.value)?.workout;
  const b=comparisonWorkouts(programB.value).find(x=>x.date===dateB.value)?.workout;
  if(!a||!b){result.innerHTML='<div class="empty">Lütfen iki tarafta da program ve farklı tarihler seç.</div>';return;}
  const nameA=state.programs.find(p=>String(p.id)===String(programA.value))?.name||a.name||'Program';
  const nameB=state.programs.find(p=>String(p.id)===String(programB.value))?.name||b.name||'Program';
  result.innerHTML=comparisonResultHtml(a,b,nameA,nameB);
 };
}

function progress(){
 const workouts=Array.isArray(state.workouts)?state.workouts:[];
 const weights=Array.isArray(state.weights)?state.weights:[];
 const best={};
 workouts.forEach(w=>{
  (Array.isArray(w.exercises)?w.exercises:[]).forEach(e=>{
   const name=String(e.name||'').trim();
   if(!name)return;
   (Array.isArray(e.sets)?e.sets:[]).forEach(s=>{
    const kg=Number(s.kg)||0,reps=Number(s.reps)||0,timeBased=isTimeBasedExercise(name);
    const candidate={kg,reps,date:w.date,timeBased};
    const old=best[name];
    if(!old||(timeBased?reps>old.reps:(kg>old.kg||(kg===old.kg&&reps>old.reps))))best[name]=candidate;
   });
  });
 });
 const categoryFor=name=>{
  const lib=state.exercises.find(x=>String(x.name||'').trim().toLocaleLowerCase('tr')===String(name||'').trim().toLocaleLowerCase('tr'));
  const category=String(lib?.category||'').trim();
  return category||'Diğer';
 };
 const groupedBest=new Map();
 Object.entries(best).forEach(([name,x])=>{
  const category=categoryFor(name);
  if(!groupedBest.has(category))groupedBest.set(category,[]);
  groupedBest.get(category).push({name,...x});
 });
 const categoryOrder=[...EXERCISE_CATEGORIES,'Diğer'];
 const bestHtml=[...groupedBest.entries()]
  .sort((a,b)=>{
   const ai=categoryOrder.indexOf(a[0]),bi=categoryOrder.indexOf(b[0]);
   return (ai<0?999:ai)-(bi<0?999:bi)||a[0].localeCompare(b[0],'tr');
  })
  .map(([category,items])=>`<section class="best-value-category"><h3 class="best-value-category-title">${esc(category)}</h3><div class="best-value-category-items">${items.sort((a,b)=>a.name.localeCompare(b.name,'tr')).map(x=>`<div class="best-value-item"><div class="best-value-copy"><b>${esc(x.name)}</b><small>${x.timeBased?'':`${x.reps} tekrar · `}${date(x.date)}</small></div><strong>${x.timeBased?`${x.reps} sn`:`${x.kg} kg`}</strong></div>`).join('')}</div></section>`).join('');
 const all=weights.slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
 const weightPoints=all.slice(-7).map(x=>({d:x.date,v:Number(x.kg)||0}));
 const weightGraph=weightPoints.length?chart(weightPoints,'kg','Vücut ağırlığı'):'<div class="empty">İlk ölçümünü ekleyerek grafiğini oluştur.</div>';
 return page('Gelişim','Hareket bazında performansını takip et.',appIcon('progress'),'progress-page')+
 `<div class="card progress-filter"><div class="field"><label>Hareket seçin</label><select id="repSelect"><option value="">Hareket seç</option>${[...new Set(workouts.flatMap(w=>(w.exercises||[]).map(e=>e.name).filter(Boolean)))].sort((a,b)=>a.localeCompare(b,'tr')).map(n=>`<option>${esc(n)}</option>`).join('')}</select></div><div class="field"><label>Görüntüle</label><div class="metric-switch"><button class="active" data-metric="reps">Tekrar</button><button data-metric="kg">Ağırlık</button><button data-metric="volume">Hacim</button></div></div></div>
 <section class="card progress-chart-card"><div class="card-title"><div><h2 id="progressTitle">Gelişim Grafiği</h2><small id="progressSubtitle">Son 7 antrenman kaydı</small></div></div><div id="repResult" class="empty">Bir hareket seçerek grafiğini görüntüle.</div></section>
 <section class="card progress-duration-section"><div class="card-title"><div><h2>Antrenman Süresi</h2><small>Son 7 antrenman süresi kaydı</small></div></div><div class="field duration-program-filter"><label for="durationProgramSelect">Program seçin</label><select id="durationProgramSelect"><option value="">Program seçin</option>${state.programs.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select></div><div id="durationGraph">${durationGraphHtml('')}</div></section>
 <section class="card program-comparison-card program-compare-card"><div class="card-title"><div><h2>Program Karşılaştırma</h2><small>Farklı tarihlerdeki antrenmanlarını karşılaştır.</small></div></div><div class="program-compare-controls">${comparisonSideHtml('a')}${comparisonSideHtml('b')}</div><button type="button" class="program-compare-button" id="compareWorkoutsButton">Karşılaştır</button><div id="compareWorkoutsResult" class="program-compare-output"><div class="empty">İki program ve tarih seçip Karşılaştır butonuna bas.</div></div></section>
 <section class="card progress-weight-section"><div class="card-title"><div><h2>Vücut Ağırlığı</h2><small>Son 7 ölçüm kaydı</small></div></div>${weightGraph}</section>
 <section class="card progress-summary"><h2>En İyi Değerler</h2><div class="best-value-list">${bestHtml||'<div class="empty">Kayıt eklendikçe burada görünecek.</div>'}</div></section></section>`;
}
function weightPage(){let all=[...state.weights].sort((a,b)=>b.date.localeCompare(a.date)),last=all[0];return page('Vücut Ağırlığı','Ölçümlerini kaydet ve zaman içindeki değişimi izle.',appIcon('scale'),'weight-page')+`<div class="weight-overview"><div class="card weight-current"><small>Son ölçüm</small><strong>${last?last.kg+' kg':'—'}</strong><span>${last?date(last.date):'Henüz kayıt yok'}</span></div><div class="card weight-actions"><h2>Yeni ölçüm</h2><button data-a="add-weight">＋ Ağırlık ekle</button></div></div><div class="card"><div class="card-title"><div><h2>Ağırlık Gelişimi</h2><small>Son 15 kayıt</small></div></div>${all.length?chart(all.slice().reverse().slice(-15).map(x=>({d:x.date,v:+x.kg}))):'<div class="empty">Grafik için ilk ölçümünü ekle.</div>'}</div><div class="card weight-history"><div class="card-title"><div><h2>Ölçüm Geçmişi</h2><small>${all.length} kayıt</small></div></div>${all.map(x=>`<div class="item row"><div><b>${x.kg} kg</b><small>${date(x.date)}</small></div><button class="danger small" data-a="del-weight" data-id="${x.id}">Sil</button></div>`).join('')||'<div class="empty">Henüz vücut ağırlığı kaydı yok.</div>'}</div></section>`}
function settings(){return page('Hesap & Bulut','Hesap, bulut ve uygulama ayarlarını yönet.','☁','settings-page')+`<div class="settings-layout"><aside class="card settings-menu"><div class="settings-menu-item active">⚙ Genel</div><div class="settings-menu-item">☁ Bulut Hesabı</div><div class="settings-menu-item">▤ Veri Yönetimi</div><div class="settings-menu-item">◉ Uygulama</div></aside><div class="settings-content"><div class="card"><h2>Genel Ayarlar</h2><div class="setting-line"><div><b>Birim Sistemi</b><small>Ağırlık değerleri</small></div><select id="unitSetting"><option>Kilogram (kg)</option><option>Pound (lb)</option></select></div><div class="setting-line"><div><b>Varsayılan Set Sayısı</b><small>Yeni hareketlerde</small></div><strong>2 set</strong></div><div class="setting-line"><div><b>Görünüm</b><small>Açık çalışma alanı</small></div><span class="setting-pill">Açık tema</span></div></div><div class="card"><div class="card-title"><h2>Bulut Hesabı</h2><span class="cloud-state ${token?'online':''}">${token?'● Eşitleniyor':'● Bağlı değil'}</span></div><p>${token?'Bağlı kullanıcı: '+esc(username):'Verilerini cihazlar arasında eşitlemek için hesabına giriş yap.'}</p><div class="row"><button data-a="account">${token?'Hesabı yönet':'Giriş yap / Kayıt ol'}</button>${token?'<button class="secondary" data-a="sync-now">↻ Şimdi eşitle</button>':''}</div></div><div class="card"><h2>Veri Yönetimi</h2><p class="muted">Antrenmanların, programların ve ölçümlerin mevcut cihaz kaydında ve giriş yaptığında bulut hesabında saklanır.</p><button class="secondary" data-a="sync-now">☁ Verileri eşitle</button></div></div></div></section>`}
function axisDate(d){let p=String(d||'').split('-');return p.length===3?`${p[2]}.${p[1]}`:String(d||'')}
function graphFrame(points,key){
 const vals=points.map(p=>Number(p[key])||0),min=Math.min(...vals),max=Math.max(...vals);
 const pad=min===max?Math.max(1,Math.abs(min)*.05):Math.max((max-min)*.16,.5);
 const lo=Math.max(0,min-pad),hi=max+pad,left=34,right=354,top=28,bottom=174;
 const x=i=>left+i*(right-left)/Math.max(1,points.length-1),y=v=>bottom-(v-lo)/Math.max(.0001,hi-lo)*(bottom-top);
 const grid=[...new Set(vals)].map(v=>`<line x1="${left}" y1="${y(v)}" x2="${right}" y2="${y(v)}" class="grid-line"/>`).join('');
 return {x,y,left,right,top,bottom,grid};
}
function chart(points,unit='kg',aria='Vücut ağırlığı',valueFormatter=null){
 points=(Array.isArray(points)?points:[]).filter(p=>Number.isFinite(Number(p?.v))).slice(-7);
 if(!points.length)return '';
 const g=graphFrame(points,'v'),line=points.map((p,i)=>`${g.x(i)},${g.y(+p.v)}`).join(' '),area=`${g.x(0)},${g.bottom} ${line} ${g.x(points.length-1)},${g.bottom}`;
 return `<div class="chart-wrap progress-graph-wrap"><svg class="chart chart-axis progress-data-chart" viewBox="0 0 370 224" role="img" aria-label="${esc(aria)} grafiği; son 7 kayıt"><defs><linearGradient id="${aria==='Vücut ağırlığı'?'bodyWeight':'movement'}AreaGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#20c8b5" stop-opacity=".48"/><stop offset="100%" stop-color="#20c8b5" stop-opacity=".12"/></linearGradient></defs><text x="4" y="13" class="axis-title">${esc(unit)}</text>${g.grid}<line x1="${g.left}" y1="${g.top}" x2="${g.left}" y2="${g.bottom}" class="axis-line"/><line x1="${g.left}" y1="${g.bottom}" x2="${g.right}" y2="${g.bottom}" class="axis-line"/><polygon points="${area}" class="movement-area-fill" style="fill:url(#${aria==='Vücut ağırlığı'?'bodyWeight':'movement'}AreaGradient)"/><polyline points="${line}" class="kg-line"/>${points.map((p,i)=>`<circle cx="${g.x(i)}" cy="${g.y(+p.v)}" r="3.6" class="kg-dot"/><text x="${g.x(i)}" y="${Math.max(17,g.y(+p.v)-9)}" class="point-label" text-anchor="middle">${esc(valueFormatter?valueFormatter(p.v):Number(p.v).toLocaleString('tr-TR',{maximumFractionDigits:1}))}</text><text x="${g.x(i)}" y="195" class="date-label" text-anchor="middle">${axisDate(p.d)}</text>`).join('')}</svg></div>`;
}
function movementChart(points,unit='kg'){
 points=(Array.isArray(points)?points:[]).slice(-7);
 if(!points.length)return 'Bu hareket için kayıt bulunamadı.';
 return chart(points,unit,'Hareket gelişimi');
}
function resetPageScroll(){window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;const mainEl=document.querySelector('main');if(mainEl)mainEl.scrollTop=0;const viewEl=document.querySelector('#view');if(viewEl)viewEl.scrollTop=0}
function updateNavigationIcons(){
 const map={home:'home',train:'workout',programs:'programs',history:'clock',progress:'progress'};
 document.querySelectorAll('nav [data-tab],.mobile-tabs [data-tab]').forEach(button=>{
  const key=map[button.dataset.tab];if(!key)return;
  const holder=button.querySelector('.nav-icon')||button.querySelector('span');
  if(holder)holder.innerHTML=appIcon(key);
 });
 document.querySelectorAll('.brand-symbol,.mobile-brand-icon').forEach(brand=>{
  brand.innerHTML=appIcon('workout');
 });
}
function render(){const views={home,programs,history,progress,weight:weightPage,settings};const view=views[tab]||home;$('#view').innerHTML=token?view():`<section class="page auth-locked"><div class="card auth-lock-card"><div class="auth-lock-icon">☁</div><h1>Bulut hesabına giriş yap</h1><p class="sub">Antrenmanlarını, programlarını, egzersizlerini ve ölçümlerini görmek veya kullanmak için bulut hesabına giriş yapmalısın.</p><button type="button" id="gateLogin">Giriş yap / Kayıt ol</button><p class="muted">Hesabına giriş yapmadığında kişisel verilerin bu ekranda gösterilmez.</p></div></section>`;document.querySelectorAll('nav [data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));const accountBtn=$('#account');if(accountBtn){accountBtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21c.5-4.3 3.2-6.5 8-6.5s7.5 2.2 8 6.5" fill="currentColor"/></svg>';accountBtn.setAttribute('aria-label',token?'Bulut hesabı: '+username:'Bulut hesabı');}const title=({'home':'Ana Sayfa','programs':'Programlar','history':'Geçmiş','progress':'Gelişim','weight':'Vücut Ağırlığı','settings':'Hesap & Bulut'})[tab]||'Ana Sayfa';$('#topPageTitle').textContent=title;$('#cloudStatus').innerHTML=token?'<svg class="cloud-pill-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 18.5h11a4 4 0 0 0 .4-8A6.5 6.5 0 0 0 5.3 9.4a4.6 4.6 0 0 0 1.2 9.1Z"/></svg><span class="cloud-pill-text">Bulut: Eşitlendi</span><span class="cloud-pill-check" aria-label="Eşitlendi">✓</span>':'<svg class="cloud-pill-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 18.5h11a4 4 0 0 0 .4-8A6.5 6.5 0 0 0 5.3 9.4a4.6 4.6 0 0 0 1.2 9.1Z"/></svg><span class="cloud-pill-text">Bulut: Bağlı değil</span>';$('#sidebarCloud').textContent=token?'Eşitlendi':'Bağlı değil';$('#sidebarUsername').textContent=token?username:'Misafir';document.querySelectorAll('.mobile-tabs [data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));updateNavigationIcons();bind()}
let restTimerInterval=null,restTimerEndAt=0,restTimerStartTimeout=null;
function closeRestTimer(){
 if(restTimerStartTimeout){clearTimeout(restTimerStartTimeout);restTimerStartTimeout=null;}
 if(restTimerInterval){clearInterval(restTimerInterval);restTimerInterval=null;}
 const overlay=$('#restTimerOverlay');if(overlay)overlay.remove();restTimerEndAt=0;
}
function queueRestTimer(){
 if(restTimerStartTimeout)clearTimeout(restTimerStartTimeout);
 restTimerStartTimeout=setTimeout(()=>{restTimerStartTimeout=null;startRestTimer();},3000);
}
function startRestTimer(){
 if($('#restTimerOverlay'))return;
 const overlay=document.createElement('div');overlay.id='restTimerOverlay';overlay.className='rest-timer-backdrop';
 overlay.innerHTML=`<section class="rest-timer-dialog" role="dialog" aria-modal="true" aria-labelledby="restTimerTitle"><h2 id="restTimerTitle">Set Arası<br>Dinlenme Süresi</h2><div class="rest-timer-ring" id="restTimerRing"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="rest-timer-track" cx="100" cy="100" r="86" pathLength="100"></circle><circle class="rest-timer-progress" id="restTimerProgress" cx="100" cy="100" r="86" pathLength="100"></circle></svg><strong id="restTimerValue">01:30</strong></div><button type="button" class="rest-timer-close" id="restTimerClose">Kapat</button></section>`;
 document.body.appendChild(overlay);
 $('#restTimerClose').onclick=closeRestTimer;
 restTimerEndAt=Date.now()+90000;
 const update=()=>{
  const remaining=Math.max(0,Math.ceil((restTimerEndAt-Date.now())/1000));
  const value=$('#restTimerValue'),ring=$('#restTimerRing'),progress=$('#restTimerProgress');
  if(!value||!ring||!progress){closeRestTimer();return;}
  value.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`;
  progress.style.strokeDashoffset=String((90-remaining)/90*100);
  ring.classList.toggle('is-warning',remaining<=5);
  if(remaining===0){clearInterval(restTimerInterval);restTimerInterval=null;ring.classList.add('is-finished');const overlay=$('#restTimerOverlay');if(overlay)overlay.classList.add('is-finished');try{if('vibrate' in navigator)navigator.vibrate([180,90,180]);}catch(_){}try{const AudioCtx=window.AudioContext||window.webkitAudioContext;if(AudioCtx){const ctx=new AudioCtx();[0,0.22,0.44].forEach((delay)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=880;gain.gain.setValueAtTime(0.0001,ctx.currentTime+delay);gain.gain.exponentialRampToValueAtTime(0.12,ctx.currentTime+delay+0.02);gain.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+delay+0.16);osc.connect(gain);gain.connect(ctx.destination);osc.start(ctx.currentTime+delay);osc.stop(ctx.currentTime+delay+0.18)});setTimeout(()=>ctx.close().catch(()=>{}),1000)}}catch(_){}}
 };
 update();restTimerInterval=setInterval(update,200);
}
function bind(){const gateLogin=$('#gateLogin');if(gateLogin)gateLogin.onclick=account;document.querySelectorAll('[data-home-calendar-open]').forEach(b=>b.onclick=()=>workoutCalendarModal(new Date((homeCalendarSelected||today())+'T12:00:00'),homeCalendarSelected||today()));document.querySelectorAll('[data-home-cal-month]').forEach(b=>b.onclick=()=>{const current=new Date((homeCalendarSelected||today())+'T12:00:00'),day=current.getDate();const d=new Date(current.getFullYear(),current.getMonth()+Number(b.dataset.homeCalMonth),1);const clamped=Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate());d.setDate(clamped);homeCalendarSelected=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;render()});document.querySelectorAll('[data-home-cal-day]').forEach(b=>b.onclick=()=>{homeCalendarSelected=b.dataset.homeCalDay;workoutCalendarModal(new Date(homeCalendarSelected+'T12:00:00'),homeCalendarSelected)});document.querySelectorAll('#view [data-a]').forEach(b=>{b.onclick=e=>{if(b.dataset.a==='last-workout'){e.preventDefault();e.stopPropagation();lastWorkoutModal(b.dataset.id);return;}act(b.dataset.a,b.dataset.id)}});document.querySelectorAll('#view [data-a="workout-calendar"]').forEach(b=>b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act('workout-calendar')}});document.querySelectorAll('#view [data-tab-jump]').forEach(b=>b.onclick=()=>{tab=b.dataset.tabJump;if(tab==='train'){tab='programs';if(!draft){draft={id:uid(),name:'Serbest antrenman',date:today(),programId:'',exercises:[]};render()}else render()}else render();requestAnimationFrame(resetPageScroll)});let newEx=$('#newExerciseName');if(newEx)newEx.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();act('add-library-ex')}};let ps=$('#programSelect');if(ps)ps.onchange=()=>{start(state.programs.find(p=>p.id===ps.value)||null);tab='home';render()};if($('#wdate'))$('#wdate').onchange=e=>{draft.date=e.target.value;persistDraft()};document.querySelectorAll('.set input').forEach(i=>{i.placeholder='0';i.onfocus=()=>{i.placeholder=''};i.onblur=()=>{if(i.value==='')i.placeholder='0'};i.oninput=()=>{let row=i.closest('.set'),ex=draft.exercises.find(e=>e.id===row.closest('[data-ex]').dataset.ex),ss=ex.sets.find(s=>s.id===row.dataset.set);const wasSetComplete=Number(ss.reps)>0&&Number(ss.kg)>0;ss[i.dataset.f]=i.value===''?0:(+i.value||0);const isSetComplete=Number(ss.reps)>0&&Number(ss.kg)>0;if(!draft.startedAt&&Number(ss.reps)>0||!draft.startedAt&&Number(ss.kg)>0){draft.startedAt=Date.now()}if(!wasSetComplete&&isSetComplete){const setIndex=ex.sets.findIndex(s=>s.id===ss.id);if(setIndex>=0&&setIndex<ex.sets.length-1)queueRestTimer()}let card=row.closest('.exercise-card'),complete=exerciseSetsComplete(ex),partial=!complete&&(ex.sets||[]).some(s=>Number(s?.reps)>0||Number(s?.kg)>0);card.dataset.autoReady=complete?'1':'0';card.querySelector('.exercise-category-label')?.classList.toggle('is-complete',complete);card.querySelector('.exercise-category-label')?.classList.toggle('is-partial',partial);card.classList.toggle('is-complete',complete);card.classList.toggle('is-partial',partial);if(complete&&!ex.completedAt)ex.completedAt=nextCompletionTime();if(!complete)delete ex.completedAt;persistDraft()}});document.querySelectorAll('.exercise-card').forEach(card=>{card.addEventListener('focusout',e=>{if(card.dataset.autoReady==='1'&&!card.contains(e.relatedTarget)){card.classList.add('is-collapsed');card.dataset.manualOpen='0';expandedExerciseIds.delete(card.dataset.ex)}})});if(!document.documentElement.dataset.exerciseOutsideClose){document.addEventListener('click',e=>{document.querySelectorAll('.exercise-card[data-manual-open="1"][data-auto-ready="1"]').forEach(card=>{if(!card.contains(e.target)){card.classList.add('is-collapsed');card.dataset.manualOpen='0';expandedExerciseIds.delete(card.dataset.ex)}})});document.documentElement.dataset.exerciseOutsideClose='1'};document.querySelectorAll('[data-library-category]').forEach(i=>i.onchange=()=>{let ex=state.exercises.find(e=>e.id===i.dataset.id);if(ex){ex.category=i.value;save();render()}});document.querySelectorAll('[data-library-setting]').forEach(i=>i.onchange=()=>{let ex=state.exercises.find(e=>e.id===i.dataset.id);if(ex){ex[i.dataset.librarySetting]=i.value;save()}});const durationSelect=$('#durationProgramSelect');if(durationSelect){durationSelect.onchange=()=>{const graph=$('#durationGraph');if(graph)graph.innerHTML=durationGraphHtml(durationSelect.value)}};if($('#repSelect')){$('#repSelect').onchange=e=>updateMovementGraph(e.target.value,document.querySelector('[data-metric].active')?.dataset.metric||'reps');document.querySelectorAll('[data-metric]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-metric]').forEach(x=>x.classList.toggle('active',x===b));updateMovementGraph($('#repSelect').value,b.dataset.metric)})}bindProgramComparison()}
function updateMovementGraph(name,metric){
 if(!$('#repResult'))return;
 if(!name){$('#progressTitle').textContent='-';$('#repResult').innerHTML='Bir hareket seç.';return;}
 const workouts=Array.isArray(state.workouts)?state.workouts:[];
 const timeBased=isTimeBasedExercise(name);
 if(timeBased&&metric==='volume'){ $('#progressTitle').textContent='Hacim Gelişimi'; $('#repResult').innerHTML='Süre bazlı hareketler hacim hesabına dahil edilmez.'; return; }
 const points=workouts.slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))).flatMap(w=>(Array.isArray(w.exercises)?w.exercises:[]).filter(x=>x.name===name).map(x=>{
  const sets=Array.isArray(x.sets)?x.sets:[];
  const lastEnteredSet=[...sets].reverse().find(s=>(Number(s.reps)||0)>0||(Number(s.kg)||0)>0)||sets.at(-1)||{};
  return {d:w.date,reps:Math.max(0,Number(lastEnteredSet.reps)||0),kg:Math.max(0,Number(lastEnteredSet.kg)||0),volume:timeBased?0:sets.reduce((n,s)=>n+(Number(s.reps)||0)*(Number(s.kg)||0),0)};
 })).slice(-7);
 const key=metric==='kg'?'kg':metric==='volume'?'volume':'reps';
 const unit=metric==='kg'?'kg':metric==='volume'?'kg·tekrar':timeBased?'sn':'tekrar';
 $('#progressTitle').textContent=(metric==='kg'?'Ağırlık':metric==='volume'?'Hacim':timeBased?'Süre':'Tekrar')+' Gelişimi';
 const subtitle=$('#progressSubtitle');if(subtitle)subtitle.textContent='Son 7 antrenman kaydı';
 $('#repResult').innerHTML=points.length?movementChart(points.map(p=>({d:p.d,v:p[key]})),unit):'Bu hareket için henüz kayıt yok.';
}
let modalScrollLockY=0;
function lockModalPageScroll(){if(document.body.classList.contains('modal-page-locked'))return;modalScrollLockY=window.scrollY||document.documentElement.scrollTop||0;document.body.classList.add('modal-page-locked');document.body.style.top=`-${modalScrollLockY}px`}
function unlockModalPageScroll(){if(!document.body.classList.contains('modal-page-locked'))return;document.body.classList.remove('modal-page-locked');document.body.style.top='';window.scrollTo(0,modalScrollLockY)}
function modal(html){let root=$('#modal');if(!root){root=document.createElement('div');root.id='modal';document.body.appendChild(root)}const isCalendar=String(html).includes('calendar-modal-head');if(isCalendar){lockModalPageScroll();root.dataset.pageScrollLocked='1'}else{unlockModalPageScroll();delete root.dataset.pageScrollLocked}root.innerHTML=`<div class="backdrop ${isCalendar?'calendar-backdrop':''}"><div class="modal ${isCalendar?'calendar-scroll-modal':''}" role="dialog" aria-modal="true">${html}</div></div>`;root.onclick=e=>{if(e.target.classList.contains('backdrop'))close()}}
function close(){const root=$('#modal');if(root)root.innerHTML='';if(root?.dataset.pageScrollLocked==='1'){delete root.dataset.pageScrollLocked;unlockModalPageScroll()}}

function workoutCalendarModal(monthDate=new Date(),selectedDate=''){
 const month=new Date(monthDate.getFullYear(),monthDate.getMonth(),1);
 const year=month.getFullYear(),monthIndex=month.getMonth();
 const recordsByDay=new Map();
 (state.workouts||[]).forEach(w=>{if(!w.date)return;const key=String(w.date).slice(0,10);if(!recordsByDay.has(key))recordsByDay.set(key,[]);recordsByDay.get(key).push(w)});
 const firstOffset=(month.getDay()+6)%7,daysInMonth=new Date(year,monthIndex+1,0).getDate();
 const weekdays=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'],cells=[];
 for(let i=0;i<firstOffset;i++)cells.push('<span class="calendar-empty" aria-hidden="true"></span>');
 for(let day=1;day<=daysInMonth;day++){
  const key=`${year}-${String(monthIndex+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  const count=recordsByDay.get(key)?.length||0;
  cells.push(`<button type="button" class="calendar-day ${count?'has-workout':''} ${selectedDate===key?'selected':''}" data-cal-day="${key}" aria-label="${day} ${month.toLocaleDateString('tr-TR',{month:'long'})}${count?`, ${count} antrenman`:''}"><span>${day}</span>${count?`<i class="calendar-workout-dots" aria-hidden="true">${Array.from({length:Math.min(count,5)},()=>'<span></span>').join('')}</i>`:''}</button>`);
 }
 const selectedRecords=selectedDate?(recordsByDay.get(selectedDate)||[]):[];
 const selectedHtml=selectedDate?`<section class="calendar-day-detail"><div class="calendar-day-detail-head"><h3>${date(selectedDate)}</h3>${selectedRecords.length?`<b>${selectedRecords.length} antrenman</b>`:''}</div>${selectedRecords.length?selectedRecords.map(w=>`<button type="button" class="calendar-workout-row" data-cal-workout="${esc(w.id)}"><span class="calendar-workout-copy"><b>${esc(w.name||'Serbest antrenman')}</b><small>Hareket: ${(w.exercises||[]).length} · Set: ${sets(w)} · Süre: ${w.durationSeconds!=null?durationText(w.durationSeconds):'—'}</small></span></button>`).join(''):'<p class="muted calendar-no-workout">Bu gün için antrenman kaydı yok.</p>'}</section>`:'<p class="calendar-hint">Antrenman yaptığın günler turkuaz renkle işaretlenir. Detayları görmek için bir güne dokun.</p>';
 modal(`<div class="calendar-modal-head"><div><h2>Antrenman Takvimi</h2><small>${(state.workouts||[]).length} antrenman kaydı</small></div><button type="button" class="calendar-close" id="calendarClose" aria-label="Kapat">×</button></div><div class="calendar-month-nav"><button type="button" class="calendar-nav-button" id="calendarPrev" aria-label="Önceki ay">‹</button><strong>${month.toLocaleDateString('tr-TR',{month:'long',year:'numeric'})}</strong><button type="button" class="calendar-nav-button" id="calendarNext" aria-label="Sonraki ay">›</button></div><div class="calendar-grid calendar-weekdays">${weekdays.map(d=>`<span>${d}</span>`).join('')}</div><div class="calendar-grid calendar-days">${cells.join('')}</div>${selectedHtml}`);
 $('#calendarClose').onclick=close;
 $('#calendarPrev').onclick=()=>workoutCalendarModal(new Date(year,monthIndex-1,1),selectedDate&&selectedDate.slice(0,7)===`${year}-${String(monthIndex+1).padStart(2,'0')}`?'':selectedDate);
 $('#calendarNext').onclick=()=>workoutCalendarModal(new Date(year,monthIndex+1,1),selectedDate&&selectedDate.slice(0,7)===`${year}-${String(monthIndex+1).padStart(2,'0')}`?'':selectedDate);
 document.querySelectorAll('#modal [data-cal-day]').forEach(button=>button.onclick=()=>{homeCalendarSelected=button.dataset.calDay;workoutCalendarModal(month,button.dataset.calDay)});
 document.querySelectorAll('#modal [data-cal-workout]').forEach(button=>button.onclick=()=>{const id=button.dataset.calWorkout;close();lastWorkoutModal(id)});
}
function lastWorkoutModal(id){const orderedWorkouts=[...state.workouts].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));let w=orderedWorkouts.find(x=>id&&String(x.id)===String(id))||orderedWorkouts[0];if(!w){toast('Henüz açılabilecek bir antrenman kaydı yok.');return;}const grouped=new Map();(w.exercises||[]).forEach(e=>{const category=state.exercises.find(x=>x.name===e.name)?.category||e.category||'Kategorisiz';if(!grouped.has(category))grouped.set(category,[]);grouped.get(category).push(e)});const rows=[...grouped.entries()].sort((a,b)=>a[0].localeCompare(b[0],'tr')).map(([category,items])=>`<section class="last-workout-category-group"><h3 class="last-workout-category">${esc(category)}</h3>${items.sort((a,b)=>a.name.localeCompare(b.name,'tr')).map(e=>{const dead=isDeadHang(e.name);return `<section class="card last-workout-exercise"><h4>${esc(e.name)}</h4><div class="last-workout-sets">${(e.sets||[]).map((s,i)=>`<div><b>${i+1}. Set</b><span>${dead?`${s.reps||0} sn × ${s.kg||0} kg`:`${s.reps||0} tekrar × ${s.kg||0} kg`}</span></div>`).join('')}</div>${hasAdjustments(e.name)&&adjustmentFields(e)?`<small class="muted">⚙ ${adjustmentFields(e)}</small>`:''}</section>`}).join('')}</section>`).join('');modal(`<h2>Son Antrenman</h2><div class="last-workout-meta"><b>${esc(w.name||'Serbest antrenman')}</b><span>${date(w.date)}</span></div><div class="last-workout-readonly">${rows||'<p class="muted">Bu antrenmanda hareket kaydı yok.</p>'}</div><div class="modal-actions"><button id="closeLastWorkout" class="secondary">Kapat</button></div>`);$('#closeLastWorkout').onclick=close}
function editWorkout(id){let w=state.workouts.find(x=>x.id===id);if(!w)return;let copy=JSON.parse(JSON.stringify(w));modal(`<h2>Antrenmanı düzenle</h2><div class="field"><label>Antrenman adı</label><input id="editName" value="${esc(copy.name)}"></div><div class="field"><label>Tarih</label><input id="editDate" type="date" value="${copy.date}"></div><div id="editExercises">${copy.exercises.map((e,i)=>{let dead=isDeadHang(e.name);return `<div class="card" data-edit-ex="${i}"><b>${esc(e.name)}</b>${hasAdjustments(e.name)?`<div class="machine-settings"><div class="field"><label>Koltuk ayarı</label><input type="text" data-edit-setting="seatSetting" value="${esc(e.seatSetting||'')}"></div><div class="field"><label>Ayak ayarı</label><input type="text" data-edit-setting="footSetting" value="${esc(e.footSetting||'')}"></div></div>`:''}<div class="tag row"><span>SET</span><span>${dead?'SÜRE (SN)':'TEKRAR'}</span><span>AĞIRLIK (KG)</span></div>${e.sets.map((s,j)=>`<div class="set" data-edit-set="${j}"><span>${j+1}</span><input type="number" min="0" data-edit-f="reps" value="${s.reps||''}" placeholder="0" aria-label="${dead?'Süre saniye':'Tekrar'}"><input type="number" min="0" step=".5" data-edit-f="kg" value="${s.kg||''}" placeholder="0" aria-label="Kg"><span></span></div>`).join('')}</div>`}).join('')}</div><div class="modal-actions"><button class="secondary" id="cancelEdit">Vazgeç</button><button id="saveEdit">Değişiklikleri kaydet</button></div>`);$('#cancelEdit').onclick=close;$('#editExercises').querySelectorAll('[data-edit-f]').forEach(inp=>{inp.onfocus=()=>{if(!inp.value)inp.placeholder=''};inp.onblur=()=>{if(!inp.value)inp.placeholder='0'};inp.oninput=()=>{let ei=+inp.closest('[data-edit-ex]').dataset.editEx,si=+inp.closest('[data-edit-set]').dataset.editSet;copy.exercises[ei].sets[si][inp.dataset.editF]=+inp.value||0}});$('#editExercises').querySelectorAll('[data-edit-setting]').forEach(inp=>inp.oninput=()=>{let ei=+inp.closest('[data-edit-ex]').dataset.editEx;copy.exercises[ei][inp.dataset.editSetting]=inp.value});$('#saveEdit').onclick=()=>{copy.name=$('#editName').value.trim()||copy.name;copy.date=$('#editDate').value||copy.date;copy.exercises.forEach(e=>{if(exerciseSetsComplete(e)){if(!e.completedAt)e.completedAt=nextCompletionTime()}else delete e.completedAt});copy.volume=volume(copy);let idx=state.workouts.findIndex(x=>x.id===id);state.workouts[idx]=copy;save();close();render();toast('Antrenman güncellendi')}}
function exerciseModal(){
 modal(`<h2>Hareket ekle</h2><input id="exSearch" placeholder="Hareket ara veya yeni isim yaz"><div id="exList"></div><button class="secondary" id="closeM">Kapat</button>`);
 let draw=()=>{
  const query=$('#exSearch').value.toLocaleLowerCase('tr');
  $('#exList').innerHTML=state.exercises
   .filter(e=>e.name.toLocaleLowerCase('tr').includes(query))
   .sort((a,b)=>a.name.localeCompare(b.name,'tr'))
   .map(e=>{
    const selected=(draft?.exercises||[]).some(x=>x.name.toLocaleLowerCase('tr')===e.name.toLocaleLowerCase('tr'));
    return `<div class="item row"><b>${esc(e.name)}</b><button class="${selected?'danger':'secondary'}" data-pick="${e.id}" data-selected="${selected?'1':'0'}">${selected?'Kaldır':'Ekle'}</button></div>`;
   }).join('');
  document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
   const lib=state.exercises.find(e=>e.id===b.dataset.pick);
   if(!lib)return;
   if(b.dataset.selected==='1'){
    const index=draft.exercises.findIndex(x=>x.name.toLocaleLowerCase('tr')===lib.name.toLocaleLowerCase('tr'));
    if(index>=0)draft.exercises.splice(index,1);
    draw();
    render();
    toast('Hareket programdan kaldırıldı');
   }else{
    addEx(lib);
   }
  });
 };
 $('#exSearch').oninput=draw;
 draw();
 $('#closeM').onclick=close;
 $('#exSearch').onkeydown=e=>{
  if(e.key==='Enter'){
   const n=e.target.value.trim();
   if(n){
    const existing=state.exercises.find(x=>x.name.toLocaleLowerCase('tr')===n.toLocaleLowerCase('tr'));
    const already=(draft?.exercises||[]).some(x=>x.name.toLocaleLowerCase('tr')===n.toLocaleLowerCase('tr'));
    if(already){toast('Bu hareket programda zaten var');return;}
    addEx(existing||{id:uid(),name:n});
   }
  }
 };
}
function addEx(x){let lib=state.exercises.find(e=>e.name.toLocaleLowerCase('tr')===x.name.toLocaleLowerCase('tr'));if(!lib){lib={...x,id:x.id||uid()};state.exercises.push(lib);save()}draft.exercises.push({id:uid(),name:lib.name,seatSetting:lib.seatSetting||'',footSetting:lib.footSetting||'',sets:[1,2].map(()=>({id:uid(),reps:0,kg:0,done:false}))});persistDraft();close();render()}
function programModal(programId=null){
 const existing=programId?state.programs.find(p=>p.id===programId):null;
 if(programId&&!existing)return;
 const selected=new Set((existing?.exercises||[]).map(e=>e.name));
 const sortedCats=[...EXERCISE_CATEGORIES].sort((a,b)=>a.localeCompare(b,'tr'));
 const grouped=sortedCats.map(cat=>{
  const items=state.exercises.filter(e=>(e.category||'Kategorisiz')===cat).sort((a,b)=>a.name.localeCompare(b.name,'tr'));
  return items.length?`<details class="program-pick-group" open><summary><b>${esc(cat)}</b><small>${items.length} hareket</small></summary><div class="program-pick-items">${items.map(e=>`<label class="program-pick"><input type="checkbox" value="${e.id}" ${selected.has(e.name)?'checked':''}><span>${esc(e.name)}</span>${hasAdjustments(e.name)&&(e.seatSetting||e.footSetting)?`<small>${adjustmentFields(e)}</small>`:''}</label>`).join('')}</div></details>`:'';
 }).join('');
 modal(`<h2>${existing?'Programı düzenle':'Program oluştur'}</h2><div class="field"><label>Program adı</label><input id="pname" value="${esc(existing?.name||'')}" placeholder="Örn. Göğüs + Triceps"></div><div id="picks" class="program-pick-groups">${grouped}</div><div class="modal-actions"><button class="secondary" id="cancel">Vazgeç</button><button id="saveP">${existing?'Değişiklikleri kaydet':'Kaydet'}</button></div>`);
 $('#cancel').onclick=close;
 $('#saveP').onclick=()=>{
  let name=$('#pname').value.trim(),ids=[...document.querySelectorAll('#picks input[type=checkbox]:checked')].map(x=>x.value);
  if(!name||!ids.length)return toast('Program adı ve en az bir hareket gerekli');
  const exercises=ids.map(id=>{
   let ex=state.exercises.find(e=>e.id===id);
   const previous=existing?.exercises.find(old=>old.name===ex?.name);
   return previous?{...previous,name:ex.name,seatSetting:ex.seatSetting||previous.seatSetting||'',footSetting:ex.footSetting||previous.footSetting||'',sets:(previous.sets||[]).map(s=>({...s}))}:{id:uid(),name:ex.name,seatSetting:ex.seatSetting||'',footSetting:ex.footSetting||'',sets:[1,2].map(()=>({id:uid(),reps:0,kg:0,done:false}))};
  });
  if(existing){existing.name=name;existing.exercises=exercises;}else state.programs.push({id:uid(),name,exercises});
  save();close();render();toast(existing?'Program güncellendi':'Program kaydedildi');
 };
}
function weightModal(){modal(`<h2>Ağırlık ekle</h2><div class="field"><label>Kg</label><input id="kg" type="number" step=".1" placeholder="78.5"></div><div class="field"><label>Tarih</label><input id="wd" type="date" value="${today()}"></div><div class="modal-actions"><button class="secondary" id="cancel">Vazgeç</button><button id="saveW">Kaydet</button></div>`);$('#cancel').onclick=close;$('#saveW').onclick=()=>{let kg=+$('#kg').value;if(kg<=0)return toast('Geçerli kilo gir');state.weights.push({id:uid(),kg,date:$('#wd').value||today()});state.weights.sort((a,b)=>a.date.localeCompare(b.date));save();close();render()}}
function account(){
 modal(`<h2>Bulut Hesabı</h2>${token?`<p>Giriş yapıldı: ${esc(username)}</p><p class="muted">Verilerin bulut hesabınla eşitlenir.</p><div class="modal-actions"><button id="sync">Şimdi eşitle</button><button class="danger" id="logout">Çıkış</button></div>`:`<div class="field"><label>Kullanıcı adı</label><input id="au" autocomplete="username"></div><div class="field"><label>Şifre</label><input id="ap" type="password" autocomplete="current-password"></div><div id="accountStatus" class="account-status" role="status"></div><div class="modal-actions"><button class="secondary" id="login">Giriş yap</button><button id="register">Kayıt ol</button></div>`}<button class="secondary wide" id="close">Kapat</button>`);
 $('#close').onclick=close;
 if(token){
  $('#sync').onclick=async()=>{let b=$('#sync');b.disabled=true;b.textContent='Eşitleniyor…';try{await syncUp(false);close();toast('Bulut verileri başarıyla eşitlendi.')}catch(e){toast('Bulut eşitleme başarısız: '+e.message);if($('#sync')){$('#sync').disabled=false;$('#sync').textContent='Şimdi eşitle'}}};
  $('#logout').onclick=()=>{token='';username='';state=seed();draft=null;tab='home';localStorage.removeItem('st2_token');localStorage.removeItem('st2_user');close();render()};
 }else{
  ['login','register'].forEach(kind=>{
   $('#'+kind).onclick=async()=>{
    const u=$('#au').value.trim(),p=$('#ap').value;
    const status=$('#accountStatus'),buttons=[$('#login'),$('#register')];
    if(!u||!p){status.textContent='Kullanıcı adı ve şifreyi doldur.';status.className='account-status error';return}
    buttons.forEach(b=>b.disabled=true);status.textContent=kind==='register'?'Hesap oluşturuluyor…':'Giriş yapılıyor…';status.className='account-status';
    try{
     const r=await api('/api/'+kind,{method:'POST',body:JSON.stringify({username:u,password:p})});
     const newToken=r.token||'';
     if(!newToken)throw Error('Sunucu oturum anahtarı göndermedi.');
     token=newToken;username=r.username||u;
     localStorage.setItem('st2_token',token);localStorage.setItem('st2_user',username);
     const syncMessage=kind==='register'?'Kayıt olundu! Bulut hesabın hazır.':'Giriş yapıldı!';
     close();render();toast(syncMessage);
     try{await syncDown();await syncUp(false);toast('Bulut verileri eşitlendi.')}catch(syncError){console.warn('Giriş sonrası bulut eşitlemesi:',syncError);toast('Giriş başarılı; bulut eşitlemesi tamamlanamadı: '+syncError.message)}
    }catch(e){
     let msg=e.message||'Bilinmeyen hata';
     if(kind==='login'&&(/401|403/.test(msg)||/invalid credentials|wrong password|incorrect password|şifre yanlış|geçersiz şifre/i.test(msg)))msg='Kullanıcı adı veya şifre yanlış.';
     if(status){status.textContent=(kind==='register'?'Kayıt başarısız: ':'Giriş başarısız: ')+msg;status.className='account-status error'}
     buttons.forEach(b=>{if(b)b.disabled=false});
    }
   };
  });
 }
}
function act(a,id){if(a==='workout-calendar'){workoutCalendarModal(new Date());return}if(a==='last-workout'){lastWorkoutModal(id);return}if(a==='show-ex'){let card=document.querySelector(`.exercise-card[data-ex="${id}"]`);if(card){let fields=[...card.querySelectorAll('.set input')];card.dataset.autoReady=fields.length&&fields.every(f=>f.value.trim()!=='')?'1':'0';card.classList.remove('is-collapsed');card.dataset.manualOpen='1';expandedExerciseIds.add(id);requestAnimationFrame(()=>card.scrollIntoView({behavior:'smooth',block:'start'}))}return}if(a==='sync-now'){syncUp(false).then(()=>showHomeMessage('Bulut verileri başarıyla eşitlendi.','success')).catch(e=>showHomeMessage('Bulut eşitleme başarısız: '+e.message,'error'));return}if(a==='dismiss-home-message'){homeMessage='';render()}if(a==='start')start();if(a==='account')account();if(a==='add-ex')exerciseModal();if(a==='remove-ex'){draft.exercises=draft.exercises.filter(e=>e.id!==id);persistDraft();render()}if(a==='add-set'){let e=draft.exercises.find(e=>e.id===id);expandedExerciseIds.add(id);e.sets.push({id:uid(),reps:0,kg:0,done:false});delete e.completedAt;persistDraft();render()}if(a==='finish'){draft.date=$('#wdate').value||today();let w={...draft,finishedAt:Date.now(),durationSeconds:draft.startedAt?Math.max(0,Math.floor((Date.now()-draft.startedAt)/1000)):0,exercises:draft.exercises.map(e=>({...e,sets:e.sets.map(s=>({...s}))}))};w.volume=volume(w);state.workouts.push(w);save();draft=null;clearDraft();tab='history';render();requestAnimationFrame(resetPageScroll);toast('Antrenman kaydedildi');modal(workoutEndSummaryHtml(w));const summaryClose=$('#endSummaryClose');if(summaryClose)summaryClose.onclick=close}if(a==='add-library-ex'){let input=$('#newExerciseName'),name=(input?.value||'').trim();if(!name)return;if(state.exercises.some(e=>e.name.toLocaleLowerCase('tr')===name.toLocaleLowerCase('tr'))){if(input)input.value='';render();return}state.exercises.push({id:uid(),name,category:$('#newExerciseCategory')?.value||''});save();render()}if(a==='delete-library-ex'){let ex=state.exercises.find(e=>e.id===id);if(ex&&confirm(`“${ex.name}” egzersizini kütüphaneden kaldırmak istiyor musun? Eski antrenmanların değişmeyecek.`)){const sameName=state.exercises.filter(e=>String(e.name||'').trim().toLocaleLowerCase('tr')===String(ex.name||'').trim().toLocaleLowerCase('tr'));state.deletedExerciseIds=[...new Set([...(state.deletedExerciseIds||[]),...sameName.map(e=>e.id)])];state.exercises=state.exercises.filter(e=>!sameName.some(x=>x.id===e.id));save();render()}}if(a==='new-program')programModal();if(a==='edit-program')programModal(id);if(a==='load')start(state.programs.find(p=>p.id===id));if(a==='del-program'&&confirm('Program silinsin mi?')){state.deletedProgramIds=[...new Set([...(state.deletedProgramIds||[]),id])];state.programs=state.programs.filter(p=>p.id!==id);save();render()}if(a==='edit-workout')editWorkout(id);if(a==='del-workout'&&confirm('Antrenman silinsin mi?')){state.workouts=state.workouts.filter(w=>w.id!==id);save();render()}if(a==='repeat'){let w=state.workouts.find(w=>w.id===id);start(w)}if(a==='add-weight')weightModal();if(a==='del-weight'&&confirm('Bu vücut ağırlığı kaydı silinsin mi?')){state.weights=state.weights.filter(x=>x.id!==id);save();render();toast('Vücut ağırlığı kaydı silindi')}}
function navigateToTab(nextTab){
 const allowed=['home','programs','history','progress','weight','settings','train'];
 if(!allowed.includes(nextTab))return;
 if(nextTab==='train'){
  tab='programs';
  if(!draft)draft={id:uid(),name:'Serbest antrenman',date:today(),programId:'',exercises:[]};
 }else tab=nextTab;
 try{render();requestAnimationFrame(resetPageScroll);}
 catch(error){console.error('Sayfa açılamadı:',error);toast('Sayfa yüklenirken hata oluştu.');}
}
document.addEventListener('click',e=>{const gate=e.target.closest&&e.target.closest('#gateLogin');if(gate){e.preventDefault();e.stopPropagation();account()}},true);
document.querySelectorAll('nav [data-tab],.mobile-tabs [data-tab]').forEach(button=>{
 button.addEventListener('click',e=>{
  e.preventDefault();
  e.stopPropagation();
  navigateToTab(button.dataset.tab);
 },{passive:false});
});
$('#account').onclick=account;$('#sidebarAccount').onclick=account;
async function init(){if(token)load();else state=seed();restoreDraft();render();if(token){try{await syncDown();await syncUp(false)}catch(e){console.warn(e);state=seed();render();toast('Bulut eşitleme başarısız: '+e.message)}}}
window.addEventListener('pagehide',persistDraft);
window.addEventListener('beforeunload',persistDraft);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')persistDraft()});
init();
})();