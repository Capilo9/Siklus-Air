import React from 'react';

export default function VideoEntry({compact=false,active=false,onClick}){
 return <button className={(compact?'sidebar-video':'video-link')+' video-adventure'+(active?' active':'')} onClick={onClick} aria-label="Video interaktif — tonton dan jawab tiga pertanyaan" aria-current={active?'page':undefined}>
  <span className="video-entry-art" aria-hidden="true"><img src="./images/landscape.png" alt=""/><span className="video-entry-play">▶</span><span className="video-entry-tag">PETUALANGAN AIR</span></span>
  <span className="video-entry-copy"><span className="video-entry-kicker">TONTON · AMATI · COBA</span><strong>Video interaktif</strong><small>{compact?'3 jeda · 3 tantangan':'Ikuti perjalanan air bersama Tirta. Pada tiga jeda, pilih Benar atau Salah!'}</small>{!compact&&<span className="video-entry-bottom"><span className="video-entry-chip">3 tantangan</span><span className="video-entry-cta">Ayo tonton <span aria-hidden="true">→</span></span></span>}</span>
 </button>;
}
