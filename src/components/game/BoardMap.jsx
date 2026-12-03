import React from 'react';
import {tiles,teamSymbols} from '../../data/board.js';
import {Crop} from '../../activities';

const art=[['landscape',0],['process',0],['process',1],['scenes',0],['objects',3],['scenes',2],['process',1],['process',1],['process',2],['process',3],['scenes',2],['scenes',2],['scenes',2],['landscape',0],['scenes',3],['landscape',0],['landscape',0],['scenes',2],['process',0],['objects',3],['process',3],['landscape',0],['scenes',2],['landscape',0]];

export default function BoardMap({game}) {
 const active=game.players[game.active];
 return <section className="board-map" aria-label="Peta perjalanan permainan">
  <div className="board-map-banner"><div><span className="eyebrow">EKSPEDISI DUNIA AIR</span><h2>Jejak petualanganmu</h2><p>24 petak · 2 jalur · 6 lencana</p></div><span className="map-compass" aria-hidden="true">✦</span></div>
  <div className="board-map-key"><span><i className="key-water"/>Perjalanan air</span><span><i className="key-ground"/>Jalur air tanah</span><span><i className="key-river"/>Jalur sungai</span><span><i className="key-current"/>Posisi giliran ini</span></div>
  <ol className="adventure-board" aria-label="Papan 24 petak">{tiles.map(t=>{
   const [kind,index]=art[t.id],here=active.position===t.id;
   return <li aria-current={here?'step':undefined} className={'board-tile '+(t.id>=10&&t.id<=12?'ground-route':t.id>=13&&t.id<=15?'river-route':'')+(here?' current-tile':'')+(t.id===0||t.id===16||t.id===23?' landmark-tile':'')} key={t.id}>
    <div className="tile-art" aria-hidden="true">{kind==='landscape'?<img src="./images/landscape.png" alt=""/>:<Crop kind={kind} index={index} alt=""/>}</div>
    <span className="tile-number">{String(t.id+1).padStart(2,'0')}</span>
    {here&&<span className="tile-current-label">Di sini</span>}
    <strong>{t.name}</strong><small className="tile-type">{t.type}</small>
    {t.id===9&&<small className="tile-route-note">Bercabang → 11 / 14</small>}
    {(t.id===12||t.id===15)&&<small className="tile-route-note">Bertemu → 17</small>}
    {t.id===23&&<small className="tile-route-note">Kembali → 1</small>}
    <div className="tile-pawns">{game.players.filter(x=>x.position===t.id).map(x=><span key={x.id} className={'pawn team-'+x.id+(x.id===active.id?' active-pawn':'')} aria-label={`${x.name} di petak ${t.id+1}`}>{teamSymbols[x.id]}</span>)}</div>
   </li>;
  })}</ol>
  <p className="board-map-foot">Ikuti nomor petak. Setelah hujan, pilih jalur air tanah atau sungai.</p>
 </section>;
}
