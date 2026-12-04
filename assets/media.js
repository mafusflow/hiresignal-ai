(() => {
'use strict';
const v=document.getElementById('project-video'), box=document.getElementById('video-fallback'), load=document.getElementById('video-load'), progress=document.getElementById('video-progress'), status=document.getElementById('video-status'), download=document.getElementById('video-download');
const total=15488472;
const expected='c394e56fd1c20db714ef9095faf8c05ce16282a3433d3fe1fe259ee4407a7544';
const paths=Array.from({length:11},(_,i)=>'assets/media/part-'+String(i).padStart(2,'0')+'.bin');
let objectURL=null;
load.addEventListener('click',async()=>{
if(load.disabled)return;
load.disabled=true;progress.hidden=false;progress.value=0;status.textContent='Loading verified video…';
try{
const result=new Uint8Array(total);
let offset=0;
for(let i=0;i<paths.length;i++){
const response=await fetch(paths[i]);
if(!response.ok)throw new Error('Video part unavailable');
const bytes=new Uint8Array(await response.arrayBuffer());
const expectedSize=i===0?786432:i===10?546264:1572864;
if(bytes.byteLength!==expectedSize)throw new Error('Invalid video part length');
result.set(bytes,offset);offset+=bytes.byteLength;progress.value=offset;
status.textContent='Loading video: '+Math.floor(offset/total*100)+'%';
}
if(offset!==total)throw new Error('Incomplete video');
if(!globalThis.crypto?.subtle)throw new Error('Secure context required');
const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',result)),b=>b.toString(16).padStart(2,'0')).join('');
if(hash!==expected)throw new Error('Video integrity check failed');
if(objectURL)URL.revokeObjectURL(objectURL);
objectURL=URL.createObjectURL(new Blob([result],{type:'video/mp4'}));
v.src=objectURL;v.hidden=false;box.hidden=true;download.href=objectURL;download.hidden=false;v.focus();
}catch(e){status.textContent='The video could not be loaded. Please try again or open the interactive demo.';load.disabled=false;progress.hidden=true;}
});
v.addEventListener('error',()=>{v.hidden=true;box.hidden=false;load.disabled=false;status.textContent='Playback was unavailable. Try loading again or download the verified video.';});
})();
