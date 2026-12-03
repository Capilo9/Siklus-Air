import test from 'node:test';
import assert from 'node:assert/strict';
import {freshProgress,freshProfile,readProgress,migrateProgress,updateProfile,STORAGE_KEY} from '../src/state/progress.js';
import {masteredMissions,awardProgress} from '../src/domain/missions.js';
import {groups,order,evaluation,videoQuestions} from '../src/data.js';
import {readFileSync} from 'node:fs';
const right={checked:true,ok:true};
const mission1={'puddle-answer':right,similarity:right,explore:{seen:[0,1,2]},sources:right};
test('structure and correct answers remain unchanged',()=>{
 assert.equal(groups.length,7);assert.equal(order.length,17);assert.deepEqual(order,[3,4,5,6,7,8,9,10,11,12,19,13,14,15,16,17,18]);
 assert.equal(evaluation.length,8);assert.deepEqual(evaluation.slice(0,3).map(q=>q.answer),[1,0,2]);
 assert.deepEqual(evaluation.slice(4).map(q=>q.answers),[[0,0,1,1],[0,1],[1,0],[0,1]]);assert.deepEqual(videoQuestions.map(q=>q.answer),[0,1,1]);
});
test('checked wrong answer cannot earn badges; incomplete exploration cannot either',()=>{
 assert.deepEqual(masteredMissions({...mission1,sources:{checked:true,ok:false}}),[]);
 assert.deepEqual(masteredMissions({...mission1,explore:{seen:[0,0,1]}}),[]);
 assert.deepEqual(masteredMissions(mission1),[1]);
});
test('award once and retain achievement when practising again',()=>{
 const p=awardProgress({...freshProfile(),activities:mission1});assert.deepEqual(p.badges,[0,1]);assert.deepEqual(p.pendingRewards,[0,1]);
 const repeated=awardProgress({...p,pendingRewards:[],activities:{}});assert.deepEqual(repeated.badges,[0,1]);assert.deepEqual(repeated.pendingRewards,[]);
});
test('all seven mastery rules including case reasons and optional video',()=>{
 const a={...mission1,'cloud-stages':{seen:[0,1,2,3]},'cloud-order':right,'rain-stages':{seen:[0,1,2,3]},'rain-answer':right,paths:{seen:[0,1,2]},'choose-path':right,'rain-match':right,cycle:{seen:[0,1,2,3,4,5]},'build-cycle':right,'env-a':right,'env-b':right,environment:{reveal:true},eval:{finished:true},'eval-case-reasons':right};
 for(let i=0;i<5;i++)a[`detective-${i}`]=right;for(let i=0;i<8;i++)a[`eval-${i}`]=right;
 assert.deepEqual(masteredMissions(a),[1,2,3,4,5,6,7]);assert.equal(awardProgress({...freshProfile(),activities:a}).badges.length,6);
 assert.ok(!masteredMissions({...a,'eval-case-reasons':{checked:true,ok:false}}).includes(7));
});
test('separate profiles survive serialization and reset does not clear other mode',()=>{
 let data=updateProfile(freshProgress(),'solo',{activities:mission1,started:true,lastPage:5});
 data=updateProfile(data,'class',{started:true,lastPage:8});
 const restored=readProgress({getItem:key=>{assert.equal(key,STORAGE_KEY);return JSON.stringify(data);}}).data;
 assert.equal(restored.profiles.solo.lastPage,5);assert.equal(restored.profiles.class.lastPage,8);assert.deepEqual(restored.profiles.class.badges,[]);
 restored.profiles.class=freshProfile();assert.deepEqual(restored.profiles.solo.badges,[0,1]);
});
test('missing, corrupt, inaccessible or future storage is handled explicitly',()=>{
 assert.equal(readProgress({getItem:()=>null}).error,'');
 for(const getItem of [()=>'{broken',()=>JSON.stringify({schemaVersion:99}),()=>{throw Error('denied');}])assert.ok(readProgress({getItem}).error);
});
test('schema v1 migrates to v2 without dropping achievements',()=>{
 const old=updateProfile(freshProgress(),'solo',{activities:mission1,started:true,lastPage:5});old.schemaVersion=1;
 delete old.profiles.solo.game;delete old.profiles.class.game;
 const next=migrateProgress(old);assert.equal(next.schemaVersion,2);assert.equal(next.profiles.solo.lastPage,5);assert.deepEqual(next.profiles.solo.badges,[0,1]);assert.equal(next.profiles.solo.game,null);assert.equal(next.profiles.class.started,false);
});
test('restore clamps invalid values and ignores unknown fields',()=>{
 const input=freshProgress();input.profiles.solo={started:true,lastPage:999,activities:{eval:{index:999},reflection:{texts:[null,'ok'],pledges:[0,99]},video:{times:[1,2,3],position:2,started:true},name:'private'},fullName:'not retained'};
 const p=migrateProgress(input).profiles.solo;assert.equal(p.lastPage,2);assert.equal(p.activities.eval.index,0);assert.deepEqual(p.activities.reflection.texts,['','ok','']);assert.deepEqual(p.activities.reflection.pledges,[0]);assert.equal(p.activities.video.started,false);assert.equal(p.fullName,undefined);assert.equal(p.activities.name,undefined);
});
test('dialogue source covers every screen; paragraphs stay short',()=>{
 const source=readFileSync(new URL('../docs/STORY_GAME_SPEC.md',import.meta.url),'utf8');
 const entries=[...source.matchAll(/<!-- dialogue:(\d+) -->([\s\S]*?)<!-- end -->/g)];
 for(const page of order)assert.ok(entries.some(e=>Number(e[1])===page),`screen ${page}`);
 for(const [,id,text] of entries)for(const paragraph of text.trim().split(/\n\s*\n/))assert.ok((paragraph.match(/[.!?](?:\s|$)/g)||[]).length<=3,`dialogue ${id}`);
});

test('every board challenge and game phase has a short story in the main script',()=>{
 const source=readFileSync(new URL('../docs/STORY_GAME_SPEC.md',import.meta.url),'utf8');
 const entries=[...source.matchAll(/<!-- (encounter:\d+:(?:before|after)|board-story:\w+) -->([\s\S]*?)<!-- end -->/g)];
 const ids=entries.map(e=>e[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(let i=0;i<13;i++)for(const phase of ['before','after'])assert.ok(ids.includes(`encounter:${i}:${phase}`));
 for(const phase of ['start','roll','rolling','moving','route','retry','finished'])assert.ok(ids.includes(`board-story:${phase}`));
 for(const [_,id,text] of entries)assert.ok((text.trim().match(/[.!?](?:\s|$)/g)||[]).length<=3,id);
});
