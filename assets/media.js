(() => {
const v=document.getElementById('project-video');
const fallback=document.getElementById('video-fallback');
const path='assets/gallery/hiresignal-demo.mp4';
const showFallback=()=>{v.hidden=true;fallback.hidden=false;};
v.addEventListener('error',showFallback);
fetch(path,{method:'HEAD',cache:'no-store'}).then(response=>{
if(!response.ok||!/^video\/mp4(?:;|$)/i.test(response.headers.get('Content-Type')||''))return;
v.src=path;v.hidden=false;fallback.hidden=true;
}).catch(showFallback);
})();
