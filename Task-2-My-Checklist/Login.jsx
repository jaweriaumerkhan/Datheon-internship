import { useState } from 'react'
import { LogoIc, Astro } from './Art'

export default function Login({onLogin}){
  const [n,setN]=useState('');const [err,setErr]=useState('');
  const go=()=>{const v=n.trim().replace(/\s+/g,' ');if(v.length<2){setErr('Please enter your name to continue');return}onLogin(v.slice(0,30).replace(/\b\w/g,c=>c.toUpperCase()))};
  return <div className="login">
    <div className="panel lcard">
      <div className="logo" style={{justifyContent:'center',marginBottom:6}}><LogoIc/><div><b>My Checklist</b><small>Plan + Focus + Achieve</small></div></div>
      <div style={{display:'flex',justifyContent:'center',height:150}}><Astro style={{position:'static',width:230}}/></div>
      <h2 className="hello" style={{fontSize:'1.8rem',textAlign:'center'}}>Welcome!</h2>
      <p style={{textAlign:'center',color:'var(--mu)',margin:'6px 0 18px'}}>Enter your name to open your personal space.</p>
      <input className="lin" autoFocus value={n} placeholder="Your name" maxLength={30} onChange={e=>{setN(e.target.value);setErr('')}} onKeyDown={e=>e.key=='Enter'&&go()}/>
      {err&&<div style={{color:'var(--bad)',fontSize:'.8rem',marginTop:6}}>{err}</div>}
      <button className="btn" style={{width:'100%',marginTop:14}} onClick={go}>Continue →</button>
      <p style={{textAlign:'center',fontFamily:'Caveat',color:'#d7c8ff',marginTop:14,fontSize:'1.15rem'}}>Small steps create big results ✦</p>
    </div>
  </div>}
