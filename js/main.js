const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const P='LED Aluminium Profiles',D='LED Diffusers',S='LED Strip Lights',A='Profile Accessories';
const items=[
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
const form=$('#bulk'),box=$('#box'),grid=$('#grid');
function show(html){box.lastElementChild.innerHTML=html;box.showModal()}
function enquire(i){const p=items[i];box.close();if(!form){location.href='contact.html?p='+i+'#enquiry';return}form.Category.value=p[2];form.Message.value='Enquiry for '+p[1];$('#enquiry').scrollIntoView()}
function render(c){
 if(!grid)return;const max=+grid.dataset.limit||99;
 grid.innerHTML=items.map((p,i)=>(c!=='All'&&p[2]!==c)||i>=max?'':`<article class="card"><div class="pic"><img src="images/${p[0]}.webp" alt="${p[1]}" loading="lazy"></div><div class="body"><h3>${p[1]}</h3><p>${p[3]}</p><button class="btn alt" data-view="${i}">View Details</button><button class="btn" data-ask="${i}">Enquire Now</button></div></article>`).join('');
 $$('#filters button').forEach(b=>b.classList.toggle('on',b.textContent===c));
}
if($('#filters'))$('#filters').innerHTML=['All',P,D,S,A].map(c=>`<button>${c}</button>`).join('');
const q=new URLSearchParams(location.search);
render(q.get('c')||'All');
if(form&&q.get('p')&&items[q.get('p')])enquire(q.get('p'));
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');if(e.target===box)box.close();if(!t)return;
 const {view,ask,full,cap,go}=t.dataset;
 if(t.closest('#filters'))render(t.textContent);
 if(go)render(go);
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
