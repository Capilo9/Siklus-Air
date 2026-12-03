import React,{useState} from 'react';
import {dialogs,guardianActions} from '../data/story.js';
import {badgeNames,missionTitles} from '../domain/missions.js';
import {useActivity} from '../activities';

export function StoryPanel({id,profile,patch,title='Tirta mengajakmu'}) {
  const lines=dialogs[id];
  if(!lines)return null;
  const step=Math.min(profile.dialogSteps[id]||0,lines.length-1);
  const set=next=>patch(p=>({...p,dialogSteps:{...p.dialogSteps,[id]:next}}));
  return <section className="story-panel" aria-label={title}><div className="story-portrait" style={{backgroundImage:"url(./images/landscape.png)"}} aria-hidden="true"/><div className="story-copy"><strong>{title}</strong><p aria-live="polite">{lines[step]}</p><div className="story-controls"><small>Dialog {step+1} dari {lines.length}</small>{step>0&&<button className="text-button" onClick={()=>set(step-1)}>Cerita sebelumnya</button>}{step<lines.length-1&&<button className="secondary compact" onClick={()=>set(step+1)}>Cerita berikutnya</button>}<button className="text-button" onClick={()=>set(0)}>Ulangi dialog</button></div></div></section>;
}
export function Prologue({profile,patch,onStart}) {
  const [explain,setExplain]=useState(false);
  return <div className="prologue"><StoryPanel id={0} profile={profile} patch={patch} title="Setetes air memanggilmu"/><div className="action-row"><button className="primary" onClick={onStart}>Aku siap menemani Tirta!</button><button className="secondary" onClick={()=>setExplain(!explain)} aria-expanded={explain}>Jelaskan dahulu misinya</button></div>{explain&&<><StoryPanel id={20} profile={profile} patch={patch} title="Misi Penjelajah Air"/><button className="primary" onClick={onStart}>Mulai Petualangan</button></>}</div>;
}
export function MissionHUD({profile,group,onMap}) {
  return <section className="mission-hud" aria-label="Progres misi"><div className="hud-heading"><div><strong>Penjelajah Air · {profile.mastered.length} dari 7 misi dipahami</strong><p>{group>=0?`Misi ${group+1}: ${missionTitles[group]}`:'Bantu Tirta melengkapi Peta Perjalanan Air.'}</p></div>{onMap&&<button className="secondary compact" onClick={onMap}>Lihat peta misi</button>}</div><progress max="7" value={profile.mastered.length} aria-label="Misi yang dipahami"/><ul className="badge-list">{badgeNames.map((name,i)=><li key={name} className={profile.badges.includes(i)?'earned':''}><span aria-hidden="true">{profile.badges.includes(i)?'●':'○'}</span> {name}<span className="sr-only">{profile.badges.includes(i)?', sudah diperoleh':', belum diperoleh'}</span></li>)}</ul><small>Amati → Prediksi → Bertindak → Melihat akibat → Mendapat lencana → Cerita berlanjut</small></section>;
}
export function Reward({profile,patch}) {
  if(!profile.pendingRewards.length)return null;
  return <section className={'reward-panel '+(!profile.skipAnimation?'reward-motion':'')} aria-label="Lencana baru"><div role="status"><strong>Peta menyala! Lencana baru untukmu:</strong><p>{profile.pendingRewards.map(i=>badgeNames[i]).join(' dan ')}</p><p>Kamu berhasil memahami proses ini. Mari lanjutkan perjalanan bersama Tirta!</p></div><div className="action-row"><button className="primary" onClick={()=>patch({pendingRewards:[]})}>Simpan lencana, lanjut belajar</button>{!profile.skipAnimation&&<button className="secondary" onClick={()=>patch({skipAnimation:true})}>Lewati animasi</button>}</div></section>;
}
export function GuardianActions() {
  const [s,set]=useActivity('reflection',{texts:['','',''],actions:[],pledges:[]});
  return <section className="activity"><h3>Aksi nyata Penjaga Air</h3><p>Pilih tindakan yang akan kamu lakukan. Kamu boleh memilih lebih dari satu.</p><div className="options">{guardianActions.map((action,i)=><button key={action} className={'option '+(s.pledges?.includes(i)?'selected':'')} aria-pressed={Boolean(s.pledges?.includes(i))} onClick={()=>set({pledges:s.pledges?.includes(i)?s.pledges.filter(n=>n!==i):[...(s.pledges||[]),i]})}>{s.pledges?.includes(i)?'✓ ':''}{action}</button>)}</div></section>;
}
