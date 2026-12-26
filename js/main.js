const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const P='LED Aluminium Profiles',D='LED Diffusers',S='LED Strip Lights',A='Profile Accessories';
const E='Electrical Products',N='Networking Products',V='CCTV and Surveillance',F='Fire Safety Products',I='Interior Materials';
const items=[
['01-electrical-db-rccb-panel','DB, RCCB, MCB and Cables',E,'Distribution boards, protection devices and copper cables.'],
['02-electrical-wiring-lighting','Wiring, Switches and Lights',E,'Wires, switches, sockets, bulbs and downlights.'],
['03-networking-rack-switch','Network Rack and Switch',N,'Racks and switches for organised networks.'],
['04-networking-router-lan-cabling','Router, LAN Cable and I/O',N,'Routers, LAN cables, connectors and tools.'],
['05-cctv-cameras','CCTV Cameras',V,'Bullet and dome cameras.'],
['06-cctv-dvr-nvr-monitoring','DVR/NVR and Monitor',V,'Recording and live monitoring equipment.'],
['07-smoke-detector-fire-alarm','Smoke Detector and Alarm',F,'Detectors, manual call points and hooters.'],
['08-fire-safety-equipment','Fire Safety Equipment',F,'Extinguishers, alarm panel, blanket and exit sign.'],
['09-minor-interior-work','Interior Materials',I,'Ceiling tiles, panels, finishes and tools.'],

['recessed-led-aluminium-profile','Recessed Profile',P,'Sits flush inside ceilings, walls or furniture.'],
['surface-mounted-led-profile','Surface Mounted Profile',P,'Fixes directly on a finished surface.'],
['corner-led-profile','Corner Profile',P,'Throws light from wall and cabinet corners.'],
['pendant-led-profile','Pendant Profile',P,'Suspended linear light for desks and tables.'],
['deep-led-profile','Deep Profile',P,'Extra depth helps reduce visible LED dots.'],
['flexible-led-profile','Flexible Profile',P,'Bends for curves and custom shapes.'],
['opal-led-diffuser','Opal Diffuser',D,'Soft, even light output.'],
['transparent-led-diffuser','Transparent Diffuser',D,'Clear cover; LEDs stay visible.'],
['frosted-led-diffuser','Frosted Diffuser',D,'Textured finish that lowers glare.'],
['milky-white-diffuser','Milky White Diffuser',D,'Dense white cover for a smooth line.'],
['led-strip-light','LED Strip Light',S,'Flexible strip for profiles and coves.'],
['cob-led-strip','COB LED Strip',S,'Continuous, dot-free looking light.'],
['led-profile-end-caps','End Caps',A,'Closes profile ends neatly.'],
['led-mounting-clips','Mounting Clips',A,'Holds profiles in place.'],
['led-connectors','LED Connectors',A,'Joins strips and wires.'],
['led-profile-accessories','Accessory Set',A,'Covers, clips, caps and hanging parts.']];
const services=[["01-electrical-db-rccb-panel", "Electrical DB dressing and panel installation", "Neat, safe distribution boards and panels.", ["DB dressing with ferruled, bunched wiring", "LT, UPS and distribution panel installation", "RCCB, MCB and copper cable installation", "Cable termination with safety compliance"]], ["02-electrical-wiring-lighting", "Electrical wiring and designer lighting", "Wiring, switches and designer lights.", ["Wiring, switches and sockets", "Track, profile, LED and custom lights", "Sales and installation", "Cable tray and raceway laying"]], ["03-networking-rack-switch", "Network rack and switch setup", "Structured racks that are easy to maintain.", ["Rack and switch installation", "Patch panel termination", "Cable dressing inside racks"]], ["04-networking-router-lan-cabling", "LAN cabling and networking", "Cabling and connectivity for offices.", ["LAN cable laying", "I/O point termination", "Router and network setup"]], ["05-cctv-cameras", "CCTV camera installation", "Indoor and outdoor camera coverage.", ["Bullet and dome cameras", "Camera positioning and cabling"]], ["06-cctv-dvr-nvr-monitoring", "DVR/NVR and monitoring setup", "Recording and live viewing.", ["DVR or NVR installation", "Storage and monitor connection"]], ["07-smoke-detector-fire-alarm", "Smoke detector and fire alarm", "Early warning for your premises.", ["Smoke detectors", "Manual call points and hooters", "Alarm wiring"]], ["08-fire-safety-equipment", "Fire safety equipment", "Equipment for emergency readiness.", ["Fire extinguishers and fire blankets", "Fire alarm panel", "Exit signage"]], ["09-minor-interior-work", "Minor interior work", "Small finishing jobs alongside electrical work.", ["Ceiling tiles and panels", "Painting and surface repair", "Flooring and wall finish touch-ups"]], ["10-complete-project-handover", "Complete project handover and maintenance", "One team from planning to handover and upkeep.", ["Electrical and networking under one roof", "Checklist-based handover", "Annual maintenance and repair services"]]];
const form=$('#bulk'),box=$('#box'),grid=$('#grid');
function show(html){box.lastElementChild.innerHTML=html;box.showModal()}
function enquire(i){const p=items[i];box.close();if(!form){location.href='contact.html?p='+i+'#enquiry';return}form.Category.value=p[2];form.Message.value='Enquiry for '+p[1];$('#enquiry').scrollIntoView()}
function render(c){
 if(!grid)return;const max=+grid.dataset.limit||99;
 grid.innerHTML=items.map((p,i)=>(c!=='All'&&p[2]!==c)||i>=max?'':`<article class="card"><div class="pic"><img src="images/${p[0]}.webp" alt="${p[1]}" loading="lazy"></div><div class="body"><h3>${p[1]}</h3><p>${p[3]}</p><button class="btn alt" data-view="${i}">View Details</button><button class="btn" data-ask="${i}">Enquire Now</button></div></article>`).join('');
 $$('#filters button').forEach(b=>b.classList.toggle('on',b.textContent===c));
}
if($('#filters'))$('#filters').innerHTML=['All',E,N,V,F,I,P,D,S,A].map(c=>`<button>${c}</button>`).join('');
const q=new URLSearchParams(location.search);
render(q.get('c')||'All');
if(form&&q.get('p')&&items[q.get('p')])enquire(q.get('p'));
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');if(e.target===box)box.close();if(!t)return;
 const {svc,sask,view,ask,full,cap,go}=t.dataset;
 if(t.closest('#filters'))render(t.textContent);
 if(go)render(go);
 if(svc){const [f,n,d,l]=services[svc];show(`<img src="images/services/${f}.webp" alt="${n}"><h3>${n}</h3><p>${d}</p><ul class="pts">${l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row"><button class="btn" data-sask="${svc}">Enquire Now</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/917070589359?text=${encodeURIComponent('Hi ZIGWIRE, I want details of '+n)}">WhatsApp</a></div>`)}
 if(sask){const n=services[sask][1];box.close();if(form){form.Category.value=n;form.Message.value='Enquiry for '+n;$('#enquiry').scrollIntoView()}else location.href='contact.html#enquiry'}
 if(view){const p=items[view];show(`<img src="images/${p[0]}.webp" alt="${p[1]}"><h3>${p[1]}</h3><p>${p[2]}. ${p[3]}</p><p>Sizes, lengths, finish and availability: please enquire.</p><div class="row"><button class="btn" data-ask="${view}">Enquire Now</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/917070589359?text=${encodeURIComponent('Hi ZIGWIRE, I want details of '+p[1])}">WhatsApp</a></div>`)}
 if(ask)enquire(ask);
 if(full)show(`<img src="${full}" alt="${cap}"><h3>${cap}</h3>`);
 if(t.classList.contains('x'))box.close();
});
const menu=$('#menu'),burger=$('#burger');
function toggle(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.innerHTML=`<i class="fa-solid fa-${o?'xmark':'bars'}"></i>`}
burger.onclick=()=>toggle(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.closest('a'))toggle(false)};
$$('form').forEach(f=>f.addEventListener('submit',e=>{
 e.preventDefault();
 const bad=[...f.elements].filter(x=>x.willValidate&&(!x.checkValidity()||(x.required&&!x.value.trim())));
 [...f.elements].forEach(x=>x.classList.toggle('bad',bad.includes(x)));
 f.querySelector('.err').textContent=bad.length?'Please check the highlighted fields. Mobile number must be 10 digits.':'';
 if(bad.length)return bad[0].focus();
 const text='Hi ZIGWIRE, I have an enquiry.\n'+[...new FormData(f)].filter(x=>x[1]).map(x=>x.join(': ')).join('\n');
 if(e.submitter&&e.submitter.value==='mail')location.href='mailto:zigwire.ncr@gmail.com?subject=Bulk%20Enquiry&body='+encodeURIComponent(text);
 else window.open('https://wa.me/917070589359?text='+encodeURIComponent(text),'_blank');
}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.reveal').forEach(el=>io.observe(el));
document.addEventListener('click',e=>{if(!e.composedPath().some(n=>n.tagName==='HEADER'))toggle(false)});
