import {validDraft,correctAnswer,emptyDraft} from './challenge.js';
import {tiles,challenges,teamNames} from '../data/board.js';
export const GAME_VERSION=2;
export function newGame(mode='solo',count=2,practice=false) {
 const size=mode==='class'?Math.max(2,Math.min(4,Number(count)||2)):1;
 return {version:GAME_VERSION,mode,practice,phase:'roll',players:Array.from({length:size},(_,i)=>({id:i,name:mode==='solo'?'Penjelajah Air':teamNames[i],position:0,drops:0,badges:[],lap:false,finished:false})),active:0,die:null,remaining:0,route:null,question:null,draft:null,hinted:false,feedback:'',reward:0,finishOrder:[],turn:1};
}
function ask(state,challenge) {return {...state,phase:'question',question:challenge,draft:emptyDraft(challenges[challenge]),hinted:false,feedback:'',reward:0};}
function landing(state) {
 const p=state.players[state.active];
 if(p.lap){const missing=[0,1,2,3,4,5].find(i=>!p.badges.includes(i));if(missing!==undefined)return ask(state,missing);}
 return ask(state,tiles[p.position].challenge);
}
function modifyPlayer(state,change){return {...state,players:state.players.map((p,i)=>i===state.active?{...p,...change}:p)};}
export function gameReducer(state,action) {
 if(!state)return state;
 switch(action.type){
 case 'ROLL':
   if(state.phase!=='roll'||!Number.isInteger(action.value)||action.value<1||action.value>6)return state;
   return {...state,phase:action.animate?'rolling':'moving',die:action.value,remaining:action.value,route:null,feedback:''};
 case 'FINISH_ROLL':
   return state.phase==='rolling'?{...state,phase:'moving'}:state;
 case 'MOVE': {
   if(state.phase!=='moving')return state;
   if(state.remaining===0)return landing(state);
   const p=state.players[state.active];
   if(p.position===9&&!state.route)return {...state,phase:'route'};
   const next=p.position===9?(state.route==='ground'?10:13):p.position===12||p.position===15?16:p.position===23?0:p.position+1;
   let moved=modifyPlayer(state,{position:next,lap:p.lap||next===0});
   moved={...moved,remaining:next===0?0:state.remaining-1};
   return moved.remaining===0?landing(moved):moved;
 }
 case 'ROUTE':
   if(state.phase!=='route'||!['ground','river'].includes(action.value))return state;
   return {...state,route:action.value,phase:'moving'};
 case 'HINT':
   return state.phase==='question'?{...state,hinted:true,feedback:challenges[state.question].hint}:state;
 case 'DRAFT':
   if(state.phase!=='question'||!validDraft(challenges[state.question],action.value))return state;
   return {...state,draft:Array.isArray(action.value)?[...action.value]:action.value,feedback:''};
 case 'ANSWER': {
   if(state.phase!=='question'||!validDraft(challenges[state.question],action.value,true))return state;
   const q=challenges[state.question];
   if(!correctAnswer(q,action.value))return {...state,hinted:true,feedback:`Belum tepat. ${q.hint}`};
   const p=state.players[state.active],reward=state.hinted?1:2;
   const badges=q.badge===null?p.badges:[...new Set([...p.badges,q.badge])];
   const finished=p.lap&&badges.length===6;
   const next=modifyPlayer(state,{drops:p.drops+reward,badges,finished});
   return {...next,phase:'reward',reward,feedback:q.hint,finishOrder:finished&&!state.finishOrder.includes(state.active)?[...state.finishOrder,state.active]:state.finishOrder};
 }
 case 'NEXT': {
   if(state.phase!=='reward')return state;
   if(state.players.every(p=>p.finished))return {...state,phase:'finished'};
   const p=state.players[state.active];
   if(p.lap&&!p.finished)return landing(state);
   let active=state.active;do{active=(active+1)%state.players.length;}while(state.players[active].finished);
   return {...state,active,phase:'roll',question:null,die:null,remaining:0,route:null,hinted:false,feedback:'',reward:0,turn:state.turn+1};
 }
 default:return state;
 }
}
export function restoreGame(raw,mode) {
 if(raw?.version===1)raw={...raw,version:2,draft:null};
 if(!raw||raw.version!==GAME_VERSION||raw.mode!==mode||!Array.isArray(raw.players)||raw.players.length<(mode==='class'?2:1)||raw.players.length>(mode==='class'?4:1))return null;
 const validInt=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
 if(!['roll','rolling','moving','route','question','reward','finished'].includes(raw.phase)||!validInt(raw.active,0,raw.players.length-1)||!validInt(raw.remaining,0,6))return null;
 if(!raw.players.every((p,i)=>p.id===i&&validInt(p.position,0,23)&&validInt(p.drops,0,100000)&&Array.isArray(p.badges)&&p.badges.every(n=>validInt(n,0,5))&&typeof p.lap==='boolean'&&typeof p.finished==='boolean'))return null;
 if(['question','reward'].includes(raw.phase)&&!validInt(raw.question,0,challenges.length-1))return null;
 if(!Array.isArray(raw.finishOrder)||!raw.finishOrder.every(n=>validInt(n,0,raw.players.length-1)))return null;
 if(raw.players.some(p=>p.finished&&(!p.lap||new Set(p.badges).size!==6)))return null;
 if(raw.finishOrder.some(n=>!raw.players[n].finished))return null;
 if(raw.players[raw.active].finished&&!['reward','finished'].includes(raw.phase))return null;
 if(['rolling','moving','route'].includes(raw.phase)&&!validInt(raw.die,1,6))return null;
 if(raw.phase==='route'&&raw.players[raw.active].position!==9)return null;
 if(raw.phase==='finished'&&!raw.players.every(p=>p.finished))return null;
 const clean={...newGame(mode,raw.players.length,raw.practice===true),phase:raw.phase,active:raw.active,die:validInt(raw.die,1,6)?raw.die:null,remaining:raw.remaining,route:['ground','river'].includes(raw.route)?raw.route:null,question:validInt(raw.question,0,challenges.length-1)?raw.question:null,hinted:raw.hinted===true,reward:validInt(raw.reward,0,2)?raw.reward:0,finishOrder:[...new Set(raw.finishOrder)],turn:validInt(raw.turn,1,10000)?raw.turn:1};
 clean.players=raw.players.map((p,i)=>({...clean.players[i],position:p.position,drops:p.drops,badges:[...new Set(p.badges)],lap:p.lap,finished:p.finished}));
 if(clean.phase==='question'){const q=challenges[clean.question];clean.draft=validDraft(q,raw.draft)?raw.draft:emptyDraft(q);}
 if(clean.phase==='question'&&clean.hinted)clean.feedback=challenges[clean.question].hint;
 return clean;
}
