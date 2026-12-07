(() => {
 const wide = matchMedia('(min-width: 1440px) and (pointer: fine)').matches ||
     (devicePixelRatio >= 1.5 && matchMedia('(min-width: 1100px) and (pointer: fine)').matches);
 const conn = navigator.connection;
 const limited = conn?.saveData || (conn?.effectiveType && conn.effectiveType !== '4g') || (conn?.downlink > 0 && conn.downlink < 6);
 if (!wide || limited) return;
 for (const video of document.querySelectorAll('video[data-desktop-src]')) {
   const source = video.querySelector('source');
   if (!source || !video.canPlayType(source.type)) continue;
   const hd = source.getAttribute('src');
   const nativePlay = video.play.bind(video);
   let selected = false, failed = false;
   const restore = () => {
     if (failed || video.dataset.quality !== '4k') return;
     failed = true;
     video.dataset.quality='hd';
     video.src=hd;
     nativePlay().catch(()=>{});
   };
   video.addEventListener('error',restore);
   video.play = function () {
     if (!selected) {
       selected = true;
       video.dataset.quality='4k';
       video.src=video.dataset.desktopSrc;
     }
     return nativePlay();
   };
 }
})();