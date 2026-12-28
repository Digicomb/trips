/* Florida trip. The first day is set at the top of plan.js. Drive times and stops come from data.js (built by layers.py). All times Eastern. */
const $=id=>document.getElementById(id),T=window.TRIP,DAYS=T.days,MIN=6e4,
 OFF=new Date(START+'T17:00:00Z').toLocaleString('en-US',{timeZone:'America/New_York',timeZoneName:'longOffset'}).match(/GMT(.*)$/)[1];
DAYS.forEach((d,i)=>d.date=new Date(Date.parse(START)+i*864e5).toISOString().slice(0,10));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get:k=>{try{return localStorage.getItem('fl-'+k)}catch(e){return null}},set:(k,v)=>{try{v==null?localStorage.removeItem('fl-'+k):localStorage.setItem('fl-'+k,v)}catch(e){}}};
// ?now=2027-02-06T13:00 pretends it's that time (Eastern), to try the page before the trip
const q=new URLSearchParams(location.search).get('now')||'',sim=/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(q)?q:null,skew=sim?new Date(sim+':00'+OFF)-Date.now():0,now=()=>Date.now()+skew;
const TZ={timeZone:'America/New_York'},hm=t=>new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',...TZ}),r5=t=>hm(Math.round(t/(5*MIN))*5*MIN);
const dur=m=>{m=Math.max(0,Math.round(m));const h=Math.floor(m/60);return[h&&h+' h',(m%60||!h)&&m%60+' min'].filter(Boolean).join(' ')};
const ymd=t=>new Date(t).toLocaleDateString('en-CA',TZ),wd=(d,o={weekday:'long'})=>new Date(d.date+'T12:00:00'+OFF).toLocaleDateString('en-US',{...o,...TZ});
if(sim){$('practice').hidden=false;$('ptime').textContent=new Date(now()).toLocaleString('en-US',{weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'2-digit',...TZ})}

/* header: sunset over the Gulf, with pelicans, palms and a Ferris wheel. Drawn here, moved by CSS. */
{const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(31),n=(a,b)=>a+(b-a)*rnd();let s='',g='',b='',w='',p='';
 for(let i=0;i<30;i++)s+=`<circle class="gl" cx="${n(0,1200).toFixed(0)}" cy="${n(8,140).toFixed(0)}" r="${n(.7,1.6).toFixed(1)}" style="animation-duration:${n(1.5,4).toFixed(1)}s"/>`;
 /* light on the water: narrow at the horizon, wider toward the sand */
 for(let i=0;i<46;i++){const y=374+i*3.1,k=(y-370)/145,W=n(14,34)+k*46;g+=`<rect class="gl" x="${(800+n(-1,1)*(22+k*105)-W/2).toFixed(0)}" y="${y.toFixed(0)}" width="${W.toFixed(0)}" height="${(1.6+k*2.2).toFixed(1)}" rx="1.500" fill="${rnd()<.6?'#ffe2a0':'#ffb27a'}" opacity="${n(.5,.95).toFixed(2)}" style="animation-duration:${n(1.6,4.5).toFixed(1)}s"/>`}
 for(let i=0;i<40;i++){const x=n(0,1200),y=n(382,512);g+=`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${n(20,70).toFixed(0)}" height="1.800" rx=".9" fill="#ffc6a8" opacity=".22"/>`}
 /* pelicans gliding in a line */
 [[610,214,1.15],[652,232,1],[692,246,.9],[250,300,.8],[288,312,.7],[1060,196,.85]].forEach(([x,y,k],i)=>b+=`<g class="fl" style="--x:${n(40,90).toFixed(0)}px;--y:${n(-16,10).toFixed(0)}px;animation-duration:${n(9,15).toFixed(1)}s"><g transform="translate(${x} ${y}) scale(${k})" fill="#2b2148"><path class="flap" style="animation-duration:${(1.7+i*.13).toFixed(2)}s" d="M0 0C-8-9-20-13-34-9-24-7-14-2-5 4H5C14-2 24-7 34-9 20-13 8-9 0 0z"/><path d="M-6 1c4-4 9-4 13-2l14 3-14 3c-5 2-10 1-13-4z"/></g></g>`);
 /* pier and wheel */
 let t='';for(let x=872;x<1216;x+=24)t+=`<path d="M${x} 412h5v44h-5z"/>`;p=`<g fill="#2a2046"><path d="M858 405h360v8H858z"/>${t}<path d="M896 405l44-84 44 84h-8l-36-69-36 69z"/><path d="M1010 405v-30h44v30zM1006 376l26-17 26 17zM1072 405v-24h56v24zM1068 382h64l-7-10h-50zM1144 405v-38h30v38zM1140 368l19-22 19 22z"/></g><g fill="#ffd98a">${[[1018,384],[1034,384],[1082,389],[1098,389],[1114,389],[1152,376],[1152,390]].map(a=>`<rect x="${a[0]}" y="${a[1]}" width="8" height="8"/>`).join('')}</g>`;
 for(let i=0;i<12;i++){const r=i*Math.PI/6,x=66*Math.cos(r),y=66*Math.sin(r);w+=`<path d="M0 0L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#2a2046" stroke-width="1.800"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.500" fill="${['#ff8f5e','#ffd36b','#5fd0c5','#f26d7d'][i%4]}" stroke="#2a2046" stroke-width="1.500"/>`}
 w=`<g transform="translate(940 318)"><g class="spin"><circle r="66" fill="none" stroke="#2a2046" stroke-width="3.500"/><circle r="46" fill="none" stroke="#2a2046" stroke-width="1.800"/>${w}</g><circle r="6" fill="#ffd36b" stroke="#2a2046" stroke-width="2"/></g>`;
 const palm=(x,y,h,l)=>{const X=x+l,Y=y-h,k=h/190;let f='';[[-168,78],[-140,74],[-108,58],[-72,58],[-40,74],[-12,78],[28,62],[152,62]].forEach(([d,L])=>{const r=d*Math.PI/180,L2=L*k*1.15,ex=X+L2*Math.cos(r),ey=Y+L2*Math.sin(r)*.62+L2*.34,cx=X+L2*.55*Math.cos(r),cy=Y+L2*.62*Math.sin(r)-L2*.14;const q=(m)=>`${(cx+m*2*k).toFixed(1)} ${(cy+m*13*k).toFixed(1)}`;f+=`<path d="M${X.toFixed(1)} ${Y.toFixed(1)}Q${q(-1)} ${ex.toFixed(1)} ${ey.toFixed(1)}Q${q(1)} ${X.toFixed(1)} ${(Y+4*k).toFixed(1)}z"/>`;for(let m=.3;m<1;m+=.1){const bx=(1-m)**2*X+2*(1-m)*m*cx+m*m*ex,by=(1-m)**2*Y+2*(1-m)*m*cy+m*m*ey;f+=`<path d="M${(bx-3*k).toFixed(1)} ${by.toFixed(1)}l${(3*k+Math.cos(r)*7*k).toFixed(1)} ${(20*k*(1.15-m*.6)).toFixed(1)} ${(3*k).toFixed(1)} ${(-19*k*(1.15-m*.6)).toFixed(1)}z"/>`}});
  return`<g fill="#1d1636"><path d="M${x-6*k} ${y}Q${x+l*.15-4*k} ${y-h*.55} ${X-3.5*k} ${Y}H${X+3.5*k}Q${x+l*.15+7*k} ${y-h*.5} ${x+8*k} ${y}z"/><g class="sway" style="transform-origin:${X}px ${Y}px;animation-duration:${n(4,7).toFixed(1)}s">${f}</g></g>`};
 $('stars').innerHTML=s;$('glint').innerHTML=g;$('pier').innerHTML=p+w;$('birds').innerHTML=b;
 $('palms').innerHTML=[[46,592,196,26],[140,598,128,-16],[632,592,236,26],[1146,594,236,-22],[1180,598,190,18]].map(a=>palm(...a)).join('');
 const fit=()=>$('scene').setAttribute('viewBox',innerWidth<=760?'605 0 400 600':'0 0 1200 600');fit();addEventListener('resize',fit)}

/* geometry and the plan for each day */
const hv=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[1]-a[1])*r/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin((b[0]-a[0])*r/2)**2;return 7917.6*Math.asin(Math.sqrt(x))};
DAYS.forEach(d=>{const c=d.route,u=[0];for(let i=1;i<c.length;i++)u.push(u[i-1]+hv(c[i-1],c[i]));const k=d.total/u[u.length-1];d.mi=u.map(x=>x*k);d.end=d.plan[d.plan.length-1][1]});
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
 if(s.phase==='before'){const d=DAYS[0],n=Math.round((Date.parse(d.date)-Date.parse(ymd(s.t)))/864e5);h=n>1?`${n} days to go`:n===1?'We leave tomorrow':'Today’s the day';dl.push(['Flight',`${wd(d,{weekday:'long',month:'long',day:'numeric'})}, 12:09 PM`],['In Tampa','2:14 PM'],['Driving',`${DAYS.reduce((a,x)=>a+x.total,0).toLocaleString('en-US')} miles over four days`]);edit=d}
 else if(s.phase==='after')h='Home, with sunsets to sort through';
 else{const d=s.d;edit=d;if(s.phase==='morning'){h=`${wd(d)}: ${d.from} ${d.to===d.from?'and back':'to '+d.to}`;dl.push(['Leaving',hm(start(d))],['First stop',`${d.stops[0].n}, about ${r5(s.at(d.stops[0].mi))}`])}
  else if(s.phase==='in'){const n=nextDay(s.t);h=n?`Back on ${d.to}`:'At the airport, headed home';if(!n)dl.push(['Flight','2:54 PM']);if(n)dl.push(['Tomorrow',`${n.from} ${n.to===n.from?'and back':'to '+n.to}, ${hm(start(n))}`])}
  else{const on=d.stops.find(x=>Math.abs(x.mi-s.mi)<.5),nx=d.stops.find(x=>x.mi>s.mi+.5);h=on?on.n:nx?`Next: ${nx.n}`:`On the way to ${d.to}`;if(on)dl.push(['Leave by',r5(s.at(on.mi)+on.min*MIN)]);if(nx)dl.push([on?'Then':'Arriving',on?`${nx.n}, about ${r5(s.at(nx.mi)+0)}`:`about ${r5(s.at(nx.mi))}`]);dl.push([d.to,`about ${r5(s.base+d.end*MIN)}, ${Math.round(d.total-s.mi)} miles`]);
   if(Math.abs(s.late)>=10)dl.push(['Against the plan',`${dur(Math.abs(s.late))} ${s.late>0?'behind':'ahead'}`]);dl.push(['Based on',{plan:'the plan','check-in':'the last check-in',gps:'where this phone is'}[s.by]])}}
 if(s.d&&SUN[s.d.id][1]&&s.t<sun(s.d.date)[1])dl.push(['Sunset',SUN[s.d.id][1]]);
 $('c1').textContent=h;$('c2').innerHTML=dl.map(x=>`<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join('');$('cl').hidden=!edit;
 if(edit){$('cll').textContent=edit.id==='d1'?'Leave Tampa airport at':`Leave ${wd(edit)} at`;const i=$('left');i.dataset.d=edit.id;if(document.activeElement!==i)i.value=store.get('left-'+edit.id)||edit.start;$('lreset').hidden=!store.get('left-'+edit.id)}
 document.querySelectorAll('[data-t]').forEach(e=>{const[i,m]=e.dataset.t.split('|'),d=DAYS[i];e.textContent=r5((s.d===d?s.base:start(d))+(m==='end'?d.end:m<0?0:minAt(d,+m))*MIN)});
 document.querySelectorAll('.day').forEach(e=>e.classList.toggle('today',!!s.d&&e.id==='d-'+s.d.id));
 const R=$('road'),box=s.d&&document.querySelector(`#d-${s.d.id} header`);R.hidden=!box;if(box&&R.parentNode!==box)box.append(R)}
$('left').onchange=e=>{const i=e.target;if(i.value){store.set('left-'+i.dataset.d,i.value);clock()}};$('lreset').onclick=()=>{store.set('left-'+$('left').dataset.d,null);clock()};

/* sunrise and sunset at the beach, worked out for whatever the dates are */
function sun(date,la=27.7660,lo=-82.7672){const R=Math.PI/180,n=Math.round(Date.parse(date)/864e5+2440587.5-2451545+.5),J=n-lo/360,M=(357.5291+.98560028*J)%360,C=1.9148*Math.sin(M*R)+.02*Math.sin(2*M*R)+.0003*Math.sin(3*M*R),l=(M+C+282.9372)%360,tr=2451545+J+.0053*Math.sin(M*R)-.0069*Math.sin(2*l*R),dc=Math.asin(Math.sin(l*R)*Math.sin(23.44*R)),w=Math.acos((Math.sin(-.833*R)-Math.sin(la*R)*Math.sin(dc))/(Math.cos(la*R)*Math.cos(dc)))/R;return[-w,w].map(x=>(tr+x/360-2440587.5)*864e5)}
const SUN=Object.fromEntries(DAYS.map((d,i)=>{const[a,b]=sun(d.date);return[d.id,[i?hm(a):null,i<3?hm(b):null]]}));

const web=(q,n)=>{const u=q&&WEB.find(x=>q.startsWith(x[0]))?.[1];return u?`<a href="${u}" target="_blank" rel="noopener" aria-label="${esc(n)} website">Website</a>`:''};
const acts=(q,ph,n)=>q||ph?`<div class="act">${q?`<a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}" target="_blank" rel="noopener" aria-label="Directions to ${esc(n)}">Directions</a>`:''}${web(q,n)}${ph?`<a href="tel:+1${ph.replace(/\D/g,'')}">${ph}</a>`:''}</div>`:'';
const fill=(t,d)=>t.replace(/\{d([1-4])\}/g,(_,i)=>wd(DAYS[i-1])).replace('{rise}',()=>SUN[d.id][0]).replace('{set}',()=>SUN[d.id][1]);
// hours for the weekday this day falls on, with a warning when the place is closed
const hrs=(k,d)=>{if(!k||!d)return'';const h=HRS[k][new Date(d.date+'T12:00:00Z').getUTCDay()];return h?`<p class="hrs">${wd(d)}: ${h}</p>`:`<p class="hrs shut">${SHUT[k]||`Closed on ${wd(d)}s, so pick another day for this`}.</p>`};
const when=(w,d)=>{const m=/^(rise|set)-(\d+)$/.exec(w);return m?r5(sun(d.date)[m[1]==='set'?1:0]-m[2]*MIN):w};
// one-night events slot in by time of day; at: overrides that
const mins=(r,d)=>{const w=r.at||r.w;if(typeof w==='number'||w==='go'||w==='end')return(start(d)-Date.parse(`${d.date}T00:00:00${OFF}`))/MIN+(w==='go'?0:w==='end'?d.end:minAt(d,d.stops[w].mi));const m=/^(\d+):(\d\d) (AM|PM)$/.exec(when(w,d));return m?(m[1]%12+(m[3]==='PM'?12:0))*60+ +m[2]:1440};
const rowsFor=(d,x)=>{if(!d)return x.r;const R=[...x.r,...(d.id==='d2'||d.id==='d3'?[INDOORS]:[])];EVENTS.filter(e=>e.on.includes(d.date)).forEach(e=>{const t=mins(e,d),i=R.findIndex(r=>mins(r,d)>t&&r.k!=='sunset');R.splice(i<0?R.length:i,0,e)});return R};
$('dl').innerHTML=[...DAYS.map((d,i)=>[d,i,TX[d.id]]),[null,-1,TX.prep]].map(([d,i,x])=>`<article class="day" id="d-${d?d.id:'prep'}"><header><div class="d">${d?wd(d,{weekday:'long',month:'long',day:'numeric'}):x.h}</div><h3>${x.t}</h3><p>${x.p}</p>${d?`<p class="small" style="margin-top:8px">${d.total} miles${SUN[d.id].map((t,i)=>t?`<br>Sun${i?"set":"rise"} ${t}`:"").join("")}</p><p class="wx" data-wx="${d.id}"></p>`:''}</header><ol class="tl">${rowsFor(d,x).map(r=>{const s=typeof r.w==='number'?d.stops[r.w]:null,k=s?s.mi:r.w==='go'?-1:r.w==='end'?'end':null,p=r.p&&(d?fill(r.p,d):r.p);return`<li class="${s?.k||r.k||''}"><time${k!==null?` data-t="${i}|${k}"`:''}>${k===null?when(r.w,d):''}</time><div><h3>${r.t}</h3>${p?`<p>${p}</p>`:''}${hrs(r.hr,d)}${r.n?`<p class="note">${r.n}</p>`:''}${acts(r.q,r.ph,r.t)}${r.x?`<div class="act">${r.x.replaceAll('<a ','<a target="_blank" rel="noopener" ')}</div>`:''}${r.pl?`<ul class="pl">${r.pl.map(p=>`<li><b>${esc(p[0])}</b>${p[1]?'<br>'+p[1]:''}${hrs(p[4],d)}${acts(p[2],p[3],p[0])}</li>`).join('')}</ul>`:''}</div></li>`}).join('')}</ol></article>`).join('');
{const f={weekday:'short',month:'short',day:'numeric'};$('dates').textContent=`${wd(DAYS[0],f)} to ${wd(DAYS[3],f)}.`;$('navd').outerHTML=DAYS.map(d=>`<a href="#d-${d.id}">${wd(d,{weekday:'short'})}</a>`).join('')}

/* forecast: the Weather Service only looks about a week ahead */
const WX=Object.fromEntries(DAYS.map(d=>[d.id,['The beach','TBW/61,87']]));
function weather(){const e=id=>document.querySelector(`[data-wx=${id}]`),days=Math.ceil((Date.parse(DAYS[0].date)-Date.now())/864e5);
 if(days>7){DAYS.forEach(d=>e(d.id).textContent='');e('d1').textContent='Forecasts appear here about a week before.';return}
 [...new Set(Object.values(WX).map(x=>x[1]))].forEach(async g=>{const mine=DAYS.filter(d=>WX[d.id][1]===g);try{const r=await fetch(`https://api.weather.gov/gridpoints/${g}/forecast`);if(!r.ok)throw 0;const p=(await r.json()).properties.periods;mine.forEach(d=>{const x=p.find(x=>x.isDaytime&&x.startTime.startsWith(d.date)),n=p.find(x=>!x.isDaytime&&x.startTime.startsWith(d.date));e(d.id).textContent=x?`${WX[d.id][0]}: ${x.shortForecast}, high ${x.temperature}°F${n?`, low ${n.temperature}°F`:''}`:''})}catch(_){mine.forEach(d=>e(d.id).textContent='Forecast isn’t loading right now.')}})}

/* live traffic for today's drive */
const tt=u=>fetch('https://api.tomtom.com/'+u+'key='+encodeURIComponent(window.TT_KEY)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
const ptAt=(d,m)=>{let i=d.mi.findIndex(x=>x>=m);if(i<0)i=d.route.length-1;return[d.route[i][1],d.route[i][0]]};
const LINKS=Object.fromEntries(DAYS.map(d=>[d.id,'<a href="https://fl511.com/">FL511</a>']));
let run=0;async function traffic(){const s=trip(),me=++run,R=$('road'),put=(h,p,x='')=>R.innerHTML=`<h2>${h}</h2><p>${p}</p>${x}`;
 if(!s.d)return;
 if(s.phase==='in')return put('Parked for the night','Traffic starts again tomorrow.');
 const d=s.d,foot=`<p class="small" style="margin-top:10px">State road map: ${LINKS[d.id]}.</p>`;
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
if(window.L){
const ll=c=>[c[1],c[0]],el=$('map'),map=L.map('map',{scrollWheelZoom:false,zoomSnap:.25,minZoom:8,maxZoom:16,maxBounds:T.bounds,maxBoundsViscosity:1});
map.attributionControl.setPrefix(false).addAttribution('AWS Terrain Tiles · © OpenStreetMap contributors');L.control.scale({metric:false,position:'bottomright'}).addTo(map);
map.createPane('flow').style.zIndex=450;map.createPane('live').style.zIndex=640;
const add=x=>x.addTo(map),lbl=(la,lo,t,c='')=>add(L.marker([la,lo],{interactive:false,keyboard:false,icon:L.divIcon({className:'lbl '+c,html:/left/.test(c)?`<span>${t}</span>`:t,iconSize:/left/.test(c)?[0,0]:null,iconAnchor:[/left/.test(c)?14:/st/.test(c)?0:-14,10]})}));
add(L.imageOverlay('terrain-gulf.webp',T.bounds));
const COL={d1:'#a8324a',d2:'#1f6f8f',d3:'#c26a12',d4:'#5b4a9c'};
DAYS.forEach(d=>add(L.polyline(d.route.map(ll),{color:'#fff',weight:8,opacity:.85,interactive:false})));
DAYS.forEach(d=>add(L.polyline(d.route.map(ll),{color:COL[d.id],weight:4.5}).bindTooltip(`${wd(d)}: ${d.from} to ${d.to}`,{sticky:true})));
[['Gulf of Mexico',27.72,-83.12],['Tampa Bay',27.70,-82.565]].forEach(a=>lbl(a[1],a[2],a[0],'st'));
[['Tampa',27.9506,-82.4572,'big'],['St. Petersburg',27.8180,-82.6960,'big'],['Clearwater',27.9659,-82.8001,'sm'],['Bradenton',27.4989,-82.5748,'sm']].forEach(p=>lbl(p[1],p[2],p[0],p[3]));
const pin=(la,lo,s,c,t,h)=>add(L.marker([la,lo],{title:t,zIndexOffset:c?500:0,icon:L.divIcon({className:'',html:`<div class="pin ${c}"><b>${s}</b></div>`,iconSize:[32,32],iconAnchor:[16,34],popupAnchor:[0,-30]})}).bindPopup(`<b>${t}</b><br>${h}`));
/* class 'town' pins sit close together, so they show only once the map is close enough to tell them apart */
const dn=i=>wd(DAYS[i]);
[[27.7513,-82.7383,'Ted Peters Famous Smoked Fish',`Late lunch, ${dn(0)}`],[27.9599,-82.4350,'Ybor City',`${dn(1)}, Cuban coffee and lunch`],[27.9890,-82.3600,'Florida State Fair',dn(1)],[27.7405,-82.7060,'Gulfport',`Dinner, ${dn(1)}`],[27.7757,-82.6328,'St. Petersburg Fine Art Festival',dn(2)],[27.6150,-82.7265,'Fort De Soto Park',dn(2)],[27.7853,-82.7826,'John’s Pass Village',dn(3)]].forEach((f,i)=>pin(f[0],f[1],i+1,'area',f[2],f[3]));
[[27.6863,-82.7372,'Pass-a-Grille Beach',`Sunset, ${dn(0)}`],[27.9509,-82.5480,'Cypress Point Park',`Sunset, ${dn(1)}`],[27.7737,-82.6225,'St. Pete Pier',`Sunrise, ${dn(2)}`]].forEach(p=>pin(p[0],p[1],'☀','sun area',p[2],p[3]));
pin(27.7660,-82.7690,'☾','night','Treasure Island',`Three nights, and ${dn(2)}’s sunset`);pin(27.9790,-82.5349,'✈','rest area','Tampa airport',`In ${dn(0)}, out ${dn(3)}`);
/* street map, only up close */
map.createPane('streets').style.zIndex=250;L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{pane:'streets',minZoom:13,maxZoom:16,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
/* night spots; the ones in town show once the map is close enough to tell them apart */
const FUN=[[27.6859,-82.7365,'Hurricane Seafood Restaurant',`Dinner, ${dn(0)}`,'Hurricane Seafood Restaurant, 809 Gulf Way, St Pete Beach, FL'],[27.7708,-82.6365,'Craft Kafe',`All gluten-free breakfast, ${dn(2)}`,'Craft Kafe, 200 Central Ave, St. Petersburg, FL'],[27.7711,-82.6509,'Bodega',`Dinner, ${dn(2)}`,'Bodega, 1180 Central Ave, St. Petersburg, FL'],[27.7716,-82.6507,'Green Bench','Local beer','Green Bench Brewing, 1133 Baum Ave N, St. Petersburg, FL'],[27.7725,-82.6365,'Jannus Live','Concerts','Jannus Live, 200 1st Ave N, St. Petersburg, FL'],[27.7660,-82.6315,'The Dalí Museum','For a rainy day','The Dalí Museum, 1 Dali Blvd, St. Petersburg, FL']];
FUN.forEach(p=>pin(p[0],p[1],'★','fun town',p[2],`${p[3]}<br><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p[4])}" target="_blank" rel="noopener">Directions</a>`));
const V={all:null,'The beaches':[[27.60,-82.80],[27.80,-82.62]],'Downtown St. Pete':[[27.7650,-82.6530],[27.7770,-82.6220]]},go=(k,a=true)=>map.fitBounds(V[k]||L.latLngBounds(DAYS.flatMap(d=>d.route.map(ll))),{padding:[16,16],animate:a});
let touched=false;['pointerdown','keydown'].forEach(e=>el.addEventListener(e,()=>touched=true,{passive:true}));
$('zoom').innerHTML=Object.keys(V).map(k=>`<button data-z="${k}">${k==='all'?'Whole trip':k}</button>`).join('');$('zoom').onclick=e=>{const b=e.target.closest('[data-z]');if(b){touched=true;go(b.dataset.z)}};
const zc=()=>{const z=map.getZoom();el.classList.toggle('lo',z<9);el.classList.toggle('far',z<13);el.classList.toggle('wide',z<8.5)};map.on('zoomend',zc);go('all',false);zc();map.on('click',()=>map.scrollWheelZoom.enable());el.addEventListener('mouseleave',()=>map.scrollWheelZoom.disable());
new ResizeObserver(()=>{map.invalidateSize({animate:false});if(!touched)go('all',false)}).observe(el);
const say=t=>$('mapmsg').textContent=t;
let flow=null;const bF=$('b-flow');bF.hidden=!window.TT_KEY;bF.onclick=()=>{if(flow){flow.remove();flow=null;bF.setAttribute('aria-pressed','false');say('');return}
 let good=0,bad=0;flow=L.tileLayer('https://api.tomtom.com/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?tileSize=256&key='+encodeURIComponent(window.TT_KEY),{pane:'flow',opacity:.9,attribution:'Traffic © TomTom'}).on('tileload',()=>good++).on('tileerror',()=>{if(!good&&++bad===3)say('Traffic colors aren’t available right now.')}).addTo(map);bF.setAttribute('aria-pressed','true');say('Green is moving, yellow is slow, red is very slow.')};
/* this phone's position: used only here. Only today's remaining route goes to the traffic service. */
let watch=null,mk=null,first;const bM=$('b-me'),off=()=>{if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;mk?.remove();mk=null;gps=null;bM.setAttribute('aria-pressed','false');bM.textContent='Show where I am'};
bM.onclick=()=>{if(watch!==null){off();say('');clock();return}if(!navigator.geolocation)return say('This browser can’t share its location.');first=true;bM.setAttribute('aria-pressed','true');bM.textContent='Hide where I am';say('Finding you…');
 watch=navigator.geolocation.watchPosition(p=>{const c=[p.coords.latitude,p.coords.longitude];gps={p:[c[1],c[0]],t:now()};mk?mk.setLatLng(c):mk=L.marker(c,{pane:'live',keyboard:false,icon:L.divIcon({className:'',html:'<div class="me"></div>',iconSize:[20,20],iconAnchor:[10,10]})}).addTo(map);say('You’re the blue dot. Your position isn’t saved.');clock();if(first){first=false;touched=true;if(L.latLngBounds(T.bounds).contains(c))map.setView(c,Math.max(map.getZoom(),11));else say('You’re outside this map.')}},e=>{if(e.code===1){off();say('Location is blocked for this site. Allow it in your browser’s settings, then try again.')}else say('Still looking for a signal…')},{enableHighAccuracy:true,maximumAge:15000,timeout:30000})};
}else $('map').textContent='The map couldn’t load. Check your connection and refresh.';
clock();weather();traffic();setInterval(clock,20000);setInterval(()=>{if(!document.hidden)traffic()},600000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)clock()});
