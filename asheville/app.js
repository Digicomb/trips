/* Asheville trip. The first day is set at the top of plan.js. Drive times and stops come from data.js (built by layers.py). All times Eastern. */
const $=id=>document.getElementById(id),T=window.TRIP,DAYS=T.days,MIN=6e4,
 OFF=new Date(START+'T17:00:00Z').toLocaleString('en-US',{timeZone:'America/New_York',timeZoneName:'longOffset'}).match(/GMT(.*)$/)[1];
DAYS.forEach((d,i)=>d.date=new Date(Date.parse(START)+i*864e5).toISOString().slice(0,10));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get:k=>{try{return localStorage.getItem('at-'+k)}catch(e){return null}},set:(k,v)=>{try{v==null?localStorage.removeItem('at-'+k):localStorage.setItem('at-'+k,v)}catch(e){}}};
// ?now=2027-02-05T13:00 pretends it's that time (Eastern), to try the page before the trip
const q=new URLSearchParams(location.search).get('now')||'',sim=/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(q)?q:null,skew=sim?new Date(sim+':00'+OFF)-Date.now():0,now=()=>Date.now()+skew;
const TZ={timeZone:'America/New_York'},hm=t=>new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',...TZ}),r5=t=>hm(Math.round(t/(5*MIN))*5*MIN);
const dur=m=>{m=Math.max(0,Math.round(m));const h=Math.floor(m/60);return[h&&h+' h',(m%60||!h)&&m%60+' min'].filter(Boolean).join(' ')};
const ymd=t=>new Date(t).toLocaleDateString('en-CA',TZ),wd=(d,o={weekday:'long'})=>new Date(d.date+'T12:00:00'+OFF).toLocaleDateString('en-US',{...o,...TZ});
if(sim){$('practice').hidden=false;$('ptime').textContent=new Date(now()).toLocaleString('en-US',{weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'2-digit',...TZ})}

/* header: sunset over the Blue Ridge, with butterflies. Drawn here, moved by CSS. */
{const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(23),n=(a,b)=>a+(b-a)*rnd();let f='',t='',w='',s='';
 for(let i=0;i<9;i++){const k=n(.55,1.15);f+=`<g class="fl" style="--x:${n(-70,70).toFixed(0)}px;--y:${n(-60,-15).toFixed(0)}px;animation-duration:${n(6,12).toFixed(1)}s;animation-delay:-${n(0,9).toFixed(1)}s"><g transform="translate(${[90,250,430,560,660,720,905,960,1090][i]} ${n(400,520).toFixed(0)}) rotate(${n(-25,25).toFixed(0)}) scale(${k.toFixed(2)})"><g class="wg" style="animation-duration:${n(.35,.7).toFixed(2)}s"><path d="M0 0C-5-15-19-15-17-4-16 3-5 3 0 0-9 3-13 13-6 13-1 12 0 5 0 0 0 5 1 12 6 13 13 13 9 3 0 0 5 3 16 3 17-4 19-15 5-15 0 0z" fill="#f08a2c" stroke="#3a1f24" stroke-width="1.800"/></g><path d="M0-5v13" stroke="#3a1f24" stroke-width="2.200" stroke-linecap="round"/></g></g>`}
 for(let i=0;i<34;i++)s+=`<circle class="gl" cx="${n(0,1200).toFixed(0)}" cy="${n(8,150).toFixed(0)}" r="${n(.7,1.7).toFixed(1)}" style="animation-duration:${n(1.5,4).toFixed(1)}s"/>`;
 /* the town in the valley: lit windows */
 [[640,34,46],[676,26,70],[704,40,52],[746,22,92],[770,34,60],[806,28,108],[836,38,66],[876,24,84],[902,42,48],[946,28,62]].forEach(([x,W,h],i)=>{const y=520-h;t+=`<path fill="${i%2?'#3a3560':'#322d55'}" d="M${x} ${y}h${W}v${h+30}h${-W}z"/><path fill="${i%2?'#8c4a4a':'#6e3f52'}" d="${i%3?`M${x-2} ${y}h${W+4}v-5h${-W-4}z`:`M${x-4} ${y+1}l${W/2+4} -20 ${W/2+4} 20z`}"/>`;for(let a=x+6;a<x+W-6;a+=9)for(let b=y+9;b<514;b+=13)if(rnd()<.62)w+=`<rect class="${rnd()<.18?'gl':''}" x="${a}" y="${b}" width="4.500" height="6.500" style="animation-duration:${n(2,6).toFixed(1)}s"/>`});
 const fir=(x,y,h)=>{const T=(k,a,b)=>`<path fill="${a}" d="M${x} ${y-h+k*h*.25}l${h*(.13+k*.05)} ${h*.33}h${-h*(.26+k*.1)}z"/><path fill="${b}" d="M${x} ${y-h+k*h*.25}l${h*(.07+k*.025)} ${h*.17}l${-h*.05} ${-h*.03}l${-h*.05} ${h*.05}l${-h*.06} ${-h*.03}z"/>`;return`<path fill="#1b2430" d="M${x-h*.025} ${y-h*.2}h${h*.05}v${h*.22}h${-h*.05}z"/>`+[2,1,0].map(k=>T(k,'#1d3a35','#35614c')).join('')};
 $('firs').innerHTML=[[24,596,150],[88,600,108],[150,598,74],[560,598,66],[606,600,96],[1000,600,92],[1052,598,140],[1112,600,112],[1172,598,160]].map(a=>fir(...a)).join('');
 $('town').innerHTML=t+`<g fill="#ffd98a">${w}</g>`;$('stars').innerHTML=s;$('fly').innerHTML=f;
 const fit=()=>$('scene').setAttribute('viewBox',innerWidth<=760?'595 0 400 600':'0 0 1200 600');fit();addEventListener('resize',fit)}

/* geometry and the plan for each day */
const hv=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[1]-a[1])*r/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin((b[0]-a[0])*r/2)**2;return 7917.6*Math.asin(Math.sqrt(x))};
DAYS.forEach(d=>{const c=d.route,u=[0];for(let i=1;i<c.length;i++)u.push(u[i-1]+hv(c[i-1],c[i]));const a=d.id==='d1'?3:0,z=d.id==='d4'?d.total-3:d.total,k=(z-a)/u[u.length-1];d.mi=u.map(x=>a+x*k);d.end=d.plan[d.plan.length-1][1]});
const where=(d,p,from=0)=>{let b=1e9,m=0;const k=Math.cos(p[1]*Math.PI/180);for(let j=1;j<d.route.length;j++){if(d.mi[j]<from)continue;const a=d.route[j-1],c=d.route[j],x=(c[0]-a[0])*k,y=c[1]-a[1],u=(p[0]-a[0])*k,v=p[1]-a[1],t=Math.max(0,Math.min(1,(u*x+v*y)/(x*x+y*y||1))),h=Math.hypot(u-t*x,v-t*y)*69.1;if(h<b){b=h;m=d.mi[j-1]+(d.mi[j]-d.mi[j-1])*t}}return{off:b,mi:m}};
const minAt=(d,mi)=>{const P=d.plan;for(let i=1;i<P.length;i++){const[a,s]=P[i-1],[b,e]=P[i];if(b>=mi)return b>a?s+(e-s)*Math.max(0,mi-a)/(b-a):s}return d.end};
const miAt=(d,m)=>{const P=d.plan;if(m<=0)return 0;for(let i=1;i<P.length;i++){const[a,s]=P[i-1],[b,e]=P[i];if(e>=m)return e>s?a+(b-a)*(m-s)/(e-s):b}return d.total};
const start=d=>{const v=store.get('left-'+d.id);return+new Date(`${d.date}T${/^\d\d:\d\d$/.test(v||'')?v:d.start}:00${OFF}`)};
let rows=[],gps=null;
// the best clue wins: this phone's position, then the last check-in, then the clock
function trip(){const t=now(),d=DAYS.find(x=>x.date===ymd(t));if(!d)return{t,phase:t<start(DAYS[0])?'before':'after'};
 let a={mi:0,t:start(d),by:'plan'};const L=rows.filter(r=>ymd(r.created_at)===d.date).pop();
 // the day loops pass the same roads twice, so look near where the plan says we are
 const near=(p,at)=>{const w=where(d,p,Math.max(0,miAt(d,(at-start(d))/MIN)-60));const s=d.stops.find(s=>Math.abs(s.mi-w.mi)<.8);return{...w,mi:s?s.mi:w.mi}};
 if(L){const at=+new Date(L.created_at),w=near([L.lon,L.lat],at);if(w.off<12&&at>=start(d)-36e5*3)a={mi:w.mi,t:at,by:'check-in'}}
 if(gps&&t-gps.t<20*MIN){const w=near(gps.p,t);if(w.off<12&&(t>=start(d)||w.mi>8))a={mi:w.mi,t:gps.t,by:'gps'}}
 const base=a.t-minAt(d,a.mi)*MIN,go=a.by!=='plan'||t>=a.t,mi=go?miAt(d,(t-base)/MIN):0;
 return{t,phase:!go?'morning':mi>=d.total-.6?'in':'road',d,mi,base,by:a.by,at:m=>base+minAt(d,m)*MIN,late:(base-start(d))/MIN}}
const nextDay=t=>DAYS.find(d=>start(d)>t);

/* clock */
function clock(){const s=trip(),dl=[];let h,edit=null;
 if(s.phase==='before'){const d=DAYS[0],n=Math.round((Date.parse(d.date)-Date.parse(ymd(s.t)))/864e5);h=n>1?`${n} days to go`:n===1?'We leave tomorrow':'Today’s the day';dl.push(['Leaving',`${wd(d,{weekday:'long',month:'long',day:'numeric'})}, ${hm(start(d))}`],['In Asheville',`about ${r5(start(d)+d.end*MIN)}`],['Driving',`${DAYS.reduce((a,x)=>a+x.total,0).toLocaleString('en-US')} miles over four days`]);edit=d}
 else if(s.phase==='after')h='Home, with sunsets to sort through';
 else{const d=s.d;edit=d;if(s.phase==='morning'){h=`${wd(d)}: ${d.from} to ${d.to===d.from?'the mountains and back':d.to}`;dl.push(['Leaving',hm(start(d))],['First stop',`${d.stops[0].n}, about ${r5(s.at(d.stops[0].mi))}`])}
  else if(s.phase==='in'){const n=nextDay(s.t);h=n?`In ${d.to} for the night`:'Home, with sunsets to sort through';if(n)dl.push(['Tomorrow',`${n.from} to ${n.to===n.from?'the mountains and back':n.to}, ${hm(start(n))}`])}
  else{const on=d.stops.find(x=>Math.abs(x.mi-s.mi)<.5),nx=d.stops.find(x=>x.mi>s.mi+.5);h=on?on.n:nx?`Next: ${nx.n}`:`On the way to ${d.to}`;if(on)dl.push(['Leave by',r5(s.at(on.mi)+on.min*MIN)]);if(nx)dl.push([on?'Then':'Arriving',on?`${nx.n}, about ${r5(s.at(nx.mi)+0)}`:`about ${r5(s.at(nx.mi))}`]);dl.push([d.to,`about ${r5(s.base+d.end*MIN)}, ${Math.round(d.total-s.mi)} miles`]);
   if(Math.abs(s.late)>=10)dl.push(['Against the plan',`${dur(Math.abs(s.late))} ${s.late>0?'behind':'ahead'}`]);dl.push(['Based on',{plan:'the plan','check-in':'the last check-in',gps:'where this phone is'}[s.by]])}}
 if(s.d&&SUN[s.d.id][1]&&s.t<sun(s.d.date)[1])dl.push(['Sunset',SUN[s.d.id][1]]);
 $('c1').textContent=h;$('c2').innerHTML=dl.map(x=>`<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join('');$('cl').hidden=!edit;
 if(edit){$('cll').textContent=`Leave ${wd(edit)} at`;const i=$('left');i.dataset.d=edit.id;if(document.activeElement!==i)i.value=store.get('left-'+edit.id)||edit.start;$('lreset').hidden=!store.get('left-'+edit.id)}
 document.querySelectorAll('[data-t]').forEach(e=>{const[i,m]=e.dataset.t.split('|'),d=DAYS[i];e.textContent=r5((s.d===d?s.base:start(d))+(m==='end'?d.end:m<0?0:minAt(d,+m))*MIN)});
 document.querySelectorAll('.day').forEach(e=>e.classList.toggle('today',!!s.d&&e.id==='d-'+s.d.id));
 const R=$('road'),box=s.d&&document.querySelector(`#d-${s.d.id} header`);R.hidden=!box;if(box&&R.parentNode!==box)box.append(R)}
$('left').onchange=e=>{const i=e.target;if(i.value){store.set('left-'+i.dataset.d,i.value);clock()}};$('lreset').onclick=()=>{store.set('left-'+$('left').dataset.d,null);clock()};

/* sunrise and sunset in Asheville, worked out for whatever the dates are */
function sun(date,la=35.5951,lo=-82.5515){const R=Math.PI/180,n=Math.round(Date.parse(date)/864e5+2440587.5-2451545+.5),J=n-lo/360,M=(357.5291+.98560028*J)%360,C=1.9148*Math.sin(M*R)+.02*Math.sin(2*M*R)+.0003*Math.sin(3*M*R),l=(M+C+282.9372)%360,tr=2451545+J+.0053*Math.sin(M*R)-.0069*Math.sin(2*l*R),dc=Math.asin(Math.sin(l*R)*Math.sin(23.44*R)),w=Math.acos((Math.sin(-.833*R)-Math.sin(la*R)*Math.sin(dc))/(Math.cos(la*R)*Math.cos(dc)))/R;return[-w,w].map(x=>(tr+x/360-2440587.5)*864e5)}
const SUN=Object.fromEntries(DAYS.map((d,i)=>{const[a,b]=sun(d.date);return[d.id,[i?hm(a):null,i<3?hm(b):null]]}));

const web=(q,n)=>{const u=q&&WEB.find(x=>q.startsWith(x[0]))?.[1];return u?`<a href="${u}" target="_blank" rel="noopener" aria-label="${esc(n)} website">Website</a>`:''};
const acts=(q,ph,n)=>q||ph?`<div class="act">${q?`<a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}" target="_blank" rel="noopener" aria-label="Directions to ${esc(n)}">Directions</a>`:''}${web(q,n)}${ph?`<a href="tel:+1${ph.replace(/\D/g,'')}">${ph}</a>`:''}</div>`:'';
const fill=(t,d)=>t.replace(/\{d([1-4])\}/g,(_,i)=>wd(DAYS[i-1])).replace('{rise}',()=>SUN[d.id][0]).replace('{set}',()=>SUN[d.id][1]);
// hours for the weekday this day falls on, with a warning when the place is closed
const hrs=(k,d)=>{if(!k||!d)return'';const h=HRS[k][new Date(d.date+'T12:00:00Z').getUTCDay()];return h?`<p class="hrs">${wd(d)}: ${h}</p>`:`<p class="hrs shut">${SHUT[k]||`Closed on ${wd(d)}s, so pick another day for this`}.</p>`};
const when=(w,d)=>{const m=/^(rise|set)-(\d+)$/.exec(w);return m?r5(sun(d.date)[m[1]==='set'?1:0]-m[2]*MIN):w};
// one-night events slot in by time of day; at: overrides that
const mins=(r,d)=>{const w=r.at||r.w;if(typeof w==='number'||w==='go'||w==='end')return(start(d)-Date.parse(`${d.date}T00:00:00${OFF}`))/MIN+(w==='go'?0:w==='end'?d.end:minAt(d,d.stops[w].mi));const m=/^(\d+):(\d\d) (AM|PM)$/.exec(when(w,d));return m?(m[1]%12+(m[3]==='PM'?12:0))*60+ +m[2]:1440};
const rowsFor=(d,x)=>{if(!d)return x.r;const R=[...x.r,...(d.id==='d2'||d.id==='d3'?[INDOORS]:[])];EVENTS.filter(e=>e.on.includes(d.date)&&!(d.id==='d4'&&e.k==='moon')).forEach(e=>{if(e.last&&d.id==='d4')e={...e,t:'Or stay for the parade',p:e.p+' '+e.last,at:'9:30 AM'};const t=mins(e,d),i=R.findIndex(r=>mins(r,d)>t&&r.k!=='sunset');R.splice(i<0?R.length:i,0,e)});return R};
$('dl').innerHTML=[...DAYS.map((d,i)=>[d,i,TX[d.id]]),[null,-1,TX.prep]].map(([d,i,x])=>`<article class="day" id="d-${d?d.id:'prep'}"><header><div class="d">${d?wd(d,{weekday:'long',month:'long',day:'numeric'}):x.h}</div><h3>${x.t}</h3><p>${x.p}</p>${d?`<p class="small" style="margin-top:8px">${d.total} miles${SUN[d.id].map((t,i)=>t?`<br>Sun${i?"set":"rise"} ${t}`:"").join("")}</p><p class="wx" data-wx="${d.id}"></p>`:''}</header><ol class="tl">${rowsFor(d,x).map(r=>{const s=typeof r.w==='number'?d.stops[r.w]:null,k=s?s.mi:r.w==='go'?-1:r.w==='end'?'end':null,p=r.p&&(d?fill(r.p,d):r.p);return`<li class="${s?.k||r.k||''}"><time${k!==null?` data-t="${i}|${k}"`:''}>${k===null?when(r.w,d):''}</time><div><h3>${r.t}</h3>${p?`<p>${p}</p>`:''}${hrs(r.hr,d)}${r.n?`<p class="note">${r.n}</p>`:''}${acts(r.q,r.ph,r.t)}${r.x?`<div class="act">${r.x.replaceAll('<a ','<a target="_blank" rel="noopener" ')}</div>`:''}${r.pl?`<ul class="pl">${r.pl.map(p=>`<li><b>${esc(p[0])}</b>${p[1]?'<br>'+p[1]:''}${hrs(p[4],d)}${acts(p[2],p[3],p[0])}</li>`).join('')}</ul>`:''}</div></li>`}).join('')}</ol></article>`).join('');
{const f={weekday:'long',month:'long',day:'numeric'};$('dates').textContent=`${wd(DAYS[0],f)} to ${wd(DAYS[3],f)}.`;$('navd').outerHTML=DAYS.map(d=>`<a href="#d-${d.id}">${wd(d,{weekday:'short'})}</a>`).join('')}

/* forecast: the Weather Service only looks about a week ahead */
const WX=Object.fromEntries(DAYS.map(d=>[d.id,['Asheville','GSP/56,75']]));
function weather(){const e=id=>document.querySelector(`[data-wx=${id}]`),days=Math.ceil((Date.parse(DAYS[0].date)-Date.now())/864e5);
 if(days>7){DAYS.forEach(d=>e(d.id).textContent='');e('d1').textContent='Forecasts appear here about a week before.';return}
 [...new Set(Object.values(WX).map(x=>x[1]))].forEach(async g=>{const mine=DAYS.filter(d=>WX[d.id][1]===g);try{const r=await fetch(`https://api.weather.gov/gridpoints/${g}/forecast`);if(!r.ok)throw 0;const p=(await r.json()).properties.periods;mine.forEach(d=>{const x=p.find(x=>x.isDaytime&&x.startTime.startsWith(d.date)),n=p.find(x=>!x.isDaytime&&x.startTime.startsWith(d.date));e(d.id).textContent=x?`${WX[d.id][0]}: ${x.shortForecast}, high ${x.temperature}°F${n?`, low ${n.temperature}°F`:''}`:''})}catch(_){mine.forEach(d=>e(d.id).textContent='Forecast isn’t loading right now.')}})}

/* live traffic for today's drive */
const tt=u=>fetch('https://api.tomtom.com/'+u+'key='+encodeURIComponent(window.TT_KEY)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
const ptAt=(d,m)=>{let i=d.mi.findIndex(x=>x>=m);if(i<0)i=d.route.length-1;return[d.route[i][1],d.route[i][0]]};
const LINKS={d1:'<a href="https://goky.ky.gov/">GoKY</a>, <a href="https://smartway.tn.gov/">SmartWay</a>, <a href="https://drivenc.gov/">DriveNC</a>',d2:'<a href="https://drivenc.gov/">DriveNC</a>, <a href="https://www.nps.gov/blri/planyourvisit/roadclosures.htm">Blue Ridge Parkway</a>',d3:'<a href="https://drivenc.gov/">DriveNC</a>, <a href="https://www.nps.gov/blri/planyourvisit/roadclosures.htm">Blue Ridge Parkway</a>',d4:'<a href="https://goky.ky.gov/">GoKY</a>, <a href="https://smartway.tn.gov/">SmartWay</a>, <a href="https://drivenc.gov/">DriveNC</a>'};
let run=0;async function traffic(){const s=trip(),me=++run,R=$('road'),put=(h,p,x='')=>R.innerHTML=`<h2>${h}</h2><p>${p}</p>${x}`;
 if(!s.d)return;
 if(s.phase==='in')return put('Parked for the night','Traffic starts again tomorrow.');
 const d=s.d,foot=`<p class="small" style="margin-top:10px">State road maps: ${LINKS[d.id]}.</p>`;
 if(!window.TT_KEY||sim)return put('Today’s roads',sim?'Live traffic is off in practice mode.':'Live drive times aren’t set up.',foot);
 try{const via=d.stops.filter(x=>x.mi>s.mi+2).map(x=>ptAt(d,x.mi)),pts=[ptAt(d,s.mi),...via,ptAt(d,d.total)],ahead=d.route.filter((c,i)=>d.mi[i]>=s.mi&&d.mi[i]<=s.mi+75),F=encodeURIComponent('{incidents{type,geometry{type,coordinates},properties{iconCategory,magnitudeOfDelay,delay,from,to}}}');
  const box=[Math.min(...ahead.map(p=>p[0]))-.02,Math.min(...ahead.map(p=>p[1]))-.02,Math.max(...ahead.map(p=>p[0]))+.02,Math.max(...ahead.map(p=>p[1]))+.02].map(x=>x.toFixed(3)).join(',');
  const[a,b]=await Promise.allSettled([tt(`routing/1/calculateRoute/${pts.map(p=>p.map(x=>x.toFixed(4)).join(',')).join(':')}/json?traffic=true&travelMode=car&routeRepresentation=summaryOnly&`),tt(`traffic/services/5/incidentDetails?bbox=${box}&fields=${F}&language=en-US&timeValidityFilter=present&`)]);if(me!==run)return;
  if(a.status==='rejected'&&b.status==='rejected')throw 0;let h='Today’s roads',p='Drive time isn’t available right now.';
  if(a.value){const r=a.value.routes[0].summary,w=(r.trafficDelayInSeconds||0)/60;h=w>=10?`About ${dur(w)} of delay ahead`:'Roads look clear ahead';p=`${dur(r.travelTimeInSeconds/60)} of driving left to ${d.to}, not counting stops.`}
  const L=(b.value?.incidents||[]).map(f=>{const g=f.geometry.coordinates,c=f.geometry.type==='Point'?g:g[g.length>>1],w=where(d,c,s.mi),x=f.properties,k={1:'Crash',8:'Road closed',11:'Flooding'}[x.iconCategory]||(x.iconCategory===6&&x.magnitudeOfDelay>=2?'Heavy traffic':null);return k&&w.off<.4&&w.mi>=s.mi-1?{k,mi:w.mi,x}:null}).filter(Boolean).sort((a,b)=>a.mi-b.mi).slice(0,5);
  put(h,p,(L.length?`<ul>${L.map(i=>`<li><b>${i.k}</b> about ${Math.max(1,Math.round(i.mi-s.mi))} miles ahead${i.x.from?`, near ${esc(i.x.from)}`:''}${i.x.delay?`, ${Math.round(i.x.delay/60)} min of delay`:''}</li>`).join('')}</ul>`:b.value?'<p class="small" style="margin-top:8px">No crashes or closures reported in the next 75 miles.</p>':'')+foot)
 }catch(e){if(me===run)put('Today’s roads','Live drive times aren’t available right now.',foot)}}

/* map */
const SB='https://trpfvlxoxsprjzenuhti.supabase.co/rest/v1/rpc/',KEY='sb_publishable_bCCBqRlktzqNmxtHXv2gRQ_NBcW0Qgr',rpc=(f,b)=>fetch(SB+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b)});
if(window.L){
const ll=c=>[c[1],c[0]],el=$('map'),map=L.map('map',{scrollWheelZoom:false,zoomSnap:.25,minZoom:5,maxZoom:16,maxBounds:T.bounds,maxBoundsViscosity:1});
map.attributionControl.setPrefix(false).addAttribution('AWS Terrain Tiles · Natural Earth · © OpenStreetMap contributors');L.control.scale({metric:false,position:'bottomright'}).addTo(map);
map.createPane('flow').style.zIndex=450;map.createPane('live').style.zIndex=640;
const add=x=>x.addTo(map),lbl=(la,lo,t,c='')=>add(L.marker([la,lo],{interactive:false,keyboard:false,icon:L.divIcon({className:'lbl '+c,html:/left/.test(c)?`<span>${t}</span>`:t,iconSize:/left/.test(c)?[0,0]:null,iconAnchor:[/left/.test(c)?14:/st/.test(c)?0:-14,10]})}));
add(L.imageOverlay('terrain-summer.webp',T.bounds));
T.lakes.forEach(l=>add(L.polygon(l.map(ll),{color:'#5fa3b8',weight:1,fillColor:'#9fcbd6',fillOpacity:1,interactive:false})));T.rivers.forEach(r=>add(L.polyline(r.c.map(ll),{color:'#5fa3b8',weight:1.8,opacity:.8,interactive:false})));
T.states.forEach(a=>add(L.polyline(a.map(ll),{color:'#4f6d7c',weight:1.8,opacity:.6,dashArray:'2 6',lineCap:'round',interactive:false})));T.roads.forEach(r=>add(L.polyline(r.c.map(ll),{color:'#fff',weight:2,opacity:.65,interactive:false})));
const COL={d1:'#a8324a',d2:'#1f6f8f',d3:'#c26a12',d4:'#5b4a9c'};
DAYS.forEach(d=>add(L.polyline(d.route.map(ll),{color:'#fff',weight:8,opacity:.85,interactive:false})));
DAYS.forEach(d=>add(L.polyline(d.route.map(ll),{color:COL[d.id],weight:4.5}).bindTooltip(`${wd(d)}: ${d.from} to ${d.to}`,{sticky:true})));
[['Kentucky',37.35,-85.9],['Virginia',37.1,-80.6],['Tennessee',35.7,-85.6],['North Carolina',35.65,-81.1],['South Carolina',34.5,-81.6]].forEach(a=>lbl(a[1],a[2],a[0],'st'));
[['Louisville',38.2527,-85.7585,'big left'],['Lexington',38.0406,-84.5037,'sm'],['Berea',37.5687,-84.2963,'sm'],['Knoxville',35.9606,-83.9207,'sm left']].forEach(p=>{add(L.circleMarker([p[1],p[2]],{radius:3.5,color:'#23404a',weight:2,fillColor:'#fff',fillOpacity:1,interactive:false}));lbl(p[1],p[2],p[0],p[3])});
const pin=(la,lo,s,c,t,h)=>add(L.marker([la,lo],{title:t,zIndexOffset:c?500:0,icon:L.divIcon({className:'',html:`<div class="pin ${c}"><b>${s}</b></div>`,iconSize:[32,32],iconAnchor:[16,34],popupAnchor:[0,-30]})}).bindPopup(`<b>${t}</b><br>${h}`));
/* class 'town' pins sit close together, so they show only once the map is close enough to tell them apart */
const dn=i=>wd(DAYS[i]);
[[35.5927,-82.4817,'Folk Art Center',dn(1)+', walk and crafts'],[35.5408,-82.5532,'Biltmore House',dn(1)],[35.5556,-82.5826,'Antler Hill Village and winery',dn(1)],[35.4990,-82.6070,'NC Arboretum',dn(2)+', morning walk'],[35.4846,-82.5574,'Posana, Biltmore Park',dn(2)],[35.2962,-82.7688,'Looking Glass Falls',dn(2)],[35.3119,-82.7777,'Moore Cove Falls',dn(2)+', 1.5-mile walk'],[35.4320,-82.5521,'Sierra Nevada',dn(2)+', Mills River'],[35.6202,-82.5419,'Grove Park Inn',dn(2)+', terrace sunset'],[35.6386,-82.5761,'Salt Face Mule',dn(3)+', brunch']].forEach((f,i)=>pin(f[0],f[1],i+1,'area',f[2],f[3]));
[[35.6530,-82.4851,'Tanbark Ridge',`Sunrise, ${dn(1)}`],[35.5485,-82.5745,'Biltmore lagoon',`Easy walk, ${dn(1)}`],[35.704,-82.373,'Craggy Gardens',`Sunset, ${dn(1)}`],[35.6334,-82.5568,'Beaver Lake',`Sunrise, ${dn(3)}`]].forEach(p=>pin(p[0],p[1],'☀','sun area',p[2],p[3]));
pin(35.5958,-82.5515,'☀','sun town','Capella on 9',`Rooftop sunset, ${dn(0)}`);
pin(35.5951,-82.5515,'☾','night','Asheville',`${dn(0)}, ${dn(1)} and ${dn(2)} nights`);lbl(35.5951,-82.5515,'Asheville','big ash');
/* street map, only up close */
map.createPane('streets').style.zIndex=250;L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{pane:'streets',minZoom:13,maxZoom:16,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
/* night spots; the ones in town show once the map is close enough to tell them apart */
const FUN=[[35.59643,-82.55663,'Asheville Pinball Museum',`The must-do, ${dn(1)}`,'Asheville Pinball Museum, 1 Battle Square, Asheville, NC'],[35.59446,-82.55581,'Jack of the Wood','Live music and local beer','Jack of the Wood, 95 Patton Ave, Asheville, NC'],[35.59141,-82.55115,'The Orange Peel','Concerts','The Orange Peel, 101 Biltmore Ave, Asheville, NC'],[35.59224,-82.55057,'LaZoom Room','Comedy ghost bus','LaZoom Room, 76 Biltmore Ave, Asheville, NC'],[35.5880,-82.5538,'Burial Beer','South Slope brewery','Burial Beer Co, 40 Collier Ave, Asheville, NC'],[35.5888,-82.5530,'Green Man','South Slope brewery','Green Man Brewery, 27 Buxton Ave, Asheville, NC'],[35.5950,-82.5520,'Posana',`Dinner, ${dn(0)}`,'Posana, 1 Biltmore Ave, Asheville, NC'],[35.5946,-82.5509,'Asheville Art Museum','For a rainy day','Asheville Art Museum, 2 S Pack Square, Asheville, NC'],[35.5955,-82.5566,'Grove Arcade',`${dn(0)}, on the downtown walk`,'Grove Arcade, 1 Page Ave, Asheville, NC']];
FUN.forEach(p=>pin(p[0],p[1],'★','fun town',p[2],`${p[3]}<br><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p[4])}" target="_blank" rel="noopener">Directions</a>`));
const V={all:null,'Around Asheville':[[35.28,-82.80],[35.72,-82.34]],'Downtown at night':[[35.5870,-82.5580],[35.5972,-82.5500]]},go=(k,a=true)=>map.fitBounds(V[k]||L.latLngBounds(DAYS.flatMap(d=>d.route.map(ll))),{padding:[16,16],animate:a});
let touched=false;['pointerdown','keydown'].forEach(e=>el.addEventListener(e,()=>touched=true,{passive:true}));
$('zoom').innerHTML=Object.keys(V).map(k=>`<button data-z="${k}">${k==='all'?'Whole trip':k}</button>`).join('');$('zoom').onclick=e=>{const b=e.target.closest('[data-z]');if(b){touched=true;go(b.dataset.z)}};
const zc=()=>{const z=map.getZoom();el.classList.toggle('lo',z<7);el.classList.toggle('far',z<13);el.classList.toggle('wide',z<9)};map.on('zoomend',zc);go('all',false);zc();map.on('click',()=>map.scrollWheelZoom.enable());el.addEventListener('mouseleave',()=>map.scrollWheelZoom.disable());
new ResizeObserver(()=>{map.invalidateSize({animate:false});if(!touched)go('all',false)}).observe(el);
const say=t=>$('mapmsg').textContent=t;
let flow=null;const bF=$('b-flow');bF.hidden=!window.TT_KEY;bF.onclick=()=>{if(flow){flow.remove();flow=null;bF.setAttribute('aria-pressed','false');say('');return}
 let good=0,bad=0;flow=L.tileLayer('https://api.tomtom.com/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?tileSize=256&key='+encodeURIComponent(window.TT_KEY),{pane:'flow',opacity:.9,attribution:'Traffic © TomTom'}).on('tileload',()=>good++).on('tileerror',()=>{if(!good&&++bad===3)say('Traffic colors aren’t available right now.')}).addTo(map);bF.setAttribute('aria-pressed','true');say('Green is moving, yellow is slow, red is very slow.')};
/* this phone's position: used only here. Only today's remaining route goes to the traffic service. */
let watch=null,mk=null,first;const bM=$('b-me'),off=()=>{if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;mk?.remove();mk=null;gps=null;bM.setAttribute('aria-pressed','false');bM.textContent='Show where I am'};
bM.onclick=()=>{if(watch!==null){off();say('');clock();return}if(!navigator.geolocation)return say('This browser can’t share its location.');first=true;bM.setAttribute('aria-pressed','true');bM.textContent='Hide where I am';say('Finding you…');
 watch=navigator.geolocation.watchPosition(p=>{const c=[p.coords.latitude,p.coords.longitude];gps={p:[c[1],c[0]],t:now()};mk?mk.setLatLng(c):mk=L.marker(c,{pane:'live',keyboard:false,icon:L.divIcon({className:'',html:'<div class="me"></div>',iconSize:[20,20],iconAnchor:[10,10]})}).addTo(map);say('You’re the blue dot. Your position isn’t saved.');clock();if(first){first=false;touched=true;if(L.latLngBounds(T.bounds).contains(c))map.setView(c,Math.max(map.getZoom(),9));else say('You’re outside this map.')}},e=>{if(e.code===1){off();say('Location is blocked for this site. Allow it in your browser’s settings, then try again.')}else say('Still looking for a signal…')},{enableHighAccuracy:true,maximumAge:15000,timeout:30000})};
/* check-ins: hidden until the database script has been run */
const trail=L.layerGroup().addTo(map);let ckOn=false,lastId='';const bC=$('b-check'),form=$('ckform'),code=$('ck-code'),msg=(t,b)=>{$('ck-msg').textContent=t;$('ck-msg').className=b?'bad':''};
async function load(){try{const r=await rpc('at_trail',{});if(r.status===404)return;if(!r.ok)throw 0;const j=await r.json();ckOn=true;setup();if(sim)return;rows=j;trail.clearLayers();if(!rows.length)return;
 L.polyline(rows.map(x=>[x.lat,x.lon]),{pane:'live',color:'#23404a',weight:3,dashArray:'2 7',interactive:false}).addTo(trail);
 const when=t=>new Date(t).toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit',...TZ});rows.forEach(x=>L.marker([x.lat,x.lon],{pane:'live',title:'Check-in',icon:L.divIcon({className:'',html:'<div class="ckdot"></div>',iconSize:[16,16],iconAnchor:[8,8]})}).bindPopup(`<b>${when(x.created_at)}</b>${x.note?'<br>“'+esc(x.note)+'”':''}`).addTo(trail));
 const l=rows[rows.length-1];$('seen').textContent=`Last check-in: ${when(l.created_at)}${l.note?': “'+l.note+'”':''}`;clock();if(l.created_at!==lastId){if(lastId)traffic();lastId=l.created_at}}catch(e){if(ckOn)$('seen').textContent='Couldn’t load check-ins right now.'}}
const setup=()=>{const h=location.hash==='#setup';bC.hidden=!ckOn||!(store.get('code')||h);if(ckOn&&h&&form.hidden){bC.click();msg('Enter the check-in code once to set up this phone.');form.scrollIntoView({block:'center'})}};addEventListener('hashchange',setup);
bC.onclick=()=>{form.hidden=false;code.hidden=!!store.get('code');msg('')};$('ck-cancel').onclick=()=>form.hidden=true;
form.onsubmit=e=>{e.preventDefault();const c=(store.get('code')||code.value).trim().toUpperCase();if(!c)return msg('Enter the check-in code first.',1);if(!navigator.geolocation)return msg('This browser can’t share its location.',1);$('ck-send').disabled=true;msg('Getting your location…');const end=()=>$('ck-send').disabled=false;
 navigator.geolocation.getCurrentPosition(async p=>{try{const r=await rpc('at_checkin',{p_code:c,p_lat:p.coords.latitude,p_lon:p.coords.longitude,p_note:$('ck-note').value}),j=await r.json().catch(()=>({}));
  if(!r.ok){const m=String(j.message||'');if(/bad code/.test(m)){store.set('code',null);code.hidden=false;throw Error('That code didn’t work. Check it and try again.')}if(/wait a minute|outside/.test(m)){store.set('code',c);code.hidden=true}throw Error(/wait a minute/.test(m)?'There was a check-in less than a minute ago, so you’re covered.':/outside/.test(m)?'This phone is set up, but it’s outside the trip area right now.':'Check-in failed. Try again in a moment.')}
  store.set('code',c);code.hidden=true;$('ck-note').value='';if(location.hash==='#setup')history.replaceState(null,'',location.pathname);msg('Checked in.');await load();setTimeout(()=>form.hidden=true,4000)}catch(x){msg(x instanceof TypeError?'No connection. Try again when you have signal.':x.message,1)}finally{end()}},x=>{end();msg(x.code===1?'Location is blocked for this site. Allow it, then try again.':'Couldn’t get your location. Try again.',1)},{enableHighAccuracy:true,timeout:30000,maximumAge:60000})};
load();setInterval(load,120000);
}else $('map').textContent='The map couldn’t load. Check your connection and refresh.';
clock();weather();traffic();setInterval(clock,20000);setInterval(()=>{if(!document.hidden)traffic()},600000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)clock()});
