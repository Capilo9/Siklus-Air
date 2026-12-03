import React from 'react';
const dots={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const angles={1:[0,0],2:[-90,0],3:[0,-90],4:[0,90],5:[90,0],6:[0,180]};
export default function Dice({value,rolling}) {
 const [x,y]=angles[value||1];
 return <div className="dice-display"><div className="dice-scene" aria-hidden="true"><div className={'dice-cube'+(rolling?' dice-spinning':'')} style={{'--dice-x':`${x}deg`,'--dice-y':`${y}deg`}}>{[1,2,3,4,5,6].map(face=><div key={face} className={`dice-face dice-face-${face}`}>{Array.from({length:9},(_,i)=><span key={i} className={dots[face].includes(i+1)?'dice-dot':'dice-space'}/>)}</div>)}</div></div><strong role="status">{rolling?'Dadu berputar…':value?`Hasil dadu: ${value}`:'Siap melempar dadu'}</strong></div>;
}
