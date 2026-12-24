import { useState } from 'react'
import { iso, TODAY, isOd } from '../utils'

export default function Calendar({tasks,sel,setSel}){
  const [v,setV]=useState(()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),1)});
  const y=v.getFullYear(),m=v.getMonth(),days=new Date(y,m+1,0).getDate(),lead=new Date(y,m,1).getDay();
  const cells=[];for(let d=1;d<=days;d++){const s=iso(new Date(y,m,d));const ts=tasks.filter(t=>t.due==s);
    cells.push(<div key={d} className={(s==TODAY?'td ':'')+(s==sel?'sel ':'')+(ts.length?'dot ':'')+(ts.some(isOd)?'r':'')} onClick={()=>setSel(s)}>{d}</div>)}
  return <div className="panel" id="cal">
    <div className="ttl" style={{justifyContent:'space-between'}}><span>📅 Calendar</span></div>
    <div className="ttl" style={{justifyContent:'space-between',fontWeight:500,color:'var(--mu)'}}><span style={{color:'var(--tx)',fontSize:'1.05rem'}}>{v.toLocaleString('en',{month:'long',year:'numeric'})}</span>
      <span><button className="ib" onClick={()=>setV(new Date(y,m-1,1))}>‹</button><button className="ib" onClick={()=>setV(new Date(y,m+1,1))}>›</button></span></div>
    <div className="cal">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><div key={d} className="h" style={{cursor:'default'}}>{d}</div>)}
      {Array.from({length:lead},(_,i)=><span key={'e'+i}/>)}{cells}</div>
  </div>}
