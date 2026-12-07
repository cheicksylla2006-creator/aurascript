(() => {
const v=document.querySelector('#aura-recording'),button=document.querySelector('#auraword-toggle');
const close=v?.closest('details');
if(!v||!button||!close)return;
const update=()=>{button.textContent=v.ended?button.dataset.replay:(v.paused?button.dataset.play:button.dataset.pause);};
function play(){v.play().catch(update);}
function toggle(){if(v.paused){if(v.ended)v.currentTime=0;play();}else v.pause();}
for(const e of ['play','pause','ended'])v.addEventListener(e,update);
button.addEventListener('click',toggle);v.addEventListener('click',toggle);
close.addEventListener('toggle',()=>{if(!close.open)v.pause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause();});
if('IntersectionObserver' in window){new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause();}).observe(v);}
for(const control of close.querySelectorAll('[data-film-time]'))control.addEventListener('click',()=>{
const sec=Number(control.dataset.filmTime);
if(v.readyState>=1)v.currentTime=sec;
else v.addEventListener('loadedmetadata',()=>{v.currentTime=sec;},{once:true});
play();});
})();