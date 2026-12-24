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
$('#classGrid').innerHTML=CLASSES.map(c=>`<div class="class-card reveal"><div class="ico">${c.ico}</div><h3>${c.n}</h3><p>${c.d}</p><div class="f1">${c.f1}</div></div>`).join('');

/* theme + menu + top */
const themeBtn=$('#themeBtn');
const setThemeIcon=()=>themeBtn.textContent=document.documentElement.dataset.theme==='dark'?'☀️':'🌙';setThemeIcon();
themeBtn.onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('riceTheme',t)}catch(e){}setThemeIcon()};
$('#menuBtn').onclick=()=>$('#mainNav').classList.toggle('open');
$$('#mainNav a').forEach(a=>a.onclick=()=>$('#mainNav').classList.remove('open'));
addEventListener('scroll',()=>{$('#toTop').classList.toggle('show',scrollY>600);
 let cur='home';['home','paper','testing','model','results','dataset','about'].forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<180)cur=id});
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
function showPage(n){page=Math.max(1,Math.min(PAGES.length,n));let text=PAGES[page-1]||'';
 let html=esc(text);
 if(query){const q=query.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');html=html.replace(new RegExp('('+q+')','gi'),'<mark>$1</mark>')}
 $('#pageView').innerHTML=`<div class="pg-head">🌾 RICE LEAF DISEASE DETECTION · PAGE ${page} OF ${PAGES.length}</div>`+html;
 $('#pageView').style.fontSize=font+'rem';$('#pageView').scrollTop=0;
 $('#pageInfo').textContent=`Page ${page} / ${PAGES.length}`;
 $('#readProgress').style.width=(page/PAGES.length*100)+'%';}
$('#prevPage').onclick=()=>showPage(page-1);$('#nextPage').onclick=()=>showPage(page+1);
$('#pageJump').onchange=e=>showPage(parseInt(e.target.value)||1);
$$('.toc button').forEach(b=>b.onclick=()=>showPage(parseInt(b.dataset.page)));
$('#fontPlus').onclick=()=>{font=Math.min(1.35,font+.06);showPage(page)};
$('#fontMinus').onclick=()=>{font=Math.max(.82,font-.06);showPage(page)};
$('#paperSearch').oninput=e=>{query=e.target.value.trim();
 if(query.length<3){$('#searchInfo').textContent='';showPage(page);return}
 const hits=PAGES.map((p,i)=>p.toLowerCase().includes(query.toLowerCase())?i+1:null).filter(Boolean);
 $('#searchInfo').textContent=hits.length?`Found on ${hits.length} page(s): ${hits.slice(0,12).join(', ')}${hits.length>12?'…':''}`:'Not found in the paper.';
 if(hits.length)showPage(hits[0]);else showPage(page)};
addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;
 if(e.key==='ArrowRight')showPage(page+1);if(e.key==='ArrowLeft')showPage(page-1)});
showPage(1);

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
function analyse(img,seedStr){
 $('#predStatus').textContent='Scanning leaf… (demo)';
 $('#testScan').style.display='block';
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
 setTimeout(()=>{$('#testScan').style.display='none';
  $('#predStatus').textContent='Demo result — not the trained model';
  $('#predResult').innerHTML=`<div class="pred-leaf">${top.ico}</div><h3>${top.n}</h3><div class="conf">${order[0][0].toFixed(1)}%</div><p>${top.d}</p><p><small>Real hybrid model validation accuracy: 97.66% · external: 96.10% (thesis). Run the real model from the GitHub repo.</small></p>`;
  bars($('#confBars'),order.slice(0,4).map(([p,i])=>[CLASSES[i].n,+p.toFixed(1)]));
  const gate=[['EfficientNet-B0',18+(seed%22)],['ConvNeXt-Tiny',16+(seed%19)]];
  gate.push(['DaViT-Tiny',100-gate[0][1]-gate[1][1]]);
  bars($('#gateBars'),gate.map(([n,v])=>[n,v]),true);
  requestAnimationFrame(()=>$$('#confBars .bar i,#gateBars .bar i').forEach(i=>i.style.width=i.dataset.w+'%'));
 },1100);}
