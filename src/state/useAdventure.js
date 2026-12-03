import {useEffect,useRef,useState} from 'react';
import {STORAGE_KEY,freshProgress,freshProfile,readProgress,updateProfile} from './progress.js';
export function useAdventure() {
  const [initial]=useState(()=>{try{return readProgress(window.localStorage);}catch{return {data:freshProgress(),error:'Penyimpanan tidak tersedia. Progres hanya bertahan selama halaman terbuka.'};}});
  const [data,setData]=useState(initial.data),[error,setError]=useState(initial.error);
  const blocked=useRef(Boolean(initial.error)),latest=useRef(data),lastWrite=useRef(0);
  latest.current=data;
  const save=()=>{if(blocked.current)return;try{window.localStorage.setItem(STORAGE_KEY,JSON.stringify(latest.current));lastWrite.current=Date.now();setError('');}catch{setError('Progres belum tersimpan di perangkat. Kamu tetap dapat belajar selama halaman terbuka.');}};
  useEffect(()=>{const timer=setTimeout(save,Math.max(100,1000-(Date.now()-lastWrite.current)));return()=>clearTimeout(timer);},[data]);
  useEffect(()=>{const timer=setInterval(save,5000);const hide=()=>{if(document.visibilityState==='hidden')save();};window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',hide);return()=>{clearInterval(timer);window.removeEventListener('pagehide',save);document.removeEventListener('visibilitychange',hide);};},[]);
  const mode=data.mode,profile=data.profiles[mode];
  const patch=change=>setData(old=>updateProfile(old,mode,change));
  const field=key=>value=>patch(p=>({...p,[key]:typeof value==='function'?value(p[key]):value}));
  const reset=()=>{blocked.current=false;setData(old=>({...old,profiles:{...old.profiles,[mode]:freshProfile()}}));};
  return {mode,profile,error,patch,reset,setMode:mode=>{save();setData(old=>({...old,mode}));},setActivities:field('activities'),setVisited:field('visited'),setDone:field('done')};
}
