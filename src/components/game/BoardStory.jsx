import React,{useState} from 'react';
import {boardStories,encounters} from '../../data/story';

export default function BoardStory({game}){
 const [brief,setBrief]=useState(false);
 const phase=game?.phase||'start';
 const text=phase==='question'?encounters[`${game.question}:before`]:phase==='reward'?encounters[`${game.question}:after`]:boardStories[phase];
 if(!text)return null;
 return <section className="board-story" aria-label="Kisah Tirta"><div className="board-story-heading"><span className="story-portrait" aria-hidden="true"/><strong>{phase==='reward'?'Kisahmu berlanjut':'Catatan perjalanan Tirta'}</strong><button className="text-button" onClick={()=>setBrief(!brief)} aria-expanded={!brief}>{brief?'Baca cerita':'Ringkas'}</button></div>{!brief&&<p key={`${phase}-${game?.turn}-${game?.question}`}>{text}</p>}</section>;
}
