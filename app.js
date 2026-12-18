/* PixelLab - antarmuka: unggah gambar, menu, navigasi keyboard, dan penampil hasil. */
function load(file,cb){const i=new Image();i.onload=()=>{const s=Math.min(1,360/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);const x=c.getContext('2d');x.drawImage(i,0,0,c.width,c.height);cb(x.getImageData(0,0,c.width,c.height))};i.src=URL.createObjectURL(file)}
function fitB(){if(!Braw||!A)return;const c=document.createElement('canvas');c.width=Braw.width;c.height=Braw.height;c.getContext('2d').putImageData(Braw,0,0);const d=document.createElement('canvas');d.width=A.width;d.height=A.height;const x=d.getContext('2d');x.drawImage(c,0,0,A.width,A.height);B=x.getImageData(0,0,A.width,A.height)}
function demo(k){const c=document.createElement('canvas');c.width=320;c.height=240;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,320,240);g.addColorStop(0,k?'#ff7a18':'#1e3c72');g.addColorStop(1,k?'#7c3aed':'#f9d423');x.fillStyle=g;x.fillRect(0,0,320,240);x.fillStyle='#fff';x.beginPath();x.arc(k?220:100,110,60,0,7);x.fill();x.fillStyle='#111';x.fillRect(k?40:180,140,100,70);x.font='bold 40px sans-serif';x.fillStyle='#e11d48';x.fillText('PIXEL',90,60);return x.getImageData(0,0,320,240)}
const KEYS=Object.keys(T),LAB=["INPUT","WARNA","PIKSEL","HISTOGRAM","GEOMETRI","MORFOLOGI","BONUS"];let sel=0,scr='home';
const META={"Konversi Warna":"Ubah ruang warna RGB ke representasi lain.","Operasi Piksel":"Aritmetika, logika, intensitas, dan ambang.","Histogram":"Analisis dan perbaikan distribusi intensitas.","Transformasi Geometri":"Geser, putar, ubah ukuran, dan cerminkan citra.","Morfologi Citra":"Fitur pilihan NPM: ubah bentuk objek dengan structuring element.","Bonus: Pemampatan":"Bandingkan metode lossy dan lossless."};
const RZ=[["#111","#fff"],["#fff","#111"],["#f3e9d2","#111"],["#fff","#0b2a6f"],["#111","#6fa3ff"]],FF=["Anton","'Playfair Display'","Anton","'Barlow Condensed'"];
const rz=(t,sd=0)=>[...t].map((c,i)=>{if(c==' ')return'<span class="sp"></span>';const k=(c.charCodeAt(0)*7+i*13+sd*11)%100,[b,f]=RZ[k%5];return`<span style="background:${b};color:${f};transform:rotate(${k%9-4}deg) translateY(${k%5-2}px);font-family:${FF[k%4]},sans-serif">${c}</span>`}).join('');
function dr(id,d){if(!d)return;const t=document.createElement('canvas');t.width=d.width;t.height=d.height;t.getContext('2d').putImageData(d,0,0);const c=$(id),x=c.getContext('2d'),k=Math.min(c.width/d.width,c.height/d.height);x.clearRect(0,0,c.width,c.height);x.drawImage(t,(c.width-d.width*k)/2,(c.height-d.height*k)/2,d.width*k,d.height*k)}
const thumbs=()=>{dr('#ta',A);dr('#tb',Braw);dr('#pa',A)};
function go(fn){const w=$('#wp');if(matchMedia('(prefers-reduced-motion:reduce)').matches)return fn();w.classList.remove('go');void w.offsetWidth;w.classList.add('go');setTimeout(fn,280)}
const hl=()=>[...$('#menu').children].forEach((l,k)=>l.classList.toggle('on',k==sel));
function goTo(i){sel=i;hl();go(()=>{scr='page';document.body.className='pg';$('#home').hidden=true;$('#page').hidden=false;$('#gt').innerHTML=rz(LAB[i],i*5);$('#inp').hidden=i>0;$('#work').hidden=i==0;if(i)setGrp(KEYS[i-1]);scrollTo(0,0)})}
function back(){go(()=>{scr='home';document.body.className='home';$('#home').hidden=false;$('#page').hidden=true;scrollTo(0,0)})}
function run(){if(!cur||$('#work').hidden)return;const I=$('#info'),O=$('#outs');if(!A){O.innerHTML='<p class="warn">Unggah Citra A di menu INPUT.</p>';I.textContent='';$('#hcard').hidden=true;return}
if(cur.b&&!B){O.innerHTML='<p class="warn">Operasi ini membutuhkan Citra B. Unggah di menu INPUT.</p>';I.textContent='';$('#hcard').hidden=true;return}
G=gr(A);const p={};document.querySelectorAll('#ps [data-k]').forEach(e=>p[e.dataset.k]=e.value);const r=cur.f(p);O.innerHTML='';
[{t:'CITRA A (ASLI)',img:A},...r.outs].forEach((o,i)=>{const f=document.createElement('figure'),c=document.createElement('canvas'),cp=document.createElement('figcaption');if(i)f.className='res';c.width=o.img.width;c.height=o.img.height;c.getContext('2d').putImageData(o.img,0,0);cp.textContent=o.t.toUpperCase();f.append(c,cp);O.append(f)});
const h=$('#hc'),x=h.getContext('2d');$('#hcard').hidden=!r.hs;if(r.hs){x.clearRect(0,0,512,120);x.globalAlpha=.85;r.hs.forEach(s=>{const m=Math.max(...s.a)||1;x.strokeStyle=s.c=='#999'?'#555':s.c=='#a78bfa'?'#0b2a6f':s.c;x.beginPath();s.a.forEach((v,i)=>{x.moveTo(i*2+1,120);x.lineTo(i*2+1,120-v/m*115)});x.stroke()});x.globalAlpha=1}
I.textContent=cur.d+'\n\n'+(r.info||'').replace('ungu=hasil','biru=hasil').replace('ungu=sesudah','biru=sesudah')}
function setOp(i){cur=T[grp][i];[...$('#pills').children].forEach((b,k)=>b.classList.toggle('on',k==i));$('#desc').textContent=cur.d;$('#ps').innerHTML=(cur.p||[]).map(q=>q.opts?`<label>${q.l}<select data-k="${q.k}">${q.opts.map(o=>`<option>${o}</option>`).join('')}</select></label>`:`<label>${q.l}: <b>${q.v}</b><input type="range" data-k="${q.k}" min="${q.min}" max="${q.max}" step="${q.st||1}" value="${q.v}"></label>`).join('');run()}
function setGrp(g){grp=g;$('#gs').textContent=g+' — '+META[g];$('#pills').innerHTML=T[g].map((f,i)=>`<button data-i="${i}">${f.n.replace(' (butuh Citra B)','').toUpperCase()}${f.b?'<em>PERLU B</em>':''}</button>`).join('');setOp(0)}
$('#menu').innerHTML=LAB.map((l,i)=>`<li data-i="${i}">${'<span class="rz">'+rz(l,i*3)+'</span>'}</li>`).join('');
$('#menu').onclick=e=>{const l=e.target.closest('li');if(l)goTo(+l.dataset.i)};
$('#menu').onmouseover=e=>{const l=e.target.closest('li');if(l&&sel!=+l.dataset.i){sel=+l.dataset.i;hl()}};
$('#pills').onclick=e=>{const b=e.target.closest('button');if(b)setOp(+b.dataset.i)};
$('#ps').oninput=e=>{if(e.target.type=='range')e.target.parentNode.querySelector('b').textContent=e.target.value;run()};
$('#bk').onclick=back;
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,select'))return;if(scr=='home'){if(e.key=='ArrowDown'){sel=(sel+1)%7;hl();e.preventDefault()}else if(e.key=='ArrowUp'){sel=(sel+6)%7;hl();e.preventDefault()}else if(e.key=='Enter')goTo(sel)}else if(e.key=='Escape')back()});
const up=(id,set)=>{const l=$(id).parentNode,f=file=>file&&load(file,d=>{set(d);dmState();fitB();thumbs();run()});$(id).onchange=e=>f(e.target.files[0]);l.ondragover=e=>e.preventDefault();l.ondrop=e=>{e.preventDefault();f(e.dataTransfer.files[0])}};
let upA=false,upB=false;
function dmState(){const b=$('#dm'),all=upA&&upB;b.disabled=all;b.textContent=all?'GAMBAR SUDAH DIUNGGAH':'PAKAI GAMBAR CONTOH'}
up('#fa',d=>{A=d;upA=true});up('#fb',d=>{Braw=d;upB=true});
$('#dm').onclick=()=>{if(!upA)A=demo(0);if(!upB)Braw=demo(1);fitB();thumbs();run()};
$('#ht').innerHTML=rz('PIXELLAB',2);A=demo(0);Braw=demo(1);fitB();thumbs();hl();dmState();
