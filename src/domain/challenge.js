export function validDraft(q,value,complete=false){
 const index=(v,max)=>Number.isInteger(v)&&v>=0&&v<max;
 if(q.type==='choice')return index(value,q.options.length)||(!complete&&value===null);
 if(!Array.isArray(value))return false;
 if(q.type==='multi')return (!complete||value.length>0)&&value.length<=q.options.length&&new Set(value).size===value.length&&value.every(v=>index(v,q.options.length));
 if(value.length!==q.items.length)return false;
 if(!value.every(v=>(!complete&&v===null)||index(v,q.type==='match'?q.options.length:q.items.length)))return false;
 return q.type!=='sequence'||new Set(value.filter(v=>v!==null)).size===value.filter(v=>v!==null).length;
}
export function emptyDraft(q){return q.type==='choice'?null:q.type==='multi'?[]:Array(q.items.length).fill(null);}
export function correctAnswer(q,value){
 if(!validDraft(q,value,true))return false;
 if(q.type==='choice')return value===q.answer;
 if(q.type==='multi')return value.length===q.answer.length&&q.answer.every(v=>value.includes(v));
 return q.answer.every((v,i)=>value[i]===v);
}
export function placeCard(slots,at,item){
 if(!Number.isInteger(at)||at<0||at>=slots.length||!Number.isInteger(item)||item<0||item>=slots.length)return slots;
 const next=[...slots],from=next.indexOf(item),displaced=next[at];
 if(from>=0)next[from]=displaced;
 next[at]=item;return next;
}
