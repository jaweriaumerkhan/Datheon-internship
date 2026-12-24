import { useState, useEffect } from 'react'

export default function Focus(){
  const [m,setM]=useState(25);const [left,setLeft]=useState(1500);const [run,setRun]=useState(false);
  useEffect(()=>{if(!run)return;const i=setInterval(()=>setLeft(l=>{if(l<=1){setRun(false);return m*60}return l-1}),1000);return()=>clearInterval(i)},[run,m]);
  const pick=x=>{setM(x);setLeft(x*60);setRun(false)};
  const mm=String(Math.floor(left/60)).padStart(2,'0'),ss=String(left%60).padStart(2,'0');
  return <div className="panel fc" id="focus">
    <h3>⏱ Today's Focus</h3>
    <div className="dial" style={{background:`conic-gradient(#b07cff ${(1-left/(m*60))*360}deg,#2a2a33 0)`}}><div><b>{mm}:{ss}</b><small>Focus Time</small><button className="play" onClick={()=>setRun(!run)}>{run?'❚❚':'▶'}</button></div></div>
    <div className="pills">{[15,25,45].map(x=><span key={x} className={'pill '+(m==x?'on':'')} onClick={()=>pick(x)}>{x}m</span>)}</div>
    <p style={{fontFamily:'Caveat',color:'#d7c8ff',marginTop:14,fontSize:'1.1rem'}}>Focus today,<br/>shine tomorrow ✦</p>
  </div>}
