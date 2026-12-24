import { useState, useEffect, useRef } from 'react'
import { ls, TODAY, fmtD, ago, isOd, COL, SEED } from '../utils'
import { Astro, Planets, LogoIc } from './Art'
import Ring from './Ring'
import AIAssistant from './AIAssistant'
import Focus from './Focus'
import Calendar from './Calendar'

export default function Dashboard({user,onLogout}){
  const key=user.toLowerCase().replace(/[^a-z0-9]/g,'')||'user';
  const hr=new Date().getHours(),greet=hr<12?'Good Morning':hr<18?'Good Afternoon':'Good Evening';
  const [tasks,setTasks]=useState(()=>ls.get('cl_tasks_'+key,SEED));
  const [acts,setActs]=useState(()=>ls.get('cl_acts_'+key,[{t:'Welcome to My Checklist, '+user+'!',ts:Date.now(),k:'add'}]));
  const [filter,setFilter]=useState('all');const [q,setQ]=useState('');const [page,setPage]=useState('Home');
  const [light,setLight]=useState(false);const [alertOn,setAlertOn]=useState(true);const [editId,setEditId]=useState(null);
  const [f,setF]=useState({title:'',cat:'Work',due:TODAY,pri:'Medium',time:'',notes:''});
  const titleRef=useRef();
  useEffect(()=>{ls.set('cl_tasks_'+key,tasks);ls.set('cl_acts_'+key,acts)},[tasks,acts]);
  useEffect(()=>{document.body.classList.toggle('light',light)},[light]);
  const log=(t,k)=>setActs(a=>[{t,ts:Date.now(),k},...a].slice(0,4));
  const n=tasks.length,d=tasks.filter(t=>t.done).length,o=tasks.filter(isOd).length,a=n-d-o,pc=x=>n?Math.round(x/n*100):0;
  const add=()=>{if(!f.title.trim())return;const t={id:Date.now(),...f,title:f.title.trim(),done:false};setTasks([t,...tasks]);log(`You added '${t.title}'`,'add');setF({...f,title:'',notes:'',time:''})};
  const tog=id=>setTasks(tasks.map(t=>{if(t.id!=id)return t;if(!t.done)log(`You completed '${t.title}'`,'ok');return{...t,done:!t.done}}));
  const del=id=>setTasks(tasks.filter(t=>t.id!=id));
  const rename=(id,title)=>{if(title.trim()){setTasks(tasks.map(t=>t.id==id?{...t,title:title.trim()}:t));log(`You edited '${title.trim()}'`,'ed')}setEditId(null)};
  const list=tasks.filter(t=>(filter=='all'||(filter=='active'&&!t.done)||(filter=='done'&&t.done)||(filter=='od'&&isOd(t)))&&(t.title+t.notes).toLowerCase().includes(q.toLowerCase()));
  const go=(p,el)=>{setPage(p);if(el)document.getElementById(el)?.scrollIntoView({behavior:'smooth',block:'center'})};
  const Row=t=><div key={t.id} className={'task '+(t.done?'done':'')} style={{'--c':isOd(t)?'#ff5c7a':COL[t.cat]}}>
    <input type="checkbox" checked={t.done} onChange={()=>tog(t.id)}/>
    <div className="t">{editId==t.id?<input autoFocus defaultValue={t.title} style={{width:'100%',background:'#ffffff14',border:'1px solid var(--bd)',color:'var(--tx)',borderRadius:6,padding:4}} onBlur={e=>rename(t.id,e.target.value)} onKeyDown={e=>e.key=='Enter'&&e.target.blur()}/>:<b>{t.title}</b>}<small>{t.notes}</small></div>
    <span className={'tag '+t.cat}>{t.cat}</span><span className="dt">📅 {fmtD(t.due)}</span><span className={'pr '+t.pri}>⚑ {t.pri}</span>
    {isOd(t)&&<span title="Overdue" style={{color:'var(--bad)'}}>⏰</span>}
    <button className="ib" onClick={()=>setEditId(t.id)}>✎</button><button className="ib" onClick={()=>del(t.id)}>🗑</button></div>;
  const od1=tasks.find(isOd);
  const kinds={ok:['#2ecc9a33','✔'],ed:['#7c5cff44','✎'],add:['#2ecc9a33','+']};
  return <div className="app">
    <aside className="side">
      <div className="logo"><LogoIc/><div><b>My Checklist</b><small>Plan + Focus + Achieve</small></div></div>
      <nav className="nav">{[['Home','🏠'],['My Tasks','☑'],['Board View','▦'],['Focus Timer','⏱'],['Calendar','📅'],['Analytics','📊'],['Settings','⚙']].map(([p,i])=>
        <a key={p} className={page==p?'on':''} onClick={()=>go(p,p=='Focus Timer'?'focus':p=='Calendar'?'cal':null)}>{i} {p}</a>)}</nav>
      <div className="space"><small style={{color:'var(--mu)'}}>Your Space</small>
        <div className="me"><div className="av" style={{fontWeight:700,fontSize:20}}>{user[0].toUpperCase()}</div><div><b style={{fontSize:'.9rem'}}>{user}</b><br/><small style={{color:'var(--mu)'}}>@{key}</small></div></div>
        <button className="pill" style={{border:0,color:'var(--tx)',width:'100%',marginBottom:10,cursor:'pointer'}} onClick={onLogout}>⎋ Switch user / Log out</button>
        <div className="weekc"><span style={{fontSize:26}}>📈</span><span>You've completed {d} tasks this week! 🎉</span></div></div>
      <Planets/>
    </aside>

    <main className="main">
      <div className="hd">
        <div><div className="hello">{greet}, {user.split(" ")[0]}! {hr<18?"☀️":"🌙"}</div><p>Here's what's happening with your tasks today.</p></div>
        <div className="quote">Progress<br/>- over -<br/>Perfection ♥</div>
        <div className="cloud"/><Astro/>
        <div className="tools"><span style={{cursor:'pointer'}}>🔍</span><span className="bell">🔔<b>{o}</b></span>
          <div className="tg" onClick={()=>setLight(!light)}><span className={light?'a':''}>☀️</span><span className={light?'':'a'}>🌙</span></div></div>
      </div>

      <div className="stats">
        <div className="stat s1"><div className="ico">📋</div><span>Total Tasks</span><b>{n}</b><em>↑ +2 today</em></div>
        <div className="stat s2"><div className="ico">✅</div><span>Completed</span><b>{d}</b><Ring p={pc(d)} c="#2ecc9a">{pc(d)}%</Ring></div>
        <div className="stat s3"><div className="ico">🕒</div><span>Active</span><b>{a}</b><Ring p={pc(a)} c="#7c5cff">{pc(a)}%</Ring></div>
        <div className="stat s4"><div className="ico">🔥</div><span>Overdue</span><b>{o}</b><Ring p={pc(o)} c="#ff5c7a">{pc(o)}%</Ring></div>
      </div>

      <div className="row">
        <div className="col">
          <Focus/>
          <div className="panel qa"><div className="ttl">Quick Actions</div>
            <button onClick={()=>titleRef.current.focus()}><span style={{background:'#5b6cff'}}>+</span>Add Task</button>
            <button onClick={()=>go('Calendar','cal')}><span style={{background:'#2ecc9a'}}>📅</span>Open Calendar</button>
            <button onClick={()=>setPage('Board View')}><span style={{background:'#4a7dff'}}>▦</span>Open Board View</button>
            <button onClick={()=>{setTasks(tasks.filter(t=>!t.done));log('Cleared completed tasks','ed')}}><span style={{background:'#ff5c7a'}}>🗑</span>Clear Completed</button></div>
        </div>
        <div className="col">
          <div className="panel add"><div className="ttl">✨ Add a new task</div><div className="hint">Big goals<br/>start with<br/>small tasks ♥</div>
            <input ref={titleRef} className="big" value={f.title} placeholder="What do you need to do?" onChange={e=>setF({...f,title:e.target.value})} onKeyDown={e=>e.key=='Enter'&&add()}/>
            <div className="fl">
              <select value={f.cat} onChange={e=>setF({...f,cat:e.target.value})}><option>Work</option><option>Study</option><option>Personal</option></select>
              <input type="date" value={f.due} onChange={e=>setF({...f,due:e.target.value})}/>
              <select value={f.pri} onChange={e=>setF({...f,pri:e.target.value})}><option>High</option><option>Medium</option><option>Low</option></select>
              <input type="time" value={f.time} onChange={e=>setF({...f,time:e.target.value})}/>
              <input placeholder="Notes (optional)" value={f.notes} onChange={e=>setF({...f,notes:e.target.value})}/>
            </div>
            <div style={{textAlign:'right',marginTop:12}}><button className="btn" onClick={add}>+ Add Task</button></div>
          </div>
          <div className="panel">
            <div className="tabs">
              {[['all','All',n],['active','Active',a],['done','Completed',d],['od','Overdue',o]].map(([k,l,c])=><span key={k} className={'tab '+(filter==k?'on':'')} onClick={()=>setFilter(k)}>{l}<sup>{c}</sup></span>)}
              <input className="search" placeholder="🔍 Search tasks..." value={q} onChange={e=>setQ(e.target.value)}/></div>
            {page=='Board View'?<div className="board">{[['To do',x=>!x.done&&!isOd(x)],['Overdue',isOd],['Done',x=>x.done]].map(([h,fn])=><div key={h}><h4>{h}</h4>{list.filter(fn).map(Row)}</div>)}</div>
              :<div className="tasks">{list.map(Row)}{!list.length&&<p style={{color:'var(--mu)'}}>No tasks found.</p>}</div>}
          </div>
        </div>
      </div>
    </main>

    <aside className="right">
      <AIAssistant tasks={tasks}/>
      <Calendar tasks={tasks} sel={f.due} setSel={s=>setF({...f,due:s})}/>
      <div className="panel"><div className="ttl">🗓 Recent Activity</div>
        {acts.map((x,i)=>{const [bg,ic]=kinds[x.k]||kinds.add;return <div key={i} className="act"><i style={{background:bg}}>{ic}</i><div>{x.t}<small>{ago(x.ts)}</small></div></div>})}</div>
    </aside>

    {alertOn&&od1&&<div className="alert"><i>🔔</i><div><b style={{color:'#ff8aa0'}}>⏰ Deadline Alert!</b><br/><small>{od1.title} is overdue!<br/>Don't forget! 😊</small></div><button onClick={()=>setAlertOn(false)}>✕</button></div>}
  </div>}
