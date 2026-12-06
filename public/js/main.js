const $=i=>document.getElementById(i),pad=n=>String(n+1).padStart(2,"0");
const E=[["Field Operations & Trade Solutions","Missed visits and paperwork delays cost you money. Connect crews, back office and job tracking in one platform for work orders, schedules and site visits."],["Business Web Applications","Off-the-shelf tools rarely fit how you work. Get portals and dashboards built around your workflows, your data and your people."],["Mobile Applications","Teams and customers lose time when information is out of reach. Give them apps to access data and complete tasks from anywhere."],["AI-Powered Solutions","Manual data work slows down decisions. Add AI and automation where it genuinely helps, from sorting data to faster, better choices."],["Business Operations Platforms","Disconnected systems let things slip through the cracks. Bring sales, inventory, purchasing and finance together so everyone stays in sync."],["Product Design & Engineering","A good idea can stall between concept and launch. Get support across planning, design, build and release."]];
$("ex").innerHTML=E.map((e,i)=>`<div class="bc"><i>${pad(i)}</i><div><h3>${e[0]}</h3><p>${e[1]}</p></div></div>`).join("");
const IN=["Construction & Civil","Plumbing & Mechanical","Electrical Contractors","HVAC & Refrigeration","MEP Contractors","Facility Maintenance","Solar & Energy","Cleaning Services","Landscaping & Grounds","Pest Control","Telecom & Security","Other Service Industries"];$("ch").innerHTML=[IN.slice(0,6),IN.slice(6)].map((r,i)=>`<div class='mq${i?' r':''}'><div class='mt'>${[0,1,2,3].map(()=>r.map(x=>`<span>${x}</span>`).join('')).join('')}</div></div>`).join('');
const J=[["Customer Enquiries & Quotations","Turn customer enquiries into clear proposals. Capture requirements, calculate estimates and share quotations to get projects moving with confidence."],["Work Orders & Task Management","Bring approved requests into action. Define responsibilities, organise tasks and keep essential instructions and information accessible to everyone involved."],["Workforce Scheduling & Dispatch","Put the right people in the right place at the right time. Coordinate team availability, plan site visits and adapt schedules as priorities change."],["Cost & Expense Tracking","Stay on top of spending. Monitor labour charges, material costs and additional expenses to understand profitability and make informed financial decisions."],["Inventory & Resource Planning","Make sure essential materials are available when needed. Check stock levels, plan resource requirements and keep track of supplies used across projects."],["Field Activity & Progress Updates","Stay connected to what is happening on-site. Capture photographs, record updates, share work notes and monitor progress without waiting for office reports."],["Completion & Customer Billing","Move smoothly from finished work to payment. Record completed activities, generate customer invoices and keep financial records linked to each assignment."],["Business Performance & Insights","See the bigger picture with consolidated reports on productivity, project progress, resource utilisation, expenses and revenue."]];
$("jb").innerHTML=J.map((e,i)=>`<div data-n="${pad(i)}"><h3>${e[0]}</h3><p>${e[1]}</p></div>`).join("");
$("tg").innerHTML=[["MVP & Startup Development","Turn your idea into a first working version. We define the essential features, ship the first release and gather user feedback to guide what comes next."],["Connected Systems & Integrations","Connect the applications and services you already use, improve how information flows between them and reduce repeated manual work."],["Custom Enterprise Applications","Replace generic tools and manual steps with applications built around your organisation’s workflows, rules and the people who use them."]].map((e,i)=>`<div class="tc"><b>${pad(i)}</b><h3>${e[0]}</h3><p>${e[1]}</p></div>`).join("");
$("wy").innerHTML=[["Business Before Technology","We identify where your business loses time, faces operational challenges or misses opportunities before deciding what technology to build."],["AI-Accelerated Delivery","We use AI-assisted development to streamline engineering work, reduce repetitive effort and move from requirements to working software faster."],["Senior-Led Engineering","Experienced professionals guide architecture, technical decisions and development quality throughout your project."],["International Expertise, Competitive Investment","Access experienced software engineering at up to 60% below typical international build rates, without compromising on technical leadership."],["From Business Systems to New Products","Whether you modernise internal operations, connect existing platforms or launch a new digital product, we bring every capability together under one development partner."],["Built for What Comes Next","We consider scalability, integrations, maintainability and future requirements from the start, helping your software grow alongside your business."]].map((e,i)=>`<div class="wr"><b>${pad(i)}</b><h3>${e[0]}</h3><p>${e[1]}</p></div>`).join("");
$("ap").innerHTML=[["Understand & Define","We discuss your goals, review existing processes and identify requirements, priorities and scope."],["Plan & Design","We shape the structure, map the key workflows and set the design and technical direction."],["Develop & Review","We build the agreed features in planned stages, sharing progress and reviewing the work with you."],["Test & Deploy","We test the solution, prepare it for deployment and complete the agreed handover and support."]].map((e,i)=>`<div><b>${i+1}</b><h3>${e[0]}</h3><p>${e[1]}</p></div>`).join("");
/* 3D isometric maze */

/* ribbons */

/* knot */

/* screensaver ribbons */

/* maze puzzle */

/* cards + pencil */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const CD='.hl>div,.ap>div,.wr,#jb>div';let mx=-999,my=-999,on=0;
const an=()=>{const L=[...document.querySelectorAll(CD)],R=L.map(e=>e.getBoundingClientRect());let act=0;L.forEach((e,i)=>{const r=R[i],n=Math.max(0,1-Math.hypot(Math.max(r.left-mx,0,mx-r.right),Math.max(r.top-my,0,my-r.bottom))/170),t=1+.055*n,c=e._s||1,v=c+(t-c)*.18;if(Math.abs(t-v)>.0008)act=1;e._s=v;e.style.scale=v.toFixed(4)});on=act;if(act)requestAnimationFrame(an)};
const kick=()=>{if(!on){on=1;requestAnimationFrame(an)}};addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;kick()},{passive:true});addEventListener('scroll',kick,{passive:true})}
document.addEventListener('click',e=>{const c=e.target.closest('.hl>div,.ap>div,.wr,#jb>div');if(c){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}});

/* road maze */

/* tube maze */

/* organic maze */

/* untangle */

/* needle sewing */

/* wool only */

/* maze3d */

/* motion */
const hh=document.querySelector("h1");hh.innerHTML=hh.textContent.split(" ").map((w,i)=>`<span class="hw" style="--d:${i*.14}s">${w}</span>`).join(" ");
const hero=document.querySelector(".hero");hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,m=$("mg");if(m)m.style.transform=`translate(${x*-24}px,${y*-16}px)`});
document.querySelectorAll(".hl b").forEach(b=>{const m=b.textContent.match(/^(\d+)(.*)$/),n=+m[1];let st;b.textContent="0"+m[2];const f=t=>{st=st||t;const p=Math.min((t-st)/1600,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)))+m[2];p<1&&requestAnimationFrame(f)};setTimeout(()=>requestAnimationFrame(f),900)});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const t=x.target,d=parseFloat(t.style.getPropertyValue("--d"))||0;t.classList.add("in");io.unobserve(t);setTimeout(()=>t.classList.remove("rv","in"),1800+d*1000)}}),{threshold:.15});
[["#ex>div","z"],["#ch>span","z"],["#tg>div","u"],["#wy>div","l"],["#ap>div","u"],[".hl>div","u"],["#jb>div","r"],["section h2","u"],[".hd>p","u"],["form","z"]].forEach(([s,a])=>document.querySelectorAll(s).forEach((el,i)=>{el.classList.add("rv");el.dataset.a=a;el.style.setProperty("--d",(i%6)*.09+"s");io.observe(el)}));
new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("go");o.unobserve(x.target)}}),{threshold:.3}).observe($("ap"));
document.querySelectorAll(".bc").forEach(c=>c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}));
const pg=document.createElement("div");pg.id="pg";document.body.append(pg);const nv=document.querySelector(".nav"),tl=$("jb");
const sc=()=>{const h=document.documentElement;pg.style.transform=`scaleX(${scrollY/(h.scrollHeight-innerHeight)})`;nv.classList.toggle("sc",scrollY>30);const r=tl.getBoundingClientRect();tl.style.setProperty("--p",Math.min(Math.max((innerHeight*.6-r.top)/r.height,0),1));[...tl.children].forEach(c=>c.classList.toggle("on",c.getBoundingClientRect().top<innerHeight*.6))};
addEventListener("scroll",sc,{passive:true});sc();
/* ===== hero: tangled strands -> slider -> one straight line (drag the slider) ===== */
(()=>{const hero=document.querySelector(".hero"),ha=$("ha"),hs=$("hs"),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;hero.prepend(ha);
const cv=document.createElement('canvas'),c=cv.getContext('2d');ha.append(cv);
let W,H,DPR,Z=[0,0,0,0],dk=false,fr=0,sp=.5,tsp=.5,drag=false,hov=0,hv=false,foc=false,SEED=[];
const isDk=()=>{const s=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),n=parseInt(s.replace('#','').padEnd(6,'0'),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)<128};
const PAL={l:['#0b5cff','#009bff','#002a77','#4d9bff','#00b4ff','#1f5be0','#5fa8ff'],d:['#ffffff','#8ec5ff','#4d8dff','#22d3ee','#c8defc','#5aa9ff','#9fd8ff']};
// each strand wanders through random points inside the tangle, then runs into the slider knob
const mkS=()=>{SEED=[...Array(7)].map((_,i)=>{const R=()=>Math.random();return{a:[.1+R()*.07,.05+R()*.05,.03+R()*.03],f:[1.5+R()*1.2,3+R()*1.5,5.5+R()*2],b:[.42+R()*.2,.22+R()*.12,.1+R()*.08],g:[1+R()*1,2.4+R()*1.4,4.5+R()*2],p:[...Array(6)].map(()=>R()*6.28),y0:(R()*2-1)*.5,w:.5+R()*.6,c:i}})};
const fit=()=>{const mob=matchMedia('(max-width:999px)').matches;DPR=Math.min(2,devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';
const hr=hero.getBoundingClientRect(),hl=document.querySelector('.hl').getBoundingClientRect().top-hr.top,hb=document.querySelector('.hb').getBoundingClientRect().bottom-hr.top,nb=document.querySelector('.nav').offsetHeight;
const gr=Math.max(...[...document.querySelectorAll('.hero .hw,.hero p,.hero .hb a')].map(e=>e.getBoundingClientRect().right))-hr.left;
Z=mob?[16,hb+28,W-16,hl-24]:[gr+56,nb+24,W-24,hl-28];dk=isDk()};
const geo=()=>{const zw=Z[2]-Z[0],zh=Z[3]-Z[1],cy=(Z[1]+Z[3])/2,kx=Z[0]+zw*sp,bh=Math.min(zh*.44,175),th=Math.min(zh*.42,165),tx0=Z[0]+8,tx1=kx;return{zw,zh,cy,kx,bh,th,tx0,tx1}};
const pos=e=>{const r=hero.getBoundingClientRect();return[Z[0]+Z[2]-(e.clientX-r.left),e.clientY-r.top]};
const near=([x,y])=>{const g=geo();return Math.abs(x-g.kx)<30&&Math.abs(y-g.cy)<g.bh+24};
const setX=x=>{const g=geo();tsp=Math.max(.12,Math.min(.94,(x-Z[0])/g.zw));hs.value=Math.round(106-tsp*100)};
hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,select,textarea'))return;const p=pos(e);if(near(p)){drag=true;setX(p[0]);hero.setPointerCapture&&hero.setPointerCapture(e.pointerId);e.preventDefault()}});
hero.addEventListener('pointermove',e=>{const p=pos(e);if(drag){setX(p[0]);return}hv=near(p)&&!e.target.closest('a,button');hero.style.cursor=hv?'ew-resize':''});
const up=()=>{drag=false};hero.addEventListener('pointerup',up);hero.addEventListener('pointercancel',up);hero.addEventListener('pointerleave',()=>{hv=false;if(!drag)hero.style.cursor=''});
hero.addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
hs.addEventListener('input',()=>{tsp=(106-hs.value)/100});hs.addEventListener('focus',()=>foc=true);hs.addEventListener('blur',()=>foc=false);
const draw=t=>{if(fr++%30==0)dk=isDk();sp+=(tsp-sp)*(RM?1:.16);hov+=((hv||drag||foc?1:0)-hov)*.2;const T=RM?0:t;
c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,H);if(Z[2]-Z[0]<120||Z[3]-Z[1]<120)return;
const g=geo(),P=dk?PAL.d:PAL.l;c.save();c.beginPath();c.rect(Z[0],Z[1],Z[2]-Z[0],Z[3]-Z[1]);c.clip();c.translate(Z[0]+Z[2],0);c.scale(-1,1);
// the single straight line
c.lineCap='round';c.lineJoin='round';c.strokeStyle=dk?'#ffffff':'#0b5cff';c.lineWidth=3;c.beginPath();c.moveTo(g.kx,g.cy);c.lineTo(Z[2]-6,g.cy);c.stroke();
// tangled strands: looping curves that drift left to right and gather into the knob
// the wave pattern keeps its size; the slider only decides how much of it is still tangled
const Lr=g.zw-8,len=Math.max(1,g.kx-g.tx0);
for(const s of SEED){const pts=[],ph=T*.00025*s.w;for(let d=0;d<=len;d+=3){const q=d/Lr,env=Math.min(1,(len-d)/70),st=Math.pow(Math.min(1,d/(Lr*.22)),1.5);
let u=d,v=s.y0*(1-q);for(let k=0;k<3;k++){u+=Lr*s.a[k]*Math.sin(6.283*s.f[k]*q+s.p[k]+ph*(k+1))*env*st;v+=s.b[k]*Math.sin(6.283*s.g[k]*q+s.p[k+3]+ph*(k+1.5))}
pts.push([g.tx0+Math.max(0,Math.min(len,u)),g.cy+v*env*g.th])}pts.push([g.kx,g.cy]);
c.strokeStyle=P[s.c%P.length];c.globalAlpha=dk?.85:.8;c.lineWidth=2.2;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke()}
c.globalAlpha=1;
// slider
const bar=dk?'#ffffff':'#002a77',ink=dk?'#002a77':'#ffffff';c.fillStyle=bar;c.beginPath();c.roundRect?c.roundRect(g.kx-3.5,g.cy-g.bh,7,g.bh*2,4):c.rect(g.kx-3.5,g.cy-g.bh,7,g.bh*2);c.fill();
const r=20+hov*3;c.fillStyle=dk?'rgba(255,255,255,.16)':'rgba(11,92,255,.14)';c.beginPath();c.arc(g.kx,g.cy,r+9+hov*3,0,6.3);c.fill();
c.fillStyle=bar;c.beginPath();c.arc(g.kx,g.cy,r,0,6.3);c.fill();
c.strokeStyle=ink;c.lineWidth=2.6;c.beginPath();c.moveTo(g.kx+3,g.cy-6.5);c.lineTo(g.kx-3.5,g.cy);c.lineTo(g.kx+3,g.cy+6.5);c.stroke();
if(foc){c.strokeStyle=dk?'#22d3ee':'#00b4ff';c.lineWidth=2;c.beginPath();c.arc(g.kx,g.cy,r+15,0,6.3);c.stroke()}
c.restore()};
mkS();fit();let vis=true,rq=0;const loop=t=>{rq=0;if(!vis)return;draw(t);rq=requestAnimationFrame(loop)};
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!rq)rq=requestAnimationFrame(loop)}).observe(hero);rq=requestAnimationFrame(loop);
setTimeout(fit,1600);let rz,lw=innerWidth;addEventListener('resize',()=>{if(innerWidth==lw)return;lw=innerWidth;clearTimeout(rz);rz=setTimeout(fit,150)});document.fonts&&document.fonts.ready.then(fit)})();
/* theme, form */
const R=document.documentElement;try{const t=localStorage.getItem("zt");if(t)R.dataset.theme=t}catch(e){}
const SUN=`<svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round'><circle cx='12' cy='12' r='4.2' fill='currentColor'/><path d='M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7'/></svg>`,MOON=`<svg width='22' height='22' viewBox='0 0 24 24' fill='currentColor'><path d='M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z'/></svg>`;
const isD=()=>R.dataset.theme?R.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches,ic=()=>{const d=isD();$('th').innerHTML=d?SUN:MOON;$('th').style.color=d?'#fbbf24':'var(--ac)'};ic();
$('th').onclick=()=>{R.dataset.theme=isD()?'light':'dark';try{localStorage.setItem('zt',R.dataset.theme)}catch(e){}ic()};
/* Enquiry form: send to the backend API; fall back to the original mailto flow if the API is unavailable (e.g. static hosting). */
$("fm").onsubmit=async e=>{e.preventDefault();const f=e.target,v=n=>f[n].value,ok=$("ok"),btn=f.querySelector('button[type="submit"]'),mailto=()=>{const b=`Name: ${v("n")}\nEmail: ${v("e")}\nCompany: ${v("c")}\nLooking for: ${v("t")}\n\n${v("m")}`;ok.textContent="Your email app is opening with your enquiry.";ok.style.display="block";location.href=`mailto:contact@zaratek.com?subject=${encodeURIComponent("Enquiry from "+v("n"))}&body=${encodeURIComponent(b)}`};
btn.disabled=true;try{const r=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:v("n"),email:v("e"),company:v("c"),lookingFor:v("t")||"",message:v("m"),website:f.website?f.website.value:""})});
if(r.ok){ok.textContent="Thank you. Your enquiry has been sent and we’ll reply within 1 day.";ok.style.display="block";f.reset()}else if(r.status===400||r.status===429){const d=await r.json().catch(()=>({}));ok.textContent=d.error||"Please check your details and try again.";ok.style.display="block"}else mailto()}catch(err){mailto()}finally{btn.disabled=false}};
