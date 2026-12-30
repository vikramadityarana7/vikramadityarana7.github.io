// Run "node generate.mjs" after changing the shared template or portfolio content.
import { mkdirSync,readFileSync,writeFileSync } from 'node:fs';
import { roles,projects,notes } from './src/content.mjs';
import { icon } from './src/icons.mjs';

const site='https://vikramadityarana7.github.io';
const route=id=>id==='all'?'/':'/'+id+'/';
const pdf=id=>'/resumes/Vikramaditya_Chauhan_'+roles[id].pdf+'.pdf';
const ids=Object.keys(roles);
const profiles=ids.slice(1);
const template=name=>readFileSync('src/'+name+'.html','utf8');
const fill=(page,fields)=>page.replace(/{{(\w+)}}/g,(_,name)=>{
 if(!(name in fields)) throw Error('Missing '+name);
 return fields[name];
});
const buttons=['menu','close','check','github','copy','link'].map(key=>`<template id="symbol-${key}">${icon(key)}</template>`).join('');
const contact=`<div class="email-line"><a href="mailto:vikramadityarana7@gmail.com">${icon('mail')}vikramadityarana7@gmail.com</a>
      <button class="icon-button" data-copy="email" aria-label="Copy email address" title="Copy email address">${icon('copy')}</button></div>
      <div class="contact-links"><a target="_blank" rel="noopener noreferrer" href="https://github.com/vikramadityarana7">${icon('github')}GitHub</a><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/vikramaditya00000/">${icon('linkedin')}LinkedIn</a></div>
      <span class="feedback" role="status"></span>`;
const talk=style=>`<button class="btn ${style}" id="contact-button" aria-haspopup="dialog">${icon('mail')}Get in touch</button>`;
const toggle=target=>`<button class="nav-toggle icon-button" aria-controls="${target}" aria-expanded="false" aria-label="Open menu">${icon('menu')}</button>`;
const allResumes=`<div class="resume-wrap">
 <button id="resumes" class="btn dark" aria-expanded="false" aria-controls="resume-panel" aria-label="Resumes by role">${icon('file')}Resumes${icon('chevron')}</button>
 <div id="resume-panel" class="popup" hidden>
  <div class="menu-title">Resumes by role <small>PDF</small></div>
  ${profiles.map(id=>`<div class="pdf-row"><a href="${pdf(id)}" target="_blank" rel="noopener" aria-label="Open ${roles[id].label} resume PDF in a new tab">${icon(roles[id].icon)}${roles[id].label}</a>
    <a class="icon-button" aria-label="Download ${roles[id].label} resume" title="Download ${roles[id].label} PDF" href="${pdf(id)}" download>${icon('download')}</a></div>`).join('')}
 </div>
</div>${toggle('navigation')}`;
const roleBar=`<div class="role-bar">
 <h2 id="role-label">Explore by role</h2>
 <div class="roles" role="group" aria-labelledby="role-label">
  <a class="choice" aria-current="page" href="#projects">${icon('grid')}All roles</a>
  ${profiles.map(id=>`<a class="choice" href="${route(id)}">${icon(roles[id].icon)}${roles[id].label}</a>`).join('')}
 </div>
</div>`;

const menu=(id,order)=>`${talk('dark')}<div class="more-wrap">
 ${toggle('portfolio-menu')}
 <div id="portfolio-menu" class="popup" hidden>
  <div class="mobile-section-links"><a href="#overview">Overview</a><a href="#projects">Projects</a>${order}</div>
  <a href="${pdf(id)}" download>${icon('download')}Download resume</a>
  <div class="permalink"><button data-copy="page">${icon('link')}Copy portfolio link</button><span class="feedback" role="status"></span></div>
  <div class="menu-title">Other portfolios</div>
  ${ids.filter(other=>other!==id).map(other=>`<a href="${route(other)}">${icon(roles[other].icon)}${other==='all'?'Full portfolio':roles[other].label}</a>`).join('')}
 </div>
</div>`;
const legacy=`<script>
    // Keep previously shared role links working.
    const previous = new URL(location.href);
    const target = previous.searchParams.get('role');
    if (${JSON.stringify(profiles)}.includes(target)) {
      previous.pathname = new URL('./' + target + '/', previous).pathname;
      previous.searchParams.delete('role');
      location.replace(previous);
    }
  </script>`;

const details={
 'business-analyst':{
  track:'business analysis', icons:['chart','grid','layers','file'],
  focus:{
   sql:['Retention analysis',['MySQL','Cohorts','Self-joins']],
   baymax:['Process mapping',['Patient journey','Workflow mapping']],
  }
 },
 'product-manager':{
  track:'product management',icons:['layers','chart','grid','case'],
  focus:{
   campus:['Service discovery',['User flow','Prototyping','React']],
   baymax:['Journey design',['Patient journey','Booking flow']],
   qr:['Product validation',['User feedback','Check-in flow']]
  }
 },
 cybersecurity:{
  track:'application security',icons:['shield','link','layers','chip'],
  focus:{
   qr:['Session validation',['Session expiry','Duplicate checks']],
   baymax:['Access control design',['Patient privacy','Permissions']]
  }
 },
 'ai-intern':{
  track:'applied AI',icons:['chip','grid','chart','layers'],
  focus:{
   image:['Generative AI',['Stable Diffusion','Inference']],
   sql:['Data preparation',['MySQL','Aggregation','Joins']]
  }
 }
};
const tags=items=>`<span class="tags">${items.map(t=>'<span>'+t+'</span>').join('')}</span>`;
const navSkills='<a href="#skills">Skills</a>';
const navExperience='<a href="#experience">Experience</a>';

for (const id of ids) {
 const r=roles[id], info=details[id], focused=id!=='all';
 const order=focused?navSkills+navExperience:navExperience+navSkills;
 const title='Vikramaditya Chauhan — '+(focused?r.label+' ':'')+'Portfolio';
 const image=(focused?id:'workspace')+'.webp';
 const cases={};
 const cards=r.work.map(key=>{
  const p=projects[key];
  const [category,topics]=info?.focus[key]||[p.category,p.tags];
  const [summary,takeaway]=notes[id]?.[key]||[p.summary,p.takeaway];
  cases[key]={...p,summary,takeaway,category,tagHTML:tags(p.tags)};
  return `<button class="project" data-project="${key}" aria-haspopup="dialog" aria-label="View ${p.title} project">
   <span class="cover"><img loading="lazy" src="/images/${p.cover}" alt="" width="800" height="460"></span>
   <span class="project-body"><span class="project-title">${p.title}</span><span class="summary">${summary}</span>${tags(topics)}</span>
  </button>`;
 }).join('\n');
 const skills=fill(template('skills'),{
  skills:r.skills.map(([name,text],i)=>`<div><span class="skill-icon">${icon(info?.icons[i]||roles[profiles[i]].icon)}</span><h3>${name}</h3><p>${text}</p></div>`).join('\n')
 });
 const skillSection=['ai-intern','cybersecurity'].includes(id)?skills.replace(/<div class="certificates">[\s\S]*?<\/section>/,'</section>'):skills;
 const experience=fill(template('experience'),{internship:r.internship});
 const fields={
  id,title,bio:r.bio,image,contact,order,cards,
  description:focused?r.bio:'Computer science student at Chandigarh University. Explore my projects, experience, skills and resumes in business analysis, product management, cybersecurity and AI.',
  url:site+route(id),imageURL:site+'/images/'+image,
  alt:r.alt||'A developer’s desk with a laptop, a bar chart, an AI chip and a security shield',
  pageClass:focused?'focused':'overview-page',legacy:focused?'':legacy,
  specialty:focused?`<p class="role-title">${r.label}</p>`:'',
  selector:focused?'':roleBar,
  tools:focused?menu(id,order):allResumes,
  primary:focused?`<a class="btn primary" target="_blank" rel="noopener" href="${pdf(id)}">${icon('file')}View resume</a>
           <a class="btn quiet browse" href="#projects">View projects</a>`:talk('primary'),
  closing:focused?`I’m looking for an internship in ${info.track}.`:'Open to internships and project collaborations.',
  background:focused?skillSection+experience:experience+skillSection,
  cases:JSON.stringify(cases).replaceAll('<','\\u003c')
 };
 const base=focused?'../':'./';
 const html=fill(template('page'),fields)
   .replace(/(href|src)="\/(?!\/)/g,(_,key)=>key+'="'+base)
   .replace(/<span data-icon="(\w+)"><\/span>/g,(_,key)=>icon(key))
   .replace('</body>',buttons+'\n</body>');
 mkdirSync('.'+route(id),{recursive:true});
 writeFileSync('.'+route(id)+'index.html',html);
}

