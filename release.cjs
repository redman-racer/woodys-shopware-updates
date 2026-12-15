'use strict';
const fs=require('node:fs'),vm=require('node:vm'),{execFileSync}=require('node:child_process');
const read=p=>fs.readFileSync(p,'utf8');
const write=(p,data)=>fs.writeFileSync(p,typeof data==='string'?data:JSON.stringify(data,null,2)+'\n');
const load=p=>JSON.parse(read(p));
const pattern=/^\d+\.\d+\.\d+$/;
function compare(a,b){
 if(!pattern.test(a)||!pattern.test(b))throw Error('Invalid current version');
 return a.localeCompare(b,'en',{numeric:true});
}
// New builds and rollbacks must not reuse a number already tested on either channel.
function next(stable,development=stable){
 const version=compare(stable,development)>=0?stable:development;
 const [major,minor,patch]=version.split('.');return major+'.'+minor+'.'+(+patch+1);
}
function convert(text,from,to,oldVersion,version){
 const marker='// ==/UserScript==',end=text.indexOf(marker);
 if(end<0||!pattern.test(oldVersion)||!pattern.test(version))throw Error('Invalid release metadata');
 const header=text.slice(0,end);
 if(!header.includes('@version      '+oldVersion+'\n')||!header.includes('/releases/'+from+'.meta.js')||
 !header.includes('/releases/'+from+'.user.js'))throw Error('Unexpected release header');
 const head=header.replace(' (Development)','').replace('@description  Development build. ','@description  ').replace('@version      '+oldVersion+'\n','@version      '+version+'\n')
    .replaceAll('/releases/'+from+'.','/releases/'+to+'.')+marker+'\n';
 const before='const BUILD={"channel":"'+from+'","version":"'+oldVersion+'",';
 const after='const BUILD={"channel":"'+to+'","version":"'+version+'",';
 if(!text.includes(before))throw Error('Release code and header differ');
 const body=text.slice(end+marker.length+1).replace(before,after);
 const js=head+body;new vm.Script(js);
 return {js,meta:head};
}
function release(op,target,note){
 if(['pause','restore'].includes(op)){
  const cfg=load('config/features.json');
  if(!cfg.features.includes(target))throw Error('Unknown feature ID');
  const paused=new Set(cfg.disabled);if(op==='pause')paused.add(target);else paused.delete(target);
  cfg.disabled=[...paused];cfg.revision++;write('config/features.json',cfg);return;
 }
 if(!['promote','rollback'].includes(op)||!pattern.test(target)||!note?.trim()||note.length>500||/[\r\n<>]/.test(note))
  throw Error('Specify the exact version and a short public change note.');
 const stable=load('releases/stable.json'),development=load('releases/development.json');
 let js,version;
 if(op==='promote'){
  if(development.version!==target)throw Error('Development version changed. Review it first.');
  if(compare(target,stable.version)<=0)throw Error('Development must be newer than stable. Stage a new build first.');
  version=target;
  js=read('releases/development.user.js');
 }else{
  if(!stable.history.some(h=>h.version===target)||target===stable.version)throw Error('Choose a previous stable release');
  version=next(stable.version,development.version);
  const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8*1024*1024});
  const commits=git('log','--format=%H','--','releases/stable.json').trim().split('\n');
  for(const sha of commits){
    if(JSON.parse(git('show',sha+':releases/stable.json')).version===target){
      js=git('show',sha+':releases/stable.user.js');break;
    }
  }
  if(!js)throw Error('Previous release not found');
 }
 const artifact=convert(js,op==='promote'?'development':'stable','stable',target,version);
 stable.version=version;
 stable.history.unshift({version,note:note.trim(),date:new Date().toISOString().slice(0,10)});
 write('releases/stable.user.js',artifact.js);write('releases/stable.meta.js',artifact.meta);
 write('releases/stable.json',stable);
 write('CHANGELOG.md','# Stable updates\n\n'+stable.history.map(h=>'## '+h.version+' · '+h.date+'\n\n'+h.note).join('\n\n')+'\n');
}
if(require.main===module)release(process.env.OPERATION,process.env.TARGET,process.env.NOTES);
module.exports={next,convert,release};
