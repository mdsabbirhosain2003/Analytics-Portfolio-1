(() => {
 const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
  const themeBtn=$('#themeToggle');
  const saved=localStorage.getItem('portfolio-theme');
  if(saved)document.documentElement.dataset.theme=saved;
  function updateThemeLabel(){if(themeBtn){const light=document.documentElement.dataset.theme==='light';themeBtn.textContent=light?'☾ Dark':'☀ Light';themeBtn.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');}}
 updateThemeLabel(); themeBtn?.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;localStorage.setItem('portfolio-theme',next);updateThemeLabel();});
  const menu=$('#menuToggle'), nav=$('#mainNav'); const closeMenu=()=>{nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰';}; menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.textContent=open?'✕':'☰';}); nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu)); document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  const current=location.pathname.split('/').pop()||'index.html';$$('.nav a[data-page]').forEach(a=>{if(a.dataset.page===current){a.classList.add('active');a.setAttribute('aria-current','page');}});
  const observer=('IntersectionObserver' in window)?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08}):null;
 $$('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));
 $$('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{const type=btn.dataset.filter;$$('[data-filter]').forEach(b=>b.classList.toggle('active',b===btn));$$('[data-category]').forEach(card=>{card.hidden=type!=='all'&&card.dataset.category!==type;});}));
  const form=$('#contactForm');form?.addEventListener('submit',e=>{e.preventDefault();
  const data=new FormData(form);
  const subject=encodeURIComponent(data.get('subject')||'Web analytics project enquiry');
  const body=encodeURIComponent(`Hi,\n\n${data.get('message')||''}\n\nName: ${data.get('name')||''}\nReply email: ${data.get('email')||''}`);
  const email=form.dataset.email||'mdsabbirhosain2003@gmail.com';
  if(email==='mdsabbirhosain2003@gmail.com'){alert('Before using the contact form, replace mdsabbirhosain2003@gmail.com in contact.html with your real email.');
  return;}location.href=`mailto:${email}?subject=${subject}&body=${body}`;});
  const year=$('#year');
  if(year)year.textContent=new Date().getFullYear();

  // Interactive demo dashboard: all displayed values are illustrative/synthetic.
  const periodData={7:{users:'24,860',sessions:'31,420',purchases:'1,284',rate:'4.08%'},30:{users:'98,430',sessions:'126,710',purchases:'5,146',rate:'4.06%'},90:{users:'286,920',sessions:'371,500',purchases:'14,982',rate:'4.03%'}};
  $$('[data-period]').forEach(btn=>btn.addEventListener('click',()=>{const key=btn.dataset.period;$$('[data-period]').forEach(b=>b.classList.toggle('active',b===btn));Object.entries(periodData[key]).forEach(([name,value])=>{const target=$(`[data-metric="${name}"]`);if(target)target.textContent=value;});const axis=$$('.chart-axis span');const labels=key==='7'?['Day 1','Day 3','Day 5','Day 7']:key==='30'?['Day 1','Day 10','Day 20','Day 30']:['Day 1','Day 30','Day 60','Day 90'];axis.forEach((el,i)=>el.textContent=labels[i]);}));
  const journeyContent=[
   {k:'STEP 01 · CAPTURE',title:'A visitor interacts with the website.',text:'A user clicks a key button or completes an action. The website captures the interaction with a meaningful event name and relevant context.',code:'event: button_click<br>button_text: "Add to cart"<br>page_location: /product',event:'click'},
   {k:'STEP 02 · ORGANIZE',title:'GTM receives and organizes the event.',text:'A dataLayer event gives Google Tag Manager a consistent signal. Triggers, variables, and tags decide what should happen next.',code:'event: add_to_cart<br>ecommerce.currency: USD<br>ecommerce.value: 49.00',event:'dataLayer'},
   {k:'STEP 03 · ROUTE',title:'The event is sent through the chosen data path.',text:'Depending on the implementation, browser tags or a server-side tagging endpoint route event data to approved measurement destinations.',code:'source: browser / server<br>event_id: demo_12345<br>consent: checked',event:'route'},
   {k:'STEP 04 · DELIVER',title:'Analytics platforms receive the event.',text:'GA4 and Meta can receive the appropriate event payloads. Event naming, parameters, consent, and deduplication need careful validation.',code:'GA4: add_to_cart<br>Meta: AddToCart<br>event_id: demo_12345',event:'GA4 + Meta'},
   {k:'STEP 05 · VERIFY',title:'Validate the setup before reporting.',text:'Use preview and debugging tools to confirm the event fires once, parameters are correct, and the receiving platform processes the event as expected.',code:'GTM Preview: checked<br>GA4 DebugView: checked<br>Event QA: documented',event:'verified'}
  ];
  const journeyFields={k:$('#journeyKicker'),title:$('#journeyTitle'),text:$('#journeyText'),code:$('#journeyCode'),core:$('#journeyCore')};
  $$('[data-journey]').forEach(btn=>btn.addEventListener('click',()=>{const item=journeyContent[Number(btn.dataset.journey)];$$('[data-journey]').forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});if(item&&journeyFields.k){journeyFields.k.textContent=item.k;journeyFields.title.textContent=item.title;journeyFields.text.textContent=item.text;journeyFields.code.innerHTML=item.code;journeyFields.core.querySelector('strong').textContent=item.event;}}));
  const controlModules=[
   {k:'MODULE 01 · CAPTURE',title:'Google Tag Manager',text:'Organize tags, triggers, and variables to capture meaningful website interactions and pass consistent event data to the right destinations.',tags:['Tags','Triggers','Data layer']},
   {k:'MODULE 02 · PROCESS',title:'Data collection & routing',text:'Shape event payloads, respect consent choices, and route the right data through browser-side or server-side infrastructure.',tags:['Event payloads','Consent','sGTM']},
   {k:'MODULE 03 · SEND',title:'GA4, Meta & ad platforms',text:'Deliver appropriately mapped events to analytics and advertising platforms, with consistent identifiers and deduplication where required.',tags:['GA4','Meta Pixel','Conversions API']},
   {k:'MODULE 04 · MEASURE',title:'Validation & reporting',text:'Test the implementation, investigate discrepancies, and turn verified event data into understandable reports and business insights.',tags:['Debugging','QA','Looker Studio']}
  ];
  $$('[data-module]').forEach(btn=>btn.addEventListener('click',()=>{const item=controlModules[Number(btn.dataset.module)];$$('[data-module]').forEach(b=>b.classList.toggle('active',b===btn));if(item&&$('#controlKicker')){$('#controlKicker').textContent=item.k;$('#controlTitle').textContent=item.title;$('#controlText').textContent=item.text;$('#controlTags').innerHTML=item.tags.map(tag=>`<span>${tag}</span>`).join('');}}));
  // Lightweight page-specific control-room interactions (no additional libraries or renderers).
  $$('[data-mini-module]').forEach(btn=>btn.addEventListener('click',()=>{
    const section=btn.closest('.mini-console'); if(!section)return;
    section.querySelectorAll('[data-mini-module]').forEach(node=>{const active=node===btn;node.classList.toggle('active',active);node.setAttribute('aria-pressed',String(active));});
    const title=section.querySelector('[data-mini-title]'),copy=section.querySelector('[data-mini-copy]'),flow=section.querySelector('[data-mini-flow]');
    if(title)title.textContent=btn.dataset.title||'';
    if(copy)copy.textContent=btn.dataset.copy||'';
    if(flow)flow.textContent=btn.dataset.flow||'';
  }));

})();
