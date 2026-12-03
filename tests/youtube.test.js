import test from 'node:test';
import assert from 'node:assert/strict';

test('a failed YouTube API request is cleared so retry can succeed',async()=>{
 const originalWindow=globalThis.window,originalDocument=globalThis.document;
 const scripts=[];
 globalThis.window={};
 globalThis.document={createElement:()=>({remove(){this.removed=true;}}),head:{appendChild(script){scripts.push(script);}}};
 try{
  const {loadYouTube}=await import('../src/youtube.js');
  const first=loadYouTube();assert.equal(loadYouTube(),first);
  scripts[0].onerror();await assert.rejects(first);
  assert.equal(scripts[0].removed,true);
  const retry=loadYouTube();assert.notEqual(retry,first);assert.equal(scripts.length,2);
  window.YT={Player:function(){}};window.onYouTubeIframeAPIReady();
  assert.equal(await retry,window.YT);assert.equal(await loadYouTube(),window.YT);
 }finally{globalThis.window=originalWindow;globalThis.document=originalDocument;}
});
