import test from 'node:test';
import assert from 'node:assert/strict';
import {challenges,tiles} from '../src/data/board.js';
import {validDraft,correctAnswer,placeCard,emptyDraft} from '../src/domain/challenge.js';
import {newGame,gameReducer,restoreGame} from '../src/domain/game.js';
test('every board and final badge challenge has a described visual stimulus',()=>{
 assert.deepEqual([...new Set(challenges.map(q=>q.type))].sort(),['choice','match','multi','sequence']);
 for(const q of challenges){assert.ok(q.stimulus.length);assert.ok(q.stimulus.every(s=>s.alt&&s.caption&&['scenes','objects','process','landscape'].includes(s.kind)));assert.ok(correctAnswer(q,q.answer));}
 for(const t of tiles)assert.ok(challenges[t.challenge].stimulus.length);
});
test('complex choice requires exactly the correct set, without duplicates',()=>{
 const q=challenges[7];assert.ok(correctAnswer(q,[2,0]));assert.ok(!correctAnswer(q,[0]));assert.ok(!correctAnswer(q,[0,1,2]));assert.ok(!validDraft(q,[0,0]));
});
test('matching and sequence reject omissions, swapped answers and invalid card ids',()=>{
 for(const i of [6,8,10,11,12]){const q=challenges[i];assert.ok(!validDraft(q,emptyDraft(q),true));assert.ok(!correctAnswer(q,[...q.answer].reverse()));assert.ok(!correctAnswer(q,q.answer.map(()=>99)));}
 assert.deepEqual(placeCard([1,0,2],0,2),[2,0,1]);assert.deepEqual(placeCard([null,null,null],1,2),[null,2,null]);assert.deepEqual(placeCard([0,1,2],9,0),[0,1,2]);
});
test('all question formats preserve drafts and give 2 or 1 points exactly once',()=>{
 for(const i of [0,6,7,10]){
  const q=challenges[i],g={...newGame(),phase:'question',question:i,draft:emptyDraft(q)};
  const draft=gameReducer(g,{type:'DRAFT',value:q.answer});const restored=restoreGame(JSON.parse(JSON.stringify(draft)),'solo');assert.deepEqual(restored.draft,q.answer);
  const win=gameReducer(restored,{type:'ANSWER',value:q.answer});assert.equal(win.players[0].drops,2);assert.equal(gameReducer(win,{type:'ANSWER',value:q.answer}),win);
  const hinted=gameReducer(restored,{type:'HINT'});assert.equal(gameReducer(hinted,{type:'ANSWER',value:q.answer}).players[0].drops,1);
  assert.equal(gameReducer(g,{type:'ANSWER',value:emptyDraft(q)}),g);
 }
});
test('old game migrates without losing points, positions or hint state',()=>{
 const g={...newGame(),version:1,phase:'question',question:8,hinted:true};g.players[0].drops=7;g.players[0].position=8;
 const restored=restoreGame(g,'solo');assert.equal(restored.version,2);assert.equal(restored.players[0].drops,7);assert.equal(restored.players[0].position,8);assert.equal(restored.hinted,true);assert.deepEqual(restored.draft,[null,null,null,null]);
});
