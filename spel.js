/* De elf teams van seizoen 2026, voor scorebord, 3D-auto's, helmen en telefoonspellen. Geen import of export.
   hex = teamkleur in balken, stippen en randen (elf duidelijk verschillende tinten); hex2, hex3 = tweede en derde kleur.
   kort = korte naam (max 10 tekens), code = drie letters. tekst = leesbare tekst op hex; licht = leesbaar op bijna zwart; donker = achtergrond van de telefoon.
   verf = echte kleuren op auto en helm; livery = waar ze zitten. kleur, kleur2, kleur3 zijn gelijk aan hex, hex2, hex3. */
const TEAMS=[
 {id:'mclaren',naam:'McLaren',kort:'McLaren',code:'MCL',hex:'#ff8000',hex2:'#16181d',hex3:'#47c7fc',tekst:'#111',licht:'#ff9a33',donker:'#241203',patroon:'segmenten',glans:'glans',
  verf:{basis:'#ff8000',tweede:'#15171b',accent:'#47c7fc',vloer:'#0e0f12',halo:'#15171b',vleugelV:'#ff8000',vleugelA:'#ff8000'},
  livery:'Papaja boven, neus en motorkap papaja. Antraciet onderkant en een zwarte tijgerstreep schuin over zijkast en motorkap, in schuine blokken die naar achteren lopen. Klein beetje lichtblauw als bies.'},
 {id:'ferrari',naam:'Ferrari',kort:'Ferrari',code:'FER',hex:'#e0001b',hex2:'#ffffff',hex3:'#ffe600',tekst:'#fff',licht:'#ff4d5e',donker:'#26030a',patroon:'kap',glans:'glans',
  verf:{basis:'#d90018',tweede:'#ffffff',accent:'#ffe600',vloer:'#121214',halo:'#d90018',vleugelV:'#15161a',vleugelA:'#15161a'},
  livery:'Glanzend helderrood. Groot wit vlak om de luchthapper en de motorkap, met een dunne witte bies eronder. Achterkant en haaienvin rood met groot nummer. Voor- en achtervleugel zwart. Geel alleen als klein accent.'},
 {id:'redbull',naam:'Red Bull Racing',kort:'Red Bull',code:'RBR',hex:'#3344dd',hex2:'#e4002b',hex3:'#ffc906',tekst:'#fff',licht:'#7f93ff',donker:'#070b24',patroon:'pixels',glans:'glans',
  verf:{basis:'#16246e',tweede:'#e4002b',accent:'#ffc906',vloer:'#0a0b10',halo:'#16246e',vleugelV:'#16246e',vleugelA:'#e4002b'},
  livery:'Glanzend donker raceblauw met een subtiel blokjespatroon in lichter blauw. Rode veeg met witte rand over zijkast en motorkap, geel vlak op de neus en bij de luchthapper.'},
 {id:'mercedes',naam:'Mercedes',kort:'Mercedes',code:'MER',hex:'#00d2be',hex2:'#c6ccd2',hex3:'#101215',tekst:'#111',licht:'#3fe6d6',donker:'#03201d',patroon:'schokgolf',glans:'glans',
  verf:{basis:'#0f1114',tweede:'#c6ccd2',accent:'#00d2be',vloer:'#0a0b0d',halo:'#0f1114',vleugelV:'#c6ccd2',vleugelA:'#0f1114'},
  livery:'Zilveren neus en bovenkant die in strepen (schokgolf) overgaat in glanzend zwart. Turquoise lijn van de neus langs de cockpit, zakt over de voorkant van de zijkast en loopt achteraan weer omhoog.'},
 {id:'astonmartin',naam:'Aston Martin',kort:'Aston',code:'AMR',hex:'#0b7a5c',hex2:'#cedc00',hex3:'#063f33',tekst:'#fff',licht:'#35c79b',donker:'#03201a',patroon:'schubben',glans:'metallic',
  verf:{basis:'#045c4c',tweede:'#cedc00',accent:'#0c8a6c',vloer:'#0b0e0d',halo:'#045c4c',vleugelV:'#045c4c',vleugelA:'#045c4c'},
  livery:'Metallic racegroen. Limoengele lijn vanaf de neus, terug boven op de zijkasten als stippen die naar achteren vervagen. Fijn schubbenpatroon van licht naar donker groen op de haaienvin.'},
 {id:'alpine',naam:'Alpine',kort:'Alpine',code:'ALP',hex:'#ff6fb5',hex2:'#0a7fd9',hex3:'#0b1a3a',tekst:'#111',licht:'#ff93c8',donker:'#25091a',patroon:'schuin',glans:'glans',
  verf:{basis:'#0a7fd9',tweede:'#ff6fb5',accent:'#ffffff',vloer:'#0a0e18',halo:'#ff6fb5',vleugelV:'#ff6fb5',vleugelA:'#ff6fb5'},
  livery:'Helderblauwe motorkap en achterkant, kauwgomroze neus, halo en vleugels. Schuine scheiding tussen roze en blauw op de zijkast.'},
 {id:'williams',naam:'Williams',kort:'Williams',code:'WIL',hex:'#0f86ff',hex2:'#ffffff',hex3:'#0a1c4d',tekst:'#111',licht:'#63bbff',donker:'#04182e',patroon:'vlakken',glans:'glans',
  verf:{basis:'#1258e0',tweede:'#ffffff',accent:'#0a1c4d',extra:'#e4002b',vloer:'#0a0c12',halo:'#0a1c4d',vleugelV:'#1258e0',vleugelA:'#ffffff'},
  livery:'Fel kobaltblauw. Wit vlak van de motorkap tot de achtervleugel, donkerblauwe onderkant, met dunne witte en rode biezen op de scheiding. Lichtblauw vlak op de zijkast.'},
 {id:'racingbulls',naam:'Racing Bulls',kort:'Racing B.',code:'RCB',hex:'#b3b4ff',hex2:'#ffffff',hex3:'#e4002b',tekst:'#111',licht:'#cccdff',donker:'#0a1230',patroon:'kruis',glans:'glans',
  verf:{basis:'#f4f6fb',tweede:'#1f3fd0',accent:'#e4002b',vloer:'#0d0f16',halo:'#f4f6fb',vleugelV:'#f4f6fb',vleugelA:'#1f3fd0'},
  livery:'Witte auto. Blauw-witte kruisvormen op de zijkast, blauwe lijnen die de carrosserie volgen, groot rood nummer op de motorkap.'},
 {id:'haas',naam:'Haas',kort:'Haas',code:'HAA',hex:'#f7f7f7',hex2:'#e6002b',hex3:'#17181b',tekst:'#111',licht:'#ffffff',donker:'#1c1c1f',patroon:'zwieren',glans:'mat',
  verf:{basis:'#f4f4f4',tweede:'#e6002b',accent:'#17181b',vloer:'#101113',halo:'#17181b',vleugelV:'#e6002b',vleugelA:'#17181b'},
  livery:'Wit met grote rode zwieren die over de zijkast duiken en langs de motorkap omhoog lopen, met zwarte lijnen erlangs. Zwarte achterkant.'},
 {id:'audi',naam:'Audi',kort:'Audi',code:'AUD',hex:'#a29c96',hex2:'#ff2d12',hex3:'#121214',tekst:'#111',licht:'#c4beb8',donker:'#1b1210',patroon:'blokken',glans:'satijn',
  verf:{basis:'#a7a29d',tweede:'#121214',accent:'#ff2d12',vloer:'#0c0c0e',halo:'#121214',vleugelV:'#121214',vleugelA:'#ff2d12'},
  livery:'Voorste helft titanium zilver, achterste helft glanzend zwart, met een strakke rechte scheiding. Daar een breed lavarood vlak tegenaan, geometrisch en zonder rondingen.'},
 {id:'cadillac',naam:'Cadillac',kort:'Cadillac',code:'CAD',hex:'#cdb277',hex2:'#111215',hex3:'#eceef1',tekst:'#111',licht:'#dcc48f',donker:'#17140c',patroon:'tweezijdig',glans:'glans',
  verf:{basis:'#111215',tweede:'#eceef1',accent:'#cdb277',vloer:'#0b0c0e',halo:'#111215',vleugelV:'#111215',vleugelA:'#eceef1'},
  livery:'Asymmetrisch: linkerkant gebroken wit, rechterkant zwart, met de scheiding over het midden van neus en motorkap. Aan elke kant schuine lijnen in de andere kleur. Goud is onze eigen teamkleur voor de balken, zodat hij opvalt tussen de andere teams.'}
];
for(const t of TEAMS){t.kleur=t.hex;t.kleur2=t.hex2;t.kleur3=t.hex3}
const teamVan=id=>TEAMS.find(t=>t.id===id)||null;

/* ---------- tekeningen voor de telefoons ----------
   teamHelm(id,naam,nr)  -> volledige svg (viewBox 0 0 100 100) van de racehelm in de liverij, rijrichting rechts
   teamBaan(id,breed,hoog) -> svg-achtergrond: links effen hex (daar past `tekst` op), rechts het liverijpatroon */
let teamTel=0;
const TEAM_HELM={ /* tekent binnen de schaal; f(verf) geeft svg-vormen */
 mclaren:v=>`<rect width="100" height="100" fill="#ff8000"/><path d="M0 40L14 40L26 62L22 100H0ZM19 49L30 49L42 74L38 100H28ZM35 56L43 56L52 76L50 100H44ZM49 62L55 62L62 78L60 100H54Z" fill="#15171b"/><path d="M0 34L15 34L30 60" fill="none" stroke="#47c7fc" stroke-width="2"/>`,
 ferrari:v=>`<rect width="100" height="100" fill="#dc0019"/><path d="M0 0H100V16Q50 14 0 38Z" fill="#fff"/><path d="M0 43Q50 19 100 21" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M0 70Q40 62 100 74V100H0Z" fill="#a30013"/><path d="M0 68Q40 60 100 72" fill="none" stroke="#ffe600" stroke-width="1.6"/>`,
 redbull:v=>`<rect width="100" height="100" fill="#152169"/><path d="M8 20h7v7h-7zM22 12h7v7h-7zM22 26h7v7h-7zM36 19h7v7h-7zM15 34h7v7h-7zM43 33h7v7h-7zM50 12h7v7h-7zM1 41h7v7h-7z" fill="#2b45b8"/><path d="M0 48Q30 44 52 66Q62 74 78 74L70 84H0Z" fill="#fff"/><path d="M0 51Q29 47 50 69Q58 77 70 78L66 84H0Z" fill="#e4002b"/><path d="M78 66L100 58V84H72Z" fill="#ffc906"/><path d="M50 0H76L86 25H62Z" fill="#ffc906"/>`,
 mercedes:v=>`<rect width="100" height="100" fill="#111317"/><path d="M62 0H100V100H40ZM54 0H59L37 100H32ZM47 0H51L28 100H24ZM41 0H44L20 100H17ZM35 0H37L12 100H10ZM30 0H31L5 100H4Z" fill="#cfd5da"/><path d="M0 40Q30 38 48 58T100 72V79Q66 80 44 65T0 49Z" fill="#00d2be"/>`,
 astonmartin:v=>{let s='';for(let j=0;j<9;j++)for(let i=0;i<8;i++)s+=`<path d="M${i*9-(j&1)*4.5} ${10+j*7}a4.5 4.5 0 0 0 9 0" fill="none" stroke="#0f9274" stroke-width="1.3" opacity="${(1-i/8).toFixed(2)}"/>`;return `<rect width="100" height="100" fill="#056353"/>${s}<path d="M0 60Q40 74 100 68V73Q40 80 0 67Z" fill="#cedc00"/><path d="M20 24Q46 4 84 22" fill="none" stroke="#cedc00" stroke-width="3"/>`},
 alpine:v=>`<rect width="100" height="100" fill="#0a7fd9"/><path d="M58 0H100V100H28Z" fill="#ff6fb5"/><path d="M53 0H58L28 100H23Z" fill="#fff"/><path d="M0 68H37.6L35 77H0Z" fill="#0b1a3a"/>`,
 williams:v=>`<rect width="100" height="100" fill="#1258e0"/><path d="M0 46L60 70L52 100H0Z" fill="#38b6ff"/><path d="M0 0H20L46 8L0 34Z" fill="#fff"/><path d="M0 44L64 69" stroke="#fff" stroke-width="3.4"/><path d="M0 40L66 66" stroke="#e4002b" stroke-width="1.6"/><path d="M0 72H100V100H0Z" fill="#0a1c4d"/>`,
 racingbulls:v=>`<rect width="100" height="100" fill="#f4f6fb"/><path d="M4 14L46 72M46 14L4 72" stroke="#1f3fd0" stroke-width="7"/><path d="M4 14L46 72M46 14L4 72" stroke="#8fa9ff" stroke-width="2"/><path d="M0 69Q50 66 100 72V100H0Z" fill="#1f3fd0"/><path d="M0 66.5Q50 63.5 100 69.5" fill="none" stroke="#e4002b" stroke-width="2"/>`,
 haas:v=>`<rect width="100" height="100" fill="#f4f4f4"/><path d="M0 30Q26 34 44 54T100 66V100H0Z" fill="#e6002b"/><path d="M0 25Q28 29 46 50T100 62" fill="none" stroke="#17181b" stroke-width="2"/><path d="M0 52Q22 54 38 68T78 100H0Z" fill="#17181b"/>`,
 audi:v=>`<rect width="100" height="100" fill="#121214"/><rect x="46" width="54" height="100" fill="#aaa5a0"/><rect x="31" width="17" height="100" fill="#ff2d12"/><rect x="48" y="71" width="52" height="30" fill="#77736f"/>`,
 cadillac:v=>`<rect width="100" height="100" fill="#131418"/><path d="M0 0H100V24Q58 6 8 34L0 40Z" fill="#eceef1"/><path d="M0 40L8 34Q58 6 100 24" fill="none" stroke="#cdb277" stroke-width="2.6"/><path d="M8 100L30 44H38L18 100ZM24 100L43 50H48L31 100ZM37 100L53 56H55.5L41 100Z" fill="#eceef1"/>`};
const TEAM_SCHAAL='M2 47Q6 40 9 33Q20 8 50 7Q74 7 87 24Q92 34 93 46L95 64Q95 73 87 76Q60 82 24 77Q14 74 11 62Q9 55 2 47Z';
const teamEsc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function teamHelm(id,naam,nr){const t=teamVan(id),u='th'+(++teamTel),f=TEAM_HELM[id];
  return `<svg xmlns="http://www.w3.org/2000/svg" class="teamhelm" viewBox="0 0 100 100" role="img" aria-label="${teamEsc(naam||(t&&t.naam)||'Helm')}"><defs><clipPath id="${u}c"><path d="${TEAM_SCHAAL}"/></clipPath><radialGradient id="${u}g" cx=".42" cy=".2" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".35" stop-color="#fff" stop-opacity=".05"/><stop offset=".7" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient><linearGradient id="${u}v" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#0a0c12"/><stop offset=".3" stop-color="#0a0c12"/><stop offset=".34" stop-color="${t?t.licht:'#9aa2b1'}" stop-opacity=".75"/><stop offset=".55" stop-color="#141926"/><stop offset="1" stop-color="#05060a"/></linearGradient></defs>
<path d="M14 74Q8 86 22 91Q52 97 84 90Q91 86 86 75Z" fill="#0b0c10"/><path d="M14 80Q40 92 85 84" fill="none" stroke="#4b515d" stroke-width="1.6"/><path d="M48 85L80 82L83 91L56 94Z" fill="${t?t.hex:'#8d949e'}"/>
<g clip-path="url(#${u}c)">${f?f(t.verf):`<rect width="100" height="100" fill="#8d949e"/>`}<path d="M0 77Q50 86 100 74V100H0Z" fill="#121317"/><path d="${TEAM_SCHAAL}" fill="url(#${u}g)"/><path d="M24 20Q38 10 54 11Q44 15 30 27Z" fill="#fff" opacity=".45"/></g>
<path d="${TEAM_SCHAAL}" fill="none" stroke="#00000066" stroke-width="1.2"/>
<path d="M53 40Q55 31 63 29Q78 26 88 29Q93 38 93 53Q92 59 86 60Q72 62 60 60Q53 57 52 50Z" fill="#07080c"/><path d="M55 41Q57 33 64 31Q78 28 87 31Q91 39 91 52Q90 57 85 58Q72 60 61 58Q55 55 54 50Z" fill="url(#${u}v)"/><path d="M62 38L72 36L66 55L59 53Z" fill="#fff" opacity=".22"/>
<circle cx="52" cy="46" r="5.4" fill="#101217"/><circle cx="52" cy="46" r="2.8" fill="#c9ced6"/><path d="M78 66h11M79 69.5h9.5" stroke="#050608" stroke-width="1.8" stroke-linecap="round"/>
${nr?`<text x="27" y="64" font-family="Titillium Web,Arial,sans-serif" font-size="21" font-weight="900" font-style="italic" text-anchor="middle" fill="#fff" stroke="#0f1014" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${teamEsc(nr)}</text>`:''}${naam?`<text x="58" y="72.5" font-family="Titillium Web,Arial,sans-serif" font-size="8" font-weight="900" font-style="italic" text-anchor="middle" fill="#fff" stroke="#0f1014" stroke-width="2.2" paint-order="stroke" stroke-linejoin="round"${String(naam).length>7?' textLength="30" lengthAdjust="spacingAndGlyphs"':''}>${teamEsc(String(naam).toUpperCase().slice(0,14))}</text>`:''}</svg>`}
const TEAM_BAAN={ /* patroon in een vak van 100 hoog, rechts uitgelijnd; x loopt van 0 tot 200 */
 mclaren:'<path d="M60 100L100 0H128L88 100ZM104 100L144 0H162L122 100ZM136 100L176 0H188L148 100Z" fill="#15171b"/><path d="M52 100L92 0H95L55 100Z" fill="#47c7fc"/>',
 ferrari:'<path d="M70 100Q110 30 200 14V0H0V0Q90 0 40 100Z" fill="#fff" opacity="0"/><path d="M200 0V62Q120 66 84 100H62Q100 40 200 30Z" fill="#fff"/><path d="M200 72Q136 74 106 100" fill="none" stroke="#ffe600" stroke-width="5"/>',
 redbull:'<path d="M60 0h14v14h-14zM88 14h14v14h-14zM74 42h14v14h-14zM116 0h14v14h-14zM144 14h14v14h-14zM102 42h14v14h-14z" fill="#6f7fff" opacity=".6"/><path d="M70 100Q110 40 200 30V72Q140 74 120 100Z" fill="#fff"/><path d="M80 100Q116 48 200 38V66Q134 68 110 100Z" fill="#e4002b"/><path d="M200 78Q160 80 140 100H200Z" fill="#ffc906"/>',
 mercedes:'<path d="M70 100L90 0H200V100Z" fill="#111317"/><path d="M98 100L118 0H130L110 100ZM124 100L144 0H152L132 100ZM146 100L166 0H171L151 100ZM164 100L184 0H187L167 100Z" fill="#cfd5da"/>',
 astonmartin:'<g fill="none" stroke="#06463a" stroke-width="4">'+[0,1,2,3,4].map(j=>[0,1,2,3,4,5,6].map(i=>`<path d="M${62+i*22+(j&1)*11} ${j*22-6}a11 11 0 0 0 22 0"/>`).join('')).join('')+'</g><path d="M60 100L200 58V74L112 100Z" fill="#cedc00"/>',
 alpine:'<path d="M70 100L110 0H200V100Z" fill="#0a7fd9"/><path d="M62 100L102 0H112L72 100Z" fill="#fff"/><path d="M150 100L190 0H200V100Z" fill="#0b1a3a"/>',
 williams:'<path d="M60 100L200 20V100Z" fill="#0a1c4d"/><path d="M44 100L200 8V24L72 100Z" fill="#fff"/><path d="M34 100L200 2V-4L24 100Z" fill="#e4002b"/>',
 racingbulls:'<path d="M80 0H200V100H80Z" fill="#fff"/><path d="M80 0L160 100M160 0L80 100M160 0L240 100M240 0L160 100" stroke="#1f3fd0" stroke-width="16"/><path d="M80 0V100" stroke="#e4002b" stroke-width="6"/>',
 haas:'<path d="M56 100Q100 20 200 10V100Z" fill="#e6002b"/><path d="M48 100Q94 12 200 2" fill="none" stroke="#17181b" stroke-width="5"/><path d="M112 100Q140 56 200 50V100Z" fill="#17181b"/>',
 audi:'<rect x="96" width="104" height="100" fill="#121214"/><rect x="66" width="40" height="100" fill="#ff2d12"/>',
 cadillac:'<path d="M70 100L110 0H200V100Z" fill="#111215"/><path d="M112 100L152 0H168L128 100ZM140 100L180 0H188L148 100ZM160 100L200 0V20L168 100Z" fill="#eceef1"/>'};
function teamBaan(id,breed=400,hoog=100){const t=teamVan(id),k=hoog/100,b=breed/k;return `<svg xmlns="http://www.w3.org/2000/svg" class="teambaan" width="${breed}" height="${hoog}" viewBox="0 0 ${b.toFixed(1)} 100" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><rect width="100%" height="100" fill="${t?t.hex:'#8d949e'}"/><g transform="translate(${(b-200*Math.min(1,b/320)).toFixed(1)} 0) scale(${Math.min(1,b/320).toFixed(3)} 1)">${TEAM_BAAN[id]||''}</g></svg>`}

/* ---------- basis ---------- */
/* teams.js staat hiervoor: TEAMS, teamVan(id) en (als ze er zijn) teamHelm(id,naam) en teamBaan(id,b,h) */
const COLORS=TEAMS.map(q=>[q.id,q.naam,q.hex]);
const TM=id=>teamVan(id)||{id,naam:'Geen team',kort:'',code:'',hex:'#8d949e',hex2:'#ffffff',hex3:'#33363f',tekst:'#111',licht:'#c4c9d2',donker:'#15171d'};
const hex=id=>TM(id).hex;
/* welk team laat je zien: in de lobby niets zolang een speler zelf nog niet koos (c is dan een voorlopig team) */
const toonC=(s,p)=>s.g==='lobby'&&!p.gk&&!s.pvast?'geen':p.c;
const licht=id=>TM(id).tekst!=='#fff';
/* alle teamkleuren voor een vlak; stijl.css maakt er strepen en achtergronden van. bouw.sh zet dit overal neer waar een speler in beeld komt */
const meng=(a,b,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*f+parseInt(b.slice(i,i+2),16)*(1-f)).toString(16).padStart(2,'0')).join('');
const kvs={};const kv=id=>{const q=TM(id);return kvs[q.id]||(kvs[q.id]=`--k:${q.hex};--k2:${q.hex2};--k3:${q.hex3};--kt:${q.tekst};--kl:${q.licht};--kd:${q.donker};--m1:${meng(q.hex,'#14161d',.36)};--m2:${meng(q.hex,'#14161d',.13)};--m3:${meng(q.hex,q.donker,.28)};--m4:${meng(q.hex,'#14161d',.6)}`)};
const baanUrl={};const baan=id=>baanUrl[id]||(baanUrl[id]=typeof teamBaan==='function'&&teamVan(id)?`url("data:image/svg+xml,${encodeURIComponent(teamBaan(id,480,160))}")`:'none');
/* het liverijpatroon als --baan op elk vlak met de kleur van dat team (elke hoofdkleur komt maar een keer voor) */
if(typeof document!=='undefined'&&document.head&&typeof teamBaan==='function'){const e=document.createElement('style');e.textContent=TEAMS.map(q=>`[style*="--k:${q.hex}"]{--baan:${baan(q.id)}}`).join('\n');document.head.append(e)}
/* hele telefoonpagina in teamstijl */
const zetTeam=(root,id)=>{if(root.dataset.team===id)return;root.dataset.team=id;kv(id).split(';').forEach(x=>{const i=x.indexOf(':');root.style.setProperty(x.slice(0,i),x.slice(i+1))});root.style.setProperty('--baan',baan(id));document.querySelector('meta[name=theme-color]')?.setAttribute('content',hex(id))};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(een|de|het|n)\s+/,'').replace(/[^a-z0-9]/g,'');
const schud=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PL0=[['kai','Kai','williams'],['ian','Ian','astonmartin'],['jort','Jort','mclaren'],['dennis','Dennis','redbull'],['cas','Cas','ferrari']];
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
    async set(p,v){if(v==null)delete t[p];else t[p]=v;meld(p)},async push(p,v){return this.set(p+'/'+Date.now()+uid(),v)},async weg(p){return this.set(p,null)},afwezig(p){this.set(p,null)},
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
  return {kamer,on(p,f){const r=ref(p),h=s=>f(s.val());r.on('value',h);return()=>r.off('value',h)},set:(p,v)=>ref(p).set(v),push:(p,v)=>ref(p).push(v),weg:p=>ref(p).remove(),
    now:()=>Date.now()+off,status(f){ss.add(f);f(st)},aanwezig(p){aan.add(p);if(st==='online'){const r=ref(p);r.onDisconnect().remove();r.set(true)}},afwezig(p){aan.delete(p);const r=ref(p);r.onDisconnect().cancel();r.remove()}}}

/* ---------- spelleider: draait op het tv-scherm en is als enige de baas over de stand ---------- */
function Motor(net,inhoud){
  const ik=uid();/* ploeg: team van Ivo en of wisselen nog mag; blijft over alle spellen heen */let ploeg={},actief=false,s=null,x=null,klaar=0,inn={};const pids=()=>s.pl.map(p=>p.id);
  const nieuw=()=>({g:'lobby',ph:'lobby',k:uid(),pl:PL0.map(([id,n,c])=>({id,n,c}))});
  const sync=()=>{Object.assign(s,ploeg);net.set('s',JSON.stringify(s));net.set('x',JSON.stringify(x))};
  const fase=(ph,extra={},duur)=>{Object.assign(s,{ph,k:uid(),in:[],tot:duur?net.now()+duur:0},extra);sync()};
  /* gelijke punten: de beslisser van het spel (s.tb_), daarna gedeelde plek */
  const TB={klap:t=>[t[0]===1?'1 racewinst':t[0]+' racewinsten','totale marge '+komma(-t[1],1)+' s'],dummy:t=>['liet '+t[0]+' keer iemand intrappen'],imp:t=>[t[0]+' keer goed gestemd']};
  const plekken=(tot,ids=pids())=>{const tv=id=>(s.tb_&&s.tb_[id])||[0,0],df=(a,b)=>{const x=tv(a.id),y=tv(b.id);return x[0]!==y[0]?0:x[1]!==y[1]?1:2},cmp=(a,b)=>{if(a.p!==b.p)return b.p-a.p;const i=df(a,b);return i>1?0:tv(b.id)[i]-tv(a.id)[i]};
    const l=ids.map(id=>({id,p:tot[id]||0})).sort(cmp);l.forEach(r=>{r.pl=1+l.filter(q=>cmp(q,r)<0).length;const z=l.filter(q=>q!==r&&q.p===r.p);if(z.length&&TB[s.g]){const t=TB[s.g](tv(r.id)),d=Math.max(...z.map(q=>df(q,r)));r.b=t.slice(0,Math.min(t.length,d>1?1:d+1)).join(', ')}});return l};
  const optel=(p)=>{for(const id in p)s.tot_[id]=(s.tot_[id]||0)+p[id]};
  /* startnummers: wie niets koos krijgt het nummer dat hij op het scorebord al had, of het eerste dat vrij is */
  const NR0=[4,11,14,33,7,22,44,8],vulNr=()=>IMP.zonder(s.pl).forEach((p,i)=>{if(!p.nr)p.nr=[NR0[i],...NR0,...Array.from({length:99},(_,q)=>q+1)].find(n=>n&&!s.pl.some(q=>q.nr===n))});
  const basis=g=>{vulNr();const pl=IMP.zonder(s.pl);s={g,pl,n:0,tot_:{},tb_:{},tot:0};x={}};
  const tb=(id,i,d)=>{(s.tb_[id]=s.tb_[id]||[0,0])[i]+=d};

  const S={
    klap:{
      /* de band klapt altijd op een geheim moment (Ivo, 30 dec): tussen 70 en 130 procent van de gekozen tijd */
      start(o){basis('klap');s.o={sec:o.sec||90};s.races=[];fase('uitleg')},
      heat(o){if(o&&o.sec){s.o={sec:o.sec}}s.n++;const T=s.o.sec*1000*(.7+Math.random()*.6);x={T:Math.round(T),box:{}};fase('rij',{t0:net.now()+7500,zaad:Math.floor(Math.random()*1e6),doel:0,sec:s.o.sec,te:null,res:null,geef:{},snel:0,volg:[]})},
      in(pid,v){if(s.ph==='uitleg'&&v.klaar&&!s.in.includes(pid)){s.in.push(pid);sync()}
        if(s.ph==='rij'&&typeof v.box==='number'&&!(pid in x.box)){const t=v.box-s.t0;if(t<0)return;x.box[pid]=t;if(t<=x.T){if(s.te)s.te=s.te.filter(q=>q!==pid);s.in.push(pid);s.volg.push(pid)}sync()}
        if(s.ph==='uitslag'&&Array.isArray(v.to)){const r=s.res.find(q=>q.id===pid);if(r&&r.geef&&v.to.length&&v.to.length<=r.geef.n&&!s.geef[pid]){const l=v.to.filter(i=>pids().includes(i)&&i!==pid);if(l.length){s.geef[pid]=l;sync()}}}},
      /* 300 ms speling na de klap: een druk die net op tijd was maar laat aankomt telt nog mee */
      tik(t){if(s.ph==='rij'){const e=t-s.t0;if(e>=x.T+300&&!s.te){s.te=pids().filter(p=>!s.in.includes(p));s.T=x.T;s.klapt=t;sync()}
          if(s.te&&t>s.klapt+(s.te.length?7600:2600))this.uitslag();
          else if(!s.te&&!s.snel&&s.in.length===pids().length&&e<x.T-2500){s.snel=t;s.T=x.T;sync()}
          if(s.snel&&!s.te&&t>s.snel+2200){s.te=[];s.klapt=t;sync()}}},
      uitslag(){const l=pids().map(id=>({id,t:x.box[id]??null})).map(r=>({...r,ok:r.t!=null&&r.t<=x.T})).sort((a,b)=>(b.ok-a.ok)||(b.t||0)-(a.t||0));
        const p={};l.forEach((r,i)=>{r.pl=r.ok?1+l.filter(q=>q.ok&&q.t>r.t).length:0;r.d=r.t==null?null:x.T-r.t;r.p=r.ok?6-r.pl:0;p[r.id]=r.p;tb(r.id,0,r.ok&&r.pl===1?1:0);tb(r.id,1,-Math.round(r.ok?r.d:x.T));
          if(r.ok&&r.pl<4)r.geef=[{n:1,s:s.n>=3?'zwaar':'middel',w:s.n>=3?'zware shot':'middel shot'},{n:2,s:'licht',w:'lichte shots'},{n:1,s:'licht',w:'lichte shot'}][r.pl-1]});
        optel(p);s.races.push(Object.fromEntries(l.map(r=>[r.id,{pl:r.pl,d:r.ok?r.d:null,m:Math.round(r.ok?r.d:x.T)}])));s.snel=0;fase('uitslag',{res:l,T:x.T,geef:{},tu:net.now()})},
      verder(o){if(s.ph==='uitleg')this.heat(o);else if(s.ph==='uitslag'){if(o&&o.over)this.terug();this.heat(o)}else if(s.ph==='rij'&&o&&o.over){s.n--;this.heat(o)}},
      /* race over doen: punten en beslisser van de laatste race terugdraaien */
      terug(){const r=s.races.pop();if(r)for(const id in r){s.tot_[id]=(s.tot_[id]||0)-(r[id].pl?6-r[id].pl:0);tb(id,0,r[id].pl===1?-1:0);tb(id,1,r[id].m)}s.n--}},
    dummy:BLUF.motor({get s(){return s},get x(){return x},set x(v){x=v},basis:g=>basis(g),fase:(...a)=>fase(...a),sync:()=>sync(),optel:p=>optel(p),pids:()=>pids(),net,inhoud}),
    imp:ImpSpel({get s(){return s},get x(){return x},set x(v){x=v},net,inhoud,fase,basis,optel,pids,sync,eind:(l,e)=>fase('eind',{lijst:l,...e})}),
    quiz:typeof QuizSpel==='function'?QuizSpel({net,inhoud,s:()=>s,x:()=>x,fase,optel,pids,sync,basis,plekken}):{
      start(o){basis('quiz');s.max=Math.min(o.max||99,inhoud.quiz.length);fase('uitleg')},
      vraag(){const q=inhoud.quiz[s.n];s.n++;x={q,a:{}};fase('vraag',{q:q.q,opts:q.options,sec:q.seconds||20,dub:q.points===2,t0:net.now()+3500,goed:null,win:null},3500+(q.seconds||20)*1000+700)},
      in(pid,v){if(s.ph==='vraag'&&Number.isInteger(v.o)&&typeof v.t==='number'&&!s.in.includes(pid)){const d=v.t-s.t0;if(d<0||d>s.sec*1000+300)return;x.a[pid]={o:v.o,d};s.in.push(pid);sync();if(s.in.length===pids().length)this.goed()}},
      goed(){const g=s.opts.indexOf(x.q.a),p={};for(const [i,a] of Object.entries(x.a))p[i]=a.o===g?Math.round((1000-(s.opts.length===2?200:500)*Math.min(1,a.d/(s.sec*1000)))*(x.q.points===2?2:1)):0;optel(p);fase('goed',{goed:g,ant:Object.fromEntries(Object.entries(x.a).map(([i,a])=>[i,a.o])),win:p})},
      tik(t){if(s.ph==='vraag'&&t>s.tot)this.goed()},
      verder(){if(s.ph==='uitleg')this.vraag();else if(s.ph==='vraag')this.goed();else if(s.ph==='goed')s.n>=s.max?eind():this.vraag()}}};
  const eind=()=>S[s.g]&&S[s.g].eind?S[s.g].eind():fase('eind',{lijst:plekken(s.tot_),t0:net.now(),races:s.races||null});
  function doe(c){
    if(c.a==='start'&&S[c.g]){if(s.g===c.g&&s.ph!=='eind')return;/* dubbel tikken start niet opnieuw */S[c.g].start(c.o||{});if(c.o&&c.o.kort){s.kort=1;sync()}}
    else if(c.a==='verder'&&S[s.g]){if(s.ph==='eind')return naarLobby();if(c.k&&c.k!==s.k)return;S[s.g].verder(c.o)}
    else if(c.a==='eind'&&S[s.g]&&s.ph!=='eind')S[s.g].einde?S[s.g].einde():eind();
    else if(c.a==='lobby')naarLobby();
    else if(c.a==='kleur'){/* gk = zelf gekozen. Een voorlopig team mag een ander overnemen, dan ruilen ze. c.w (Ivo) lukt altijd. */
      if(!teamVan(c.c))return;const p=s.pl.find(q=>q.id===c.p),q=s.pl.find(q=>q.c===c.c&&q.id!==c.p);
      if(c.p==='ivo'){if(q&&q.gk&&!c.w)return;if(q)q.c=ploeg.gc&&ploeg.gc!==c.c?ploeg.gc:vrijTeam(c.c);ploeg.gc=c.c;if(p)p.c=c.c;return sync()}
      /* een keer gekozen is vast; alleen Ivo (w) kan het nog wijzigen */if(!p||!c.w&&(s.g!=='lobby'||p.gk||q&&q.gk||ploeg.gc===c.c))return;
      if(q)q.c=p.c;if(ploeg.gc===c.c)ploeg.gc=p.c;p.c=c.c;p.gk=1;if(ploeg.pvast)vulNr();sync()}
    else if(c.a==='teamsleeg'){/* avond op nul: niemand heeft nog gekozen */ploeg={pvast:0,av:uid()};delete s.gc;delete s.nv;s.pl.forEach(p=>{delete p.gk;delete p.nr});sync()}
    else if(c.a==='nummer'){/* startnummer 1 tot en met 99, elk een keer, een keer gekozen is vast. c.w (Ivo) lukt altijd en ruilt */const p=IMP.zonder(s.pl).find(q=>q.id===c.p),n=c.n;if(!p||!Number.isInteger(n)||n<1||n>99)return;const q=s.pl.find(x=>x.id!==p.id&&x.nr===n);
      if(!c.w&&(s.g!=='lobby'||!p.gk||p.nr||q||ploeg.pvast))return;if(q){if(p.nr)q.nr=p.nr;else delete q.nr}p.nr=n;if(ploeg.pvast||s.g!=='lobby')vulNr();sync()}
    else if(c.a==='naamvrij'){/* Ivo herstelt een vergissing: die telefoon gaat terug naar het naamscherm */const p=s.pl.find(q=>q.id===c.p);if(!p)return;ploeg.nv={...ploeg.nv,[c.p]:((ploeg.nv||{})[c.p]||0)+1};delete p.gk;delete p.nr;sync()}
    else if(c.a==='teamslot'){ploeg.pvast=c.aan?1:0;if(c.aan)vulNr();sync()}}
  const vrijTeam=(niet)=>TEAMS.find(t=>t.id!==niet&&t.id!==ploeg.gc&&!s.pl.some(p=>p.c===t.id)).id;
  const naarLobby=()=>{const pl=IMP.zonder(s.pl);s={...nieuw(),pl};x={};sync()};
  net.on('eng',v=>{const was=actief;actief=v===ik;if(was&&!actief)api.over?.()});
  net.set('eng',ik);
  const geladen=()=>{if(++klaar<2)return;if(!s)s=nieuw();x=x||{};ploeg={...(teamVan(s.gc)?{gc:s.gc}:{}),pvast:s.pvast?1:0,...(s.av?{av:s.av}:{}),...(s.nv?{nv:s.nv}:{})};/* oude stand met kleuren */s.pl.forEach(p=>{if(!teamVan(p.c)){p.c=null;const d=PL0.find(q=>q[0]===p.id)?.[2];p.c=d&&!s.pl.some(q=>q.c===d)?d:vrijTeam();delete p.gk}});sync();api.klaar=true;api.op?.()};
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
   Openbare stand s: rid cat vol rnd b hints hr max shot | onthul: rev top gepakt imp tl t0 | gok: gok{txt goed(true,false,null=Ivo beslist) w t t2} | uit: win waarom w raadt gokt
   Geheim x: w imp st lijst gehad stat
   ===================================================================== */
const IMP={hint:20000,stem:90000,gok:45000,meer:30000,gast:'ivo',gastPl:{id:'ivo',n:'Ivo',c:'haas'},
  /* wie meedoet zonder eigen punten in het toernooi telt niet mee in de einduitslag */
  mee:pl=>pl.some(p=>p.id==='ivo'),zonder:pl=>pl.filter(p=>p.id!=='ivo'),
  afst:(a,b)=>{let v=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(v[j]+1,n[j-1]+1,v[j-1]+(a[i-1]===b[j-1]?0:1));v=n}return v[b.length]},
  /* vrije gok: true = goed (ook met tikfout), false = zeker fout, null = twijfel, dan beslist Ivo */
  keur(t,w,lijst=[],cat=''){const a=norm(t),b=norm(w),mag=n=>n>=8?2:n>=5?1:0;if(!a)return false;if(a===b)return true;
    if(lijst.some(o=>o!==w&&norm(o)===a))return false;if(this.afst(a,b)<=mag(b.length))return true;
    if(/^Formule 1/.test(cat)){const d=x=>x.split(/[\s-]+/).map(norm).filter(q=>q.length>2),s=d(w);if(s.length>1&&s.some(q=>this.afst(a,q)<=mag(q.length)&&!lijst.some(o=>o!==w&&d(o).includes(q))))return true}
    return null},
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
    start(o={}){basis('imp');const s=h.s;h.x={rij:schud(C.map((_,i)=>i)),ci:0,gehad:{},oud:[],stat:{}};s.max=o.max||3;s.hr=[1,2,3].includes(o.hr)?o.hr:3;s.shot=!!o.shot;this.gast(o.ivo!==false);fase('uitleg')},
    gast(aan){const s=h.s,z=IMP.zonder(s.pl);if(aan){const vrij=c=>c&&!z.some(p=>p.c===c),c=vrij(s.gc)?s.gc:TEAMS.find(q=>vrij(q.id)).id;s.pl=[...z,{...IMP.gastPl,c}]}else s.pl=z},
    ronde(){const s=h.s,x=h.x,c=C[x.rij[x.ci++%x.rij.length]];s.n++;
      let vrij=c.w.filter(w=>!x.oud.includes(w));if(!vrij.length)vrij=c.w;const eerst=vrij.filter(w=>inhoud.imp?.eerst?.includes(w));if(eerst.length)vrij=eerst;
      x.w=vrij[Math.floor(Math.random()*vrij.length)];x.oud.push(x.w);x.imp=kiesImp();x.gehad[x.imp]=(x.gehad[x.imp]||0)+1;x.st={};x.gepakt=null;
      x.lijst=c.w;
      /* de imposter begint nooit: die heeft dan nog niets gehoord */
      const vol=schud(pids());if(vol[0]===x.imp&&vol.length>1){const j=1+Math.floor(Math.random()*(vol.length-1));[vol[0],vol[j]]=[vol[j],vol[0]]}
      const rid=uid();fase('kaart',{rid,cat:c.c,vol,rnd:1,b:0,hints:{},rev:null,top:null,gepakt:null,imp:null,tl:null,gok:null,win:null,waarom:null,w:null,raadt:null,gokt:null,t0:0});
      pids().forEach(p=>net.set('priv/'+p,JSON.stringify({r:rid,k:s.k,imp:p===x.imp,w:p===x.imp?null:x.w,cat:c.c})))},
    opnieuw(){const s=h.s,x=h.x;if(!['kaart','hint','stem'].includes(s.ph))return;s.n--;x.gehad[x.imp]--;this.ronde()},
    in(pid,v){const s=h.s,x=h.x;
      if(s.ph==='kaart'&&v.gezien&&!s.in.includes(pid)){s.in.push(pid);sync();if(s.in.length===pids().length)this.hint()}
      else if(s.ph==='hint'&&typeof v.hint==='string'&&s.vol[s.b]===pid){const t=IMP.schoon(v.hint);
        const nee=m=>net.set('msg/'+pid,JSON.stringify({k:s.k,m,n:uid()}));if(!norm(t))return;
        if(pid!==x.imp&&norm(t).includes(norm(x.w)))return nee('woord');if(Object.values(s.hints).flat().some(q=>norm(q)===norm(t)))return nee('dubbel');
        this.beurt(t)}
      else if(s.ph==='stem'&&pids().includes(v.o)&&v.o!==pid){x.st[pid]=v.o;if(!s.in.includes(pid))s.in.push(pid);sync();if(s.in.length===pids().length)this.onthul()}
      else if(s.ph==='gok'&&pid===x.imp&&typeof v.gok==='string'&&!s.gok&&IMP.schoon(v.gok))this.gokKlaar(v.gok)},
    hint(){fase('hint',{rnd:1,b:0},IMP.hint)},
    beurt(t=''){const s=h.s,p=s.vol[s.b];(s.hints[p]=s.hints[p]||[])[s.rnd-1]=t;let b=s.b+1,r=s.rnd;if(b>=s.vol.length){b=0;r++}if(r>s.hr)return fase('stem',{},IMP.stem);fase('hint',{rnd:r,b},IMP.hint)},
    onthul(){const s=h.s,x=h.x,n={};Object.values(x.st).forEach(o=>n[o]=(n[o]||0)+1);const m=Math.max(0,...Object.values(n)),tops=Object.keys(n).filter(o=>n[o]===m),top=tops.length===1?tops[0]:null;x.gepakt=top===x.imp;
      /* stemmen op de hoofdverdachte komen als laatste, dat is spannender */
      const rev=s.vol.filter(p=>x.st[p]).map(p=>[p,x.st[p]]).sort((a,b)=>(a[1]===top)-(b[1]===top)),v0=1600,dv=1500,oo=v0+rev.length*dv+500,stp=oo+3200,im=x.gepakt?null:stp+(top?3200:400);
      fase('onthul',{rev,top,tops,gepakt:x.gepakt,imp:x.imp,t0:net.now(),tl:{v0,dv,oo,stp,im,eind:(im??stp)+4200}})},
    gok(){fase('gok',{gok:null},IMP.gok)},
    gokKlaar(v){const s=h.s,x=h.x,txt=IMP.schoon(v);s.gok={txt,goed:IMP.keur(txt,x.w,x.lijst,s.cat),w:x.w,t:net.now()};s.tot=0;sync()},
    uit(){const s=h.s,x=h.x,gp=!!x.gepakt,goed=!!(s.gok&&s.gok.goed),p={},wr={};
      pids().forEach(i=>{const st=x.stat[i]=x.stat[i]||st0();wr[i]=[];p[i]=0;
        if(i===x.imp){if(!gp){p[i]=3;wr[i].push(['Ontsnapt',3]);st.ont++}else if(goed){p[i]=2;wr[i].push(['Woord geraden',2]);st.raad++}else wr[i].push(['Gepakt',0])}
        else{if(gp){const t=goed?1:2;p[i]+=t;wr[i].push(['Imposter gepakt',t])}if(x.st[i]===x.imp){p[i]+=1;wr[i].push(['Goed gestemd',1]);st.goed++}st.ver+=Object.values(x.st).filter(o=>o===i).length}});
      optel(p);fase('uit',{win:p,waarom:wr,w:x.w,imp:x.imp,gepakt:gp,raadt:gp?(goed?'goed':'fout'):null,gokt:gp&&s.gok?s.gok.txt:null,t0:net.now()})},
    /* gelijke punten: eerst vaakst de imposter aangewezen, dan vaakst ontsnapt, dan minst vaak onterecht verdacht */
    einde(){const s=h.s,x=h.x,l=pids().filter(id=>id!==IMP.gast).map(id=>({id,p:s.tot_[id]||0,...(x.stat?.[id]||st0())})).sort((a,b)=>b.p-a.p||b.goed-a.goed||b.ont-a.ont||a.ver-b.ver),key=r=>[r.p,r.goed,r.ont,r.ver].join();
      l.forEach((r,i)=>{r.pl=i&&key(l[i-1])===key(r)?l[i-1].pl:i+1;r.tb=l.some(q=>q!==r&&q.p===r.p)});
      const top=(f,min=1)=>{const m=Math.max(...l.map(f));const w=l.filter(r=>f(r)===m);return m>=min&&w.length===1?[w[0].id,m]:null},prijs=[];
      let a=top(r=>r.goed);if(a)prijs.push({t:'Scherpste neus',id:a[0],sub:`${a[1]} keer de imposter aangewezen`});a=top(r=>r.ont+r.raad);if(a)prijs.push({t:'Beste leugenaar',id:a[0],sub:a[1]===1?'als imposter weggekomen':`${a[1]} keer als imposter weggekomen`});a=top(r=>r.ver,2);if(a)prijs.push({t:'Hoofdverdachte',id:a[0],sub:`${a[1]} stemmen gekregen en toch onschuldig`});
      h.eind(l,{prijs,gast:IMP.mee(s.pl)?s.tot_[IMP.gast]||0:null})},
    tik(t){const s=h.s;if(s.ph==='stem'&&t>s.tot)this.onthul();
      else if(s.ph==='onthul'&&t>s.t0+s.tl.eind)h.x.gepakt?this.gok():this.uit();
      else if(s.ph==='gok'){if(!s.gok&&t>s.tot+1200)this.gokKlaar('');else if(s.gok&&s.gok.goed!==null&&t>(s.gok.t2?s.gok.t2+3600:s.gok.t+5600))this.uit()}},
    verder(o){const s=h.s;if(o&&o.opnieuw)return this.opnieuw();
      if(s.ph==='uitleg'){if(o&&o.hr){s.hr=Math.max(1,Math.min(3,o.hr));return sync()}if(o&&o.max){s.max=Math.max(1,Math.min(6,o.max));return sync()}if(o&&'ivo' in o){this.gast(!!o.ivo);return sync()}if(o&&'shot' in o){s.shot=!!o.shot;return sync()}this.ronde()}
      else if(s.ph==='kaart')this.hint();else if(s.ph==='hint')this.beurt('');else if(s.ph==='stem'){if(o&&o.meer){s.tot=Math.max(s.tot,net.now())+IMP.meer;return sync()}this.onthul()}
      else if(s.ph==='onthul')h.x.gepakt?this.gok():this.uit();else if(s.ph==='gok'){if(!s.gok)this.gokKlaar('');else if(s.gok.goed===null){if(o&&'goed' in o){s.gok.goed=!!o.goed;s.gok.t2=net.now();sync()}}else this.uit()}
     
      else if(s.ph==='uit')s.n>=s.max?this.einde():this.ronde()}};
  return G}

/* ---------- tv ---------- */
function ImpTV(h){const {st,$,$$,kop,net}=h;let stap=-1,mijl=[],pr=-1,op='';
  const N=id=>esc(naam(h.s,id)),K=id=>TM(P(h.s,id).c).licht;
  const top=i=>{const s=h.s;return `<div class="ip-top"><div class="ip-cat"><small>Categorie</small><b>${esc(s.cat)}</b></div><ol class="ip-stap">${['Pas','Hints','Stemmen','Onthulling'].map((t,j)=>`<li class="${j<i?'was':j===i?'nu':''}">${t}</li>`).join('')}</ol></div>`};
  const zes=()=>h.s.pl.length>5?'n6':'';
  const hd=()=>kop('Imposter in de paddock',`Ronde ${h.s.n} van ${h.s.max}`);
  const chip=(t,nieuw)=>t==null?'<span class="h leeg"></span>':t===''?`<span class="h stil${nieuw?' nieuw':''}">overgeslagen</span>`:`<span class="h${t.length>(h.s.hr>2?9:12)?' lang':''}${nieuw?' nieuw':''}">${esc(t)}</span>`;
  /* het hintbord: rijen in spreekvolgorde */
  const bord=(nu,nieuw)=>{const s=h.s;return `<div class="ip-bord hr${s.hr}"><div class="ip-bk"><span></span>${s.hr>1?Array.from({length:s.hr},(_,i)=>`<span class="${s.ph==='hint'&&s.rnd===i+1?'nu':''}">Rondje ${i+1}</span>`).join(''):'<span>Hint</span>'}</div>${s.vol.map((id,i)=>{const p=P(s,id),hh=s.hints[id]||[];
    return `<div class="ip-rij ${id===nu?'nu':''}" style="${kv(p.c)}"><i>${i+1}</i>${band(p)}<b>${esc(p.n)}</b>${Array.from({length:s.hr},(_,r)=>chip(hh[r],nieuw&&nieuw[0]===id&&nieuw[1]===r)).join('')}</div>`}).join('')}</div>`};
  const vorige=()=>{const s=h.s;let b=s.b-1,r=s.rnd;if(s.ph==='stem'){b=s.vol.length-1;r=s.hr}else if(b<0){b=s.vol.length-1;r--}return r<1?null:[s.vol[b],r-1]};
  const V={
    uitleg(){const s=h.s,pt=[['Imposter gepakt','2 punten voor de rest'],['Raadt hij daarna het woord','2 voor de imposter, de rest nog 1'],['Imposter ontsnapt','3 punten voor de imposter'],['Zelf de imposter aangewezen','Altijd 1 punt erbij']];
      return kop('Volgende spel',`${s.max} rondes`)+`<div class="vlak ip ip-uitleg"><h1>Imposter in de paddock</h1><p class="ip-sub">Eén van jullie hoort niet bij het team. Wie?</p>
      <div class="ip-3">${[['1','Geheim woord','Iedereen krijgt hetzelfde woord op zijn telefoon. De imposter ziet alleen de categorie.','<div class="ip-mini"><span>Frikandel</span><span>Frikandel</span><span class="x">???</span><span>Frikandel</span><span>Frikandel</span></div>'],
        ['2',['','Eén rondje hints','Twee rondjes hints','Drie rondjes hints'][s.hr],'Om de beurt typ je één woord als hint. Te duidelijk helpt de imposter, te vaag maakt jou verdacht.','<div class="ip-mini b"><span>Vet</span><span>Saus</span><span class="x">Eh, lekker</span></div>'],
        ['3','Stemmen','Anderhalve minuut overleg. Wijs op je telefoon de imposter aan. Bij gelijke stand ontsnapt hij.','<div class="ip-mini s"><i></i><i></i><i></i><i class="x"></i><i></i></div>']].map((c,i)=>`<section style="animation-delay:${.3+i*.45}s"><i>${c[0]}</i><h2>${c[1]}</h2><p>${c[2]}</p>${c[3]}</section>`).join('')}</div>
      <aside class="ip-pt0"><b>Punten</b>${pt.map(r=>`<div><span>${r[0]}</span><em>${r[1]}</em></div>`).join('')}<small>Een gepakte imposter typt nog één gok. Je eindplaats is 5, 4, 3, 2 of 1 WK-punt waard.</small></aside></div>`},
    kaart(){const s=h.s;return hd()+`<div class="vlak ip ${zes()} ip-kaart">${top(0)}<h1>Bekijk je pas op je telefoon</h1><p class="ip-sub">Houd je scherm voor jezelf. Eén van jullie is de imposter.</p><div class="ip-passen">${s.pl.map((p,i)=>`<div class="ip-pas" data-ip="${p.id}" style="${kv(p.c)};animation-delay:${i*.12}s"><div class="vel"><small>Paddock pass</small>${band(p)}<b>${esc(p.n)}</b><em></em></div></div>`).join('')}</div></div>`},
    hint(){const s=h.s,p=P(s,s.vol[s.b]);return kop('Imposter in de paddock',`Ronde ${s.n} van ${s.max}`)+`<div class="vlak ip ${zes()} ip-hint">${top(1)}<div class="ip-2 h${s.hr}">${bord(p.id,vorige())}
      <div class="ip-spot" style="${kv(p.c)}"><small>Aan de beurt${s.hr>1?`, rondje ${s.rnd} van ${s.hr}`:''}</small>${band(p)}<h1>${esc(p.n)}</h1><p>Typ één woord als hint</p><div class="ip-klok"><i></i></div></div></div></div>`},
    stem(){const s=h.s;return hd()+`<div class="vlak ip ${zes()} ip-stem">${top(2)}<div class="ip-2 h${s.hr}">${bord(null,vorige())}
      <div class="ip-spot vr"><small>Overleg hardop, stem op je telefoon</small><h1>Wie is de imposter?</h1><div class="ip-tel"></div><div class="ip-wie5">${s.pl.map(p=>`<div data-sp="${p.id}">${band(p)}</div>`).join('')}</div><p class="ip-n"></p><div class="ip-klok"><i></i></div></div></div></div>`},
    onthul(){const s=h.s;return hd()+`<div class="vlak ip ${zes()} ip-ont">${top(3)}<h1 class="ip-kr">De stemmen zijn binnen</h1><p class="ip-ks">&nbsp;</p><div class="ip-verd">${s.vol.map(id=>{const p=P(s,id);return `<div class="ip-v" data-v="${id}" style="${kv(p.c)}"><div class="stapel"></div><div class="kop2">${band(p)}<div class="lint"></div></div><b>${esc(p.n)}</b><u>0</u></div>`}).join('')}</div></div>`},
    gok(){const s=h.s,p=P(s,s.imp);return hd()+`<div class="vlak ip ip-gok">${top(3)}<div class="ip-2 om"><div class="ip-spot gp" style="${kv(p.c)}"><small>Gepakt</small>${band(p)}<h1>${esc(p.n)}</h1><p class="ip-gt">Laatste kans: typ het geheime woord op je telefoon</p><div class="ip-tel"></div><div class="ip-klok"><i></i></div></div>
      <div class="ip-vrij"><small>Het geheime woord zit in</small><h2>${esc(s.cat)}</h2><div class="ip-gk"><small>${esc(p.n)} gokt</small><b class="g">...</b></div><div class="ip-gk w"><small>Het geheime woord</small><b class="g">? ? ?</b></div><p class="ip-oord"></p></div></div></div>`},
    uit(){const s=h.s,p=P(s,s.imp),u=IMP.uitslag(s.gepakt,s.raadt);
      return hd()+`<div class="vlak ip ${zes()} ip-uit"><div class="ip-u1"><div class="ip-woord"><small>Het geheime woord</small><b class="${s.w.length>13?'lang':''}">${esc(s.w)}</b><em>${esc(s.cat)}</em></div>
      <div class="ip-dader ${s.gepakt?(s.raadt==='goed'?'half':'gp'):'ont'}" style="${kv(p.c)}">${band(p)}<div><small>De imposter</small><b>${esc(p.n)}</b><em>${u}</em>${s.gokt?`<small class="gk">Gok: ${esc(s.gokt)}</small>`:''}</div></div></div>
      <div class="ip-pt">${s.pl.map((q,i)=>`<div class="${q.id===s.imp?'im':''}" style="${kv(q.c)};animation-delay:${.5+i*.18}s">${band(q)}<b>${esc(q.n)}</b><div class="wr">${(s.waarom[q.id]||[]).filter(w=>w[1]).map(w=>`<span>${w[0]} <u>+${w[1]}</u></span>`).join('')||'<span class="nul">Geen punten</span>'}</div><strong>+${s.win[q.id]||0}</strong><small>totaal ${s.tot_[q.id]||0}</small></div>`).join('')}</div>
      ${s.shot?`<p class="ip-shot">${s.gepakt&&s.raadt!=='goed'?`<b>${esc(p.n)}</b> is gepakt en neemt een lichte shot`:`<b>${esc(p.n)}</b> komt ermee weg en deelt een lichte shot uit`}</p>`:''}</div>`},
    eind(){const s=h.s;return kop('Imposter in de paddock','Einduitslag')+`<div class="vlak ip ip-eind"><div class="tab pod">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div style="${kv(p.c)};animation-delay:${(s.lijst.length-i)*.7}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}${r.tb?`<small>${r.goed} keer goed gestemd${r.ont?', '+r.ont+' keer ontsnapt':''}</small>`:''}</b><span>${r.p}<small>${r.p===1?'punt':'punten'} in dit spel</small></span></div>`}).join('')}</div>
      ${s.gast!=null?`<p class="ip-gast">Ivo speelde buiten de uitslag om mee en pakte ${s.gast} ${s.gast===1?'punt':'punten'}</p>`:''}<div class="ip-prijs">${(s.prijs||[]).map((a,i)=>{const p=P(s,a.id);return `<div style="${kv(p.c)};animation-delay:${4+i*.5}s">${band(p)}<div><small>${a.t}</small><b>${esc(p.n)}</b><em>${a.sub}</em></div></div>`}).join('')}</div>
      ${typeof shotZin==='function'?`<p class="shots" style="animation:in .6s ${(s.lijst.length+1.4)*.7}s both">${shotZin(s,x=>'<b>'+x+'</b>')}</p>`:''}</div>`}};
  /* tijdlijn van de onthulling: elke stap is opnieuw op te bouwen na verversen */
  const bouw=()=>{const s=h.s,tl=s.tl,kr=(t,sub='')=>{const a=$('.ip-kr'),b=$('.ip-ks');if(a){a.innerHTML=t;a.classList.remove('pof');void a.offsetWidth;a.classList.add('pof')}if(b)b.innerHTML=sub||'&nbsp;'},col=id=>$(`[data-v="${id}"]`);
    mijl=s.rev.map(([van,op],j)=>({t:tl.v0+j*tl.dv,f(vers){const c=col(op);if(!c)return;c.querySelector('.stapel').insertAdjacentHTML('beforeend',`<div class="mini" style="${kv(P(h.s,van).c)}">${band(P(s,van))}</div>`);c.querySelector('u').textContent=c.querySelectorAll('.mini').length;c.classList.add('raak');setTimeout(()=>c.classList.remove('raak'),500);kr(`${N(van)} stemt op <span style="color:${K(op)}">${N(op)}</span>`);vers&&ImpS('stemval')}}));
    mijl.push({t:tl.oo,f(vers){if(s.top){$$('.ip-v').forEach(c=>c.classList.toggle('dof',c.dataset.v!==s.top));const c=col(s.top);c.classList.add('oo');c.querySelector('.lint').textContent='Onder onderzoek';kr(`Meeste stemmen: ${N(s.top)}`,'Is dit de imposter?');vers&&ImpS('onderzoek')}else{kr('Geen meerderheid',(s.tops||[]).length?`De stemmen staken tussen ${en(s.tops.map(N))}. De imposter ontsnapt.`:'Niemand heeft gestemd. De imposter ontsnapt.');vers&&ImpS('onschuldig')}}});
    mijl.push({t:tl.stp,f(vers){if(!s.top)return;const c=col(s.top);c.classList.remove('oo');if(s.gepakt){c.classList.add('imp');c.querySelector('.lint').textContent='Imposter';kr('Gepakt!',`${N(s.imp)} is de imposter`);st.insertAdjacentHTML('beforeend','<div class="ip-flits"></div>');vers&&ImpS('gepakt')}else{c.classList.add('ons');c.querySelector('.lint').textContent='Onschuldig';kr('Mis!',`${N(s.top)} hoort gewoon bij het team`);vers&&ImpS('onschuldig')}}});
    if(tl.im!=null)mijl.push({t:tl.im,f(vers){$$('.ip-v').forEach(c=>c.classList.toggle('dof',c.dataset.v!==s.imp));const c=col(s.imp);c.classList.remove('dof');c.classList.add('imp');c.querySelector('.lint').textContent='Imposter';kr(`${N(s.imp)} is de imposter`,'En komt ermee weg');st.insertAdjacentHTML('beforeend','<div class="ip-flits r"></div>');vers&&ImpS('ontsnapt')}})};
  const pas1=o=>{let f=84;o.style.fontSize=f+'px';while(f>34&&o.scrollWidth>o.clientWidth)o.style.fontSize=(f-=6)+'px'};
  const klok=(n,duur)=>{const s=h.s,r=Math.max(0,s.tot-n),b=$('.ip-klok i');if(b)b.style.transform=`scaleX(${s.tot?Math.min(1,r/duur):0})`;return s.tot?Math.ceil(r/1000):0};
  return {V,
    teken(){stap=-1;pr=-1;op='';mijl=[];const s=h.s;if(s.ph==='onthul')bouw();if(s.ph==='hint')ImpS('beurt');if(s.ph==='uit')ImpS('uit');if(s.ph==='hint'||s.ph==='stem'){const v=vorige();if(v&&(s.hints[v[0]]||[])[v[1]])ImpS('hint')}this.bij()},
    bij(){const s=h.s;
      $$('[data-ip]').forEach(o=>{const n=s.in.includes(o.dataset.ip);if(n&&!o.classList.contains('ja'))ImpS('pas');o.classList.toggle('ja',n);o.querySelector('em').textContent=n?'Bekeken':'Nog niet bekeken'});
      $$('[data-sp]').forEach(o=>{const n=s.in.includes(o.dataset.sp);if(n&&!o.classList.contains('ja'))ImpS('stemin');o.classList.toggle('ja',n)});const q=$('.ip-n');if(q)q.textContent=`${s.in.length} van ${s.pl.length} hebben gestemd`;
      if(s.ph==='gok'&&s.gok&&op!==s.k){op=s.k;const o=$('.ip-gk .g'),t=$('.ip-gt'),x=$('.ip-tel');if(o){o.textContent=s.gok.txt||'Niets';o.classList.add('in');pas1(o)}if(x)x.textContent='';$('.ip-klok')?.remove();if(t)t.textContent=s.gok.txt?`${naam(s,s.imp)} gokt`:'Te laat!';ImpS('gokkies')}},
    lus(n){const s=h.s;
      if(s.ph==='hint'){const c=klok(n,IMP.hint);if(s.tot&&n>s.tot&&op!==s.k){op=s.k;$('.ip-spot')?.classList.add('op');const p=$('.ip-spot p');if(p)p.textContent='Tijd! Typ je hint';ImpS('tijdop')}}
      if(s.ph==='stem'||(s.ph==='gok'&&!s.gok)){const c=klok(n,s.ph==='stem'?IMP.stem:IMP.gok),x=$('.ip-tel');if(x&&c!==pr){x.textContent=s.ph==='stem'?Math.floor(c/60)+':'+String(c%60).padStart(2,'0'):c;if(c<=5&&c>0&&pr>0)ImpS('tel');pr=c}}
      if(s.ph==='gok'&&s.gok){const e=n-s.gok.t,g=s.gok,t=$('.ip-gt'),x=$('.ip-tel');if(x)x.textContent='';
        if(e>2200&&stap<1){stap=1;const o=$('.ip-gk.w .g');if(o){o.textContent=g.w;o.classList.add('in');pas1(o)}if(g.goed===null){if(t)t.textContent='Is dit goed genoeg?';$('.ip-oord').textContent='Ivo beslist'}}
        if(stap===1&&g.goed!==null&&(!g.t2||n>=g.t2)){stap=2;const vers=n-(g.t2||g.t+2200)<1500;$('.ip-oord').textContent='';if(t)t.textContent=g.goed?'Goed geraden!':'Fout!';$('.ip-spot')?.classList.add(g.goed?'goed':'fout');$('.ip-gk')?.classList.add(g.goed?'goed':'fout');vers&&ImpS(g.goed?'gokgoed':'gokfout')}}
      if(s.ph==='onthul'&&mijl.length){const e=n-s.t0;let i=-1;while(i+1<mijl.length&&e>=mijl[i+1].t)i++;for(let j=stap+1;j<=i;j++)mijl[j].f(j===i&&e-mijl[j].t<1500);if(i>stap)stap=i}}}}

/* ---------- telefoon ---------- */
function ImpTel(h){const {root,net}=h;let dicht=0,open=0;
  const geh=k=>{try{return JSON.parse(sessionStorage.getItem('imp:'+h.wie+k))}catch{return null}},onth=(k,v)=>{try{sessionStorage.setItem('imp:'+h.wie+k,JSON.stringify(v))}catch{}};
  const priv=()=>{const s=h.s,p=h.priv;return p&&(p.r?p.r===s.rid:true)?p:null};
  /* de pas ziet er voor iedereen hetzelfde uit: zelfde kleur, zelfde opbouw, alleen de tekst verschilt */
  const pas=(klein)=>`<button class="ip-pk${klein?' klein':''}" data-impk><span class="voor"><i></i><b>${klein?'Houd ingedrukt om je pas te zien':'Houd ingedrukt'}</b>${klein?'':'<small>Laat niemand meekijken</small>'}</span><span class="achter"></span></button>`;
  const lijst=()=>{const s=h.s;return `<div class="ip-hl">${s.vol.map(id=>{const p=P(s,id),hh=(s.hints[id]||[]).map(t=>t===''?'<i>geen</i>':`<b>${esc(t)}</b>`);return `<div class="${s.ph==='hint'&&s.vol[s.b]===id?'nu':''}" style="${kv(p.c)}">${band(p)}<span>${esc(p.n)}</span><em>${hh.join('')||'<i>nog geen hint</i>'}</em></div>`}).join('')}</div>`};
  const V={
    kaart(){const s=h.s,w=h.wie;if(!priv())return h.wacht('Je pas komt eraan');const al=s.in.includes(w),gez=geh(s.rid+'z');return `<h2>Jouw paddock pass</h2><p>Categorie: <b style="color:#fff">${esc(s.cat)}</b></p>${pas()}<button class="hfd" data-imp="gezien" ${al||!gez?'disabled':''}>${al?'Wachten op de rest':'Ik heb gekeken'}</button>`},
    hint(){const s=h.s,w=h.wie,nu=s.vol[s.b]===w,m=h.msg;return nu?`<div class="ip-jij"><small>${s.hr>1?`Rondje ${s.rnd} van ${s.hr}`:'Hints'}</small><b>Jij bent aan de beurt</b></div><p>Typ één woord. Het komt op de tv.</p>${m&&m.k===s.k&&(m.m==='woord'||m.m==='dubbel')?`<p class="ip-fout">${m.m==='woord'?'Dat is het geheime woord zelf. Typ een hint.':'Die hint is al geweest. Typ een andere.'}</p>`:''}<input class="ip-in" maxlength="22" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Jouw hint" aria-label="Jouw hint" value="${esc(geh(s.k+'c')||'')}"><button class="hfd" data-imp="hint">Verstuur mijn hint</button>${pas(1)}`
      :`<h2>${esc(naam(s,s.vol[s.b]))} geeft een hint</h2>${lijst()}${pas(1)}`},
    stem(){const s=h.s,w=h.wie,mijn=(h.lok[s.k]||geh(s.k)||{}).o;return `<div class="tijd"><i></i></div><h2>Wie is de imposter?</h2>${s.vol.filter(id=>id!==w).map(id=>{const p=P(s,id),hh=(s.hints[id]||[]).filter(Boolean);return `<button class="kn ip-sk ${mijn===id?'aan':''}" data-imp="stem" data-wie="${id}" style="${kv(p.c)}">${band(p)}<span>${esc(p.n)}<small>${hh.length?esc(hh.join(' · ')):'geen hints'}</small></span></button>`}).join('')}<p>${mijn?'Je stem staat. Wisselen kan tot iedereen heeft gestemd.':'Tik op een naam.'}</p>${pas(1)}`},
    onthul(){return h.wacht('Kijk op de tv','De stemmen worden geteld')},
    gok(){const s=h.s,w=h.wie;if(s.imp!==w)return h.wacht(`${naam(s,s.imp)} raadt het woord`,'Niets verklappen');if(s.gok)return h.wacht(s.gok.txt?'Je gok is binnen':'Te laat','Kijk op de tv');
      return `<div class="tijd"><i></i></div><h2>Gepakt! Raad het woord</h2><p>Categorie: <b style="color:#fff">${esc(s.cat)}</b>. Goed geraden is nog 2 punten. Een tikfout is niet erg.</p><input class="ip-in" maxlength="22" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Het woord is..." aria-label="Het geheime woord" value="${esc(geh(s.k+'c')||'')}"><button class="hfd" data-imp="gok">Dit is mijn gok</button>${lijst()}`},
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
    else if(a==='hint'||a==='gok'){const i=root.querySelector('.ip-in'),t=IMP.schoon(i?.value);if(!norm(t)){i?.focus();return}b.disabled=true;i.blur();h.stuur({[a]:t})}
    else if(a==='stem'){onth(s.k,{o:b.dataset.wie});h.stuur({o:b.dataset.wie});h.teken()}});
  root.addEventListener('keydown',e=>{if(e.target.classList?.contains('ip-in')&&e.key==='Enter'){e.preventDefault();root.querySelector('[data-imp=hint],[data-imp=gok]')?.click()}});
  /* wat je typt blijft staan na verversen, en een halve gok gaat mee als de tijd op is */
  root.addEventListener('input',e=>{if(e.target.classList?.contains('ip-in')&&h.s)onth(h.s.k+'c',e.target.value)});
  setInterval(()=>{const s=h.s;if(s&&s.g==='imp'&&s.ph==='gok'&&s.imp===h.wie&&!s.gok&&s.tot&&net.now()>s.tot-300)root.querySelector('[data-imp=gok]:not([disabled])')?.click()},300);
  return {V}}

/* ---------- bediening van Ivo ----------
   Eén rode knop als Ivo iets moet doen. Loopt het vanzelf, dan staat er geen rode knop, alleen een grijze noodknop.
   Voor de fase 'uit' staan hier nooit het woord of de imposter, zodat Ivo zelf mee kan spelen. */
function ImpBaas(s,{v,net}){const N=id=>esc(naam(s,id)),niet=()=>s.pl.filter(p=>!s.in.includes(p.id)).map(p=>esc(p.n)),k2=(t,o)=>`<button class="kn" data-a="verder" data-o='${o}'>${t}</button>`,kl=(t,o)=>`<button class="klein" data-a="verder" data-o='${o}'>${t}</button>`,mee=IMP.mee(s.pl);
  const vanzelf=t=>`<p class="ip-vz"><b>${mee&&['kaart','hint','stem'].includes(s.ph)?'Dit loopt vanzelf.':'Je hoeft niets te drukken.'}</b> ${t}</p>`,wacht=()=>niet().length&&s.in.length?` Nog niet: ${en(niet())}.`:'',nood=(...k)=>`<div class="ip-nood">${k.join('')}</div>`,over=kl('Deze ronde opnieuw','{"opnieuw":1}');
  switch(s.ph){
    case 'uitleg':return `<p>${s.max} ${s.max===1?'ronde':'rondes'}, ongeveer ${Math.round(s.max*(mee?7.5:6.5)+1)} minuten. ${mee?'Jij speelt mee op dit scherm.':'Jij speelt niet mee.'}</p>${v('Begin ronde 1','{"begin":1}')}`+nood(s.max>2?kl(`Korter, ${s.max-1} rondes`,`{"max":${s.max-1}}`):'',s.max<4?kl(`Langer, ${s.max+1} rondes`,`{"max":${s.max+1}}`):'',kl(mee?'Ik speel niet mee':'Ik speel toch mee',`{"ivo":${mee?0:1}}`));
    case 'kaart':return vanzelf(`${s.in.length} van ${s.pl.length} hebben hun pas bekeken.${wacht()}`)+nood(kl('Niet wachten, begin met de hints','{}'),over);
    case 'hint':return vanzelf(`<b>${N(s.vol[s.b])}</b> typt een hint${s.hr>1?`, rondje ${s.rnd} van ${s.hr}`:''}.`)+nood(kl(`Sla ${N(s.vol[s.b])} over`,'{}'),over);
    case 'stem':return vanzelf(`${s.in.length} van ${s.pl.length} hebben gestemd.${wacht()} De klok staat op de tv.`)+`<div class="ip-twee">${k2('30 seconden erbij','{"meer":1}')}${k2('Overleg stoppen','{}')}</div>`+nood(over);
    case 'onthul':return vanzelf('De onthulling loopt op de tv.');
    case 'gok':return !s.gok?vanzelf(`<b>${N(s.imp)}</b> typt een gok.`)+nood(kl('Niet langer wachten','{}')):s.gok.goed===null?`<h2>Is deze gok goed genoeg?</h2><div class="ip-keur"><small>${N(s.imp)} gokt</small><b>${esc(s.gok.txt)}</b><small>Het geheime woord</small><b>${esc(s.gok.w)}</b></div><div class="ip-twee"><button class="hfd ja" data-a="verder" data-o='{"goed":true}'>Goed</button><button class="hfd" data-a="verder" data-o='{"goed":false}'>Fout</button></div>`:vanzelf('De gok staat op de tv.');
    case 'uit':return `${v(s.n>=s.max?'Toon de einduitslag':`Start ronde ${s.n+1}`)}<p>Het woord was <b>${esc(s.w)}</b>. ${N(s.imp)} was de imposter: ${IMP.uitslag(s.gepakt,s.raadt).toLowerCase()}.${mee?` Jij kreeg ${s.win[IMP.gast]||0} ${s.win[IMP.gast]===1?'punt':'punten'}.`:''}</p>${s.shot?`<p><b>${s.gepakt&&s.raadt!=='goed'?`${N(s.imp)} neemt een lichte shot`:`${N(s.imp)} deelt een lichte shot uit`}</b></p>`:''}`}
  return ''}

/* ---------- Ivo speelt mee op zijn eigen bedieningsscherm ----------
   Zet bovenaan de bediening een gewone spelerstelefoon voor Ivo, alleen zolang er iets te spelen valt.
   Geeft het element terug waarin de bediening zelf moet tekenen. */
function ImpIvo(el,net){el.innerHTML='<div class="ip-ivo" hidden></div><div></div>';const [host,rest]=el.children;let tel=null;
  const speelt=s=>!!s&&s.g==='imp'&&IMP.mee(s.pl)&&(['kaart','hint','stem'].includes(s.ph)||s.ph==='gok'&&s.imp===IMP.gast&&!s.gok);
  const eigen={...net,on:(p,f)=>p==='s'?net.on(p,v=>{if(speelt(parse(v)))f(v)}):net.on(p,f)};
  net.on('s',v=>{const a=speelt(parse(v));if(a&&!tel)tel=Telefoon(host,eigen,{pid:IMP.gast,vast:true});if(a&&host.hidden)scrollTo(0,0);host.hidden=!a});
  return rest}

/* ---------- nagebootste medespelers, alleen voor de proefversie en de tests ---------- */
function ImpBots(net,wieNiet,H={}){let s=null,x=null,k='';const r=(a,b)=>a+Math.random()*(b-a),kies=l=>l[Math.floor(Math.random()*l.length)];
  const zend=(p,v,ms)=>{const kk=s.k;setTimeout(()=>{if(s.k===kk&&wieNiet()!==p)net.set('in/'+p,JSON.stringify({k:kk,id:uid(),v:typeof v==='function'?v():v}))},ms)};
  net.on('x',v=>{x=parse(v)});
  net.on('s',v=>{const n=parse(v);if(!n)return;const nk=n.k!==k;s=n;if(!nk||s.g!=='imp')return;k=n.k;
    s.pl.forEach(p=>{const me=p.id;
      if(s.ph==='kaart')zend(me,{gezien:1},r(1500,4500));
      else if(s.ph==='hint'&&s.vol[s.b]===me)zend(me,()=>{const nr=()=>['Iets','Bekend','Leuk','Vaak','Groot','Duur','Snel','Gezellig','Lekker','Oud','Zwaar','Klein','Mooi','Luid','Koud','Warm','Nieuw','Rond'].filter(q=>!Object.values(s.hints).flat().map(norm).includes(norm(q))),al=Object.values(s.hints).flat().map(norm),echt=x&&x.imp!==me&&H.w?.[x.w],alg=H.c?.[s.cat]||[],l=[...(echt||[]),...alg].filter(t=>!al.includes(norm(t)));return {hint:x&&x.imp===me?kies(alg.filter(t=>!al.includes(norm(t))))||kies(nr()):(echt?l[0]:kies(l))||kies(nr())}},r(2600,4800));
      else if(s.ph==='stem')zend(me,()=>{const l=s.pl.filter(q=>q.id!==me).map(q=>q.id);return {o:x&&x.imp!==me&&Math.random()<.6?x.imp:kies(l)}},r(5000,11000));
      else if(s.ph==='gok'&&x&&x.imp===me)zend(me,()=>({gok:Math.random()<.5?x.w:kies(x.lijst)}),r(4000,7000))})})}

/* ---------- tekeningen en teksten ---------- */
let bandN=0;
const band=p=>{const c=p.hex||hex(p.c),n='b'+(++bandN),TH=typeof teamHelm==='function'&&teamVan(p.c)&&teamHelm(p.c,p.n);return `<svg class="band" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="${n}a" d="M21 100a79 79 0 0 1 158 0"/><path id="${n}b" d="M12 100a88 88 0 0 0 176 0"/><clipPath id="${n}c"><circle cx="100" cy="100" r="61"/></clipPath></defs><circle cx="100" cy="100" r="99" fill="#111114"/><circle cx="100" cy="100" r="93" fill="none" stroke="#26262c" stroke-width="3"/>
<path d="M173.3 61A83 83 0 0 1 141.5 171.900M58.500 171.900A83 83 0 0 1 26.700 61" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><text fill="${c}" font-size="19" font-weight="900" letter-spacing="1.5"><textPath href="#${n}a" startOffset="50%" text-anchor="middle">OUD &amp; NIEUW</textPath></text><text fill="${c}" font-size="19" font-weight="900" letter-spacing="3"><textPath href="#${n}b" startOffset="50%" text-anchor="middle">2027</textPath></text>
<circle cx="100" cy="100" r="66" fill="#c9ced6"/><g clip-path="url(#${n}c)">${TH?`<circle cx="100" cy="100" r="62" fill="${meng(c,TM(p.c).donker,.24)}"/>`+TH.replace("<svg",`<svg x="38" y="37" width="124" height="124"`):`<circle cx="100" cy="100" r="62" fill="#4b5262"/><path d="M56 128C48 72 80 52 106 54C137 56 150 84 146 112L142 133Q118 144 80 141Z" fill="${c}"/><path d="M97 85Q127 81 146 94L147 115Q123 121 100 115Q91 100 97 85Z" fill="#14161c"/><path d="M104 91Q123 88 138 96L137 101Q121 94 104 98Z" fill="#fff7"/>`}</g></svg>`};
const VORM=[['#d31a22','<path d="M20 4L37 35H3Z"/>'],['#1464d8','<path d="M20 2L38 20L20 38L2 20Z"/>'],['#a87400','<circle cx="20" cy="20" r="17"/>'],['#17803a','<path d="M4 4H36V36H4Z"/>']];
const vorm=i=>`<svg class="vorm" viewBox="0 0 40 40" fill="#fff">${VORM[i][1]}</svg>`;
const REGELS={
  dummy:s=>[['Je krijgt een rare vraag over iets dat echt gebeurd is','Typ op je telefoon een nepantwoord dat echt lijkt','Alle antwoorden komen door elkaar op tv, het echte ook','Kies wat volgens jou waar is'],['<b>Punten</b>','2 als je het echte antwoord kiest','1 voor iedereen die in jouw antwoord trapt']],
  imp:s=>[['Iedereen krijgt hetzelfde geheime woord, behalve de imposter','Geef om de beurt één hint, twee rondes lang','Te duidelijk? Dan weet de imposter het woord ook','Stem daarna op je telefoon wie de imposter is'],['<b>Imposter gepakt</b>','De rest krijgt 2 punten. Raadt de imposter het woord, dan is het 2 voor de imposter en 1 voor de rest','<b>Imposter ontsnapt</b>','3 punten voor de imposter, 1 voor wie goed stemde']],
  quiz:s=>[['De vraag staat op tv, je antwoord geef je op je telefoon','Snel en goed levert de meeste punten op','Fout of te laat is nul punten','Elke vijfde vraag telt dubbel'],['<b>Punten</b>','500 tot 1000 per goed antwoord, hoe sneller hoe meer']]};
const SHOT={dummy:[['1 middel shot of 2 lichte weg','1 lichte shot weg'],'1 lichte shot']};SHOT.imp=SHOT.quiz=SHOT.jeo=SHOT.dummy;
/* wie deelt uit na de einduitslag: [{ids,t}]. Gedeelde plek: allebei. De laatste neemt altijd 1 lichte. */
const shots=s=>{const R=SHOT[s.g];if(!R||!s.lijst)return [];const [g,k]=R,uit=[],bij=n=>s.lijst.filter(r=>r.pl===n).map(r=>r.id);
  const m=Math.max(...s.lijst.map(r=>r.pl));g.forEach((w,i)=>{const ids=i+1<m||m<2?bij(i+1):[];if(ids.length)uit.push({ids,t:(ids.length>1?'geven elk ':'geeft ')+w})});
  if(m>1){const ids=bij(m);uit.push({ids,t:(ids.length>1?'nemen elk ':'neemt ')+k})}return uit};
const shotZin=(s,b=x=>x)=>shots(s).map(r=>b(esc(en(r.ids.map(i=>naam(s,i)))))+' '+r.t+'.').join(' ');
/* wat moet deze speler nu zelf drinken, alles opgeteld: laatste + vaakst erin getrapt + gekregen */
const teDrinken=(s,wie)=>{const n={licht:0,middel:0,zwaar:0},om=[];if(!s||!wie)return {n,om};const N=i=>naam(s,i);
  if(s.g==='klap'&&s.ph==='uitslag'){const d=KB.drinkt(s);if(d.ids.includes(wie)){n[d.laat?'middel':'licht']++;om.push(d.laat?'1 omdat je te laat was':'1 omdat je laatste bent')}
    for(const [i,l] of Object.entries(s.geef||{})){const k=[].concat(l).filter(q=>q===wie).length,g=s.res.find(r=>r.id===i)?.geef;if(k&&g){n[g.s]+=k;om.push(k+' van '+N(i))}}}
  else if(s.ph==='eind'&&s.lijst){const r=s.lijst.find(q=>q.id===wie),m=Math.max(...s.lijst.map(q=>q.pl));
    if(r&&m>1&&(s.kiezer?s.kiezer.includes(wie):s.rol?!!s.rol[wie]?.kies:r.pl===m)){n.licht++;om.push('1 omdat je laatste bent')}
    if(s.neem?.includes(wie)){n.licht++;om.push('1 omdat je er het vaakst in trapte')}
    for(const [i,g] of Object.entries(s.geef||{})){const k=(g?.to||[]).filter(q=>q===wie).length;if(k){n[g.w]+=k;om.push(k+' van '+N(i))}}}
  return {n,om}};
const shotKaart=(s,wie)=>{const {n,om}=teDrinken(s,wie),w=[['zwaar','zware'],['middel','middel'],['licht','lichte']].filter(q=>n[q[0]]);if(!w.length)return '';
  return `<div class="drink"><div class="dg">${w.map(q=>KB.glas(q[0],n[q[0]])).join('')}</div><b>Neem ${esc(en(w.map(q=>n[q[0]]+' '+q[1])))} ${w.reduce((t,q)=>t+n[q[0]],0)>1?'shots':'shot'}</b><span>${esc(en(om)).replace(/^./,c=>c.toUpperCase())}</span></div>`};
/* einde op de telefoon voor spellen zonder uitdeelscherm */
const eindTel=(s,wie)=>{const r=s.lijst.find(q=>q.id===wie),g=shots(s).filter(q=>q.ids.includes(wie)&&/^geven|^geeft/.test(q.t)).map(q=>`<p class="tig">Jij ${q.t.replace(/^geven elk|^geeft/,'geeft')}</p>`).join('');return `<div class="mid">${band(P(s,wie))}<h2>${r?`Je bent ${r.pl}e`:'Klaar'}</h2>${shotKaart(s,wie)}${g}<p>De stand zie je straks in de race op tv</p></div>`};
const PUNT=[5,4,3,2,1];
const naam=(s,id)=>s.pl.find(p=>p.id===id)?.n||'?',P=(s,id)=>s.pl.find(p=>p.id===id);
const en=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' en '+l[l.length-1];


/* ---------- geluid ---------- */
const Snd={c:null,start(){try{this.c=this.c||new (window.AudioContext||window.webkitAudioContext)(window.__tvcode?{latencyHint:'playback'}:undefined);this.c.resume()}catch{}},
  t(f,d=.2,ty='square',v=.12,w=0,f2){const c=this.c;if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+w;o.type=ty;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.02)},
  ruis(d,v,f){const c=this.c;if(!c)return;const b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2;const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(c.destination);s.start()},
  goed(){this.t(660,.14,'triangle',.25);this.t(990,.3,'triangle',.25,.13)},klap(){this.ruis(1.4,1.1,900);this.t(110,.7,'sawtooth',.3,0,38)},fan(){[523,659,784,1047].forEach((f,i)=>this.t(f,i===3?.8:.18,'triangle',.25,i*.17))},tik(){this.t(900,.05,'square',.05)},
  motor(aan,p=0){const c=this.c;if(!c)return;if(aan&&!this.m){const o=[1,1.5,.5].map(h=>{const x=c.createOscillator();x.type='sawtooth';x.frequency.value=180*h;x.h=h;return x}),f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.value=1100;g.gain.value=.05;o.forEach(x=>{x.connect(f);x.start()});f.connect(g).connect(c.destination);this.m={o,g}}
    if(this.m&&aan)this.m.o.forEach(x=>x.frequency.setTargetAtTime((170+p*150+18*Math.sin(c.currentTime*3))*x.h,c.currentTime,.1));if(!aan&&this.m){const m=this.m;this.m=null;m.g.gain.setTargetAtTime(0,c.currentTime,.25);m.o.forEach(x=>x.stop(c.currentTime+1.5))}}};

/* ---------- tv-scherm ---------- */
function TV(el,net,{inhoud,url='',qr='',q=1,motor}={}){
  el.innerHTML='<div class="tvw"><div class="st"></div></div>';const w=el.firstChild,st=w.firstChild,M=motor||Motor(net,inhoud);let s=null,k='',aan={},kt=null,pr=-1,raf,laatst=0,stop=false;
  const $=x=>st.querySelector(x),$$=x=>[...st.querySelectorAll(x)];
  const past=()=>{const f=Math.min(w.clientWidth/1920,w.clientHeight/1080)||.01;st.style.transform=`translate(${(w.clientWidth-1920*f)/2}px,${(w.clientHeight-1080*f)/2}px) scale(${f})`};new ResizeObserver(past).observe(w);past();
  const kop=(t,sub='')=>`<header class="kop"><b>${esc(t)}</b>${sub?`<span>${esc(sub)}</span>`:''}<i></i></header>`;
  const voet=(tel=true)=>`<div class="voet">${s.pl.map(p=>`<div class="p" data-p="${p.id}">${band(p)}<span>${esc(p.n)}</span></div>`).join('')}${tel?'<div class="tel"></div>':''}</div>${tel?'<div class="balk"></div>':''}`;
  const tussen=(win,extra)=>`<div class="voet">${[...s.pl].map(p=>`<div class="p ja">${band(p)}<span>${esc(p.n)}<br><em>${win?.[p.id]?'+'+win[p.id]:'0'}</em>${extra?'':` <small>totaal ${s.tot_[p.id]||0}</small>`}</span></div>`).join('')}</div>`;
  const IT=ImpTV({get s(){return s},st,$,$$,kop,net});
  const QT=typeof QuizTV==='function'&&QuizTV({st,$,$$,net,inhoud,kop,get s(){return s}}),qz=()=>QT&&s.g==='quiz';
  const BT=BLUF.tv({el:st,get s(){return s},net,kop});
  const V={
    lobby:()=>kop('Grand Prix van Oud & Nieuw','Coureurs melden zich')+`<div class="vlak lob" style="height:988px"><div><h1>Welkom bij de laatste race van 2026</h1><p class="on">Scan de code met je telefoon. Kies je naam en je team.</p></div><div class="qr">${qr}${esc(url.replace(/^https?:\/\//,''))}</div><div class="rij5">${s.pl.map(p=>`<div data-on="${p.id}" class="uit" style="${kv(toonC(s,p))}"><i class="bn" style='background-image:${baan(toonC(s,p))}'></i>${band({...p,c:toonC(s,p)})}<b>${esc(p.n)}</b><small></small></div>`).join('')}</div></div>`,
    uitleg:()=>{if(s.g==='dummy'&&!s.kort)return BT.uitleg(s);if(s.g==='imp'&&!s.kort)return IT.V.uitleg();const [r,z]=REGELS[s.g](s);if(s.kort)return kop('Volgende spel')+`<div class="vlak midden"><h1 style="font-size:150px">${SPEL[s.g]}</h1><p>Pak je telefoon erbij. We beginnen zo.</p></div>`;return kop('Volgende spel')+`<div class="vlak uitleg"><h1>${SPEL[s.g]}</h1><ol>${r.map((x,i)=>`<li style="animation-delay:${.3+i*.35}s">${esc(x)}</li>`).join('')}</ol><aside>${z.map(x=>`<div>${x}</div>`).join('')}</aside></div>`},
    typ:()=>BT.typ(s),
    kies:()=>BT.kies(s),
    onthul:()=>s.g==='dummy'?BT.onthul(s)
      :IT.V.onthul(),
    kaart:()=>IT.V.kaart(),hint:()=>IT.V.hint(),stem:()=>IT.V.stem(),gok:()=>IT.V.gok(),uit:()=>IT.V.uit(),
    vraag:()=>kop('Pubquiz',`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts" style="visibility:hidden">${s.opts.map((o,i)=>`<div data-i="${i}" style="--q:${VORM[i][0]}">${vorm(i)}<span>${esc(o)}</span></div>`).join('')}</div>${voet()}</div>`,
    goed:()=>kop('Pubquiz',`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts">${s.opts.map((o,i)=>`<div class="${i===s.goed?'goed':'dof'}" style="--q:${VORM[i][0]}">${vorm(i)}<span>${esc(o)}</span><div class="wie">${s.pl.filter(p=>s.ant[p.id]===i).map(band).join('')}</div></div>`).join('')}</div>${tussen(s.win)}</div>`,
    eind:()=>s.g==='dummy'?BT.eind(s):s.g==='imp'?IT.V.eind():kop(SPEL[s.g],'Einduitslag')+`<div class="vlak"><div class="tab pod">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div style="${kv(p.c)};animation-delay:${(s.lijst.length-i)*.7}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.p}<small>${s.g==='klap'?'racepunten':s.g==='quiz'?'quizpunten':r.p===1?'punt in dit spel':'punten in dit spel'}${r.b?', '+esc(r.b):''}</small></span></div>`}).join('')}</div>${SHOT[s.g]?`<p class="shots" style="animation:in .6s ${(s.lijst.length+1.4)*.7}s both">${shotZin(s,x=>'<b>'+x+'</b>')}</p>`:''}</div>`};
  const bij=()=>{if(kt?.actief)return kt.bij(s);if(s.g==='dummy')BT.bij();if(qz())return QT.bij();$$('.voet [data-p]').forEach(o=>{const n=s.in.includes(o.dataset.p);if(n&&!o.classList.contains('ja'))Snd.tik();o.classList.toggle('ja',n)});
    $$('[data-on]').forEach(o=>{const a=!!aan[o.dataset.on];o.className=a?'aan':'uit';const p=P(s,o.dataset.on);o.classList.toggle('gk',!!p?.gk);o.querySelector('small').textContent=p&&toonC(s,p)!=='geen'?TM(p.c).naam:a?'kiest nog een team':'nog niet verbonden'});
    if(s.g==='imp')IT.bij()};
  const teken=()=>{pr=-1;Snd.motor(false);
    /* Klapband tekent zichzelf, zie klapband.js */
    if(s.g==='klap'&&window.KlapTV){kt=kt||KlapTV(st,{net,M,q});if(kt.kan(s.ph)){[...st.children].forEach(c=>c.tagName!=='CANVAS'&&c.remove());kt.teken(s);stap=-1;return}}
    kt?.weg();[...st.children].forEach(c=>c.remove());
    st.insertAdjacentHTML('beforeend',qz()?QT.html():(V[s.ph]||V.lobby)());if(s.g==='imp')IT.teken();bij();if(!qz()){if(s.ph==='eind'&&s.g!=='dummy')setTimeout(()=>Snd.fan(),s.lijst.length*700);if(s.ph==='goed')Snd.goed()}stap=-1};
  let stap=-1;
  const lus=t=>{if(stop)return;raf=requestAnimationFrame(lus);const dt=(t-laatst)/1000||.016;laatst=t;if(!s)return;const n=net.now();
    if(qz())return QT.lus(n,dt);
    if(kt?.actief)return kt.lus(dt,n);
    if(s.tot){const r=Math.max(0,s.tot-n),q=s.ph==='vraag'?s.sec*1000:s.ph==='typ'||s.ph==='stem'?75000:45000,x=$('.tel'),b=$('.balk');const v=s.ph==='vraag'?Math.max(0,s.t0+q-n):r;if(b)b.style.transform=`scaleX(${Math.min(1,v/q)})`;const c=Math.ceil(v/1000);if(x&&c!==pr){x.textContent=Math.min(c,q/1000);if(c<=5&&c>0&&pr>0)Snd.t(440,.12);pr=c}}
    if(s.ph==='vraag'){const o=$('.opts');if(o&&n>=s.t0&&o.style.visibility){o.style.visibility='';Snd.t(880,.2)}}
    if(s.g==='dummy')BT.lus(n);
    if(s.g==='imp')IT.lus(n)};
  net.on('s',v=>{const n=parse(v);if(!n)return;const oud=s;s=n;if(n.k!==k||(oud&&(JSON.stringify(oud.pl)!==JSON.stringify(n.pl)||n.g==='lobby'&&!oud.pvast!==!n.pvast))){k=n.k;teken()}else bij()});
  net.on('aan',v=>{aan=v||{};s&&bij()});raf=requestAnimationFrame(lus);
  M.over=()=>{stop=true;Snd.motor(false);el.innerHTML='<div class="tel1"><div class="tm"><div class="mid"><h2>Het tv-scherm is op een ander apparaat geopend</h2><p>Ververs deze pagina om het hierheen terug te halen.</p></div></div></div>'};
  return {M,get d3(){return kt?.d3}}}

/* ---------- telefoon ---------- */
function Telefoon(el,net,{pid=null,vast=false}={}){
  let s=null,k='',priv=null,msg=null,wie=pid,aan={},st='online',lok={},gekozen=[],timer;/* de naam hoort bij deze kamer en deze avond (av). Na 'Avond op nul' of 'naam vrijgeven' klopt het zegel niet meer en moet je opnieuw kiezen */
  const zegel=id=>(s?.av||'')+'|'+((s?.nv||{})[id]||0);let mijnZ=null;
  const ls={get(){try{const q=vast?null:JSON.parse(localStorage.getItem('gp:wie2'));if(q&&q.k===(net.kamer||'')&&q.w){mijnZ=q.z;return q.w}}catch{}return null},set(v){mijnZ=v?zegel(v):null;try{!vast&&(v?localStorage.setItem('gp:wie2',JSON.stringify({k:net.kamer||'',w:v,z:mijnZ})):localStorage.removeItem('gp:wie2'))}catch{}}};
  if(!wie)wie=ls.get();const inst=uid();
  el.innerHTML='<div class="tel1"><div class="th"></div><div class="tm"></div><div class="weg" hidden>Verbinding kwijt, even geduld</div></div>';const root=el.firstChild,th=root.querySelector('.th'),tm=root.querySelector('.tm'),$=x=>root.querySelector(x);
  const stuur=v=>{lok[s.k]=v;net.set('in/'+wie,JSON.stringify({k:s.k,id:uid(),v}));tril()};
  const tril=()=>{try{navigator.vibrate?.(40)}catch{}};
  const cmd=(a,o={})=>net.push('cmd',JSON.stringify({a,t:net.now(),...o}));
  const mij=()=>P(s,wie),kleur=()=>{const p=mij();const t=toonC(s,p);if(t==='geen')kaal();else zetTeam(root,t)},kaal=()=>{delete root.dataset.team;root.removeAttribute('style');document.querySelector('meta[name=theme-color]')?.setAttribute('content','#0d0f14')};
  /* teamkeuze: een tik is vast */let wilC=null,telaat='';
  const teamKiezer=()=>{const p=mij();return `<div class="tk-kop"><h2>${esc(p.n)}, kies je team</h2><p>${telaat?`<b>${esc(telaat)}</b>`:'Eén tik en je team staat vast voor de hele avond.'}</p></div><div class="tk">${TEAMS.map(q=>{const o=s.gc===q.id?{n:'Ivo'}:s.pl.find(x=>x.id!==wie&&x.gk&&x.c===q.id),ik=p.gk&&p.c===q.id;return `<button data-c="${q.id}" class="${o?'bezet':ik?'aan':wilC===q.id?'bezig':''}" ${o?'disabled':''} style="${kv(q.id)}"><i class="bn" style='background-image:${baan(q.id)}'></i>${band({c:q.id,n:p.n})}<b>${esc(q.naam)}</b>${o?`<small>van ${esc(o.n)}</small>`:ik?'<small>jouw team</small>':''}</button>`}).join('')}</div>`};
  /* startnummer: aantikken en dan bevestigen, want de vakjes zijn klein */let nrK=0,nrW=0,nrL='';const nrDoen=()=>s.g==='lobby'&&mij()&&mij().gk&&!mij().nr&&!s.pvast;
  const nrKiezer=()=>{const p=mij();return `<div class="tk-kop"><h2>${esc(p.n)}, kies je startnummer</h2><p>${nrL?`<b>${esc(nrL)}</b>`:'Dit nummer rijdt de hele avond op je auto en je helm.'}</p></div><div class="nrs">${Array.from({length:99},(_,i)=>i+1).map(n=>`<button data-nr="${n}" class="${nrK===n?'aan':''}" ${s.pl.some(q=>q.nr===n)||nrW?'disabled':''}>${n}</button>`).join('')}</div><div class="nr-ok"><button class="hfd" data-nrok ${nrK&&!nrW?'':'disabled'}>${nrW?'Even geduld':nrK?`Ik rijd met nummer ${nrK}`:'Tik eerst een nummer aan'}</button></div>`};
  const lobbyTel=()=>{const p=mij(),q=TM(p.c);if(!p.gk)return teamKiezer();if(nrDoen())return nrKiezer();return `<div class="mijnteam"><i class="bn" style='background-image:${baan(p.c)}'></i>${band(p)}</div><div class="mt-t"><h2>${esc(p.n)}</h2><b>${esc(q.naam)}${p.nr?`, nummer ${p.nr}`:''}</b><p>Je staat klaar. Laat deze pagina openstaan, het eerste spel verschijnt hier vanzelf.</p></div>`};
  const kies=id=>{wie=id;ls.set(id);net.aanwezig('aan/'+id);privaat();teken()};
  let info=null;net.on('info',v=>{let n=null;try{n=v?parse(v):null}catch{}if(JSON.stringify(n)===JSON.stringify(info))return;info=n;if(s&&s.g==='lobby'&&wie)teken()});
  let l1,l2;const privaat=()=>{l1?.();l2?.();l1=net.on('priv/'+wie,v=>{priv=parse(v);if(s?.ph==='kaart')teken()});l2=net.on('msg/'+wie,v=>{msg=parse(v);if(s&&msg?.k===s.k)teken()})};
  const QF=typeof QuizTel==='function'&&QuizTel({root,tm,net,stuur:v=>stuur(v),get lok(){return lok},get wie(){return wie}});
  const ctx=()=>({s,wie,net,lok,gekozen,wacht});
  const wacht=(t,sub='')=>`<div class="mid">${band(mij())}<h2>${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>`;
  const IP=ImpTel({get s(){return s},get wie(){return wie},get priv(){return priv},get msg(){return msg},get lok(){return lok},stuur:x=>stuur(x),net,root,mij:()=>mij(),wacht:(a,b)=>wacht(a,b),teken:()=>teken()});
  const BL=BLUF.tel({el:root,get s(){return s},get wie(){return wie},get msg(){return msg},net,herteken:()=>teken()});
  const V={
    lobby:()=>info&&info.kop?`<div class="mid tinfo"><p>${esc(String(info.kop))}</p><h2>${(b=>b.includes(wie)?'Jij bent aan de beurt':b.length?esc(en(b.map(i=>naam(s,i))))+(b.length>1?' zijn aan de beurt':' is aan de beurt'):'')([].concat(info.beurt||[]).filter(i=>P(s,i)))}</h2>${info.regel?`<p class="tig">${esc(String(info.regel))}</p>`:''}</div>`:lobbyTel(),
    uitleg:()=>(s.g==='klap'&&KlapTel.html(ctx()))||(s.g==='dummy'&&!s.kort?BL.uitleg():wacht(SPEL[s.g],s.kort?'We beginnen zo':'Kijk op de tv voor de spelregels')),
    rij:()=>KlapTel.html(ctx()),uitslag:()=>KlapTel.html(ctx()),
    typ:()=>BL.typ(),
    kies:()=>BL.kies(),
    onthul:()=>s.g==='dummy'?BL.onthul():s.g==='imp'?IP.V.onthul():wacht('Kijk op de tv'),
    kaart:()=>IP.V.kaart(),hint:()=>IP.V.hint(),stem:()=>IP.V.stem(),gok:()=>IP.V.gok(),uit:()=>IP.V.uit(),
    vraag:()=>{const al=lok[s.k]?.o,open=net.now()>=s.t0;return `<div class="tijd"><i></i></div>${open?`<div class="q4">${s.opts.map((o,i)=>`<button data-q="${i}" style="--q:${VORM[i][0]}" class="${al===i?'aan':''}" ${al!=null?'disabled':''}>${vorm(i)}${esc(o)}</button>`).join('')}</div>${al!=null?'<p>Je antwoord staat vast.</p>':''}`:`<div class="mid"><h2>${esc(s.q)}</h2><p>De antwoorden komen eraan</p></div>`}`},
    goed:()=>{const g=s.ant[wie]===s.goed;return wacht(s.ant[wie]==null?'Geen antwoord':g?`Goed, ${s.win[wie]} punten`:'Helaas, fout',g?'':'Het was '+s.opts[s.goed])},
    eind:()=>{if(s.g==='dummy')return BL.eind();const r=s.lijst.find(q=>q.id===wie),w=(s.t0||0)+(s.lijst.length+1.4)*700-net.now();if(w>0){clearTimeout(timer);timer=setTimeout(teken,w+50);return wacht('Einduitslag','Kijk op de tv')}return eindTel(s,wie)}};
  let txt='';const lok_txt=()=>txt;
  const teken=()=>{if(!s)return;clearTimeout(timer);const p=wie&&P(s,wie);if(!p){kaal();th.innerHTML='Grand Prix Oud & Nieuw';tm.innerHTML=`<h2>Wie ben jij?</h2>${IMP.zonder(s.pl).map(q=>`<button class="kn" data-w="${q.id}" style="${kv(toonC(s,q))}">${band({...q,c:toonC(s,q)})}${esc(q.n)}${aan[q.id]?'<small>al ingelogd</small>':''}</button>`).join('')}`;return}
    kleur();th.innerHTML=`${band({...p,c:toonC(s,p)})}${esc(p.n)}<span>${s.g==='lobby'?'':SPEL[s.g]}</span>`;if(QF&&s.g==='quiz')return QF.teken(s);const oud=tm.querySelector('textarea')?.value;tm.innerHTML=(V[s.ph]||V.uitleg)();const ta=tm.querySelector('textarea');if(ta&&oud&&s.g!=='dummy')ta.value=oud;
    if(s.t0&&(s.ph==='rij'||s.ph==='vraag')){const r=s.t0-net.now();if(r>0)timer=setTimeout(teken,r+5)}
    if(s.g==='klap'&&s.ph==='uitslag'&&s.tu){const r=s.tu+KB.ONTHUL-net.now();if(r>0)timer=setTimeout(teken,r+30)}};
  root.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-box]');if(b&&!lok[s.k]){const t=net.now();if(t<s.t0+1200)return;/* de eerste tel telt niet, tegen per ongeluk drukken */stuur({box:t});teken();return}
    const q=e.target.closest('[data-q]');if(q&&!q.disabled&&lok[s.k]==null){stuur({o:+q.dataset.q,t:net.now()});teken();return}
    const c=e.target.closest('[data-kaart]');if(c&&priv){e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}c.classList.add('open');c.classList.toggle('im',priv.imp);c.innerHTML=priv.imp?`<b>Jij bent de imposter</b><small>Categorie: ${esc(priv.cat)}</small>`:`<small>Het woord is</small><b>${esc(priv.w)}</b>`;
      if(s.ph==='kaart'){lok[s.k+'z']=1;const z=$('[data-a=gezien]');if(z&&!s.in.includes(wie))z.disabled=false}}});
  const dicht=()=>{const c=$('[data-kaart].open');if(c){c.className='kaart';c.textContent=s.ph==='kaart'?'Ingedrukt houden':'Ingedrukt houden voor je woord'}};['pointerup','pointercancel','lostpointercapture'].forEach(x=>root.addEventListener(x,dicht));root.addEventListener('contextmenu',e=>e.preventDefault());
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
    if(d.w){if(aan[d.w]&&!b.dataset.z){b.dataset.z=1;b.querySelector('small').textContent='Ben jij dit echt? Tik nog eens';return}kies(d.w)}
    else if(d.c){if(mij().gk||wilC)return;wilC=d.c;telaat='';root.querySelectorAll('.tk .bezig').forEach(x=>x.classList.remove('bezig'));b.classList.add('bezig');tril();cmd('kleur',{p:wie,c:d.c});const w=d.c;setTimeout(()=>{if(wilC!==w)return;wilC=null;telaat='Dat kwam niet door. Tik je team nog eens aan.';teken()},7000)}
    else if(d.nr){if(nrW)return;nrK=+d.nr;nrL='';tril();root.querySelectorAll('.nrs .aan').forEach(x=>x.classList.remove('aan'));b.classList.add('aan');const o=root.querySelector('[data-nrok]');o.disabled=false;o.textContent=`Ik rijd met nummer ${nrK}`}
    else if('nrok' in d){if(!nrK||nrW||!nrDoen())return;const w=nrW=nrK;tril();cmd('nummer',{p:wie,n:w});teken();setTimeout(()=>{if(nrW!==w)return;nrW=0;nrL='Dat kwam niet door. Tik nog eens op de knop.';teken()},7000)}
    else if(d.o){stuur({o:d.o});if(s.ph==='stem')teken();else b.classList.add('aan')}
    else if(d.g){const n=s.res.find(q=>q.id===wie).geef.n;const c=gekozen.filter(x=>x===d.g).length;gekozen=n===1?(c?[]:[d.g]):c>=n?[]:[...gekozen,d.g].slice(-n);teken()}
    else if(d.kg){const n=s.res.find(q=>q.id===wie).geef.n;gekozen=KlapTel.kies(gekozen,d.kg,n);teken()}else if(d.a==='kbwis'){gekozen=[];teken()}else if(d.a==='kbklaar'){stuur({klaar:1});teken()}
    else if(d.a==='geef')stuur({to:gekozen});else if(d.a==='gezien')stuur({gezien:1});else if(d.a==='klaar'){b.disabled=true;stuur({klaar:1})}
    else if(d.a==='typ'){const t=$('textarea').value.trim();if(t){txt=t;stuur({txt:t})}}});
  root.addEventListener('keydown',e=>{if(e.target.tagName==='TEXTAREA'&&e.key==='Enter'){e.preventDefault();($('[data-a=typ]')||$('[data-b=stuur]'))?.click()}});
  net.on('s',v=>{const n=parse(v);if(!n)return;const o=s;s=n;if(wie&&!vast&&mijnZ!==zegel(wie)){net.afwezig('aan/'+wie);l1?.();l2?.();wie=null;priv=msg=null;lok={};wilC=null;telaat='';nrK=nrW=0;nrL='';ls.set(null);teken()}
    if(wie&&(nrK||nrW)){const p=P(s,wie),q=s.pl.find(x=>x.id!==wie&&x.nr===nrK);if(!p||p.nr||s.g!=='lobby'){nrK=nrW=0;nrL='';tm.scrollTop=0}else if(q){nrL='Net te laat, '+q.n+' heeft nummer '+nrK+'. Kies een ander.';nrK=nrW=0;tm.scrollTop=0}}if(wilC&&wie){const p=P(s,wie),q=s.pl.find(x=>x.id!==wie&&x.gk&&x.c===wilC);if(p&&p.gk&&p.c===wilC){wilC=null;telaat='';if(tm)tm.scrollTop=0}else if(q){telaat='Net te laat, '+q.n+' heeft '+TM(wilC).naam+'. Kies een ander team.';wilC=null;tm.scrollTop=0}}if(n.k!==k){k=n.k;gekozen=[];if(s.ph==='typ')txt='';teken()}else if(!(s.ph==='vraag'||s.ph==='typ'&&o.in.includes(wie)===n.in.includes(wie)||s.ph==='hint'||s.g==='dummy'&&(s.ph==='kies'&&o.in.includes(wie)===n.in.includes(wie)||s.ph==='eind'&&!!o.geef?.[wie]===!!n.geef?.[wie])||s.g==='imp'&&(s.ph==='kaart'||s.ph==='stem')||s.ph==='rij'&&!n.te&&!lok[k]))teken()});
  net.on('aan',v=>{aan=v||{};if(s&&!(wie&&P(s,wie)))teken()});net.status(v=>{st=v;$('.weg').hidden=v!=='weg'});if(wie){net.aanwezig('aan/'+wie);privaat()}
  /* nog niet bevestigd antwoord blijft doorgestuurd worden */
  setInterval(()=>{if(s&&lok[s.k]&&!s.in.includes(wie)&&!(s.ph==='kies'||s.ph==='typ'||s.ph==='hint'||s.ph==='uitslag'))net.set('in/'+wie,JSON.stringify({k:s.k,id:uid(),v:lok[s.k]}))},1500);
  setInterval(()=>{if(!s)return;const n=net.now();if(s.ph==='rij'&&n<s.t0){const l=Math.floor((n-s.t0+6000)/1000);root.querySelectorAll('.tl i').forEach((o,i)=>o.classList.toggle('aan',i<l))}
    const b=root.querySelector('.tijd i');if(b){const q=s.g==='imp'?IMP[s.ph]||60000:s.ph==='vraag'?s.sec*1000:s.ph==='kies'?45000:75000,r=s.ph==='vraag'?s.t0+q-n:s.tot-n;b.style.transform=`scaleX(${Math.max(0,Math.min(1,r/q))})`}},90);
  return {wissel(id){wie=id;lok={};txt='';net.aanwezig('aan/'+id);privaat();teken()},get wie(){return wie}}}

/* ---------- wedstrijdleider ---------- */
function Baas(el,net,{aantal=20}={}){let s=null,aan={},eng=null,sec=90,geh=true,tw=0,zeker=null,uit=(()=>{try{return localStorage.getItem('gp:uitleg')!=='nee'}catch{return true}})(),opt={dummy:6,imp:3,quiz:aantal};
  el=ImpIvo(el,net);const cmd=(a,o={})=>net.push('cmd',JSON.stringify({a,t:net.now(),...o})),chip=(a,v,t,x)=>`<button data-a="${a}" data-v="${v}" class="${x?'aan':''}">${t}</button>`;
  const TIJD=[30,45,60,90,120],tijd=()=>{const i=TIJD.indexOf(sec),k=(n,t)=>`<button data-a="sec" data-v="${TIJD[n]||''}" ${TIJD[n]?'':'disabled'}>${t}</button>`;return `<div class="bkt">${k(i-1,'Korter')}<b>ongeveer ${mmss(sec)}</b>${k(i+1,'Langer')}</div>`};
  const hoofd=()=>{const v=(t,o,w)=>`<button class="hfd${w?' wacht':''}" data-a="verder" ${o?`data-o='${o}'`:''}>${t}</button>`;
    if(s.g==='lobby')return '';if(s.g==='klap'){const h=KlapBaas.hoofd({s,tijd,v,net,straks:ms=>{clearTimeout(tw);tw=setTimeout(teken,ms)}});if(h!=null)return h}if(s.g==='dummy')return BLUF.baas(s,{v,net,later:ms=>{clearTimeout(tw);tw=setTimeout(teken,ms)}});
    if(s.g==='quiz'&&typeof QuizBaas==='function'){const q=QuizBaas(s,{v,net,straks:ms=>{clearTimeout(tw);tw=setTimeout(teken,ms)}});if(q!=null)return q}if(s.g==='imp'&&s.ph!=='eind')return ImpBaas(s,{v,net});const inn=`<p>${s.in.length} van 5 binnen</p>`;
    switch(s.ph){case 'uitleg':return (s.g==='klap'?'<h2>Hoe lang rijden ze?</h2>'+tijd():'')+v(s.g==='klap'?'Start de race':'Begin');
      case 'rij':return `<p>De race loopt. Je hoeft niets te doen.</p>${inn}`;
      case 'uitslag':return '<h2>Nog een race?</h2>'+tijd()+v('Volgende race')+'<button class="kn" data-a="eind">Klaar, toon de einduitslag</button>';
      case 'typ':return inn+v('Niet langer wachten');case 'kies':return inn+v('Toon de antwoorden');case 'kaart':return inn+v('Begin met de hints');
      case 'hint':return `<p>${esc(naam(s,s.vol[s.b]))} is aan de beurt</p><p>Deze ronde loopt <b class="rt"></b>. Streef naar hooguit 3 minuten.</p>`+v('Volgende speler');case 'stem':return inn+v('Sluit het stemmen');
      case 'onthul':if(net.now()<s.t0+(s.g==='imp'?5300:0)){clearTimeout(tw);tw=setTimeout(teken,s.t0+5400-net.now());return '<p>De onthulling loopt op tv.</p>'}return s.g==='imp'&&s.gepakt&&!s.raadt?`<h2>Raadt ${esc(naam(s,s.imp))} het woord?</h2>${v('Goed geraden','{"goed":true}')}${v('Fout geraden','{"goed":false}')}`:v(s.n>=s.max?'Toon de einduitslag':s.g==='imp'?'Volgende ronde':'Volgende vraag');
      case 'vraag':return inn+v('Toon het antwoord');case 'goed':return v(s.n>=s.max?'Toon de einduitslag':'Volgende vraag');
      case 'eind':return `<h2>Uitslag</h2><ol>${s.lijst.map(r=>`<li><b>${r.pl}. ${esc(naam(s,r.id))}</b></li>`).join('')}</ol>${SHOT[s.g]?`<p>${shotZin(s)}</p>`:''}`+v('Terug naar het beginscherm')}return ''};
  /* de volgorde ligt vast; een ander spel kiezen kan alleen via het kleine regeltje */
  let lijst=false;const VOLG=['klap','quiz','dummy','imp',...(window.JEO_AAN?['jeo']:[])],NM=g=>g==='jeo'?'Jeopardy':SPEL[g],gespeeld=g=>{try{if(g)localStorage.setItem('gp:gespeeld:'+(net.kamer||''),g);return localStorage.getItem('gp:gespeeld:'+(net.kamer||''))}catch{return null}};
  const stk=(g,c,t)=>`<button class="${c}" ${g==='jeo'?'data-a="jeo"':`data-a="start" data-v="${g}"`}>${t}</button>`;
  const kiesSpel=()=>{const n=VOLG[VOLG.indexOf(gespeeld())+1];return (n?stk(n,'hfd','Start '+NM(n)):'<p>Alle telefoonspellen zijn gespeeld.</p>')+(lijst?VOLG.filter(g=>g!==n).map(g=>stk(g,'kn',NM(g))).join(''):'<button class="klein" data-a="lijst">Een ander spel starten</button>')};
  net.on('j/s',v=>{const j=parse(v);if(j&&j.ph==='eind'&&gespeeld()!=='jeo'){gespeeld('jeo');teken()}});
  /* een tik mag nooit verloren gaan doordat het scherm onder de vinger opnieuw getekend wordt */
  let vinger=0,laatst='',straks=0;addEventListener('pointerdown',()=>vinger=Date.now(),true);['pointerup','pointercancel'].forEach(x=>addEventListener(x,()=>{vinger=0},true));
  const teken=()=>{if(vinger&&Date.now()-vinger<1500){clearTimeout(straks);straks=setTimeout(teken,120);return}
    if(!s){laatst='';el.innerHTML='<div class="baas"><section><h2>Wachten op het tv-scherm</h2><p>Open eerst het tv-scherm op je laptop.</p></section></div>';return}
    const html=`<div class="baas"><section><h2>${s.g==='lobby'?'Telefoonspellen':SPEL[s.g]}</h2><div class="st0">${s.pl.map(p=>`<span class="${aan[p.id]?'aan':''}"><i></i>${esc(p.n)}</span>`).join('')}</div>${hoofd()}${s.g==='lobby'?kiesSpel():''}</section>
    ${s.g!=='lobby'&&s.ph!=='eind'?`<div class="bstop">${zeker==='stop'?`<p>Wil je echt stoppen?</p><button data-a="nee">Nee, ga door</button>${s.n>0?'<button data-a="eind">Stop en toon de uitslag tot nu</button>':''}<button data-a="lobby" class="rust">Stop zonder uitslag</button>`:'<button data-a="stop" class="klein">Spel stoppen</button>'}</div>`:''}</div>`;
    if(html===laatst&&!el.querySelector('.hfd:disabled,.kn:disabled'))return;laatst=html;el.innerHTML=html};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.a==='lijst'){lijst=true;teken()}else if(d.a==='jeo')net.push('j/cmd',JSON.stringify({a:'start',t:net.now(),o:{}}));else if(d.a==='sec'){sec=+d.v;teken()}else if(d.a==='uit'){uit=d.v==='1';try{localStorage.setItem('gp:uitleg',uit?'ja':'nee')}catch{}teken()}else if(d.a==='geh'){geh=!geh;teken()}else if(d.a==='opt'){const [g,n]=d.v.split(':');opt[g]=+n;teken()}else if(d.a==='stop'){zeker='stop';teken()}else if(d.a==='nee'){zeker=null;teken()}
    else if(d.a==='kbover'){if(zeker!=='over'){zeker='over';b.textContent='Zeker weten? Tik nog een keer';return}zeker=null;cmd('verder',{k:s.k,o:{over:1,sec,geheim:geh}})}
    else if(d.a==='start'){b.disabled=true;cmd('start',{g:d.v,o:{max:opt[d.v]}})}else if(d.a==='verder'){b.disabled=true;cmd('verder',{k:s.k,o:d.o?JSON.parse(d.o):{sec,geheim:geh}})}else{zeker=null;cmd(d.a)}});
  net.on('s',v=>{const o=s;s=parse(v);if(o&&s&&o.k!==s.k)zeker=null;if(s&&s.g!=='lobby')lijst=false;if(s&&s.ph==='eind')gespeeld(s.g);if(s&&s.g==='klap'&&(!o||o.k!==s.k)&&(s.ph==='uitleg'||s.ph==='uitslag'))sec=KlapBaas.sec(s.n);teken()});net.on('aan',v=>{aan=v||{};teken()});teken();
  setInterval(()=>{const o=el.querySelector('.rt');if(o&&s&&s.r0)o.textContent=mmss(Math.max(0,Math.round((net.now()-s.r0)/1000)))},500)}

/* ---------- Klapband: tv-scherm, telefoon en bediening ----------
   Hoort bij core.js en views.js (gebruikt esc, hex, komma, mmss, band, P, naam, en, Snd) en bij klap3d.js (Klap3D, klapMaat).
   Geluid: elk moment roept KlapGeluid.<naam>(data) aan. Ontbreekt dat, dan klinkt een eenvoudige piep. */
const KB={
  RACES:3,KLOKUIT:10000,ONTHUL:9800,
  SHOT:{licht:['lichte shot','lichte shots'],middel:['middel shot','middel shots'],zwaar:['zware shot','zware shots']},
  shot:(g,n=g.n)=>n+' '+KB.SHOT[g.s][n>1?1:0],
  /* wie drinkt er zelf: iedereen die te laat was, en anders de laatste van de race. Nooit dubbel. */
  drinkt:s=>{const l=s.res.filter(r=>!r.ok);if(l.length)return{ids:l.map(r=>r.id),laat:true};const m=Math.max(...s.res.map(r=>r.pl));return{ids:m>1?s.res.filter(r=>r.pl===m).map(r=>r.id):[],laat:false}},
  tod:n=>['overdag','in de avondzon','in het donker'][(n-1)%3],
  std:{lamp:()=>Snd.t(392,.25),start:()=>Snd.t(784,.8),box:()=>{Snd.t(1250,.1,'square',.12);Snd.t(1250,.1,'square',.12,.14)},klap:()=>Snd.klap(),motor:d=>Snd.motor(d.aan,d.p),winnaar:()=>Snd.fan(),
    onthul_tik:d=>Snd.t(440+d.i*90,.16,'triangle',.2),onthul_klap:()=>Snd.t(110,.5,'sawtooth',.25,0,40),klaar:()=>Snd.t(900,.07,'triangle',.12),shot:()=>Snd.t(1500,.12,'triangle',.15),radio:()=>Snd.t(1800,.04,'square',.04),klokuit:()=>Snd.t(300,.2,'triangle',.12,0,160),allenbinnen:()=>Snd.goed(),strafshot:()=>Snd.t(300,.5,'triangle',.2,0,150)},
  cue(n,d={}){const g=window.KlapGeluid;try{if(g&&typeof g[n]==='function')return g[n](d);KB.std[n]?.(d)}catch{}},
  /* de band als meter: de velg blijft, het rubber wordt dunner */
  meter:k=>`<svg class="kbm" viewBox="-50 -50 100 100" aria-hidden="true"><circle class="ru" r="47" fill="#101114"/><circle class="sw" r="40" fill="none" stroke="${k}" stroke-width="3.2" stroke-dasharray="52 20"/><circle r="22" fill="#30333b"/><g stroke="#aab0ba" stroke-width="3.4">${[0,1,2,3,4,5,6].map(i=>`<path d="M0 0L0 -20" transform="rotate(${i*51.4})"/>`).join('')}</g><circle r="20.5" fill="none" stroke="#cfd3da" stroke-width="2.6"/><circle r="5.5" fill="${k}"/><path class="kr" d="M-30 -30L30 30M30 -30L-30 30" stroke="#ff2a1a" stroke-width="11" stroke-linecap="round"/><path class="vk" d="M-24 2L-7 20L26 -19" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  glas:(s,n=1)=>`<i class="kbg ${s}">${'<svg viewBox="0 0 30 40"><path d="M4 3h22l-3 33H7z" fill="#fff2" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path class="v" d="M6.2 17h17.6L22.1 34.2H7.9z"/></svg>'.repeat(n)}</i>`,
  RADIO:['Banden zien er goed uit. Of niet. Geen idee.','Alles groen hier. Denken we.','Hou je hoofd koel.','Dit wordt krap. Jij bepaalt het moment.','Ik durf niet meer te kijken.','De anderen kijken naar jou. Niet knipperen.',
    'Voorband links begint te korrelen.','Rustig aan, dit kan nog wel even duren.','Wie durft het langst? Jij beslist.','Ik hoorde iets. Of was dat de buurman?','De data zegt niets. Vertrouw op je gevoel.','Box wanneer jij wilt. Niet te lang wachten.','Trilling gemeld. Kan ook de weg zijn.','Hij houdt het nog. Hoop ik.'],
  /* Wat je ziet en hoort tijdens de race. Hangt ALLEEN af van zaad, de gekozen tijd en de verstreken tijd, nooit van het echte moment (T).
     w = slijtage 0..1 (loopt op met sprongen en rustige stukken, elke race anders), h = onrust 0..1 (rook, trillen, camera, geluid) met schijnmomenten. */
  schijn(sec,zaad){let i=(zaad*7919+104729)%2147483646+1;const R=()=>(i=i*16807%2147483647)/2147483647;for(let q=0;q<5;q++)R();
    const S=sec*1000,duur=S*(.3+R()*1.05),top=.78+R()*.22,n=3+Math.floor(R()*5),X=[0],Y=[0];for(let q=0;q<n;q++){X.push(X[q]+.15+R()**2*1.6);Y.push(Y[q]+.08+R()**2*1.5)}
    const golf=[];let t=1500+R()*S*.25;while(t<S*1.6){const l=1200+R()*R()*9000;golf.push({a:t,b:t+l,op:200+R()*l*.6,af:200+R()*l*.6,k:.35+R()*.65});t+=l*.5+1200+R()**1.6*S*.33}
    const radio=[],vol=KB.RADIO.map(x=>[R(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);let u=S*(.05+R()*.3);while(u<S*1.35&&vol.length){radio.push({e:u,t:vol.pop(),r:R()});u+=6500+R()*S*.4}
    const glad=x=>x<=0?0:x>=1?1:x*x*(3-2*x),basis=.12+R()*.2;
    return{radio,duur,golf,w(e){const x=Math.min(1,Math.max(0,e/duur))*X[n];let q=0;while(q<n-1&&x>X[q+1])q++;return top*(Y[q]+(Y[q+1]-Y[q])*glad((x-X[q])/(X[q+1]-X[q])))/Y[n]},
      h(e){if(e<=0)return 0;let m=basis*glad(e/3000);for(const g of golf)if(e>g.a&&e<g.b)m=Math.max(m,g.k*glad((e-g.a)/g.op)*glad((g.b-e)/g.af));return m}}}};

function KlapTV(st,{net,M,q=1}){
  let s=null,d3=null,cv=null,laag=null,kk='',plj='',laden=false,lamp=-1,klokuit=false,klapte='',radio=[],rd=0,stap=-1,gf='',wn=0,box={},fasek='',sch=null;
  const $=x=>laag.querySelector(x),$$=x=>[...laag.querySelectorAll(x)],kl=p=>hex(p.c);
  const d3aan=()=>{if(d3||d3===false||laden||!window.Klap3D)return;laden=true;(window.klapKlaar||Promise.resolve()).then(()=>{laden=false;try{cv=document.createElement('canvas');cv.className='d3';d3=new Klap3D(cv,q);d3.size(1920,1080);d3.on('shot',d=>KB.cue('camera',d));plj='';if(s&&api.actief){st.prepend(cv);zet3d(true)}}catch(e){console.warn('3D lukt niet',e);d3=false;cv=null}})};
  const zet3d=nieuw=>{if(!d3)return;if(!cv.isConnected)st.prepend(cv);const j=JSON.stringify(s.pl);if(j!==plj){plj=j;d3.spelers(s.pl.map((p,i)=>({id:p.id,n:p.n,hex:kl(p),team:p.c,nr:p.nr||i+1})));nieuw=true}if(nieuw){d3.begin({zaad:s.zaad||7,n:Math.max(1,s.n||1)});box={}}};
  const T=()=>M.x?.T||s.T||(s.doel||s.sec||90)*1000;
  const kop=(a,b)=>`<div class="kbk"><b>KLAPBAND</b><span>${a}</span>${b?`<em>${b}</em>`:''}</div>`;
  const live=()=>`<div class="kb-live"><i></i>LIVE</div><div class="kb-plek"><b>Zandvoort</b><span>start en finish, ${KB.tod(Math.max(1,s.n))}</span></div>`;
  const doeltxt=()=>s.doel?`De band klapt na <b>${mmss(s.doel)}</b>`:`De band klapt ergens tussen <b>${mmss(s.sec*.7)}</b> en <b>${mmss(s.sec*1.3)}</b>`;
  const V={
    uitleg:()=>`<div class="kb-dim l"></div>${kop('VOLGENDE SPEL')}
      <div class="kbu"><h1>Klapband</h1><p class="sub">Wie durft het langst door te rijden op een band die het elk moment begeeft?</p>
      <ol>${[[KB.meter('#e10600'),'De banden slijten','Dun of rook zegt niets: hij kan elk moment klappen.'],['<div class="tfi"><u>BOX<br>BOX</u></div>','Druk één keer op BOX BOX','Dan rijd je de pits in. Terugkomen kan niet.'],['<div class="vl"></div>','Dichtst voor de klap wint','Te laat? Dan heb je de race verloren en neem je een middel shot.']].map((x,i)=>`<li style="animation-delay:${.25+i*.3}s"><div class="ic">${x[0]}</div><div><b>${x[1]}</b><span>${x[2]}</span></div></li>`).join('')}</ol>
      <p class="let">De klok op tv gaat na 10 seconden uit. Daarna voel je het zelf.</p></div>
      <aside class="kbz"><h3>Per race</h3><div class="pt">${[5,4,3,2,1].map((p,i)=>`<div><small>P${i+1}</small><b>${p}</b></div>`).join('')}<div class="x"><small>te laat</small><b>0</b></div></div>
      <h3>Shots uitdelen</h3><ul><li>${KB.glas('middel')}<span><b>P1</b> deelt 1 middel uit, in race 3 een zware</span></li><li>${KB.glas('licht',2)}<span><b>P2</b> deelt 2 lichte uit</span></li><li>${KB.glas('licht')}<span><b>P3</b> deelt 1 lichte uit</span></li><li class="r">${KB.glas('middel')}<span><b>Te laat</b> neemt 1 middel. Niemand te laat? Dan de laatste 1 lichte</span></li></ul>
      <p>We rijden ${KB.RACES} races. Je eindplaats levert 5, 4, 3, 2 of 1 WK-punt op.</p></aside>
      <div class="kbc"><b>Test je knop op je telefoon</b><div>${s.pl.map(p=>`<div class="c" data-c="${p.id}" style="${kv(p.c)}">${band(p)}<span>${esc(p.n)}</span><i></i></div>`).join('')}</div></div>`,
    rij:()=>`${kop(`RACE <i>${s.n}</i>/${KB.RACES}`)}${live()}
      <div class="kbt">${s.pl.map((p,i)=>`<div class="kbr" data-h="${p.id}" style="${kv(p.c)};--p:${i}"><s></s><div class="m">${KB.meter(kl(p))}</div><b>${esc(p.n)}</b><span class="stt">op de baan</span></div>`).join('')}<div class="kbtv">Dichtst voor de klap wint</div></div>
      <div class="kb-klok"><small>Tijd</small><b>0:00,0</b><span>${doeltxt()}</span></div>
      <div class="lampen kbl">${'<i></i>'.repeat(5)}</div>
      <div class="kb-radio"></div><div class="kb-pop"></div>
      <div class="kb-tick"><b>NU BEZIG</b><span>Klapband, race ${s.n} van ${KB.RACES}. Druk op BOX BOX vlak voordat de band klapt. Te laat is een middel shot.</span></div>`,
    uitslag:()=>{const ok=s.res.filter(r=>r.ok),tm=[...s.res.filter(r=>r.t!=null).map(r=>r.t),s.T],a=Math.max(0,Math.min(...tm)-Math.max(1500,(s.T-Math.min(...tm))*.12)),b=Math.max(...tm)+Math.max(1200,(s.T-a)*.07);
      const X=t=>(t-a)/(b-a)*100,stp=(b-a)>60000?15000:(b-a)>24000?5000:(b-a)>9000?2000:1000,tk=[];for(let t=Math.ceil(a/stp)*stp;t<b;t+=stp)tk.push(t);
      const vol=[...s.res].filter(r=>r.t!=null).sort((x,y)=>x.t-y.t);
      const BR=1628,GAT=100,sx=vol.map(r=>X(r.t)/100*BR);for(const z of[0,1]){const l=vol.map((_,i)=>i).filter(i=>i%2===z);l.forEach((i,j)=>{if(j)sx[i]=Math.max(sx[i],sx[l[j-1]]+GAT)});for(let j=l.length-1;j>=0;j--)sx[l[j]]=Math.min(sx[l[j]],j===l.length-1?BR+20:sx[l[j+1]]-GAT)}
      return `<div class="kb-dim"></div>${kop(`UITSLAG RACE <i>${s.n}</i>/${KB.RACES}`)}
      <div class="kbl2" data-a="${a}" data-b="${b}"><div class="ktl"><h3>Telemetrie <span>wanneer ging iedereen naar binnen?</span></h3>
        <div class="as"><div class="rood" style="left:${X(s.T)}%"></div>${tk.map(t=>`<i style="left:${X(t)}%"><u>${mmss(t/1000)}</u></i>`).join('')}
          <div class="kl" style="left:${X(s.T)}%"><b>KLAP</b><span>${komma(s.T,1).replace(/^(\d+),/,(m,x)=>x>=60?Math.floor(x/60)+':'+String(x%60).padStart(2,'0')+',':m)}${s.T<60000?' s':''}</span></div>
          ${vol.map((r,i)=>{const p=P(s,r.id);return `<div class="mk ${r.ok?'':'laat'} ${i%2?'on':''}" data-t="${r.t}" style="left:${X(r.t)}%;${kv(p.c)};--x:${Math.round(sx[i]-X(r.t)/100*BR)}px"><svg><path d="M0 0L${Math.round(sx[i]-X(r.t)/100*BR)} ${i%2?28:-28}" stroke="${kl(p)}" stroke-width="4"/></svg>${band(p)}<em>${r.ok?'−'+komma(r.d):'+'+komma(-r.d)}</em></div>`}).join('')}
          <div class="cur"></div></div></div>
      <div class="rs">${s.res.map((r,i)=>{const p=P(s,r.id);return `<div class="rw ${r.ok?'':'mis'} ${r.pl===1?'win':''}" data-i="${i}" style="${kv(p.c)}"><i>${r.ok?r.pl:'✕'}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.ok?`${komma(r.d)} s<small>voor de klap</small>`:r.t==null?'geklapt<small>niet gedrukt</small>':`${komma(-r.d)} s<small>te laat</small>`}</span><u>${r.p}<small>${r.p===1?'racepunt':'racepunten'}</small></u></div>`}).join('')}</div>
      <div class="sh"><h3>Shots</h3><div class="gf"></div></div></div>`},
    eind:()=>`<div class="kb-dim"></div>${kop('EINDUITSLAG',`na ${s.races?.length||s.n} ${(s.races?.length||s.n)===1?'race':'races'}`)}
      <div class="kbe"><div class="hd"><span></span><span></span><span></span>${(s.races||[]).map((_,i)=>`<span>R${i+1}</span>`).join('')}<span>racepunten</span></div>
      ${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div class="rw" style="${kv(p.c)};animation-delay:${(s.lijst.length-i)*.6}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}${r.b?`<small>${esc(r.b)}</small>`:''}</b>${(s.races||[]).map(x=>{const q=x[r.id];return `<span class="${q?.pl?'p'+q.pl:'x'}">${q?.pl?'P'+q.pl:'✕'}</span>`}).join('')}<u>${r.p}</u></div>`}).join('')}
      <p>Bij gelijke racepunten telt eerst wie de meeste races won, daarna wie over alle races samen het dichtst voor de klap zat.</p><p class="wk">Ivo voert deze uitslag in. De WK-stand zie je straks in de race op het scorebord.</p></div>`};
  /* shots: wie geeft wat aan wie */
  const vullen=()=>{const o=$('.gf');if(!o)return;const dr=KB.drinkt(s),mis=dr.ids;const h=s.res.filter(r=>r.geef).map(r=>{const t=s.geef[r.id],p=P(s,r.id);let wie='<span class="w8">kiest op de telefoon</span>';
      if(t?.length){const tel={};t.forEach(i=>tel[i]=(tel[i]||0)+1);wie='<span class="pijl">aan</span>'+Object.keys(tel).map(i=>`<span class="nm" style="${kv(P(s,i).c)}">${band(P(s,i))}${esc(naam(s,i))}${tel[i]>1?' <b>×'+tel[i]+'</b>':''}</span>`).join('')}
      return `<div class="g ${t?.length?'ok':''}" style="${kv(p.c)}"><div class="v">${band(p)}<b>P${r.pl} ${esc(p.n)}</b></div>${KB.glas(r.geef.s,r.geef.n)}<div class="t">${KB.shot(r.geef)}</div><div class="n">${wie}</div></div>`}).join('')
      +(mis.length?`<div class="g straf"><div class="v">${mis.map(i=>band(P(s,i))).join('')}<b>${esc(en(mis.map(i=>naam(s,i))))}</b></div>${KB.glas(dr.laat?'middel':'licht')}<div class="t">${dr.laat?'te laat':'laatste'}: ${mis.length>1?'elk':'zelf'} 1 ${dr.laat?'middel':'lichte'} shot</div></div>`:'')
      +(!s.res.some(r=>r.geef)&&!mis.length?'':'');
    if(h!==gf){const was=gf;gf=h;o.innerHTML=h;if(was){const n=Object.values(s.geef).length;if(n>wn){wn=n;KB.cue('shot',{})}}}};
  const pop=(t,k,ms=2600)=>{const o=$('.kb-pop');if(!o)return;o.innerHTML=t;o.style.setProperty('--k',k||'#19c25a');o.classList.remove('aan');void o.offsetWidth;o.classList.add('aan');clearTimeout(pop.t);pop.t=setTimeout(()=>o.classList.remove('aan'),ms)};
  const bij=()=>{if(!laag)return;
    if(s.ph==='uitleg')$$('[data-c]').forEach(o=>{const j=s.in.includes(o.dataset.c);if(j&&!o.classList.contains('ja'))KB.cue('klaar',{id:o.dataset.c});o.classList.toggle('ja',j)});
    if(s.ph==='uitslag')vullen();
    if(s.ph==='rij'){const vol=s.volg||s.in;let nb=0,nk=0;s.pl.forEach(p=>{const o=$(`[data-h="${p.id}"]`);if(!o)return;const b=s.in.includes(p.id),x=s.te?.includes(p.id)&&!b;
        if(b&&!box[p.id]){box[p.id]=1;o.classList.remove('knal');o.classList.add('box');o.querySelector('.stt').textContent='in de pits';d3?.naarBox(p.id);KB.cue('box',{id:p.id,n:s.in.length});if(!s.te)pop(`<b>BOX BOX</b><span>${band(p)}${esc(p.n)} gaat naar binnen</span>`,kl(p))}
        if(x&&!o.classList.contains('knal')){o.classList.add('knal');o.querySelector('.stt').textContent='klapband';d3?.klap(p.id)}});
      /* volgorde in de toren: wie nog rijdt bovenaan, daaronder wie het laatst naar binnen ging, geklapt onderaan */
      const rij=[...s.pl.filter(p=>!s.in.includes(p.id)&&!s.te?.includes(p.id)).map(p=>p.id),...[...vol].reverse(),...s.pl.filter(p=>s.te?.includes(p.id)&&!s.in.includes(p.id)).map(p=>p.id)];rij.forEach((id,i)=>$(`[data-h="${id}"]`)?.style.setProperty('--p',i));
      if(s.te&&klapte!==s.k){klapte=s.k;const g=document.createElement('div');g.className='kb-groot'+(s.te.length?'':' goed');g.innerHTML=s.te.length?'<span>KLAPBAND!</span>':'<span>Iedereen binnen</span><small>niemand te laat</small>';laag.append(g);if(s.te.length){laag.classList.add('flits');KB.cue('klap',{n:s.te.length})}else KB.cue('allenbinnen');fase('klap',{n:s.n,te:s.te.length});$('.kb-radio')?.classList.remove('aan');clearTimeout(pop.t);$('.kb-pop')?.classList.remove('aan');
        const k=$('.kb-klok');if(k){k.classList.add('eind');k.querySelector('small').textContent=s.te.length?'Band geklapt na':'De band had het gehouden tot';k.querySelector('b').textContent=tijd(T())+(T()<60000?' s':'')}}}};
  const tijd=ms=>ms>=60000?Math.floor(ms/60000)+':'+komma(ms%60000,1).padStart(4,'0'):komma(ms,1);
  const fase=(n,d)=>{if(fasek===s.k+n)return;fasek=s.k+n;try{window.KlapGeluid?.fase?.(n,d)}catch{}};
  const teken=()=>{lamp=-1;klokuit=false;stap=-1;gf='';wn=0;rd=0;laag?.remove();laag=document.createElement('div');laag.className='kb f-'+s.ph+(s.kort?' kort':'');laag.innerHTML=(V[s.ph]||(()=>''))();st.append(laag);d3aan();
    if(s.ph==='rij'){zet3d(true);sch=KB.schijn(s.doel||s.sec||90,s.zaad||1);radio=sch.radio;fase('grid',{n:s.n,sec:s.sec})}
    else{zet3d(s.ph==='uitleg');if(s.ph==='uitleg'){KB.cue('uitleg');fase('uitleg')}if(s.ph==='uitslag'){KB.cue('onthul');fase('uitslag')}if(s.ph==='eind'){fase('eind');setTimeout(()=>s&&s.ph==='eind'&&s.g==='klap'&&s.lijst&&KB.cue('winnaar',{id:s.lijst[0]?.id}),s.lijst.length*600)}KB.cue('motor',{aan:false})}
    bij()};
  const lus=(dt,n)=>{if(!s||!laag)return;
    if(s.ph==='rij'){const e=n-s.t0,p=sch.w(s.te&&s.klapt?Math.min(e,s.klapt-s.t0):e),h=sch.h(e);/* bewust niet uit T: anders kun je op het beeld timen */
      const l=Math.max(0,Math.min(5,Math.floor((e+6000)/1000)));if(e<0&&l!==lamp){lamp=l;$$('.kbl i').forEach((o,i)=>o.classList.toggle('aan',i<l));if(l)KB.cue('lamp',{i:l})}
      if(e>=0&&lamp!==9){lamp=9;$$('.kbl i').forEach(o=>o.classList.remove('aan'));const o=$('.kbl');if(o)o.style.opacity=0;KB.cue('start');fase('race',{n:s.n,sec:s.sec})}
      const f=window.klapMaat?klapMaat(p,s.zaad||1):1.3-.72*p,g=Math.max(0,(f-.58)/.72);
      $$('.kbr:not(.box):not(.knal) .kbm').forEach(o=>{o.querySelector('.ru').setAttribute('r',22.5+24.5*g);o.querySelector(".sw").setAttribute('r',Math.max(0,22+18*g));o.querySelector(".sw").style.opacity=g>.12?1:0});
      const k=$('.kb-klok');if(k&&!s.te&&!s.snel){const b=k.querySelector('b');if(e<0){b.textContent='0:00,0'}else if(e<KB.KLOKUIT){b.textContent='0:'+komma(e,1).padStart(4,'0')}else if(!klokuit){klokuit=true;k.classList.add('uit');b.textContent='?:??';k.querySelector('small').textContent='Klok uit';KB.cue('klokuit');pop('<b class="g">KLOK UIT</b><span>vanaf nu voel je het zelf</span>','#ffd400',3200)}}
      if(e>0&&!s.te&&!s.snel)for(const r of radio)if(!r.g&&e>=r.e&&e<r.e+2000){r.g=1;const l=s.pl.filter(q=>!s.in.includes(q.id));if(l.length){const q=l[Math.floor(r.r*l.length)],o=$('.kb-radio');o.style.setProperty('--k',kl(q));o.innerHTML=`<div class="rk"><i></i>BOORDRADIO</div>${band(q)}<div><b>Engineer van ${esc(q.n)}</b><p>“${esc(r.t)}”</p></div>`;o.classList.add('aan');rd=n+5200;KB.cue('radio',{tekst:r.t})}}
      if(rd&&n>rd){rd=0;$('.kb-radio')?.classList.remove('aan')}
      const nb=s.pl.length-s.in.length;if(e>0)KB.cue('motor',{aan:!(s.te&&n>s.klapt+6500)&&(nb>0||!!s.te),n:nb,v:d3?d3.v:78,p:h});if(e>0&&!s.te){KB.cue('spanning',{p:h});}if(e>-3000)KB.cue('publiek',{niveau:s.te?(n<s.klapt+5000?1:.5):e<5000?.8:.35});
      if(d3)d3.teken(dt,s.te?1e5:e,p,s.te?.5:h)}
    else if(d3){if(s.ph==='uitleg')d3.teken(dt,-1e6,0);else d3.teken(dt,1e5,1)}
    if(s.ph==='uitslag'){const u=n-s.tu,o=$('.kbl2');if(!o)return;const a=+o.dataset.a,b=+o.dataset.b,f=Math.min(1,Math.max(0,(u-900)/5200)),ft=a+(b-a)*(f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2),c=$('.cur');c.style.left=(ft-a)/(b-a)*100+'%';c.style.opacity=f>=1?0:1;
      let i=0;$$('.mk').forEach(m=>{if(+m.dataset.t<=ft&&u>900){if(!m.classList.contains('aan')){m.classList.add('aan');KB.cue('onthul_tik',{i,id:''})}}i++});
      const kl2=$('.kl');if(ft>=s.T&&u>900&&!kl2.classList.contains('aan')){kl2.classList.add('aan');$('.rood').classList.add('aan');KB.cue('onthul_klap')}
      const nr=s.res.length,st2=Math.floor((u-6400)/520);if(st2!==stap&&st2>=0){stap=st2;$$('.rs .rw').forEach(r=>{const i=+r.dataset.i;if(nr-1-i<=st2)r.classList.add('aan')});if(st2===nr-1&&s.res[0]?.ok)KB.cue('winnaar',{id:s.res[0].id});if(st2===nr&&KB.drinkt(s).ids.length)KB.cue('strafshot',{ids:KB.drinkt(s).ids})}
      if(u>KB.ONTHUL-600)$('.sh').classList.add('aan')}};
  const api={actief:false,kan:ph=>!!V[ph],teken(n){s=n;api.actief=true;teken()},bij(n){s=n;bij()},lus,weg(){if(!api.actief)return;api.actief=false;laag?.remove();laag=null;cv?.remove();KB.cue('motor',{aan:false});fase('uit')},get d3(){return d3}};return api}

/* ---------- Klapband op de telefoon ---------- */
const KlapTel={
  /* geeft de html voor deze fase, of null als de gewone weergave moet blijven */
  html({s,wie,net,lok,gekozen,wacht}){const mij=P(s,wie);
    if(s.ph==='uitleg'){const j=s.in.includes(wie)||lok[s.k];return `<h2>Klapband</h2><ol class="kbu1"><li>De banden slijten. Kijk op de tv.</li><li>Druk één keer op <b>BOX BOX</b> om de pits in te gaan.</li><li>Wie het dichtst voor de klap binnen is, wint.</li><li>Te laat? Middel shot. Niemand te laat? Dan neemt de laatste een lichte.</li></ol>${j?'<div class="kbok"><i>✓</i><b>Je knop werkt</b><span>Wacht op de start</span></div>':'<button class="kbtest" data-a="kbklaar">TEST<br>JE KNOP</button><p style="text-align:center">Druk om te laten zien dat je er klaar voor bent.</p>'}`}
    if(s.ph==='rij'){const druk=lok[s.k]?.box,inn=s.in.includes(wie);
      if(s.te)return s.te.includes(wie)&&!inn?`<div class="mid kbkl"><div class="knal">KLAP!</div><h2>Te laat, je band is geklapt</h2><p>Kijk op de tv</p></div>`:wacht('Op tijd binnen','Kijk op de tv hoe dicht je erbij zat');
      if(druk||inn)return `<div class="mid">${band(mij)}<h2>Je staat in de pits</h2><p>Nu maar hopen dat de rest te lang wacht.</p><div class="kbpit"><i></i><i></i><i></i></div></div>`;
      if(net.now()<s.t0)return `<div class="mid"><p>Race ${s.n} van ${KB.RACES}</p><h2>${s.doel?`De band klapt na ${mmss(s.doel)}`:`De band klapt ergens tussen ${mmss(s.sec*.7)} en ${mmss(s.sec*1.3)}`}</h2><div class="tl">${'<i></i>'.repeat(5)}</div><p>De knop verschijnt als de lampen uitgaan.<br>Leg je telefoon nog even neer.</p></div>`;
      return `<div class="kbbx"><p>Kijk naar de tv. Druk vlak voor de klap.</p><button class="boxb kbrond" data-box>BOX<br>BOX</button><p>Je kunt maar één keer drukken.</p></div>`}
    if(s.ph==='uitslag'){const r=s.res.find(q=>q.id===wie);if(net.now()<s.tu+KB.ONTHUL)return wacht('Kijk naar de tv','De uitslag komt eraan');
      const kaart=shotKaart(s,wie),tijd_=r?.ok?`${komma(r.d)} seconden voor de klap`:r?.t==null?'Je hebt niet gedrukt':komma(-r.d)+' seconden te laat';
      if(!r?.geef||s.geef[wie]){const l=[...new Set(s.geef[wie]||[])],op=l.length?`<p>Uitgedeeld aan ${esc(en(l.map(i=>naam(s,i)+(s.geef[wie].filter(q=>q===i).length>1?' (2)':''))))}</p>`:'';
        return `<div class="mid">${band(mij)}<h2>${r?.ok?`Je bent ${r.pl}e`:'Te laat'}</h2><p>${tijd_}</p>${kaart}${op}</div>`}
      const n=r.geef.n,tel={};gekozen.forEach(i=>tel[i]=(tel[i]||0)+1);
      return `<h2>Je bent ${r.pl}e. Deel ${KB.shot(r.geef)} uit</h2><p>${komma(r.d)} seconden voor de klap. ${n>1?'Tik op wie er een krijgt. Twee keer op dezelfde naam mag ook.':'Tik op wie hem krijgt.'}</p>${s.pl.filter(p=>p.id!==wie).map(p=>`<button class="kn ${tel[p.id]?'aan':''}" data-kg="${p.id}" style="${kv(p.c)}">${band(p)}${esc(p.n)}${tel[p.id]?`<small style="color:inherit">${KB.glas(r.geef.s,tel[p.id])}</small>`:''}</button>`).join('')}<div class="kbrij"><button class="kn" data-a="kbwis" ${gekozen.length?'':'disabled'}>Opnieuw kiezen</button><button class="hfd" data-a="geef" ${gekozen.length===n?'':'disabled'}>Uitdelen</button></div>`}
    return null},
  /* tik op een naam bij het uitdelen: telt op tot het aantal shots, daarna vervangt hij de oudste */
  kies(gekozen,id,n){return [...gekozen,id].slice(-n)}};

/* ---------- Klapband in de bediening ---------- */
const KlapBaas={
  sec:n=>[90,60,45][Math.min(2,Math.max(0,n))],
  /* één grote knop per stap, bijzaken klein */
  hoofd({s,tijd,v,net,straks}){const klaar=s.in.length,nm=ids=>esc(en(ids.map(i=>naam(s,i)))),klein=(a,t)=>`<button class="klein" data-a="${a}">${t}</button>`;
    switch(s.ph){
      case 'uitleg':{const mist=s.pl.filter(p=>!s.in.includes(p.id)).map(p=>p.id);return `<p class="${mist.length?'':'kbgr'}">${mist.length?(klaar?`Knop nog niet getest: ${nm(mist)}.`:'Laat iedereen op de testknop drukken.'):'Iedereen is klaar.'}</p>${v('Start race 1')}<p>Hoe lang duurt race 1? Het precieze moment is geheim, ook voor jou.</p>${tijd()}`}
      case 'rij':return s.te?`<h2>${s.te.length?'De band is geklapt':'Iedereen is binnen'}</h2><p>De uitslag komt vanzelf op tv.</p>`:`<h2>Race ${s.n} loopt</h2><p>Je hoeft niets te doen. ${klaar} van ${s.pl.length} in de pits.</p>${klein('kbover',`Race ${s.n} opnieuw starten`)}`;
      case 'uitslag':{const r0=net&&s.tu?s.tu+KB.ONTHUL-net.now():0;if(r0>0){straks?.(r0+60);return `<h2>Uitslag race ${s.n}</h2><p>Kijk mee op de tv. De knoppen komen zo.</p>`}
        const open=s.res.filter(r=>r.geef&&!s.geef[r.id]).map(r=>r.id),dr=KB.drinkt(s),mis=dr.ids,laatst=s.n>=KB.RACES;
        return `<p class="${open.length?'kbgeel':'kbgr'}">${open.length?`Moet nog een shot uitdelen: ${nm(open)}.`:s.res.some(r=>r.geef)?'Alle shots zijn uitgedeeld.':'Niemand deelt uit.'}</p>${mis.length?`<p>${dr.laat?'Te laat, drinkt 1 middel':'Laatste, drinkt 1 lichte'}: ${nm(mis)}.</p>`:''}${laatst?'<button class="hfd" data-a="eind">Toon de einduitslag</button>':v('Start race '+(s.n+1))+`<p>Hoe lang duurt race ${s.n+1}?</p>`+tijd()}${laatst?klein('verder','Nog een extra race'):''}${klein('kbover',`Race ${s.n} telt niet, opnieuw rijden`)}`}}
    return null}};

/* =====================================================================
   BLUFSPEL (naam: In-Stink-Antwoorden): spelmotor, tv, telefoon en bediening in één bestand.
   Laden na core.js en views.js. Gebruikt daaruit: esc uid norm schud hex band naam P en Snd SPEL.
   In dit bestand staan geen vragen of antwoorden: die komen uit inhoud.dummy en zitten alleen in het tv-bestand.
   De naam van het spel staat op één plek: SPEL.dummy in core.js.
   ===================================================================== */
const BLUF=(()=>{
/* ---------- instellingen ---------- */
const TYP=75000,KIES=45000;          // bedenktijd in ms
const UITLOOP=1300;                  // na de klok: ruimte waarin een half getypt antwoord nog binnenkomt
const ADEM=1000;                     // iedereen binnen: nog heel even het volle rijtje laten zien
const MAXL=40,AANTAL=6;              // lengte van een antwoord, aantal kaarten op tv
const BIJNA=15000;                   // zo lang voor het einde wordt de klok op de telefoon groot en rood
const SPOT=1100,PER=650,SPAN=1500,HOUD_N=4300,HOUD_E=7600;  // onthulling per kaart: uitlichten, per stemmer, spanning, nagenieten
const STIL0=900,STIL1=1300,STIL2=700;                       // de antwoorden waar niemand in trapte
const RIJ=1150,EXTRA=1100,PRIJS=1300,SHOTS=1600;            // einduitslag
const WOORD={nep:'STINKT',echt:'ECHT'};                      // de stempels
const SHOT={1:{n:1,w:'middel shot of 2 lichte',keuze:1},2:{n:1,w:'lichte shot'},laatste:'lichte shot'};
const LET='ABCDEFGH';

/* ---------- geluid: tijdelijke klanken. De geluidsman kan ze vervangen via window.GPGeluid.dummy[naam],
   of meeluisteren met het event 'gp:cue' (detail: {spel:'dummy', cue:naam}) ---------- */
const KLANK={
  in:()=>Snd.tik(),tik:()=>Snd.t(440,.12),kaart:()=>Snd.t(520,.07,'triangle',.1),
  spot:()=>Snd.t(150,.55,'sawtooth',.07,0,460),stem:()=>Snd.t(880,.09,'triangle',.18),
  nep:()=>{Snd.ruis(.35,.9,520);Snd.t(170,.5,'sawtooth',.25,0,70)},echt:()=>Snd.fan(),
  stil:()=>Snd.t(260,.25,'triangle',.14,0,200),punt:()=>Snd.t(1320,.08,'triangle',.14),
  banner:()=>[392,523,659].forEach((f,i)=>Snd.t(f,.2,'square',.1,i*.09)),stand:()=>Snd.goed(),
  rij:()=>Snd.t(300,.18,'triangle',.2),winnaar:()=>Snd.fan(),prijs:()=>Snd.t(660,.25,'triangle',.2),shot:()=>{Snd.t(1250,.1,'square',.12);Snd.t(1250,.1,'square',.12,.14)}};
const cue=(n,extra)=>{try{window.dispatchEvent(new CustomEvent('gp:cue',{detail:{spel:'dummy',cue:n,...extra}}))}catch{}
  try{const g=window.GPGeluid?.dummy?.[n];g?g(extra):KLANK[n]?.()}catch{}};

/* ---------- gedeeld ---------- */
const woorden=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(Boolean);
const net_=t=>String(t).replace(/\s+/g,' ').trim().replace(/[.!?,;:]+$/,'').trim().slice(0,MAXL);
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>i);for(let j=1;j<=b.length;j++){let v=d[0];d[0]=j;for(let i=1;i<=a.length;i++){const t=d[i];d[i]=Math.min(d[i]+1,d[i-1]+1,v+(a[i-1]===b[j-1]?0:1));v=t}}return d[a.length]};
/* is dit (bijna) het echte antwoord? Dan mag de speler het niet als nepantwoord insturen. */
const isEcht=(t,q)=>{const n=norm(t);if(!n)return false;if([q.a,...(q.ook||[])].some(a=>norm(a)===n))return true;
  const w=woorden(t);if((q.kern||[]).some(k=>k.every(x=>w.includes(woorden(x).join('')))))return true;
  const a=norm(q.a);return a.length>=8&&lev(n,a)<=(a.length>=12?2:1)};
const zin=(q,vul='',kl='')=>{const [a,b]=String(q).split('___');return b==null?esc(a):`${esc(a)}<span class="bgat ${vul?'vol ':''}${kl}">${vul?esc(vul):'<u>?</u>'}</span>${esc(b)}`};
const stempelT=(b,o)=>b.t+SPOT+o.op.length*PER+SPAN;
const rangT=s=>RIJ*(s.lijst.length-1)+EXTRA;                 // moment waarop de winnaar verschijnt
const plek=n=>n+'e';
const pt=n=>n===1?'1 punt':n+' punten';

/* =====================================================================
   SPELMOTOR (draait alleen op het tv-scherm)
   c = {get s, get x, set x, basis, fase, sync, optel, pids, net, inhoud}
   ===================================================================== */
function motor(c){
  const qid=q=>q.id||String(c.inhoud.dummy.indexOf(q));
  const weg=()=>{try{return JSON.parse(localStorage.getItem('gp:blufweg')||'[]')}catch{return[]}};
  const zetWeg=l=>{try{localStorage.setItem('gp:blufweg',JSON.stringify(l))}catch{}};
  const msg=(pid,o)=>c.net.set('msg/'+pid,JSON.stringify({k:c.s.k,n:uid(),...o}));
  const allen=()=>c.s.in.length===c.pids().length;
  const M={
    /* kiest de volgende ongebruikte vragen, in de volgorde van de lijst; een topvraag gaat naar het slot */
    start(o){c.basis('dummy');const pool=c.inhoud.dummy,max=Math.min(o.max||6,pool.length);let w=weg(),vrij=pool.filter(q=>!w.includes(qid(q)));
      if(vrij.length<max){zetWeg([]);vrij=pool}
      let rij=vrij.slice(0,max);const top=rij.filter(q=>q.top).pop();if(top)rij=[...rij.filter(q=>q!==top),top];
      c.x={rij:rij.map(q=>pool.indexOf(q)),stat:{}};c.s.max=max;c.fase('uitleg')},
    vraag(){const s=c.s,x=c.x,q=c.inhoud.dummy[x.rij[s.n]];s.n++;x.q=q;x.txt={};x.st={};x.op=null;x.dan=0;x.skip=0;
      const w=weg();if(!w.includes(qid(q))){w.push(qid(q));zetWeg(w)}
      c.fase('typ',{q:q.q,soort:q.soort||'',dub:s.max>1&&s.n===s.max,opts:null,ons:null,win:null,weetje:null,duur:TYP},TYP)},
    in(pid,v){const s=c.s,x=c.x;
      if(s.ph==='typ'){
        if(typeof v.txt!=='string')return;const t=net_(v.txt);if(!t)return;
        if(isEcht(t,x.q)){msg(pid,{m:'echt',t});return}
        x.txt[pid]=t;if(!s.in.includes(pid))s.in.push(pid);msg(pid,{m:'ok',t});if(allen()&&!x.dan)x.dan=c.net.now()+ADEM;c.sync()}
      else if(s.ph==='kies'){const o=x.op.find(o=>o.id===v.o);if(!o||o.van.includes(pid))return;x.st[pid]=o.id;if(!s.in.includes(pid))s.in.push(pid);if(allen()&&!x.dan)x.dan=c.net.now()+ADEM;c.sync()}
      else if(s.ph==='eind'){const t=s.taak?.[pid];
        if(t&&Array.isArray(v.to)&&!s.geef[pid]){const n=t.keuze&&v.licht?2:t.n,to=v.to.filter(i=>c.pids().includes(i)&&i!==pid).slice(0,n);
          if(to.length===n){s.geef[pid]={w:t.keuze&&!v.licht?'middel':'licht',to};c.sync()}}}},
    /* alle antwoorden door elkaar: het echte, die van de spelers (dubbele samengevoegd) en zo nodig nepantwoorden van het huis */
    kies(){const s=c.s,x=c.x,q=x.q;x.dan=0;const op=[{id:uid(),t:net_(q.a),echt:true,van:[]}];
      for(const [p,t] of Object.entries(x.txt)){const z=op.find(o=>!o.echt&&norm(o.t)===norm(t));z?z.van.push(p):op.push({id:uid(),t,van:[p]})}
      const huis=schud((q.nep||[]).map((t,i)=>i));
      for(const i of huis){if(op.length>=AANTAL)break;if(!op.some(o=>norm(o.t)===norm(q.nep[i])))op.push({id:uid(),t:q.nep[i],van:[],huis:true})}
      x.op=schud(op);x.st={};c.fase('kies',{opts:x.op.map((o,i)=>({id:o.id,t:o.t,l:LET[i]})),duur:KIES},KIES);
      for(const o of x.op)for(const p of o.van)msg(p,{m:'eigen',o:o.id,t:o.t})},
    /* punten tellen en het draaiboek voor de onthulling maken; tv en telefoons spelen het af op dezelfde klok */
    onthul(){const s=c.s,x=c.x,f=s.dub?2:1,ids=c.pids(),p={},st=x.stat=x.stat||{};x.dan=0;ids.forEach(i=>{p[i]=0;st[i]=st[i]||{fop:0,erin:0,goed:0}});
      const l=x.op.map((o,i)=>({id:o.id,t:o.t,l:LET[i],echt:!!o.echt,huis:!!o.huis,van:o.van,op:ids.filter(i=>x.st[i]===o.id)}));
      l.forEach(o=>{if(o.echt)o.op.forEach(i=>{p[i]+=2*f;st[i].goed++});else{o.van.forEach(i=>{p[i]+=o.op.length*f;st[i].fop+=o.op.length});o.op.forEach(i=>st[i].erin++)}});c.optel(p);
      const stil=l.filter(o=>!o.echt&&!o.op.length&&o.van.length),nep=schud(l.filter(o=>!o.echt&&o.op.length)).sort((a,b)=>a.op.length-b.op.length),ons=[];let t=0;
      if(stil.length){const d=STIL0+stil.length*STIL1+STIL2;ons.push({soort:'stil',ids:stil.map(o=>o.id),t,d});t+=d}
      for(const o of [...nep,l.find(o=>o.echt)]){const d=SPOT+o.op.length*PER+SPAN+(o.echt?HOUD_E:HOUD_N);ons.push({soort:o.echt?'echt':'nep',id:o.id,t,d});t+=d}
      c.fase('onthul',{opts:l,ons,einde:t,win:p,weetje:x.q.weetje||'',t0:c.net.now()+1500})},
    /* einduitslag: bij gelijke punten wint wie de meeste mensen fopte, daarna wie het vaakst het echte antwoord had */
    eind(){const s=c.s,x=c.x,st=x.stat||{};const l=c.pids().map(id=>({id,p:s.tot_[id]||0,fop:0,erin:0,goed:0,...st[id]})).sort((a,b)=>b.p-a.p||b.fop-a.fop||b.goed-a.goed);
      const gelijk=(a,b)=>a.p===b.p&&a.fop===b.fop&&a.goed===b.goed;l.forEach((r,i)=>r.pl=i&&gelijk(r,l[i-1])?l[i-1].pl:i+1);
      const gespeeld=l.some(r=>r.p>0),laatste=Math.max(...l.map(r=>r.pl)),taak={};
      if(gespeeld)l.forEach(r=>{if(SHOT[r.pl])taak[r.id]={...SHOT[r.pl]}});
      const top=k=>{const m=Math.max(...l.map(r=>r[k]));return m>0?{n:m,wie:l.filter(r=>r[k]===m).map(r=>r.id)}:null};
      const gg=top('erin');
      c.fase('eind',{lijst:l,taak,neem:gespeeld&&gg?gg.wie:[],kiezer:gespeeld&&laatste>1?l.filter(r=>r.pl===laatste).map(r=>r.id):[],geef:{},
        prijs:{bluffer:top('fop'),goedgelovig:top('erin'),neus:top('goed')},t0:c.net.now()+900})},
    tik(t){const s=c.s,x=c.x;
      if(s.ph==='typ'&&((x.dan&&t>x.dan)||t>s.tot+UITLOOP))M.kies();
      else if(s.ph==='kies'&&((x.dan&&t>x.dan)||t>s.tot+400))M.onthul()},
    verder(){const s=c.s,x=c.x,n=c.net.now();
      if(s.ph==='uitleg')M.vraag();else if(s.ph==='typ')M.kies();else if(s.ph==='kies')M.onthul();
      else if(s.ph==='onthul'){if(n<s.t0+s.einde){s.t0=n-s.einde;x.skip=n;c.sync()}else if(!x.skip||n-x.skip>1200)s.n>=s.max?M.eind():M.vraag()}}};
  return M}

/* =====================================================================
   TV-SCHERM
   c = {el, get s, net, kop}
   ===================================================================== */
function tv(c){
  const $=q=>c.el.querySelector(q),$$=q=>[...c.el.querySelectorAll(q)];
  let sig={},eerste=true,sec=-1;
  const reset=()=>{sig={};eerste=true;sec=-1};
  const zet=(k,v,f)=>{if(sig[k]!==v){const oud=sig[k];sig[k]=v;f(oud)}};
  const kopje=s=>c.kop(SPEL.dummy,`Vraag ${s.n} van ${s.max}`)+(s.dub?'<div class="bdub">Laatste vraag: dubbele punten</div>':'');
  const rij=(s,w)=>`<div class="brij">${s.pl.map(p=>`<div class="bp" data-p="${p.id}" style="${kv(p.c)}">${band(p)}<b>${esc(p.n)}</b><small>${w}</small></div>`).join('')}</div>`;
  const maat=t=>Math.max(...t.split(/[\s-]+/).map(w=>w.length))>26?'kk':t.length<=14?'g':t.length<=26?'m':'k';
  const kaart=(o,i,nw)=>`<div class="bk${nw?' nw':''}" data-o="${o.id}"${nw?` style="animation-delay:${.25+i*.32}s"`:''}><i>${o.l}</i><div class="bkin"><span class="${maat(o.t)}">${esc(o.t)}</span><small></small></div><div class="bwie"></div><em></em></div>`;
  const V={
    uitleg:s=>{reset();return c.kop('Volgende spel')+`<div class="vlak bl uit"><div class="bu-l"><div class="bmerk"></div><h1>${esc(SPEL.dummy)}</h1><p class="bu-sub">Volg je instinct: één antwoord is echt, de rest stinkt. En die stinkers verzinnen jullie zelf.</p>
      <ol><li><b>1</b><div><strong>Lieg</strong>Op tv staat een waargebeurd feit met een gat erin. Verzin op je telefoon een nepantwoord dat echt klinkt.</div></li>
      <li><b>2</b><div><strong>Kies</strong>Alle antwoorden komen op tv en het echte zit ertussen. Kies het echte.</div></li>
      <li><b>3</b><div><strong>Scoor</strong>2 punten als je het echte kiest. 1 punt voor iedereen die in jouw stinkantwoord trapt.</div></li></ol></div>
      <div class="bu-r"><div class="bu-vb"><small>Voorbeeld</small><p>Een struisvogel heeft ogen die groter zijn dan zijn <span class="bu-gat"><i>poten</i><i>eieren</i><i>hersenen</i></span></p><div class="bu-st"><em>${WOORD.nep}</em><em>${WOORD.nep}</em><em class="e">${WOORD.echt}</em></div></div>
      <div class="bu-x"><div><b>Laatste vraag</b>Telt dubbel</div><div><b>Shots na afloop</b>Nummer 1 geeft 1 middel shot of 2 lichte weg, nummer 2 geeft 1 lichte. De laatste neemt 1 lichte. Wie er het vaakst in trapte, neemt ook 1 lichte.</div><div class="wk">Je eindplaats levert 5, 4, 3, 2 of 1 WK-punten op.</div></div></div></div>`},
    typ:s=>{reset();return kopje(s)+`<div class="vlak bl typ"><div class="bboven">${s.soort?`<span class="bsoort">Gezocht: ${esc(s.soort)}</span>`:''}</div><h2 class="bzin"><span>${zin(s.q)}</span></h2><div class="bmid"><p class="bdoe">Verzin op je telefoon een stinkantwoord: nep, maar het moet echt klinken.</p><p class="bwacht"></p></div><div class="bonder">${rij(s,'typt')}<div class="bklok"><b></b></div></div></div><div class="bbalk"></div>`},
    kies:s=>{reset();return kopje(s)+`<div class="vlak bl kies"><h2 class="bzin bz2">${zin(s.q)}</h2><div class="bkaarten">${s.opts.map((o,i)=>kaart(o,i,true)).join('')}</div><div class="bonder">${rij(s,'kiest')}<div class="bklok"><b></b></div></div><p class="bwacht onder"></p></div><div class="bbalk"></div>`},
    onthul:s=>{reset();return kopje(s)+`<div class="vlak bl onth"><h2 class="bzin bz2">${zin(s.q)}</h2><div class="bkaarten">${s.opts.map((o,i)=>kaart(o,i,false)).join('')}</div><div class="bweet"></div><div class="bonder">${rij(s,'')}</div><div class="bbanner"></div></div>`},
    eind:s=>{reset();return c.kop(SPEL.dummy,'Einduitslag')+`<div class="vlak bl eind"><div class="btab">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div class="br${r.pl===1?' een':''}" data-r="${i}" style="${kv(p.c)}"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.fop} gefopt<br>${r.goed} keer goed</span><u>${r.p}<small>${r.p===1?'punt':'punten'}</small></u></div>`}).join('')}</div><div class="bzij"><div class="bprijs"></div><div class="bshots"></div></div><p class="bnoot">Bij gelijke punten wint wie de meeste mensen fopte. Je eindplaats levert WK-punten op: de stand zie je straks in de race.</p></div>`}};

  const wacht=()=>{const s=c.s,o=$('.bwacht');if(!o)return;const mis=s.pl.filter(p=>!s.in.includes(p.id)),r=s.tot-c.net.now();
    const t=!mis.length?'Iedereen is binnen':s.in.length&&(mis.length<=2||r<20000)?`Wachten op ${en(mis.map(p=>p.n))}`:r<20000?'Nog niemand binnen':'';if(o.textContent!==t)o.textContent=t};
  const shots=()=>{const s=c.s,o=$('.bshots');if(!o)return;const regels=[];
    for(const r of s.lijst){const t=s.taak[r.id];if(!t)continue;const g=s.geef[r.id];if(!g)regels.push(`<p><b>${esc(naam(s,r.id))}</b> mag ${t.n} ${t.w} uitdelen</p>`)}
    for(const r of s.lijst){const d=drinkt(s,r.id);if(d.n)regels.push(`<p class="ja rood"><b>${esc(naam(s,r.id))}</b> neemt <b>${d.t}</b><small>${esc(en(d.wrm))}</small></p>`)}
    const h=regels.length?'<h3>Shots</h3>'+regels.join(''):'';zet('shots',h,oud=>{o.innerHTML=h;if(oud!=null&&oud!==''&&!eerste)cue('shot')})};
  const prijzen=s=>{const r=(t,k,z)=>k&&k.wie.length<=2?`<div><small>${t}</small><b>${esc(en(k.wie.map(i=>naam(s,i))))}</b><span>${z(k.n,k.wie.length>1)}</span></div>`:'';
    return r('Beste bluffer',s.prijs.bluffer,(n,m)=>`${m?'fopten':'fopte'} ${n} keer iemand`)+r('Goedgelovigste',s.prijs.goedgelovig,(n,m)=>`${m?'trapten':'trapte'} er ${n} keer in`)+r('Beste neus',s.prijs.neus,(n,m)=>`${m?'kozen':'koos'} ${n} keer het echte antwoord`)};

  /* de onthulling is een vaste film: uit de verstreken tijd volgt precies wat er te zien is. Zo klopt het beeld ook na verversen. */
  const film=e=>{const s=c.s,O=id=>s.opts.find(o=>o.id===id),f=s.dub?2:1,st={},win={};let nu='',vul='',vk='',banner='',weet=false;
    s.opts.forEach(o=>st[o.id]={f:'w',n:0,z:0,s:0});
    for(const b of s.ons){const l=e-b.t;if(l<0)break;
      if(b.soort==='stil'){b.ids.forEach((id,j)=>{st[id]={f:l<b.d?'n':'a',n:0,z:l>=STIL0+j*STIL1?1:0,s:1}});if(l<b.d)nu='stil';continue}
      const o=O(b.id),x=st[b.id],ts=SPOT+o.op.length*PER+SPAN;x.f=l<b.d?'n':'a';x.n=l<SPOT?0:Math.min(o.op.length,Math.floor((l-SPOT)/PER)+1);x.z=l>=ts?1:0;
      if(l<b.d){nu=b.id;vul=o.t;vk=x.z?(o.echt?'goed':'fout'):''}
      if(x.z){if(o.echt){o.op.forEach(i=>win[i]=(win[i]||0)+2*f);weet=true;if(l<b.d)banner=!o.op.length?'Niemand zag het':o.op.length===s.pl.length?'Iedereen zag het':''}
        else{o.van.forEach(i=>win[i]=(win[i]||0)+o.op.length*f);if(l<b.d&&o.van.length&&o.op.length>=3&&o.op.length===s.pl.length-o.van.length)banner='Hele grid gefopt'}}}
    const klaar=e>=s.einde;if(klaar){s.opts.forEach(o=>{if(st[o.id].f==='w')st[o.id]={f:'a',n:0,z:1,s:1}});vul=s.opts.find(o=>o.echt).t;vk='goed';nu='';banner=''}
    return {st,win,nu,vul,vk,banner,weet,klaar}};
  const onthul=e=>{const s=c.s;if(e<0||!$('.bkaarten'))return;const F=film(e);
    zet('focus',F.nu?'1':'0',()=>$('.bkaarten').classList.toggle('focus',!!F.nu));
    zet('gat',F.vul+'|'+F.vk,()=>{const g=$('.bgat');if(g){g.className='bgat '+(F.vul?'vol ':'')+F.vk;g.innerHTML=F.vul?esc(F.vul):'<u>?</u>'}});
    for(const o of s.opts){const x=F.st[o.id];zet(o.id,JSON.stringify(x),oud=>{const el=$(`[data-o="${o.id}"]`);if(!el)return;const was=oud?JSON.parse(oud):{f:'w',n:0,z:0};
      el.className='bk'+({w:'',n:' nu',a:' af'}[x.f])+(x.z?(o.echt?' goed':x.s?' stil':' fout'):'');
      const w=el.querySelector('.bwie');for(let j=w.children.length;j<x.n;j++){const p=P(s,o.op[j]);w.insertAdjacentHTML('beforeend',`<div>${band(p)}<b>${esc(p.n)}</b></div>`);if(!eerste)cue('stem')}
      if(x.z&&!was.z){el.querySelector('small').textContent=o.echt?(o.op.length?'Het echte antwoord':'Het echte antwoord, en niemand koos het'):(o.van.length?`Stinkantwoord van ${en(o.van.map(i=>naam(s,i)))}`:'Stinkantwoord van de wedstrijdleiding')+(x.s&&o.van.length?'. Niemand trapte erin':'');
        el.querySelector('em').textContent=x.s?'':o.echt?WOORD.echt:WOORD.nep;
        if(!eerste){cue(x.s?'stil':o.echt?'echt':'nep');if(!x.s){const g=document.createElement('div');g.className='bflits '+(o.echt?'e':'n');g.innerHTML=`<small>${esc(o.t)}</small><b>${o.echt?WOORD.echt:WOORD.nep}!</b><small>${esc(o.echt?(o.op.length?en(o.op.map(i=>naam(s,i)))+(o.op.length>1?' kozen':' koos')+' goed':'Niemand koos dit'):o.van.length?'Verzonnen door '+en(o.van.map(i=>naam(s,i))):'Verzonnen door de wedstrijdleiding')}</small>`;$('.bl').append(g);setTimeout(()=>g.remove(),2700)}}}
      if(x.f==='n'&&was.f==='w'&&!x.s&&!eerste)cue('spot')})}
    zet('win',JSON.stringify(F.win)+F.klaar,oud=>{const was=oud?JSON.parse(oud.replace(/(true|false)$/,'')):{};let meer=false;
      $$('.bp').forEach(el=>{const id=el.dataset.p,n=F.win[id]||0;if(n>(was[id]||0)){meer=true;el.classList.remove('plop');void el.offsetWidth;el.classList.add('plop')}
        el.classList.toggle('ja',n>0||F.klaar);el.querySelector('small').innerHTML=F.klaar?`<em>+${n}</em> totaal ${s.tot_[id]||0}`:n?`<em>+${n}</em>`:''});if(meer&&!eerste)cue('punt')});
    zet('weet',F.weet?'1':'0',()=>{const w=$('.bweet');w.textContent=F.weet?s.weetje:'';w.classList.toggle('aan',F.weet&&!!s.weetje)});
    zet('banner',F.banner,()=>{const b=$('.bbanner');b.textContent=F.banner;b.classList.toggle('aan',!!F.banner);if(F.banner&&!eerste)cue('banner')});
    zet('klaar',F.klaar?'1':'0',()=>{if(F.klaar&&!eerste)cue('stand')});eerste=false};
  const eind=e=>{const s=c.s,N=s.lijst.length;if(!$('.btab'))return;
    s.lijst.forEach((r,i)=>{const t=i?RIJ*(N-1-i):rangT(s);zet('r'+i,e>=t?'1':'0',()=>{if(e>=t){$(`[data-r="${i}"]`)?.classList.add('aan');if(!eerste)cue(i?'rij':'winnaar')}})});
    zet('prijs',e>=rangT(s)+PRIJS?'1':'0',()=>{if(e>=rangT(s)+PRIJS){const o=$('.bprijs');o.innerHTML=prijzen(s);o.classList.add('aan');if(!eerste)cue('prijs')}});
    zet('toon',e>=rangT(s)+PRIJS+SHOTS?'1':'0',()=>{if(e>=rangT(s)+PRIJS+SHOTS){$('.bshots').classList.add('aan');$('.bnoot').classList.add('aan');shots()}});eerste=false};
  return {...V,
    bij(){const s=c.s;if(!s)return;
      if(s.ph==='typ'||s.ph==='kies'){$$('.bp').forEach(o=>{const ja=s.in.includes(o.dataset.p);if(ja&&!o.classList.contains('ja'))cue('in');o.classList.toggle('ja',ja);o.querySelector('small').textContent=ja?(s.ph==='typ'?'binnen':'gekozen'):(s.ph==='typ'?'typt':'kiest')});wacht()}
      if(s.ph==='eind'&&sig.toon==='1')shots()},
    lus(n){const s=c.s;if(!s||s.g!=='dummy')return;
      if(s.ph==='typ'||s.ph==='kies'){const r=Math.max(0,s.tot-n),k=Math.ceil(r/1000),b=$('.bbalk'),o=$('.bklok');if(b)b.style.transform=`scaleX(${Math.min(1,r/(s.duur||TYP))})`;
        if(o&&k!==sec){o.firstChild.textContent=k;o.classList.toggle('rood',k<=10);if(k<=5&&k>0&&sec>0)cue('tik');sec=k;wacht()}}
      else if(s.ph==='onthul')onthul(n-s.t0);else if(s.ph==='eind')eind(n-s.t0)}}}

/* =====================================================================
   TELEFOON
   c = {el, get s, get wie, get msg, net, herteken}
   ===================================================================== */
function tel(c){
  const mem={};
  const L=()=>{const s=c.s,w=c.wie,key=w+'|'+s.k;if(!mem[key]){let v=null;try{v=JSON.parse(localStorage.getItem('gp:bluf:'+w))}catch{}mem[key]=v&&v.k===s.k?v:{k:s.k}}return mem[key]};
  const bewaar=()=>{try{localStorage.setItem('gp:bluf:'+c.wie,JSON.stringify(L()))}catch{}};
  const tril=ms=>{try{navigator.vibrate?.(ms||40)}catch{}};
  const zend=v=>{c.net.set('in/'+c.wie,JSON.stringify({k:c.s.k,id:uid(),v}));tril()};
  const scherm=(t,sub='')=>`<div class="mid">${band(P(c.s,c.wie))}<h2>${esc(t)}</h2>${sub?`<p>${sub}</p>`:''}</div>`;
  const O=id=>c.s.opts.find(o=>o.id===id);
  /* wat deze speler van de onthulling te zien krijgt, in dezelfde volgorde en op hetzelfde moment als op tv */
  const feed=()=>{const s=c.s,me=c.wie,e=c.net.now()-s.t0,f=s.dub?2:1,l=[];
    for(const b of s.ons){
      if(b.soort==='stil'){b.ids.forEach((id,j)=>{const o=O(id);if(o.van.includes(me)&&e>=b.t+STIL0+j*STIL1)l.push({k:'grijs',h:'Niemand trapte erin',t:`Jouw stinkantwoord "${o.t}" fopte deze keer niemand.`})});continue}
      const o=O(b.id);if(e<stempelT(b,o))continue;
      if(o.echt)l.push(o.op.includes(me)?{k:'groen',h:`Goed gezien, +${2*f}`,t:`"${o.t}" was het echte antwoord.`}:{k:'',h:'Het echte antwoord',t:o.t});
      else{if(o.van.includes(me))l.push({k:'groen',h:`Jouw stinkantwoord werkte, +${o.op.length*f}`,t:`${en(o.op.map(i=>naam(s,i)))} ${o.op.length>1?'trapten':'trapte'} erin.`});
        if(o.op.includes(me))l.push({k:'rood',h:'Erin getrapt',t:`"${o.t}" was een stinkantwoord van ${o.van.length?en(o.van.map(i=>naam(s,i))):'de wedstrijdleiding'}.`})}}
    if(e>=s.einde)l.push({k:'wit',h:`Deze vraag: ${pt(s.win[me]||0)}`,t:`In dit spel heb je er nu ${s.tot_[me]||0}.`});return l};
  const eindKlaar=()=>c.net.now()-c.s.t0>=rangT(c.s)+600;
  const V={
    uitleg:()=>`<div class="mid">${band(P(c.s,c.wie))}<h2>${esc(SPEL.dummy)}</h2><p>Kijk naar de tv voor de uitleg.</p></div><div class="bt-f"><b>1. Lieg</b><span>Verzin een nepantwoord dat echt klinkt.</span></div><div class="bt-f"><b>2. Kies</b><span>Zoek het echte antwoord tussen alle stinkantwoorden.</span></div><div class="bt-f"><b>3. Scoor</b><span>2 punten voor het echte, 1 punt per persoon die in jouw stinkantwoord trapt.</span></div>`,
    typ:()=>{const s=c.s,me=c.wie,l=L(),m=c.msg&&c.msg.k===s.k?c.msg:null,binnen=s.in.includes(me);
      if(m&&m.n!==l.mn){l.mn=m.n;if(m.m==='ok'){l.txt=l.goed=m.t;l.wacht=0}if(m.m==='echt'){l.echt=m.t;l.wacht=0;l.pas=binnen?1:0;l.txt=l.goed||'';l.concept=''}bewaar()}
      if((binnen||l.wacht)&&!l.pas)return `<div class="bt-kop">${binnen?'Je stinkantwoord is binnen':'Versturen'}</div><div class="bt-mijn">${esc(l.txt||'')}</div><p class="bt-wacht"></p><button class="kn" data-b="pas">Toch iets anders invullen</button>`;
      return `<div class="btijd"><i></i><b></b></div>${s.soort?`<p class="bt-soort">Gezocht: ${esc(s.soort)}</p>`:''}<h2 class="bt-zin">${zin(s.q)}</h2>
        ${l.echt?`<p class="bt-let">"${esc(l.echt)}" lijkt te veel op het echte antwoord. Verzin iets anders, en kies straks het echte.</p>`:''}
        <textarea maxlength="${MAXL}" rows="2" placeholder="Jouw nepantwoord" autocapitalize="sentences" autocomplete="off" enterkeyhint="send">${esc(l.concept||'')}</textarea>
        <button class="hfd" data-b="stuur">Versturen</button>`},
    kies:()=>{const s=c.s,l=L(),m=c.msg&&c.msg.k===s.k&&c.msg.m==='eigen'?c.msg:null;if(m&&l.eigen!==m.o){l.eigen=m.o;bewaar()}
      return `<div class="btijd"><i></i><b></b></div><h2>Welk antwoord is echt?</h2><p class="bt-zin">${zin(s.q)}</p>${s.opts.map(o=>`<button class="kn bt-o${l.o===o.id?' aan':''}" data-bo="${o.id}" ${o.id===l.eigen?'disabled':''}><i>${o.l}</i><span>${esc(o.t)}</span>${o.id===l.eigen?'<small>van jou</small>':''}</button>`).join('')}<p class="bt-wacht">${l.o?'Je kunt nog wisselen tot iedereen heeft gekozen.':''}</p>`},
    onthul:()=>{const l=feed();return l.length?l.map(x=>`<div class="bt-f ${x.k}"><b>${esc(x.h)}</b><span>${esc(x.t)}</span></div>`).join(''):scherm('Kijk naar de tv','Wie trapte waarin?')},
    eind:()=>{const s=c.s,me=c.wie,r=s.lijst.find(q=>q.id===me),l=L();if(!r||!eindKlaar())return scherm('Einduitslag','Kijk naar de tv.');
      const t=s.taak[me];
      if(t&&!s.geef[me]){const g=l.g||[],n=t.keuze?(l.soort==='licht'?2:l.soort?1:0):1,tel=i=>g.filter(x=>x===i).length;
        const kies=t.keuze?`<p>Wat geef je weg?</p><div class="bt-twee"><button class="kn${l.soort==='middel'?' aan':''}" data-bs="middel">1 middel shot</button><button class="kn${l.soort==='licht'?' aan':''}" data-bs="licht">2 lichte shots</button></div>`:'';
        return `<h2>${r.pl===1?'Gewonnen!':`Je bent ${plek(r.pl)}`}${t.keuze?'':' Deel 1 lichte shot uit'}</h2>${kies}${n?`<p>${n===2?'Tik op twee namen, of twee keer op dezelfde.':'Aan wie?'}</p>${s.pl.filter(p=>p.id!==me).map(p=>`<button class="kn bt-n${tel(p.id)?' aan':''}" data-bg="${p.id}" style="${kv(p.c)}">${band(p)}${esc(p.n)}${tel(p.id)>1?'<small>2 shots</small>':''}</button>`).join('')}<button class="hfd" data-b="geef" ${g.length===n?'':'disabled'}>Uitdelen</button>`:''}`}
      const d=drinkt(s,me),wacht=s.lijst.some(q=>s.taak[q.id]&&!s.geef[q.id]&&q.id!==me);
      return `<div class="bt-pl">${band(P(s,me))}<h2>Je bent ${plek(r.pl)}</h2></div>${d.n&&typeof shotKaart==='function'?shotKaart(s,me):d.n?`<div class="bt-shot"><span>Jij neemt</span><b>${d.t}</b><small>${esc(en(d.wrm))}</small></div>`:`<div class="bt-shot geen"><b>Geen shot</b><small>${wacht?'Nog even wachten: er wordt nog uitgedeeld':'Jij komt goed weg'}</small></div>`}${s.geef[me]?`<p class="bt-gaf">Je ${esc(gegeven(s,me))}.</p>`:''}<p class="bt-gaf">Je fopte ${r.fop} keer iemand en trapte er zelf ${r.erin} keer in.</p>`}};
  c.el.addEventListener('click',e=>{const s=c.s,b=e.target.closest('button');if(!s||s.g!=='dummy'||!b||b.disabled)return;const d=b.dataset,l=L();
    if(d.b==='stuur'){const ta=c.el.querySelector('textarea'),t=net_(ta?ta.value:'');if(!t)return;l.concept=t;l.txt=t;l.wacht=c.net.now();l.pas=0;l.echt='';bewaar();zend({txt:t});c.herteken()}
    else if(d.b==='pas'){l.pas=1;l.wacht=0;l.concept=l.txt||'';bewaar();c.herteken();c.el.querySelector('textarea')?.focus()}
    else if(d.bo){l.o=d.bo;l.ot=c.net.now();bewaar();zend({o:d.bo});c.herteken()}
    else if(d.bs){l.soort=d.bs;l.g=[];bewaar();c.herteken()}
    else if(d.bg){const n=s.taak[c.wie]?.keuze&&l.soort==='licht'?2:1,g=l.g||[],k=g.filter(x=>x===d.bg).length;l.g=n===1?(k?[]:[d.bg]):k===2?[]:g.length<2?[...g,d.bg]:k?g.filter(x=>x!==d.bg):[g[1],d.bg];bewaar();c.herteken()}
    else if(d.b==='geef'&&l.g?.length){b.disabled=true;zend({to:l.g,licht:l.soort==='licht'?1:0})}});
  c.el.addEventListener('input',e=>{const s=c.s;if(s&&s.g==='dummy'&&e.target.tagName==='TEXTAREA'){L().concept=e.target.value;bewaar()}});
  setInterval(()=>{const s=c.s,me=c.wie;if(!s||s.g!=='dummy'||!me||!P(s,me))return;const n=c.net.now(),l=L(),b=c.el.querySelector('.btijd i');
    if(b&&s.tot){const o=b.parentElement,q=Math.max(0,Math.ceil((s.tot-n)/1000)),op=s.tot-n<=BIJNA&&!(s.ph==='kies'&&l.o),t=op?(q?`Nog ${q} ${q===1?'seconde':'seconden'}`:'Tijd is op'):'';
      b.style.transform=`scaleX(${Math.max(0,Math.min(1,(s.tot-n)/(s.duur||TYP)))})`;if(op&&!o.classList.contains('op'))tril(200);o.classList.toggle('op',op);if(o.lastChild.textContent!==t)o.lastChild.textContent=t}
    if(s.ph==='typ'||s.ph==='kies'){const w=c.el.querySelector('.bt-wacht'),binnen=s.in.includes(me);
      if(w&&s.ph==='typ'){const mis=s.pl.filter(p=>!s.in.includes(p.id)&&p.id!==me).map(p=>p.n),t=!binnen?'':mis.length?`Wachten op ${en(mis)}`:'Iedereen is binnen';if(w.textContent!==t)w.textContent=t}
      if(s.ph==='typ'){const ta=c.el.querySelector('textarea');
        if(!binnen&&l.wacht&&n-l.wacht>2500){l.wacht=n;zend({txt:l.txt})}
        if(!binnen&&!l.wacht&&!l.auto&&ta&&n>=s.tot-300){const t=net_(ta.value);l.auto=1;if(t){l.txt=t;l.wacht=n;l.pas=0;bewaar();zend({txt:t});c.herteken()}}}
      else if(l.o&&!binnen&&n-(l.ot||0)>2500){l.ot=n;zend({o:l.o})}}
    if(s.ph==='onthul'){const k=feed().length;if(k!==(l.trap||0)){const meer=k>(l.trap||0);l.trap=k;c.herteken();if(meer)tril(120)}}
    if(s.ph==='eind'){const k=eindKlaar()?1:0;if(k!==(l.trap||0)){l.trap=k;c.herteken();tril(120)}}},250);
  return V}

/* =====================================================================
   BEDIENING (telefoon van de quizmaster)
   h = {v(tekst), net, later(ms)}
   ===================================================================== */
/* alles wat iemand zelf moet drinken bij elkaar: laatste, vaakst erin getrapt en gekregen van anderen */
const drinkt=(s,id)=>{const r={licht:0,middel:0,wrm:[]};if(s.kiezer?.includes(id)){r.licht++;r.wrm.push('laatste')}if(s.neem?.includes(id)){r.licht++;r.wrm.push('vaakst erin getrapt')}
  for(const [van,g] of Object.entries(s.geef||{})){const n=g.to.filter(i=>i===id).length;if(n){r[g.w]+=n;r.wrm.push(`${n>1?n+' ':''}van ${naam(s,van)}`)}}
  const w=(n,t)=>n?`${n} ${t} ${n>1?'shots':'shot'}`:'';r.t=[w(r.middel,'middel'),w(r.licht,'lichte')].filter(Boolean).join(' en ');r.n=r.licht+r.middel;return r};
/* wat iemand heeft uitgedeeld, in woorden: "geeft 2 lichte shots aan Ian en Cas" */
const gegeven=(s,id,b=x=>x)=>{const {to:g,w:soort}=s.geef[id],u=[...new Set(g)],N=i=>b(naam(s,i));
  return soort==='middel'?`geeft 1 middel shot aan ${N(g[0])}`:g.length===1?`geeft 1 lichte shot aan ${N(g[0])}`:u.length===1?`geeft 2 lichte shots aan ${N(u[0])}`:`geeft ${N(u[0])} en ${N(u[1])} elk 1 lichte shot`};
function baas(s,h){
  const mis=s.pl.filter(p=>!s.in.includes(p.id)).map(p=>p.n),inn=`<p>${s.in.length} van ${s.pl.length} binnen${mis.length&&s.in.length?'. Nog niet: '+esc(en(mis)):''}</p>`;
  switch(s.ph){
    case 'uitleg':return `<p class="bb-zeg">Zeg erbij: op tv komt een waargebeurd feit met een gat erin. Verzin op je telefoon een nepantwoord dat echt klinkt. Daarna kiest iedereen het echte antwoord. Twee punten als je goed kiest, één punt voor iedereen die in jouw stinkantwoord trapt. De laatste vraag telt dubbel.</p>`+h.v('Start vraag 1');
    case 'typ':return `<p>Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}. Lees de zin op tv hardop voor.</p>${inn}`+h.v('Niet langer wachten',0,1);
    case 'kies':return `<p>Lees de antwoorden op tv één voor één voor.</p>${inn}`+h.v('Niet langer wachten',0,1);
    case 'onthul':{const r=s.t0+s.einde-h.net.now();if(r>0){h.later(r+200);return '<p>De onthulling loopt op tv. Je hoeft niets te doen.</p><button class="klein" data-a="verder">Onthulling overslaan</button>'}
      return h.v(s.n>=s.max?'Toon de einduitslag':'Volgende vraag')}
    case 'eind':{const N=i=>esc(naam(s,i)),reg=[];
      for(const r of s.lijst)if(s.taak[r.id]&&!s.geef[r.id])reg.push(`<li class="nog"><b>${N(r.id)}</b> kiest nu op de telefoon: ${s.taak[r.id].n} ${s.taak[r.id].w}</li>`);
      for(const r of s.lijst){const d=drinkt(s,r.id);if(d.n)reg.push(`<li class="bdrk"><b>${N(r.id)}</b> neemt <b>${d.t}</b> (${esc(en(d.wrm))})</li>`)}
      return `<h2>Uitslag</h2><ol>${s.lijst.map(r=>`<li><b>${r.pl}. ${N(r.id)}</b></li>`).join('')}</ol>${reg.length?`<h2>Shots</h2><ol class="bb-shots">${reg.join('')}</ol>`:''}`+h.v('Terug naar het beginscherm')}}
  return ''}

return {motor,tv,tel,baas,isEcht,TYP,KIES}})();

/* ---------- Pubquiz ----------
   Eigen module van de pubquiz. Hoort achter core.js en views.js en gebruikt daaruit:
   esc, hex, uid, komma, en, band, VORM, vorm, Snd.
   Vier delen: QuizSpel (spelleider), QuizTV (tv), QuizTel (telefoon) en QuizBaas (bediening).
   Geluid: elk moment roept qzSnd('naam') aan. Zet window.QuizGeluid={naam(){...}} om een moment zelf te vullen. */
const QZ={BLOK:5,KAART:1700,KAARTDUB:2900,BLOKKAART:4200,
  ONT:{keus:900,goed:2800,punt:4000,stand:5300},          /* onthulling: ms na s.t0 */
  POD:{eerst:1400,stap:2300,win:3400,shots:3600},         /* podium: ms na s.t0 */
  STAND:1500,
  NAMEN:['Nieuws van 2026','Sport en rare feiten','Oud & nieuw en drank','Waar of niet waar'],
  GEEF:[{w:'1 middel shot of 2 lichte',keuze:true},{w:'1 lichte shot'}],
  WACHT:1300};                                            /* zo lang na de tijd wachten we nog op trage telefoons (ms) */
/* wat er is uitgedeeld, in woorden: {w:'middel'|'licht',to:[id,(id)]} */
const qzGeef=(g,nm)=>g.w==='middel'?`1 middel shot aan ${nm(g.to[0])}`:g.to.length<2?`1 lichte shot aan ${nm(g.to[0])}`:g.to[0]===g.to[1]?`2 lichte shots aan ${nm(g.to[0])}`:`1 lichte shot aan ${nm(g.to[0])} en ${nm(g.to[1])}`;
const qzLees=q=>Math.max(3200,Math.min(7000,2200+String(q.q).length*45))+(q.img||q.svg?1300:0);
const qzLaag=n=>n===2?800:500;                             /* bij twee antwoorden telt snelheid minder, anders loont gokken */
const qzVorm=(i,n)=>n===2?[1,0][i]:i;                     /* waar = blauwe ruit, niet waar = rode driehoek */
const qzPod=L=>{const t={},P=QZ.POD;let u=P.eerst;for(let i=L-1;i>=2;i--){t[i]=u;u+=P.stap}
  if(L>=2){t.duel=u;u+=P.win;t[0]=t[1]=u}else t[0]=u;t.win=u;t.shots=u+P.shots;return t};
const qzT=v=>esc(v).replace(/\S+-\S+/g,w=>w.length<15?`<nobr>${w}</nobr>`:w);   /* WK-finale en GL-PvdA niet afbreken */
const qzSec=ms=>(ms/1000).toFixed(ms<10000?2:1).replace('.',',');
const QZS={
  klaar(){Snd.t(700,.08,'triangle',.12)},
  blok(){[392,523,659].forEach((f,i)=>Snd.t(f,.5,'sawtooth',.07,i*.16));Snd.t(131,1.2,'sawtooth',.1)},
  kaart(){Snd.t(196,.35,'sawtooth',.09);Snd.t(392,.5,'triangle',.14,.08)},
  dubbel(){[523,659,784,1047,1319].forEach((f,i)=>Snd.t(f,.16,'square',.07,.25+i*.09))},
  lees(){Snd.t(330,.12,'triangle',.1)},
  open(){Snd.t(880,.18,'triangle',.2);Snd.t(1320,.25,'triangle',.14,.09)},
  tik(c){Snd.t(c<=3?660:440,.11,'square',.09)},
  binnen(){Snd.t(900,.05,'square',.06);Snd.t(1350,.07,'square',.05,.05)},
  dicht(){Snd.t(220,.5,'sawtooth',.14,0,110)},
  keus(){Snd.t(520,.07,'triangle',.1)},
  goed(){Snd.t(660,.14,'triangle',.25);Snd.t(990,.16,'triangle',.25,.13);Snd.t(1320,.4,'triangle',.22,.27)},
  punt(){Snd.t(1200,.06,'square',.06);Snd.t(1600,.1,'square',.06,.07)},
  stand(){Snd.ruis(.35,.12,2400)},
  roffel(d=3){for(let i=0;i<d*14;i++)Snd.t(150+(i%2)*14,.06,'triangle',.07+.1*i/(d*14),i/14)},
  pod(){Snd.t(392,.3,'triangle',.2);Snd.t(523,.5,'triangle',.2,.14)},
  win(){Snd.fan();[1047,1319,1568].forEach((f,i)=>Snd.t(f,1.2,'triangle',.12,.75+i*.03))},
  shot(){Snd.t(784,.1,'triangle',.16);Snd.t(1175,.2,'triangle',.16,.1)}};
const qzSnd=(n,...a)=>{try{const g=window.QuizGeluid;if(g&&typeof g[n]==='function')return g[n](...a);QZS[n]&&QZS[n](...a)}catch{}};
const qzHist=(h,max,dubs=[])=>`<div class="qz-hist">${[...Array(max)].map((_,i)=>`<i class="${({s:'s',g:'g',f:'f',n:'n',x:'x'})[(h||'')[i]]||''}${i%QZ.BLOK===0&&i?' gat':''}${dubs.includes(i+1)?' dub':''}"></i>`).join('')}</div>`;

/* ================= spelleider ================= */
function QuizSpel(c){
  const S=()=>c.s(),X=()=>c.x(),Q=()=>c.inhoud.quiz,nu=()=>c.net.now();
  const beter=(a,b)=>a.p!==b.p?a.p>b.p:a.g!==b.g?a.g>b.g:a.t<b.t;
  const lijst=()=>{const s=S(),x=X(),l=c.pids().map(id=>({id,p:s.tot_[id]||0,g:x.goed[id]||0,t:Math.round(x.tijd[id]||0)}));
    l.sort((a,b)=>beter(a,b)?-1:beter(b,a)?1:0);l.forEach(r=>r.pl=1+l.filter(q=>beter(q,r)).length);return l};
  const foto=()=>{const s=S(),x=X();return JSON.stringify({tot_:s.tot_,hist:s.hist,goed:x.goed,tijd:x.tijd,reeks:x.reeks,best:x.best,snelst:x.snelst})};
  const terug=f=>{const s=S(),x=X(),o=JSON.parse(f);s.tot_=o.tot_;s.hist=o.hist;Object.assign(x,{goed:o.goed,tijd:o.tijd,reeks:o.reeks,best:o.best,snelst:o.snelst})};
  const zwartNu=()=>{const s=S();return !!s.zwart&&s.b===s.nb-1};
  return {
    start(o){c.basis('quiz');const s=S(),x=X(),max=Math.min(o.max||99,Q().length),nb=Math.ceil(max/QZ.BLOK);
      Object.assign(s,{max,nb,zwart:o.zwart!==false&&nb>1,hist:{},
        twee:[...Array(nb)].map((_,i)=>i).filter(i=>Q()[i*QZ.BLOK].options.length===2),
        dubs:Q().slice(0,max).map((q,i)=>q.points===2?i+1:0).filter(Boolean),
        blokken:[...Array(nb)].map((_,i)=>({naam:Q()[i*QZ.BLOK].blok||(max===20&&QZ.NAMEN[i])||'',van:i*QZ.BLOK+1,tot:Math.min(max,(i+1)*QZ.BLOK),sec:Q()[i*QZ.BLOK].seconds||20}))});
      Object.assign(x,{goed:{},tijd:{},reeks:{},best:{},snelst:null,b0:null,vol:null});c.fase('uitleg')},
    vraag(){const s=S(),x=X(),q=Q()[s.n];s.n++;const b=Math.floor((s.n-1)/QZ.BLOK),eerste=(s.n-1)%QZ.BLOK===0,dub=q.points===2,sec=q.seconds||20;
      if(eerste||!x.b0){x.b0=lijst();x.vol=x.b0.map(r=>r.id)}
      const zw=!!s.zwart&&b===s.nb-1,pre=(eerste?QZ.BLOKKAART:0)+(dub?QZ.KAARTDUB:QZ.KAART),t=nu(),t0=t+pre+qzLees(q);
      x.q={a:q.a,points:q.points,weetje:q.weetje||''};x.a={};x.voor=x.na=null;
      c.fase('vraag',{q:q.q,opts:q.options,sec,dub,b,eerste,pic:!!(q.img||q.svg),fx:q.fx||'',ta:t,tq:t+pre,t0,vol:zw?x.vol:lijst().map(r=>r.id),
        goed:null,win:null,ant:null,tijd:null,snel:null,st:null,weetje:null,vervalt:false,slot:false},t0-t+sec*1000+QZ.WACHT)},
    in(pid,v){const s=S(),x=X();
      if(s.ph==='uitleg'&&v.klaar&&!s.in.includes(pid)){s.in.push(pid);c.sync()}
      else if(s.ph==='vraag'&&Number.isInteger(v.o)&&v.o>=0&&v.o<s.opts.length&&typeof v.t==='number'&&!s.in.includes(pid)){
        let d=v.t-s.t0;if(d<0&&d>-500)d=0;if(d<0||d>s.sec*1000+300||v.t>nu()+1500)return;
        x.a[pid]={o:v.o,d:Math.min(d,s.sec*1000)};s.in.push(pid);c.sync();if(s.in.length===c.pids().length)this.goed()}
      else if(s.ph==='eind'&&s.rol&&s.rol[pid]&&!s.in.includes(pid)){const r=s.rol[pid];
        const w=r.keuze?v.w:'licht',n=r.keuze&&w==='licht'?2:1;
        if(r.w&&(w==='licht'||w==='middel')&&Array.isArray(v.to)&&v.to.length===n&&v.to.every(i=>i!==pid&&c.pids().includes(i))){s.geef[pid]={w,to:v.to};s.in.push(pid);c.sync()}}},
    goed(){const s=S(),x=X(),g=s.opts.indexOf(x.q.a),keer=x.q.points===2?2:1,laag=qzLaag(s.opts.length),p={},tijd={},allen=s.in.length===c.pids().length;let snel=null;
      x.voor=foto();const voor=lijst();
      for(const id of c.pids()){const a=x.a[id],ok=!!a&&a.o===g;p[id]=ok?Math.round((1000-(1000-laag)*Math.min(1,a.d/(s.sec*1000)))*keer):0;if(a)tijd[id]=Math.round(a.d);
        if(ok){x.goed[id]=(x.goed[id]||0)+1;x.tijd[id]=(x.tijd[id]||0)+a.d;x.reeks[id]=(x.reeks[id]||0)+1;x.best[id]=Math.max(x.best[id]||0,x.reeks[id]);
          if(!snel||a.d<x.a[snel].d)snel=id;if(!x.snelst||a.d<x.snelst.d)x.snelst={id,d:Math.round(a.d),n:s.n}}
        else x.reeks[id]=0}
      for(const id of c.pids()){const a=x.a[id];s.hist[id]=(s.hist[id]||'').padEnd(s.n-1,'n').slice(0,s.n-1)+(id===snel?'s':p[id]?'g':a?'f':'n')}
      c.optel(p);const na=lijst();na.forEach(r=>r.was=voor.find(q=>q.id===r.id).pl);
      const pub={goed:g,ant:Object.fromEntries(Object.entries(x.a).map(([i,a])=>[i,a.o])),win:p,tijd,snel,reeks:{...x.reeks},st:zwartNu()?null:na,weetje:x.q.weetje,vervalt:false};
      x.na=JSON.stringify({f:foto(),pub});c.fase('goed',{...pub,allen,t0:nu()+250})},
    vervalt(ja){const s=S(),x=X();if(!x.voor||!x.na||!!s.vervalt===ja)return;
      if(ja){terug(x.voor);for(const id of c.pids())s.hist[id]=(s.hist[id]||'').padEnd(s.n-1,'n').slice(0,s.n-1)+'x';
        const l=lijst();l.forEach(r=>r.was=r.pl);Object.assign(s,{win:Object.fromEntries(c.pids().map(i=>[i,0])),snel:null,reeks:{...x.reeks},st:zwartNu()?null:l,vervalt:true})}
      else{const o=JSON.parse(x.na);terug(o.f);Object.assign(s,o.pub)}
      c.sync()},
    stand(){const s=S(),x=X(),l=lijst();l.forEach(r=>{const i=(x.b0||[]).findIndex(q=>q.id===r.id),v=i<0?null:x.b0[i];r.van=i<0?l.indexOf(r):i;r.was=v?v.pl:r.pl;r.bp=r.p-(v?v.p:0)});
      c.fase('stand',{st:l,t0:nu()+300,slot:!!s.zwart&&s.b===s.nb-2})},
    eind(){const s=S(),x=X();if(!x.goed)Object.assign(x,{goed:{},tijd:{},reeks:{},best:{}});const l=lijst(),rol={},laatst=Math.max(...l.map(r=>r.pl));
      l.forEach(r=>{if(r.p>0&&r.pl<=2&&r.pl<laatst)rol[r.id]={...QZ.GEEF[r.pl-1]};else if(r.pl===laatst&&laatst>1)rol[r.id]={kies:true}});
      const top=(o,min=1)=>{const e=Object.entries(o||{}).sort((a,b)=>b[1]-a[1])[0];return e&&e[1]>=min?{id:e[0],v:e[1]}:null};
      c.fase('eind',{lijst:l,t0:nu()+400,rol,geef:{},stats:{goed:top(x.goed),reeks:top(x.best,2),snelst:x.snelst||null,n:s.n}})},
    tik(t){const s=S();if(s.ph==='vraag'&&t>s.tot)this.goed()},
    verder(o){const s=S();
      if(s.ph==='uitleg'){if(o&&'zwart' in o){s.zwart=!!o.zwart&&s.nb>1;return c.sync()}this.vraag()}
      else if(s.ph==='vraag'){if(nu()>=s.t0)this.goed()}
      else if(s.ph==='goed'){if(o&&'vervalt' in o)return this.vervalt(!!o.vervalt);
        if(s.n>=s.max)this.eind();else if(s.n%QZ.BLOK===0)this.stand();else this.vraag()}
      else if(s.ph==='stand')this.vraag()}}}

/* ================= tv ================= */
function QuizTV(c){
  const {st,$,$$,net,kop}=c,S=()=>c.s,Q=()=>(c.inhoud&&c.inhoud.quiz&&c.inhoud.quiz[S().n-1])||{},sp=id=>S().pl.find(p=>p.id===id);
  let stap='',tel=-1,led=-1,klaar=0,was=[],sk='';
  const zet=v=>{if(v===stap)return false;stap=v;const r=$('.qz');if(r)r.dataset.stap=v;return true};
  const prog=()=>{const s=S();return `<div class="qz-prog">${[...Array(s.max)].map((_,i)=>`<i class="${i+1<s.n?'was':i+1===s.n?'nu':''}${i%QZ.BLOK===0&&i?' gat':''}${s.dubs.includes(i+1)?' dub':''}"></i>`).join('')}</div>`};
  const voet=()=>{const s=S();return `<div class="qz-voet">${s.pl.map(p=>`<div class="qz-p" data-p="${p.id}" style="${kv(p.c)}"><div class="qz-b">${band(p)}<i></i></div><div><b>${esc(p.n)}</b><em></em><small></small></div></div>`).join('')}<div class="qz-klok"><div class="qz-led">${'<i></i>'.repeat(10)}</div><b></b></div></div>`};
  const dubTekst=s=>s.dubs.length&&s.blokken.every(b=>s.dubs.filter(d=>d>=b.van&&d<=b.tot).join()===String(b.tot))?'De laatste vraag van elke sector telt dubbel':s.dubs.length?'Bij DUBBELE PUNTEN telt de vraag twee keer':'';
  const H={
    uitleg(){const s=S();if(s.kort)return kop('Volgende spel')+`<div class="vlak qz-uit kort"><h1>Pubquiz</h1><ol><li>Pak je telefoon erbij. We beginnen zo.</li></ol><aside></aside><div class="qz-klaar"><span>Tik op je telefoon als je er klaar voor bent</span>${s.pl.map(p=>`<div class="qz-p" data-p="${p.id}">${band(p)}<b>${esc(p.n)}</b></div>`).join('')}</div></div>`;const wk=typeof PUNT!=='undefined'?PUNT:[10,8,6,5,4],r=['De vraag staat op tv, je antwoord geef je op je telefoon','Je eerste tik telt, je kunt niet meer wisselen','Goed is 500 tot 1000 quizpunten, sneller is meer','Fout of te laat is nul',dubTekst(s),s.zwart?'In de laatste sector gaat de stand op zwart':'',`Je eindplaats levert ${wk.slice(0,-1).join(', ')} of ${wk[wk.length-1]} WK-punten op`].filter(Boolean);
      return kop('Volgende spel')+`<div class="vlak qz-uit"><h1>Pubquiz</h1><ol>${r.map((x,i)=>`<li style="animation-delay:${.3+i*.3}s">${esc(x)}</li>`).join('')}</ol>
      <aside>${s.blokken.map((b,i)=>`<div style="animation-delay:${.6+i*.25}s"><i>${i+1}</i><span>${esc(b.naam||'Sector '+(i+1))}<small>${b.tot-b.van+1} vragen, ${b.sec} seconden per vraag${s.twee&&s.twee.includes(i)?', snelheid telt minder':''}</small></span></div>`).join('')}
      <p><b>Shots na afloop</b>1e geeft 1 middel shot of 2 lichte weg, 2e geeft 1 lichte. De laatste neemt 1 lichte.</p></aside>
      <div class="qz-klaar"><span>Tik op je telefoon als je er klaar voor bent</span>${s.pl.map(p=>`<div class="qz-p" data-p="${p.id}">${band(p)}<b>${esc(p.n)}</b></div>`).join('')}</div></div>`},
    vraag(){const s=S(),q=Q(),n=s.opts.length,b=s.blokken[s.b]||{},pic=s.pic&&(q.img||q.svg);
      return kop('Pubquiz',`Sector ${s.b+1}${b.naam?': '+b.naam:''}`)+`<div class="vlak qz${pic?' pic':''}${n===2?' n2':''}${s.ph==='goed'?' ont':''}" data-stap="">${prog()}
      <div class="qz-bk"><small>Sector ${s.b+1} van ${s.nb}</small><h1>${esc(b.naam||'Sector '+(s.b+1))}</h1><p>${b.tot-b.van+1} vragen · ${b.sec} seconden per vraag${s.dubs.includes(b.tot)?' · de laatste telt dubbel':''}${s.zwart&&s.b===s.nb-1?' · de stand is op zwart':''}</p></div>
      <div class="qz-vk${s.dub?' dub':''}"><small>Vraag</small><b>${s.n}</b>${s.dub?'<em>Dubbele punten</em>':`<span>van ${s.max}</span>`}</div>
      <div class="qz-hoofd"><div class="qz-nr">Vraag ${s.n} van ${s.max}${s.dub?'<em>Dubbele punten</em>':''}</div><h2>${qzT(s.q)}</h2></div>
      ${pic?`<figure class="qz-fig ${esc(s.fx)}">${q.svg||`<img src="${esc(q.img)}" alt="" style="transform-origin:${esc(q.fxp||'50% 50%')}">`}</figure>`:''}
      <div class="qz-opts">${s.opts.map((o,i)=>`<div class="qz-o" data-i="${i}" style="--q:${VORM[qzVorm(i,n)][0]};--d:${i}">${vorm(qzVorm(i,n))}<span>${qzT(o)}</span><div class="qz-wie"></div></div>`).join('')}</div>
      <div class="qz-weetje"></div>${voet()}</div>`},
    stand(){const s=S(),b=s.blokken[s.b]||{},vlg=s.blokken[s.b+1];
      return kop('Pubquiz',`Tussenstand na sector ${s.b+1}`)+`<div class="vlak qz-st"><h1>Tussenstand</h1><p class="qz-sub">na sector ${s.b+1}${b.naam?': '+esc(b.naam):''}</p>
      <div class="qz-toren" style="height:${s.st.length*124}px">${s.st.map((r,i)=>{const p=sp(r.id);return `<div class="qz-rij" data-p="${r.id}" data-van="${r.van}" data-naar="${i}" style="${kv(p.c)};--y:${r.van}"><i>${r.was}</i>${band(p)}<b>${esc(p.n)}</b>${qzHist(s.hist[r.id],s.n,s.dubs)}<u>+${r.bp}<small>deze sector</small></u><strong>${r.p-r.bp}</strong><em></em></div>`}).join('')}</div>
      <p class="qz-slot">${s.slot?`<b>Laatste sector${vlg&&vlg.naam?': '+esc(vlg.naam):''}.</b> Vanaf nu gaat de stand op zwart.`:vlg?`Hierna: sector ${s.b+2}${vlg.naam?', '+esc(vlg.naam):''}`:''}</p></div>`},
    eind(){const s=S(),L=s.lijst,pod=[1,0,2].filter(i=>L[i]),R=Object.keys(s.rol||{}),St=s.stats||{};
      const blok=i=>{const r=L[i],p=sp(r.id);return `<div class="qz-trap t${i}" data-e="${i}" style="${kv(p.c)}">${band(p)}<b>${esc(p.n)}</b><span>${r.p}<small>quizpunten</small></span><div><i>${r.pl}</i></div></div>`};
      const rij=i=>{const r=L[i],p=sp(r.id);return `<div class="qz-rest" data-e="${i}" style="${kv(p.c)}"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.p}</span></div>`};
      const stat=[St.goed&&`<div><small>Meeste goed</small><b>${esc(sp(St.goed.id).n)}</b>${St.goed.v} van ${St.n}</div>`,St.snelst&&`<div><small>Snelste antwoord</small><b>${esc(sp(St.snelst.id).n)}</b>${qzSec(St.snelst.d)} s</div>`,St.reeks&&`<div><small>Langste reeks</small><b>${esc(sp(St.reeks.id).n)}</b>${St.reeks.v} op rij</div>`].filter(Boolean).join('');
      return kop('Pubquiz','Einduitslag')+`<div class="vlak qz-eind"><div class="qz-podium">${pod.map(blok).join('')}<div class="qz-duel">${L.length>1?`${band(sp(L[0].id))}<b>Wie wint de pubquiz?</b>${band(sp(L[1].id))}`:''}</div></div>
      <div class="qz-zij">${L.slice(3).map((_,i)=>rij(i+3)).join('')}<div class="qz-stat">${stat}</div>
      <div class="qz-shots">${R.length?'<h2>Shots</h2>':''}${L.filter(r=>s.rol[r.id]).map(r=>`<p data-r="${r.id}"></p>`).join('')}<small>De stand zie je zo in de race</small></div></div></div>`}};
  H.goed=H.vraag;
  /* voet van het vraagscherm: wie is binnen, punten en plekken */
  const vulVoet=()=>{const s=S(),t=s.ph==='goed'?net.now()-s.t0:-1,pt=t>=QZ.ONT.punt,stn=t>=QZ.ONT.stand&&s.st,vlg=stn?s.st.map(r=>r.id):s.vol||s.pl.map(p=>p.id);
    s.pl.forEach(p=>{const o=$(`.qz-voet [data-p="${p.id}"]`);if(!o)return;const em=o.querySelector('em'),sm=o.querySelector('small'),pk=o.querySelector('.qz-b i');o.style.setProperty('--x',Math.max(0,vlg.indexOf(p.id)));
      if(s.ph==='vraag'){const j=s.in.includes(p.id);o.classList.toggle('ja',j);em.textContent=j?'binnen':''}
      else{const w=(s.win&&s.win[p.id])||0,geen=!s.ant||s.ant[p.id]==null,r=stn&&s.st.find(q=>q.id===p.id);o.classList.add('ja');
        o.classList.toggle('plus',pt&&w>0);o.classList.toggle('nul',pt&&!w);o.classList.toggle('snel',pt&&s.snel===p.id);
        em.textContent=pt?(s.vervalt?'telt niet':w?'+'+w:geen?'te laat':'fout'):geen?'te laat':'binnen';pk.textContent=r?r.pl:'';
        sm.innerHTML=r?`${r.p}${s.n<2?'':r.was>r.pl?` <u class="op">▲${r.was-r.pl}</u>`:r.was<r.pl?` <u class="neer">▼${r.pl-r.was}</u>`:''}`:pt&&s.tijd&&s.tijd[p.id]!=null&&w?qzSec(s.tijd[p.id])+' s':''}})};
  const vulShots=()=>{const s=S();if(!s.rol)return;for(const id in s.rol){const o=$(`.qz-shots [data-r="${id}"]`);if(!o)continue;const r=s.rol[id],nb=i=>`<b>${esc(sp(i).n)}</b>`,g=s.geef[id];
      const h=r.w?(g?`${nb(id)} geeft ${qzGeef(g,nb)}`:`${nb(id)} deelt ${r.w} uit`):`${nb(id)} is laatste en neemt 1 lichte shot`;
      const kl=(g||r.kies)?'ja':'';if(o.innerHTML!==h){o.innerHTML=h;if(kl&&o.className!==kl&&net.now()-s.t0>qzPod(s.lijst.length).shots)qzSnd('shot')}o.className=kl}};
  return {
    html(){stap='';tel=-1;led=-1;klaar=0;was=[];const s=S();sk=s.k;return (H[s.ph]||H.uitleg)()},
    bij(){const s=S();
      if(s.ph==='uitleg'){$$('.qz-klaar [data-p]').forEach(o=>o.classList.toggle('ja',s.in.includes(o.dataset.p)));if(s.in.length>klaar)qzSnd('klaar');klaar=s.in.length;
        const z=$('.qz-uit ol');if(z){const li=[...z.children].find(x=>/op zwart/.test(x.textContent));if(li)li.hidden=!s.zwart}}
      if(s.ph==='vraag'){if(s.in.length>was.length&&stap==='open')qzSnd('binnen');was=[...s.in];vulVoet()}
      if(s.ph==='goed'){vulVoet();const r=$('.qz');if(r){r.classList.toggle('vervalt',!!s.vervalt);const w=$('.qz-weetje');if(w&&r.classList.contains('s4'))w.textContent=s.vervalt?'Deze vraag telt niet mee':s.weetje||''}}
      if(s.ph==='eind')vulShots()},
    lus(n){const s=S(),r=$('.qz');
      if(s.ph==='vraag'&&r){const einde=s.t0+s.sec*1000,v=n<s.tq-(s.dub?QZ.KAARTDUB:QZ.KAART)?'blok':n<s.tq?'kaart':n<s.t0?'lees':n<einde?'open':'dicht';
        if(zet(v)){if(v==='blok')qzSnd('blok');if(v==='kaart'){qzSnd('kaart');if(s.dub)qzSnd('dubbel')}if(v==='lees')qzSnd('lees');if(v==='open')qzSnd('open');if(v==='dicht')qzSnd('dicht');vulVoet()}
        const rest=v==='open'?einde-n:v==='dicht'?0:s.sec*1000,cc=Math.ceil(rest/1000),ll=Math.ceil(10*rest/(s.sec*1000)),kb=$('.qz-klok b');
        if(cc!==tel&&kb){tel=cc;kb.textContent=cc;const k=$('.qz-klok');k.classList.toggle('krap',v==='open'&&cc<=5);if(v==='open'&&cc<=5&&cc>0){qzSnd('tik',cc);kb.style.animation='none';kb.offsetWidth;kb.style.animation=''}}
        if(ll!==led){led=ll;$$('.qz-led i').forEach((o,i)=>o.classList.toggle('uit',i>=ll))}
        const f=v==='open'?Math.min(1,Math.max(0,(n-s.t0)/(s.sec*1000))):v==='dicht'?1:0,fig=$('.qz-fig');
        if(fig){if(s.fx==='zoom'){const im=fig.querySelector('img,svg'),z=Q().zoom||7;if(im)im.style.transform=`scale(${(1+(z-1)*Math.pow(1-f,1.7)).toFixed(3)})`}
          if(s.fx==='teken')fig.querySelectorAll('.teken').forEach(p=>p.style.strokeDashoffset=Math.max(0,1-f/.8).toFixed(4))}}
      if(s.ph==='goed'&&r){const t=n-s.t0,O=QZ.ONT,nu=t>=O.stand?4:t>=O.punt?3:t>=O.goed?2:t>=O.keus?1:0,had=+(r.dataset.s||-1);
        if(nu>had){r.dataset.s=nu;if(had<0){r.dataset.stap='dicht';const kb=$('.qz-klok b');if(kb)kb.textContent='0';$$('.qz-led i').forEach(o=>o.classList.add('uit'));
            const b=document.createElement('div');b.className='qz-tijd';b.textContent=s.allen?'Iedereen is binnen':'Tijd!';r.append(b);const fig=$('.qz-fig');if(fig){fig.classList.add('klaar');const im=fig.querySelector('img,svg');if(im&&s.fx==='zoom')im.style.transform='scale(1)';fig.querySelectorAll('.teken').forEach(p=>p.style.strokeDashoffset=0)}}
          for(let i=Math.max(1,had+1);i<=nu;i++){r.classList.add('s'+i);const vers=i===nu&&t<[0,O.keus,O.goed,O.punt,O.stand][i]+600;
            if(i===1){s.pl.forEach(p=>{const a=s.ant[p.id];if(a==null)return;const w=$(`.qz-o[data-i="${a}"] .qz-wie`);if(w){const d=document.createElement('div');d.dataset.p=p.id;d.style.animationDelay=(vers?w.parentNode.parentNode.querySelectorAll('.qz-wie>div').length*.13:0)+'s';d.innerHTML=band(p);w.append(d)}});vers&&qzSnd('keus')}
            if(i===2){$$('.qz-o').forEach(o=>o.classList.add(+o.dataset.i===s.goed?'goed':'mis'));vers&&qzSnd('goed')}
            if(i===3){if(s.snel){const d=$(`.qz-wie [data-p="${s.snel}"]`);d&&d.classList.add('snel')}vers&&qzSnd('punt')}
            if(i===4){const w=$('.qz-weetje');if(w)w.textContent=s.vervalt?'Deze vraag telt niet mee':s.weetje||'';vers&&s.st&&qzSnd('stand')}}
          vulVoet()}}
      if(s.ph==='stand'){const o=$('.qz-st');if(o&&!o.classList.contains('na')&&n-s.t0>=QZ.STAND){o.classList.add('na');const top=s.st[0]?s.st[0].p:0;if(n-s.t0<QZ.STAND+600)qzSnd('stand');
          $$('.qz-rij').forEach(e=>{const r=s.st.find(q=>q.id===e.dataset.p);e.style.setProperty('--y',e.dataset.naar);e.querySelector('i').textContent=r.pl;e.querySelector('strong').textContent=r.p;e.querySelector('em').textContent=r.pl===1?'leider':'-'+(top-r.p);e.classList.toggle('op',s.b>0&&r.was>r.pl);e.classList.toggle('neer',s.b>0&&r.was<r.pl)})}}
      if(s.ph==='eind'){const o=$('.qz-eind');if(!o)return;const t=n-(s.t0||0),T=qzPod(s.lijst.length),vers=u=>t<u+600;
        $$('.qz-eind [data-e]').forEach(e=>{const i=+e.dataset.e;if(t>=T[i]&&!e.classList.contains('op')){e.classList.add('op');if(i>1&&vers(T[i]))qzSnd('pod')}});
        if(T.duel!=null&&t>=T.duel&&!o.classList.contains('e-duel')){o.classList.add('e-duel');if(vers(T.duel))qzSnd('roffel',QZ.POD.win/1000)}
        if(t>=T.win&&!o.classList.contains('e-win')){o.classList.add('e-win');if(vers(T.win)){qzSnd('win');const k=document.createElement('div');k.className='qz-conf';const kl=s.pl.map(p=>hex(p.c));
            k.innerHTML=[...Array(70)].map((_,i)=>`<i style="left:${(Math.random()*100).toFixed(1)}%;background:${kl[i%kl.length]};animation-delay:${(Math.random()*1.6).toFixed(2)}s;animation-duration:${(2.6+Math.random()*2.2).toFixed(2)}s;--r:${Math.round(Math.random()*720-360)}deg"></i>`).join('');o.append(k);setTimeout(()=>k.remove(),7000)}}
        if(t>=T.shots&&!o.classList.contains('e-shots')){o.classList.add('e-shots');vulShots()}}}}}

/* ================= telefoon ================= */
function QuizTel(c){
  const {root,tm,net}=c;let s=null,sleutel='',wek=0,doel=[],soort='';
  const wie=()=>c.wie,ik=()=>s.pl.find(p=>p.id===wie()),nm=id=>(s.pl.find(p=>p.id===id)||{}).n||'?';
  const zet=(key,html)=>{if(key===sleutel&&tm.querySelector('.qzt'))return;sleutel=key;tm.innerHTML=`<div class="qzt">${html}</div>`};
  const strip=(tot=99)=>qzHist(((s.hist&&s.hist[wie()])||'').slice(0,tot),s.max,s.dubs||[]);
  const tegel=(i,extra='')=>{const n=s.opts.length;return `<div class="qzt-keus" style="--q:${VORM[qzVorm(i,n)][0]}">${vorm(qzVorm(i,n))}<span>${esc(s.opts[i])}</span></div>${extra}`};
  const nr=()=>`<div class="qzt-nr">Vraag ${s.n} van ${s.max}${s.dub?'<em>Dubbele punten</em>':''}</div>`;
  const F={
    uitleg(){const j=s.in.includes(wie())||!!c.lok[s.k];zet('u'+s.k+j,`<div class="mid">${band(ik())}<h2>Pubquiz</h2><p>${j?'Je staat klaar. Kijk op de tv voor de uitleg.':'Straks tik je hier op het goede antwoord. Je eerste tik telt.'}</p></div>${j?'':'<button class="hfd" data-qk>Ik ben er klaar voor</button>'}`)},
    vraag(n,na){const mijn=c.lok[s.k],al=(mijn&&mijn.o!=null)||s.in.includes(wie()),einde=s.t0+s.sec*1000;
      if(n<s.t0){na(s.t0);return zet(s.k+'lees',nr()+`<div class="mid"><h2>${qzT(s.q)}</h2><p>De antwoorden komen eraan</p></div>`+strip())}
      if(al)return zet(s.k+'al'+s.in.length,nr()+`<div class="mid">${mijn&&mijn.o!=null?tegel(mijn.o):''}<h2>Antwoord binnen</h2><p>${mijn&&mijn.t?'Na '+qzSec(Math.max(0,mijn.t-s.t0))+' seconden. ':''}${s.in.length} van ${s.pl.length} binnen.</p></div>`+strip());
      if(n>=einde+300)return zet(s.k+'laat',nr()+`<div class="mid"><h2>Te laat</h2><p>De tijd is om.</p></div>`+strip());
      na(einde+300);zet(s.k+'open',nr()+`<p class="qzt-vr">${qzT(s.q)}</p><div class="qzt-tijd"><i style="animation-duration:${Math.max(0,einde-n)}ms;--van:${Math.max(0,Math.min(1,(einde-n)/(s.sec*1000))).toFixed(3)}"></i></div><div class="qzt-q n${s.opts.length}">${s.opts.map((o,i)=>`<button data-qa="${i}" style="--q:${VORM[qzVorm(i,s.opts.length)][0]}">${vorm(qzVorm(i,s.opts.length))}<span>${qzT(o)}</span></button>`).join('')}</div>`)},
    goed(n,na){const a=s.ant?s.ant[wie()]:null,tG=s.t0+QZ.ONT.goed+250,tS=s.t0+QZ.ONT.stand+300;
      if(n<tG){na(tG);return zet(s.k+'sp',nr()+`<div class="mid">${a!=null?tegel(a):''}<h2>${a!=null?'Spannend':'Geen antwoord'}</h2><p>Kijk op de tv</p></div>`+strip(s.n-1))}
      const ok=a===s.goed,w=s.win[wie()]||0,r=s.st&&s.st.find(q=>q.id===wie()),laat=n>=tS;if(!laat)na(tS);let pos='';
      if(laat&&r){const top=s.st[0],voor=s.st[s.st.indexOf(r)-1];pos=`<p class="qzt-pos">Je staat <b>${r.pl}e</b>${r.pl===1?(s.st[1]?`, ${r.p-s.st[1].p} punten voor op ${esc(nm(s.st[1].id))}`:''):voor?`, ${voor.p-r.p} punten achter ${esc(nm(voor.id))}`:''}</p>`}
      else if(laat&&!s.st&&s.zwart)pos='<p class="qzt-pos">De stand is op zwart</p>';
      const soort=s.vervalt?'geen':a==null?'geen':ok?'goed':'fout';
      zet(s.k+'r'+soort+w+laat+s.snel,`<div class="qzt-res ${soort}">${s.vervalt?'<h2>Telt niet mee</h2><p>Deze vraag is vervallen.</p>':a==null?`<h2>Geen antwoord</h2><p>Het was: ${esc(s.opts[s.goed])}</p>`:ok?`<h2>Goed</h2><strong>+${w}</strong>${s.snel===wie()?'<em>Snelste antwoord</em>':''}<p>${s.tijd&&s.tijd[wie()]!=null?qzSec(s.tijd[wie()])+' seconden':''}${(s.reeks&&s.reeks[wie()]>1)?' · '+s.reeks[wie()]+' op rij':''}</p>`:`<h2>Fout</h2><p>Het was: ${esc(s.opts[s.goed])}</p>`}${pos}</div>`+strip())},
    stand(n,na){const t=s.t0+QZ.STAND+1400,r=s.st.find(q=>q.id===wie());if(n<t||!r){na(t);return zet(s.k+'w',`<div class="mid">${band(ik())}<h2>Tussenstand</h2><p>Kijk op de tv</p></div>`+strip())}
      zet(s.k+'s',`<div class="mid">${band(ik())}<h2>Je staat ${r.pl}e</h2><p>${r.p} quizpunten${s.b?`, waarvan ${r.bp} in deze sector`:''}</p>${s.slot?'<p>Vanaf nu gaat de stand op zwart.</p>':''}</div>`+strip())},
    eind(n,na){const L=s.lijst,i=L.findIndex(q=>q.id===wie()),T=qzPod(L.length),t0=s.t0||0,tI=t0+(T[i]||0)+900,tR=t0+T.shots+300,r=L[i],rol=s.rol&&s.rol[wie()];
      if(!r||n<tI){na(tI);return zet(s.k+'w',`<div class="mid">${band(ik())}<h2>Einduitslag</h2><p>Kijk op de tv</p></div>`+strip())}
      const kopje=`<h2>Je bent ${r.pl}e in de pubquiz</h2><p>${r.p} quizpunten. De stand in het WK zie je straks in de race op tv.</p>`;
      /* shots die een ander aan jou geeft */
      const w1=(g,i)=>g.w==='middel'?'1 middel shot':g.to[0]===i&&g.to[1]===i?'2 lichte shots':'1 lichte shot',mij=Object.entries(s.geef||{}).filter(([,g])=>g.to.includes(wie())).map(([i,g])=>`<p class="qzt-pos">Van ${esc(nm(i))} krijg je <b>${w1(g,wie())}</b></p>`).join(''),mk=mij.length;
      if(!rol||n<tR){if(rol)na(tR);return zet(s.k+'e'+(rol?0:mk),`<div class="mid">${band(ik())}${kopje}${rol?'':shotKaart(s,wie())}</div>`+strip())}
      if(!rol.w)return zet(s.k+'c'+mk,`<div class="mid">${band(ik())}<h2>Je bent ${r.pl}e in de pubquiz</h2>${shotKaart(s,wie())}<p>De stand in het WK zie je straks in de race op tv.</p></div>`);
      const g=s.geef[wie()]||(c.lok[s.k]&&c.lok[s.k].to?{w:c.lok[s.k].w,to:c.lok[s.k].to}:null);
      if(g)return zet(s.k+'g'+mk,`<div class="mid">${band(ik())}<h2>Uitgedeeld</h2><p>${esc(qzGeef(g,nm))}</p>${shotKaart(s,wie())}</div>`);
      if(rol.keuze&&!soort)return zet(s.k+'w?',`${kopje}<h2>Wat deel je uit?</h2><button class="hfd" data-qw="middel">1 middel shot</button><button class="hfd" data-qw="licht">2 lichte shots</button>`);
      const w=rol.keuze?soort:'licht',max=rol.keuze&&w==='licht'?2:1,tel=i=>doel.filter(d=>d===i).length;
      zet(s.k+'k'+w+doel.join(),`<h2>${max===2?'Voor wie zijn de 2 lichte shots?':`Voor wie is de ${w==='middel'?'middel':'lichte'} shot?`}</h2><p>${max===2?'Tik twee keer. Het mag twee keer dezelfde zijn.':'Tik op een naam.'}</p><div class="qzt-namen">${s.pl.filter(p=>p.id!==wie()).map(p=>`<button class="kn ${tel(p.id)?'aan':''}" data-qg="${p.id}" style="${kv(p.c)}">${band(p)}${esc(p.n)}${tel(p.id)&&max===2?`<u class="qzt-tel">${tel(p.id)}×</u>`:''}</button>`).join('')}</div><button class="hfd" data-qz="geef" ${doel.length===max?'':'disabled'}>Uitdelen</button>${rol.keuze?'<button class="qzt-terug" data-qz="terug">Toch iets anders kiezen</button>':''}`)}};
  const teken=ns=>{if(ns)s=ns;clearTimeout(wek);if(!s||s.g!=='quiz'||!wie()||!ik())return;const n=net.now(),na=t=>{if(t>n)wek=setTimeout(()=>teken(),Math.min(t-n+20,6e5))};(F[s.ph]||F.uitleg)(n,na)};
  root.addEventListener('pointerdown',e=>{if(!s||s.g!=='quiz'||s.ph!=='vraag')return;const b=e.target.closest('[data-qa]');if(!b||c.lok[s.k]!=null||s.in.includes(wie()))return;
    const t=net.now();if(t<s.t0-500||t>s.t0+s.sec*1000+300)return;c.stuur({o:+b.dataset.qa,t});teken()});
  root.addEventListener('click',e=>{if(!s||s.g!=='quiz')return;const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
    if('qk' in d){c.stuur({klaar:1});teken()}
    else if(d.qw){soort=d.qw;doel=[];teken()}
    else if(d.qg){const max=soort==='licht'?2:1;doel=max===1?[d.qg]:doel.length>=max?[d.qg]:[...doel,d.qg];teken()}
    else if(d.qz==='geef'&&doel.length){c.stuur({w:soort||'licht',to:doel});teken()}
    else if(d.qz==='terug'){soort='';doel=[];teken()}});
  net.on('s',v=>{let n;try{n=typeof v==='string'?JSON.parse(v):null}catch{}if(!n)return;if(!s||n.k!==s.k){doel=[];soort=''}s=n;if(s.g==='quiz')teken();else clearTimeout(wek)});
  return {teken}}

/* ================= bediening =================
   Eén ding per scherm: groot wat er nu gebeurt, en precies één grote knop, of geen knop als het vanzelf gaat. */
function QuizBaas(s,h){const n=h.net.now(),nm=id=>(s.pl.find(p=>p.id===id)||{}).n||'?',mist=()=>s.pl.filter(p=>!s.in.includes(p.id)).map(p=>p.n),
    wacht=(kop,sub)=>`<div class="qzb"><b>${kop}</b><span>${sub}</span></div>`,binnen=(w,al)=>s.in.length>=s.pl.length?al:`${s.in.length} van ${s.pl.length} ${w}. Nog niet: ${esc(en(mist()))}`,
    nr=`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`;
  switch(s.ph){
    case 'uitleg':return wacht('Leg het spel uit',binnen('zijn klaar','Iedereen is klaar'))+h.v('Start de quiz');
    case 'vraag':{if(n<s.t0){h.straks(s.t0-n+30);return wacht(nr,'Lees de vraag voor. De antwoorden komen vanzelf.')+`<p class="qzb-q">${esc(s.q)}</p>`}
      return wacht(nr,binnen('zijn binnen','Iedereen is binnen'))+`<p class="qzb-q">${esc(s.q)}</p><p>Je hoeft niets te doen. De tijd stopt vanzelf.</p>`}
    case 'goed':{const klaar=s.t0+QZ.ONT.stand+400;if(n<klaar){h.straks(klaar-n+30);return wacht(nr,'Kijk op de tv, het antwoord komt.')}
      return wacht(esc(s.opts[s.goed]),s.vervalt?'Deze vraag telt niet mee':'Goed: '+esc(en(s.pl.filter(p=>s.ant[p.id]===s.goed).map(p=>p.n))||'niemand'))+(s.weetje?`<p class="qzb-q">${esc(s.weetje)}</p>`:'')
        +h.v(s.n>=s.max?'Toon de einduitslag':s.n%QZ.BLOK===0?'Toon de tussenstand':'Volgende vraag')+`<button class="klein" data-a="verder" data-o='{"vervalt":${!s.vervalt}}'>${s.vervalt?'Vraag toch laten tellen':'Deze vraag telt niet mee'}</button>`}
    case 'stand':{const klaar=s.t0+QZ.STAND+1200;if(n<klaar){h.straks(klaar-n+30);return wacht('Tussenstand','Kijk op de tv.')}return wacht('Tussenstand',`${esc(nm(s.st[0].id))} staat eerste`)+h.v(`Start sector ${s.b+2} van ${s.nb}`)}
    case 'eind':{const T=qzPod(s.lijst.length),klaar=(s.t0||0)+T.win+600;if(n<klaar){h.straks(klaar-n+30);return wacht('Einduitslag','Kijk op de tv, de winnaar komt eraan.')}
      const sh=s.lijst.filter(r=>s.rol&&s.rol[r.id]).map(r=>{const o=s.rol[r.id],g=s.geef[r.id];return `<li>${esc(nm(r.id))} ${o.w?(g?'geeft '+esc(qzGeef(g,nm)):'kiest nog'):'neemt 1 lichte shot'}</li>`}).join('');
      return `<h2>Uitslag</h2><ol class="qzb-l">${s.lijst.map(r=>`<li><i>${r.pl}</i>${esc(nm(r.id))}</li>`).join('')}</ol>${sh?`<div><b>Shots</b><ul class="qzb-s">${sh}</ul></div>`:''}`+h.v('Terug naar het beginscherm')}}
  return null}

/* ===== Jeopardy voor de telefoonspellen =====
   Losse module: raakt de andere spellen niet aan en gebruikt eigen paden in de kamer.
     j/s   openbare stand            j/x   geheim (antwoord voor de bediening, inzetten, druktijden)
     j/in/<speler>  wat een telefoon instuurt     j/cmd  opdrachten van de bediening
     j/eng  welk tv-scherm de baas is             j/zeg  alleen in de proefversie: wat een computerspeler "zegt"
   Leest mee op s (spelers en kleuren) en aan (wie verbonden is) van de andere spellen.
   Gebruikt uit core.js: hex licht esc uid norm parse komma PL0. Uit views.js: band Snd en. */

const JT={eerst:10000,open:12000,heropen:8000,beurt:10000,solo:15000,venster:400,typ:20000,slotq:45000,vroeg:1000,lamp:800};
const jKey=(x,y)=>x+'-'+y;
const jGetal=n=>(n<0?'−':'')+String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+$)/g,'.');
const jPlus=n=>(n<0?'−':'+')+jGetal(Math.abs(n));
const jPlek=(sc,ids)=>{const l=ids.map(id=>({id,p:sc[id]||0})).sort((a,b)=>b.p-a.p);l.forEach(r=>r.pl=1+l.filter(q=>q.p>r.p).length);return l};
const jOver=s=>s.vals.reduce((n,k,x)=>n+k.filter((_,y)=>!(jKey(x,y) in s.used)).length,0);
const JREGELS=s=>[
  'Wie aan de beurt is, kiest een vak. Na het voorlezen heeft die speler 10 seconden als enige de knop',
  'Daarna mag iedereen drukken, zodra de rode lampen uitgaan. Te vroeg drukken blokkeert je knop',
  'Antwoord hardop. Goed: bedrag erbij en jij kiest. Fout: bedrag eraf en de rest mag drukken',
  s.schat?'Schatvraag (eeuw, jaartal, procent of aantal): iedereen typt tegelijk een getal. Ernaast zitten kost niets':'Eén vak is de dubbele vraag: alleen de kiezer speelt, voor het dubbele bedrag',
  s.slot?'Bord leeg of 20 minuten voorbij? Dan volgt de slotvraag met eigen inzet':'Bord leeg of 20 minuten voorbij? Wie dan het hoogste bedrag heeft, wint'];
const JMARGE=s=>['<b>Hoe precies moet het?</b>','Dat staat steeds in de vraag',...(s.schat?['<b>Dubbele vraag</b>','Alleen de kiezer speelt, voor het dubbele bedrag']:[]),'<b>Na afloop</b>','Je eindplaats levert '+(s.wk?.length?s.wk.slice(0,-1).join(', ')+' of '+s.wk[s.wk.length-1]:'')+' WK-punten op'];
/* schatvraag: het veld estimate {answer, margin} uit programma.json, en anders gelezen uit de tekst "getal (goed van laag tot en met hoog)" */
const jNum=t=>parseFloat(String(t).replace(',','.'));
const jSchat=q=>{if(q.double)return null;const e=q.estimate;if(e&&Number.isFinite(+e.answer)){const m=+e.margin||0,r=v=>Math.round(v*1000)/1000;return {doel:+e.answer,min:r(+e.answer-m),max:r(+e.answer+m)}}
  const m=/^\s*(\d+(?:[.,]\d+)?)\s*(?:\(|$)/.exec(q.a);if(!m)return null;const r=/goed van (\d+(?:[.,]\d+)?) tot en met (\d+(?:[.,]\d+)?)/.exec(q.a),d=jNum(m[1]);return r?{doel:d,min:jNum(r[1]),max:jNum(r[2])}:{doel:d,min:d,max:d}};
const jKomma=g=>String(g).replace('.',',');
const jNaast=d=>d===0?'precies goed':jKomma(Math.round(d*10)/10)+' ernaast';
const JSHOTS='De winnaar geeft 1 middel shot of 2 lichte weg, de nummer 2 geeft 1 lichte. De laatste neemt 1 lichte shot.';

/* ---------- spelleider: draait op het tv-scherm ---------- */
function JeoMotor(net,bord){
  const ik=uid();let actief=false,s=null,x=null,klaar=0,inn={},pl=PL0.map(([id,n,c])=>({id,n,c}));const gezien=new Set(),laatst={},er=new Set();
  const pids=()=>s.pl.map(p=>p.id);
  /* wie een telefoon aan heeft (gehad); op spelers zonder telefoon wordt niet gewacht */
  const mee=()=>{const l=pids().filter(p=>er.has(p));return l.length?l:pids()};
  const binnen=()=>mee().every(p=>s.in.includes(p));
  const sync=()=>{net.set('j/s',JSON.stringify(s));net.set('j/x',JSON.stringify(x))};
  const fase=extra=>{Object.assign(s,extra,{k:uid(),in:[]});sync()};
  const sleutel=()=>jKey(s.cur.x,s.cur.y),waarde=()=>s.cur.v*(s.cur.dub?2:1);
  const bewaar=()=>{x.vorige=JSON.stringify(s)};
  const A={
    start(o={}){if(s&&!['uit','eind'].includes(s.ph))return;s={g:'jeo',ph:'uitleg',k:uid(),in:[],pl,schat:o.schat!==false,slot:!!bord.final,titel:bord.title||'Jeopardy',cats:bord.categories.map(k=>k.name),vals:bord.categories.map(k=>k.clues.map(q=>+q.value)),
        used:{},sc:Object.fromEntries(pl.map(p=>[p.id,0])),kz:null,begin:net.now(),cur:null,shots:bord.shots||JSHOTS,wk:bord.points||[5,4,3,2,1]};x={};sync()},
    /* startprocedure: vijf lampen aan, op een willekeurig moment uit; de snelste kiest het eerste vak */
    test(){if(!['uitleg','testuit'].includes(s.ph))return;x.bz={};x.vs={};const t=net.now()+1800;fase({ph:'test',tl:t,t0:Math.round(t+5*JT.lamp+700+Math.random()*2300),vs:[],res:null})},
    bord(){if(!(['uitleg','testuit','bord'].includes(s.ph)||s.ph==='vraag'&&['antw','bonusuit'].includes(s.st)))return;if(!jOver(s))return A.slot();if(!s.kz)s.kz=pids()[0];fase({ph:'bord',cur:null,st:null,wie:null,a:null,fout:null})},
    vak(o){if(s.ph!=='bord')return;const X=+o.x,Y=+o.y,q=bord.categories[X]?.clues[Y];if(!q||jKey(X,Y) in s.used)return;
      x.h={q:q.q,a:q.a};x.bz={};x.bz0=0;x.sch=s.schat?jSchat(q):null;x.gok={};const cur={x:X,y:Y,v:+q.value,dub:!!q.double,schat:!!x.sch,cat:s.cats[X],q:q.q,img:q.img||'',bonus:!!(x.sch&&q.bonus)};s.bo=null;s.voor=null;s.kies=false;s.vrij=false;x.bo=q.bonus||null;
      fase(cur.dub?{ph:'dub',cur}:{ph:'vraag',st:'lees',cur,uitg:[],wie:null,gaps:[],a:null,win:null,fout:null,gok:null})},
    /* schatvraag: iedereen typt tegelijk een getal */
    typ(){if(s.ph!=='vraag'||s.st!=='lees'||!s.cur.schat)return;x.gok={};const t=net.now()+300;fase({st:'typ',t0:t,tot:t+JT.typ})},
    toon(){if(s.ph==='dub')fase({ph:'vraag',st:'solo',wie:s.kz,uitg:[],gaps:[],a:null,win:null,fout:null,tb:net.now()+JT.solo})},
    /* na het voorlezen heeft wie het vak koos eerst 10 seconden als enige de knop (s.voor); daarna is hij van iedereen */
    open(){if(s.ph!=='vraag'||s.cur.schat||!['lees','om'].includes(s.st))return;const eerst=s.st==='lees'&&pids().includes(s.kz)&&!s.uitg.includes(s.kz);x.bz={};x.bz0=0;const t=net.now()+300;fase({st:'open',voor:eerst?s.kz:null,kies:false,vrij:false,t0:t,tot:t+(eerst?JT.eerst:JT.open),gedrukt:false,wie:null,fout:null})},
    rest(){if(s.ph!=='vraag'||s.st!=='open'||!s.voor||x.bz0)return;x.bz={};const t=net.now()+1600;fase({voor:null,vrij:true,t0:t,tot:t+JT.open,gedrukt:false})},
    /* de bediening wijst zelf iemand aan: voor een lege telefoon, of als jullie toch op tafel slaan */
    geef(o){if(s.ph==='vraag'&&['lees','open','om'].includes(s.st)&&pids().includes(o.p)&&!s.uitg.includes(o.p))fase({st:'beurt',wie:o.p,kies:s.voor===o.p,voor:null,vrij:false,gaps:[],tb:net.now()+JT.beurt,gedrukt:false,fout:null})},
    /* bonusvraag na een schatvraag: wie het dichtst zat mag raden, het antwoord staat tot het oordeel alleen in het geheime deel */
    bonus(){if(s.ph!=='vraag'||s.st!=='antw'||!s.gok||!s.cur.bonus||s.bo||s.gok[0].g==null)return;const d=s.gok[0].d,b=x.bo;x.h={q:b.q,a:b.a};
      fase({st:'bonus',bo:{q:b.q,ids:s.gok.filter(r=>r.g!=null&&Math.abs(r.d-d)<1e-6).map(r=>r.id),shot:(b.shots?.count||1)+' '+(b.shots?.level||'middel')+' shot'+((b.shots?.count||1)>1?'s':''),win:null},fout:null})},
    goed(o={}){
      if(s.ph==='vraag'&&s.st==='bonus'){const p=o.p||s.bo.ids[0];if(!s.bo.ids.includes(p))return;bewaar();return fase({st:'bonusuit',bo:{...s.bo,win:p,a:x.h.a}})}
      if(s.ph==='vraag'&&['beurt','solo'].includes(s.st)){bewaar();const w=waarde();s.sc[s.wie]+=w;s.used[sleutel()]=s.wie;s.kz=s.wie;fase({st:'antw',a:x.h.a,win:s.wie,dlt:w,fout:null})}
      else if(s.ph==='slotuit'&&s.r&&s.r.ok==null){bewaar();const n=x.inz[s.r.id]||0;s.sc[s.r.id]+=n;s.slotok[s.r.id]=1;fase({r:{...s.r,ok:true,inz:n}})}},
    fout(){
      if(s.ph==='vraag'&&s.st==='bonus'){bewaar();return fase({st:'bonusuit',bo:{...s.bo,win:null,a:x.h.a}})}
      if(s.ph==='vraag'&&['beurt','solo'].includes(s.st)){bewaar();const w=waarde(),p=s.wie;s.sc[p]-=w;const uitg=[...s.uitg,p],f={id:p,v:w,t:net.now()};
        if(s.st==='solo'){s.used[sleutel()]='';fase({st:'antw',a:x.h.a,win:null,fout:f,uitg,wie:null})}
        else if(mee().every(p=>uitg.includes(p)))fase({st:'om',alle:true,uitg,fout:f,wie:null})
        else{x.bz={};x.bz0=0;const t=net.now()+1600;fase({st:'open',voor:null,vrij:false,uitg,fout:f,wie:null,t0:t,tot:t+JT.heropen,gedrukt:false})}}
      else if(s.ph==='slotuit'&&s.r&&s.r.ok==null){bewaar();const n=x.inz[s.r.id]||0;s.sc[s.r.id]-=n;fase({r:{...s.r,ok:false,inz:n}})}},
    antw(){if(s.ph==='vraag'&&s.st==='typ')return onthul();if(s.ph==='vraag'&&!['antw','bonus','bonusuit'].includes(s.st)){bewaar();if(!(sleutel() in s.used))s.used[sleutel()]='';fase({st:'antw',voor:null,a:x.h.a,win:null,wie:null,fout:null})}},
    slot(){if(!bord.final)return A.eind();if(['slotcat','slotq','slotuit','eind'].includes(s.ph))return;x.inz={};x.txt={};s.slotok={};s.max=Object.fromEntries(pids().map(p=>[p,Math.max(200,s.sc[p])]));fase({ph:'slotcat',cur:null,st:null,cat:bord.final.category})},
    slotq(){if(s.ph!=='slotcat')return;pids().forEach(p=>{if(!(p in x.inz))x.inz[p]=0});x.h={q:bord.final.q,a:bord.final.a};const t=net.now()+2500;fase({ph:'slotq',q:bord.final.q,t0:t,tot:t+JT.slotq})},
    slotdicht(){if(s.ph!=='slotq')return;fase({ph:'slotuit',vol:(l=>{const m=l.filter(p=>x.inz[p]>0||x.txt[p]);return m.length?m:l})(jPlek(s.sc,pids()).reverse().map(r=>r.id)),i:-1,r:null,a:null})},
    verder(){if(s.ph!=='slotuit'||(s.r&&s.r.ok==null))return;const i=s.i+1;
      if(i<s.vol.length){const id=s.vol[i],txt=x.txt[id]||'';if(txt)fase({i,r:{id,txt,ok:null}});else{bewaar();const n=x.inz[id]||0;s.sc[id]-=n;fase({i,r:{id,txt,ok:false,inz:n}})}}else if(!s.a)fase({i,r:null,a:x.h.a});else A.eind()},
    /* gelijk bedrag: wie de slotvraag goed had, gaat voor; daarna delen ze de plek */
    eind(){const ok=s.slotok||{},l=jPlek(s.sc,pids()).sort((a,b)=>b.p-a.p||(ok[b.id]||0)-(ok[a.id]||0));l.forEach(r=>{r.pl=1+l.filter(q=>q.p>r.p||q.p===r.p&&(ok[q.id]||0)>(ok[r.id]||0)).length;r.bes=l.some(q=>q.id!==r.id&&q.p===r.p&&(ok[q.id]||0)!==(ok[r.id]||0))});fase({ph:'eind',cur:null,lijst:l})},
    uit(){x={};fase({ph:'uit'})},
    undo(){if(!x.vorige)return;const o=JSON.parse(x.vorige);x.vorige=null;x.bz={};x.bz0=0;s={...o,pl:s.pl,k:uid(),in:[]};
      if(s.ph==='vraag'&&s.st==='open'){s.t0=net.now()+500;s.tot=s.t0+(s.voor?JT.eerst:JT.heropen);s.gedrukt=false}if(s.st==='beurt'||s.st==='solo')s.tb=net.now()+JT.beurt;if(s.st==='typ')s.st='lees';sync()},
    corr(o){if(o.p in s.sc){s.sc[o.p]+=Math.round(+o.d||0);sync()}},
    kiezer(o){if(pids().includes(o.p)){s.kz=o.p;if(['uitleg','test','testuit'].includes(s.ph))s.kzv=true;sync()}}};
  function onthul(){bewaar();const c=x.sch,v=s.cur.v,rij=pids().map(id=>{const g=x.gok[id];return g?{id,g:g.g,d:Math.abs(g.g-c.doel),ok:g.g>=c.min&&g.g<=c.max,t:g.t}:{id,g:null,d:null,ok:false,t:0}}).sort((a,b)=>(a.d??1e12)-(b.d??1e12)||a.t-b.t);
    rij.forEach(r=>{if(r.ok)s.sc[r.id]+=v;delete r.t});const top=rij[0].g!=null?rij[0].id:null;if(top)s.kz=top;s.used[sleutel()]=top&&rij[0].ok?top:'';fase({st:'antw',a:s.cur.bonus?x.h.a.split(/\.\s/)[0]:x.h.a,win:null,wie:null,fout:null,gok:rij,dlt:v,tr:net.now()+500+rij.length*450})}
  function doe(c){const f=A[c.a];if(!f||!s)return;if(c.a!=='start'&&s.ph==='uit')return;if(c.k&&c.k!==s.k)return;f(c.o||{})}
  function invoer(pid,v){er.add(pid);
    if(s.ph==='test'){if(pid in x.bz||x.vs[pid])return;const d=typeof v.buzz==='number'?v.buzz-s.t0:-1;if(d<0){x.vs[pid]=1;s.vs.push(pid)}else x.bz[pid]=Math.round(d);s.in.push(pid);sync();return}
    if(s.ph==='bord'){if(Array.isArray(v.vak)&&pid===s.kz)A.vak({x:v.vak[0],y:v.vak[1]});return}
    if(s.ph==='vraag'&&s.st==='open'&&typeof v.buzz==='number'&&(!s.voor||s.voor===pid)&&!s.uitg.includes(pid)&&!(pid in x.bz)){const nu=net.now();let t=v.buzz;if(t<s.t0||t>nu+50)t=nu;x.bz[pid]=t;if(!x.bz0){x.bz0=nu;s.gedrukt=true}s.in.push(pid);sync();return}
    if(s.ph==='vraag'&&s.st==='typ'&&v.gok!=null){const g=jNum(v.gok);if(!Number.isFinite(g)||g<0||g>99999)return;x.gok[pid]={g,t:net.now()};x.gokT=net.now();if(!s.in.includes(pid))s.in.push(pid);sync();return}
    if(s.ph==='slotcat'&&Number.isFinite(v.inzet)){x.inz[pid]=Math.max(0,Math.min(s.max[pid],Math.round(v.inzet)));if(!s.in.includes(pid))s.in.push(pid);sync();return}
    if(s.ph==='slotq'&&typeof v.txt==='string'){x.txt[pid]=v.txt.trim().slice(0,60);if(!s.in.includes(pid))s.in.push(pid);sync()}}
  function tik(nu){
    if(s.ph==='test'){if((binnen()&&nu>s.t0+500)||nu>s.t0+4000){const res=pids().map(id=>({id,d:x.bz[id]??null,vs:!!x.vs[id]})).sort((a,b)=>(a.d??1e9)-(b.d??1e9));
        const w=res[0].d!=null?res[0].id:pids()[Math.floor(Math.random()*pids().length)];if(!s.kzv)s.kz=w;fase({ph:'testuit',res,loting:res[0].d==null})}}
    else if(s.ph==='vraag'&&s.st==='typ'){if(nu>=s.tot||(s.in.length&&binnen()&&nu>=x.gokT+600))onthul()}
    else if(s.ph==='vraag'&&s.st==='open'){
      if(x.bz0&&nu>=x.bz0+(s.voor?150:JT.venster)){const l=Object.entries(x.bz).sort((a,b)=>a[1]-b[1]),[wie,t]=l[0];fase({st:'beurt',wie,kies:!!s.voor,voor:null,vrij:false,gaps:l.slice(1).map(([id,u])=>({id,d:Math.round(u-t)})),tb:nu+JT.beurt,gedrukt:false,fout:null})}
      /* halve seconde speling: een druk op de valreep is dan nog onderweg */
      else if(!x.bz0&&s.voor){if(nu>=s.tot+500)A.rest()}
      else if(!x.bz0&&nu>=s.tot)fase({st:'om',alle:false,wie:null})}
    else if(s.ph==='slotq'&&nu>=s.tot)A.slotdicht()}
  function verwerk(){if(!actief||klaar<2||!s||s.ph==='uit')return;for(const pid of pids()){const v=parse(inn[pid]);if(v&&v.k===s.k&&v.id!==laatst[pid]){laatst[pid]=v.id;invoer(pid,v.v||{})}}}
  net.on('aan',v=>Object.keys(v||{}).forEach(p=>er.add(p)));
  net.on('j/eng',v=>{actief=v===ik});net.set('j/eng',ik);
  net.on('s',v=>{const b=parse(v);if(!b?.pl)return;pl=b.pl;if(s&&JSON.stringify(s.pl)!==JSON.stringify(pl)){s.pl=pl;if(actief&&klaar>=2)sync()}});
  const geladen=()=>{if(++klaar<2)return;if(!s)s={g:'jeo',ph:'uit',k:uid(),in:[],pl};x=x||{};if(s.ph==='uit')s.pl=pl;sync()};
  let l1,l2;l1=net.on('j/s',v=>{if(klaar<2&&!l1?.d){s=parse(v);if(l1)l1.d=1;geladen()}});l2=net.on('j/x',v=>{if(klaar<2&&!l2?.d){x=parse(v);if(l2)l2.d=1;geladen()}});
  net.on('j/cmd',v=>{if(!v||!actief||klaar<2)return;for(const k of Object.keys(v).sort()){if(gezien.has(k))continue;gezien.add(k);const c=parse(v[k]);net.weg('j/cmd/'+k);if(c&&net.now()-(c.t||0)<15000)doe(c)}});
  net.on('j/in',v=>{inn=v||{};verwerk()});
  const iv=setInterval(()=>{if(actief&&klaar>=2&&s&&s.ph!=='uit')tik(net.now())},50);
  return {stop(){clearInterval(iv)},doe,get s(){return s},get x(){return x}}}

/* ---------- geluid: eenvoudige tonen via Snd uit views.js; de geluidsspecialist mag ze vervangen ---------- */
const JSnd={
  vak(){Snd.t(520,.09,'square',.1);Snd.t(780,.16,'square',.1,.09)},
  lamp(){Snd.t(392,.22,'square',.1)},
  open(){Snd.t(880,.5,'square',.14)},
  druk(){Snd.t(1250,.09,'square',.16);Snd.t(1250,.09,'square',.16,.12)},
  goed(){Snd.t(660,.14,'triangle',.25);Snd.t(990,.14,'triangle',.25,.13);Snd.t(1320,.4,'triangle',.25,.26)},
  fout(){Snd.t(196,.5,'sawtooth',.22,0,120)},
  om(){Snd.t(330,.25,'square',.12);Snd.t(262,.5,'square',.12,.25)},
  dubbel(){[392,523,659,784,1047].forEach((f,i)=>Snd.t(f,i===4?.9:.14,'sawtooth',.14,i*.12))},
  tik(){Snd.t(900,.05,'square',.05)},
  tel(){Snd.t(440,.12,'square',.08)},
  slot(){[262,330,392,523].forEach((f,i)=>Snd.t(f,.5,'triangle',.2,i*.3))}};
Object.keys(JSnd).forEach(n=>{const f=JSnd[n];JSnd[n]=(...a)=>{const g=window.JeoGeluid;return g&&g[n]?g[n](...a):f(...a)}});

/* ---------- tv-scherm: eigen laag boven het gewone tv-beeld ---------- */
function JeoTV(el,net,{fotos={}}={}){
  const w=el.querySelector('.tvw')||el,st=document.createElement('div');st.className='st jst';st.hidden=true;
  st.innerHTML='<header class="kop"><b>Jeopardy</b><span></span><i></i></header><aside class="jt"></aside><main class="jm"></main><div class="balk" hidden></div>';w.append(st);
  const kopS=st.querySelector('.kop span'),jt=st.querySelector('.jt'),jm=st.querySelector('.jm'),balk=st.querySelector('.balk');
  const $=q=>jm.querySelector(q),$$=q=>[...jm.querySelectorAll(q)];
  const past=()=>{const f=Math.min(w.clientWidth/1920,w.clientHeight/1080)||.01;st.style.transform=`translate(${(w.clientWidth-1920*f)/2}px,${(w.clientHeight-1080*f)/2}px) scale(${f})`};new ResizeObserver(past).observe(w);past();
  let s=null,o=null,scene='',stand='',aan={},toon={},lampN=-1,tel=-1,stop=false,plS='',netGespeeld='';
  const P=id=>s.pl.find(p=>p.id===id),naam=id=>P(id)?.n||'?';
  const foto=p=>p?(fotos[p]||p):'';
  const lampen=(cls='')=>`<div class="jlamp ${cls}">${'<i></i>'.repeat(5)}</div>`;
  const rij5=()=>`<div class="jrij5">${s.pl.map(p=>`<div data-r="${p.id}" style="${kv(p.c)}">${band(p)}<b>${esc(p.n)}</b><small></small></div>`).join('')}</div>`;
  /* toren links: de tussenstand binnen Jeopardy, zoals de standentoren van een uitzending */
  const toren=()=>{const key=JSON.stringify(s.pl);if(key!==plS){plS=key;jt.innerHTML='<h3>Tussenstand<small></small></h3>'+s.pl.map(p=>`<div class="jr" data-p="${p.id}" style="${kv(p.c)}"><i></i>${band(p)}<b>${esc(p.n)}</b><span></span><em></em></div>`).join('');toon={}}
    const l=jPlek(s.sc||{},s.pl.map(p=>p.id));l.forEach((r,i)=>{const e=jt.querySelector(`[data-p="${r.id}"]`);if(!e)return;e.style.transform=`translateY(${i*112}px)`;e.querySelector('i').textContent=r.pl;
      const uit=s.ph==='vraag'&&s.st!=='antw'&&(s.uitg||[]).includes(r.id),nu=s.ph==='vraag'&&s.wie===r.id&&['beurt','solo'].includes(s.st),kz=s.kz===r.id&&['bord','dub','testuit'].includes(s.ph),vr=s.ph==='vraag'&&s.st==='open'&&s.voor;
      e.classList.toggle('uit',uit);e.classList.toggle('nu',nu||vr===r.id);e.classList.toggle('sl',!!vr&&vr!==r.id);e.classList.toggle('kz',kz);const bin=s.ph==='vraag'&&s.st==='typ'&&s.in.includes(r.id);e.classList.toggle('bin',bin);e.querySelector('em').textContent=uit?'fout':nu?'antwoordt':vr?(vr===r.id?'mag eerst':'op slot'):kz?'kiest':bin?'binnen':''});
    const n=s.vals?jOver(s):0;jt.querySelector('h3 small').textContent=s.ph.startsWith('slot')?'slotvraag':n===1?'nog 1 vak':`nog ${n} vakken`};
  const V={
    uitleg:()=>`<div class="jv juitleg"><h1>Jeopardy</h1><ol>${JREGELS(s).map((r,i)=>`<li style="animation-delay:${.3+i*.3}s">${esc(r)}</li>`).join('')}</ol><aside>${JMARGE(s).map(r=>`<div>${r}</div>`).join('')}</aside></div>`,
    test:()=>`<div class="jv jtest"><h1>Startprocedure</h1><p class="jsub">Druk op je telefoon zodra de lampen uitgaan. De snelste kiest het eerste vak.</p>${lampen('jgroot')}${rij5()}</div>`,
    testuit:()=>`<div class="jv jtest"><h1>${esc(naam(s.kz))} kiest het eerste vak</h1><p class="jsub">${s.kzv?'Wie laatste staat in het klassement, mag beginnen. Hieronder de reactietijden.':s.loting?'Niemand was op tijd, dus het lot besliste':'De snelste na het doven van de lampen mag beginnen'}</p><div class="jres">${s.res.map((r,i)=>{const p=P(r.id);return `<div class="${r.d==null?'mis':''}" style="${kv(p.c)};animation-delay:${i*.25}s"><i>${r.d==null?'✕':i+1}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.vs?'valse start':r.d==null?'niet gedrukt':komma(r.d,3)+' s'}</span></div>`}).join('')}</div></div>`,
    bord:()=>{const net_=o&&o.ph==='vraag'&&o.cur?jKey(o.cur.x,o.cur.y):'';return `<div class="jv jbord"><div class="jgrid" style="--n:${s.cats.length}">${s.cats.map(c=>`<h2>${esc(c)}</h2>`).join('')}${s.vals[0].map((_,y)=>s.cats.map((_,x)=>{const k=jKey(x,y),u=k in s.used,p=u&&s.used[k]?P(s.used[k]):null;
      return `<div class="jvak ${u?'op':''} ${k===net_?'net':''}" data-v="${k}" style="${p?`${kv(p.c)};`:''}animation-delay:${o&&o.ph==='vraag'?0:(x*.06+y*.09)}s"><b>${s.vals[x][y]}</b>${p?band(p):''}</div>`}).join('')).join('')}</div><p class="jwie"></p></div>`},
    dub:()=>{const p=P(s.kz);return `<div class="jv jdub" style="${kv(p.c)}"><small>${esc(s.cur.cat)} voor ${s.cur.v}</small><h1>Dubbele vraag</h1><div class="jdw">${band(p)}<div><b>Alleen ${esc(p.n)} speelt</b><span>Goed is ${jPlus(s.cur.v*2)}, fout is ${jPlus(-s.cur.v*2)}</span></div></div></div>`},
    vraag:()=>`<div class="jv jvraag ${s.cur.img?'metfoto':''}"><div class="jqk"><b>${esc(s.cur.cat)}</b><span>${s.cur.dub?s.cur.v*2:s.cur.v}</span>${s.cur.dub?'<em>Dubbele vraag</em>':s.cur.schat?'<em class="jsch">Schatvraag</em>':''}</div>${s.cur.img?`<img class="jfoto" src="${esc(foto(s.cur.img))}" alt="">`:''}<div class="jq"><p class="${s.cur.q.length>95?'lang':''}">${esc(s.cur.q)}</p><div class="jgok"></div></div><div class="jstat"></div></div>`,
    slotcat:()=>`<div class="jv jslot"><small>Slotvraag</small><h1>${esc(s.cat)}</h1><p class="jsub">Zet in op je telefoon. Je mag alles inzetten wat je hebt, en altijd minstens 200.</p>${rij5()}</div>`,
    slotq:()=>`<div class="jv jvraag"><div class="jqk"><b>Slotvraag</b><span>${esc(s.cat)}</span></div><div class="jq"><p class="${s.q.length>95?'lang':''}">${esc(s.q)}</p></div><div class="jstat"><span class="jtel"></span><span>Typ je antwoord op je telefoon</span></div>${rij5()}</div>`,
    slotuit:()=>`<div class="jv jsuit"><div class="jqk"><b>Slotvraag</b><span>${esc(s.cat)}</span></div><div class="jkaart"></div></div>`,
    eind:()=>`<div class="jv jeind"><div class="tab pod">${s.lijst.map((r,i)=>{const p=P(r.id);return `<div style="${kv(p.c)};animation-delay:${(s.lijst.length-i)*.7}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${jGetal(r.p)}<small>${r.bes?'gelijk, beslist door de slotvraag':'in Jeopardy'}</small></span></div>`}).join('')}</div><p class="shots">${esc(s.shots||JSHOTS)}</p></div>`};
  const kaart=()=>{const e=$('.jkaart');if(!e)return;
    if(s.a){e.innerHTML=`<div class="jantw"><small>Het goede antwoord</small><b>${esc(s.a)}</b></div>`;return}
    if(!s.r){e.innerHTML='<h1>De antwoorden zijn binnen</h1><p class="jsub">We beginnen bij wie nu laatste staat</p>';return}
    const p=P(s.r.id);e.innerHTML=`<div class="jspeler" style="${kv(p.c)}">${band(p)}<div><b>${esc(p.n)}</b>${s.r.txt?`<small>antwoordde</small><q>${esc(s.r.txt)}</q>`:'<small>vulde geen antwoord in</small>'}</div></div>${s.r.ok==null?'':`<div class="jstempel ${s.r.ok?'goed':'fout'}"><b>${s.r.ok?'Goed':'Fout'}</b><span>inzet ${jGetal(s.r.inz)}, dus ${jPlus(s.r.ok?s.r.inz:-s.r.inz)}</span></div>`}`};
  /* de 10 seconden van wie het vak koos: een brede balk in teamkleur die leegloopt */
  const eerst=(p,t)=>`<div class="jeerst" style="${kv(p.c)}">${band(p)}<div><b>${esc(p.n)}</b><small>${t}</small></div><span class="jtel">10</span><div class="jeb"><i></i></div></div>`;
  const status=()=>{const e=$('.jstat');if(!e||s.ph!=='vraag')return;const p=s.wie&&P(s.wie);
    e.className='jstat j-'+({bonus:'beurt',bonusuit:'antw'}[s.st]||s.st)+(s.st==='open'&&s.voor||s.st==='lees'&&!s.cur.schat&&s.kz?' j-eerst':'')+(s.st==='open'&&s.voor?' loopt':'');lampN=-1;tel=-1;const sch=s.cur.schat&&s.st==='antw'&&s.gok;$('.jv').classList.toggle('jonthul',!!sch);const bon=s.st==='bonus'||s.st==='bonusuit',vq=$('.jq p');if(vq){vq.textContent=bon?s.bo.q:s.cur.q;vq.className=vq.textContent.length>95?'lang':''}
    if($('.jgok'))$('.jgok').innerHTML=sch?s.gok.map((r,i)=>{const q=P(r.id);return `<div class="${r.ok?'ok':''}" style="${kv(q.c)};animation-delay:${(s.gok.length-1-i)*.45}s">${band(q)}<b>${esc(q.n)}</b><span>${r.g==null?'niets':jKomma(r.g)}</span><small>${r.g==null?'':jNaast(r.d)}</small><u>${r.ok?jPlus(s.dlt):''}</u></div>`}).join(''):'';
    const top=sch&&s.gok[0].g!=null?P(s.gok[0].id):null,nGoed=sch?s.gok.filter(r=>r.ok).length:0,wacht=sch?`style="animation-delay:${s.gok.length*.45}s"`:'';
    const bw=bon&&P(s.bo.win||s.bo.ids[0]);
    e.innerHTML=s.st==='bonus'?`<div class="jbeurt" style="${kv(bw.c)}">${band(bw)}<div><b>${esc(en(s.bo.ids.map(naam)))}</b><small>${s.bo.ids.length>1?`zaten het dichtst. De eerste die het goed roept, geeft ${s.bo.shot} weg`:`zat het dichtst en mag raden. Goed? Dan geef je ${s.bo.shot} weg`}</small></div></div>`
      :s.st==='bonusuit'?`<div class="jantw"><small>Antwoord</small><b class="${s.bo.a.length>38?'lang':''}">${esc(s.bo.a)}</b></div>${s.bo.win?`<div class="jwin" style="${kv(bw.c)}">${band(bw)}<span><b>${esc(bw.n)}</b>geeft ${s.bo.shot} weg</span></div>`:'<div class="jwin geen"><span>Niet geraden, geen shot</span></div>'}`
      :s.st==='lees'&&s.cur.schat?'<b class="jdruk jblauw">Schatvraag</b><span>Zo meteen typt iedereen een getal op zijn telefoon. Ernaast zitten kost niets.</span>'
      :s.st==='typ'?'<b class="jdruk nu">Typ!</b><span>Typ je getal op je telefoon en zet het vast</span><span class="jtel"></span>'
      :sch?`<div class="jantw" ${wacht}><small>Antwoord</small><b class="${s.a.length>38?'lang':''}">${esc(s.a)}</b></div>${top?`<div class="jwin" style="${kv(top.c)};animation-delay:${s.gok.length*.45}s">${band(top)}<span><b>${nGoed?nGoed+' keer '+jPlus(s.dlt):'Niemand goed'}</b>${esc(top.n)} zat het dichtst en kiest</span></div>`:'<div class="jwin geen"><span>Niemand vulde iets in</span></div>'}`
      :s.st==='lees'&&P(s.kz)?eerst(P(s.kz),'mag zo meteen als eerste drukken')
      :s.st==='lees'?`${lampen('aan')}<span>Knoppen dicht. Druk pas als de lampen uitgaan.</span>`
      :s.st==='open'&&s.voor?eerst(P(s.voor),'mag nu als enige drukken')
      :s.st==='open'?`${lampen()}<b class="jdruk">Druk!</b>${s.vrij?'<span>Nu mag iedereen</span>':''}<span class="jtel"></span>`
      :s.st==='beurt'||s.st==='solo'?`<div class="jbeurt" style="${kv(p.c)}">${band(p)}<div><b>${esc(p.n)}</b><small>${s.st==='solo'?'speelt alleen, voor '+jGetal(s.cur.v*2):s.kies?'koos dit vak en antwoordt':'was de snelste en antwoordt'}</small></div>${s.gaps?.length?`<ul>${s.gaps.map(g=>`<li><b>${esc(naam(g.id))}</b> +${komma(g.d,2)}</li>`).join('')}</ul>`:''}<span class="jtel"></span></div>`
      :s.st==='om'?`<b class="jdruk om">${s.alle?'Iedereen fout':'Tijd!'}</b><span>${s.alle?'Niemand krijgt het bedrag':'Niemand drukte op tijd'}</span>`
      :`<div class="jantw"><small>Antwoord</small><b class="${s.a.length>38?'lang':''}">${esc(s.a)}</b></div>${s.win?`<div class="jwin" style="${kv(P(s.win).c)}">${band(P(s.win))}<b>${jPlus(s.dlt)}</b><span>${esc(naam(s.win))} kiest het volgende vak</span></div>`:'<div class="jwin geen"><span>Niemand krijgt het bedrag</span></div>'}`;
    if(s.fout&&net.now()-s.fout.t<2500&&!$('.jfout')){const f=document.createElement('div');f.className='jfout';f.innerHTML=`<b>Fout</b><span>${esc(naam(s.fout.id))} ${jPlus(-s.fout.v)}</span>`;$('.jv').append(f);setTimeout(()=>f.remove(),1900)}};
  const bij=()=>{toren();const actief=s.ph!=='uit';
    kopS.textContent=s.ph==='uitleg'?'De spelregels':s.ph==='eind'?'Einduitslag':s.ph.startsWith('slot')?'De slotvraag':s.ph==='test'||s.ph==='testuit'?'Wie mag beginnen?':s.titel||'';
    st.classList.toggle('zonder',['uitleg','test','testuit','eind'].includes(s.ph));
    $$('[data-r]').forEach(e=>{const id=e.dataset.r,sm=e.querySelector('small');
      if(s.ph==='test'){const vs=s.vs.includes(id),ja=s.in.includes(id);e.className=vs?'mis':ja?'ja':'';sm.textContent=vs?'valse start':ja?'gedrukt':''}
      else{const ja=s.in.includes(id);if(ja&&!e.classList.contains('ja'))JSnd.tik();e.className=ja?'ja':'';sm.textContent=ja?(s.ph==='slotcat'?'inzet staat':'antwoord binnen'):(s.ph==='slotcat'?'denkt na':'typt')}});
    if(s.ph==='bord'){const e=$('.jwie');if(e)e.innerHTML=`<b style="color:${TM(P(s.kz).c).licht}">${esc(naam(s.kz))}</b> kiest een vak`}
    if(s.ph==='vraag')status();if(s.ph==='slotuit')kaart();
    /* geluid bij wat er net veranderde */
    const sig=[s.ph,s.st,s.wie,s.gedrukt,s.i,s.r?.ok,!!s.a,s.voor||''].join('|');if(sig!==stand){const was=stand.split('|');stand=sig;
      if(s.ph==='vraag'){if(s.gedrukt&&was[3]!=='true')JSnd.druk();if(s.st==='antw'&&was[1]!=='antw'){if(s.gok){const g=s.gok.some(r=>r.ok);setTimeout(()=>(g?JSnd.goed:JSnd.om)(),Math.max(0,s.tr-net.now()))}else(s.win?JSnd.goed:JSnd.om)()}if(s.st==='typ'&&was[1]!=='typ'||s.st==='open'&&s.voor&&!was[7])JSnd.open();if(s.st==='bonus'&&was[1]!=='bonus')JSnd.dubbel();if(s.st==='bonusuit'&&was[1]!=='bonusuit')(s.bo.win?JSnd.goed:JSnd.fout)();if(s.st==='om'&&was[1]!=='om')JSnd.om();if(s.fout&&netGespeeld!==s.fout.t&&net.now()-s.fout.t<2500){netGespeeld=s.fout.t;JSnd.fout()}}
      if(s.ph==='slotuit'&&s.r&&s.r.ok!=null&&was[5]!==String(s.r.ok))(s.r.ok?JSnd.goed:JSnd.fout)();if(s.ph==='slotuit'&&s.a&&was[6]!=='true')JSnd.slot()}};
  const teken=()=>{const sc=s.ph+':'+(s.cur?jKey(s.cur.x,s.cur.y):'');st.hidden=s.ph==='uit';if(s.ph==='uit'){scene='';jm.innerHTML='';return}
    if(sc!==scene){scene=sc;lampN=-1;tel=-1;jm.innerHTML=(V[s.ph]||(()=>''))();
      if(s.ph==='dub')JSnd.dubbel();else if(s.ph==='vraag'&&!(o&&o.ph==='dub'))JSnd.vak();else if(s.ph==='eind')setTimeout(()=>Snd.fan(),s.lijst.length*700);else if(s.ph==='slotcat')JSnd.slot()}
    bij()};
  const lus=()=>{if(stop)return;requestAnimationFrame(lus);if(!s||s.ph==='uit')return;const n=net.now();
    /* scores lopen op of af in plaats van te verspringen */
    const houd=s.ph==='vraag'&&s.st==='antw'&&s.gok&&n<s.tr;
    for(const p of s.pl){if(houd&&toon[p.id]!=null)continue;const doel=s.sc?.[p.id]||0,e=jt.querySelector(`[data-p="${p.id}"] span`);if(!e)continue;let v=toon[p.id];if(v==null)v=doel;if(v!==doel){const d=doel-v,stap=Math.max(5,Math.ceil(Math.abs(d)/12));v=Math.abs(d)<=stap?doel:v+Math.sign(d)*stap;e.parentNode.classList.toggle('op',d>0);e.parentNode.classList.toggle('neer',d<0);clearTimeout(e._t);e._t=setTimeout(()=>e.parentNode.classList.remove('op','neer'),1400)}
      if(toon[p.id]!==v||e.textContent===''){toon[p.id]=v;e.textContent=jGetal(v)}}
    let lamp=null,rest=null,duur=0;
    if(s.ph==='test'){lamp=n>=s.t0?0:Math.max(0,Math.min(5,Math.floor((n-s.tl)/JT.lamp)+1))}
    if(s.ph==='vraag'&&s.st==='open'){if(!s.voor)lamp=n<s.t0?5:0;if(!s.gedrukt){rest=s.tot-n;duur=s.tot-s.t0}}
    if(s.ph==='vraag'&&(s.st==='beurt'||s.st==='solo')){rest=s.tb-n;duur=s.st==='solo'?JT.solo:JT.beurt}
    if(s.ph==='slotq'){rest=s.tot-n;duur=JT.slotq}
    if(s.ph==='vraag'&&s.st==='typ'){rest=s.tot-n;duur=JT.typ}
    if(lamp!=null&&lamp!==lampN){const l=$$('.jlamp i');l.forEach((e,i)=>e.classList.toggle('aan',i<lamp));if(lamp>0&&lamp>lampN&&s.ph==='test')JSnd.lamp();if(lamp===0&&lampN>0){JSnd.open();$('.jdruk')?.classList.add('nu')}if(lamp===0&&lampN===-1)$('.jdruk')?.classList.add('nu');lampN=lamp}
    const eb=s.ph==='vraag'&&s.st==='open'&&s.voor&&$('.jeb i');if(eb&&rest!=null)eb.style.transform=`scaleX(${Math.max(0,Math.min(1,rest/duur))})`;
    balk.hidden=rest==null||!!eb||(s.st==='open'&&n<s.t0);if(rest!=null){balk.style.transform=`scaleX(${Math.max(0,Math.min(1,rest/duur))})`;const c=Math.max(0,Math.ceil(rest/1000)),e=$('.jtel');if(e&&c!==tel){e.textContent=n<(s.t0||0)&&!s.voor?'':Math.min(c,Math.ceil(duur/1000));if(c<=3&&c>0&&tel>0)JSnd.tel();if(c===0&&tel>0&&s.st!=='open')JSnd.om();tel=c}}};
  net.on('j/s',v=>{const n=parse(v);if(!n)return;o=s;s=n;teken()});net.on('aan',v=>{aan=v||{}});requestAnimationFrame(lus);
  return {stop(){stop=true;st.remove()},get s(){return s}}}

/* ---------- telefoon van een speler: eigen laag boven de gewone telefoonpagina ---------- */
function JeoTelefoon(houder,net,wieFn){
  const root=document.createElement('div');root.className='tel1 jtel1';root.hidden=true;root.innerHTML='<div class="th"></div><div class="tm"></div><div class="weg" hidden>Verbinding kwijt, even geduld</div>';houder.classList.add('jhoud');houder.append(root);
  const th=root.querySelector('.th'),tm=root.querySelector('.tm');let s=null,k='',lok={},slot=0,inz=null,wijzig=false,zicht='',getypt='',gok='';
  const wie=()=>wieFn(),mij=()=>s.pl.find(p=>p.id===wie()),naam=id=>s.pl.find(p=>p.id===id)?.n||'?';
  const stuur=v=>{lok[s.k]={k:s.k,id:uid(),v};net.set('j/in/'+wie(),JSON.stringify(lok[s.k]));try{navigator.vibrate?.(40)}catch{}};
  const wacht=(t,sub='',cls='')=>`<div class="mid ${cls}">${band(mij())}<h2>${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>`;
  const knop=(t,sub,cls)=>`<button class="jbuz ${cls}" data-buz><b>${t}</b><small>${sub}</small></button>`;
  const mijK=()=>s.pl.some(p=>p.id===s.kz),balkje=()=>'<div class="tijd jtijd"><i></i></div>';
  const slotje=sub=>`<div class="jbuz slot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4" y="10" width="16" height="11" rx="2.5" fill="currentColor"/></svg><b>OP SLOT</b><small>${esc(sub)}</small></div>`;
  const V={
    uitleg:()=>wacht('Jeopardy','Kijk op de tv voor de spelregels'),
    test:()=>{const l=lok[s.k]?.v;if(l)return s.vs.includes(wie())||l.vroeg?wacht('Valse start','Je drukte voordat de lampen uit waren','jfoutm'):wacht('Gedrukt','Kijk op de tv wie de snelste was');
      return `<div class="tl">${'<i></i>'.repeat(5)}</div>`+knop('DRUK','zodra de lampen uitgaan. Te vroeg is een valse start.','open')},
    testuit:()=>{const r=s.res.find(q=>q.id===wie());return wacht(s.kz===wie()?'Jij kiest het eerste vak':`${naam(s.kz)} kiest het eerste vak`,r?.vs?'Jij had een valse start':r?.d!=null?`Jouw reactietijd: ${komma(r.d,3)} seconden`:'Jij drukte niet')},
    bord:()=>s.kz!==wie()?wacht(`${naam(s.kz)} kiest een vak`,'Houd je telefoon bij de hand'):`<h2>Jij kiest. Tik op een vak</h2><div class="jmini" style="--n:${s.cats.length}">${s.cats.map(c=>`<span>${esc(c)}</span>`).join('')}${s.vals[0].map((_,y)=>s.cats.map((_,x)=>`<button data-vak="${jKey(x,y)}" ${jKey(x,y) in s.used?'disabled':''}>${s.vals[x][y]}</button>`).join('')).join('')}</div><p>Hardop zeggen mag ook, dan tikt Ivo het aan.</p>`,
    dub:()=>s.kz===wie()?wacht('Dubbele vraag voor jou',`Alleen jij speelt. Goed is ${jPlus(s.cur.v*2)}, fout is ${jPlus(-s.cur.v*2)}.`,'jij'):wacht('Dubbele vraag',`Alleen ${naam(s.kz)} speelt deze vraag`),
    vraag:()=>{const ik=wie(),n=net.now();
      if(s.st==='bonus')return s.bo.ids.includes(ik)?wacht('Bonus voor jou!',s.bo.ids.length>1?'Roep het antwoord als eerste':'Zeg je antwoord hardop','jij'):wacht('Bonusvraag',`${en(s.bo.ids.map(naam))} ${s.bo.ids.length>1?'mogen':'mag'} raden`);
      if(s.st==='bonusuit')return s.bo.win===ik?wacht('Goed!',`Geef ${s.bo.shot} weg`,'jij'):wacht('Kijk op de tv',s.bo.win?`${naam(s.bo.win)} geeft ${s.bo.shot} weg`:'Niemand geeft een shot weg');
      if(s.st==='antw'&&s.gok){const r=s.gok.find(q=>q.id===ik);return r.ok?wacht(`Goed! ${jPlus(s.dlt)}`,r.d===0?'Precies goed':'Je zat er '+jNaast(r.d).replace(' ernaast','')+' naast, binnen de marge','jij'):wacht(r.g==null?'Niets ingevuld':'Net niet',r.g==null?'':'Je zat er '+jNaast(r.d).replace(' ernaast','')+' naast. Dat kost niets.')}
      if(s.cur.schat&&s.st==='lees')return wacht('Schatvraag','Zo meteen typ je een getal. Ernaast zitten kost niets.');
      if(s.st==='typ'){if(s.in.includes(ik)&&!wijzig)return `<div class="mid">${band(mij())}<h2>Je gok staat vast: ${esc(lok[s.k]?.v.gok??gok)}</h2><p>Kijk op de tv voor de onthulling.</p><button class="kn" data-a="wijzig">Toch wijzigen</button></div>`;
        return `<div class="tijd"><i></i></div><div class="jgetal">${esc(gok)||'<small>typ een getal</small>'}</div><div class="jtoets">${[1,2,3,4,5,6,7,8,9,',',0,'⌫'].map(t=>`<button data-t="${t}">${t}</button>`).join('')}</div><button class="hfd" data-a="gok" ${gok?'':'disabled'}>Vastzetten</button>`}
      if(s.st==='antw')return s.win===ik?wacht(`Goed! ${jPlus(s.dlt)}`,'Jij kiest het volgende vak','jij'):wacht('Kijk op de tv',s.win?`${naam(s.win)} had het goed`:'Niemand had het goed');
      if(s.st==='beurt'||s.st==='solo')return s.wie===ik?wacht('Jij bent!','Zeg je antwoord hardop','jij'):wacht(`${naam(s.wie)} antwoordt`,s.st==='solo'?'Dubbele vraag, jij speelt niet mee':s.uitg.includes(ik)?'Jij had deze vraag al fout':'Fout? Dan mag jij drukken');
      if(s.uitg.includes(ik))return wacht('Fout','Deze vraag doe je niet meer mee','jfoutm');
      if(s.st==='om')return wacht('Tijd is om','Kijk op de tv');
      if(s.st==='open'&&lok[s.k])return wacht('Gedrukt!','Even kijken wie de snelste was');
      if(s.st==='open'&&s.voor){if(s.voor!==ik)return balkje()+slotje(`${naam(s.voor)} heeft 10 seconden als enige de knop. Daarna mag jij.`);
        return balkje()+(n<slot?knop('TE VROEG','Je knop is heel even geblokkeerd','straf'):n>=s.t0&&n<s.tot?knop('DRUK','Alleen jij mag nu. Weet je het? Druk!','open'):knop('WACHT',n<s.t0?'Bijna':'Je 10 seconden zijn om','dicht'))}
      if(s.st==='lees'&&s.kz!==ik&&mijK())return slotje(`${naam(s.kz)} koos dit vak en mag eerst 10 seconden als enige drukken`);
      if(n<slot)return knop('TE VROEG','Je knop is heel even geblokkeerd','straf');
      if(s.st==='open'&&n>=s.t0)return knop('DRUK','Weet je het? Druk!','open');
      return knop('WACHT',s.st==='lees'?'Na het voorlezen mag jij 10 seconden als enige drukken':'De knop gaat open als de lampen op tv uitgaan','dicht')},
    slotcat:()=>{const ik=wie(),max=s.max[ik],heb=s.sc[ik];if(inz==null)inz=Math.min(max,Math.max(0,Math.round(Math.max(heb,200)/200)*100));
      if(s.in.includes(ik)&&!wijzig)return `<div class="mid">${band(mij())}<h2>Je inzet staat vast: ${jGetal(lok[s.k]?.v.inzet??inz)}</h2><p>Niemand ziet hem tot de onthulling.</p><button class="kn" data-a="wijzig">Toch wijzigen</button></div>`;
      return `<h2>Slotvraag: ${esc(s.cat)}</h2><p>Je hebt ${jGetal(heb)}. Je mag hooguit ${jGetal(max)} inzetten. Goed is erbij, fout is eraf.</p><div class="jinz"><button data-d="-100" aria-label="100 minder">−</button><b>${jGetal(inz)}</b><button data-d="100" aria-label="100 meer">+</button></div><div class="chips"><button data-z="0">Niets</button><button data-z="${Math.round(max/200)*100}">De helft</button><button data-z="${max}">Alles</button></div><button class="hfd" data-a="inzet">Inzet vastzetten</button>`},
    slotq:()=>{const ik=wie();if(s.in.includes(ik)&&!wijzig)return `<div class="mid">${band(mij())}<h2>Antwoord verstuurd</h2><p>${esc(lok[s.k]?.v.txt||getypt)}</p><button class="kn" data-a="wijzig">Toch wijzigen</button></div>`;
      return `<div class="tijd"><i></i></div><h2>${esc(s.q)}</h2><textarea maxlength="60" placeholder="Jouw antwoord" autocapitalize="sentences" autocomplete="off" enterkeyhint="send"></textarea><button class="hfd" data-a="typ">Versturen</button>`},
    slotuit:()=>wacht('Kijk op de tv','De antwoorden en inzetten worden onthuld'),
    eind:()=>{const r=s.lijst.find(q=>q.id===wie());return r?eindTel(s,wie()):wacht('Jeopardy is klaar','Kijk op de tv')}};
  const teken=()=>{const p=s&&wie()&&mij();root.hidden=!p||s.ph==='uit';if(root.hidden)return;
    zetTeam(root,p.c);
    th.innerHTML=`${band(p)}${esc(p.n)}<span>Jeopardy${s.sc?' · '+jGetal(s.sc[p.id]||0):''}</span>`;
    const ta=tm.querySelector('textarea');if(ta)getypt=ta.value;const actief=document.activeElement===ta;
    tm.innerHTML=(V[s.ph]||V.uitleg)();const nt=tm.querySelector('textarea');if(nt){nt.value=getypt;if(actief)nt.focus()}
    const n=net.now();zicht=[s.k,s.st,n<slot,s.t0&&n<s.t0,s.voor&&n>=s.tot].join()};
  root.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-buz]');if(!b||!s)return;e.preventDefault();const n=net.now();
    if(s.ph==='test'){if(!lok[s.k]){stuur(n<s.t0?{vroeg:1}:{buzz:n});teken()}return}
    if(s.ph!=='vraag')return;
    if(s.st==='open'&&s.voor&&n>=s.tot)return;
    if(s.st==='open'&&n>=s.t0&&n>=slot&&!lok[s.k]){stuur({buzz:n});teken();return}
    if(s.st==='lees'||s.st==='open'){slot=n+JT.vroeg;try{navigator.vibrate?.([30,40,30])}catch{}teken()}});
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!s)return;const d=b.dataset;
    if(d.vak){const [x,y]=d.vak.split('-').map(Number);stuur({vak:[x,y]});b.classList.add('aan')}
    else if(d.t){if(d.t==='⌫')gok=gok.slice(0,-1);else if(d.t===','){if(gok&&!gok.includes(',')&&gok.length<5)gok+=','}else if(gok.replace(',','').length<5)gok=gok==='0'?d.t:gok+d.t;teken()}
    else if(d.a==='gok'){if(gok&&!gok.endsWith(',')){wijzig=false;stuur({gok});teken()}}
    else if(d.d){inz=Math.max(0,Math.min(s.max[wie()],inz+ +d.d));teken()}else if(d.z){inz=+d.z;teken()}
    else if(d.a==='inzet'){wijzig=false;stuur({inzet:inz});teken()}else if(d.a==='wijzig'){wijzig=true;teken()}
    else if(d.a==='typ'){const t=tm.querySelector('textarea').value.trim();if(t){getypt=t;wijzig=false;stuur({txt:t});teken()}}});
  root.addEventListener('keydown',e=>{if(e.target.tagName==='TEXTAREA'&&e.key==='Enter'){e.preventDefault();tm.querySelector('[data-a=typ]')?.click()}});
  net.on('j/s',v=>{const n=parse(v);if(!n)return;const oud=s;s=n;if(n.k!==k){k=n.k;wijzig=false;gok='';if(n.ph!=='slotcat')inz=null;if(n.ph!=='slotq'||oud?.ph!=='slotq')getypt='';teken()}
    else if(!(tm.querySelector('textarea')&&(wijzig||!s.in.includes(wie()))||s.ph==='slotcat'&&!s.in.includes(wie())||s.st==='typ'&&(wijzig||!s.in.includes(wie()))))teken()});
  net.on('s',()=>s&&teken());net.status(v=>{root.querySelector('.weg').hidden=v!=='weg'});
  /* wat nog niet is aangekomen, blijft de telefoon opnieuw sturen */
  setInterval(()=>{if(s&&wie()&&lok[s.k]&&!s.in.includes(wie())&&s.ph!=='bord')net.set('j/in/'+wie(),JSON.stringify(lok[s.k]))},1200);
  setInterval(()=>{if(!s||root.hidden)return;const n=net.now();
    if(s.ph==='test'){const l=n>=s.t0?0:Math.max(0,Math.min(5,Math.floor((n-s.tl)/JT.lamp)+1));root.querySelectorAll('.tl i').forEach((e,i)=>e.classList.toggle('aan',i<l))}
    if([s.k,s.st,n<slot,s.t0&&n<s.t0,s.voor&&n>=s.tot].join()!==zicht&&s.ph==='vraag')teken();
    const b=root.querySelector('.tijd i');if(b&&s.tot)b.style.transform=`scaleX(${Math.max(0,Math.min(1,(s.tot-n)/(s.st==='typ'?JT.typ:s.st==='open'?JT.eerst:JT.slotq)))})`},60);
  return {teken:()=>s&&teken()}}

/* ---------- bediening van Ivo: eigen laag boven de gewone bediening ---------- */
function JeoBaas(houder,net,{vast=true}={}){
  const root=document.createElement('div');root.className='jbaas'+(vast?' vast':'');houder.append(root);
  let s=null,x=null,basis=null,aan={},meer=false,zeker='',tw=0;
  const cmd=(a,o={},metK=true)=>net.push('j/cmd',JSON.stringify({a,t:net.now(),k:metK&&s?s.k:undefined,o}));
  const naam=id=>s.pl.find(p=>p.id===id)?.n||'?',kn=(a,t,cls='',extra='')=>`<button class="${cls}" data-a="${a}" ${extra}>${t}</button>`;
  const qa=()=>x?.h?`<div class="jqa"><p>${esc(x.h.q)}</p><b>${esc(x.h.a)}</b></div>`:'';
  const spelers=(a,uit=[],gekozen='')=>`<div class="jsp">${s.pl.map(p=>`<button data-a="${a}" data-p="${p.id}" class="${gekozen===p.id?'aan':''}" style="${kv(p.c)}" ${uit.includes(p.id)?'disabled':''}>${esc(p.n)}</button>`).join('')}</div>`;
  const wie=(id,na)=>`<p class="jwie2" style="${kv(s.pl.find(p=>p.id===id).c)}">${esc(naam(id))} ${na}</p>`;
  const oordeel=()=>`<div class="jgf">${kn('fout','Fout','jfoutk')}${kn('goed','Goed','jgoedk')}</div>`;
  const zin=t=>`<p class="jzin">${t}</p>`,binnen=()=>s.in.length?`Binnen: ${esc(en(s.in.map(naam)))}.`:'Nog niemand is binnen.';
  /* per moment: één zin die zegt wat je doet, en één grote knop. Alles voor noodgevallen staat achter "Er gaat iets mis". */
  const hoofd=()=>{const over=jOver(s),min=Math.floor((net.now()-s.begin)/60000),terug=()=>kn('bord',over?'Volgende vraag':s.slot?'Naar de slotvraag':'Toon de uitslag','hfd');switch(s.ph){
    case 'uitleg':return zin('Lees de regels op de tv voor.')+kn('test','Klaar met voorlezen','hfd')+'<p>Hierna testen jullie de telefoons. De snelste mag beginnen.</p>';
    case 'test':return zin('Iedereen drukt op de telefoon zodra de lampen op tv uitgaan.')+'<p>Dit gaat vanzelf verder.</p>';
    case 'testuit':return zin(`${esc(naam(s.kz))} mag beginnen.`)+kn('bord','Naar het bord','hfd');
    case 'bord':return (min>=20?zin('De 20 minuten zijn voorbij.')+kn('slot',s.slot?'Naar de slotvraag':'Stop en toon de uitslag','hfd'):'')+zin(`${esc(naam(s.kz))} kiest een vak op de telefoon.`)+`<p>Jij mag het vak hier ook aantikken. Nog ${over} van de ${s.vals.flat().length}.</p><div class="jmini" style="--n:${s.cats.length}">${s.cats.map(c=>`<span>${esc(c)}</span>`).join('')}${s.vals[0].map((_,y)=>s.cats.map((_,x)=>`<button data-a="vak" data-x="${x}" data-y="${y}" ${jKey(x,y) in s.used?'disabled':''}>${s.vals[x][y]}</button>`).join('')).join('')}</div>`;
    case 'dub':return zin(`Dubbele vraag. Alleen ${esc(naam(s.kz))} speelt.`)+kn('toon','Toon de vraag','hfd');
    case 'vraag':
      if(s.st==='lees'&&s.cur.schat)return zin('Lees de vraag voor.')+qa()+kn('typ','Voorgelezen, laat ze typen','hfd');
      if(s.st==='typ')return zin('Iedereen typt een getal.')+qa()+`<p class="jlive">${binnen()}</p><p>Dit gaat vanzelf verder.</p>`;
      if(s.st==='bonus')return s.bo.ids.length>1?zin('Wie riep het goede antwoord als eerste?')+qa()+spelers('goed',s.pl.map(p=>p.id).filter(p=>!s.bo.ids.includes(p)))+kn('fout','Niemand wist het','hfd'):wie(s.bo.ids[0],'mag raden')+qa()+oordeel();
      if(s.st==='bonusuit')return zin(s.bo.win?`${esc(naam(s.bo.win))} geeft nu ${s.bo.shot} weg.`:'Niet geraden, geen shot.')+qa()+terug();
      if(s.st==='antw'&&s.gok)return zin(s.gok.some(r=>r.ok)?'Goed: '+esc(en(s.gok.filter(r=>r.ok).map(r=>naam(r.id))))+'.':'Niemand had het goed.')+qa()+(s.cur.bonus&&s.gok[0].g!=null?kn('bonus','Naar de bonusvraag','hfd'):terug());
      if(s.st==='lees')return zin('Lees de vraag voor.')+qa()+(s.kz?kn('open',`Voorgelezen, start de 10 seconden van ${esc(naam(s.kz))}`,'hfd'):kn('open','Voorgelezen, laat ze drukken','hfd'));
      if(s.st==='open'&&s.voor)return wie(s.voor,'mag nu als enige drukken')+qa()+'<p>Na 10 seconden mag vanzelf iedereen drukken.</p>'+(aan[s.voor]?'':kn('geef',`Telefoon van ${esc(naam(s.voor))} is weg. Antwoordt hardop`,'kn',`data-p="${s.voor}"`))+kn('rest','Sla de 10 seconden over','kn');
      if(s.st==='open')return zin(s.uitg.length?'Fout. De anderen mogen nu drukken.':'Wie het weet, drukt op de telefoon.')+qa()+'<p>Dit gaat vanzelf verder.</p>';
      if(s.st==='beurt'||s.st==='solo')return wie(s.wie,'geeft antwoord')+qa()+oordeel();
      if(s.st==='om')return zin(s.alle?'Iedereen had het fout.':s.uitg.length?'Niemand anders weet het.':'Niemand drukte.')+qa()+kn('antw','Toon het antwoord','hfd');
      return zin(s.win?`${esc(naam(s.win))} krijgt ${jGetal(s.dlt)}.`:'Niemand krijgt punten.')+qa()+terug();
    case 'slotcat':return zin('Slotvraag. Iedereen kiest op de telefoon hoeveel punten erop gaan.')+`<p class="jlive">${binnen()}</p>`+kn('slotq','Iedereen klaar, toon de vraag','hfd');
    case 'slotq':return zin('Lees de vraag voor. Iedereen typt een antwoord.')+qa()+`<p class="jlive">${binnen()}</p>`+kn('slotdicht','Iedereen klaar, stop','hfd');
    case 'slotuit':{if(s.a)return zin('Het goede antwoord staat op tv.')+qa()+kn('verder','Toon de uitslag','hfd');if(!s.r)return zin('Nu de antwoorden, een voor een.')+qa()+kn('verder','Toon het eerste antwoord','hfd');
      const lijkt=x?.h&&s.r.txt&&norm(x.h.a.split('(')[0]).includes(norm(s.r.txt))&&norm(s.r.txt).length>3;
      return wie(s.r.id,s.r.txt?'typte: “'+esc(s.r.txt)+'”':'typte niets')+qa()+(s.r.ok==null?(lijkt?'<p>Dat lijkt goed.</p>':'')+oordeel():`<p class="jlive">${s.r.ok?'Goed':'Fout'}, inzet ${jGetal(s.r.inz)}.</p>`+kn('verder',s.i+1<s.vol.length?'Volgende antwoord':'Toon het goede antwoord','hfd'))}
    case 'eind':return zin('Jeopardy is klaar. Dit is de uitslag.')+`<ol>${s.lijst.map(r=>`<li><b>${r.pl}. ${esc(naam(r.id))}</b> <small>${jGetal(r.p)}</small></li>`).join('')}</ol><p>${esc(s.shots||JSHOTS)}</p>${kn('uit','Klaar','hfd')}`}return ''};
  /* noodscherm: neemt het hele scherm over, met bovenaan altijd de weg terug */
  const mis=()=>{const v=s.ph==='vraag',kan=v&&['lees','open','om'].includes(s.st);
    if(zeker)return `<h3>Jeopardy echt stoppen?</h3><p>Alle punten van dit potje zijn dan weg.</p><div class="jgf">${kn('nee','Nee','kn')}${kn('uit','Ja, stop','kn rust')}</div>`;
    return `${kn('meer','Terug naar het spel','hfd')}
      ${x?.vorige?kn('undo','Laatste stap terugdraaien','kn'):''}
      ${kan?'<h3>Telefoon werkt niet? Tik wie antwoordt</h3>'+spelers('geef',s.uitg):''}
      ${v&&s.st==='om'&&!s.pl.every(p=>s.uitg.includes(p.id))?kn('open','Laat ze nog een keer drukken','kn'):''}
      ${v&&['lees','open','typ'].includes(s.st)?kn('antw','Stop en toon het antwoord','kn'):''}
      ${['uitleg','testuit','bord'].includes(s.ph)?'<h3>Iemand anders laten kiezen</h3>'+spelers('kiezer',[],s.kz||''):''}
      ${s.ph==='uitleg'?kn('bord','Sla de telefoontest over','kn'):s.ph==='testuit'?kn('test','Doe de telefoontest opnieuw','kn'):''}
      <h3>Punten aanpassen</h3>${s.pl.map(p=>`<div class="jcorr"><b>${esc(p.n)}</b><span>${jGetal(s.sc[p.id])}</span><button data-a="corr" data-p="${p.id}" data-d="-100">−100</button><button data-a="corr" data-p="${p.id}" data-d="100">+100</button></div>`).join('')}
      <h3>Eerder stoppen</h3>${!s.slot||['slotcat','slotq','slotuit','eind'].includes(s.ph)?'':kn('slot','Nu naar de slotvraag','kn')}${s.ph==='eind'?'':kn('eind','Nu de uitslag','kn')}${kn('zeker','Jeopardy stoppen','kn rust')}`};
  const teken=()=>{clearTimeout(tw);const v=vast?' vast':'';if(!s||s.ph==='uit'){meer=false;zeker='';root.className='jbaas'+v+' rust';root.innerHTML=!s||(basis&&basis.g!=='lobby')?'':'<button class="hfd" data-a="start">Start Jeopardy</button>';return}
    root.className='jbaas'+v+' actief';
    root.innerHTML=`<section><h2>Jeopardy${meer?'':kn('meer','Er gaat iets mis','jmis')}</h2>${meer?mis():`<div class="jstand">${s.pl.map(p=>`<span class="${aan[p.id]?'aan':''}" style="${kv(p.c)}"><em>${esc(p.n)}</em><b><i></i>${jGetal(s.sc[p.id])}</b></span>`).join('')}</div>${hoofd()}`}</section>`;
    tw=setTimeout(teken,20000)};
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
    if(d.a==='meer'){meer=!meer;zeker='';teken();root.scrollTop=0}else if(d.a==='start'){b.disabled=true;cmd('start',{},false);setTimeout(teken,4000)}else if(d.a==='zeker'){zeker='uit';teken()}else if(d.a==='nee'){zeker='';teken()}
    else if(d.a==='corr')cmd('corr',{p:d.p,d:+d.d},false);
    else{meer=false;zeker='';b.disabled=true;
      if(d.a==='kiezer')cmd('kiezer',{p:d.p},false);else if(d.a==='vak')cmd('vak',{x:+d.x,y:+d.y});else if(d.p)cmd(d.a,{p:d.p});
      else cmd(d.a,{},!['uit','undo','slot','eind'].includes(d.a))}});
  net.on('j/s',v=>{s=parse(v);teken()});net.on('j/x',v=>{x=parse(v);teken()});net.on('s',v=>{basis=parse(v);if(!s||s.ph==='uit')teken()});net.on('aan',v=>{aan=v||{};teken()});teken();
  return {get s(){return s}}}

/* ---------- nagebootste spelers, alleen voor de proefversie en de tests ---------- */
function JeoBots(net,wieNiet,{kans=.6}={}){
  let s=null,x=null,k='';const r=(a,b)=>a+Math.random()*(b-a),fout=['België','Duitsland','Suriname','Spanje'];
  const zend=(p,v,ms)=>{const kk=s.k;setTimeout(()=>{if(s.k===kk&&wieNiet()!==p)net.set('j/in/'+p,JSON.stringify({k:kk,id:uid(),v:typeof v==='function'?v():v}))},ms)};
  net.on('j/x',v=>{x=parse(v)});
  net.on('j/s',v=>{const n=parse(v);if(!n)return;const nk=n.k!==k;s=n;if(!nk)return;k=n.k;const w=net.now();
    if(s.ph==='vraag'&&(s.st==='beurt'||s.st==='solo')&&wieNiet()!==s.wie){const weet=Math.random()<kans,kk=s.k;setTimeout(()=>{if(s.k!==kk||!x?.h)return;const a=x.h.a.split(' (')[0],g=parseFloat(a.replace(',','.'));
      net.set('j/zeg',JSON.stringify({k:kk,p:s.wie,ok:weet,t:weet?a:Number.isFinite(g)?String(g>1000?Math.round(g+(Math.random()<.5?-1:1)*r(20,90)):Math.round(g+(Math.random()<.5?-1:1)*r(4,9))).replace('.',','):'Eh, geen idee'}))},1300)}
    s.pl.forEach(p=>{const me=p.id;
      if(s.ph==='test'){const t=Math.random()<.12?-r(100,600):r(190,480);zend(me,()=>({buzz:s.t0+t}),s.t0-w+t)}
      else if(s.ph==='bord'&&s.kz===me){const l=[];s.vals.forEach((c,xi)=>c.forEach((_,yi)=>{if(!(jKey(xi,yi) in s.used))l.push([xi,yi])}));if(l.length)zend(me,{vak:l[Math.floor(Math.random()*l.length)]},r(2500,4500))}
      else if(s.ph==='vraag'&&s.st==='open'&&(!s.voor||s.voor===me)&&!s.uitg.includes(me)&&Math.random()<.55){const t=r(350,3500);zend(me,()=>({buzz:s.t0+t}),s.t0-w+t)}
      else if(s.ph==='vraag'&&s.st==='typ'){zend(me,()=>{const c=x?.sch;if(!c)return {gok:'1'};const dec=String(c.doel).includes('.'),br=Math.max(1,c.max-c.min),g=Math.random()<.45?c.min+Math.random()*(c.max-c.min):c.doel+(Math.random()<.5?-1:1)*r(br*.6,br*3+ (dec?.6:2));return {gok:(dec?Math.max(0,g).toFixed(1):String(Math.max(0,Math.round(g)))).replace('.',',')}},r(3000,11000))}
      else if(s.ph==='slotcat')zend(me,{inzet:Math.round(r(0,s.max[me])/100)*100},r(2500,7000))
      else if(s.ph==='slotq')zend(me,()=>({txt:Math.random()<.5&&x?.h?x.h.a.split(' (')[0]:fout[Math.floor(Math.random()*fout.length)]}),r(5000,14000))})})}

/* ---------- power-upkaarten: tekening (zelfde kaart op tv, telefoon en bediening) ---------- */
const PUK=(()=>{
  const K={
    p1:{naam:'DRS',kort:'Dubbele punten',kl:'#0fae55',dk:'#053d1f',wat:'Jouw punten van deze ronde tellen dubbel.',
      ic:'<text x="80" y="62" text-anchor="middle" font-size="88" font-weight="900" font-style="italic">2×</text><path d="M22 78h11v52H22zM127 78h11v52h-11z"/><path d="M33 116h94v12H33z"/><path d="M36 95 122 80l2 9-86 15z" fill="#ffd400"/>'},
    p2:{naam:'UNDERCUT',kort:'Ruil je punten',kl:'#f0a500',dk:'#4d3000',wat:'Jij en een tegenstander ruilen de punten van deze ronde.',
      ic:'<path d="M24 54C40 22 92 14 116 40l12-12 6 42-42-6 12-12C88 34 54 38 42 62Z"/><path d="M136 74c-16 32-68 40-92 14l-12 12-6-42 42 6-12 12c16 18 50 14 62-10Z" fill="#14161c"/>'},
    p3:{naam:'TIJDSTRAF',kort:'Punten eraf',kl:'#e10600',dk:'#4a0200',wat:'Een tegenstander krijgt deze ronde punten aftrek.',
      ic:'<path d="M68 6h24v12H68z"/><path d="M118 24l12 11-9 10-12-11z"/><circle cx="80" cy="72" r="50"/><circle cx="80" cy="72" r="38" fill="#14161c"/><path d="M80 72V34A38 38 0 0 1 113 91Z" fill="#ffd400"/><circle cx="80" cy="72" r="6"/>'}};
  let n=0;
  /* kaart als losse svg, elke maat */
  const svg=(z,cls='')=>{const k=K[z];if(!k)return '';const i='pk'+(++n);return `<svg class="pukaart ${cls}" viewBox="0 0 200 280" role="img" aria-label="${k.naam}: ${k.kort}"><defs><linearGradient id="${i}g" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${k.kl}"/><stop offset="1" stop-color="${k.dk}"/></linearGradient><clipPath id="${i}c"><rect x="6" y="6" width="188" height="268" rx="15"/></clipPath></defs>
<rect width="200" height="280" rx="20" fill="#fff"/><g clip-path="url(#${i}c)"><rect width="200" height="280" fill="url(#${i}g)"/><path d="M-20 214 220 116V280H-20Z" fill="#0b0c12" opacity=".9"/><path d="M-20 210 220 112V120L-20 218Z" fill="#fff"/><path d="M120 0H146L60 200H34ZM160 0H168L82 200H74Z" fill="#fff" opacity=".13"/></g>
<g transform="translate(20 34)" fill="#fff">${k.ic}</g><text x="100" y="${k.naam.length>4?228:232}" text-anchor="middle" fill="#fff" font-weight="900" font-style="italic" font-size="${{3:58,8:35,9:36}[k.naam.length]}" ${k.naam.length>4?'textLength="168" lengthAdjust="spacingAndGlyphs"':''}>${k.naam}</text><text x="100" y="257" text-anchor="middle" fill="#ffd400" font-weight="700" font-size="20">${k.kort}</text></svg>`};
  const rug=`<svg class="pukaart rug" viewBox="0 0 200 280" aria-hidden="true"><rect width="200" height="280" rx="20" fill="#fff"/><rect x="6" y="6" width="188" height="268" rx="15" fill="#15151e"/><g fill="#e10600"><path d="M30 190 100 70l70 120h-34l-36-64-36 64Z"/></g><g fill="#fff">${[...Array(16)].map((_,i)=>`<path d="M${12+(i%8)*22} ${18+(i%2)*11}h22v11h-22zM${12+(i%8)*22} ${240+(i%2)*11}h22v11h-22z" opacity="${i<8?1:0}"/>`).join('')}</g></svg>`;
  return {K,svg,rug}})();
/* ---------- power-upkaarten op de spelerstelefoon ----------
   PUTel(houder,net,()=>speler-id) in telefoon.html, na Telefoon en JeoTelefoon.
   Leest pu/s (geschreven door de bediening van Ivo), schrijft alleen pu/in/<speler>. Raakt de spellen niet aan. */
function PUTel(houder,net,wieFn){
  const K=PUK.K,LSK='gp:pukaarten',el=document.createElement('div');el.className='pu';el.innerHTML='<div class="pu-mini" aria-hidden="true"></div><div class="pu-rek"></div><div class="pu-vel" role="dialog" aria-modal="true" hidden></div>';houder.classList.add('puhoud');houder.append(el);
  const mini=el.children[0],rek=el.children[1],vel=el.children[2];
  let p=null,s=null,j=null,wie=null,af=null,v=null,vraag=null,html='',gezien=null,weg=0,tik=0,uit=null,ooit=false;
  /* v = wat er open staat: {soort:'kies'|'zeker'|'wacht'|'klaar'|'nee'|'nieuw', k, z, d} ; vraag = verstuurde inzet die nog niet bevestigd is */
  const pl=id=>s&&s.pl.find(q=>q.id===id),naam=id=>esc((pl(id)||{n:'?'}).n);
  const mijn=()=>(p&&p.kn&&p.kn[wie])||[],inzet=()=>((p&&p.inz)||[]).find(u=>u.p===wie),kaart=k=>mijn().find(c=>c.k===k);
  const mag=()=>!!(p&&p.open&&(p.kan||[]).includes(wie)),doelen=z=>((p&&p.doel&&p.doel[wie]||{})[z]||[]).filter(pl);
  /* tijdens een spel alleen een klein plaatje bovenin, zodat een kaart nooit over een knop ligt */
  const bezig=()=>{if(p&&p.open)return false;if(j&&j.g==='jeo'&&!['eind','uit'].includes(j.ph)&&houder.querySelector('.jtel1:not([hidden])'))return true;return !!s&&s.g!=='lobby'&&s.ph!=='eind'};
  const tril=x=>{try{navigator.vibrate&&navigator.vibrate(x)}catch{}};
  const lees=()=>{try{return JSON.parse(localStorage.getItem(LSK)||'[]')}catch{return []}},bewaar=()=>{try{localStorage.setItem(LSK,JSON.stringify([...gezien].slice(-30)))}catch{}};
  const pad=()=>'pu/in/'+wie;
  const open=x=>{v=x;tik=Date.now();teken()},sluit=()=>{clearTimeout(uit);v=null;teken()};
  const verstuur=()=>{const c=kaart(v.k);if(!c||!mag()||vraag)return;vraag={id:uid(),k:v.k,z:v.z,d:v.d||null,r:p.r,t:net.now()};net.set(pad(),JSON.stringify(vraag));tril(60);open({soort:'wacht',k:v.k,z:v.z,d:v.d})};
  const zin=u=>u.z==='p1'?'Jij rijdt deze ronde voor dubbele punten':u.z==='p2'?`Jij ruilt je punten met ${naam(u.d)}`:`${naam(u.d)} krijgt ${p.straf||2} punten aftrek`;
  const kop=(z,x='')=>`<div class="pu-kop">${PUK.svg(z)}<div>${x}</div></div>`;
  const V={
    kies:()=>{const l=doelen(v.z);return kop(v.z,`<h2>${v.z==='p2'?'Met wie ruil je?':'Wie krijgt de straf?'}</h2><p>${v.z==='p3'?`Die krijgt ${p.straf||2} punten aftrek.`:K.p2.wat}</p>`)+`<div class="pu-wie">${l.map(id=>`<button data-pud="${id}" style="${kv(pl(id).c)}">${band(pl(id))}<b>${naam(id)}</b></button>`).join('')}</div><button class="pu-terug" data-pua="sluit">Toch niet</button>`},
    zeker:()=>`<div class="pu-groot">${PUK.svg(v.z)}</div><h2>${v.z==='p1'?'DRS inzetten?':v.z==='p2'?`Ruilen met ${naam(v.d)}?`:`Straf voor ${naam(v.d)}?`}</h2><p>${v.z==='p1'?K.p1.wat:v.z==='p2'?'Jullie ruilen de punten van deze ronde. Ook als dat slecht voor je uitpakt.':`${naam(v.d)} krijgt deze ronde ${p.straf||2} punten aftrek.`}</p><button class="hfd" data-pua="ja">Ja, zet in</button><button class="pu-terug" data-pua="${v.z==='p1'?'sluit':'opnieuw'}">${v.z==='p1'?'Toch niet':'Kies iemand anders'}</button>`,
    wacht:()=>`<div class="pu-groot vlieg">${PUK.svg(v.z)}</div><h2>Je kaart is onderweg</h2><p>${Date.now()-tik>6000?'Dit duurt lang. Zeg tegen Ivo dat je een kaart inzet, dan doet Ivo het.':'Kijk zo op de tv.'}</p>${Date.now()-tik>6000?'<button class="pu-terug" data-pua="intrek">Toch niet inzetten</button>':''}`,
    klaar:()=>{const u=inzet();return `<div class="pu-groot">${PUK.svg(v.z)}</div><h2>Ingezet!</h2><p>${u?zin(u):''}.</p><button class="hfd" data-pua="sluit">Oké</button>`},
    nee:()=>`<h2>Niet ingezet</h2><p>${esc(v.t)} Je kaart is nog van jou.</p><button class="hfd" data-pua="sluit">Oké</button>`,
    nieuw:()=>`<h2>Power-up verdiend</h2><div class="pu-groot draai">${PUK.svg(v.z)}</div><p>${v.z==='p3'?`Een tegenstander krijgt ${p.straf||2} punten aftrek.`:K[v.z].wat.replace('deze ronde','een ronde naar keuze')}</p><p>De kaart staat rechts op je scherm. Inzetten kan vlak voor een ronde.</p><button class="hfd" data-pua="sluit">Oké</button>`,
    info:()=>`<div class="pu-groot">${PUK.svg(v.z)}</div><h2>${p.fin?'Niet meer in de finale':inzet()?'Eén kaart per ronde':'Nog even bewaren'}</h2><p>${K[v.z].wat.replace('punten aftrek',(p.straf||2)+' punten aftrek')}</p><p>${p.fin?'In de finale gelden geen power-ups.':inzet()?'Volgende ronde kun je deze kaart inzetten.':'Vlak voor een ronde licht je kaart op. Dan kun je hem inzetten.'}</p><button class="hfd" data-pua="sluit">Oké</button>`};
  function teken(){
    const w=wieFn();if(w!==wie){wie=w;af&&af();af=null;v=null;vraag=null;ooit=false;gezien=new Set(lees());if(wie)af=net.on(pad(),x=>{const q=parse(x);/* na verversen: een verstuurde kaart die nog niet verwerkt is */if(q&&q.k&&!vraag&&K[q.z]){vraag=q;v={soort:'wacht',k:q.k,z:q.z,d:q.d};tik=Date.now()}teken()})}
    const aan=!!(p&&s&&wie&&pl(wie)),l=aan?mijn().filter(c=>K[c.z]):[],b=bezig(),u=aan&&inzet();
    if(aan){
      /* is mijn verstuurde kaart verwerkt? */
      if(vraag){if(u&&u.k===vraag.k){const z=vraag.z;vraag=null;v={soort:'klaar',z,k:u.k};tril([60,60,120]);clearTimeout(uit);uit=setTimeout(()=>{if(v&&v.soort==='klaar')sluit()},9000)}
        else if(p.nee&&p.nee[wie]&&p.nee[wie].id===vraag.id){v={soort:'nee',t:p.nee[wie].t};vraag=null;tril(200)}
        else if(!kaart(vraag.k)){vraag=null;v=null}}
      /* staat er iets open dat niet meer kan */
      if(v&&(v.soort==='kies'||v.soort==='zeker')&&!mag())v=kaart(v.k)?{soort:'nee',t:'De ronde is al begonnen.'}:null;
      if(v&&b&&v.soort!=='wacht')v=null;
      /* nieuwe kaart: groot laten zien, een keer */
      const nw=l.filter(c=>!gezien.has(c.k));if(nw.length&&!b&&!v&&!vraag){const c=nw[0];gezien.add(c.k);bewaar();v={soort:'nieuw',z:c.z,k:c.k};tril([80,60,80,60,200])}
    }else if(v&&v.soort!=='wacht')v=null;
    const m=aan&&mag()&&!vraag;houder.classList.toggle('pu-ruimte',!b&&(l.length>0||!!u));houder.classList.toggle('pu-klein',b&&l.length>0);houder.style.setProperty('--pun',l.length);
    mini.innerHTML=b?l.map(c=>`<i style="background:${K[c.z].kl}">${{p1:'DRS',p2:'UC',p3:'TS'}[c.z]}</i>`).join(''):'';
    const r=b?'':(m?'<p class="pu-nu">Zet in!</p>':'')+l.map(c=>`<button data-puk="${esc(c.k)}" class="${m?'mag':''} ${vraag&&vraag.k===c.k?'onderweg':''}">${PUK.svg(c.z)}</button>`).join('')+(u&&K[u.z]?`<div class="pu-ing">${PUK.svg(u.z)}<span>Ingezet</span></div>`:'');
    const h=v?V[v.soort]():'';const n=JSON.stringify([r.replace(/pk\d+/g,''),h.replace(/pk\d+|b\d+/g,'')]);if(n===html)return;html=n;rek.innerHTML=r;vel.hidden=!v;vel.innerHTML=v?`<div class="pu-in ${v.soort}">${h}</div>`:''}
  /* pointerdown op een kaart mag niet bij het spel eronder komen */
  el.addEventListener('pointerdown',e=>e.stopPropagation());
  el.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.puk){const c=kaart(d.puk);if(!c||vraag)return;return open(!mag()?{soort:'info',z:c.z,k:c.k}:{soort:c.z==='p1'?'zeker':'kies',z:c.z,k:c.k})}
    /* een dubbele tik mag nooit door twee schermen heen schieten */
    if(!v||Date.now()-tik<450)return;
    if(d.pud){if(mag()&&doelen(v.z).includes(d.pud))open({...v,soort:'zeker',d:d.pud})}
    else if(d.pua==='ja')verstuur();else if(d.pua==='opnieuw')open({...v,soort:'kies',d:null});
    else if(d.pua==='intrek'){net.weg(pad());vraag=null;sluit()}
    else if(d.pua==='sluit')sluit()});
  net.on('pu/s',x=>{p=parse(x);teken()});net.on('s',x=>{s=parse(x)||s;teken()});net.on('j/s',x=>{j=parse(x);teken()});
  setInterval(teken,700);
  return {teken,get stand(){return p}}}

/* ---------- kwalificatie op de spelerstelefoon ----------
   KwTel(houder,net,()=>speler-id) in telefoon.html, na de andere lagen.
   Leest kw (geschreven door de bediening): {k,fase:'klaar'|'loopt'|'uit',at,lead,doel,wie:[ids],gestopt:[ids],res:{id:{ms,pl}}}. at = databasetijd van de start; lampen uit op at+lead.
   Schrijft kwin/<speler>: {k,ms,t}, en herhaalt dat tot de bediening het heeft. Meet op de telefoon zelf vanaf het moment dat de lampen hier uitgaan. */
function KwTel(houder,net,wieFn){
  const el=document.createElement('div');el.className='tel1 kwt';el.hidden=true;el.innerHTML='<div class="th"></div><div class="tm"></div>';houder.append(el);const th=el.children[0],tm=el.children[1],LS='gp:kw';
  let d=null,s=null,html='',nul=0,nulk='',vroeg=0,tst=0;
  let mijn=null;try{mijn=JSON.parse(localStorage.getItem(LS))}catch{}
  const wie=()=>wieFn(),doe=()=>[].concat(d?.wie||[]).includes(wie()),nm=id=>s?.pl.find(p=>p.id===id)?.n||'?',doel=()=>d.doel||10000,gestopt=()=>[].concat(d.gestopt||[]).includes(wie())||!!d.res?.[wie()],
    ik=()=>mijn&&d&&mijn.k===d.k&&mijn.w===wie()?mijn:null,uitOp=()=>(d.at||0)+(d.lead||0);
  const stuur=()=>{const m=ik();if(m&&d.fase==='loopt'&&!gestopt()){tst=Date.now();net.set('kwin/'+wie(),JSON.stringify({k:m.k,ms:m.ms,t:net.now()}))}};
  const stop=ms=>{mijn={k:d.k,w:wie(),ms:Math.round(ms)};try{localStorage.setItem(LS,JSON.stringify(mijn))}catch{}try{navigator.vibrate?.(60)}catch{}stuur();teken()};
  /* lampen: zelfde ritme als op tv */
  const lamp=n=>{const st=Math.min(700,((d.lead||4300)-900)/4.6);return n>=uitOp()?-1:Math.max(0,Math.min(5,1+Math.floor((n-d.at-400)/st)))};
  const mid=(kop,sub='')=>`<div class="mid">${band(s.pl.find(p=>p.id===wie()))}<h2>${kop}</h2>${sub?`<p>${sub}</p>`:''}</div>`;
  const uitslag=()=>{const r=d.res?.[wie()];if(!r||typeof r.ms!=='number')return '';const v=(r.ms-doel())/1000,a=Math.abs(v).toFixed(2).replace('.',',');
    return `<div class="mid">${band(s.pl.find(p=>p.id===wie()))}<h2>${r.pl===1?'Gefeliciteerd, je bent 1e!':r.pl?`Je bent ${r.pl}e`:'Jouw tijd'}</h2><b class="kw-t">${komma(r.ms)}</b><p>${r.ms>=2*doel()?'Je hebt niet gestopt':v===0?'Precies raak':a+' seconden te '+(v<0?'vroeg':'laat')}</p></div>`};
  const inhoud=n=>{
    if(d.fase==='uit')return uitslag()||mid('Kwalificatie','Kijk op de tv voor de uitslag');
    if(!doe()){const l=[].concat(d.wie||[]);const u=uitslag();if(u)return u;return mid(l.length?esc(en(l.map(nm)))+(l.length>1?' zijn':' is')+' aan de beurt':'Kwalificatie','Niet hardop meetellen')}
    if(d.fase==='klaar')return mid('Jij bent aan de beurt',`Stop precies op ${doel()/1000} seconden. De tijd start als de lampen uitgaan. Kijk van de tv af.`);
    if(ik()||gestopt())return mid('Gestopt','Kijk op de tv');
    const i=lamp(n);if(i<0)return `<h2 class="kw-k">Stop op ${doel()/1000} seconden</h2><button class="kw-stop" data-kw>STOP</button><p class="kw-v">&nbsp;</p>`;
    return `<div class="mid"><h2>Let op de lampen</h2><div class="kw-l">${[0,1,2,3,4].map(q=>`<i class="${q<i?'aan':''}"></i>`).join('')}</div><p>Gaan ze uit, dan loopt de tijd. Stop op ${doel()/1000} seconden.</p></div>`};
  const teken=()=>{const p=s&&wie()&&s.pl.find(q=>q.id===wie());const zie=!!(p&&d&&d.k&&['klaar','loopt','uit'].includes(d.fase));el.hidden=!zie;if(!zie){html='';return}
    const n=net.now();
    if(d.fase==='loopt'&&n>=uitOp()&&nulk!==d.k){nulk=d.k;const te=n-uitOp();nul=performance.now()-(te>1000?te:0)}
    zetTeam(el,p.c);const h=inhoud(n);if(h===html)return;const vorig=html;html=h;tm.innerHTML=h;const t=`${band(p)}${esc(p.n)}<span>Kwalificatie</span>`;if(!vorig||th.dataset.p!==p.id+p.c){th.innerHTML=t;th.dataset.p=p.id+p.c}};
  const druk=e=>{const b=e.target.closest('[data-kw]');if(!b||!d||d.fase!=='loopt'||nulk!==d.k||ik())return;e.preventDefault();const nu=performance.now(),ts=e.timeStamp,ms=(ts>0&&ts<=nu&&nu-ts<400?ts:nu)-nul;
    if(ms<4000){const v=tm.querySelector('.kw-v');if(v)v.textContent='Dat is veel te vroeg, telt niet';return}stop(Math.min(ms,2*doel()))};
  el.addEventListener('pointerdown',druk);el.addEventListener('contextmenu',e=>e.preventDefault());
  net.on('kw',v=>{const n=parse(v);d=n&&n.k?n:null;if(d){d.at=d.at||d.start||0;if(d.klaar===true)d.fase='uit'}teken();stuur()});net.on('s',v=>{const n=parse(v);if(n){s=n;teken()}});
  const lus=()=>{requestAnimationFrame(lus);if(!d||d.fase!=='loopt'||!s)return;teken();if(!doe()||el.hidden)return;
    if(nulk===d.k&&!ik()&&!gestopt()&&performance.now()-nul>=2*doel())stop(2*doel());if(ik()&&!gestopt()&&Date.now()-tst>1500)stuur()};
  lus();setInterval(()=>{if(d&&(d.fase!=='loopt'||document.hidden))teken()},700)}

/* ---------- persoonlijke uitslag en shots weggeven op de spelerstelefoon ----------
   PersTel(houder,net,()=>speler-id), na PUTel. Leest 'pers' (geschreven door de bediening van Ivo), schrijft alleen 'persin/<speler>'. */
function PersTel(houder,net,wieFn){
  const el=document.createElement('div');el.className='ps-vel';el.hidden=true;houder.append(el);
  let d=null,wie=null,html='',dicht='',soort=0,naar=[],vraag=null,af=null,tik=0;
  const RANG=['','eerste','tweede','derde','vierde','vijfde','zesde'],W=(n,k)=>`${n} ${k==='licht'?'lichte':k==='zwaar'?'zware':'middel'} ${n===1?'shot':'shots'}`;
  const tel=l=>['zwaar','middel','licht'].map(k=>[l.filter(x=>x===k).length,k]).filter(x=>x[0]).map(x=>W(...x)).join(' en ');
  const nm=id=>esc(((d&&d.sp||[]).find(x=>x.id===id)||{n:'?'}).n);
  const teken=()=>{const w=wieFn();if(w!==wie){wie=w;soort=0;naar=[];vraag=null;af&&af();af=null;if(wie)af=net.on('persin/'+wie,v=>{let q=null;try{q=v?parse(v):null}catch{}/* na verversen: verstuurd maar nog niet verwerkt */if(q&&q.to&&!vraag){vraag=q;teken()}})}
    const m=d&&wie&&d.p&&d.p[wie],sl=d?d.k+':'+(m&&m.geef?'g':'')+(m&&m.gaf?'d':''):'';
    if(!m){el.hidden=true;html='';vraag=null;soort=0;naar=[];return}
    if(m.gaf||!m.geef||vraag&&vraag.k!==d.k)vraag=null;
    if(dicht===sl&&!m.geef){el.hidden=true;html='';return}
    const een=m.pl===1,top=`<p class="ps-spel">${esc(d.t)}</p><div class="ps-pl ${m.geef?'klein ':''}${een?'een':''}">${m.pl}<small>e</small></div><h2>${een?(m.duo?'Gefeliciteerd, jullie zijn eerste!':'Gefeliciteerd, je bent eerste!'):`${m.duo?'Jullie zijn':'Je bent'} ${RANG[m.pl]||m.pl+'e'} geworden`}</h2>${m.pu?`<p>Je hebt een power-up verdiend: <b>${esc(m.pu)}</b></p>`:''}${m.neem&&m.neem.length?`<p class="ps-neem">Jij neemt ${tel(m.neem)}</p>`:''}`;
    let h;
    if(vraag)h=`<h2>Even doorgeven</h2><p>${tel(vraag.to.map(()=>vraag.w))} voor ${[...new Set(vraag.to)].map(nm).join(' en ')}.</p>${Date.now()-tik>7000?'<p>Dit duurt lang. Zeg het even tegen Ivo.</p><button class="hfd" data-ps="weer">Opnieuw kiezen</button>':''}`;
    else if(m.geef){const o=m.geef.o[soort]||m.geef.o[0],vol=id=>naar.filter(x=>x===id).length>=((m.geef.r||{})[id]??4);
      h=top+`<p><b>Jij mag shots weggeven.</b>${m.geef.o.length>1?' Kies wat:':` ${W(o[0],o[1])}.`}</p>${m.geef.o.length>1?`<div class="ps-o n${m.geef.o.length}">${m.geef.o.map((x,i)=>`<button data-pso="${i}" class="${i===soort?'aan':''}">${W(x[0],x[1])}</button>`).join('')}</div>`:''}<p>${naar.length<o[0]?`Tik aan wie ${o[0]===1?'hem krijgt':`ze krijgen, nog ${o[0]-naar.length}`}`:'Klopt dit?'}</p>
      <div class="ps-wie">${d.sp.filter(x=>x.id!==wie).map(x=>{const n=naar.filter(y=>y===x.id).length;return `<button data-psw="${x.id}" style="--k:${esc(x.k)}" ${!n&&(naar.length>=o[0]||vol(x.id))?'disabled':''}>${esc(x.n)}${n?`<b>${n}</b>`:''}</button>`}).join('')}</div><button class="hfd ps-onder" data-ps="geef" ${naar.length===o[0]?'':'disabled'}>Geef weg</button>`}
    else h=top+(m.gaf?`<p>Jij gaf ${tel(m.gaf.to.map(()=>m.gaf.w))} aan ${[...new Set(m.gaf.to)].map(nm).join(' en ')}.</p>`:'')+'<button class="hfd" data-ps="dicht">Oké</button>';
    el.hidden=false;if(h!==html){html=h;el.innerHTML=`<div class="ps-in">${h}</div>`}el.dataset.sl=sl};
  el.addEventListener('pointerdown',e=>e.stopPropagation());
  el.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||b.disabled||!d)return;const m=d.p[wie],q=b.dataset;
    if(q.ps==='dicht')dicht=el.dataset.sl;
    else if(q.ps==='weer'){vraag=null;net.weg('persin/'+wie)}
    else if(m&&m.geef){const o=m.geef.o[soort]||m.geef.o[0];
      if(q.pso!=null){soort=+q.pso;naar=[]}
      else if(q.psw){const vol=naar.filter(x=>x===q.psw).length>=((m.geef.r||{})[q.psw]??4);if(naar.length<o[0]&&!vol)naar.push(q.psw);else naar=naar.filter(x=>x!==q.psw)}
      else if(q.ps==='geef'&&naar.length===o[0]){vraag={id:uid(),k:d.k,w:o[1],to:naar};tik=Date.now();naar=[];net.set('persin/'+wie,JSON.stringify(vraag));try{navigator.vibrate&&navigator.vibrate(60)}catch{}}}
    teken()});
  let oud='';net.on('pers',v=>{let n=null;try{n=v?parse(v):null}catch{}if((n&&n.k)!==oud){oud=n&&n.k;soort=0;naar=[];if(n&&n.p&&n.p[wieFn()])try{navigator.vibrate&&navigator.vibrate([80,60,160])}catch{}}d=n;teken()});
  setInterval(teken,700);try{NuTel(houder,net,wieFn)}catch(e){}return{teken}}

/* ---------- wat er nu bezig is ----------
   Zolang er geen telefoonspel loopt ligt dit scherm over het laatste telefoonspel. Leest 'info' (geschreven door de bediening) en 's'. */
function NuTel(houder,net,wieFn){
  const el=document.createElement('div');el.className='nu-vel';el.hidden=true;houder.append(el);let i=null,s=null,html='';
  const teken=()=>{const w=wieFn(),p=w&&s&&(s.pl||[]).find(x=>x.id===w);
    /* naam of team nog niet gekozen, of er is intussen toch een spel gestart: niets eroverheen */
    const nieuw=s&&i&&i.sk!=null&&s.k!==i.sk&&!['lobby','eind'].includes(s.g==='lobby'?'lobby':s.ph);
    if(!i||!i.nu||!p||('pvast' in s&&!p.gk)||nieuw){el.hidden=true;return}
    const nm=x=>esc(((s.pl||[]).find(q=>q.id===x)||{n:x==='ivo'?'Ivo':''}).n),b=(i.beurt||[]).map(nm).filter(Boolean),ik=(i.beurt||[]).includes(w),m=i.per&&i.per[w];
    const h=`<div class="nu-in"><h2>${esc(i.kop)}</h2><b class="nu-w">${esc(i.wat||'')}</b>${ik?'<p class="nu-b">Jij bent aan de beurt</p>':b.length?`<p>${b.join(' en ')} ${b.length>1?'zijn':'is'} aan de beurt</p>`:''}${i.regel?`<p>${esc(i.regel)}</p>`:''}${m?`<p class="nu-d">Jij speelt samen met <b>${esc(m)}</b></p>`:''}</div>`;
    if(h!==html){html=h;el.innerHTML=h}el.hidden=false};
  net.on('info',v=>{try{i=v?parse(v):null}catch(e){i=null}teken()});net.on('s',v=>{const n=parse(v);if(n){s=n;teken()}});setInterval(teken,700)}

var JEO_AAN=true;