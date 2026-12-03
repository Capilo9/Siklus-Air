import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,gameReducer,restoreGame} from '../src/domain/game.js';
import {tiles,challenges} from '../src/data/board.js';
const act=(g,type,value)=>gameReducer(g,{type,value});
test('animated roll locks the result and pauses movement until the spin finishes',()=>{
 const g=gameReducer(newGame(),{type:'ROLL',value:4,animate:true});
 assert.equal(g.phase,'rolling');assert.equal(g.players[0].position,0);
 assert.equal(act(g,'MOVE'),g);assert.equal(act(g,'ROLL',6),g);
 const restored=restoreGame(JSON.parse(JSON.stringify(g)),'solo');
 assert.equal(restored.phase,'rolling');assert.equal(restored.die,4);
 const moving=act(restored,'FINISH_ROLL');assert.equal(moving.phase,'moving');assert.equal(moving.remaining,4);
 assert.equal(act(moving,'FINISH_ROLL'),moving);assert.equal(move(moving).players[0].position,4);
});
function move(g,route='ground'){let guard=0;while(['moving','route'].includes(g.phase)){assert.ok(guard++<20);g=act(g,g.phase==='route'?'ROUTE':'MOVE',route);}return g;}
test('24 distinct tiles include all seven tile types',()=>{assert.equal(tiles.length,24);assert.equal(new Set(tiles.map(t=>t.id)).size,24);assert.equal(new Set(tiles.map(t=>t.type)).size,7);});
test('dice validates range and ignores double roll',()=>{const g=newGame();assert.equal(act(g,'ROLL',0),g);assert.equal(act(g,'ROLL',7),g);const rolled=act(g,'ROLL',6);assert.equal(act(rolled,'ROLL',2),rolled);assert.equal(move(rolled).players[0].position,6);});
test('correct first answer earns 2; wrong/hint earns 1 with no penalty',()=>{
 const g=move(act(newGame(),'ROLL',1));assert.equal(g.question,0);const wrong=act(g,'ANSWER',1);assert.equal(wrong.players[0].drops,0);assert.equal(wrong.phase,'question');
 const correct=act(wrong,'ANSWER',0);assert.equal(correct.players[0].drops,1);assert.deepEqual(correct.players[0].badges,[0]);assert.equal(act(correct,'ANSWER',0),correct);assert.equal(act(g,'ANSWER',0).players[0].drops,2);assert.equal(act(act(g,'HINT'),'ANSWER',0).players[0].drops,1);
});
test('both branches from precipitation meet at tile 17',()=>{
 for(const [route,first] of [['ground',10],['river',13]]){let g=newGame();g.players[0].position=9;g=act(g,'ROLL',4);g=act(g,'MOVE');assert.equal(g.phase,'route');g=act(g,'ROUTE',route);g=act(g,'MOVE');assert.equal(g.players[0].position,first);g=move(g);assert.equal(g.players[0].position,16);}
});
test('landing on precipitation pauses for a route on next roll',()=>{
 let g=newGame();g.players[0].position=8;g=move(act(g,'ROLL',1));assert.equal(g.phase,'question');g=act(g,'ANSWER',challenges[g.question].answer);g=act(g,'NEXT');g=act(act(g,'ROLL',1),'MOVE');assert.equal(g.phase,'route');
});
test('2 to 4 teams rotate without mixing points',()=>{for(let count=2;count<=4;count++){let g=newGame('class',count);for(let i=0;i<count;i++){assert.equal(g.active,i);g=move(act(g,'ROLL',1));g=act(g,'ANSWER',challenges[g.question].answer);g=act(g,'NEXT');}assert.equal(g.active,0);assert.ok(g.players.every(p=>p.drops===2));}});
test('complete one lap plus missing badges; finished teams skipped until all finish',()=>{
 let g=newGame('class',2);g.players[0].position=23;g=move(act(g,'ROLL',6));assert.equal(g.players[0].position,0);assert.equal(g.players[0].lap,true);
 for(let i=0;i<6;i++){assert.equal(g.question,i);g=act(g,'ANSWER',challenges[g.question].answer);g=act(g,'NEXT');}
 assert.equal(g.players[0].finished,true);assert.equal(g.active,1);assert.notEqual(g.phase,'finished');
 g.players[1].position=23;g.players[1].badges=[0,1,2,3,4,5];g=move(act(g,'ROLL',1));g=act(g,'ANSWER',challenges[g.question].answer);g=act(g,'NEXT');assert.equal(g.phase,'finished');assert.deepEqual(g.finishOrder,[0,1]);
});
test('restore pending roll, route, hint and rewards without reroll or duplicate award',()=>{
 let g=newGame('class',3,true);g.players[0].position=9;g=act(act(g,'ROLL',3),'MOVE');let r=restoreGame(JSON.parse(JSON.stringify(g)),'class');assert.equal(r.phase,'route');assert.equal(r.die,3);assert.equal(r.practice,true);
 g=move(act(r,'ROUTE','river'));g=act(g,'HINT');r=restoreGame(g,'class');assert.equal(r.hinted,true);assert.ok(r.feedback);g=act(r,'ANSWER',challenges[r.question].answer);r=restoreGame(g,'class');assert.equal(r.phase,'reward');assert.equal(r.players[0].drops,1);assert.equal(act(r,'ANSWER',0),r);
});
test('restore rejects incompatible games and strips arbitrary personal fields',()=>{const g=newGame();assert.equal(restoreGame({...g,version:99},'solo'),null);assert.equal(restoreGame(g,'class'),null);g.players[0].fullName='do not retain';assert.equal(restoreGame(g,'solo').players[0].fullName,undefined);});
test('corrupt finished player cannot resume an impossible turn',()=>{const g=newGame();g.players[0].finished=true;assert.equal(restoreGame(g,'solo'),null);const moving={...newGame(),phase:'moving',remaining:3,die:null};assert.equal(restoreGame(moving,'solo'),null);});
