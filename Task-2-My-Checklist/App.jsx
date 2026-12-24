import { useState } from 'react'
import { ls } from './utils'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

export default function App(){
  const [user,setUser]=useState(()=>ls.get('cl_user',''));
  const login=n=>{ls.set('cl_user',n);setUser(n)};
  const logout=()=>{ls.set('cl_user','');setUser('')};
  return user?<Dashboard key={user} user={user} onLogout={logout}/>:<Login onLogin={login}/>}
