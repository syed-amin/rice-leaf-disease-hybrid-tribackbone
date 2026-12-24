const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const CLASSES=[
 {n:'Bacterial Leaf Blight',ico:'🟨',d:'Water-soaked yellow to grey/white streaks at leaf edge or tip; leaf dries from the tip downward.',f1:'External F1 0.94',total:300,train:210,ext:512},
 {n:'Brown Spot',ico:'🟤',d:'Small round/oval brown dots on the leaf blade, typically with a yellow ring.',f1:'External F1 0.96',total:360,train:251,ext:733},
 {n:'Healthy Rice Leaf',ico:'💚',d:'Even green colour without spots, streaks or holes — the reference class.',f1:'External F1 0.99',total:300,train:210,ext:411},
 {n:'Leaf Blast',ico:'💎',d:'Spindle/diamond spots with grey-white centre and brown border; can merge and kill the leaf.',f1:'External F1 0.96',total:400,train:280,ext:845},
 {n:'Leaf Scald',ico:'🔥',d:'Long lesions from tip/margin with alternating light and dark bands — a scalded look.',f1:'External F1 0.96',total:300,train:210,ext:620},
 {n:'Narrow Brown Leaf Spot',ico:'➖',d:'Short, thin, dark lines or tiny dots along the leaf veins.',f1:'External F1 0.86',total:300,train:210,ext:324},
 {n:'Rice Hispa',ico:'🐛',d:'Insect damage: the beetle scrapes the leaf surface, leaving white parallel stripes.',f1:'External F1 1.00',total:300,train:210,ext:560},
 {n:'Sheath Blight',ico:'🌊',d:'Large irregular grey-green/brown patches starting on the sheath near the water line, climbing up.',f1:'External F1 0.99',total:300,train:210,ext:733}];
$('#classGrid').innerHTML=CLASSES.map((c,i)=>{const v=parseFloat((c.f1.match(/[0-9.]+$/ )||[0])[0])||0;return `<div class="class-card reveal" style="--d:${i*70}ms;--hue:${[48,24,130,200,8,275,95,185][i]};--w:${Math.round(v*100)}%" data-class="${i}" tabindex="0" role="button" aria-label="${c.n} details"><div class="ico"><span>${c.ico}</span></div><h3>${c.n}</h3><p>${c.d}</p><div class="f1"><span>${c.f1}</span><div class="f1-bar"><i class="f1-fill"></i></div></div></div>`}).join('');

/* theme + menu + top */
const themeBtn=$('#themeBtn');
const setThemeIcon=()=>themeBtn.textContent=document.documentElement.dataset.theme==='dark'?'☀️':'🌙';setThemeIcon();
themeBtn.onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('riceTheme',t)}catch(e){}setThemeIcon()};
$('#menuBtn').onclick=()=>$('#mainNav').classList.toggle('open');
$$('#mainNav a').forEach(a=>a.onclick=()=>$('#mainNav').classList.remove('open'));
addEventListener('scroll',()=>{const d=document.documentElement;$('#scrollProgress').style.width=(scrollY/Math.max(1,d.scrollHeight-innerHeight)*100)+'%';$('#topbar').classList.toggle('scrolled',scrollY>40);$('#toTop').classList.toggle('show',scrollY>600);
 let cur='home';['home','paper','testing','model','results','dataset','references','about'].forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<180)cur=id});
 $$('#mainNav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));},{passive:true});
$('#toTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* reveal + counters + bars */
function bars(el,rows,gold){el.innerHTML=rows.map(r=>`<div class="bar-row"><span>${r[0]}</span><div class="bar${gold?' gold':''}"><i data-w="${r[2]??r[1]}"></i></div><b>${r[1]}${typeof r[1]==='number'&&r[1]>50?'%':''}</b></div>`).join('')}
bars($('#accBars'),[['🏆 Hybrid Tri-Backbone',97.66],['DaViT-Tiny',97.14],['ConvNeXt-Tiny',96.09],['EfficientNet-B0',95.31],['Swin-Tiny',94.53]]);
bars($('#robustBars'),[['Original',97.66],['Brightness / low light',97.40],['Gaussian noise',96.35],['Gaussian blur',95.31]],true);
$('#ampBefore').innerHTML=CLASSES.map(c=>`<i title="${c.n}: ${c.train}" style="height:${c.train/650*100}%"></i>`).join('');
$('#ampAfter').innerHTML=CLASSES.map(c=>`<i title="${c.n}: 650" style="height:100%"></i>`).join('');
$('#gateTable').innerHTML=`<table><tr><th>Class</th><th class="num">EffNet</th><th class="num">ConvNeXt</th><th class="num">DaViT</th></tr>${[
 ['Bacterial Leaf Blight',.25,.14,.61],['Brown Spot',.21,.26,.53],['Healthy',.13,.43,.43],['Leaf Blast',.30,.30,.41],
 ['Leaf Scald',.38,.13,.49],['Narrow Brown Spot',.46,.16,.38],['Rice Hispa',.31,.31,.38],['Sheath Blight',.35,.17,.48]]
 .map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td class="num">${v===Math.max(...r.slice(1))?'<b>'+v.toFixed(2)+'</b>':v.toFixed(2)}</td>`).join('')}</tr>`).join('')}</table>`;
$('#speedTable').innerHTML=`<table><tr><th>Model</th><th class="num">Params</th><th class="num">ms / image</th></tr>${[
 ['EfficientNet-B0','4.02M','52.97'],['Swin-Tiny','27.53M','31.03'],['ConvNeXt-Tiny','27.83M','7.55'],['DaViT-Tiny','27.60M','12.91'],['<b>Hybrid (proposed)</b>','<b>62.32M</b>','<b>92.32</b>']]
 .map(r=>`<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('')}</table>`;
$('#datasetTable').innerHTML=`<table><tr><th>Class</th><th class="num">Total</th><th class="num">Train → amplified</th><th class="num">Val</th><th class="num">Test</th></tr>${CLASSES.map(c=>`<tr><td>${c.n}</td><td class="num">${c.total}</td><td class="num">${c.train} → <b>650</b></td><td class="num">${c.n==='Brown Spot'?54:c.n==='Leaf Blast'?60:45}</td><td class="num">${c.n==='Brown Spot'?55:c.n==='Leaf Blast'?60:45}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="num"><b>2,560</b></td><td class="num"><b>1,791 → 5,200</b></td><td class="num"><b>384</b></td><td class="num"><b>385</b></td></tr></table>`;
$('#externalTable').innerHTML=`<table><tr><th>Class</th><th class="num">External photos</th></tr>${CLASSES.map(c=>`<tr><td>${c.n}</td><td class="num">${c.ext.toLocaleString()}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="num"><b>4,738</b></td></tr></table>`;

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
 e.target.querySelectorAll?.('.bar i').forEach(i=>i.style.width=Math.min(100,i.dataset.w)+'%');
 e.target.querySelectorAll?.('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count),suf=el.dataset.suffix||'',dec=String(el.dataset.count).includes('.')?2:0;let t0=performance.now();
  const tick=t=>{const p=Math.min(1,(t-t0)/1400);el.textContent=(end*p).toLocaleString(undefined,{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)});
 io.unobserve(e.target)}),{threshold:.15});
$$('.reveal').forEach(el=>io.observe(el));

/* ---- Paper book reader ---- */
const PAGES=window.PAPER_PAGES||[];let page=1,font=1.02,query='';
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* Organized List of Contents: [group, [[label, pdfPage, thesisPage],...]] */
const TOC=[
 ['📕 Front Matter',[['Cover Page',1,''],['Approval Page',2,''],['Declaration',3,''],['Abstract',4,''],['Acknowledgments',5,''],['Table of Contents',6,''],['List of Figures',8,''],['List of Tables',9,''],['List of Abbreviations',10,'']]],
 ['1 · Introduction',[['1.1 Background and Motivation',11,'1'],['1.2 Problem Statement',12,'2'],['1.3 Research Objectives',12,'2'],['1.4 Scope and Limitations',13,'3'],['1.5 Contributions and Novelty',13,'3'],['1.6 Thesis Organization',14,'4']]],
 ['2 · Literature Review',[['2.1 Theoretical Framework',15,'5'],['2.2 Review of Prior Work',16,'6'],['2.3 Research Gap',17,'7'],['2.4 Summary',17,'7']]],
 ['3 · Methodology',[['3.1 Overall Approach',17,'7'],['3.2 Materials / Software',18,'8'],['3.3.1 Dataset',19,'9'],['3.3.2 Preprocessing',22,'12'],['3.3.3 Data Augmentation',22,'12'],['3.3.4 External Dataset & MD5 Check',23,'13'],['3.4 Model Architectures',23,'13'],['3.4.5 Hybrid Tri-Backbone + Gate',24,'14'],['3.4.6 Training Procedure',26,'16'],['3.5 Procedure',27,'17'],['3.6 Data Analysis Methods',27,'17'],['3.7 Validation Approach',28,'18']]],
 ['4 · Results',[['4.1 Individual Backbone Results',29,'19'],['4.2 Hybrid Tri-Backbone Results',33,'23'],['4.3.1 External Validation',36,'26'],['4.3.2 Gate Attention Weights',39,'29'],['4.3.3 Efficiency & Inference Time',40,'30'],['4.3.4 Robustness Test',41,'31'],['4.3.5 McNemar Statistical Test',41,'31'],['4.3.6 t-SNE & Grad-CAM',42,'32'],['4.4 Summary of Key Findings',44,'34']]],
 ['5 · Discussion',[['5.1 Interpretation of Results',45,'35'],['5.2 Comparison with Prior Work',45,'35'],['5.3 Sources of Error & Limitations',46,'36'],['5.4 Practical / Theoretical Implications',46,'36'],['5.5 Answers to Research Questions',47,'37'],['5.6 Ethical & Practical Considerations',47,'37']]],
 ['6 · Conclusion & Future Work',[['6.1 Summary of Contributions',48,'38'],['6.2 Conclusions',48,'38'],['6.3.1 Cross-Attention Fusion (Future)',48,'38'],['6.3.2 Other Ideas',50,'40'],['6.4 Final Remarks',50,'40']]],
 ['📚 Appendices & References',[['Appendix A · Supplementary Data',50,'40'],['Appendix B · Glossary',52,''],['Appendix C · Work Completed',53,''],['References',53,'']]]];
const tocBtn=([label,pg,tp])=>{const m=label.match(/^(\d+(?:\.\d+)*)\s+(.*)$/);
 return `<button data-page="${pg}" title="${label}">${m?`<b class="toc-num">${m[1]}</b><span>${m[2]}</span>`:`<b class="toc-num dot">•</b><span>${label}</span>`}<small>${tp?'p.'+tp:'p.'+pg}</small></button>`};
$('#tocList').innerHTML=TOC.map(([g,items],gi)=>`<div class="toc-group${gi===0?' open':''}" style="--d:${gi*60}ms"><div class="toc-group-title" role="button" tabindex="0" aria-expanded="${gi===0}"><span>${g}</span><em>${items.length}</em><i class="toc-chev">▾</i></div><div class="toc-items">${items.map(tocBtn).join('')}</div></div>`).join('');
/* mobile: chapter accordion so Contents fits one screen (desktop: all open) */
$$('.toc-group-title').forEach(t=>{const toggle=()=>{if(innerWidth>860)return;const grp=t.parentElement,was=grp.classList.contains('open');
 $$('.toc-group').forEach(x=>{x.classList.remove('open');x.querySelector('.toc-group-title').setAttribute('aria-expanded','false')});
 if(!was){grp.classList.add('open');t.setAttribute('aria-expanded','true')}};
 t.onclick=toggle;t.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}}});
const coverHTML=`<div class="cover">
 <div class="cover-frame">
  <img class="cover-logo" src="https://upload.wikimedia.org/wikipedia/commons/0/0d/MU_Logo.svg" alt="Metropolitan University logo" onerror="this.outerHTML='<div class=&quot;cover-crest&quot;>🎓<span>MU</span></div>'">
  <div class="cover-uni">Metropolitan University, Sylhet</div>
  <div class="cover-dept">Department of Computer Science and Engineering</div>
  <div class="cover-rule"><span>🌾</span></div>
  <div class="cover-kind">A Thesis Report</div>
  <p class="cover-sub">Submitted in partial fulfillment of the requirements for the degree of<br><b>Bachelor of Science in Computer Science and Engineering</b></p>
  <h2 class="cover-title">Rice Leaf Disease Detection Using Hybrid Deep Learning Model <span>(CNN + Transformer)</span></h2>
  <div class="cover-authors">
   <div><small>Submitted By</small><b>Syed Amin Hussain</b><span>ID: 222-115-062<br>Section 57:B</span></div>
   <div><small>Submitted By</small><b>Al Arafat Hussain Sabbir</b><span>ID: 222-115-063<br>Section 57:B</span></div>
  </div>
  <div class="cover-sup"><small>Under the Supervision of</small><b>Samia Rahman Rima</b><span>Senior Lecturer, Dept. of CSE</span></div>
  <div class="cover-date">October 2026</div>
 </div>
</div>`;

/* ---- v6: format raw page text into organized book typography ---- */
function hlText(t){let h=esc(t);
 if(query&&query.length>=3){const q=query.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  h=h.replace(new RegExp('('+q+')','gi'),'<mark>$1</mark>')}return h}
const FRONT_HEADS=/^(Approval Page|Declaration|Abstract|Acknowledgments|Table of Contents|List of Figures|List of Tables|List of Abbreviations|References)$/;
function formatPage(raw){
 const lines=(raw||'').split('\n').map(l=>l.trim());
 const out=[];let para=[],list=[],data=[];
 const flushPara=()=>{if(para.length){out.push(`<p class="pg-p">${hlText(para.join(' '))}</p>`);para=[]}};
 const flushList=()=>{if(list.length){out.push(`<ul class="pg-list">${list.map(i=>`<li>${hlText(i)}</li>`).join('')}</ul>`);list=[]}};
 const flushData=()=>{if(data.length){out.push(`<div class="pg-data-wrap"><div class="pg-data">${data.map(l=>hlText(l)).join('\n')}</div></div>`);data=[]}};
 const flushAll=()=>{flushPara();flushList();flushData()};
 for(const ln of lines){
  if(!ln){flushAll();continue}
  /* contents / list-of-figures dot-leader line */
  const toc=ln.match(/^(.+?)\s*\.{4,}\s*(\d+)?$/);
  if(toc&&ln.includes('....')){flushAll();
   out.push(`<div class="pg-toc-line"><span>${hlText(toc[1].trim())}</span><i></i><b>${toc[2]||''}</b></div>`);continue}
  if(/^Chapter \d+\s*:/.test(ln)){flushAll();out.push(`<h3 class="pg-chapter">${hlText(ln)}</h3>`);continue}
  if(FRONT_HEADS.test(ln)||/^Appendix [A-C]\s*:/.test(ln)){flushAll();out.push(`<h3 class="pg-chapter">${hlText(ln)}</h3>`);continue}
  /* numbered section heading: short, no sentence-ending period */
  if(/^\d+(\.\d+){1,2}\s+[A-Z(]/.test(ln)&&ln.length<=78&&!/[.,;:]$/.test(ln)){flushAll();
   const lvl=(ln.match(/\./g)||[]).length;
   out.push(`<h4 class="pg-h${lvl>=2?' pg-h-sub':''}">${hlText(ln)}</h4>`);continue}
  if(/^(Table|Figure)\s+\d+(\.\d+)?\s*[:.]/i.test(ln)){flushAll();
   out.push(`<div class="pg-caption">${hlText(ln)}</div>`);continue}
  if(/^_{5,}/.test(ln)){flushAll();out.push(`<div class="pg-sig">${hlText(ln)}</div>`);continue}
  /* table-like data rows: header or rows ending in several numbers */
  const nums=(ln.match(/\d+\.\d+|\d{2,}/g)||[]).length;
  if(/^(Class\s+Precision|Model\s+|Accuracy\s|Precision\s+Recall)/.test(ln)||
     (nums>=3&&ln.length<=72&&/\d\s*$/.test(ln)&&!/^[A-Z][a-z]+ [a-z]/.test(ln))||
     (data.length&&nums>=2&&ln.length<=72&&/\d\s*$/.test(ln))){
   flushPara();flushList();data.push(ln);continue}
  if(data.length)flushData();
  /* numbered / bulleted list item (wrapped lines join into the item) */
  const li=ln.match(/^(?:[•\-\*]|\d+[.)])\s+(.*)$/);
  if(li&&ln.length>12){flushPara();list.push(li[1]);continue}
  if(list.length){ /* continuation of last list item or new paragraph */
   if(/^[a-z(]/.test(ln)||list[list.length-1].length>60&&!/[.!?]$/.test(list[list.length-1])){
    list[list.length-1]+=' '+ln;continue}
   flushList()}
  para.push(ln);
  /* paragraph ends on a short line ending a sentence (PDF wrap heuristic) */
  if(ln.length<=58&&/[.!?:”"]$/.test(ln))flushPara();
 }
 flushAll();
 return out.join('')||'<p class="pg-p"></p>';
}

/* ---- v7: References — parsed from paper pages 53-54, each with link ---- */
function parseReferences(){
 const raw=((PAGES[52]||'')+'\n'+(PAGES[53]||''));
 const start=raw.lastIndexOf('\nReferences\n');
 const text=(start>=0?raw.slice(start+12):raw).replace(/\s*\n\s*/g,' ');
 const parts=text.split(/(?=\[\d+\]\s)/).map(x=>x.trim()).filter(x=>/^\[\d+\]/.test(x));
 return parts.map(part=>{
  const m=part.match(/^\[(\d+)\]\s*(.*)$/);if(!m)return null;
  let body=m[2].trim();
  const urlM=body.match(/https?:\/\/[^\s]+/);
  let url=urlM?urlM[0].replace(/[.,;]+$/,''):'';
  body=body.replace(/\s*(?:Available:|pdf:)?\s*https?:\/\/[^\s]+/i,'').trim();
  const tm=body.match(/^(.+?),\s*[“"](.+?)[,”"]\s*(.*)$/);
  const authors=tm?tm[1].trim():'';const title=tm?tm[2].trim():body;
  let venue=tm?tm[3].replace(/^,\s*/,'').trim():'';
  const years=[...venue.matchAll(/\b(19|20)\d{2}\b/g)].map(x=>x[0]);
  const year=years.length?years[years.length-1]:'';
  let label='Open Link ↗';
  if(!url){url='https://scholar.google.com/scholar?q='+encodeURIComponent('"'+title+'"');label='Google Scholar ↗'}
  else if(/doi\.org/i.test(url))label='DOI ↗';
  else if(/arxiv\.org/i.test(url))label='arXiv ↗';
  else if(/mendeley/i.test(url))label='Mendeley Data ↗';
  return {n:+m[1],authors,title,venue,year,url,label};
 }).filter(Boolean);
}
const REFERENCES=parseReferences();
const refCard=(r,cls='')=>`<article class="ref-card ${cls}" style="--d:${(r.n-1)%6*60}ms">
 <div class="ref-top"><span class="ref-num">${r.n}</span>${r.year?`<span class="ref-year">${esc(r.year)}</span>`:''}</div>
 <h3>${hlText(r.title)}</h3>
 ${r.authors?`<p class="ref-authors">${hlText(r.authors)}</p>`:''}
 ${r.venue?`<p class="ref-venue">${hlText(r.venue)}</p>`:''}
 <a class="ref-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${r.label}</a>
</article>`;
if($('#refGrid')){
 $('#refGrid').innerHTML=REFERENCES.map((r,i)=>refCard(r,'reveal'+(i>=4?' ref-hidden':''))).join('');const rm=$('#refMore');if(rm)rm.onclick=()=>{const hid=$$('#refGrid .ref-hidden');const show=hid.length&&hid[0].style.display==='none'||!rm.dataset.open;$$('#refGrid .ref-card').forEach((c,i)=>{if(i>=4)c.classList.toggle('ref-hidden',!show)});rm.dataset.open=show?'1':'';rm.textContent=show?'See less ▴':'See more references ▾'};
 $('#refCount').textContent=`${REFERENCES.length} references from the thesis — every card links to the paper, DOI or dataset.`;
 $$('#refGrid .reveal').forEach(el=>io.observe(el));
}

function showPage(n,dir){const target=Math.max(1,Math.min(PAGES.length,n));
 if(dir===undefined)dir=target>page?1:target<page?-1:0;
 page=target;const view=$('#pageView');
 view.classList.toggle('is-cover',page===1&&!query);
 if(page===1&&!query){view.innerHTML=coverHTML}
 else if(page>=53){const refs=page===53?REFERENCES.filter(r=>r.n<=6):REFERENCES.filter(r=>r.n>=7);
  const before=page===53?formatPage((PAGES[52]||'').split('\nReferences\n')[0]):'';
  view.innerHTML=`<div class="pg-head">🌾 RICE LEAF DISEASE DETECTION · PAGE ${page} OF ${PAGES.length}</div><div class="pg-text">${before}<h3 class="pg-chapter">📚 References</h3><div class="ref-book">${refs.map(r=>refCard(r,'ref-in-book')).join('')}</div></div><div class="pg-foot">— ${page} —</div>`}
 else{view.innerHTML=`<div class="pg-head">🌾 RICE LEAF DISEASE DETECTION · PAGE ${page} OF ${PAGES.length}</div><div class="pg-text">${formatPage(PAGES[page-1]||'')}</div><div class="pg-foot">— ${page} —</div>`}
 view.style.fontSize=font+'rem';view.scrollTop=0;
 view.classList.remove('flip-next','flip-prev');void view.offsetWidth;
 if(dir) view.classList.add(dir>0?'flip-next':'flip-prev');
 const _pi=$('#pageInfo');if(_pi)_pi.textContent=`Page ${page} / ${PAGES.length}`;
 $('#readProgress').style.width=(page/PAGES.length*100)+'%';
 $('#prevPage').disabled=page<=1;$('#nextPage').disabled=page>=PAGES.length;
 /* active TOC: last entry at or before current page */
 let active=null;$$('#tocList button').forEach(b=>{b.classList.remove('active');if(+b.dataset.page<=page)active=b});
 if(active){active.classList.add('active');
  const toc=$('#tocAside');if(toc&&toc.scrollHeight>toc.clientHeight+4)
   toc.scrollTo({top:active.offsetTop-toc.clientHeight/2,behavior:'smooth'})}}
$('#prevPage').onclick=()=>showPage(page-1,-1);$('#nextPage').onclick=()=>showPage(page+1,1);
const _pj=$('#pageJump');if(_pj)_pj.onchange=e=>showPage(parseInt(e.target.value)||1);
$$('#tocList button').forEach(b=>b.onclick=()=>showPage(parseInt(b.dataset.page)));
const _fp=$('#fontPlus');if(_fp)_fp.onclick=()=>{font=Math.min(1.35,font+.06);showPage(page,0)};
const _fm=$('#fontMinus');if(_fm)_fm.onclick=()=>{font=Math.max(.82,font-.06);showPage(page,0)};
const _ps=$('#paperSearch');if(_ps)_ps.oninput=e=>{query=e.target.value.trim();
 if(query.length<3){$('#searchInfo').textContent='';showPage(page,0);return}
 const hits=PAGES.map((p,i)=>p.toLowerCase().includes(query.toLowerCase())?i+1:null).filter(Boolean);
 $('#searchInfo').textContent=hits.length?`Found on ${hits.length} page(s): ${hits.slice(0,12).join(', ')}${hits.length>12?'…':''}`:'Not found in the paper.';
 showPage(hits.length?hits[0]:page,0)};
addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;
 if(!$('#pdfModal').classList.contains('hidden'))return;
 if(e.key==='ArrowRight')showPage(page+1,1);if(e.key==='ArrowLeft')showPage(page-1,-1)});
/* swipe to turn page */
let touchX=null;const pv=$('#pageView');
pv.addEventListener('touchstart',e=>touchX=e.touches[0].clientX,{passive:true});
pv.addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;
 if(Math.abs(dx)>70)showPage(page+(dx<0?1:-1),dx<0?1:-1);touchX=null},{passive:true});
showPage(1,0);

/* ---- PDF viewer: PDF.js canvas fit-to-width (mobile-safe), iframe fallback ---- */
let pdfUrl=null,pdfZoom=100,pdfLoading=false,pdfDoc=null,pdfRendered=new Set(),pdfIO=null;
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_WORKER='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
function loadScript(src){return new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=src;sc.onload=res;sc.onerror=rej;document.body.appendChild(sc)})}
function pdfBytes(){const bin=atob(window.PAPER_PDF_B64),bytes=new Uint8Array(bin.length);
 for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return bytes}
async function renderPdfPage(num){if(!pdfDoc||pdfRendered.has(num))return;pdfRendered.add(num);
 const holder=document.querySelector(`.pdf-page[data-p="${num}"]`);if(!holder)return;
 try{const pg=await pdfDoc.getPage(num),vp1=pg.getViewport({scale:1});
  const fitW=Math.min($('#pdfBody').clientWidth-24,980),scale=(fitW/vp1.width)*(pdfZoom/100);
  const vp=pg.getViewport({scale}),cv=document.createElement('canvas');
  const dpr=Math.min(devicePixelRatio||1,2);
  cv.width=vp.width*dpr;cv.height=vp.height*dpr;cv.style.width=vp.width+'px';cv.style.height=vp.height+'px';
  holder.style.minHeight='';holder.innerHTML='';holder.appendChild(cv);
  await pg.render({canvasContext:cv.getContext('2d'),viewport:vp,transform:dpr!==1?[dpr,0,0,dpr,0,0]:null}).promise;
 }catch(e){pdfRendered.delete(num)}}
function setupPdfPages(){const wrap=$('#pdfPages');wrap.innerHTML='';pdfRendered.clear();
 for(let i=1;i<=pdfDoc.numPages;i++){const d=document.createElement('div');d.className='pdf-page';d.dataset.p=i;
  d.innerHTML=`<span class="pdf-pg-load">Page ${i} / ${pdfDoc.numPages}</span>`;wrap.appendChild(d)}
 if(pdfIO)pdfIO.disconnect();
 pdfIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)renderPdfPage(+e.target.dataset.p)}),
  {root:$('#pdfBody'),rootMargin:'900px 0px'});
 $$('.pdf-page').forEach(d=>pdfIO.observe(d));
 $('#pdfPageCount').textContent=pdfDoc.numPages+' pages';}
async function initPdf(){if(pdfLoading||pdfDoc)return;pdfLoading=true;$('#pdfLoading').style.display='grid';
 try{
  if(!window.PAPER_PDF_B64)await loadScript('js/paper-pdf.js?v=15');
  const bytes=pdfBytes();
  pdfUrl=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
  $('#pdfDownload').href=pdfUrl;
  if(!window.pdfjsLib)await loadScript(PDFJS);
  pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS_WORKER;
  pdfDoc=await pdfjsLib.getDocument({data:bytes.slice()}).promise;
  $('#pdfLoading').style.display='none';$('#pdfFrame').style.display='none';$('#pdfPages').style.display='block';
  setupPdfPages();
 }catch(err){ /* fallback: native iframe viewer */
  try{if(!pdfUrl){if(!window.PAPER_PDF_B64)await loadScript('js/paper-pdf.js?v=15');
    pdfUrl=URL.createObjectURL(new Blob([pdfBytes()],{type:'application/pdf'}));$('#pdfDownload').href=pdfUrl}
   $('#pdfPages').style.display='none';const f=$('#pdfFrame');f.style.display='block';
   f.src=pdfUrl+'#toolbar=1&navpanes=0&zoom='+pdfZoom;$('#pdfLoading').style.display='none';
  }catch(e2){$('#pdfLoading').textContent='PDF could not be loaded. Please use the book reader below.'}
 }finally{pdfLoading=false}}
function setPdfZoom(z){pdfZoom=Math.max(50,Math.min(300,z));$('#pdfZoomLabel').textContent=pdfZoom+'%';
 if(pdfDoc){setupPdfPages()} /* re-render fit-to-width at new zoom, lazy */
 else if(pdfUrl)$('#pdfFrame').src=pdfUrl+'#toolbar=1&navpanes=0&zoom='+pdfZoom}
function openPdf(){$('#pdfModal').classList.remove('hidden');document.body.style.overflow='hidden';initPdf()}
function closePdf(){$('#pdfModal').classList.add('hidden');document.body.style.overflow=''}
$$('.pdf-open').forEach(b=>b.onclick=openPdf);
$('#pdfClose').onclick=closePdf;$('#pdfBackdrop').onclick=closePdf;
$('#pdfZoomIn').onclick=()=>setPdfZoom(pdfZoom+25);
$('#pdfZoomOut').onclick=()=>setPdfZoom(pdfZoom-25);
addEventListener('keydown',e=>{if(e.key==='Escape'){closePdf();closeClass()}});
let pdfResizeT;addEventListener('resize',()=>{if(pdfDoc&&!$('#pdfModal').classList.contains('hidden')){
 clearTimeout(pdfResizeT);pdfResizeT=setTimeout(setupPdfPages,350)}});

/* ---- Testing demo (simulated, clearly labelled) ---- */
const drop=$('#dropZone'),fileInput=$('#fileInput');
drop.onclick=()=>fileInput.click();
['dragover','dragenter'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('drag')}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('drag')}));
drop.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)handleFile(f)});
fileInput.onchange=()=>{if(fileInput.files[0])handleFile(fileInput.files[0])};
function handleFile(f){if(!f.type.startsWith('image/')){$('#predStatus').textContent='Please choose an image file.';return}
 const url=URL.createObjectURL(f),img=$('#previewImg');img.src=url;img.style.display='block';$('#dropHint').style.display='none';
 img.onload=()=>analyse(img,f.name+f.size);}
$('#sampleBtn').onclick=()=>{const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,300,300);g.addColorStop(0,'#2f9e44');g.addColorStop(1,'#14532d');x.fillStyle=g;x.fillRect(0,0,300,300);
 x.strokeStyle='#a3e635';x.lineWidth=7;x.beginPath();x.moveTo(150,290);x.quadraticCurveTo(120,150,155,15);x.stroke();
 for(let i=0;i<26;i++){x.fillStyle=i%3?'#7c4a12':'#d6c25a';x.beginPath();x.ellipse(60+Math.random()*180,30+Math.random()*240,5+Math.random()*9,3+Math.random()*6,Math.random()*3,0,7);x.fill()}
 const img=$('#previewImg');img.src=c.toDataURL();img.style.display='block';$('#dropHint').style.display='none';
 img.onload=()=>analyse(img,'sample-leaf');if(img.complete)analyse(img,'sample-leaf');};
let analyseToken=0;
function rgbToHsv(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;
 let h=0;if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}
 return[h,mx?d/mx:0,mx]}
/* Reject people / sky / buildings / rooms: a rice-leaf close-up must dominate
   the centre crop with saturated green or yellow-green, including the core
   and at least 3 quadrants, without much skin, sky/white or dark clothing. */
function leafCheck(img){
 try{
  const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
  if(!iw||!ih)return{pass:false};
  const cw=Math.max(1,Math.round(iw*.70)),ch=Math.max(1,Math.round(ih*.76));
  const sx=Math.round((iw-cw)/2),sy=Math.round((ih-ch)/2);
  const c=document.createElement('canvas');c.width=c.height=96;
  const x=c.getContext('2d',{willReadFrequently:true});
  x.drawImage(img,sx,sy,cw,ch,0,0,96,96);
  const d=x.getImageData(0,0,96,96).data;
  let leaf=0,skin=0,sky=0,dark=0,coreLeaf=0,coreTotal=0;
  const quadLeaf=[0,0,0,0],quadTotal=[0,0,0,0];
  for(let yy=0;yy<96;yy++)for(let xx=0;xx<96;xx++){
   const i=(yy*96+xx)*4,r=d[i],g=d[i+1],b=d[i+2];
   const[hue,sat,val]=rgbToHsv(r,g,b);
   const strong=hue>=65&&hue<=170&&sat>=.18&&val>=.12&&g>=r-8&&g>b+8;
   const yellowGreen=hue>=40&&hue<65&&sat>=.28&&val>=.25&&g>b+35;
   const paleGreen=hue>=60&&hue<=170&&sat>=.08&&sat<.18&&val>.35&&g>=r-5&&g>b;
   const leafWeight=(strong||yellowGreen)?1:paleGreen?.6:0;
   leaf+=leafWeight;
   const q=(yy>=48?2:0)+(xx>=48?1:0);quadLeaf[q]+=leafWeight;quadTotal[q]++;
   if(xx>=27&&xx<69&&yy>=27&&yy<69){coreLeaf+=leafWeight;coreTotal++}
   if(r>80&&g>45&&b>=42&&r>g&&g>b&&r-g>=12&&r-g<=78&&g-b>=8&&g-b<=58&&sat>=.16&&sat<=.62&&hue>=6&&hue<=42)skin++;
   if((b>=g&&b>r&&val>.25)||(sat<.12&&val>.72))sky++;
   if(val<.22&&sat<.35)dark++;
  }
  const total=96*96,leafRatio=leaf/total,coreRatio=coreLeaf/coreTotal;
  const skinRatio=skin/total,skyRatio=sky/total,darkRatio=dark/total;
  const greenQuads=quadLeaf.filter((v,i)=>v/quadTotal[i]>=.26).length;
  const pass=leafRatio>=.40&&coreRatio>=.36&&greenQuads>=3&&skinRatio<.06&&(skyRatio+darkRatio)<.50;
  return{pass,leafRatio,coreRatio,greenQuads,skinRatio,skyRatio,darkRatio};
 }catch(e){return{pass:false}}
}
function analyse(img,seedStr){
 const token=++analyseToken;
 $('#predStatus').textContent='Checking photo…';
 $('#testScan').style.display='block';
 $('#confBars').innerHTML='';$('#gateBars').innerHTML='';
 const gateTitle=$('#gateTitle');if(gateTitle)gateTitle.style.display='none';
 const check=leafCheck(img);
 if(!check.pass){
  setTimeout(()=>{if(token!==analyseToken)return;
   $('#testScan').style.display='none';
   $('#predStatus').textContent='Photo rejected — not a rice leaf';
   $('#predResult').innerHTML=`<div class="not-leaf"><div class="warn-icon">⚠️</div><h3>Not a rice leaf photo</h3><p>Please upload a clear rice leaf close-up.</p><span class="leaf-tip">🍃 Leaf should fill most of the photo</span></div>`;
   $('#confBars').innerHTML='';$('#gateBars').innerHTML='';
   if(gateTitle)gateTitle.style.display='none';
  },750);
  return;
 }
 $('#predStatus').textContent='Scanning leaf… (demo)';
 /* simple colour features -> deterministic simulated scores */
 const c=document.createElement('canvas');c.width=c.height=60;const x=c.getContext('2d');
 try{x.drawImage(img,0,0,60,60)}catch(e){}
 let green=0,brown=0,yellow=0,white=0,total=0;
 try{const d=x.getImageData(0,0,60,60).data;
  for(let i=0;i<d.length;i+=16){const r=d[i],g=d[i+1],b=d[i+2];total++;
   if(g>r+18&&g>b+18)green++;else if(r>130&&g>95&&b<90)brown++;else if(r>165&&g>150&&b<110)yellow++;else if(r>190&&g>190&&b>180)white++;}}catch(e){total=1;green=1}
 const seed=[...seedStr].reduce((a,ch)=>a+ch.charCodeAt(0),0);
 const raw=CLASSES.map((cl,i)=>{let s=4+((seed*(i+7))%13);
  if(cl.n==='Healthy Rice Leaf')s+=green/total*70;
  if(cl.n==='Brown Spot'||cl.n==='Narrow Brown Leaf Spot')s+=brown/total*85;
  if(cl.n==='Bacterial Leaf Blight'||cl.n==='Leaf Scald')s+=yellow/total*80;
  if(cl.n==='Rice Hispa')s+=white/total*80;
  if(cl.n==='Leaf Blast')s+=(brown+yellow)/total*55;
  if(cl.n==='Sheath Blight')s+=(brown+white)/total*45;
  return s});
 const sum=raw.reduce((a,b)=>a+b,0),probs=raw.map(v=>v/sum*100);
 const order=probs.map((p,i)=>[p,i]).sort((a,b)=>b[0]-a[0]),top=CLASSES[order[0][1]];
 setTimeout(()=>{if(token!==analyseToken)return;
  $('#testScan').style.display='none';
  if(gateTitle)gateTitle.style.display='';
  $('#predStatus').textContent='Demo result — not the trained model';
  $('#predResult').innerHTML=`<div class="pred-leaf">${top.ico}</div><h3>${top.n}</h3><div class="conf">${order[0][0].toFixed(1)}%</div><p>${top.d}</p><p><small>Real hybrid model validation accuracy: 97.66% · external: 96.10% (thesis). Run the real model from the GitHub repo.</small></p>`;
  bars($('#confBars'),order.slice(0,4).map(([p,i])=>[CLASSES[i].n,+p.toFixed(1)]));
  const gate=[['EfficientNet-B0',18+(seed%22)],['ConvNeXt-Tiny',16+(seed%19)]];
  gate.push(['DaViT-Tiny',100-gate[0][1]-gate[1][1]]);
  bars($('#gateBars'),gate.map(([n,v])=>[n,v]),true);
  requestAnimationFrame(()=>$$('#confBars .bar i,#gateBars .bar i').forEach(i=>i.style.width=i.dataset.w+'%'));
 },1100);}

/* ---- v3 extras: share, class modal, TOC drawer, table wrap ---- */
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
const _sb=$('#shareBtn');if(_sb)_sb.onclick=async()=>{const data={title:document.title,text:'Rice Leaf Disease Detection — Hybrid Tri-Backbone thesis (97.66% validation)',url:location.href};
 try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);toast('🔗 Link copied!')}}catch(e){}};
function closeClass(){$('#classModal').classList.add('hidden');document.body.style.overflow=''}
function openClass(i){const c=CLASSES[i];if(!c)return;
 $('#classBox').innerHTML=`<button class="class-close" onclick="document.querySelector('#classModal').classList.add('hidden');document.body.style.overflow=''">✕</button>
 <div class="ico big-ico">${c.ico}</div><h3>${c.n}</h3><p>${c.d}</p>
 <div class="class-stats"><div><b>${c.total}</b><small>Main dataset photos</small></div>
 <div><b>${c.train} → 650</b><small>Train → amplified</small></div>
 <div><b>${c.ext.toLocaleString()}</b><small>External photos</small></div>
 <div><b>${c.f1.replace('External ','')}</b><small>External test (thesis)</small></div></div>
 <a class="btn primary small" href="#testing" onclick="document.querySelector('#classModal').classList.add('hidden');document.body.style.overflow=''">🧪 Try Testing Demo</a>`;
 $('#classModal').classList.remove('hidden');document.body.style.overflow='hidden'}
$$('.class-card').forEach(card=>{card.onclick=()=>openClass(+card.dataset.class);
 card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openClass(+card.dataset.class)}}});
$('#classBackdrop').onclick=closeClass;
$('#tocToggle').onclick=()=>{const toc=$('#tocAside');toc.classList.toggle('open');
 if(toc.classList.contains('open')){const act=$('#tocList button.active');
  if(act){$$('.toc-group').forEach(x=>x.classList.remove('open'));act.closest('.toc-group').classList.add('open')}}};
$$('#tocList button').forEach(b=>b.addEventListener('click',()=>{if(innerWidth<=860)$('#tocAside').classList.remove('open')}));
$$('table').forEach(t=>{if(t.parentElement.classList.contains('tbl-wrap'))return;
 const w=document.createElement('div');w.className='tbl-wrap';t.parentNode.insertBefore(w,t);w.appendChild(t)});

(()=>{const btn=document.getElementById('teamView'),blank=document.getElementById('teamBlank'),frame=document.getElementById('teamFrame');if(!btn||!blank||!frame)return;let open=false,busy=false;
const pc=()=>matchMedia('(min-width:901px)').matches;
function show(){if(busy||open)return;open=true;btn.textContent='Hide';
 if(!pc()){blank.hidden=true;frame.hidden=false;return}
 busy=true;frame.hidden=false;frame.classList.remove('team-shown');frame.classList.add('team-from-small');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{frame.classList.add('team-shown');setTimeout(()=>busy=false,820)}))}
function hide(){if(busy||!open)return;open=false;btn.textContent='View';
 if(!pc()){frame.hidden=true;blank.hidden=false;return}
 busy=true;frame.classList.remove('team-shown');
 setTimeout(()=>{frame.hidden=true;frame.classList.remove('team-from-small');busy=false},820)}
btn.onclick=()=>open?hide():show();frame.onclick=hide;})();

const _cs=document.getElementById('classSeeMore');if(_cs)_cs.onclick=()=>{document.getElementById('classGrid').classList.toggle('show-all');_cs.textContent=document.getElementById('classGrid').classList.contains('show-all')?'See less':'See more'};
