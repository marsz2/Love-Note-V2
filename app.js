/* ==========================================================
   STEP: PASTE YOUR SUPABASE DETAILS HERE  V7
   Supabase dashboard > Project Settings > API
   ========================================================== */
const SUPABASE_URL='https://axapmaoabwpschphchtk.supabase.co/';  // <-- Project URL
const SUPABASE_ANON_KEY='sb_publishable_TUSrj0A3_A4KRMpGiPxvWA_oBmrrySY';             // <-- anon / public key (NOT service_role!)
const BUCKET='media';                                       // storage bucket name (created by supabase.sql)
const sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
/* ========================================================== */

const DEF={note:'Happy to have you in my life. Every day with you is my favourite scene. ❤️',boy:'Your Name',girl:'Sumanvi',movie:'',music:'',ascii:'',date:'2026-12-20',intro:'Sumanvi',
credits:'Directed by|God\nBoyfriend|[BOY]\nGirlfriend|[GIRL]\nWritten by|Fate & destiny\nProduced by|Patience & support\nDirector of photography|Our camera rolls\nLocation|Our fav location\nChief editor|Our favorite memories\nSoundtrack|Melodies of us\nExecutive producers|Shared future plans\nTechnical advisor|Honest communication\nCatering by|Midnight cravings\nSpecial thanks|Mom & Dad',
months:[{name:'1st Month',items:[]},{name:'2nd Month',items:[]},{name:'3rd Month',items:[]}]};
let D=DEF,PASS='',ADM='',cur=0;const $=id=>document.getElementById(id);
const show=id=>document.querySelectorAll('.s').forEach(s=>s.classList.toggle('on',s.id===id));window.show=show;
setInterval(()=>{const h=document.createElement('div');h.className='heart';h.textContent=['❤','💗','💖'][Math.random()*3|0];h.style.left=Math.random()*100+'vw';h.style.animationDuration=(6+Math.random()*6)+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),12000)},1100);
/* ---- Supabase calls (all data goes through secure SQL functions) ---- */
const rpc=async(fn,args)=>{if(SUPABASE_URL.includes('YOUR-'))throw new Error('Set SUPABASE_URL and SUPABASE_ANON_KEY at the top of app.js');
 const{data,error}=await sb.rpc(fn,args);if(error)throw new Error(/wrong|invalid/i.test(error.message)?'wrong password':error.message);return data||{}};
const saveRemote=()=>rpc('admin_save',{p_id:ADM.split(':')[0],p_pass:ADM.slice(ADM.indexOf(':')+1),p_data:D});
const load=d=>{D={...DEF,...d};delete D.isAdmin};
window.login=async()=>{PASS=$('pw').value.trim();$('le').textContent='';try{load(await rpc('get_site',{p_pass:PASS}));startMusic();intro()}catch(e){$('pw').value='';$('le').textContent=e.message==='wrong password'?'Wrong password 💔 Try again':e.message}};
window.kp=d=>{const p=$('pw');if(d==='del')p.value=p.value.slice(0,-1);else if(p.value.length<12)p.value+=d};
document.addEventListener('keydown',e=>{if(!$('lock').classList.contains('on'))return;if(/^\d$/.test(e.key))kp(e.key);else if(e.key==='Backspace')kp('del');else if(e.key==='Enter')login()});
window.adminLogin=async()=>{const i=prompt('Admin ID'),p=i&&prompt('Admin password');if(!p)return;ADM=i+':'+p;try{load(await rpc('admin_get',{p_id:i,p_pass:p}));openAdmin()}catch(e){ADM='';alert(e.message.includes('wrong')?'Invalid admin login':e.message)}};
/* music */
function startMusic(){const a=$('au');if(!D.music){$('mus').style.display='none';return}a.src=D.music;a.volume=.5;a.play().catch(()=>{});$('mus').style.display='block'}
window.toggleMusic=()=>{const a=$('au');a.paused?(a.play(),$('mus').textContent='🔊'):(a.pause(),$('mus').textContent='🔇')};
/* 3 taps: I / Love / You, then ASCII portrait */
const STAGES=[{h:'A Love Note 💌'},{h:'Our beautiful movie 🎬',t:'Loading... our movie is getting ready 🍿',p:40},{h:'Just one step away ✨',t:'Almost there… get ready for something special 💗',p:88}];
function stage(n){const s=STAGES[n],f=$('barf');$('nh').textContent=s.h;$('nt').textContent=n?s.t:D.note;$('bar').style.display=n?'block':'none';f.style.transition='none';f.style.width='0';void f.offsetWidth;f.style.transition=''}
let taps=0,busy=false;const WORDS=['You are my Janvi💛','You are my Jaan❤️','You are my Jahan🌎'];
window.tapMe=()=>{if(busy)return;busy=true;const t=$('ft');t.textContent=WORDS[taps];t.classList.remove('go');void t.offsetWidth;t.classList.add('go');$('flash').classList.add('on');if(taps<2)stage(taps+1);
 setTimeout(()=>{$('flash').classList.remove('on');busy=false;taps++;if(taps<3){const p=STAGES[taps].p;setTimeout(()=>$('barf').style.width=p+'%',80);$('tapb').textContent='Tap me again 💗';$('tapb').classList.add('pulse');$('bear').classList.add('on')}else{taps=0;$('bear').classList.remove('on');$('tapb').textContent='Continue →';$('tapb').classList.remove('pulse');ascii()}},2900)};
function ascii(){if(!D.ascii){show('prof');return}const im=new Image();im.crossOrigin='anonymous';im.onerror=()=>show('prof');
 im.onload=()=>{try{show('ascii');$('anext').style.display='none';$('aw').classList.remove('done');$('aimg').src=D.ascii;
  const cols=innerWidth<600?70:110,asp=im.height/im.width,cw=Math.min(.94*innerWidth/cols,.7*innerHeight/(cols*asp)),fs=cw/.6,rows=Math.round(cols*asp*.6);
  const tmp=document.createElement('canvas');tmp.width=cols;tmp.height=rows;const tc=tmp.getContext('2d');tc.drawImage(im,0,0,cols,rows);
  const px=tc.getImageData(0,0,cols,rows).data,R=' .,:;-=+*#%@',c=$('ac'),x=c.getContext('2d'),dpr=devicePixelRatio||1,W=cols*cw,H=rows*fs;
  c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';$('aw').style.width=W+'px';$('aw').style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);x.font=fs+'px "Courier New",monospace';x.textBaseline='top';
  const cells=[];for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){const i=(r*cols+q)*4,a=px[i],g=px[i+1],b=px[i+2],l=(.3*a+.59*g+.11*b)/255,ch=R[Math.min(R.length-1,l*R.length|0)];
   if(ch!==' ')cells.push({x:q*cw,y:r*fs,ch,col:`rgb(${Math.min(255,a*1.2+30|0)},${Math.min(255,g*1.2+30|0)},${Math.min(255,b*1.2+30|0)})`,at:Math.random()*2800+r/rows*600})}
  const t0=performance.now();(function f(n){const t=n-t0;x.clearRect(0,0,W,H);
   for(const k of cells){if(t>=k.at){x.fillStyle=k.col;x.fillText(k.ch,k.x,k.y)}else if(t>k.at-700){x.fillStyle='#ff4d79';x.fillText(R[1+Math.random()*(R.length-1)|0],k.x,k.y)}}
   if(t<3900)requestAnimationFrame(f);else{$('aw').classList.add('done');setTimeout(()=>$('anext').style.display='block',1700)}})(t0)}catch(e){show('prof')}};im.src=D.ascii}
function intro(){$('it').textContent=D.intro;show('intro');setTimeout(()=>{taps=0;busy=false;stage(0);$('bear').classList.remove('on');$('tapb').classList.remove('pulse');$('tapb').textContent='Continue →';show('note');profiles()},3500)}
const imgs=i=>D.months[i].items.filter(x=>x.type==='image');
function profiles(){$('pl').innerHTML=D.months.map((m,i)=>{const a=m.avatar||(imgs(i)[0]||{}).url;return`<div class="pf" onclick="openProfile(${i})"><div style="${a?`background-image:url('${a}')`:`background:hsl(${340+i*40},70%,45%)`}">${a?'':'💖'}</div><span>${m.name}</span></div>`}).join('')}
window.openProfile=i=>{cur=i;history.pushState({k:'h'},'');home();show('home');if(D.music&&$('mus').textContent==='🔊')$('au').play().catch(()=>{});setTimeout(initRails,60)};
const card=(i,j,it)=>`<div class="card" onclick="openV(${i},${j})">${it.type==='video'?`<video src="${it.url}#t=0.5" class="q${it.rot||0}" style="--r:${it.rot||0}deg" muted loop playsinline preload="metadata"></video>`:`<img src="${it.url}" loading="lazy">`}</div>`;
const row=i=>`<div class="row"><h3>${D.months[i].name}</h3><div class="rail" data-loop="1">${D.months[i].items.map((it,j)=>card(i,j,it)).join('')||'<div class="empty">Memories coming soon… 💭</div>'}</div></div>`;
const cdBox=()=>`<div class="cd"><div><b data-c="d">0</b>days</div><div><b data-c="h">0</b>hrs</div><div><b data-c="m">0</b>min</div><div><b data-c="s">0</b>sec</div></div>`;
function home(){const order=[cur,...D.months.map((_,i)=>i).filter(i=>i!==cur)];const first=(imgs(cur)[0]||D.months.flatMap((_,i)=>imgs(i))[0]||{}).url;
 const recent=D.months.flatMap((m,i)=>m.items.map((it,j)=>[i,j,it])).slice(-12).reverse();
 $('home').innerHTML=`<div class="nav"><b>${D.intro}</b><a onclick="show('prof')">Profiles</a><a onclick="playMovie()">Our Movie</a><a onclick="note()">Love Note</a><span class="sp"></span><a onclick="show('prof')">${D.months[cur].name} ▾</a></div>
 <div class="hero" style="${first?`background-image:url('${first}')`:'background:linear-gradient(135deg,#5c0710,#1b0b2e)'}"><div><small>SERIES</small><h2>Life of ${D.boy} &amp; ${D.girl}</h2><div><button class="hb w" onclick="playMovie()">▶ Play</button><button class="hb d" onclick="note()">ⓘ More Info</button></div>${cdBox()}<div class="hint">until our anniversary 💍</div></div></div>
 ${order.map(row).join('')}
 <div class="row"><h3>Next Episode</h3><div class="rail"><div class="card next"><b style="color:var(--rose)"> 2nd · Anniversary 🎉</b><div class="hint">${new Date(D.date).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</div>${cdBox()}</div></div></div>
 ${recent.length?`<div class="row"><h3>Recently Watched</h3><div class="rail">${recent.map(r=>card(...r)).join('')}</div></div>`:''}<div style="height:60px"></div>`;cdStart=performance.now();tick();watchVideos()}
window.note=()=>{history.pushState({k:'m'},'');$('mb').textContent=D.note;$('modal').classList.add('on')};
let cdStart=0;
function tick(){const t=new Date(D.date+'T00:00:00+05:30')-Date.now();const v=t<=0?[0,0,0,0]:[t/864e5|0,t/36e5%24|0,t/6e4%60|0,t/1e3%60|0];
 const p=Math.min(1,(performance.now()-cdStart)/3500),ez=1-(1-p)**3,off=[500,90,90,90];
 document.querySelectorAll('[data-c]').forEach(e=>{const k='dhms'.indexOf(e.dataset.c);e.textContent=Math.max(0,Math.round(v[k]+off[k]*(1-ez)))});
 document.querySelectorAll('.hint').forEach(e=>{if(t<=0&&e.textContent.startsWith('until'))e.textContent='Happy Anniversary! 🎉❤️'})}
setInterval(tick,50);
window.openV=(i,j)=>{const v=$('viewer');v.innerHTML=D.months[i].items.map(it=>`<div class="rl">${it.type==='video'?`<video src="${it.url}" class="q${it.rot||0}" style="--r:${it.rot||0}deg" loop playsinline controls></video>`:`<img src="${it.url}">`}</div>`).join('');history.pushState({k:'v'},'');v.classList.add('on');$('x').style.display='block';v.scrollTop=j*innerHeight;
 const io=new IntersectionObserver(es=>es.forEach(e=>{const vd=e.target.querySelector('video');if(vd)e.isIntersecting?vd.play().catch(()=>{}):vd.pause()}),{threshold:.7});v.querySelectorAll('.rl').forEach(r=>io.observe(r))};
window.closeV=(pop)=>{if(pop!==true&&history.state&&history.state.k==='v'){history.back();return}$('viewer').classList.remove('on');$('viewer').innerHTML='';$('x').style.display='none'};
window.playMovie=()=>{if(!D.movie)return alert('The movie is not uploaded yet 🎬');const m=$('movie'),v=$('mv');m.classList.remove('end');
 $('cri').innerHTML=D.credits.replace(/\[BOY\]/g,D.boy).replace(/\[GIRL\]/g,D.girl).split('\n').filter(Boolean).map(l=>{const[a,b]=l.split('|');return`<b>${a}</b><span>${b||''}</span>`}).join('');
 $('cri').style.animation='none';void $('cri').offsetWidth;$('cri').style.animation='';m.classList.add('on');history.pushState({k:'mv'},'');$('au').pause();$('mus').style.display='none';v.muted=false;v.volume=1;v.controls=true;v.src=D.movie;v.play().catch(()=>{});v.onplay=()=>m.classList.remove('end');v.onended=()=>m.classList.add('end')};
window.stopMovie=(pop)=>{if(pop!==true&&history.state&&history.state.k==='mv'){history.back();return}$('mv').pause();$('mv').removeAttribute('src');$('movie').classList.remove('on','end');if(D.music){$('mus').style.display='block';if($('mus').textContent==='🔊')$('au').play().catch(()=>{})}};
/* back button closes viewer / movie / note instead of leaving the site */
window.closeModal=(pop)=>{if(pop!==true&&history.state&&history.state.k==='m'){history.back();return}$('modal').classList.remove('on')};
window.addEventListener('popstate',()=>{const on=id=>$(id).classList.contains('on');if(on('viewer'))closeV(true);else if(on('movie'))stopMovie(true);else if(on('modal'))closeModal(true);else if(on('home'))show('prof')});
/* thumbnails play when visible */
let vio;function watchVideos(){vio&&vio.disconnect();vio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.5});document.querySelectorAll('.card video,.sl video').forEach(v=>{v.muted=true;vio.observe(v)})}
/* month rows: endless loop, one thumbnail every 3 seconds (first item reappears right after the last) */
function initRails(){let added=0;document.querySelectorAll('.rail[data-loop]').forEach(r=>{if(r.dataset.sw||!r.clientWidth)return;const c=[...r.children];if(c.length<2)return;
 const st=c[0].offsetWidth+10,sw=st*c.length,n=Math.ceil((st+r.clientWidth)/sw);for(let k=0;k<n;k++)c.forEach(x=>r.appendChild(x.cloneNode(true)));r.dataset.sw=sw;r.dataset.st=st;added=1});if(added)watchVideos()}
document.addEventListener('pointerdown',e=>{const r=e.target.closest&&e.target.closest('.rail');if(r)r.dataset.t=Date.now()},true);
setInterval(()=>{if(document.hidden||!$('home').classList.contains('on')||$('viewer').classList.contains('on')||$('movie').classList.contains('on'))return;initRails();
 document.querySelectorAll('.rail[data-sw]').forEach(r=>{if(r.matches(':hover')||Date.now()-(+r.dataset.t||0)<6000)return;const sw=+r.dataset.sw,st=+r.dataset.st;let sl=r.scrollLeft;if(sl>=sw-1){r.scrollLeft=sl-=sw}
  r.scrollTo({left:(Math.round(sl/st)+1)*st,behavior:'smooth'})})},3000);
/* admin */
async function up(file){const path=Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_');const{error}=await sb.storage.from(BUCKET).upload(path,file,{contentType:file.type,upsert:false});if(error)throw new Error(error.message);return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl}
const kind=f=>f.type.startsWith('video')?'video':'image';const st=t=>{const e=$('st');if(e)e.textContent=t};
window.D_=()=>D;
window.openAdmin=()=>{$('ap').innerHTML=`<button class="btn g" onclick="show('lock')">← Exit</button><h1>Master Admin</h1><p class="hint" id="st"></p>
<h3>💌 Love note</h3><textarea id="a_n">${D.note}</textarea>
<h3>Names</h3><input id="a_b" value="${D.boy}" placeholder="Boyfriend name"><input id="a_g" value="${D.girl}" placeholder="Girlfriend name">
<h3>Intro text &amp; anniversary date</h3><input id="a_i" value="${D.intro}"><input id="a_d" type="date" value="${D.date}">
<h3>🎬 Movie ${D.movie?'✓':''}</h3><input type="file" accept="video/*" onchange="setF('movie',this.files[0])">
<h3>🎵 Background music ${D.music?'✓':''}</h3><input type="file" accept="audio/*" onchange="setF('music',this.files[0])">
<h3>🖼️ ASCII portrait photo ${D.ascii?'✓':''}</h3><input type="file" accept="image/*" onchange="setF('ascii',this.files[0])">
<h3>Credits (Role|Name per line; [BOY] [GIRL] auto-fill)</h3><textarea id="a_c" style="min-height:220px">${D.credits}</textarea>
<h3>📅 Months / profiles</h3>${D.months.map((m,i)=>`<div style="background:var(--card);padding:14px;border-radius:14px;margin:10px 0"><input value="${m.name}" onchange="D_().months[${i}].name=this.value">
<div class="mini">${m.items.map((it,j)=>`<div data-j="${j}">${it.type==='video'?`<video src="${it.url}#t=.5" style="transform:rotate(${it.rot||0}deg)"></video>`:`<img src="${it.url}">`}<b class="h" onpointerdown="dragStart(event,${i},${j})">⠿</b><em>${j+1}</em><u onclick="delItem(${i},${j})">×</u><s onclick="rotItem(${i},${j})">🔄</s></div>`).join('')}</div>
<p class="hint">Drag ⠿ to reorder · Add photos / videos:</p><input type="file" multiple accept="image/*,video/*" onchange="addFiles(${i},this.files)">
<p class="hint">Profile picture (optional):</p><input type="file" accept="image/*" onchange="setAv(${i},this.files[0])"><button class="btn g" onclick="delMonth(${i})">Delete month</button></div>`).join('')}
<button class="btn g" onclick="D_().months.push({name:'New Month',items:[]});save()">+ Add month</button><br><button class="btn" onclick="save()">💾 Save everything</button>`;show('adm')};
window.setF=async(k,f)=>{if(!f)return;try{st('Uploading…');D[k]=await up(f);await save()}catch(e){st(e.message)}};
window.setAv=async(i,f)=>{if(!f)return;try{st('Uploading…');D.months[i].avatar=await up(f);await save()}catch(e){st(e.message)}};
window.addFiles=async(i,fs)=>{try{for(const f of fs){st('Uploading '+f.name+'…');D.months[i].items.push({url:await up(f),type:kind(f)})}await save()}catch(e){st(e.message)}};
const loadImg=u=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>no(new Error('image load failed'));i.src=u});
window.rotItem=async(i,j)=>{try{st('Rotating…');const it=D.months[i].items[j];if(it.type==='video'){it.rot=((it.rot||0)+90)%360;await save();return}const im=await loadImg(it.url),s=Math.min(1,4096/Math.max(im.naturalWidth,im.naturalHeight)),w=im.naturalWidth*s,h=im.naturalHeight*s;
 const c=document.createElement('canvas');c.width=h;c.height=w;const x=c.getContext('2d');x.translate(h/2,w/2);x.rotate(Math.PI/2);x.drawImage(im,-w/2,-h/2,w,h);
 const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));it.url=await up(new File([b],'rotated.jpg',{type:'image/jpeg'}));await save()}catch(e){st('Rotate failed: '+e.message)}};
window.dragStart=(e,i,j)=>{e.preventDefault();const el=e.target.parentElement,sx=e.clientX,sy=e.clientY;let over=null;el.classList.add('drag');
 const mv=ev=>{el.style.transform=`translate(${ev.clientX-sx}px,${ev.clientY-sy}px)`;const t=document.elementFromPoint(ev.clientX,ev.clientY),th=t&&t.closest&&t.closest('.mini>div');if(over)over.classList.remove('over');over=th&&th!==el&&th.parentElement===el.parentElement?th:null;if(over)over.classList.add('over')};
 const end=async ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);el.classList.remove('drag');el.style.transform='';if(over)over.classList.remove('over');
  if(ev.type==='pointerup'&&over){const j2=+over.dataset.j,items=D.months[i].items,[m]=items.splice(j,1);items.splice(j2,0,m);await save()}};
 addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',end)};
window.delItem=(i,j)=>{D.months[i].items.splice(j,1);save()};window.delMonth=i=>{if(confirm('Delete this month?')){D.months.splice(i,1);save()}};
window.save=async()=>{const g=id=>$(id).value;if($('a_n')){D.note=g('a_n');D.boy=g('a_b');D.girl=g('a_g');D.intro=g('a_i');D.date=g('a_d')||D.date;D.credits=g('a_c')}
 try{await saveRemote();profiles();openAdmin();st('Saved ✓')}catch(e){alert(e.message)}};
