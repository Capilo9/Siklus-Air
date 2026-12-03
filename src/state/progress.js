import {restoreGame} from '../domain/game.js';
import {awardProgress} from '../domain/missions.js';
export const STORAGE_KEY='mpi-tirta:progress:v1';
export const SCHEMA_VERSION=2;
export const freshProfile=()=>({activities:{},visited:[],done:[],mastered:[],badges:[],pendingRewards:[],lastPage:2,started:false,dialogSteps:{},skipAnimation:false,game:null});
export const freshProgress=()=>({schemaVersion:SCHEMA_VERSION,mode:'solo',profiles:{solo:freshProfile(),class:freshProfile()}});
const object=x=>x!==null && typeof x==='object' && !Array.isArray(x);
const ids=(x,min,max)=>Array.isArray(x)?[...new Set(x.filter(v=>Number.isInteger(v)&&v>=min&&v<=max))]:[];
const bounded=(x,min,max,fallback=0)=>Number.isInteger(x)&&x>=min&&x<=max?x:fallback;
function cleanActivities(input) {
  if(!object(input)) return {};
  const result={};
  const choiceIds=['puddle-answer','similarity','rain-answer','env-a','env-b',...Array.from({length:5},(_,i)=>`detective-${i}`),'eval-0','eval-1','eval-2'];
  const limits=[4,3,2,2,4,6,6,6,6,6,3,3,3];
  for(const [i,id] of choiceIds.entries()) if(object(input[id])) {const s=input[id];result[id]={pick:bounded(s.pick,0,limits[i]-1,null),checked:s.checked===true,ok:s.ok===true,attempts:bounded(s.attempts,0,100000)};}
  for(const [id,count] of [['explore',3],['paths',3],['cycle',6]]) if(object(input[id])) result[id]={selected:bounded(input[id].selected,0,count-1),seen:ids(input[id].seen,0,count-1)};
  for(const id of ['cloud-stages','rain-stages']) if(object(input[id])) result[id]={step:bounded(input[id].step,0,3),seen:ids(input[id].seen,0,3)};
  for(const [id,count,key,max] of [['sources',6,'groups',1],['cloud-order',4,'slots',3],['build-cycle',6,'slots',5],['eval-3',5,'slots',4]]) if(object(input[id])) {
    const s=input[id];const values=Array.from({length:count},(_,i)=>bounded(s[key]?.[i],0,max,null));
    if(key==='slots' && new Set(values.filter(v=>v!==null)).size!==values.filter(v=>v!==null).length) continue;
    result[id]={[key]:values,selected:null,checked:s.checked===true,ok:s.ok===true};
  }
  for(const [id,count,max] of [['choose-path',3,2],['rain-match',3,2],['eval-4',4,1],['eval-5',2,1],['eval-6',2,1],['eval-case-reasons',2,1]]) if(object(input[id])) {const s=input[id];result[id]={values:Array.from({length:count},(_,i)=>{const v=s.values?.[i];return typeof v==='string'&&/^\d$/.test(v)&&Number(v)<=max?v:'';}),checked:s.checked===true,ok:s.ok===true};}
  if(object(input['eval-7'])) result['eval-7']={picks:ids(input['eval-7'].picks,0,3),checked:input['eval-7'].checked===true,ok:input['eval-7'].ok===true};
  if(object(input.eval)) result.eval={index:bounded(input.eval.index,0,7),finished:input.eval.finished===true};
  if(object(input.detective)) result.detective={index:bounded(input.detective.index,0,4)};
  if(object(input.puddle)) result.puddle={split:bounded(input.puddle.split,5,95,50)};
  if(object(input.environment)) result.environment={condition:bounded(input.environment.condition,0,1),reveal:input.environment.reveal===true};
  if(object(input.reflection)) result.reflection={texts:Array.from({length:3},(_,i)=>typeof input.reflection.texts?.[i]==='string'?input.reflection.texts[i].slice(0,2000):''),actions:ids(input.reflection.actions,0,2),pledges:ids(input.reflection.pledges,0,4)};
  if(object(input.video)) {const s=input.video;const times=Array.isArray(s.times)&&s.times.length===3&&s.times.every((n,i)=>Number.isFinite(n)&&n>0&&(i===0||n>s.times[i-1]))?s.times:[];result.video={times,done:times.length?ids(s.done,0,2):[],position:Number.isFinite(s.position)&&s.position>=0?s.position:0,started:false};}
  return result;
}
export function normalizeProfile(p,mode='solo') {
  if(!object(p)) return freshProfile();
  return {...freshProfile(),game:restoreGame(p.game,mode),activities:cleanActivities(p.activities),visited:ids(p.visited,3,19),done:ids(p.done,3,19),mastered:ids(p.mastered,1,7),badges:ids(p.badges,0,5),pendingRewards:ids(p.pendingRewards,0,5),lastPage:bounded(p.lastPage,2,19,2),started:p.started===true,skipAnimation:p.skipAnimation===true,dialogSteps:object(p.dialogSteps)?Object.fromEntries(Object.entries(p.dialogSteps).filter(([k,v])=>/^\d+$/.test(k)&&Number.isInteger(v)&&v>=0&&v<20)):{} };
}
export function migrateProgress(raw) {
  if(object(raw)&&raw.schemaVersion===1)raw={...raw,schemaVersion:2}; // v1 → v2: tambahkan sesi gim opsional; ID materi tetap.
  if(!object(raw)||raw.schemaVersion!==SCHEMA_VERSION) throw new Error('Versi progres belum didukung.');
  return {schemaVersion:SCHEMA_VERSION,mode:raw.mode==='class'?'class':'solo',profiles:{solo:normalizeProfile(raw.profiles?.solo),class:normalizeProfile(raw.profiles?.class,'class')}};
}
export function readProgress(storage) {
  try {const raw=storage.getItem(STORAGE_KEY);return {data:raw?migrateProgress(JSON.parse(raw)):freshProgress(),error:''};}
  catch {return {data:freshProgress(),error:'Progres belum dapat dibaca. Kamu tetap dapat belajar; data lama tidak ditimpa sebelum kamu memilih mulai baru.'};}
}
export function updateProfile(data,mode,change) {
  const previous=data.profiles[mode];
  const next=typeof change==='function'?change(previous):{...previous,...change};
  return {...data,profiles:{...data.profiles,[mode]:awardProgress(next)}};
}
