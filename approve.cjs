'use strict';
const fs=require('node:fs'),{createHash}=require('node:crypto');
const {release}=require('./release.cjs');
const url='https://script.google.com/macros/s/AKfycbxuqUwvU1_Lhle9ePdaI6OqAiuR2yDLFz_A1Tkchud10SatUrDz8sh5LrBbg0gv6mNP/exec?release=1';
const hash=text=>createHash('sha256').update(text).digest('hex');
const read=file=>fs.readFileSync('releases/'+file,'utf8');
async function approvedRelease(request=fetch,tech=false){
 const prefix=tech?'technician/':'';
 const readTrack=file=>read(prefix+file);
 if(tech&&!fs.existsSync('releases/technician/development.json'))return false;
 const stable=JSON.parse(readTrack('stable.json')),dev=JSON.parse(readTrack('development.json'));
 if(!dev.candidate||dev.candidate.base!==stable.version)return false;
 const {base,sha256}=dev.candidate,latest=dev.history[0];
 if(dev.channel!=='development'||stable.channel!=='stable'||latest.version!==dev.version||
    hash(readTrack('development.user.js'))!==sha256)throw Error('Development build and manifest differ.');
 const id=hash(JSON.stringify([...(tech?['tech']:[]),base,dev.version,sha256,latest.note]));
 const response=await request(url+(tech?'&edition=tech':''),{signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error('Approval check unavailable.');
 const result=await response.json();
 if(typeof result?.approved!=='string')throw Error('Invalid approval response.');
 if(result.approved!==id)return false;
 release('promote',dev.version,latest.note,tech);
 return true;
}
if(require.main===module)Promise.all([approvedRelease(),approvedRelease(fetch,true)]).then(results=>results.some(Boolean)).then(done=>console.log(done?'Approved release prepared.':'No matching approval.'));
module.exports={approvedRelease};
