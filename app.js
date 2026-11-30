
const P=[],cats=Object.keys(D);
cats.forEach(c=>D[c].split('\n').forEach(l=>{const [n,e,u,pr,s,col]=l.split('|');P.push({id:'p'+String(P.length+1).padStart(3,'0'),c,n,e,u,pr:+pr,s,col})}));

const E=(x,y,rx,ry,f,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${x2}/>`;
const R=(x,y,w,h,r,f,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`;
const Q=(d,f,x2='')=>`<path d="${d}" fill="${f}" ${x2}/>`;
const ball=(x,y,rx,ry,c,x2='')=>E(x,y,rx,ry,c,x2)+E(x,y,rx,ry,'url(#bl)',x2);
const solid=(d,c,g='bl')=>Q(d,c)+Q(d,`url(#${g})`);
const box=(x,y,w,h,r,c)=>R(x,y,w,h,r,c)+R(x,y,w,h,r,'url(#cy)');
function label(p,y,w){const n=p.n.replace(/ \(.*\)/,''),fs=Math.min(15,w*1.7/Math.max(n.length,6));
return R(100-w/2,y,w,40,4,'#fffdf6')+`<text x="100" y="${y+11}" text-anchor="middle" font-size="8" font-weight="700" fill="#0d5c3a">ষোলোআনা</text><text x="100" y="${y+26}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#222">${n}</text><text x="100" y="${y+36}" text-anchor="middle" font-size="8" fill="#555">${p.u}</text>`}
function art(p){const c=p.col,s=p.s;let o=E(100,178,66,9,'#000','opacity=".14"');
const at=(a,f)=>a.map(f).join('');
if(s=='sack')o+=solid('M52 38 L148 38 Q142 60 156 100 Q164 150 152 174 Q100 182 48 174 Q36 150 44 100 Q58 60 52 38Z',c,'cy')+R(52,26,96,14,3,c)+Q('M56 33H144','none','stroke="#fff" stroke-width="2" stroke-dasharray="3 3" opacity=".7"')+label(p,88,86);
else if(s=='bottle')o+=box(86,16,28,18,3,'#d33b2c')+solid('M88 32H112V46Q138 58 138 80V168Q138 178 126 178H74Q62 178 62 168V80Q62 58 88 46Z',c,'cy')+label(p,94,74);
else if(s=='jar')o+=box(60,40,80,22,5,'#b9933f')+box(52,60,96,116,18,c)+label(p,100,84);
else if(s=='can')o+=box(60,46,80,130,8,c)+E(100,46,40,9,'#cfd4d8')+E(100,46,30,6,'#a9b0b6')+label(p,92,76);
else if(s=='box')o+=Q('M52 44L70 30H164L146 44Z',c)+Q('M52 44L70 30H164L146 44Z','#fff','opacity=".3"')+Q('M146 44L164 30V158L146 176Z',c)+Q('M146 44L164 30V158L146 176Z','#000','opacity=".3"')+R(52,44,94,132,2,c)+`<g transform="translate(-1 0)">${label(p,82,84)}</g>`+E(99,150,26,12,'#fff','opacity=".35"');
else if(s=='tube')o+=solid('M46 62H154L134 156H66Z',c,'cy')+R(44,52,112,12,2,c)+box(78,154,44,24,4,'#eee')+label(p,86,72);
else if(s=='bar')o+=R(36,78,128,82,22,c)+R(36,78,128,82,22,'url(#bl)')+label(p,98,80);
else if(s=='round')o+=at([[68,108,36],[134,112,34],[100,142,38],[102,78,30]],([x,y,r])=>ball(x,y,r,r*.94,c)+E(x,y-r*.8,4,2,'#4d5a22'));
else if(s=='apple')o+=at([[72,128,38],[132,130,36],[102,88,34]],([x,y,r])=>solid(`M${x} ${y-r*.75}C${x+r*1.3} ${y-r*1.3} ${x+r*1.3} ${y+r} ${x} ${y+r*.85}C${x-r*1.3} ${y+r} ${x-r*1.3} ${y-r*1.3} ${x} ${y-r*.75}Z`,c)+Q(`M${x} ${y-r*.7}q0-14 9-18`,'none','stroke="#5a3a1c" stroke-width="4"'));
else if(s=='onion')o+=at([[68,122,34],[132,128,36],[102,92,32]],([x,y,r])=>solid(`M${x} ${y-r-16}Q${x+6} ${y-r} ${x+r} ${y}Q${x+r} ${y+r} ${x} ${y+r}Q${x-r} ${y+r} ${x-r} ${y}Q${x-6} ${y-r} ${x} ${y-r-16}Z`,c)+Q(`M${x} ${y-r}Q${x-r} ${y} ${x} ${y+r}M${x} ${y-r}Q${x+r} ${y} ${x} ${y+r}`,'none','stroke="#000" opacity=".18"'));
else if(s=='long')o+=at([[72,-24],[104,-6],[134,14]],([x,a])=>`<g transform="rotate(${a+18} ${x} 105)">`+ball(x,106,19,66,c)+R(x-5,32,10,14,3,'#58762c')+'</g>');
else if(s=='chili')o+=at([0,1,2,3,4,5,6],i=>`<g transform="rotate(${-60+i*20} 100 150)">`+solid(`M94 52Q116 90 103 148Q98 160 96 144Q102 96 88 58Z`,c,'cy')+R(87,44,8,14,3,'#4d6b25')+'</g>');
else if(s=='carrot')o+=at([-28,0,28],a=>`<g transform="rotate(${a} 100 120)">`+Q('M100 52q-18-34-4-34q6 8 4 22q6-28 18-20q-4 14-18 32','#3f8f2f')+solid('M82 56Q100 44 118 56Q110 120 100 174Q90 120 82 56Z',c,'cy')+'</g>');
else if(s=='ginger')o+=at([[78,122,38,24],[122,112,34,22],[104,142,40,22],[142,134,18,26],[64,96,16,24],[108,84,15,24]],([x,y,a,b])=>ball(x,y,a,b,c));
else if(s=='pumpkin')o+=at([[58,36],[142,36],[78,38],[122,38],[100,36]],([x,r])=>ball(x,120,r,56,c))+R(93,50,14,22,4,'#5d6f2a');
else if(s=='cauli'||s=='cabbage'){o+=at([-70,-35,35,70],a=>`<g transform="rotate(${a} 100 150)">`+ball(100,102,30,56,'#5f9a3c')+'</g>');
 o+=s=='cauli'?at([[74,108],[126,108],[100,92],[86,132],[116,132],[100,115],[72,132],[128,132]],([x,y])=>ball(x,y,24,22,c)):ball(100,116,58,54,c)+Q('M100 66Q70 110 100 168M100 90Q134 108 150 130M98 110Q70 118 52 108','none','stroke="#eef7d8" stroke-width="2.5"')}
else if(s=='leaf')o+=at([...Array(24).keys()],i=>{const x=52+(i*37)%96,y=48+(i*23)%76;return Q(`M100 170Q${(x+100)/2} 130 ${x} ${y}`,'none','stroke="#5c8a33" stroke-width="2"')+ball(x,y,15,11,c)})+R(82,146,36,11,3,'#c0392b');
else if(s=='banana')o+=at([0,1,2,3],i=>`<g transform="translate(${i*5} ${i*17})">`+solid('M42 56Q58 128 152 108L160 96Q150 90 142 94Q84 108 56 52Z',c)+'</g>')+R(36,48,18,18,5,'#6b5a1f');
else if(s=='grape')o+=Q('M100 52q-2-22 14-30','none','stroke="#6b4a22" stroke-width="5"')+at([[70,70],[100,66],[130,70],[56,94],[86,92],[116,94],[144,94],[70,118],[100,116],[130,118],[85,142],[115,142],[100,166]],([x,y])=>ball(x,y,18,18,c));
else if(s=='pine')o+=at([-45,-22,0,22,45],a=>`<g transform="rotate(${a} 100 78)">`+Q('M91 78L100 16L109 78Z','#3f7d35')+'</g>')+ball(100,124,46,56,c)+Q('M62 94L132 172M58 126L108 178M80 74L146 146M138 94L68 172M142 126L92 178M120 74L54 146','none','stroke="#7a4f0c" stroke-width="2" opacity=".55"');
else if(s=='fish')o+=at([[0,0],[1,52]],([i,d])=>`<g transform="translate(${i*8} ${d-24})">`+solid('M30 100Q70 60 134 92L172 70Q162 100 172 130L134 108Q70 140 30 100Z',c)+E(52,95,6,6,'#fff')+E(52,95,3,3,'#111')+Q('M70 82Q82 100 70 118','none','stroke="#000" opacity=".3" stroke-width="2"')+Q('M80 100H140','none','stroke="#fff" opacity=".6" stroke-width="2"')+'</g>');
else if(s=='shrimp')o+=at([[0,0],[38,40],[-22,52]],([a,b])=>`<g transform="translate(${a} ${b-18})">`+Q('M62 104Q66 58 112 66Q142 76 130 108','none',`stroke="${c}" stroke-width="22" stroke-linecap="round"`)+Q('M62 104Q66 58 112 66Q142 76 130 108','none','stroke="#fff" stroke-width="22" stroke-dasharray="2 12" opacity=".55"')+Q('M62 100q-30 8-34 40M62 100q-18 20-12 42','none',`stroke="${c}" stroke-width="2"`)+'</g>');
else if(s=='chicken')o+=E(100,152,80,24,'#dfe3e6')+ball(100,116,56,44,c)+ball(58,130,22,28,c,'transform="rotate(40 58 130)"')+ball(142,130,22,28,c,'transform="rotate(-40 142 130)"')+R(40,148,12,20,6,'#f4ead8')+R(148,148,12,20,6,'#f4ead8');
else if(s=='meat')o+=E(100,140,82,36,'#dfe3e6')+at([[72,120],[122,114],[98,144],[136,142],[66,148],[98,96]],([x,y],i)=>solid(`M${x-26} ${y}Q${x-18} ${y-28} ${x+8} ${y-22}Q${x+30} ${y-8} ${x+20} ${y+14}Q${x-6} ${y+28} ${x-26} ${y}Z`,c)+Q(`M${x-14} ${y-6}q12-10 26 2`,'none','stroke="#f3d9d4" stroke-width="3"'));
else if(s=='egg')o+=R(24,104,152,68,10,'#a99a86')+at([[54,92],[100,92],[146,92],[54,130],[100,130],[146,130]],([x,y])=>E(x,y+22,23,9,'#000','opacity=".18"')+ball(x,y,21,27,c));
else if(s=='lip')o+=box(76,112,48,64,5,'#2b2b30')+box(80,90,40,24,2,'#d8b45a')+solid('M84 90V52L116 34V90Z',c,'cy')+label(p,124,66);
else if(s=='nail')o+=box(84,30,32,70,5,'#222')+box(60,98,80,78,22,c)+label(p,116,70);
else if(s=='pencil')o+=[78,122].map((x,i)=>`<g transform="rotate(${i?12:-12} ${x} 105)">`+box(x-10,48,20,128,6,c)+box(x-10,48,20,18,3,'#d8b45a')+Q(`M${x-10} 48L${x} 20L${x+10} 48Z`,'#c9a27a')+Q(`M${x-4} 32L${x} 20L${x+4} 32Z`,c)+'</g>').join('')+label(p,100,84);
else if(s=='compact'||s=='palette'){o+=R(40,24,120,76,14,'#2b2b30')+R(52,34,96,56,8,'#b9c7d1')+R(40,98,120,78,14,'#34343a');
o+=s=='compact'?ball(100,123,46,20,c):['#e8c1a8','#c98a6c',c,'#4a2f35'].map((k,i)=>R(48+i*27,106,23,30,4,k)).join('');o+=label(p,136,84)}
else if(s=='perfume')o+=box(82,22,36,34,5,'#d8b45a')+box(91,54,18,16,2,'#bbb')+box(52,68,96,108,16,c)+label(p,102,78);
else if(s=='bread')o+=solid('M40 84Q40 46 78 56Q100 40 122 56Q160 46 160 84Q160 96 150 100V166Q150 174 140 174H60Q50 174 50 166V100Q40 96 40 84Z',c)+label(p,108,80);
return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.n} ${p.u}" font-family="Hind Siliguri,sans-serif">${o}</svg>`}
const pic=p=>`<img src="photos/${p.id}.jpg" data-id0="${p.id}" alt="${p.n} ${p.u}">`;
document.addEventListener('error',e=>{const i=e.target;if(i.dataset&&i.dataset.id0)i.outerHTML=art(P.find(p=>p.id==i.dataset.id0))},true);

const $=i=>document.getElementById(i),bn=n=>n.toLocaleString('bn-BD'),tk=n=>'৳'+bn(n);
let cart={},cat='সব',view='cart';
try{cart=JSON.parse(localStorage.getItem('soloana'))||{}}catch(e){}
const byId=Object.fromEntries(P.map(p=>[p.id,p]));
const items=()=>Object.entries(cart).filter(([i])=>byId[i]).map(([i,q])=>({...byId[i],q}));
const ctl=id=>cart[id]?`<div class="qty"><button class="alt" data-d="-1" data-id="${id}" aria-label="কমান">−</button><strong>${bn(cart[id])}</strong><button data-d="1" data-id="${id}" aria-label="বাড়ান">+</button></div>`:`<button data-d="1" data-id="${id}">ব্যাগে নিন</button>`;
const cards={};
P.forEach(p=>{const el=document.createElement('article');el.className='p';el.innerHTML=`<button class="shot" data-view="${p.id}">${pic(p)}</button><div class="info"><b>${p.n}</b><span>${p.u}</span><div class="price">${tk(p.pr)}</div><div class="c"></div></div>`;cards[p.id]=el});
function show(){const q=$('q').value.trim().toLowerCase(),s=+$('sort').value;
let l=P.filter(p=>(q?(p.n+' '+p.e+' '+p.c).toLowerCase().includes(q):cat=='সব'||p.c==cat));
if(s)l.sort((a,b)=>(a.pr-b.pr)*s);
$('grid').replaceChildren(...l.map(p=>cards[p.id]));
$('found').textContent=l.length?bn(l.length)+'টি পণ্য':'কিছু পাওয়া যায়নি। অন্য নামে খুঁজুন।'}
function sync(){P.forEach(p=>cards[p.id].querySelector('.c').innerHTML=ctl(p.id));
const it=items();$('cnt').textContent=bn(it.reduce((a,x)=>a+x.q,0));$('sum').textContent=tk(it.reduce((a,x)=>a+x.q*x.pr,0));
try{localStorage.setItem('soloana',JSON.stringify(cart))}catch(e){}}
function bag(){view='cart';const it=items(),sub=it.reduce((a,x)=>a+x.q*x.pr,0),fee=sub>=1500||!sub?0:60;
$('dlg').innerHTML=`<div class="row"><h2 style="margin:0">আপনার ব্যাগ</h2><button class="alt" data-x>বন্ধ</button></div>`+(it.length?it.map(x=>`<div class="row"><div>${x.n}<br><small>${x.u} · ${tk(x.pr*x.q)}</small></div><div style="width:120px">${ctl(x.id)}</div></div>`).join('')+`<p>পণ্য ${tk(sub)} · ডেলিভারি ${tk(fee)} <small>(১৫০০ টাকার উপরে ফ্রি)</small><br><strong class="price">মোট ${tk(sub+fee)}</strong></p><form id="f"><input id="nm" required placeholder="নাম" aria-label="নাম"><input id="ph" required inputmode="tel" pattern="01[3-9][0-9]{8}" title="১১ সংখ্যার মোবাইল নম্বর, ইংরেজিতে" placeholder="মোবাইল (01XXXXXXXXX)" aria-label="মোবাইল"><input id="ad" required placeholder="ঠিকানা" aria-label="ঠিকানা"><select id="pay" aria-label="পেমেন্ট"><option>ক্যাশ অন ডেলিভারি</option><option>বিকাশ (ডেলিভারির সময়)</option></select><button>অর্ডার স্লিপ বানান</button></form>`:'<p>ব্যাগ খালি। পণ্যের নিচে “ব্যাগে নিন” চাপুন।</p>')}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.d){const id=b.dataset.id;cart[id]=(cart[id]||0)+ +b.dataset.d;if(cart[id]<1)delete cart[id];sync();if($('dlg').open&&view=='cart')bag();else if($('dlg').open)$('dc').innerHTML=ctl(id)}
else if(b.dataset.view){const p=byId[b.dataset.view];view='item';$('dlg').innerHTML=`<div style="background:var(--shot);border-radius:10px">${pic(p)}</div><h2>${p.n}</h2><p>${p.c} · ${p.u}<br><strong class="price">${tk(p.pr)}</strong></p><div id="dc">${ctl(p.id)}</div><p><button class="alt" data-x>বন্ধ</button></p>`;$('dlg').showModal()}
else if(b.id=='open'){bag();$('dlg').showModal()}
else if('x'in b.dataset)$('dlg').close();
else if(b.dataset.cat){cat=b.dataset.cat;$('q').value='';chips();show()}
else if(b.id=='copy'){const t=$('slip');t.select();navigator.clipboard?.writeText(t.value).then(()=>b.textContent='কপি হয়েছে',()=>b.textContent='লেখা সিলেক্ট করা আছে, নিজে কপি করুন')}});
document.addEventListener('submit',e=>{e.preventDefault();const it=items(),sub=it.reduce((a,x)=>a+x.q*x.pr,0),fee=sub>=1500?0:60;
const t=`ষোলোআনা সুপার শপ - অর্ডার\nনাম: ${$('nm').value}\nমোবাইল: ${$('ph').value}\nঠিকানা: ${$('ad').value}\nপেমেন্ট: ${$('pay').value}\n\n`+it.map(x=>`${x.n} (${x.u}) × ${bn(x.q)} = ${tk(x.q*x.pr)}`).join('\n')+`\n\nডেলিভারি: ${tk(fee)}\nমোট: ${tk(sub+fee)}`;
view='slip';$('dlg').innerHTML=`<h2>অর্ডার স্লিপ তৈরি</h2><p>অর্ডার এখনও পাঠানো হয়নি। কপি করে দোকানে পাঠান।</p><textarea id="slip" rows="12" readonly></textarea><p><button id="copy">কপি করুন</button> <button class="alt" data-x>বন্ধ</button></p>`;$('slip').value=t});
function chips(){$('chips').innerHTML=['সব',...cats].map(c=>`<button data-cat="${c}" aria-pressed="${c==cat}">${c}</button>`).join('')}
$('q').oninput=show;$('sort').onchange=show;
chips();sync();show();
