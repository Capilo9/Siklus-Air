let pending;
export function loadYouTube(){
 if(window.YT?.Player)return Promise.resolve(window.YT);
 if(pending)return pending;
 pending=new Promise((resolve,reject)=>{
  const script=document.createElement('script'),old=window.onYouTubeIframeAPIReady;
  let settled=false;
  const finish=error=>{if(settled)return;settled=true;clearTimeout(timer);if(window.onYouTubeIframeAPIReady===ready)window.onYouTubeIframeAPIReady=old;if(error){script.remove();pending=null;reject(error);}else resolve(window.YT);};
  const ready=()=>{try{old?.();}finally{finish(window.YT?.Player?null:new Error('API belum siap'));}};
  const timer=setTimeout(()=>finish(new Error('Waktu tunggu API habis')),15000);
  window.onYouTubeIframeAPIReady=ready;
  script.src='https://www.youtube.com/iframe_api';script.referrerPolicy='strict-origin-when-cross-origin';script.onerror=()=>finish(new Error('Koneksi API gagal'));document.head.appendChild(script);
 });
 return pending;
}
export function videoError(code){
 if(code===153)return 'YouTube tidak menerima identitas situs ini (kode 153). Coba buka aplikasi di Chrome atau Edge melalui alamat yang sama.';
 if(code===101||code===150)return 'Pemilik video membatasi pemutaran di situs lain. Gunakan tautan Buka di YouTube.';
 if(code===100)return 'Video tidak tersedia atau bersifat pribadi. Gunakan tautan Buka di YouTube untuk memeriksanya.';
 if(code===5)return 'Browser belum dapat memutar video ini. Coba muat kembali atau buka aplikasi di Chrome atau Edge.';
 return `YouTube belum dapat memutar video${Number.isInteger(code)?` (kode ${code})`:''}. Periksa koneksi lalu coba kembali.`;
}
export function createVideoFrame(origin){
 const frame=document.createElement('iframe');
 frame.title='Video interaktif siklus air';
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;
 const params=new URLSearchParams({enablejsapi:'1',playsinline:'1',rel:'0',origin});
 frame.src=`https://www.youtube-nocookie.com/embed/DWt6i6zlPu0?${params}`;
 return frame;
}
