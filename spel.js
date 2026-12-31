/* ---------- basis ---------- */
const COLORS=[['rood','Rood','#e8112d'],['oranje','Oranje','#ff7a00'],['geel','Geel','#ffd800'],['limoen','Limoen','#a8e000'],['groen','Groen','#0a9b3c'],['turquoise','Turquoise','#00c2a8'],['lichtblauw','Lichtblauw','#4cc3ff'],['blauw','Blauw','#1464f4'],['marine','Marineblauw','#25348c'],['paars','Paars','#7a2be2'],['magenta','Magenta','#e0119d'],['roze','Roze','#ff9ec7'],['bruin','Bruin','#8f5426'],['grijs','Grijs','#8d949e'],['wit','Wit','#ffffff']];
const hex=id=>(COLORS.find(c=>c[0]===id)||COLORS[13])[2];
const licht=id=>['geel','limoen','turquoise','lichtblauw','roze','wit','oranje'].includes(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(een|de|het|n)\s+/,'').replace(/[^a-z0-9]/g,'');
const schud=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PL0=[['kai','Kai','blauw'],['ian','Ian','groen'],['jort','Jort','oranje'],['dennis','Dennis','paars'],['cas','Cas','geel']];
const SPEL={klap:'Klapband',dummy:'In-Stink-Antwoorden',imp:'Imposter in de paddock',quiz:'Pubquiz'};
const komma=(ms,d=2)=>(ms/1000).toFixed(d).replace('.',',');
const mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const parse=v=>{try{return typeof v==='string'?JSON.parse(v):null}catch{return null}};

/* ---------- verbinding ----------
   Beide varianten kennen: on(pad,fn) set(pad,waarde) push(pad,waarde) weg(pad) now() status(fn) aanwezig(pad) */
function memNet(vertraging=0){const t={},subs=[];
  const lees=p=>{const kids=Object.keys(t).filter(k=>k.startsWith(p+'/'));if(kids.length){const o={};kids.forEach(k=>o[k.slice(p.length+1)]=t[k]);return o}return t[p]??null};
  const meld=p=>subs.forEach(s=>{if(s.p===p||p.startsWith(s.p+'/'))setTimeout(()=>s.f(lees(s.p)),vertraging)});
  return {on(p,f){const s={p,f};subs.push(s);setTimeout(()=>f(lees(p)),0);return()=>subs.splice(subs.indexOf(s),1)},
    async set(p,v){if(v==null)delete t[p];else t[p]=v;meld(p)},async push(p,v){return this.set(p+'/'+Date.now()+uid(),v)},async weg(p){return this.set(p,null)},
    now:()=>Date.now(),status(f){f('online')},aanwezig(p){this.set(p,true)},t}}
function fbNet(url,kamer){
  const db=firebase.initializeApp({databaseURL:url},'a'+uid()).database(),ref=p=>db.ref(kamer+'/'+p),TS=firebase.database.ServerValue.TIMESTAMP;
  let off=0,klok=false,st='zoeken';const ss=new Set(),aan=new Set(),mij='t/'+uid();
  const zet=s=>{st=s;ss.forEach(f=>f(s))};
  /* eigen klok gelijkzetten: halve reistijd eraf, beste van zes metingen. Firebase zelf corrigeert dat niet. */
  async function sync(){let best=1e9,o=off;try{for(let i=0;i<6;i++){const a=Date.now();await ref(mij).set(TS);const b=Date.now(),v=(await ref(mij).get()).val();if(v&&b-a<best){best=b-a;o=v-(a+b)/2}}off=o;klok=true;ref(mij).remove()}catch(e){if(/permission/i.test(e?.code+' '+e?.message))return zet('dicht'),false}return true}
  db.ref('.info/connected').on('value',s=>{if(s.val()){aan.forEach(p=>{const r=ref(p);r.onDisconnect().remove();r.set(true)});sync().then(ok=>ok&&zet('online'))}else zet(klok?'weg':'zoeken')});
  setInterval(()=>st==='online'&&sync(),120000);
  /* telefoon wordt wakker: verbinding meteen vernieuwen */
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){db.goOffline();db.goOnline()}});
  return {on(p,f){const r=ref(p),h=s=>f(s.val());r.on('value',h);return()=>r.off('value',h)},set:(p,v)=>ref(p).set(v),push:(p,v)=>ref(p).push(v),weg:p=>ref(p).remove(),
    now:()=>Date.now()+off,status(f){ss.add(f);f(st)},aanwezig(p){aan.add(p);if(st==='online'){const r=ref(p);r.onDisconnect().remove();r.set(true)}}}}

/* ---------- spelleider: draait op het tv-scherm en is als enige de baas over de stand ---------- */
function Motor(net,inhoud){
  const ik=uid();let actief=false,s=null,x=null,klaar=0,inn={};const pids=()=>s.pl.map(p=>p.id);
  const nieuw=()=>({g:'lobby',ph:'lobby',k:uid(),pl:PL0.map(([id,n,c])=>({id,n,c}))});
  const sync=()=>{net.set('s',JSON.stringify(s));net.set('x',JSON.stringify(x))};
  const fase=(ph,extra={},duur)=>{Object.assign(s,{ph,k:uid(),in:[],tot:duur?net.now()+duur:0},extra);sync()};
  /* gelijke punten: de beslisser van het spel (s.tb_), daarna gedeelde plek */
  const TB={klap:t=>[t[0]===1?'1 racewinst':t[0]+' racewinsten','totale marge '+komma(-t[1],1)+' s'],dummy:t=>['liet '+t[0]+' keer iemand intrappen'],imp:t=>[t[0]+' keer goed gestemd']};
  const plekken=(tot,ids=pids())=>{const tv=id=>(s.tb_&&s.tb_[id])||[0,0],df=(a,b)=>{const x=tv(a.id),y=tv(b.id);return x[0]!==y[0]?0:x[1]!==y[1]?1:2},cmp=(a,b)=>{if(a.p!==b.p)return b.p-a.p;const i=df(a,b);return i>1?0:tv(b.id)[i]-tv(a.id)[i]};
    const l=ids.map(id=>({id,p:tot[id]||0})).sort(cmp);l.forEach(r=>{r.pl=1+l.filter(q=>cmp(q,r)<0).length;const z=l.filter(q=>q!==r&&q.p===r.p);if(z.length&&TB[s.g]){const t=TB[s.g](tv(r.id)),d=Math.max(...z.map(q=>df(q,r)));r.b=t.slice(0,Math.min(t.length,d>1?1:d+1)).join(', ')}});return l};
  const optel=(p)=>{for(const id in p)s.tot_[id]=(s.tot_[id]||0)+p[id]};
  const basis=g=>{const pl=s.pl;s={g,pl,n:0,tot_:{},tb_:{},tot:0};x={}};
  const tb=(id,i,d)=>{(s.tb_[id]=s.tb_[id]||[0,0])[i]+=d};

  const S={
    klap:{
      start(o){basis('klap');s.o={sec:o.sec||90,geheim:!!o.geheim};fase('uitleg')},
      heat(o){if(o){s.o={sec:o.sec||s.o.sec,geheim:!!o.geheim}}s.n++;const T=s.o.sec*1000*(s.o.geheim?.7+Math.random()*.6:1);x={T:Math.round(T),box:{}};fase('rij',{t0:net.now()+7500,zaad:Math.floor(Math.random()*1e6),doel:s.o.geheim?0:s.o.sec,te:null,res:null,geef:{}})},
      in(pid,v){if(s.ph==='rij'&&typeof v.box==='number'&&!(pid in x.box)){const t=v.box-s.t0;if(t<0)return;x.box[pid]=t;if(t<=x.T){s.in.push(pid)}sync()}
        if(s.ph==='uitslag'&&Array.isArray(v.to)){const r=s.res.find(q=>q.id===pid);if(r&&r.geef&&v.to.length<=r.geef.n){s.geef[pid]=v.to.filter(i=>pids().includes(i)&&i!==pid);sync()}}},
      tik(t){if(s.ph==='rij'){const e=t-s.t0;if(e>=x.T&&!s.te){s.te=pids().filter(p=>!s.in.includes(p));s.T=x.T;s.klapt=t;sync()}
          if(s.te&&t>s.klapt+4200)this.uitslag();
          else if(!s.te&&!s.snel&&s.in.length===pids().length&&e<x.T-4000){s.snel=t;s.T=x.T;sync()}
          if(s.snel&&!s.te&&t>s.snel+3500){s.te=[];s.klapt=t;sync()}}},
      uitslag(){const l=pids().map(id=>({id,t:x.box[id]??null})).map(r=>({...r,ok:r.t!=null&&r.t<=x.T})).sort((a,b)=>(b.ok-a.ok)||(b.t||0)-(a.t||0));
        const p={};l.forEach((r,i)=>{r.pl=r.ok?1+l.filter(q=>q.ok&&q.t>r.t).length:0;r.d=r.t==null?null:x.T-r.t;r.p=r.ok?6-r.pl:0;p[r.id]=r.p;tb(r.id,0,r.ok&&r.pl===1?1:0);tb(r.id,1,-Math.round(r.ok?r.d:x.T));if(r.ok&&r.pl<4)r.geef=[{n:1,w:s.n===3?'zware shot':'middel shot'},{n:2,w:'lichte shots'},{n:1,w:'lichte shot'}][r.pl-1]});
        optel(p);s.snel=0;fase('uitslag',{res:l,T:x.T,geef:{}})},
      verder(o){if(s.ph==='uitleg'||s.ph==='uitslag')this.heat(o)}},
    dummy:{
      start(o){basis('dummy');x={rij:schud(inhoud.dummy.map((_,i)=>i))};s.max=Math.min(o.max||6,x.rij.length);fase('uitleg')},
      vraag(){const q=inhoud.dummy[x.rij[s.n]];s.n++;x.q=q;x.txt={};fase('typ',{q:q.q,opts:null,ons:null},75000)},
      in(pid,v){if(s.ph==='typ'&&typeof v.txt==='string'){const t=v.txt.trim().slice(0,60);if(!t)return;
          if([x.q.a,...(x.q.ook||[])].some(a=>norm(a)===norm(t))){net.set('msg/'+pid,JSON.stringify({k:s.k,m:'echt',n:uid()}));return}
          x.txt[pid]=t;if(!s.in.includes(pid))s.in.push(pid);net.set('msg/'+pid,JSON.stringify({k:s.k,m:'ok',n:uid()}));sync();if(s.in.length===pids().length)this.kies()}
        if(s.ph==='kies'&&s.opts.some(o=>o.id===v.o)&&!s.in.includes(pid)&&!x.op.find(o=>o.id===v.o).van.includes(pid)){x.st[pid]=v.o;s.in.push(pid);sync();if(s.in.length===pids().length)this.onthul()}},
      kies(){const op=[{id:uid(),t:x.q.a,echt:true,van:[]}];for(const [p,t] of Object.entries(x.txt)){const z=op.find(o=>norm(o.t)===norm(t));z?z.van.push(p):op.push({id:uid(),t,van:[p]})}
        for(const n of schud(x.q.nep))if(op.length<5&&!op.some(o=>norm(o.t)===norm(n)))op.push({id:uid(),t:n,van:[],huis:true});
        x.op=schud(op);x.st={};fase('kies',{opts:x.op.map(o=>({id:o.id,t:o.t}))},45000)},
      onthul(){const p={},l=x.op.map(o=>({...o,op:Object.keys(x.st).filter(i=>x.st[i]===o.id)}));
        l.forEach(o=>{if(o.echt)o.op.forEach(i=>p[i]=(p[i]||0)+2);else o.van.forEach(i=>{p[i]=(p[i]||0)+o.op.length;tb(i,0,o.op.length)})});optel(p);
        const nep=l.filter(o=>!o.echt&&o.op.length).sort((a,b)=>a.op.length-b.op.length);
        fase('onthul',{ons:[...nep,l.find(o=>o.echt)],rest:l.filter(o=>!o.echt&&!o.op.length),win:p,t0:net.now()+600})},
      tik(t){if(s.ph==='typ'&&t>s.tot)this.kies();else if(s.ph==='kies'&&t>s.tot)this.onthul()},
      verder(){if(s.ph==='uitleg')this.vraag();else if(s.ph==='typ')this.kies();else if(s.ph==='kies')this.onthul();else if(s.ph==='onthul')s.n>=s.max?eind():this.vraag()}},
    imp:{
      start(o){basis('imp');x={rij:schud(inhoud.woorden.map((_,i)=>i)),keer:{}};s.max=o.max||5;fase('uitleg')},
      ronde(){const [cat,w]=inhoud.woorden[x.rij[s.n%x.rij.length]];s.n++;x.w=w;{const k=pids().filter(p=>(x.keer[p]||0)<2);x.imp=k[Math.floor(Math.random()*k.length)];x.keer[x.imp]=(x.keer[x.imp]||0)+1}x.st={};fase('kaart',{r0:net.now(),cat,vol:schud(pids()),rnd:1,b:0,st:null,imp:null,w:null,raadt:null});
        pids().forEach(p=>net.set('priv/'+p,JSON.stringify({k:s.k,imp:p===x.imp,w:p===x.imp?null:w,cat})))},
      in(pid,v){if(s.ph==='kaart'&&v.gezien&&!s.in.includes(pid)){s.in.push(pid);sync();if(s.in.length===pids().length)this.hint()}
        if(s.ph==='hint'&&v.klaar&&s.vol[s.b]===pid)this.beurt();
        if(s.ph==='stem'&&pids().includes(v.o)&&v.o!==pid){x.st[pid]=v.o;if(!s.in.includes(pid))s.in.push(pid);sync();if(s.in.length===pids().length)this.onthul()}},
      hint(){fase('hint',{rnd:1,b:0})},
      beurt(){let b=s.b+1,r=s.rnd;if(b>=s.vol.length){b=0;r++}if(r>2)return fase('stem',{},75000);fase('hint',{rnd:r,b})},
      onthul(){const n={};Object.values(x.st).forEach(o=>n[o]=(n[o]||0)+1);const m=Math.max(0,...Object.values(n)),top=Object.keys(n).filter(o=>n[o]===m);x.gepakt=top.length===1&&top[0]===x.imp;
        fase('onthul',{st:{...x.st},top:top.length===1?top[0]:null,t0:net.now(),imp:x.imp,gepakt:x.gepakt,w:x.gepakt?null:x.w});if(!x.gepakt)this.punt(false)},
      punt(geraden){const p={};pids().forEach(i=>{if(i===x.imp)p[i]=x.gepakt?(geraden?2:0):3;else{p[i]=x.gepakt?(geraden?1:2):(x.st[i]===x.imp?1:0);tb(i,0,x.st[i]===x.imp?1:0)}});optel(p);s.win=p;s.w=x.w;s.raadt=x.gepakt?(geraden?'goed':'fout'):null;s.in=[];sync()},
      tik(t){if(s.ph==='stem'&&t>s.tot)this.onthul()},
      verder(o){if(s.ph==='uitleg')this.ronde();else if(s.ph==='kaart')this.hint();else if(s.ph==='hint')this.beurt();else if(s.ph==='stem')this.onthul();
        else if(s.ph==='onthul'){if(x.gepakt&&!s.raadt){if(o&&'goed' in o)this.punt(o.goed)}else s.n>=s.max?eind():this.ronde()}}},
    quiz:{
      start(o){basis('quiz');s.max=Math.min(o.max||99,inhoud.quiz.length);fase('uitleg')},
      vraag(){const q=inhoud.quiz[s.n];s.n++;x={q,a:{}};fase('vraag',{q:q.q,opts:q.options,sec:q.seconds||20,dub:q.points===2,t0:net.now()+3500,goed:null,win:null},3500+(q.seconds||20)*1000+700)},
      in(pid,v){if(s.ph==='vraag'&&Number.isInteger(v.o)&&typeof v.t==='number'&&!s.in.includes(pid)){const d=v.t-s.t0;if(d<0||d>s.sec*1000+300)return;x.a[pid]={o:v.o,d};s.in.push(pid);sync();if(s.in.length===pids().length)this.goed()}},
      goed(){const g=s.opts.indexOf(x.q.a),p={};for(const [i,a] of Object.entries(x.a))p[i]=a.o===g?Math.round((1000-(s.opts.length===2?200:500)*Math.min(1,a.d/(s.sec*1000)))*(x.q.points===2?2:1)):0;optel(p);fase('goed',{goed:g,ant:Object.fromEntries(Object.entries(x.a).map(([i,a])=>[i,a.o])),win:p})},
      tik(t){if(s.ph==='vraag'&&t>s.tot)this.goed()},
      verder(){if(s.ph==='uitleg')this.vraag();else if(s.ph==='vraag')this.goed();else if(s.ph==='goed')s.n>=s.max?eind():this.vraag()}}};
  const eind=()=>fase('eind',{lijst:plekken(s.tot_),t0:net.now()});
  function doe(c){
    if(c.a==='start'&&S[c.g]){S[c.g].start(c.o||{});if(c.o&&c.o.kort){s.kort=1;sync()}}
    else if(c.a==='verder'&&S[s.g]){if(s.ph==='eind')return naarLobby();if(c.k&&c.k!==s.k)return;S[s.g].verder(c.o)}
    else if(c.a==='eind'&&S[s.g]&&s.ph!=='eind')eind();
    else if(c.a==='lobby')naarLobby();
    else if(c.a==='kleur'){const p=s.pl.find(q=>q.id===c.p);if(!p||!COLORS.some(q=>q[0]===c.c)||s.pl.some(q=>q.id!==c.p&&q.c===c.c))return;p.c=c.c;sync()}}
  const naarLobby=()=>{const pl=s.pl;s={...nieuw(),pl};x={};sync()};
  net.on('eng',v=>{const was=actief;actief=v===ik;if(was&&!actief)api.over?.()});
  net.set('eng',ik);
  const geladen=()=>{if(++klaar<2)return;if(!s)s=nieuw();x=x||{};sync();api.klaar=true;api.op?.()};
  let l1,l2;l1=net.on('s',v=>{if(klaar<2&&!l1?.d){s=parse(v);if(l1)l1.d=1;geladen()}});l2=net.on('x',v=>{if(klaar<2&&!l2?.d){x=parse(v);if(l2)l2.d=1;geladen()}});
  const gezien=new Set();
  net.on('cmd',v=>{if(!v||!actief||klaar<2)return;for(const k of Object.keys(v).sort()){if(gezien.has(k))continue;gezien.add(k);const c=parse(v[k]);net.weg('cmd/'+k);if(c&&net.now()-(c.t||0)<15000)doe(c)}});
  net.on('in',v=>{inn=v||{};verwerk()});
  function verwerk(){if(!actief||klaar<2||!S[s.g])return;for(const pid of pids()){const v=parse(inn[pid]);if(v&&v.k===s.k&&v.id!==gezien['i'+pid]){gezien['i'+pid]=v.id;S[s.g].in(pid,v.v||{})}}}
  const iv=setInterval(()=>{if(actief&&klaar>=2&&S[s.g]?.tik)S[s.g].tik(net.now())},60);
  const api={stop(){clearInterval(iv)},doe,get s(){return s},get x(){return x}};return api}

/* ---------- tekeningen en teksten ---------- */
let bandN=0;
const band=p=>{const c=p.hex||hex(p.c),n='b'+(++bandN);return `<svg class="band" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="${n}a" d="M21 100a79 79 0 0 1 158 0"/><path id="${n}b" d="M12 100a88 88 0 0 0 176 0"/><clipPath id="${n}c"><circle cx="100" cy="100" r="61"/></clipPath></defs><circle cx="100" cy="100" r="99" fill="#111114"/><circle cx="100" cy="100" r="93" fill="none" stroke="#26262c" stroke-width="3"/>
<path d="M173.3 61A83 83 0 0 1 141.5 171.900M58.500 171.900A83 83 0 0 1 26.700 61" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><text fill="${c}" font-size="19" font-weight="900" letter-spacing="1.5"><textPath href="#${n}a" startOffset="50%" text-anchor="middle">OUD &amp; NIEUW</textPath></text><text fill="${c}" font-size="19" font-weight="900" letter-spacing="3"><textPath href="#${n}b" startOffset="50%" text-anchor="middle">2027</textPath></text>
<circle cx="100" cy="100" r="66" fill="#c9ced6"/><g clip-path="url(#${n}c)"><circle cx="100" cy="100" r="62" fill="#4b5262"/><path d="M56 128C48 72 80 52 106 54C137 56 150 84 146 112L142 133Q118 144 80 141Z" fill="${c}"/><path d="M97 85Q127 81 146 94L147 115Q123 121 100 115Q91 100 97 85Z" fill="#14161c"/><path d="M104 91Q123 88 138 96L137 101Q121 94 104 98Z" fill="#fff7"/></g></svg>`};
const VORM=[['#d31a22','<path d="M20 4L37 35H3Z"/>'],['#1464d8','<path d="M20 2L38 20L20 38L2 20Z"/>'],['#a87400','<circle cx="20" cy="20" r="17"/>'],['#17803a','<path d="M4 4H36V36H4Z"/>']];
const vorm=i=>`<svg class="vorm" viewBox="0 0 40 40" fill="#fff">${VORM[i][1]}</svg>`;
const REGELS={
  klap:s=>[['Vijf auto\'s op een recht stuk, met banden die steeds kleiner worden','Druk op BOX BOX op je telefoon voordat de band klapt','Wie het dichtst voor de klap binnenkomt, wint de race','Te laat is verloren, en dus zelf een lichte shot','De klok op tv verdwijnt na tien seconden'],['<b>Shots uitdelen</b>','P1: 1 middel, in race 3 een zware','P2: 2 lichte, mag ook allebei aan één persoon','P3: 1 lichte','<b>Punten per race</b>','5, 4, 3, 2 en 1. Te laat is 0']],
  dummy:s=>[['Je krijgt een rare vraag over iets dat echt gebeurd is','Typ op je telefoon een nepantwoord dat echt lijkt','Alle antwoorden komen door elkaar op tv, het echte ook','Kies wat volgens jou waar is'],['<b>Punten</b>','2 als je het echte antwoord kiest','1 voor iedereen die in jouw antwoord trapt']],
  imp:s=>[['Iedereen krijgt hetzelfde geheime woord, behalve de imposter','Geef om de beurt één hint, twee rondes lang','Te duidelijk? Dan weet de imposter het woord ook','Stem daarna op je telefoon wie de imposter is'],['<b>Imposter gepakt</b>','De rest krijgt 2 punten. Raadt de imposter het woord, dan is het 2 voor de imposter en 1 voor de rest','<b>Imposter ontsnapt</b>','3 punten voor de imposter, 1 voor wie goed stemde']],
  quiz:s=>[['De vraag staat op tv, je antwoord geef je op je telefoon','Snel en goed levert de meeste punten op','Fout of te laat is nul punten','Elke vijfde vraag telt dubbel'],['<b>Punten</b>','500 tot 1000 per goed antwoord, hoe sneller hoe meer']]};
const SHOT={dummy:[['1 middel shot','1 lichte shot'],'1 middel shot of 1 strafpunt'],quiz:[['1 zware shot','1 middel shot','1 lichte shot'],'1 middel shot of 1 strafpunt']};SHOT.imp=SHOT.dummy;
/* wie deelt uit na de einduitslag: [{ids,t}]. Gedeelde plek: allebei. De laatste kiest alleen als hij zelf niets uitdeelt. */
const shots=s=>{const R=SHOT[s.g];if(!R||!s.lijst)return [];const [g,k]=R,uit=[],bij=n=>s.lijst.filter(r=>r.pl===n).map(r=>r.id);
  const m=Math.max(...s.lijst.map(r=>r.pl));g.forEach((w,i)=>{const ids=i+1<m||m<2?bij(i+1):[];if(ids.length)uit.push({ids,t:(ids.length>1?'geven elk ':'geeft ')+w})});
  if(m>1){const ids=bij(m);uit.push({ids,t:(ids.length>1?'kiezen elk: ':'kiest: ')+k})}return uit};
const shotZin=(s,b=x=>x)=>shots(s).map(r=>b(esc(en(r.ids.map(i=>naam(s,i)))))+' '+r.t+'.').join(' ');
const naam=(s,id)=>s.pl.find(p=>p.id===id)?.n||'?',P=(s,id)=>s.pl.find(p=>p.id===id);
const en=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' en '+l[l.length-1];


/* ---------- geluid ---------- */
const Snd={c:null,start(){try{this.c=this.c||new (window.AudioContext||window.webkitAudioContext)();this.c.resume()}catch{}},
  t(f,d=.2,ty='square',v=.12,w=0,f2){const c=this.c;if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+w;o.type=ty;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.02)},
  ruis(d,v,f){const c=this.c;if(!c)return;const b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2;const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(c.destination);s.start()},
  goed(){this.t(660,.14,'triangle',.25);this.t(990,.3,'triangle',.25,.13)},klap(){this.ruis(1.4,1.1,900);this.t(110,.7,'sawtooth',.3,0,38)},fan(){[523,659,784,1047].forEach((f,i)=>this.t(f,i===3?.8:.18,'triangle',.25,i*.17))},tik(){this.t(900,.05,'square',.05)},
  motor(aan,p=0){const c=this.c;if(!c)return;if(aan&&!this.m){const o=[1,1.5,.5].map(h=>{const x=c.createOscillator();x.type='sawtooth';x.frequency.value=180*h;x.h=h;return x}),f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.value=1100;g.gain.value=.05;o.forEach(x=>{x.connect(f);x.start()});f.connect(g).connect(c.destination);this.m={o,g}}
    if(this.m&&aan)this.m.o.forEach(x=>x.frequency.setTargetAtTime((170+p*150+18*Math.sin(c.currentTime*3))*x.h,c.currentTime,.1));if(!aan&&this.m){const m=this.m;this.m=null;m.g.gain.setTargetAtTime(0,c.currentTime,.25);m.o.forEach(x=>x.stop(c.currentTime+1.5))}}};

/* ---------- tv-scherm ---------- */
function TV(el,net,{inhoud,url='',qr='',q=1,motor}={}){
  el.innerHTML='<div class="tvw"><div class="st"></div></div>';const w=el.firstChild,st=w.firstChild,M=motor||Motor(net,inhoud);let s=null,k='',aan={},d3=null,cv=null,klapte='',lamp=-1,pr=-1,raf,laatst=0,stop=false;
  const $=x=>st.querySelector(x),$$=x=>[...st.querySelectorAll(x)];
  const past=()=>{const f=Math.min(w.clientWidth/1920,w.clientHeight/1080)||.01;st.style.transform=`translate(${(w.clientWidth-1920*f)/2}px,${(w.clientHeight-1080*f)/2}px) scale(${f})`};new ResizeObserver(past).observe(w);past();
  const kop=(t,sub='')=>`<header class="kop"><b>${esc(t)}</b>${sub?`<span>${esc(sub)}</span>`:''}<i></i></header>`;
  const voet=(tel=true)=>`<div class="voet">${s.pl.map(p=>`<div class="p" data-p="${p.id}">${band(p)}<span>${esc(p.n)}</span></div>`).join('')}${tel?'<div class="tel"></div>':''}</div>${tel?'<div class="balk"></div>':''}`;
  const tussen=(win,extra)=>`<div class="voet">${[...s.pl].map(p=>`<div class="p ja">${band(p)}<span>${esc(p.n)}<br><em>${win?.[p.id]?'+'+win[p.id]:'0'}</em>${extra?'':` <small>totaal ${s.tot_[p.id]||0}</small>`}</span></div>`).join('')}</div>`;
  const V={
    lobby:()=>kop('Grand Prix van Oud & Nieuw','Coureurs melden zich')+`<div class="vlak lob" style="height:988px"><div><h1>Welkom bij de laatste race van 2026</h1><p class="on">Scan de code met je telefoon. Kies je naam en dezelfde kleur als op het scorebord.</p></div><div class="qr">${qr}${esc(url.replace(/^https?:\/\//,''))}</div><div class="rij5">${s.pl.map(p=>`<div data-on="${p.id}">${band(p)}${esc(p.n)}<small></small></div>`).join('')}</div></div>`,
    uitleg:()=>{const [r,z]=REGELS[s.g](s);if(s.kort)return kop('Volgende spel')+`<div class="vlak midden"><h1 style="font-size:150px">${SPEL[s.g]}</h1><p>Pak je telefoon erbij. We beginnen zo.</p></div>`;return kop('Volgende spel')+`<div class="vlak uitleg"><h1>${SPEL[s.g]}</h1><ol>${r.map((x,i)=>`<li style="animation-delay:${.3+i*.35}s">${esc(x)}</li>`).join('')}</ol><aside>${z.map(x=>`<div>${x}</div>`).join('')}</aside></div>`},
    rij:()=>kop('Klapband',`Race ${s.n}`)+`<div class="lampen">${'<i></i>'.repeat(5)}</div><div class="klok"></div><div class="hud">${s.pl.map(p=>`<div class="hk" data-h="${p.id}" style="--k:${hex(p.c)}"><div class="bw">${band(p)}</div><div>${esc(p.n)}<small>rijdt door</small></div></div>`).join('')}</div>`,
    uitslag:()=>kop('Klapband',`Uitslag race ${s.n}`)+`<div class="uitsl"><div class="tab">${s.res.map((r,i)=>{const p=P(s,r.id);return `<div class="${r.ok?'':'mis'}" style="--k:${hex(p.c)};animation-delay:${(s.res.length-i)*.35}s"><i>${r.ok?r.pl:'✕'}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.ok?komma(r.d)+'<small>seconden voor de klap</small>':r.t==null?'geklapt<small>niet gedrukt</small>':komma(-r.d)+'<small>seconden te laat</small>'}</span><u>+${r.p}</u></div>`}).join('')}</div><div class="zij"><h2>De band klapte na ${komma(s.T,1)} seconden</h2><div class="gf"></div></div></div>`,
    typ:()=>kop(SPEL.dummy,`Vraag ${s.n} van ${s.max}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="midden" style="height:auto"><p>Typ op je telefoon een nepantwoord dat echt lijkt</p></div>${voet()}</div>`,
    kies:()=>kop(SPEL.dummy,`Vraag ${s.n} van ${s.max}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts">${s.opts.map((o,i)=>`<div class="nw" style="animation-delay:${i*.35}s">${esc(o.t)}</div>`).join('')}</div>${voet()}</div>`,
    onthul:()=>s.g==='dummy'?kop(SPEL.dummy,`Vraag ${s.n} van ${s.max}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts">${s.opts.map(o=>`<div data-o="${o.id}"><span>${esc(o.t)}<small></small></span><div class="wie"></div></div>`).join('')}</div><div class="pt"></div></div>`
      :kop('Imposter in de paddock',`Ronde ${s.n} van ${s.max}`)+`<div class="vlak beurt"><div class="im"><div style="font-weight:900;font-size:520px;line-height:1;text-align:center;color:var(--red)">?</div></div><div><h1 class="ut">De stemmen</h1><div class="stem">${s.pl.map(p=>`<div>${band(p)}<span>${esc(p.n)} ${s.st[p.id]?'stemt op '+esc(naam(s,s.st[p.id])):'stemde niet'}</span></div>`).join('')}</div></div></div>`,
    kaart:()=>kop('Imposter in de paddock',`Ronde ${s.n} van ${s.max}`)+`<div class="vlak midden"><h1>Bekijk je geheime woord</h1><p>Categorie: ${esc(s.cat)}. Houd je telefoon verborgen.</p>${voet(false)}</div>`,
    hint:()=>{const p=P(s,s.vol[s.b]);return kop('Imposter in de paddock',`Hintronde ${s.rnd} van 2`)+`<div class="vlak beurt"><div>${band(p)}</div><div><h1>${esc(p.n)}</h1><p style="font-size:52px;margin-top:20px">Geef één hint van één woord</p><p style="color:var(--zacht);margin-top:16px;font-size:38px">Categorie: ${esc(s.cat)}</p><div class="volg">${s.vol.map((i,n)=>`<div class="${n===s.b?'nu':n<s.b?'was':''}">${band(P(s,i))}</div>`).join('')}</div></div></div>`},
    stem:()=>kop('Imposter in de paddock',`Ronde ${s.n} van ${s.max}`)+`<div class="vlak midden"><h1>Wie is de imposter?</h1><p>Overleg hardop en stem op je telefoon</p>${voet()}</div>`,
    vraag:()=>kop('Pubquiz',`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts" style="visibility:hidden">${s.opts.map((o,i)=>`<div data-i="${i}" style="--q:${VORM[i][0]}">${vorm(i)}<span>${esc(o)}</span></div>`).join('')}</div>${voet()}</div>`,
    goed:()=>kop('Pubquiz',`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts">${s.opts.map((o,i)=>`<div class="${i===s.goed?'goed':'dof'}" style="--q:${VORM[i][0]}">${vorm(i)}<span>${esc(o)}</span><div class="wie">${s.pl.filter(p=>s.ant[p.id]===i).map(band).join('')}</div></div>`).join('')}</div>${tussen(s.win)}</div>`,
    eind:()=>kop(SPEL[s.g],'Einduitslag')+`<div class="vlak"><div class="tab pod">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div style="--k:${hex(p.c)};animation-delay:${(s.lijst.length-i)*.7}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.p}<small>${s.g==='klap'?'racepunten':s.g==='quiz'?'quizpunten':r.p===1?'punt in dit spel':'punten in dit spel'}${r.b?', '+esc(r.b):''}</small></span></div>`}).join('')}</div>${SHOT[s.g]?`<p class="shots" style="animation:in .6s ${(s.lijst.length+1.4)*.7}s both">${shotZin(s,x=>'<b>'+x+'</b>')}</p>`:''}</div>`};
  const vullen=()=>{const o=$('.gf');if(!o)return;const mis=s.res.filter(r=>!r.ok).map(r=>naam(s,r.id));o.className='gf zij';o.innerHTML=s.res.filter(r=>r.geef).map(r=>{const t=s.geef[r.id];return `<p><b>${esc(naam(s,r.id))}</b> ${t?.length?(u=>u.length>1?`geeft <b>${esc(en(u.map(i=>naam(s,i))))}</b> elk ${esc('1 '+r.geef.w.replace(/shots$/,'shot'))}`:`geeft ${esc(t.length+' '+(t.length>1?r.geef.w:r.geef.w.replace(/shots$/,'shot')))} aan <b>${esc(naam(s,u[0]))}</b>`)([...new Set(t)]):`mag ${r.geef.n} ${r.geef.w} uitdelen`}</p>`}).join('')+(mis.length?`<p class="drink"><b>${esc(en(mis))}</b> ${mis.length>1?'waren':'was'} te laat en ${mis.length>1?'nemen allemaal':'neemt'} een lichte shot</p>`:'')};
  const bij=()=>{$$('.voet [data-p]').forEach(o=>{const n=s.in.includes(o.dataset.p);if(n&&!o.classList.contains('ja'))Snd.tik();o.classList.toggle('ja',n)});
    $$('[data-on]').forEach(o=>{const a=!!aan[o.dataset.on];o.className=a?'aan':'uit';o.querySelector('small').textContent=a?'verbonden':'nog niet verbonden'});
    if(s.ph==='uitslag')vullen();
    if(s.ph==='rij'){s.pl.forEach(p=>{const o=$(`[data-h="${p.id}"]`);if(!o)return;const b=s.in.includes(p.id),x=s.te?.includes(p.id);if(b&&!o.classList.contains('box')){o.classList.add('box');o.querySelector('small').textContent='in de pits';Snd.t(1250,.1,'square',.12);Snd.t(1250,.1,'square',.12,.14);d3?.naarBox(p.id)}
        if(x&&!o.classList.contains('knal')){o.classList.add('knal');o.querySelector('small').textContent='band geklapt';d3?.klap(p.id)}});
      if(s.te&&klapte!==s.k){klapte=s.k;Snd.motor(false);Snd.klap();const g=document.createElement('div');g.className='groot';g.textContent=s.te.length?'KLAP!':'Iedereen op tijd';if(!s.te.length)g.style.fontSize='170px';st.append(g)}}
    if(s.ph==='onthul'&&s.g==='imp'&&s.raadt!=null)imp()};
  const imp=()=>{const o=$('.ut');if(!o)return;const p=P(s,s.imp);$('.im').innerHTML=band(p);o.textContent=`${p.n} is de imposter`;$('.stem').innerHTML=`<p style="font-size:50px;font-weight:900">${s.gepakt?'Gepakt!':'Ontsnapt!'}${s.w&&(s.raadt||!s.gepakt)?` Het woord was ${esc(s.w)}.`:''}</p>${s.gepakt&&!s.raadt?`<p style="font-size:42px">${esc(p.n)} mag nog één keer hardop het woord raden.</p>`:''}${s.raadt?`<p style="font-size:42px">De imposter raadde het ${s.raadt==='goed'?'goed':'fout'}.</p>`:''}${s.win&&(s.raadt||!s.gepakt)?tussen(s.win).replace('class="voet"','class="voet" style="flex-wrap:wrap;margin-top:30px"'):''}`};
  const teken=()=>{lamp=-1;pr=-1;Snd.motor(false);const kl=s.g==='klap'&&s.ph==='rij';if(cv&&!kl)cv.remove();[...st.children].forEach(c=>c!==cv&&c.remove());
    if(kl){if(!d3&&d3!==false&&window.Klap3D){try{cv=document.createElement('canvas');cv.className='d3';d3=new Klap3D(cv,q);d3.size(1920,1080)}catch(e){d3=false;cv=null}}
      if(d3){st.prepend(cv);d3.spelers(s.pl.map(p=>({...p,hex:hex(p.c)})));d3.begin(s)}}
    st.insertAdjacentHTML('beforeend',(V[s.ph]||V.lobby)());bij();if(s.ph==='eind')setTimeout(()=>Snd.fan(),s.lijst.length*700);if(s.ph==='uitslag'||s.ph==='goed')Snd.goed();stap=-1};
  let stap=-1;
  const lus=t=>{if(stop)return;raf=requestAnimationFrame(lus);const dt=(t-laatst)/1000||.016;laatst=t;if(!s)return;const n=net.now();
    if(s.ph==='rij'){let e=n-s.t0;const T=M.x?.T||s.T||(s.doel||90)*1000;let p=Math.max(0,e/T);if(s.snel){const u=Math.min(1,(n-s.snel)/3500),b=(s.snel-s.t0)/T;p=b+(1-b)*u;e=p*T}if(s.te)p=1;
      const l=Math.max(0,Math.min(5,Math.floor((e+6000)/1000)));if(e<0&&l!==lamp){lamp=l;$$('.lampen i').forEach((o,i)=>o.classList.toggle('aan',i<l));if(l)Snd.t(392,.25)}if(e>=0&&lamp!==9){lamp=9;$$('.lampen i').forEach(o=>o.classList.remove('aan'));$('.lampen').style.opacity=0;Snd.t(784,.8)}
      const m=klapMaat2(p,s.zaad)/1.4;$$('.hk .band').forEach(o=>o.style.transform=`scale(${m})`);
      const k=$('.klok');if(k)k.innerHTML=(s.snel||s.te)?`${komma(Math.min(e,T),1)}<small>iedereen binnen</small>`.replace(s.te&&s.te.length?/iedereen binnen/:/^$/,'band geklapt'):e<0?`${s.doel?mmss(s.doel):'?'}<small>${s.doel?'dan klapt de band':'geheim moment'}</small>`:e<10000?`${komma(e,1)}<small>${s.doel?'klapt op '+mmss(s.doel):'geheim moment'}</small>`:`${s.doel?mmss(s.doel):'?'}<small>klok uit, voel het zelf</small>`;
      if(e>0&&!s.te)Snd.motor(true,p);if(d3)d3.teken(dt,s.te?1e5:e,p)}
    if(s.tot){const r=Math.max(0,s.tot-n),q=s.ph==='vraag'?s.sec*1000:s.ph==='typ'||s.ph==='stem'?75000:45000,x=$('.tel'),b=$('.balk');const v=s.ph==='vraag'?Math.max(0,s.t0+q-n):r;if(b)b.style.transform=`scaleX(${Math.min(1,v/q)})`;const c=Math.ceil(v/1000);if(x&&c!==pr){x.textContent=Math.min(c,q/1000);if(c<=5&&c>0&&pr>0)Snd.t(440,.12);pr=c}}
    if(s.ph==='vraag'){const o=$('.opts');if(o&&n>=s.t0&&o.style.visibility){o.style.visibility='';Snd.t(880,.2)}}
    if(s.ph==='onthul'&&s.g==='dummy'){const i=Math.floor((n-s.t0)/3300);if(i!==stap&&i>=0){const van=stap+1;stap=i;for(let j=van;j<=Math.min(i,s.ons.length-1);j++){const o=s.ons[j],e=$(`[data-o="${o.id}"]`);if(!e)continue;e.classList.add(o.echt?'goed':'dof');e.style.opacity=1;if(!o.echt)e.style.background='#4a1311';
          e.querySelector('small').textContent=o.echt?'Het echte antwoord':o.van.length?'Verzonnen door '+en(o.van.map(z=>naam(s,z))):'Verzonnen door de wedstrijdleiding';e.querySelector('.wie').innerHTML=o.op.map(z=>band(P(s,z))).join('');j===i&&(o.echt?Snd.fan():Snd.t(300,.35,'triangle',.2,0,180))}
        if(i>=s.ons.length&&!$('.pt').innerHTML){$('.pt').innerHTML=tussen(s.win);for(const o of s.rest||[]){const e=$(`[data-o="${o.id}"]`);if(e){e.style.opacity=.5;e.querySelector('small').textContent=o.van.length?'Verzonnen door '+en(o.van.map(z=>naam(s,z))):'Verzonnen door de wedstrijdleiding'}}}}}
    if(s.ph==='onthul'&&s.g==='imp'&&stap<0&&n-s.t0>5000){stap=1;imp();s.gepakt?Snd.fan():Snd.t(300,.7,'sawtooth',.2,0,90)}};
  net.on('s',v=>{const n=parse(v);if(!n)return;const oud=s;s=n;if(n.k!==k||(oud&&JSON.stringify(oud.pl)!==JSON.stringify(n.pl))){k=n.k;teken()}else bij()});
  net.on('aan',v=>{aan=v||{};s&&bij()});raf=requestAnimationFrame(lus);
  M.over=()=>{stop=true;Snd.motor(false);el.innerHTML='<div class="tel1"><div class="tm"><div class="mid"><h2>Het tv-scherm is op een ander apparaat geopend</h2><p>Ververs deze pagina om het hierheen terug te halen.</p></div></div></div>'};
  return {M,get d3(){return d3}}}
const klapMaat2=(p,z)=>window.klapMaat?window.klapMaat(p,z||1):1.32-.8*p;

/* ---------- telefoon ---------- */
function Telefoon(el,net,{pid=null,vast=false}={}){
  let s=null,k='',priv=null,msg=null,wie=pid,aan={},st='online',lok={},gekozen=[],timer;const ls={get(){try{return vast?null:localStorage.getItem('gp:wie')}catch{return null}},set(v){try{!vast&&(v?localStorage.setItem('gp:wie',v):localStorage.removeItem('gp:wie'))}catch{}}};
  if(!wie)wie=ls.get();const inst=uid();
  el.innerHTML='<div class="tel1"><div class="th"></div><div class="tm"></div><div class="weg" hidden>Verbinding kwijt, even geduld</div></div>';const root=el.firstChild,th=root.querySelector('.th'),tm=root.querySelector('.tm'),$=x=>root.querySelector(x);
  const stuur=v=>{lok[s.k]=v;net.set('in/'+wie,JSON.stringify({k:s.k,id:uid(),v}));tril()};
  const tril=()=>{try{navigator.vibrate?.(40)}catch{}};
  const cmd=(a,o={})=>net.push('cmd',JSON.stringify({a,t:net.now(),...o}));
  const mij=()=>P(s,wie),kleur=()=>{const p=mij();root.style.setProperty('--k',hex(p.c));root.style.setProperty('--kt',licht(p.c)?'#111':'#fff')};
  const kies=id=>{wie=id;ls.set(id);net.aanwezig('aan/'+id);privaat();teken()};
  let l1,l2;const privaat=()=>{l1?.();l2?.();l1=net.on('priv/'+wie,v=>{priv=parse(v);if(s?.ph==='kaart')teken()});l2=net.on('msg/'+wie,v=>{msg=parse(v);if(s&&msg?.k===s.k)teken()})};
  const wacht=(t,sub='')=>`<div class="mid">${band(mij())}<h2>${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>`;
  const V={
    lobby:()=>`<h2>Welkom, ${esc(mij().n)}</h2><p>Kies dezelfde kleur als op het scorebord. Grijs gemaakte kleuren zijn al bezet.</p><div class="kl">${COLORS.map(c=>`<button data-c="${c[0]}" aria-label="${c[1]}" style="background:${c[2]}" class="${mij().c===c[0]?'aan':''}" ${s.pl.some(p=>p.id!==wie&&p.c===c[0])?'disabled':''}></button>`).join('')}</div><p>Laat deze pagina openstaan. Het eerste spel verschijnt hier vanzelf.</p>${vast?'':'<button class="kn" data-a="wissel">Ik ben iemand anders</button>'}`,
    uitleg:()=>wacht(SPEL[s.g],s.kort?'We beginnen zo':'Kijk op de tv voor de spelregels'),
    rij:()=>{if(lok[s.k]?.box)return s.te?wacht(s.te.includes(wie)?'Te laat, je band is geklapt':'Op tijd binnen','Kijk op de tv voor de uitslag'):wacht('Je staat in de pits','Wachten tot de band klapt');if(s.te)return wacht('Te laat, je band is geklapt','Kijk op de tv');
      return net.now()<s.t0?`<div class="mid"><h2>${s.doel?`De band klapt na ${mmss(s.doel)}`:'De band klapt op een geheim moment'}</h2><div class="tl">${'<i></i>'.repeat(5)}</div><p>De knop verschijnt als de lampen uitgaan</p></div>`:'<button class="boxb" data-box>BOX<br>BOX<small>Druk vlak voordat de band klapt.<br>Je kunt maar één keer drukken.</small></button>'},
    uitslag:()=>{const r=s.res.find(q=>q.id===wie);if(!r?.geef)return wacht(r?.ok?`Je bent ${r.pl}e`:'Te laat, neem een lichte shot',r?.ok&&r.d!=null?`${komma(r.d)} seconden voor de klap`:'');if(s.geef[wie]){const u=[...new Set(s.geef[wie])];return wacht('Uitgedeeld',(u.length<s.geef[wie].length?'Allebei aan ':'Aan ')+en(u.map(i=>naam(s,i))))}
      const n=r.geef.n,tel=id=>gekozen.filter(x=>x===id).length;
      return `<h2>Je bent ${r.pl}e. Deel ${n} ${r.geef.w} uit</h2>${n>1?'<p>Tik op wie er een krijgt. Tik twee keer op dezelfde naam en die krijgt ze allebei.</p>':''}${s.pl.filter(p=>p.id!==wie).map(p=>`<button class="kn ${tel(p.id)?'aan':''}" data-g="${p.id}" style="--k:${hex(p.c)}">${band(p)}${esc(p.n)}${tel(p.id)?`<small>${tel(p.id)>1?tel(p.id)+' shots':'1 shot'}</small>`:''}</button>`).join('')}<button class="hfd" data-a="geef" ${gekozen.length===n?'':'disabled'}>${gekozen.length===n?'Uitdelen':n>1?`Nog ${n-gekozen.length} kiezen`:'Kies iemand'}</button>`},
    typ:()=>s.in.includes(wie)?wacht('Je nepantwoord is binnen',lok[s.k]?.txt||''):`<div class="tijd"><i></i></div><h2>${esc(s.q)}</h2>${msg?.k===s.k&&msg.m==='echt'?'<p style="color:#ffd400">Dat lijkt te veel op het echte antwoord. Verzin iets anders.</p>':'<p>Verzin een antwoord dat echt lijkt.</p>'}<textarea maxlength="60" placeholder="Jouw nepantwoord" autocapitalize="sentences" autocomplete="off" enterkeyhint="send"></textarea><button class="hfd" data-a="typ">Versturen</button>`,
    kies:()=>s.in.includes(wie)?wacht('Je keuze staat vast'):`<div class="tijd"><i></i></div><h2>Welk antwoord is echt?</h2>${s.opts.map(o=>{const eigen=lok_txt()&&norm(lok_txt())===norm(o.t);return `<button class="kn" data-o="${o.id}" ${eigen?'disabled':''}>${esc(o.t)}${eigen?'<small>van jou</small>':''}</button>`}).join('')}`,
    onthul:()=>wacht('Kijk op de tv'),
    kaart:()=>{if(priv?.k!==s.k)return wacht('Je kaart komt eraan');return `<h2>Houd de kaart ingedrukt</h2><p>Laat niemand meekijken.</p><button class="kaart" data-kaart>Ingedrukt houden</button><button class="hfd" data-a="gezien" ${s.in.includes(wie)||!lok[s.k+'z']?'disabled':''}>${s.in.includes(wie)?'Wachten op de rest':'Ik weet het'}</button>`},
    hint:()=>{const nu=s.vol[s.b]===wie;return `${nu?'<h2>Jij bent. Geef één hint van één woord</h2>':`<h2>${esc(naam(s,s.vol[s.b]))} geeft een hint</h2>`}<button class="kaart" data-kaart>Ingedrukt houden voor je woord</button>${nu?'<button class="hfd" data-a="klaar">Hint gegeven</button>':''}`},
    stem:()=>`<div class="tijd"><i></i></div><h2>Wie is de imposter?</h2>${s.pl.filter(p=>p.id!==wie).map(p=>`<button class="kn ${lok[s.k]?.o===p.id?'aan':''}" data-o="${p.id}" style="--k:${hex(p.c)}">${band(p)}${esc(p.n)}</button>`).join('')}<p>Je kunt je stem veranderen tot iedereen heeft gestemd.</p>`,
    vraag:()=>{const al=lok[s.k]?.o,open=net.now()>=s.t0;return `<div class="tijd"><i></i></div>${open?`<div class="q4">${s.opts.map((o,i)=>`<button data-q="${i}" style="--q:${VORM[i][0]}" class="${al===i?'aan':''}" ${al!=null?'disabled':''}>${vorm(i)}${esc(o)}</button>`).join('')}</div>${al!=null?'<p>Je antwoord staat vast.</p>':''}`:`<div class="mid"><h2>${esc(s.q)}</h2><p>De antwoorden komen eraan</p></div>`}`},
    goed:()=>{const g=s.ant[wie]===s.goed;return wacht(s.ant[wie]==null?'Geen antwoord':g?`Goed, ${s.win[wie]} punten`:'Helaas, fout',g?'':'Het was '+s.opts[s.goed])},
    eind:()=>{const r=s.lijst.find(q=>q.id===wie),w=(s.t0||0)+(s.lijst.length+1.4)*700-net.now();if(w>0){clearTimeout(timer);timer=setTimeout(teken,w+50);return wacht('Einduitslag','Kijk op de tv')}const m=shots(s).filter(q=>q.ids.includes(wie)).map(q=>'Jij '+q.t.replace(/^geven elk|^geeft/,'geeft').replace(/^kiezen elk:|^kiest:/,'kiest:')+'.').join(' ');return wacht(`Je bent ${r.pl}e`,(m?m+' ':'')+'De stand zie je straks in de race op tv')}};
  let txt='';const lok_txt=()=>txt;
  const teken=()=>{if(!s)return;clearTimeout(timer);const p=wie&&P(s,wie);if(!p){root.style.removeProperty('--k');root.style.removeProperty('--kt');th.innerHTML='Grand Prix Oud & Nieuw';tm.innerHTML=`<h2>Wie ben jij?</h2>${s.pl.map(q=>`<button class="kn" data-w="${q.id}" style="--k:${hex(q.c)}">${band(q)}${esc(q.n)}${aan[q.id]?'<small>al verbonden</small>':''}</button>`).join('')}`;return}
    kleur();th.innerHTML=`${band(p)}${esc(p.n)}<span>${s.g==='lobby'?'':SPEL[s.g]}</span>`;const oud=tm.querySelector('textarea')?.value;tm.innerHTML=(V[s.ph]||V.uitleg)();const ta=tm.querySelector('textarea');if(ta&&oud)ta.value=oud;
    if(s.t0&&(s.ph==='rij'||s.ph==='vraag')){const r=s.t0-net.now();if(r>0)timer=setTimeout(teken,r+5)}};
  root.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-box]');if(b&&!lok[s.k]){const t=net.now();stuur({box:t});teken();return}
    const q=e.target.closest('[data-q]');if(q&&!q.disabled&&lok[s.k]==null){stuur({o:+q.dataset.q,t:net.now()});teken();return}
    const c=e.target.closest('[data-kaart]');if(c&&priv){e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}c.classList.add('open');c.classList.toggle('im',priv.imp);c.innerHTML=priv.imp?`<b>Jij bent de imposter</b><small>Categorie: ${esc(priv.cat)}</small>`:`<small>Het woord is</small><b>${esc(priv.w)}</b>`;
      if(s.ph==='kaart'){lok[s.k+'z']=1;const z=$('[data-a=gezien]');if(z&&!s.in.includes(wie))z.disabled=false}}});
  const dicht=()=>{const c=$('[data-kaart].open');if(c){c.className='kaart';c.textContent=s.ph==='kaart'?'Ingedrukt houden':'Ingedrukt houden voor je woord'}};['pointerup','pointercancel','lostpointercapture'].forEach(x=>root.addEventListener(x,dicht));root.addEventListener('contextmenu',e=>e.preventDefault());
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
    if(d.w){if(aan[d.w]&&!b.dataset.z){b.dataset.z=1;b.querySelector('small').textContent='tik nog eens om over te nemen';return}kies(d.w)}
    else if(d.c)cmd('kleur',{p:wie,c:d.c});
    else if(d.o){stuur({o:d.o});if(s.ph==='stem')teken();else b.classList.add('aan')}
    else if(d.g){const n=s.res.find(q=>q.id===wie).geef.n;const c=gekozen.filter(x=>x===d.g).length;gekozen=n===1?(c?[]:[d.g]):c>=n?[]:[...gekozen,d.g].slice(-n);teken()}
    else if(d.a==='geef')stuur({to:gekozen});else if(d.a==='gezien')stuur({gezien:1});else if(d.a==='klaar'){b.disabled=true;stuur({klaar:1})}
    else if(d.a==='typ'){const t=$('textarea').value.trim();if(t){txt=t;stuur({txt:t})}}
    else if(d.a==='wissel'){wie=null;ls.set(null);teken()}});
  root.addEventListener('keydown',e=>{if(e.target.tagName==='TEXTAREA'&&e.key==='Enter'){e.preventDefault();$('[data-a=typ]').click()}});
  net.on('s',v=>{const n=parse(v);if(!n)return;const o=s;s=n;if(n.k!==k){k=n.k;gekozen=[];if(s.ph==='typ')txt='';teken()}else if(!(s.ph==='vraag'||s.ph==='typ'&&o.in.includes(wie)===n.in.includes(wie)||s.ph==='hint'||s.ph==='rij'&&!n.te&&!lok[k]))teken()});
  net.on('aan',v=>{aan=v||{};if(s&&!(wie&&P(s,wie)))teken()});net.status(v=>{st=v;$('.weg').hidden=v!=='weg'});if(wie){net.aanwezig('aan/'+wie);privaat()}
  /* nog niet bevestigd antwoord blijft doorgestuurd worden */
  setInterval(()=>{if(s&&lok[s.k]&&!s.in.includes(wie)&&!(s.ph==='kies'||s.ph==='typ'||s.ph==='hint'||s.ph==='uitslag'))net.set('in/'+wie,JSON.stringify({k:s.k,id:uid(),v:lok[s.k]}))},1500);
  setInterval(()=>{if(!s)return;const n=net.now();if(s.ph==='rij'&&n<s.t0){const l=Math.floor((n-s.t0+6000)/1000);root.querySelectorAll('.tl i').forEach((o,i)=>o.classList.toggle('aan',i<l))}
    const b=root.querySelector('.tijd i');if(b){const q=s.ph==='vraag'?s.sec*1000:s.ph==='kies'?45000:75000,r=s.ph==='vraag'?s.t0+q-n:s.tot-n;b.style.transform=`scaleX(${Math.max(0,Math.min(1,r/q))})`}},90);
  return {wissel(id){wie=id;lok={};txt='';net.aanwezig('aan/'+id);privaat();teken()},get wie(){return wie}}}

/* ---------- wedstrijdleider ---------- */
function Baas(el,net,{aantal=20}={}){let s=null,aan={},eng=null,sec=90,geh=true,tw=0,zeker=null,uit=(()=>{try{return localStorage.getItem('gp:uitleg')!=='nee'}catch{return true}})(),opt={dummy:6,imp:5,quiz:aantal};
  const cmd=(a,o={})=>net.push('cmd',JSON.stringify({a,t:net.now(),...o})),chip=(a,v,t,x)=>`<button data-a="${a}" data-v="${v}" class="${x?'aan':''}">${t}</button>`;
  const tijd=()=>`<div class="chips">${[90,60,45,30].map(v=>chip('sec',v,'rond '+mmss(v),sec===v)).join('')}</div>${geh?`<p>De band klapt ergens tussen ${mmss(sec*.7)} en ${mmss(sec*1.3)}.</p>`:''}`;
  const hoofd=()=>{const v=(t,o)=>`<button class="hfd" data-a="verder" ${o?`data-o='${o}'`:''}>${t}</button>`;
    if(s.g==='lobby')return '';const inn=`<p>${s.in.length} van 5 binnen</p>`;
    switch(s.ph){case 'uitleg':return (s.g==='klap'?'<h2>Hoe lang rijden ze?</h2>'+tijd():'')+v(s.g==='klap'?'Start de race':'Begin');
      case 'rij':return `<p>De race loopt. Je hoeft niets te doen.</p>${inn}`;
      case 'uitslag':return '<h2>Nog een race?</h2>'+tijd()+v('Volgende race')+'<button class="kn" data-a="eind">Klaar, toon de einduitslag</button>';
      case 'typ':return inn+v('Niet langer wachten');case 'kies':return inn+v('Toon de antwoorden');case 'kaart':return inn+v('Begin met de hints');
      case 'hint':return `<p>${esc(naam(s,s.vol[s.b]))} is aan de beurt</p><p>Deze ronde loopt <b class="rt"></b>. Streef naar hooguit 3 minuten.</p>`+v('Volgende speler');case 'stem':return inn+v('Sluit het stemmen');
      case 'onthul':if(net.now()<s.t0+(s.g==='imp'?5300:0)){clearTimeout(tw);tw=setTimeout(teken,s.t0+5400-net.now());return '<p>De onthulling loopt op tv.</p>'}return s.g==='imp'&&s.gepakt&&!s.raadt?`<h2>Raadt ${esc(naam(s,s.imp))} het woord?</h2>${v('Goed geraden','{"goed":true}')}${v('Fout geraden','{"goed":false}')}`:v(s.n>=s.max?'Toon de einduitslag':s.g==='imp'?'Volgende ronde':'Volgende vraag');
      case 'vraag':return inn+v('Toon het antwoord');case 'goed':return v(s.n>=s.max?'Toon de einduitslag':'Volgende vraag');
      case 'eind':return `<h2>Vul deze uitslag in bij je scorebord</h2><ol>${s.lijst.map(r=>`<li><b>${r.pl}. ${esc(naam(s,r.id))}</b></li>`).join('')}</ol>${SHOT[s.g]?`<p>${shotZin(s)}</p>`:''}`+v('Terug naar het beginscherm')}return ''};
  const teken=()=>{if(!s){el.innerHTML='<div class="baas"><section><h2>Wachten op het tv-scherm</h2><p>Open eerst het tv-scherm op je laptop.</p></section></div>';return}
    el.innerHTML=`<div class="baas"><section><h2>${s.g==='lobby'?'Kies een spel':SPEL[s.g]}</h2><div class="st0">${s.pl.map(p=>`<span class="${aan[p.id]?'aan':''}"><i></i>${esc(p.n)}</span>`).join('')}</div>${hoofd()}${s.g==='lobby'?`<p>Spelregels op tv vóór het spel</p><div class="chips">${chip('uit',1,'Tonen',uit)}${chip('uit',0,'Overslaan',!uit)}</div>`+Object.keys(SPEL).map(g=>`<button class="kn" data-a="start" data-v="${g}">${SPEL[g]}</button>`+(g==='klap'?'':`<div class="chips">${(g==='quiz'?[10,aantal]:g==='imp'?[3,5,7]:[6,8,12]).map(n=>chip('opt',g+':'+n,n+(g==='imp'?' rondes':' vragen'),opt[g]===n)).join('')}</div>`)).join(''):''}</section>
    ${s.g!=='lobby'?`<section><div class="chips">${zeker==='stop'?'<button data-a="lobby" class="rust">Ja, stop dit spel</button><button data-a="nee">Nee</button>':`${s.ph!=='eind'&&s.n>0?'<button data-a="eind">Einduitslag nu</button>':''}<button data-a="stop" class="rust">Spel stoppen</button>`}</div></section>`:''}</div>`};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.a==='sec'){sec=+d.v;teken()}else if(d.a==='uit'){uit=d.v==='1';try{localStorage.setItem('gp:uitleg',uit?'ja':'nee')}catch{}teken()}else if(d.a==='geh'){geh=!geh;teken()}else if(d.a==='opt'){const [g,n]=d.v.split(':');opt[g]=+n;teken()}else if(d.a==='stop'){zeker='stop';teken()}else if(d.a==='nee'){zeker=null;teken()}
    else if(d.a==='start'){cmd('start',{g:d.v,o:{max:opt[d.v],sec,geheim:geh,kort:!uit}})}else if(d.a==='verder'){b.disabled=true;cmd('verder',{k:s.k,o:d.o?JSON.parse(d.o):{sec,geheim:geh}})}else{zeker=null;cmd(d.a)}});
  net.on('s',v=>{const o=s;s=parse(v);if(o&&s&&o.k!==s.k)zeker=null;teken()});net.on('aan',v=>{aan=v||{};teken()});teken();
  setInterval(()=>{const o=el.querySelector('.rt');if(o&&s&&s.r0)o.textContent=mmss(Math.max(0,Math.round((net.now()-s.r0)/1000)))},500)}
