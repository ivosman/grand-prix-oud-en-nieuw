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
    imp:ImpSpel({get s(){return s},get x(){return x},set x(v){x=v},net,inhoud,fase,basis,optel,pids,sync,eind:(l,e)=>fase('eind',{lijst:l,...e})}),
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
    else if(c.a==='eind'&&S[s.g]&&s.ph!=='eind')S[s.g].einde?S[s.g].einde():eind();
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

/* =====================================================================
   Imposter in de paddock, eigen module
   Hangt met korte haken aan core.js (Motor) en views.js (TV, Telefoon, Baas).
   Zie team/imposter/OVERDRACHT.md voor de haken.
   Openbare stand s: rid cat vol rnd b hints hr max shot | onthul: rev top gepakt imp tl t0 | gok: opts gok | uit: win waarom w raadt
   Geheim x: w imp st opts gehad stat
   ===================================================================== */
const IMP={hint:20000,stem:60000,gok:20000,
  schoon:t=>String(t??'').replace(/\s+/g,' ').trim().slice(0,22),
  cats:inh=>inh.imp?.cats?.length?inh.imp.cats:Object.entries((inh.woorden||[]).reduce((o,[c,w])=>((o[c]=o[c]||[]).push(w),o),{})).map(([c,w])=>({c,w})),
  uitslag:(gepakt,raadt)=>!gepakt?'Ontsnapt':raadt==='goed'?'Gepakt, maar het woord geraden':'Gepakt'};

/* ---------- geluid: de geluidsman kan window.ImpGeluid vullen, anders deze piepjes ---------- */
const IMP_SND={
  pas(){Snd.t(1100,.06,'square',.06)},beurt(){Snd.t(660,.12,'triangle',.18);Snd.t(880,.18,'triangle',.18,.11)},hint(){Snd.t(520,.07,'square',.1);Snd.t(1040,.16,'triangle',.2,.06)},
  tijdop(){Snd.t(220,.22,'square',.12);Snd.t(220,.3,'square',.12,.28)},tel(){Snd.t(440,.1,'square',.08)},stemin(){Snd.t(900,.05,'square',.06)},
  stemval(){Snd.t(180,.18,'triangle',.3,0,90);Snd.t(1200,.04,'square',.05)},onderzoek(){for(let i=0;i<22;i++)Snd.t(150+i*3,.07,'triangle',.1+i*.008,i*.1)},
  gepakt(){Snd.fan()},onschuldig(){Snd.t(200,.5,'sawtooth',.16,0,110)},ontsnapt(){Snd.t(300,.9,'sawtooth',.2,0,70);Snd.t(600,.5,'triangle',.12,.1,150)},
  gokkies(){Snd.t(700,.08,'square',.1)},gokgoed(){Snd.goed();Snd.t(1320,.4,'triangle',.2,.3)},gokfout(){Snd.t(160,.6,'sawtooth',.2,0,80)},uit(){Snd.t(784,.12,'triangle',.15);Snd.t(1047,.3,'triangle',.15,.12)}};
const ImpS=n=>{try{((window.ImpGeluid&&window.ImpGeluid[n])||IMP_SND[n]||(()=>{}))()}catch{}};

/* ---------- spelleider ---------- */
function ImpSpel(h){const {net,inhoud,fase,basis,optel,pids,sync}=h,C=IMP.cats(inhoud);
  /* wie nog niet geweest is maakt zes keer zoveel kans, niemand wordt drie keer de imposter */
  const kiesImp=()=>{const x=h.x,l=pids(),g=l.map(p=>{const n=x.gehad[p]||0;return n<=0?6:n===1?1:0}),t=g.reduce((a,b)=>a+b,0);if(!t)return l[Math.floor(Math.random()*l.length)];let r=Math.random()*t;for(let i=0;i<l.length;i++){r-=g[i];if(r<0)return l[i]}return l[l.length-1]};
  const st0=()=>({goed:0,ont:0,ver:0,raad:0});
  const G={
    start(o={}){basis('imp');const s=h.s;h.x={rij:schud(C.map((_,i)=>i)),ci:0,gehad:{},oud:[],stat:{}};s.max=o.max||5;s.hr=o.hr===1?1:2;s.shot=!!o.shot;fase('uitleg')},
    ronde(){const s=h.s,x=h.x,c=C[x.rij[x.ci++%x.rij.length]];s.n++;
      let vrij=c.w.filter(w=>!x.oud.includes(w));if(!vrij.length)vrij=c.w;const eerst=vrij.filter(w=>inhoud.imp?.eerst?.includes(w));if(eerst.length)vrij=eerst;
      x.w=vrij[Math.floor(Math.random()*vrij.length)];x.oud.push(x.w);x.imp=kiesImp();x.gehad[x.imp]=(x.gehad[x.imp]||0)+1;x.st={};x.gepakt=null;
      x.opts=schud([x.w,...schud(c.w.filter(w=>w!==x.w)).slice(0,7)]);
      /* de imposter begint nooit: die heeft dan nog niets gehoord */
      const vol=schud(pids());if(vol[0]===x.imp&&vol.length>1){const j=1+Math.floor(Math.random()*(vol.length-1));[vol[0],vol[j]]=[vol[j],vol[0]]}
      const rid=uid();fase('kaart',{rid,cat:c.c,vol,rnd:1,b:0,hints:{},rev:null,top:null,gepakt:null,imp:null,tl:null,opts:null,gok:null,win:null,waarom:null,w:null,raadt:null,t0:0});
      pids().forEach(p=>net.set('priv/'+p,JSON.stringify({r:rid,k:s.k,imp:p===x.imp,w:p===x.imp?null:x.w,cat:c.c})))},
    opnieuw(){const s=h.s,x=h.x;if(!['kaart','hint','stem'].includes(s.ph))return;s.n--;x.gehad[x.imp]--;this.ronde()},
    in(pid,v){const s=h.s,x=h.x;
      if(s.ph==='kaart'&&v.gezien&&!s.in.includes(pid)){s.in.push(pid);sync();if(s.in.length===pids().length)this.hint()}
      else if(s.ph==='hint'&&typeof v.hint==='string'&&s.vol[s.b]===pid){const t=IMP.schoon(v.hint);
        if(t&&pid!==x.imp&&norm(t).includes(norm(x.w))){net.set('msg/'+pid,JSON.stringify({k:s.k,m:'woord',n:uid()}));return}
        this.beurt(t)}
      else if(s.ph==='stem'&&pids().includes(v.o)&&v.o!==pid){x.st[pid]=v.o;if(!s.in.includes(pid))s.in.push(pid);sync();if(s.in.length===pids().length)this.onthul()}
      else if(s.ph==='gok'&&pid===x.imp&&Number.isInteger(v.gok)&&!s.gok)this.gokKlaar(v.gok)},
    hint(){fase('hint',{rnd:1,b:0},IMP.hint)},
    beurt(t=''){const s=h.s,p=s.vol[s.b];(s.hints[p]=s.hints[p]||[])[s.rnd-1]=t;let b=s.b+1,r=s.rnd;if(b>=s.vol.length){b=0;r++}if(r>s.hr)return fase('stem',{},IMP.stem);fase('hint',{rnd:r,b},IMP.hint)},
    onthul(){const s=h.s,x=h.x,n={};Object.values(x.st).forEach(o=>n[o]=(n[o]||0)+1);const m=Math.max(0,...Object.values(n)),tops=Object.keys(n).filter(o=>n[o]===m),top=tops.length===1?tops[0]:null;x.gepakt=top===x.imp;
      /* stemmen op de hoofdverdachte komen als laatste, dat is spannender */
      const rev=s.vol.filter(p=>x.st[p]).map(p=>[p,x.st[p]]).sort((a,b)=>(a[1]===top)-(b[1]===top)),v0=1600,dv=1500,oo=v0+rev.length*dv+500,stp=oo+3200,im=x.gepakt?null:stp+(top?3200:400);
      fase('onthul',{rev,top,tops,gepakt:x.gepakt,imp:x.imp,t0:net.now(),tl:{v0,dv,oo,stp,im,eind:(im??stp)+4200}})},
    gok(){const x=h.x;fase('gok',{opts:x.opts,gok:null},IMP.gok)},
    gokKlaar(i){const s=h.s,x=h.x;s.gok={i,goed:x.opts[i]===x.w,juist:x.opts.indexOf(x.w),t:net.now()};s.tot=0;sync()},
    uit(){const s=h.s,x=h.x,gp=!!x.gepakt,goed=!!(s.gok&&s.gok.goed),p={},wr={};
      pids().forEach(i=>{const st=x.stat[i]=x.stat[i]||st0();wr[i]=[];p[i]=0;
        if(i===x.imp){if(!gp){p[i]=3;wr[i].push(['Ontsnapt',3]);st.ont++}else if(goed){p[i]=2;wr[i].push(['Woord geraden',2]);st.raad++}else wr[i].push(['Gepakt',0])}
        else{if(gp){const t=goed?1:2;p[i]+=t;wr[i].push(['Imposter gepakt',t])}if(x.st[i]===x.imp){p[i]+=1;wr[i].push(['Goed gestemd',1]);st.goed++}st.ver+=Object.values(x.st).filter(o=>o===i).length}});
      optel(p);fase('uit',{win:p,waarom:wr,w:x.w,imp:x.imp,gepakt:gp,raadt:gp?(goed?'goed':'fout'):null,t0:net.now()})},
    /* gelijke punten: eerst vaakst de imposter aangewezen, dan vaakst ontsnapt, dan minst vaak onterecht verdacht */
    einde(){const s=h.s,x=h.x,l=pids().map(id=>({id,p:s.tot_[id]||0,...(x.stat?.[id]||st0())})).sort((a,b)=>b.p-a.p||b.goed-a.goed||b.ont-a.ont||a.ver-b.ver),key=r=>[r.p,r.goed,r.ont,r.ver].join();
      l.forEach((r,i)=>{r.pl=i&&key(l[i-1])===key(r)?l[i-1].pl:i+1;r.tb=l.some(q=>q!==r&&q.p===r.p)});
      const top=(f,min=1)=>{const m=Math.max(...l.map(f));const w=l.filter(r=>f(r)===m);return m>=min&&w.length===1?[w[0].id,m]:null},prijs=[];
      let a=top(r=>r.goed);if(a)prijs.push({t:'Scherpste neus',id:a[0],sub:`${a[1]} keer de imposter aangewezen`});a=top(r=>r.ont+r.raad);if(a)prijs.push({t:'Beste leugenaar',id:a[0],sub:a[1]===1?'als imposter weggekomen':`${a[1]} keer als imposter weggekomen`});a=top(r=>r.ver,2);if(a)prijs.push({t:'Hoofdverdachte',id:a[0],sub:`${a[1]} stemmen gekregen en toch onschuldig`});
      h.eind(l,{prijs})},
    tik(t){const s=h.s;if(s.ph==='stem'&&t>s.tot)this.onthul();
      else if(s.ph==='onthul'&&t>s.t0+s.tl.eind)h.x.gepakt?this.gok():this.uit();
      else if(s.ph==='gok'){if(!s.gok&&t>s.tot)this.gokKlaar(-1);else if(s.gok&&t>s.gok.t+5200)this.uit()}},
    verder(o){const s=h.s;if(o&&o.opnieuw)return this.opnieuw();
      if(s.ph==='uitleg'){if(o&&o.hr){s.hr=o.hr===1?1:2;return sync()}if(o&&'shot' in o){s.shot=!!o.shot;return sync()}this.ronde()}
      else if(s.ph==='kaart')this.hint();else if(s.ph==='hint')this.beurt('');else if(s.ph==='stem')this.onthul();
      else if(s.ph==='onthul')h.x.gepakt?this.gok():this.uit();else if(s.ph==='gok')s.gok?this.uit():this.gokKlaar(-1);
      else if(s.ph==='uit')s.n>=s.max?this.einde():this.ronde()}};
  return G}

/* ---------- tv ---------- */
function ImpTV(h){const {st,$,$$,kop,net}=h;let stap=-1,mijl=[],pr=-1,op='';
  const N=id=>esc(naam(h.s,id)),K=id=>hex(P(h.s,id).c);
  const top=i=>{const s=h.s;return `<div class="ip-top"><div class="ip-cat"><small>Categorie</small><b>${esc(s.cat)}</b></div><ol class="ip-stap">${['Pas','Hints','Stemmen','Onthulling'].map((t,j)=>`<li class="${j<i?'was':j===i?'nu':''}">${t}</li>`).join('')}</ol></div>`};
  const hd=()=>kop('Imposter in de paddock',`Ronde ${h.s.n} van ${h.s.max}`);
  const chip=(t,nieuw)=>t==null?'<span class="h leeg"></span>':t===''?`<span class="h stil${nieuw?' nieuw':''}">hardop gezegd</span>`:`<span class="h${t.length>12?' lang':''}${nieuw?' nieuw':''}">${esc(t)}</span>`;
  /* het hintbord: rijen in spreekvolgorde */
  const bord=(nu,nieuw)=>{const s=h.s;return `<div class="ip-bord hr${s.hr}"><div class="ip-bk"><span></span>${s.hr>1?'<span>Hintronde 1</span><span>Hintronde 2</span>':'<span>Hint</span>'}</div>${s.vol.map((id,i)=>{const p=P(s,id),hh=s.hints[id]||[];
    return `<div class="ip-rij ${id===nu?'nu':''}" style="--k:${hex(p.c)}"><i>${i+1}</i>${band(p)}<b>${esc(p.n)}</b>${Array.from({length:s.hr},(_,r)=>chip(hh[r],nieuw&&nieuw[0]===id&&nieuw[1]===r)).join('')}</div>`}).join('')}</div>`};
  const vorige=()=>{const s=h.s;let b=s.b-1,r=s.rnd;if(s.ph==='stem'){b=s.vol.length-1;r=s.hr}else if(b<0){b=s.vol.length-1;r--}return r<1?null:[s.vol[b],r-1]};
  const V={
    uitleg(){const s=h.s,pt=[['Imposter gepakt','2 punten voor de rest'],['Raadt hij daarna het woord','2 voor de imposter, de rest nog 1'],['Imposter ontsnapt','3 punten voor de imposter'],['Zelf de imposter aangewezen','Altijd 1 punt erbij']];
      return kop('Volgende spel',`${s.max} rondes`)+`<div class="vlak ip ip-uitleg"><h1>Imposter in de paddock</h1><p class="ip-sub">Eén van jullie hoort niet bij het team. Wie?</p>
      <div class="ip-3">${[['1','Geheim woord','Iedereen krijgt hetzelfde woord op zijn telefoon. De imposter ziet alleen de categorie.','<div class="ip-mini"><span>Frikandel</span><span>Frikandel</span><span class="x">???</span><span>Frikandel</span><span>Frikandel</span></div>'],
        ['2',`${s.hr>1?'Twee rondjes hints':'Eén rondje hints'}`,'Om de beurt één woord als hint. Te duidelijk en de imposter weet het ook. Te vaag en jij lijkt zelf verdacht.','<div class="ip-mini b"><span>Vet</span><span>Saus</span><span class="x">Eh, lekker</span></div>'],
        ['3','Stemmen','Iedereen wijst op zijn telefoon de imposter aan. De meeste stemmen is gepakt. Bij gelijke stand ontsnapt hij.','<div class="ip-mini s"><i></i><i></i><i></i><i class="x"></i><i></i></div>']].map((c,i)=>`<section style="animation-delay:${.3+i*.45}s"><i>${c[0]}</i><h2>${c[1]}</h2><p>${c[2]}</p>${c[3]}</section>`).join('')}</div>
      <aside class="ip-pt0"><b>Punten</b>${pt.map(r=>`<div><span>${r[0]}</span><em>${r[1]}</em></div>`).join('')}<small>Gepakt? Dan mag de imposter nog één keer het woord raden uit acht mogelijkheden. Je eindplaats in dit spel levert 10, 8, 6, 5 of 4 WK-punten op.</small></aside></div>`},
    kaart(){const s=h.s;return hd()+`<div class="vlak ip ip-kaart">${top(0)}<h1>Bekijk je pas op je telefoon</h1><p class="ip-sub">Houd je scherm voor jezelf. Eén van jullie is de imposter.</p><div class="ip-passen">${s.pl.map((p,i)=>`<div class="ip-pas" data-ip="${p.id}" style="--k:${hex(p.c)};animation-delay:${i*.12}s"><div class="vel"><small>Paddock pass</small>${band(p)}<b>${esc(p.n)}</b><em></em></div></div>`).join('')}</div></div>`},
    hint(){const s=h.s,p=P(s,s.vol[s.b]);return kop('Imposter in de paddock',`Ronde ${s.n} van ${s.max}`)+`<div class="vlak ip ip-hint">${top(1)}<div class="ip-2">${bord(p.id,vorige())}
      <div class="ip-spot" style="--k:${hex(p.c)}"><small>Aan de beurt${s.hr>1?`, hintronde ${s.rnd}`:''}</small>${band(p)}<h1>${esc(p.n)}</h1><p>Zeg één woord als hint</p><div class="ip-klok"><i></i></div></div></div></div>`},
    stem(){const s=h.s;return hd()+`<div class="vlak ip ip-stem">${top(2)}<div class="ip-2">${bord(null,vorige())}
      <div class="ip-spot vr"><small>Overleg hardop, stem op je telefoon</small><h1>Wie is de imposter?</h1><div class="ip-tel"></div><div class="ip-wie5">${s.pl.map(p=>`<div data-sp="${p.id}">${band(p)}</div>`).join('')}</div><p class="ip-n"></p><div class="ip-klok"><i></i></div></div></div></div>`},
    onthul(){const s=h.s;return hd()+`<div class="vlak ip ip-ont">${top(3)}<h1 class="ip-kr">De stemmen zijn binnen</h1><p class="ip-ks">&nbsp;</p><div class="ip-verd">${s.vol.map(id=>{const p=P(s,id);return `<div class="ip-v" data-v="${id}" style="--k:${hex(p.c)}"><div class="stapel"></div><div class="kop2">${band(p)}<div class="lint"></div></div><b>${esc(p.n)}</b><u>0</u></div>`}).join('')}</div></div>`},
    gok(){const s=h.s,p=P(s,s.imp);return hd()+`<div class="vlak ip ip-gok">${top(3)}<div class="ip-2 om"><div class="ip-spot gp" style="--k:${hex(p.c)}"><small>Gepakt</small>${band(p)}<h1>${esc(p.n)}</h1><p class="ip-gt">Laatste kans: raad het geheime woord op je telefoon</p><div class="ip-tel"></div><div class="ip-klok"><i></i></div></div>
      <div class="ip-opt">${s.opts.map((o,i)=>`<div data-g="${i}" style="animation-delay:${.15+i*.09}s">${esc(o)}</div>`).join('')}</div></div></div>`},
    uit(){const s=h.s,p=P(s,s.imp),u=IMP.uitslag(s.gepakt,s.raadt);
      return hd()+`<div class="vlak ip ip-uit"><div class="ip-u1"><div class="ip-woord"><small>Het geheime woord</small><b class="${s.w.length>13?'lang':''}">${esc(s.w)}</b><em>${esc(s.cat)}</em></div>
      <div class="ip-dader ${s.gepakt?(s.raadt==='goed'?'half':'gp'):'ont'}" style="--k:${hex(p.c)}">${band(p)}<div><small>De imposter</small><b>${esc(p.n)}</b><em>${u}</em></div></div></div>
      <div class="ip-pt">${s.pl.map((q,i)=>`<div class="${q.id===s.imp?'im':''}" style="--k:${hex(q.c)};animation-delay:${.5+i*.18}s">${band(q)}<b>${esc(q.n)}</b><div class="wr">${(s.waarom[q.id]||[]).filter(w=>w[1]).map(w=>`<span>${w[0]} <u>+${w[1]}</u></span>`).join('')||'<span class="nul">Geen punten</span>'}</div><strong>+${s.win[q.id]||0}</strong><small>totaal ${s.tot_[q.id]||0}</small></div>`).join('')}</div>
      ${s.shot?`<p class="ip-shot">${s.gepakt&&s.raadt!=='goed'?`<b>${esc(p.n)}</b> is gepakt en neemt een lichte shot`:`<b>${esc(p.n)}</b> komt ermee weg en deelt een lichte shot uit`}</p>`:''}</div>`},
    eind(){const s=h.s;return kop('Imposter in de paddock','Einduitslag')+`<div class="vlak ip ip-eind"><div class="tab pod">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div style="--k:${hex(p.c)};animation-delay:${(s.lijst.length-i)*.7}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}${r.tb?`<small>${r.goed} keer goed gestemd${r.ont?', '+r.ont+' keer ontsnapt':''}</small>`:''}</b><span>${r.p}<small>${r.p===1?'punt':'punten'} in dit spel</small></span></div>`}).join('')}</div>
      <div class="ip-prijs">${(s.prijs||[]).map((a,i)=>{const p=P(s,a.id);return `<div style="--k:${hex(p.c)};animation-delay:${4+i*.5}s">${band(p)}<div><small>${a.t}</small><b>${esc(p.n)}</b><em>${a.sub}</em></div></div>`}).join('')}</div>
      ${typeof shotZin==='function'?`<p class="shots" style="animation:in .6s ${(s.lijst.length+1.4)*.7}s both">${shotZin(s,x=>'<b>'+x+'</b>')}</p>`:''}</div>`}};
  /* tijdlijn van de onthulling: elke stap is opnieuw op te bouwen na verversen */
  const bouw=()=>{const s=h.s,tl=s.tl,kr=(t,sub='')=>{const a=$('.ip-kr'),b=$('.ip-ks');if(a){a.innerHTML=t;a.classList.remove('pof');void a.offsetWidth;a.classList.add('pof')}if(b)b.innerHTML=sub||'&nbsp;'},col=id=>$(`[data-v="${id}"]`);
    mijl=s.rev.map(([van,op],j)=>({t:tl.v0+j*tl.dv,f(vers){const c=col(op);if(!c)return;c.querySelector('.stapel').insertAdjacentHTML('beforeend',`<div class="mini" style="--k:${K(van)}">${band(P(s,van))}</div>`);c.querySelector('u').textContent=c.querySelectorAll('.mini').length;c.classList.add('raak');setTimeout(()=>c.classList.remove('raak'),500);kr(`${N(van)} stemt op <span style="color:${K(op)}">${N(op)}</span>`);vers&&ImpS('stemval')}}));
    mijl.push({t:tl.oo,f(vers){if(s.top){$$('.ip-v').forEach(c=>c.classList.toggle('dof',c.dataset.v!==s.top));const c=col(s.top);c.classList.add('oo');c.querySelector('.lint').textContent='Onder onderzoek';kr(`Meeste stemmen: ${N(s.top)}`,'Is dit de imposter?');vers&&ImpS('onderzoek')}else{kr('Geen meerderheid',(s.tops||[]).length?`De stemmen staken tussen ${en(s.tops.map(N))}. De imposter ontsnapt.`:'Niemand heeft gestemd. De imposter ontsnapt.');vers&&ImpS('onschuldig')}}});
    mijl.push({t:tl.stp,f(vers){if(!s.top)return;const c=col(s.top);c.classList.remove('oo');if(s.gepakt){c.classList.add('imp');c.querySelector('.lint').textContent='Imposter';kr('Gepakt!',`${N(s.imp)} is de imposter`);st.insertAdjacentHTML('beforeend','<div class="ip-flits"></div>');vers&&ImpS('gepakt')}else{c.classList.add('ons');c.querySelector('.lint').textContent='Onschuldig';kr('Mis!',`${N(s.top)} hoort gewoon bij het team`);vers&&ImpS('onschuldig')}}});
    if(tl.im!=null)mijl.push({t:tl.im,f(vers){$$('.ip-v').forEach(c=>c.classList.toggle('dof',c.dataset.v!==s.imp));const c=col(s.imp);c.classList.remove('dof');c.classList.add('imp');c.querySelector('.lint').textContent='Imposter';kr(`${N(s.imp)} is de imposter`,'En komt ermee weg');st.insertAdjacentHTML('beforeend','<div class="ip-flits r"></div>');vers&&ImpS('ontsnapt')}})};
  const klok=(n,duur)=>{const s=h.s,r=Math.max(0,s.tot-n),b=$('.ip-klok i');if(b)b.style.transform=`scaleX(${s.tot?Math.min(1,r/duur):0})`;return s.tot?Math.ceil(r/1000):0};
  return {V,
    teken(){stap=-1;pr=-1;op='';mijl=[];const s=h.s;if(s.ph==='onthul')bouw();if(s.ph==='hint')ImpS('beurt');if(s.ph==='uit')ImpS('uit');if(s.ph==='hint'||s.ph==='stem'){const v=vorige();if(v&&(s.hints[v[0]]||[])[v[1]])ImpS('hint')}this.bij()},
    bij(){const s=h.s;
      $$('[data-ip]').forEach(o=>{const n=s.in.includes(o.dataset.ip);if(n&&!o.classList.contains('ja'))ImpS('pas');o.classList.toggle('ja',n);o.querySelector('em').textContent=n?'Bekeken':'Nog niet bekeken'});
      $$('[data-sp]').forEach(o=>{const n=s.in.includes(o.dataset.sp);if(n&&!o.classList.contains('ja'))ImpS('stemin');o.classList.toggle('ja',n)});const q=$('.ip-n');if(q)q.textContent=`${s.in.length} van ${s.pl.length} hebben gestemd`;
      if(s.ph==='gok'&&s.gok&&op!==s.k){op=s.k;const o=$(`[data-g="${s.gok.i}"]`);o?.classList.add('kies');const t=$('.ip-gt');if(t)t.textContent=s.gok.i<0?'Te laat!':`${naam(s,s.imp)} kiest ${s.opts[s.gok.i]}`;ImpS('gokkies')}},
    lus(n){const s=h.s;
      if(s.ph==='hint'){const c=klok(n,IMP.hint);if(s.tot&&n>s.tot&&op!==s.k){op=s.k;$('.ip-spot')?.classList.add('op');const p=$('.ip-spot p');if(p)p.textContent='Tijd! Zeg je hint';ImpS('tijdop')}}
      if(s.ph==='stem'||(s.ph==='gok'&&!s.gok)){const c=klok(n,s.ph==='stem'?IMP.stem:IMP.gok),x=$('.ip-tel');if(x&&c!==pr){x.textContent=c;if(c<=5&&c>0&&pr>0)ImpS('tel');pr=c}}
      if(s.ph==='gok'&&s.gok){const e=n-s.gok.t,x=$('.ip-tel');if(x)x.textContent='';if(e>2200&&stap<1){stap=1;const vers=e<3600,t=$('.ip-gt');$$('[data-g]').forEach(o=>{const i=+o.dataset.g;o.classList.toggle('juist',i===s.gok.juist);o.classList.toggle('mis',i===s.gok.i&&!s.gok.goed);o.classList.toggle('dof',i!==s.gok.juist&&i!==s.gok.i)});
          if(t)t.textContent=s.gok.goed?'Goed geraden!':`Fout! Het woord was ${s.opts[s.gok.juist]}`;$('.ip-spot')?.classList.add(s.gok.goed?'goed':'fout');vers&&ImpS(s.gok.goed?'gokgoed':'gokfout')}}
      if(s.ph==='onthul'&&mijl.length){const e=n-s.t0;let i=-1;while(i+1<mijl.length&&e>=mijl[i+1].t)i++;for(let j=stap+1;j<=i;j++)mijl[j].f(j===i&&e-mijl[j].t<1500);if(i>stap)stap=i}}}}

/* ---------- telefoon ---------- */
function ImpTel(h){const {root,net}=h;let dicht=0,open=0;
  const geh=k=>{try{return JSON.parse(sessionStorage.getItem('imp:'+k))}catch{return null}},onth=(k,v)=>{try{sessionStorage.setItem('imp:'+k,JSON.stringify(v))}catch{}};
  const priv=()=>{const s=h.s,p=h.priv;return p&&(p.r?p.r===s.rid:true)?p:null};
  /* de pas ziet er voor iedereen hetzelfde uit: zelfde kleur, zelfde opbouw, alleen de tekst verschilt */
  const pas=(klein)=>`<button class="ip-pk${klein?' klein':''}" data-impk><span class="voor"><i></i><b>${klein?'Houd ingedrukt om je pas te zien':'Houd ingedrukt'}</b>${klein?'':'<small>Laat niemand meekijken</small>'}</span><span class="achter"></span></button>`;
  const lijst=()=>{const s=h.s;return `<div class="ip-hl">${s.vol.map(id=>{const p=P(s,id),hh=(s.hints[id]||[]).map(t=>t===''?'<i>hardop</i>':`<b>${esc(t)}</b>`);return `<div class="${s.ph==='hint'&&s.vol[s.b]===id?'nu':''}" style="--k:${hex(p.c)}">${band(p)}<span>${esc(p.n)}</span><em>${hh.join('')||'<i>nog geen hint</i>'}</em></div>`}).join('')}</div>`};
  const V={
    kaart(){const s=h.s,w=h.wie;if(!priv())return h.wacht('Je pas komt eraan');const al=s.in.includes(w),gez=geh(s.rid+'z');return `<h2>Jouw paddock pass</h2><p>Categorie: <b style="color:#fff">${esc(s.cat)}</b></p>${pas()}<button class="hfd" data-imp="gezien" ${al||!gez?'disabled':''}>${al?'Wachten op de rest':'Ik heb gekeken'}</button>`},
    hint(){const s=h.s,w=h.wie,nu=s.vol[s.b]===w,m=h.msg;return nu?`<div class="ip-jij"><small>${s.hr>1?`Hintronde ${s.rnd}`:'Hints'}</small><b>Jij bent aan de beurt</b></div><p>Zeg één woord hardop en typ het hier, dan komt het op de tv.</p>${m&&m.k===s.k&&m.m==='woord'?'<p class="ip-fout">Dat is het geheime woord zelf. Kies een hint.</p>':''}<input class="ip-in" maxlength="22" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Jouw hint" aria-label="Jouw hint"><button class="hfd" data-imp="hint">Verstuur mijn hint</button><button class="kn ip-stil" data-imp="stil">Ik heb hem alleen hardop gezegd</button>${pas(1)}`
      :`<h2>${esc(naam(s,s.vol[s.b]))} geeft een hint</h2>${lijst()}${pas(1)}`},
    stem(){const s=h.s,w=h.wie,mijn=(h.lok[s.k]||geh(s.k)||{}).o;return `<div class="tijd"><i></i></div><h2>Wie is de imposter?</h2>${s.vol.filter(id=>id!==w).map(id=>{const p=P(s,id),hh=(s.hints[id]||[]).filter(Boolean);return `<button class="kn ip-sk ${mijn===id?'aan':''}" data-imp="stem" data-wie="${id}" style="--k:${hex(p.c)}">${band(p)}<span>${esc(p.n)}<small>${hh.length?esc(hh.join(' · ')):'alleen hardop'}</small></span></button>`}).join('')}<p>${mijn?'Je stem staat. Wisselen kan tot iedereen heeft gestemd.':'Tik op een naam.'}</p>${pas(1)}`},
    onthul(){return h.wacht('Kijk op de tv','De stemmen worden geteld')},
    gok(){const s=h.s,w=h.wie;if(s.imp!==w)return h.wacht(`${naam(s,s.imp)} raadt het woord`,'Niets verklappen');if(s.gok)return h.wacht(s.gok.i<0?'Te laat':'Je gok is binnen','Kijk op de tv');const k=geh(s.k+'g');
      return `<div class="tijd"><i></i></div><h2>Gepakt. Raad het woord</h2><p>Goed geraden levert je nog 2 punten op.</p><div class="ip-g8">${s.opts.map((o,i)=>`<button data-imp="kies" data-i="${i}" class="${k===i?'aan':''}">${esc(o)}</button>`).join('')}</div><button class="hfd" data-imp="gok" ${k==null?'disabled':''}>${k==null?'Kies een woord':'Dit is mijn gok'}</button>`},
    uit(){const s=h.s,w=h.wie,n=s.win[w]||0,ik=s.imp===w;return `<div class="mid">${band(h.mij())}<h2>${n?`+${n} ${n===1?'punt':'punten'}`:'Geen punten'}</h2><p>${(s.waarom[w]||[]).map((x,i)=>esc(i?x[0].toLowerCase():x[0])).join(' en ')}</p><p>Het woord was <b style="color:#fff">${esc(s.w)}</b>. ${ik?'Jij was de imposter.':`${esc(naam(s,s.imp))} was de imposter.`}</p>${s.shot&&ik?`<p class="ip-fout">${s.gepakt&&s.raadt!=='goed'?'Neem een lichte shot':'Deel een lichte shot uit'}</p>`:''}</div>`}};
  const sluit=()=>{clearTimeout(dicht);root.querySelectorAll('[data-impk].open').forEach(c=>c.classList.remove('open'))};
  root.addEventListener('pointerdown',e=>{const c=e.target.closest('[data-impk]'),p=priv(),s=h.s;if(!c||!p||!s)return;e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}clearTimeout(dicht);open=Date.now();
    c.querySelector('.achter').innerHTML=p.imp?`<small>Jij bent</small><b>De imposter</b><em>Categorie: ${esc(p.cat)}</em>`:`<small>Het geheime woord</small><b>${esc(p.w)}</b><em>Categorie: ${esc(p.cat)}</em>`;c.classList.add('open');
    if(s.ph==='kaart'){onth(s.rid+'z',1);const z=root.querySelector('[data-imp=gezien]');if(z&&!s.in.includes(h.wie))z.disabled=false}});
  /* loslaten sluit de pas. Een korte tik laat hem twee tellen open, voor telefoons waar vasthouden niet lekker werkt */
  ['pointerup','pointercancel','lostpointercapture'].forEach(x=>root.addEventListener(x,()=>{if(!root.querySelector('[data-impk].open'))return;const d=Date.now()-open;clearTimeout(dicht);if(d<350)dicht=setTimeout(sluit,2200);else sluit()}));
  document.addEventListener('visibilitychange',sluit);
  root.addEventListener('click',e=>{const b=e.target.closest('[data-imp]'),s=h.s;if(!b||b.disabled||!s)return;const a=b.dataset.imp;
    if(a==='gezien'){b.disabled=true;b.textContent='Wachten op de rest';h.stuur({gezien:1})}
    else if(a==='hint'||a==='stil'){const t=a==='hint'?IMP.schoon(root.querySelector('.ip-in')?.value):'';if(a==='hint'&&!t){root.querySelector('.ip-in')?.focus();return}root.querySelectorAll('[data-imp=hint],[data-imp=stil]').forEach(x=>x.disabled=true);h.stuur({hint:t})}
    else if(a==='stem'){onth(s.k,{o:b.dataset.wie});h.stuur({o:b.dataset.wie});h.teken()}
    else if(a==='kies'){onth(s.k+'g',+b.dataset.i);h.teken()}
    else if(a==='gok'){const i=geh(s.k+'g');if(i==null)return;b.disabled=true;h.stuur({gok:i})}});
  root.addEventListener('keydown',e=>{if(e.target.classList?.contains('ip-in')&&e.key==='Enter'){e.preventDefault();root.querySelector('[data-imp=hint]')?.click()}});
  return {V}}

/* ---------- bediening van Ivo ---------- */
function ImpBaas(s,{v,net}){const N=id=>esc(naam(s,id)),niet=()=>s.pl.filter(p=>!s.in.includes(p.id)).map(p=>esc(p.n)),k2=(t,o)=>`<button class="kn" data-a="verder" data-o='${o}'>${t}</button>`,over=k2('Deze ronde opnieuw, met een nieuw woord','{"opnieuw":1}');
  switch(s.ph){
    case 'uitleg':return `<h3>Hoeveel rondjes hints per ronde?</h3><div class="chips">${[1,2].map(n=>`<button data-a="verder" data-o='{"hr":${n}}' class="${s.hr===n?'aan':''}">${n===1?'1 rondje':'2 rondjes'}</button>`).join('')}</div><p>${s.max} rondes van ongeveer ${s.hr>1?'vier en een halve':'drie'} minuut.</p>${v('Begin ronde 1','{"begin":1}')}`;
    case 'kaart':return `<p>${s.in.length} van ${s.pl.length} hebben hun pas bekeken.${niet().length&&s.in.length?` Nog niet: ${en(niet())}.`:''}</p>${v('Begin met de hints')}${over}`;
    case 'hint':return `<p><b>${N(s.vol[s.b])}</b> is aan de beurt${s.hr>1?`, hintronde ${s.rnd} van ${s.hr}`:''}. Het gaat vanzelf verder als hij zijn hint verstuurt.</p>${v('Volgende speler')}${over}`;
    case 'stem':return `<p>${s.in.length} van ${s.pl.length} hebben gestemd.${niet().length&&s.in.length?` Nog niet: ${en(niet())}.`:''}</p>${v('Sluit het stemmen')}${over}`;
    case 'onthul':return `<p>De onthulling loopt op tv en gaat vanzelf verder.</p>${k2('Sla de onthulling over','{}')}`;
    case 'gok':return s.gok?'<p>De gok staat op tv.</p>'+k2('Meteen naar de punten','{}'):`<p><b>${N(s.imp)}</b> raadt het woord op zijn telefoon.</p>${k2('Niet langer wachten','{}')}`;
    case 'uit':return `<p>Het woord was <b>${esc(s.w)}</b>. ${N(s.imp)} was de imposter: ${IMP.uitslag(s.gepakt,s.raadt).toLowerCase()}.</p>${s.shot?`<p><b>${s.gepakt&&s.raadt!=='goed'?`${N(s.imp)} neemt een lichte shot`:`${N(s.imp)} deelt een lichte shot uit`}</b></p>`:''}${v(s.n>=s.max?'Toon de einduitslag':`Start ronde ${s.n+1}`)}`}
  return ''}

/* ---------- nagebootste medespelers, alleen voor de proefversie en de tests ---------- */
function ImpBots(net,wieNiet,H={}){let s=null,x=null,k='';const r=(a,b)=>a+Math.random()*(b-a),kies=l=>l[Math.floor(Math.random()*l.length)];
  const zend=(p,v,ms)=>{const kk=s.k;setTimeout(()=>{if(s.k===kk&&wieNiet()!==p)net.set('in/'+p,JSON.stringify({k:kk,id:uid(),v:typeof v==='function'?v():v}))},ms)};
  net.on('x',v=>{x=parse(v)});
  net.on('s',v=>{const n=parse(v);if(!n)return;const nk=n.k!==k;s=n;if(!nk||s.g!=='imp')return;k=n.k;
    s.pl.forEach(p=>{const me=p.id;
      if(s.ph==='kaart')zend(me,{gezien:1},r(1500,4500));
      else if(s.ph==='hint'&&s.vol[s.b]===me)zend(me,()=>{const al=Object.values(s.hints).flat().map(norm),echt=x&&x.imp!==me&&H.w?.[x.w],alg=H.c?.[s.cat]||[],l=[...(echt||[]),...alg].filter(t=>!al.includes(norm(t)));return {hint:x&&x.imp===me?kies(alg.filter(t=>!al.includes(norm(t))))||'':(echt?l[0]:kies(l))||''}},r(2600,4800));
      else if(s.ph==='stem')zend(me,()=>{const l=s.pl.filter(q=>q.id!==me).map(q=>q.id);return {o:x&&x.imp!==me&&Math.random()<.6?x.imp:kies(l)}},r(5000,11000));
      else if(s.ph==='gok'&&x&&x.imp===me)zend(me,()=>({gok:Math.random()<.5?s.opts.indexOf(x.w):Math.floor(Math.random()*s.opts.length)}),r(4000,7000))})})}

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
  const IT=ImpTV({get s(){return s},st,$,$$,kop,net});
  const V={
    lobby:()=>kop('Grand Prix van Oud & Nieuw','Coureurs melden zich')+`<div class="vlak lob" style="height:988px"><div><h1>Welkom bij de laatste race van 2026</h1><p class="on">Scan de code met je telefoon. Kies je naam en dezelfde kleur als op het scorebord.</p></div><div class="qr">${qr}${esc(url.replace(/^https?:\/\//,''))}</div><div class="rij5">${s.pl.map(p=>`<div data-on="${p.id}">${band(p)}${esc(p.n)}<small></small></div>`).join('')}</div></div>`,
    uitleg:()=>{if(s.g==='imp'&&!s.kort)return IT.V.uitleg();const [r,z]=REGELS[s.g](s);if(s.kort)return kop('Volgende spel')+`<div class="vlak midden"><h1 style="font-size:150px">${SPEL[s.g]}</h1><p>Pak je telefoon erbij. We beginnen zo.</p></div>`;return kop('Volgende spel')+`<div class="vlak uitleg"><h1>${SPEL[s.g]}</h1><ol>${r.map((x,i)=>`<li style="animation-delay:${.3+i*.35}s">${esc(x)}</li>`).join('')}</ol><aside>${z.map(x=>`<div>${x}</div>`).join('')}</aside></div>`},
    rij:()=>kop('Klapband',`Race ${s.n}`)+`<div class="lampen">${'<i></i>'.repeat(5)}</div><div class="klok"></div><div class="hud">${s.pl.map(p=>`<div class="hk" data-h="${p.id}" style="--k:${hex(p.c)}"><div class="bw">${band(p)}</div><div>${esc(p.n)}<small>rijdt door</small></div></div>`).join('')}</div>`,
    uitslag:()=>kop('Klapband',`Uitslag race ${s.n}`)+`<div class="uitsl"><div class="tab">${s.res.map((r,i)=>{const p=P(s,r.id);return `<div class="${r.ok?'':'mis'}" style="--k:${hex(p.c)};animation-delay:${(s.res.length-i)*.35}s"><i>${r.ok?r.pl:'✕'}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.ok?komma(r.d)+'<small>seconden voor de klap</small>':r.t==null?'geklapt<small>niet gedrukt</small>':komma(-r.d)+'<small>seconden te laat</small>'}</span><u>+${r.p}</u></div>`}).join('')}</div><div class="zij"><h2>De band klapte na ${komma(s.T,1)} seconden</h2><div class="gf"></div></div></div>`,
    typ:()=>kop(SPEL.dummy,`Vraag ${s.n} van ${s.max}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="midden" style="height:auto"><p>Typ op je telefoon een nepantwoord dat echt lijkt</p></div>${voet()}</div>`,
    kies:()=>kop(SPEL.dummy,`Vraag ${s.n} van ${s.max}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts">${s.opts.map((o,i)=>`<div class="nw" style="animation-delay:${i*.35}s">${esc(o.t)}</div>`).join('')}</div>${voet()}</div>`,
    onthul:()=>s.g==='dummy'?kop(SPEL.dummy,`Vraag ${s.n} van ${s.max}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts">${s.opts.map(o=>`<div data-o="${o.id}"><span>${esc(o.t)}<small></small></span><div class="wie"></div></div>`).join('')}</div><div class="pt"></div></div>`
      :IT.V.onthul(),
    kaart:()=>IT.V.kaart(),hint:()=>IT.V.hint(),stem:()=>IT.V.stem(),gok:()=>IT.V.gok(),uit:()=>IT.V.uit(),
    vraag:()=>kop('Pubquiz',`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts" style="visibility:hidden">${s.opts.map((o,i)=>`<div data-i="${i}" style="--q:${VORM[i][0]}">${vorm(i)}<span>${esc(o)}</span></div>`).join('')}</div>${voet()}</div>`,
    goed:()=>kop('Pubquiz',`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts">${s.opts.map((o,i)=>`<div class="${i===s.goed?'goed':'dof'}" style="--q:${VORM[i][0]}">${vorm(i)}<span>${esc(o)}</span><div class="wie">${s.pl.filter(p=>s.ant[p.id]===i).map(band).join('')}</div></div>`).join('')}</div>${tussen(s.win)}</div>`,
    eind:()=>s.g==='imp'?IT.V.eind():kop(SPEL[s.g],'Einduitslag')+`<div class="vlak"><div class="tab pod">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div style="--k:${hex(p.c)};animation-delay:${(s.lijst.length-i)*.7}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.p}<small>${s.g==='klap'?'racepunten':s.g==='quiz'?'quizpunten':r.p===1?'punt in dit spel':'punten in dit spel'}${r.b?', '+esc(r.b):''}</small></span></div>`}).join('')}</div>${SHOT[s.g]?`<p class="shots" style="animation:in .6s ${(s.lijst.length+1.4)*.7}s both">${shotZin(s,x=>'<b>'+x+'</b>')}</p>`:''}</div>`};
  const vullen=()=>{const o=$('.gf');if(!o)return;const mis=s.res.filter(r=>!r.ok).map(r=>naam(s,r.id));o.className='gf zij';o.innerHTML=s.res.filter(r=>r.geef).map(r=>{const t=s.geef[r.id];return `<p><b>${esc(naam(s,r.id))}</b> ${t?.length?(u=>u.length>1?`geeft <b>${esc(en(u.map(i=>naam(s,i))))}</b> elk ${esc('1 '+r.geef.w.replace(/shots$/,'shot'))}`:`geeft ${esc(t.length+' '+(t.length>1?r.geef.w:r.geef.w.replace(/shots$/,'shot')))} aan <b>${esc(naam(s,u[0]))}</b>`)([...new Set(t)]):`mag ${r.geef.n} ${r.geef.w} uitdelen`}</p>`}).join('')+(mis.length?`<p class="drink"><b>${esc(en(mis))}</b> ${mis.length>1?'waren':'was'} te laat en ${mis.length>1?'nemen allemaal':'neemt'} een lichte shot</p>`:'')};
  const bij=()=>{$$('.voet [data-p]').forEach(o=>{const n=s.in.includes(o.dataset.p);if(n&&!o.classList.contains('ja'))Snd.tik();o.classList.toggle('ja',n)});
    $$('[data-on]').forEach(o=>{const a=!!aan[o.dataset.on];o.className=a?'aan':'uit';o.querySelector('small').textContent=a?'verbonden':'nog niet verbonden'});
    if(s.ph==='uitslag')vullen();
    if(s.ph==='rij'){s.pl.forEach(p=>{const o=$(`[data-h="${p.id}"]`);if(!o)return;const b=s.in.includes(p.id),x=s.te?.includes(p.id);if(b&&!o.classList.contains('box')){o.classList.add('box');o.querySelector('small').textContent='in de pits';Snd.t(1250,.1,'square',.12);Snd.t(1250,.1,'square',.12,.14);d3?.naarBox(p.id)}
        if(x&&!o.classList.contains('knal')){o.classList.add('knal');o.querySelector('small').textContent='band geklapt';d3?.klap(p.id)}});
      if(s.te&&klapte!==s.k){klapte=s.k;Snd.motor(false);Snd.klap();const g=document.createElement('div');g.className='groot';g.textContent=s.te.length?'KLAP!':'Iedereen op tijd';if(!s.te.length)g.style.fontSize='170px';st.append(g)}}
    if(s.g==='imp')IT.bij()};
  const teken=()=>{lamp=-1;pr=-1;Snd.motor(false);const kl=s.g==='klap'&&s.ph==='rij';if(cv&&!kl)cv.remove();[...st.children].forEach(c=>c!==cv&&c.remove());
    if(kl){if(!d3&&d3!==false&&window.Klap3D){try{cv=document.createElement('canvas');cv.className='d3';d3=new Klap3D(cv,q);d3.size(1920,1080)}catch(e){d3=false;cv=null}}
      if(d3){st.prepend(cv);d3.spelers(s.pl.map(p=>({...p,hex:hex(p.c)})));d3.begin(s)}}
    st.insertAdjacentHTML('beforeend',(V[s.ph]||V.lobby)());if(s.g==='imp')IT.teken();bij();if(s.ph==='eind')setTimeout(()=>Snd.fan(),s.lijst.length*700);if(s.ph==='uitslag'||s.ph==='goed')Snd.goed();stap=-1};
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
    if(s.g==='imp')IT.lus(n)};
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
  const IP=ImpTel({get s(){return s},get wie(){return wie},get priv(){return priv},get msg(){return msg},get lok(){return lok},stuur:x=>stuur(x),net,root,mij:()=>mij(),wacht:(a,b)=>wacht(a,b),teken:()=>teken()});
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
    onthul:()=>s.g==='imp'?IP.V.onthul():wacht('Kijk op de tv'),
    kaart:()=>IP.V.kaart(),hint:()=>IP.V.hint(),stem:()=>IP.V.stem(),gok:()=>IP.V.gok(),uit:()=>IP.V.uit(),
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
  net.on('s',v=>{const n=parse(v);if(!n)return;const o=s;s=n;if(n.k!==k){k=n.k;gekozen=[];if(s.ph==='typ')txt='';teken()}else if(!(s.ph==='vraag'||s.ph==='typ'&&o.in.includes(wie)===n.in.includes(wie)||s.ph==='hint'||s.g==='imp'&&(s.ph==='kaart'||s.ph==='stem')||s.ph==='rij'&&!n.te&&!lok[k]))teken()});
  net.on('aan',v=>{aan=v||{};if(s&&!(wie&&P(s,wie)))teken()});net.status(v=>{st=v;$('.weg').hidden=v!=='weg'});if(wie){net.aanwezig('aan/'+wie);privaat()}
  /* nog niet bevestigd antwoord blijft doorgestuurd worden */
  setInterval(()=>{if(s&&lok[s.k]&&!s.in.includes(wie)&&!(s.ph==='kies'||s.ph==='typ'||s.ph==='hint'||s.ph==='uitslag'))net.set('in/'+wie,JSON.stringify({k:s.k,id:uid(),v:lok[s.k]}))},1500);
  setInterval(()=>{if(!s)return;const n=net.now();if(s.ph==='rij'&&n<s.t0){const l=Math.floor((n-s.t0+6000)/1000);root.querySelectorAll('.tl i').forEach((o,i)=>o.classList.toggle('aan',i<l))}
    const b=root.querySelector('.tijd i');if(b){const q=s.g==='imp'?IMP[s.ph]||60000:s.ph==='vraag'?s.sec*1000:s.ph==='kies'?45000:75000,r=s.ph==='vraag'?s.t0+q-n:s.tot-n;b.style.transform=`scaleX(${Math.max(0,Math.min(1,r/q))})`}},90);
  return {wissel(id){wie=id;lok={};txt='';net.aanwezig('aan/'+id);privaat();teken()},get wie(){return wie}}}

/* ---------- wedstrijdleider ---------- */
function Baas(el,net,{aantal=20}={}){let s=null,aan={},eng=null,sec=90,geh=true,tw=0,zeker=null,uit=(()=>{try{return localStorage.getItem('gp:uitleg')!=='nee'}catch{return true}})(),opt={dummy:6,imp:5,quiz:aantal};
  const cmd=(a,o={})=>net.push('cmd',JSON.stringify({a,t:net.now(),...o})),chip=(a,v,t,x)=>`<button data-a="${a}" data-v="${v}" class="${x?'aan':''}">${t}</button>`;
  const tijd=()=>`<div class="chips">${[90,60,45,30].map(v=>chip('sec',v,'rond '+mmss(v),sec===v)).join('')}</div>${geh?`<p>De band klapt ergens tussen ${mmss(sec*.7)} en ${mmss(sec*1.3)}.</p>`:''}`;
  const hoofd=()=>{const v=(t,o)=>`<button class="hfd" data-a="verder" ${o?`data-o='${o}'`:''}>${t}</button>`;
    if(s.g==='lobby')return '';if(s.g==='imp'&&s.ph!=='eind')return ImpBaas(s,{v,net});const inn=`<p>${s.in.length} van 5 binnen</p>`;
    switch(s.ph){case 'uitleg':return (s.g==='klap'?'<h2>Hoe lang rijden ze?</h2>'+tijd():'')+v(s.g==='klap'?'Start de race':'Begin');
      case 'rij':return `<p>De race loopt. Je hoeft niets te doen.</p>${inn}`;
      case 'uitslag':return '<h2>Nog een race?</h2>'+tijd()+v('Volgende race')+'<button class="kn" data-a="eind">Klaar, toon de einduitslag</button>';
      case 'typ':return inn+v('Niet langer wachten');case 'kies':return inn+v('Toon de antwoorden');case 'kaart':return inn+v('Begin met de hints');
      case 'hint':return `<p>${esc(naam(s,s.vol[s.b]))} is aan de beurt</p><p>Deze ronde loopt <b class="rt"></b>. Streef naar hooguit 3 minuten.</p>`+v('Volgende speler');case 'stem':return inn+v('Sluit het stemmen');
      case 'onthul':if(net.now()<s.t0+(s.g==='imp'?5300:0)){clearTimeout(tw);tw=setTimeout(teken,s.t0+5400-net.now());return '<p>De onthulling loopt op tv.</p>'}return s.g==='imp'&&s.gepakt&&!s.raadt?`<h2>Raadt ${esc(naam(s,s.imp))} het woord?</h2>${v('Goed geraden','{"goed":true}')}${v('Fout geraden','{"goed":false}')}`:v(s.n>=s.max?'Toon de einduitslag':s.g==='imp'?'Volgende ronde':'Volgende vraag');
      case 'vraag':return inn+v('Toon het antwoord');case 'goed':return v(s.n>=s.max?'Toon de einduitslag':'Volgende vraag');
      case 'eind':return `<h2>Vul deze uitslag in bij je scorebord</h2><ol>${s.lijst.map(r=>`<li><b>${r.pl}. ${esc(naam(s,r.id))}</b></li>`).join('')}</ol>${SHOT[s.g]?`<p>${shotZin(s)}</p>`:''}`+v('Terug naar het beginscherm')}return ''};
  const teken=()=>{if(!s){el.innerHTML='<div class="baas"><section><h2>Wachten op het tv-scherm</h2><p>Open eerst het tv-scherm op je laptop.</p></section></div>';return}
    el.innerHTML=`<div class="baas"><section><h2>${s.g==='lobby'?'Kies een spel':SPEL[s.g]}</h2><div class="st0">${s.pl.map(p=>`<span class="${aan[p.id]?'aan':''}"><i></i>${esc(p.n)}</span>`).join('')}</div>${hoofd()}${s.g==='lobby'?`<p>Spelregels op tv vóór het spel</p><div class="chips">${chip('uit',1,'Tonen',uit)}${chip('uit',0,'Overslaan',!uit)}</div>`+Object.keys(SPEL).map(g=>`<button class="kn" data-a="start" data-v="${g}">${SPEL[g]}</button>`+(g==='klap'?'':`<div class="chips">${(g==='quiz'?[10,aantal]:g==='imp'?[3,4,5]:[6,8,12]).map(n=>chip('opt',g+':'+n,n+(g==='imp'?' rondes':' vragen'),opt[g]===n)).join('')}</div>`)).join(''):''}</section>
    ${s.g!=='lobby'?`<section><div class="chips">${zeker==='stop'?'<button data-a="lobby" class="rust">Ja, stop dit spel</button><button data-a="nee">Nee</button>':`${s.ph!=='eind'&&s.n>0?'<button data-a="eind">Einduitslag nu</button>':''}<button data-a="stop" class="rust">Spel stoppen</button>`}</div></section>`:''}</div>`};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.a==='sec'){sec=+d.v;teken()}else if(d.a==='uit'){uit=d.v==='1';try{localStorage.setItem('gp:uitleg',uit?'ja':'nee')}catch{}teken()}else if(d.a==='geh'){geh=!geh;teken()}else if(d.a==='opt'){const [g,n]=d.v.split(':');opt[g]=+n;teken()}else if(d.a==='stop'){zeker='stop';teken()}else if(d.a==='nee'){zeker=null;teken()}
    else if(d.a==='start'){cmd('start',{g:d.v,o:{max:opt[d.v],sec,geheim:geh,kort:!uit}})}else if(d.a==='verder'){b.disabled=true;cmd('verder',{k:s.k,o:d.o?JSON.parse(d.o):{sec,geheim:geh}})}else{zeker=null;cmd(d.a)}});
  net.on('s',v=>{const o=s;s=parse(v);if(o&&s&&o.k!==s.k)zeker=null;teken()});net.on('aan',v=>{aan=v||{};teken()});teken();
  setInterval(()=>{const o=el.querySelector('.rt');if(o&&s&&s.r0)o.textContent=mmss(Math.max(0,Math.round((net.now()-s.r0)/1000)))},500)}
