const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
// Support opening the extracted site directly from disk as well as via Pages.
if (location.protocol === 'file:') {
 $$('a[href$="/"]').forEach(link=>{
   if (link.protocol==='file:') link.href += 'index.html';
 });
}
const profile = {
 email: 'vikramadityarana7@gmail.com',
 github: $('.socials a').href,
 linkedin: $('.socials a:last-child').href
};
const role = document.documentElement.dataset.profile;
const projects = JSON.parse($('#cases').textContent);
const icon = key => $('#symbol-'+key).innerHTML;
const caseDialog = $('#case-study');
const contactDialog = $('#contact');
const resumeButton = $('#resumes');
const navToggle = $('.nav-toggle');
const panel = $('#portfolio-menu') || $('#navigation');
const feedbackTimers = new WeakMap();

$('.views').addEventListener('click',event=>{
 const view=event.target.closest('button');
 if(!view) return;
 $('#project-grid').classList.toggle('as-list',view.dataset.layout==='list');
 $$('.views button').forEach(el=>el.setAttribute('aria-pressed',el===view));
});

function showResumes(open){
 if (!resumeButton) return;
 $('#resume-panel').hidden=!open;
 resumeButton.setAttribute('aria-expanded',open);
}
function showNav(open){
 if (panel.id==='navigation') panel.classList.toggle('open',open);
 else panel.hidden=!open;
 navToggle.setAttribute('aria-expanded',open);
 navToggle.setAttribute('aria-label',open?'Close menu':'Open menu');
 navToggle.innerHTML=icon(open?'close':'menu');
}
const navOpen=()=>navToggle.getAttribute('aria-expanded')==='true';
resumeButton?.addEventListener('click',()=>{showNav(false);showResumes($('#resume-panel').hidden);});
navToggle.addEventListener('click',()=>{
 showResumes(false);
 showNav(!navOpen());
 if(navOpen() && role==='all') $('#navigation a').focus();
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(resumeButton && !$('#resume-panel').hidden) {showResumes(false);resumeButton.focus();}
 else if(navOpen()){showNav(false);navToggle.focus();}
});
document.addEventListener('click',e=>{
 if(!e.target.closest('.resume-wrap') || e.target.closest('.pdf-row'))showResumes(false);
 if(!e.composedPath().includes(navToggle) && navOpen() && (!panel.contains(e.target)||e.target.closest('a')))showNav(false);
 const btn=e.target.closest('[data-copy]');
 if(btn)copy(btn);
});
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.resume-wrap'))showResumes(false);
 if(!panel.contains(e.target)&&!navToggle.contains(e.target)&&navOpen())showNav(false);
});
window.addEventListener('pageshow',()=>{
 showResumes(false);showNav(false);
});

async function copy(btn){
 const isEmail=btn.dataset.copy==='email';
 const pageURL=location.protocol==='file:' ? $('link[rel="canonical"]').href : new URL(location.pathname.replace(/index\.html$/, ''), location.origin).href;
 const value=isEmail ? profile.email : pageURL;
 const note=$('.feedback',btn.closest('.contact-options,.permalink'));
 clearTimeout(feedbackTimers.get(btn));
 try{
  await navigator.clipboard.writeText(value);
  btn.innerHTML=icon('check')+(isEmail?'':'Link copied');
  note.textContent=isEmail?'Email copied':'Portfolio link copied';
  feedbackTimers.set(btn,setTimeout(()=>{
    btn.innerHTML=isEmail?icon('copy'):icon('link')+'Copy portfolio link';
    note.textContent='';
  },2300));
 }catch{
  const field=document.createElement('input');
  field.value=value;field.readOnly=true;
  field.setAttribute('aria-label','Select and copy '+(isEmail?'email':'link'));
  note.replaceChildren(field);field.focus();field.select();
 }
}

$('#contact-button').onclick=()=>contactDialog.showModal();
$$('dialog').forEach(dialog=>{
 dialog.addEventListener('click',e=>{
  if(e.target.closest('[data-close]'))dialog.close();
  if(e.target!==dialog)return;
  const box=dialog.getBoundingClientRect();
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
 });
});
const navLinks=$$('#navigation a');
function updateNav(){
 const edge = $('#header').offsetHeight+Math.min(130,window.innerHeight*.22);
 let active=navLinks.filter(a=>$(a.hash).getBoundingClientRect().top<=edge).pop()||navLinks[0];
 if(scrollY>0 && innerHeight+scrollY>=document.documentElement.scrollHeight-3) active=navLinks.at(-1);
 navLinks.forEach(a=>{
  if(a===active)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
}
addEventListener('scroll',updateNav,{passive:true});
addEventListener('resize',updateNav);
updateNav();

const walkthroughs = {
 pipeline:{
   title:'Inside the pipeline', subtitle:'Select a stage to see what happens to a prompt.',
   steps:[
    ['Prompt','Text input','A prompt such as “a hiker by a mountain lake at sunset” is encoded into a numerical representation that guides generation.'],
    ['Inference','Denoising','The pretrained model repeatedly refines a noisy representation using the prompt as a guide. This is the stage where I worked on tensor operations.'],
    ['Image','Decoding','The decoder turns the refined representation into pixels. For this portfolio, the landscape is an illustration of the example prompt.']
   ]
 },
 journey:{
   title:'Patient journey', subtitle:'Explore the appointment workflow in the prototype.',
   steps:[
    ['Discover','Find a specialty','The prototype matches symptom keywords to specialty categories. Patients can then browse the list of doctors.'],
    ['Book','Request a visit','The patient selects a doctor and requests an appointment. The React interface sends the details to the Django REST API.'],
    ['Follow up','View appointment status','The patient can check the appointment record as its status changes. Medication reminders were part of the design proposal.']
   ]
 }
};
function demo(type) {
 if(type==='retention')return `<h3>What counts as a return?</h3><p>In this sample, five players first logged in on Monday. Select the ones who came back on Tuesday.</p>
 <div class="players" role="group" aria-label="Players who returned the next day">${['A','B','C','D','E'].map((name,i)=>`<button aria-pressed="${i===0||i===2}" aria-label="Player ${name}">${name}</button>`).join('')}</div>
 <p class="result" aria-live="polite"></p><details><summary>See the MySQL query</summary><pre><code>WITH first_login AS (
  SELECT player_id, MIN(event_date) AS joined
  FROM Activity
  GROUP BY player_id
)
SELECT ROUND(AVG(EXISTS (
  SELECT 1 FROM Activity a
  WHERE a.player_id = f.player_id
    AND a.event_date = DATE_ADD(f.joined, INTERVAL 1 DAY)
)), 2) AS fraction
FROM first_login f;</code></pre></details>`;
 if(type==='scan') return `<h3>Try a sample check-in</h3><p>Scan twice or expire the session to see how the rules work. This simulation uses one fictional student.</p>
 <div class="demo-buttons"><button data-scan="scan">Scan QR</button><button data-scan="expire">Expire session</button><button data-scan="reset">Reset</button></div>
 <p class="result" aria-live="polite">Session active. No check-in yet.</p>`;
 if(type==='map') return `<h3>Try the two-step flow</h3><p>Select a destination to see a route from the main gate on an illustrative campus map.</p>
 <div class="demo-buttons" role="group" aria-label="Destination"><button data-route="Library">Library</button><button data-route="Café">Café</button><button data-route="Lab">Lab</button></div>
 <svg class="map" viewBox="0 0 500 190" role="img" aria-label="Sample campus map"><rect width="500" height="190" fill="#e5ecf4"/>
 <path d="M0 62H500M0 130H500M74 0V190M228 0V190M404 0V190" stroke="white" stroke-width="18"/>
 <path d="M0 0H58V43H0M250 75H383V114H250M425 143H500V190H425" fill="#b9e1cd"/>
 <path id="route" stroke="#2459ff" stroke-width="6" fill="none" stroke-linejoin="round"/>
 <g fill="#1c3058" font-size="18" text-anchor="middle"><text x="74" y="170">Main gate</text><text x="228" y="36">Library</text><text x="404" y="36">Café</text><text x="404" y="170">Lab</text></g>
 <g stroke="white" stroke-width="3"><circle cx="74" cy="130" r="9" fill="#152440"/><circle id="pin" r="10" fill="#2459ff"/></g></svg>
 <p class="result" aria-live="polite"></p>`;
 const w=walkthroughs[type];
 return `<h3>${w.title}</h3><p>${w.subtitle}</p><div class="demo-buttons" role="group" aria-label="${w.title}">${w.steps.map(([label],i)=>`<button data-step="${i}">${label}</button>`).join('')}</div><div class="demo-text" aria-live="polite"></div>`;
}
function activateDemo(type) {
 const block=$('.demo',caseDialog);
 const result=$('.result',block);
 if(type==='retention'){
  const update=()=>{
    const count=$$('button[aria-pressed="true"]',block).length;
    result.textContent=count+' of 5 players returned. Next-day retention is '+(count*20)+'%.';
  };
  $$('button',block).forEach(btn=>btn.onclick=()=>{btn.setAttribute('aria-pressed',btn.getAttribute('aria-pressed')!=='true');update();});
  update();return;
 }
 if(type==='scan'){
   let expired=false, checked=false;
   $$('button',block).forEach(btn=>btn.onclick=()=>{
    if(btn.dataset.scan==='reset'){expired=false;checked=false;result.textContent='Session active. No check-in yet.';}
    else if(btn.dataset.scan==='expire'){expired=true;result.textContent='Session expired. Scans are now closed.';}
    else if(expired)result.textContent='Scan rejected. This session has expired.';
    else if(checked)result.textContent='Already checked in. No duplicate record was added.';
    else{checked=true;result.textContent='Check-in accepted. One attendance record saved in this demo.';}
   });return;
 }
 const buttons=$$('button',block);
 function select(btn){
  buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));
  if(type==='map'){
   const route=btn.dataset.route;
   const [x,y,path,guide]={
     'Library':[228,62,'H228V62','Walk east to the first junction, then north to the library.'],
     'Café':[404,62,'V62H404','Head north, then follow the upper path east to the café.'],
     'Lab':[404,130,'H404','Follow the lower path east past the first junction to the lab.']
   }[route];
   $('#route').setAttribute('d','M74 130'+path);
   $('#pin').setAttribute('cx',x);$('#pin').setAttribute('cy',y);
   result.textContent=guide;
  }else{
   const [,title,text]=walkthroughs[type].steps[btn.dataset.step];
   $('.demo-text',block).innerHTML=`<strong>${title}</strong><p>${text}</p>`;
  }
 }
 buttons.forEach(btn=>btn.onclick=()=>select(btn));
 select(buttons[0]);
}

$('#project-grid').addEventListener('click',event=>{
 const button=event.target.closest('[data-project]');
 if(!button)return;
 const key=button.dataset.project;
 const p=projects[key];
 $('#case-category').textContent=[p.category,p.date].filter(Boolean).join('  ·  ');
 $('#case-content').innerHTML=`
  <h2 id="case-title">${p.title}</h2>
  <p class="case-summary">${p.summary}</p>
  ${p.tagHTML}
  <h3>The problem</h3><p>${p.issue}</p>
  <h3>${key==='qr'?'How it works':'My approach'}</h3><p>${p.built}</p>
  <div class="demo">${demo(p.demo)}</div>
  <h3>${role==='cybersecurity'?'Security considerations':(key==='sql'?'What I learned':'What I’d check next')}</h3>
  <p>${p.takeaway}</p>
  <div class="case-actions">
    ${p.repo?`<a class="btn dark" target="_blank" rel="noopener noreferrer" href="${profile.github}/${p.repo}">${icon('github')}View on GitHub</a>`:''}
    <button class="btn quiet" data-close>Back to projects</button>
  </div>`;
 activateDemo(p.demo);
 caseDialog.showModal();caseDialog.scrollTop=0;
});
