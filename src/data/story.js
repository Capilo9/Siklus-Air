import source from '../../docs/STORY_GAME_SPEC.md?raw';
export const dialogs=Object.fromEntries([...source.matchAll(/<!-- dialogue:(\d+) -->([\s\S]*?)<!-- end -->/g)].map(([,id,text])=>[id,text.trim().split(/\n\s*\n/).map(s=>s.trim())]));
export const guardianActions=source.match(/<!-- actions -->([\s\S]*?)<!-- end -->/)[1].trim().split('\n');
export const boardStories=Object.fromEntries([...source.matchAll(/<!-- board-story:(\w+) -->([\s\S]*?)<!-- end -->/g)].map(([,id,text])=>[id,text.trim()]));
export const encounters=Object.fromEntries([...source.matchAll(/<!-- encounter:(\d+):(before|after) -->([\s\S]*?)<!-- end -->/g)].map(([,id,phase,text])=>[`${id}:${phase}`,text.trim()]));
