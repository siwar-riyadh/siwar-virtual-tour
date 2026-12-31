(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// S: المسافة التراكمية لكل لقطة، فتكون سرعة المشي ثابتة. STOP: داخل المكتبين
const {FS,FLR,UID}=WALK,A0=56,IN=-WALK.S[A0],S=WALK.S.map(v=>v+IN),STOP=WALK.STOP.map(v=>v+IN),N=S.length,LEN=S[N-1],PXM=innerWidth<800?70:95,small=Math.min(innerWidth,innerHeight)<600,tch=matchMedia('(pointer:coarse)').matches,SP=1.5;
$('#track').style.height=LEN*PXM+innerHeight+'px';
const VR=(document.currentScript.src.split('?v=')[1]||'0'),url=(i,d='f')=>`${d}/${String(i).padStart(4,'0')}.webp?v=${VR}`,max=()=>LEN*PXM;
const idx=s=>{if(s<=S[0])return 0;let a=0,b=N-1;while(b-a>1){const m=a+b>>1;S[m]<=s?a=m:b=m}const f=cl((s-S[a])/((S[b]-S[a])||1)),p=WALK.EZ[2*a]/100,q=WALK.EZ[2*a+1]/100;return a+cl(f*(p+f*(3-2*p-q+f*(p+q-2))))};
// ---- تحميل: مضغوط قريبًا من الموضع، ومفكوك جاهز للرسم في نافذة صغيرة
// الجوال بالطول يأخذ لقطات مقصوصة على الجزء الظاهر؛ لو لفّ الجوال بالعرض يرجع للكاملة
const RT=.7,asp=()=>$('#c').clientWidth/$('#c').clientHeight;let lite=asp()<=RT,held=null;
const blobs=new Map(),bm=new Map(),bq=new Set(),fq=new Set();let cur=A0,dir=1,pos=0,vel=0,auto=false,prog=0;
const fsv=i=>(lite?FSM:FS)[i];const AH=lite?200:small?90:150,BK=30,WA=small?14:22,WB=8;
let car=null,pre=[];const dec=i=>{bq.add(i);const o={colorSpaceConversion:'none'},q=blobs.get(i),lt=lite;Promise.all([createImageBitmap(q[0],o),q[1]&&createImageBitmap(q[1],o)]).then(([b,fl])=>{const e=(i-Math.round(cur))*dir;fl=fl||null;b.fl=fl;if(lt!==lite||(e>WA+8||e<-WB-8)&&!pre.includes(i)){b.close();fl?.close()}else bm.set(i,b)},()=>{}).finally(()=>bq.delete(i))};
const get=async u=>{const a=new AbortController();let t;const k=()=>{clearTimeout(t);t=setTimeout(()=>a.abort(),7000)};k();try{const r=await fetch(u,{signal:a.signal});if(!r.ok)throw 0;const R=r.body.getReader(),P=[];for(;;){const{done,value}=await R.read();if(done)break;k();P.push(value)}return await new Blob(P).arrayBuffer()}finally{clearTimeout(t)}};
const pump=()=>{const c=Math.round(cur);for(const i of pre)if(blobs.has(i)&&!bm.has(i)&&!bq.has(i)&&bq.size<7)dec(i);
 for(const[i,b]of bm){const d=(i-c)*dir;if((d>WA+8||d<-WB-8)&&!pre.includes(i)){b.close();b.fl?.close();bm.delete(i)}}
 for(let d=0;d<=WA&&bq.size<5;d++)for(const i of d&&d<=WB?[c+d*dir,c-d*dir]:[c+d*dir]){if(i<0||i>=N||bm.has(i)||bq.has(i)||!blobs.has(i))continue;dec(i)}
 const want=[...pre];for(let d=0;d<=AH;d++){want.push(c+d*dir);if(d<=BK)want.push(c-d*dir)}if(blobs.size>620&&!car)for(const i of blobs.keys())if(Math.abs(i-c)>260)pre.includes(i)||blobs.delete(i);
 if(car)for(const l of LFT)for(let q=0;q<20;q++)want.push(l.cs[0]+q);let n=fq.size;for(const i of want){if(n>=4)break;if(i<48||i>=N||blobs.has(i))continue;const c=i>>4;if(fq.has(c))continue;n++;fq.add(c);const lt=lite;get(`${lt?'dm':'d'}/${String(c).padStart(3,'0')}.webp?v=${VR}`).then(b=>{if(lt!==lite)return;let o=44;const L=(lt?PACKM:PACK)[c],W=n=>{if(!n)return 0;o+=24;const h=new Uint8Array([82,73,70,70,0,0,0,0,87,69,66,80]);new DataView(h.buffer).setUint32(4,n+4,true);const q=new Blob([h,new Uint8Array(b,o,n)],{type:'image/webp'});o+=n;return q};for(let j=0;j<L.length/2;j++){const z=W(L[j*2]),y=W(L[j*2+1]);blobs.set(c*16+j,[z,(lt?FSM:FS)[c*16+j]?y:0])}},()=>new Promise(r=>setTimeout(r,800))).finally(()=>{fq.delete(c);pump()})}};
const near=i=>{for(let d=0;d<40;d++){const b=bm.get(i-d)||bm.get(i+d);if(b)return[b,d]}return[held,99]};
const cv=$('#c');let W,H,g3,un={},x;const size=()=>{const d=Math.min(devicePixelRatio||1,innerWidth>1500?1.25:1.75);W=cv.width=Math.round(cv.clientWidth*d);H=cv.height=Math.round(cv.clientHeight*d);last='';const w=cv.clientWidth,h=cv.clientHeight,c=$('#cab').style;c.left=w/2+'px';c.top=h/2+'px';c.width=(lite?Math.max(1.82813*w,.975*h):Math.max(w,1.77778*h))+'px'};
// رسم بكرت الشاشة: كل بكسل يتحرك على مساره الحقيقي بين اللقطتين، فالحركة متصلة بأي سرعة
const slots=[];const g3init=()=>{g3=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g3){x=cv.getContext('2d',{alpha:false});return}
 const g=g3,pr=g.createProgram(),sh=(t,c)=>{const o=g.createShader(t);g.shaderSource(o,c);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));g.attachShader(pr,o)};
 sh(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;uniform vec2 k;uniform float o;void main(){v=vec2(.5+o+p.x*.5*k.x,.5-p.y*.5*k.y);gl_Position=vec4(p,0.,1.);}');
 sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D a,b,m;uniform float f,s,c;
vec2 F(vec2 u){u.x=u.x*c+(1.-c)*.5;float y=clamp(u.y,.004,.996)*.5;return(vec2(texture2D(m,vec2(u.x,y)).r,texture2D(m,vec2(u.x,y+.5)).r)*255.-128.)/127.*s/vec2(c,1.);}
float I(vec2 u){vec2 e=step(vec2(0.),u)*step(u,vec2(1.));return e.x*e.y;}
void main(){vec2 d=vec2(0.);if(s>0.){d=F(v);d=F(v-f*d);d=F(v-f*d);}vec2 p=v-f*d,q=v+(1.-f)*d;float w=(1.-f)*(I(p)+.001),z=f*(I(q)+.001);gl_FragColor=vec4((texture2D(a,p).rgb*w+texture2D(b,q).rgb*z)/max(w+z,1e-5),1.);}`);
 g.linkProgram(pr);g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);for(const u of'abmfskco')un[u]=g.getUniformLocation(pr,u);
 slots.length=0;for(let i=0;i<5;i++){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[c,e]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,c,e);slots.push({t,k:null,u:0,fl:i>2})}};
let use=0;const put=(unit,bmp,fl)=>{const g=g3,L=slots.filter(o=>o.fl===fl);let o=L.find(o=>o.k===bmp);g.activeTexture(g.TEXTURE0+unit);if(o)g.bindTexture(g.TEXTURE_2D,o.t);else{o=L.reduce((a,b)=>a.u<b.u?a:b);g.bindTexture(g.TEXTURE_2D,o.t);const T=fl?g.LUMINANCE:g.RGB;g.texImage2D(g.TEXTURE_2D,0,T,T,g.UNSIGNED_BYTE,bmp);o.k=bmp}o.u=++use};
// على الشاشات الضيقة تلتفت الكاميرا قليلًا للوحة الأزرار (بوحدة بكسل الصورة 1600)
let pan=0,zm=1;const paint=(A,B,f,sc)=>{if(!g3){draw(A,1);if(B&&f>.5)draw(B,1);return}const g=g3,F=B&&A.fl;put(0,A,false);put(1,B||A,false);if(F)put(2,A.fl,true);const r=W/H/(A.width/A.height);g.viewport(0,0,W,H);g.uniform1i(un.a,0);g.uniform1i(un.b,1);g.uniform1i(un.m,2);g.uniform1f(un.f,B?f:0);g.uniform1f(un.s,F?sc:0);g.uniform1f(un.c,1);g.uniform1f(un.o,-pan/(lite?640:1600));g.uniform2f(un.k,Math.min(1,r)/zm,Math.min(1,1/r)/zm);g.drawArrays(g.TRIANGLES,0,3)};
cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{g3init();last=''});
const draw=(b,a)=>{const s=Math.max(W/b.width,H/b.height),w=b.width*s,h=b.height*s;x.globalAlpha=a;x.drawImage(b,(W-w)/2,(H-h)/2,w,h)};
let last='',ids=new WeakMap(),uid=0;const id=b=>{let k=ids.get(b);if(!k)ids.set(b,k=++uid);return k};
let started=false,wait=0;const T0=performance.now();
// ---- المشي
const sync=()=>scrollTo({top:Math.round(pos/LEN*max()),behavior:'instant'});
const setAuto=v=>{if(auto&&!v&&tch)sync();auto=v;$('#play').classList.toggle('on',v);$('#play').classList.remove('hint');$('#play').setAttribute('aria-label',v?'توقف':'امش');if(v&&pos>LEN-.3)jump(0)};
$('#play').onclick=()=>setAuto(!auto);
// صفحة البداية: لا تظهر الجولة إلا بعد زر ابدأ الجولة
document.documentElement.classList.toggle('tall',lite);
const hold=v=>{for(const e of $$('#stage,.logo,#ui,#fl,#pb,#end'))e.inert=v;document.documentElement.style.overflow=v?'hidden':''};hold(true);
$('#go').onclick=()=>{hold(false);$('#load').classList.add('off');$('#play').focus({preventScroll:true});if(calm)$('#play').classList.add('hint');else setTimeout(()=>{if(pos<.5&&!auto&&pn.hidden&&!pv)setAuto(true)},1100)};
const target=()=>Math.min(1,scrollY/max())*LEN;let own=-1,rest=0;
for(const e of['wheel','touchstart','keydown'])addEventListener(e,k=>{if(e==='keydown'&&!['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(k.key))return;if(k.target.closest?.('#ui,#pv,#fl,#pn,#pb,#load,#cab'))return;if(auto)setAuto(false)},{passive:true});
const bar=$('#bar'),seek=e=>{const r=bar.getBoundingClientRect(),k=cl((e.clientX-r.left)/r.width);setAuto(false);pos=snap(k*LEN);scrollTo(0,pos/LEN*max());vel=0;car=null;pre=[];go2=0;jt++;busy=false};
bar.onpointerdown=e=>{bar.setPointerCapture(e.pointerId);seek(e);bar.onpointermove=seek};bar.onpointerup=bar.onpointercancel=()=>bar.onpointermove=null;
bar.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();setAuto(false);scrollBy(0,d*PXM*1.5)}};
const cut=document.body.appendChild(document.createElement('div'));cut.id='cut';let flk=-2,jt=0;
const jump=s=>{s=snap(s);const g=++jt;car=null;busy=false;go2=0;pre=[];setAuto(false);cut.classList.add('on');setTimeout(()=>{pos=s;vel=0;dir=1;scrollTo({top:s/LEN*max(),behavior:'instant'});const t0=performance.now(),w=()=>{if(g!==jt)return;const c=Math.floor(idx(s));if(bm.has(c)&&bm.has(Math.min(N-1,c+2))||performance.now()-t0>5000)cut.classList.remove('on');else setTimeout(w,60)};w()},360)};
$('#fl').innerHTML=['G',1,2,3,4].map((n,i)=>`<button type="button" aria-label="${i?'الدور '+n:'المدخل'}">${n}</button>`).join('');$$('#fl button').forEach((b,i)=>b.onclick=()=>jump(Math.max(0,WALK.OPN[i]+IN)));
// ---- المصعد: أزرار الجدار نفسها تنضغط. الباب لا ينفتح ولا ينغلق إلا بضغطة، ورقم الدور يوصل ثم يفتح
const LFT=WALK.LIFT,NM=['G','1','2','3','4'],cab=$('#cab'),lo=$('#cab output'),nap=ms=>new Promise(r=>setTimeout(r,ms));let busy=false,go2=0,frz=false;
const mk=(v,fl,open,j)=>({v,fl,open,j});
$('#cab nav').innerHTML=CAB.b.map(([k,x,y,r],i)=>`<button type="button" data-k="${k}" style="left:${x}%;top:${y}%" aria-label="${{o:'فتح الباب',c:'إغلاق الباب',0:'البهو'}[k]||'الدور '+k}"></button>`).join('');lo.style.cssText=`left:${CAB.d[0]}%;top:${CAB.d[1]}%`;
const lit=(k,on)=>{const i=CAB.b.findIndex(b=>b[0]===k),e=$$('#cab img.l')[i];e.classList.toggle('on',on)};
$('#cab').insertAdjacentHTML('afterbegin',(lite?[[CABP.p,'p','img/panel.webp']]:[]).concat(CAB.b.map((b,i)=>[lite?CABP.l[i]:b.slice(4),'l',`img/${lite?'plit':'lit'}${i}.webp`])).map(([[l,t,w,h],c,u])=>`<img class="${c}" src="${u}" alt="" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%">`).join(''));
const setPos=(i)=>{pos=S[i];vel=0;cur=i;own=Math.round(pos/LEN*max());scrollTo({top:own,behavior:'instant'})};
const ready=async(i,d,n=7)=>{pre=[];for(let q=0;q<=n;q++)pre.push(i+q*d);const t=performance.now();while(!pre.slice(0,5).every(q=>bm.has(q))&&performance.now()-t<9000){pump();await nap(40)}};
// ينتقل بين صورتين متطابقتين لنفس اللحظة: لا يظهر أي قطع
const hop=async(i,d)=>{const g=pg;await ready(i,d);if(g!==jt)return;frz=true;setPos(i);dir=d;pump();frz=false};
const slide=(a,b,ms)=>new Promise(ok=>{const t0=performance.now();dir=b>a?1:-1;const g=pg;const f=()=>{if(g!==jt)return ok();const k=cl((performance.now()-t0)/ms),e=k*k*(3-2*k);let q=a+(b-a)*e;const n=Math.floor(q);if(k<1&&!bm.has(n)){pump()}pos=S[n]+(q-n)*((S[n+1]??S[n])-S[n]);if(k<1)requestAnimationFrame(f);else{setPos(b);ok()}};f()});
let pg=0;const openD=async()=>{if(pg!==jt||!car)return;const{v}=car;await hop(v[0],1);await slide(v[0],v[1],calm?700:2100);if(pg!==jt||!car)return;car.open=true;if(car.j>=0)await hop(LFT[car.j].oa,-1)};
const shutD=async()=>{if(pg!==jt||!car)return;const{v}=car;await hop(v[1],-1);await slide(v[1],v[0],calm?700:1900);if(car)car.open=false};
const press=async k=>{if(!car||busy)return;busy=true;setAuto(false);const g=pg=jt;go2=0;lit(k,true);
 try{if(k==='o'){if(!car.open)await openD();else await nap(350)}
 else if(k==='c'){if(car.open)await shutD();else await nap(350)}
 else{const to=+k,from=car.fl;if(to===from){if(!car.open)await openD();else await nap(350)}
  else{if(car.open){await nap(250);await shutD()}const nv=to?LFT[to-1].cs:LFT[0].ca,up=to>from;lo.dataset.d=up?'up':'dn';cv.classList.add('ride');const load=ready(nv[0],1,12);await nap(700);for(let q=from;q!==to;){q+=up?1:-1;lo.textContent=NM[q];await nap(850)}await load;delete lo.dataset.d;cv.classList.remove('ride');await nap(350);if(g!==jt)return;car=mk(nv,to,false,to?-1:0);car.exit=!to;await openD()}
  if(g===jt&&car){go2=performance.now()+2600;setAuto(true)}}
 }finally{lit(k,false);cv.classList.remove('ride');if(g===jt){pre=[];busy=false}}};
$('#cab nav').onclick=e=>{const b=e.target.closest('button');if(b)press(b.dataset.k)};
// أين نحن بالنسبة للمصعد، وحدود المشي: لا أحد يعدّي بابًا مقفلًا
const lift=t=>{if(!busy){if(!car){const j=LFT.findIndex(l=>Math.abs(pos-S[l.oa])<.05),k=LFT.findIndex(l=>Math.abs(pos-S[l.cs[1]])<.05);if(j>=0)car=mk(LFT[j].ca,j,true,j);else if(k>=0)car=mk(LFT[k].cs,k+1,true,-1);if(car){lo.textContent=NM[car.fl];if(j>=0)pre=Array.from({length:8},(_,q)=>car.v[1]-q)}}
  else if(car.open&&(car.j>=0&&Math.abs(pos-S[LFT[car.j].oa])>.12||car.j<0&&(pos>S[car.v[1]]+.12||pos<S[car.v[0]]-.1))){car=null;pre=[]}
  if(car&&car.exit&&car.open&&auto&&go2&&t>go2){go2=0;car=null;pre=[];jump(WALK.LOB+IN);setTimeout(()=>setAuto(true),1500)}}
 const on=!!car;if(on!==cab.classList.contains('on')){cab.classList.toggle('on',on);cab.inert=!on;document.documentElement.classList.toggle('incar',on)}};
const fence=()=>{if(busy||car&&!car.open)return[pos,pos];let a=0,b=LEN;for(const l of LFT){if(S[l.cs[1]]<=pos+.02)a=S[l.cs[1]];if(b===LEN&&S[l.oa]>=pos-.02&&S[l.cs[1]]>pos+.02)b=S[l.oa]}return[a,b]};
const snap=p=>{for(const l of LFT)if(p>S[l.oa]&&p<S[l.cs[1]])return S[l.cs[1]];return p};cab.inert=true;
let sy=0;addEventListener('scroll',()=>{clearTimeout(sy);sy=setTimeout(()=>{if(auto||pv||!pn.hidden)return;const[a,b]=fence(),g=target();if(g<a-.05||g>b+.05){if(b<LEN||g<a)scrollTo({top:cl(g,a,b)/LEN*max(),behavior:'instant'})}},160)},{passive:true});
let tp=performance.now(),fr=0,buf=9,low=false;
const tick=t=>{requestAnimationFrame(tick);const dt=Math.min(.05,(t-tp)/1000);tp=t;if(pv){pdraw(dt*1000);return}
 if(!started){let k=0;const c0=Math.round(cur);for(let i=0;i<24;i++)k+=blobs.has(Math.min(N-1,c0+i));$('#load').style.setProperty('--p',k/24*100+'%');if(k===24&&bm.size>8&&t-T0>500||t-T0>12000&&bm.size){started=true;$('#load').classList.add('rdy');$('#go').disabled=false;$('#go').focus({preventScroll:true})}}
 if(auto){let v=SP;for(const s of STOP){const d=s-pos;if(Math.abs(d)<2.4)v=Math.min(v,.3+Math.abs(d)*.5)}v=Math.min(v,(LEN-pos)*1.2+.05);const L=fence()[1];if(L<LEN)v=L-pos<.008?0:Math.min(v,(L-pos)*3+.03);if(car&&(busy||!car.open||t<go2))v=0;
  const ready=bm.has(Math.min(N-1,Math.floor(cur)+3));
  // لو تأخر النت تبطّئ الكاميرا بهدوء بدل ما توقف وتمشي
  if(fr%6===0){const c=Math.floor(cur);let n=c;while(n<N-1&&n<c+60&&blobs.has(n+1))n++;buf=n>=N-1?9:(S[n]-pos)/SP;if(buf<.5)low=true;else if(buf>2.4)low=false}
  v*=low?cl((buf-.5)/2.4,.0,.6):cl((buf-.2)/1.8,.25,1);vel+=((ready?v:0)-vel)*(1-Math.exp(-dt*2.4));{const n=pos+vel*dt,c=Math.max(L,pos);if(n>=c)vel=0;pos=Math.min(c,n)}if(!tch||fr%30===0)sync();if(pos>=LEN-.02){setAuto(false);$('#end').scrollIntoView({behavior:calm?'auto':'smooth'})}}
 else{ // نابض مخمّد: السحب يحدد الوجهة والكاميرا تلحقها بنعومة وبسرعة قصوى معقولة
  const w=calm?30:5.2,fc=fence(),g=cl(target(),fc[0],fc[1]);if(busy)vel=0;else{if(Math.abs(g-pos)>26){pos=g-Math.sign(g-pos)*5;vel=0}
  const a=w*w*(g-pos)-2*w*vel;vel=cl(vel+a*dt,-6,6);pos=cl(pos+vel*dt,0,LEN);if(Math.abs(g-pos)<.002&&Math.abs(vel)<.01){pos=g;vel=0}}}
 lift(t);{const on=car&&g3&&lite,Z=on?1.45:1,go=on?Math.max(0,214-Math.min(640,1200*W/H)/2/1.45):0,e=calm?1:1-Math.exp(-dt*3.2),q=pan+zm*1e3;pan+=(go-pan)*e;zm+=(Z-zm)*e;if(Math.abs(go-pan)<.05)pan=go;if(Math.abs(Z-zm)<.0005)zm=Z;if(q!==pan+zm*1e3){last='';cab.style.setProperty('--pan',pan*zm/11.7+'%');cab.style.setProperty('--zm',zm)}}
 if(Math.abs(vel)>.05)dir=vel<0?-1:1;cur=idx(pos);if(fr++%2===0)pump();
 if(frz)return;const i=Math.floor(cur),f=cur-i,[b,d]=near(f>.5?i+1:i),A=bm.get(i),B=bm.get(i+1);let k;
 if(A&&B&&f>.004){k=id(A)+'_'+id(B)+f.toFixed(3);if(k!==last)paint(A,B,f,fsv(i))}else if(b){k=''+id(b);if(k!==last)paint(b)}if(k)last=k;
 bar.firstElementChild.style.transform=`scaleX(${(pos/LEN).toFixed(4)})`;if(fr%20===0)bar.setAttribute('aria-valuenow',Math.round(pos/LEN*100));
 const st=STOP.findIndex(s=>Math.abs(pos-s)<1.6);$('#look').classList.toggle('on',st>=0);room=st;const fk=FLR.findLastIndex(v=>v+IN<=pos+.01);if(fk!==flk){flk=fk;$$('#fl button').forEach((b,i)=>b.classList.toggle('on',i===fk))}if(fr%10===0)document.documentElement.classList.toggle('done',scrollY>max()+innerHeight*.55)};
// ---- نظرة 360 داخل المكتب
const PN=WALK.PANO;let room=-1,pv=null,gl,ux={},tex,yaw=0,pit=0,fov=84,vy=0,vp=0,pk='',P=new Map();const pc=$('#pv canvas');
const ginit=()=>{gl=pc.getContext('webgl2',{antialias:false})||pc.getContext('webgl',{antialias:false});if(!gl)return false;const pr=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o)};
 sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}');sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D s;uniform vec2 k;uniform vec2 a;uniform float r;void main(){vec3 d=normalize(vec3(v.x*k.x,1.,v.y*k.y));float c=cos(a.y),n=sin(a.y);d=vec3(d.x,d.y*c-d.z*n,d.y*n+d.z*c);float y=atan(d.x,d.y)+a.x;gl_FragColor=texture2D(s,vec2(fract(.5+r*y/6.2831853),.5-asin(clamp(d.z,-1.,1.))/3.14159265));}`);
 gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);for(const u of['k','a','r'])ux[u]=gl.getUniformLocation(pr,u);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return true};
let back=null;
// ---- مخطط المكاتب: يفتح فوق الجولة من أي مكان ويرجع لنفس الموضع
const pn=$('#pn'),panel=(v,f=true)=>{if(v)setAuto(false);const y=scrollY;pn.hidden=!v;for(const e of $$('#stage,.logo,#ui,#fl,#pb,#end'))e.inert=v;document.documentElement.style.overflow=v?'hidden':'';if(scrollY!==y)scrollTo({top:y,behavior:'instant'});if(f)(v?$('#nx'):$('#pb')).focus({preventScroll:true})};
$('#pb').onclick=()=>panel(true);$('#nx').onclick=()=>panel(false);
const view=async(n,y,p,mir,cap)=>{if(!gl&&!ginit())return;setAuto(false);const m=new Image();m.src=`pano/${n}.webp`;const c=$('#pt');cut.classList.toggle('on',!!cap);try{await m.decode()}catch{cut.classList.remove('on');return}
 back=cap?[scrollY,document.activeElement]:null;c.hidden=!cap;if(cap)c.innerHTML=cap;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);gl.uniform1f(ux.r,mir?-1:1);yaw=mir?-y:y;pit=p;fov=small?96:84;vy=calm?0:.00016;vp=0;pk='';document.documentElement.style.overflow='hidden';pv={n};$('#pv').hidden=false;$('#px').focus({preventScroll:true});requestAnimationFrame(()=>cut.classList.remove('on'))};
$('#look').onclick=()=>{if(room>=0){const o=PN[room];view(o.n,o.y,o.p,0)}};
const shut=()=>{pv=null;$('#pv').hidden=true;document.documentElement.style.overflow=pn.hidden?'':'hidden';if(back){scrollTo({top:back[0],behavior:'instant'});$('#info button')?.focus({preventScroll:true})}else{scrollTo(0,pos/LEN*max());$('#look').focus({preventScroll:true})}};$('#px').onclick=shut;
const pdraw=dt=>{const d=Math.min(devicePixelRatio||1,1.75),w=Math.round(pc.clientWidth*d),h=Math.round(pc.clientHeight*d);if(pc.width!==w||pc.height!==h){pc.width=w;pc.height=h}if(!P.size){yaw+=vy*dt;pit=cl(pit+vp*dt,-1.2,1.2);const f=Math.exp(-dt*.004);if(Math.abs(vy)>.00017||vp){vy*=f;vp*=f}}const k=[yaw,pit,fov,w,h].join();if(k===pk)return;pk=k;gl.viewport(0,0,w,h);const t=Math.tan(fov*Math.PI/360),as=w/h;gl.uniform2f(ux.k,...(as>16/9?[t,t/as]:as<1?[t*.96*as,t*.96]:[t*9/16*as,t*9/16]));gl.uniform2f(ux.a,yaw,pit);gl.drawArrays(gl.TRIANGLES,0,3)};
pc.onpointerdown=e=>{pc.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);vy=vp=0};
pc.onpointermove=e=>{const a=P.get(e.pointerId);if(!a)return;const k=fov/84*1.9/Math.max(innerWidth,innerHeight*1.2);if(P.size===1){const dx=(a[0]-e.clientX)*k,dy=(e.clientY-a[1])*k;yaw+=dx;pit=cl(pit+dy,-1.2,1.2);vy=cl(dx/16,-.0018,.0018);vp=cl(dy/16,-.0005,.0005)}else{const b=[...P].find(([i])=>i!==e.pointerId)[1],g=p=>Math.hypot(p[0]-b[0],p[1]-b[1]);fov=cl(fov*g(a)/g([e.clientX,e.clientY]),45,105)}P.set(e.pointerId,[e.clientX,e.clientY])};
pc.onpointerup=pc.onpointercancel=e=>P.delete(e.pointerId);pc.addEventListener('wheel',e=>{e.preventDefault();fov=cl(fov+e.deltaY*.04,45,105)},{passive:false});
addEventListener('keydown',e=>{if(!pv){if(e.key==='Escape'&&!pn.hidden)panel(false);return}if(e.key==='Escape')shut();const m={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(m){e.preventDefault();vy=vp=0;yaw+=m[0];pit=cl(pit+m[1],-1.2,1.2)}if(e.key==='Tab'){e.preventDefault();$('#px').focus()}});
if('scrollRestoration'in history)history.scrollRestoration='manual';let sz='';addEventListener('resize',()=>{const z=cv.clientWidth+'x'+cv.clientHeight;if(z===sz)return;sz=z;const p=pos;if(lite&&asp()>RT+.01){held=near(Math.round(cur))[0];lite=false;document.documentElement.classList.remove('tall');pan=0;zm=1;cab.style.cssText='';blobs.clear();for(const b of bm.values())if(b!==held){b.close();b.fl?.close()}bm.clear()}size();scrollTo(0,p/LEN*max())});g3init();size();requestAnimationFrame(tick);
const FL={L1:'الدور الأول',L2:'الدور الثاني',L3:'الدور الثالث',L4:'الدور الرابع'};let fl='L1',pick=null;const at=u=>UID.indexOf(u);
const info=()=>{const U=PLANS[fl].u,e=$('#info');if(pick===null){const A=U.map(u=>u[1]);e.innerHTML=`<p>${FL[fl]}</p><b>${U.length} مكتبًا</b><p>المساحات من ${Math.min(...A)} إلى ${Math.max(...A)} م²</p>`.replace('>8 مكتبًا','>8 مكاتب');return}const u=U[pick],k=at(u[0]);e.innerHTML=`<p>مكتب ${String(u[0]).padStart(2,'0')}</p><b>${u[1]} م²</b><p>${FL[fl]}</p>`+`<button class="btn" type="button">عرض المكتب</button>`;e.querySelector('button').onclick=async ev=>{const b=ev.currentTarget;if(k>=0){panel(false,false);jump(WALK.ENT[k]+IN);setTimeout(()=>setAuto(true),1500)}else{b.disabled=true;const v=VIEW[u[0]];await view(v[0],v[2],0,v[1],`مكتب ${u[0]} بمساحة ${u[1]} م²`+(v[3]?'<small>نموذج مشابه</small>':''));b.disabled=false}}};
const plan=()=>{const P=PLANS[fl];$('#plan').innerHTML=`<svg viewBox="${P.v.join(' ')}" role="group" aria-label="${FL[fl]}">${P.o.map(o=>`<path class="co" d="${o[1]}"/>`).join('')}${P.u.map((u,i)=>`<path class="un${i===pick?' sel':''}" data-i="${i}" tabindex="0" role="button" aria-label="مكتب ${u[0]} مساحته ${u[1]} م²" d="${u[3]}"/>`).join('')}${P.u.map((u,i)=>`<text class="${i===pick?'s':''}" x="${u[4]}" y="${u[5]}">${u[0]}</text>`).join('')}</svg>`;$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.f===fl));$('#ls').innerHTML=P.u.map((u,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===pick}" aria-label="مكتب ${u[0]}">${u[0]}</button>`).join('');$('#info').classList.toggle('sel',pick!==null);info()};$('#ls').onclick=e=>{const b=e.target.closest('button');if(b){pick=+b.dataset.i;plan();$(`#ls [data-i="${pick}"]`).focus({preventScroll:true})}};
$('#tabs').innerHTML=Object.keys(FL).map(f=>`<button type="button" role="tab" data-f="${f}">${FL[f]}<small>${PLANS[f].u.length}</small></button>`).join('');$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){fl=b.dataset.f;pick=null;plan()}};
const choose=e=>{const u=e.target.closest('.un');if(u){pick=+u.dataset.i;plan()}};$('#plan').onclick=choose;$('#plan').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const i=e.target.dataset.i;choose(e);$(`#plan .un[data-i="${i}"]`)?.focus()}};plan();
window.__t={jump,has:i=>bm.has(i),go(s){scrollTo({top:s/LEN*max(),behavior:'instant'});pos=s;vel=0},get s(){return{pos,vel,cur,auto,bm:bm.size,blobs:blobs.size,LEN,N,STOP}}};
})();
