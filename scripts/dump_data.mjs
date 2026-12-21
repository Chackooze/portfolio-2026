import fs from 'fs';
const {projects}=await import('/tmp/pdf/data/projects.js');const {site}=await import('/tmp/pdf/data/site.js');const ex=await import('/tmp/pdf/data/experience.js');
fs.writeFileSync('/tmp/pdf/data.json',JSON.stringify({projects,site,experiences:ex.experiences,education:ex.education},null,1));
console.log(projects.length, Object.keys(site).join(','));
console.log(projects.map(p=>p.slug+' | '+p.category+' | '+(p.cover||'-')+' | g'+(p.gallery||[]).length+' | v:'+(p.video||'')).join('\n'))
