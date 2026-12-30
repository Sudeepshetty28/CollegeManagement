import {useState,useEffect} from 'react';
import {Routes,Route,Navigate,useLocation} from 'react-router-dom';
import Layout from './components/Layout';
import CrudPage from './components/CrudPage';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Reports from './pages/Reports';
import Auth from './pages/Auth';
import {SEED,MODULES} from './utils/schema';
import {load,save} from './utils/storage';
export default function App(){
const [db,setDb]=useState(()=>({...SEED,...load('db',{})})),[dark,setDark]=useState(()=>load('dark',false)),[msg,setMsg]=useState('');
const [user,setUser]=useState(()=>{try{return JSON.parse(sessionStorage.getItem('cp_user'))||load('session',null)}catch{return load('session',null)}});
const {pathname}=useLocation();
useEffect(()=>save('db',db),[db]);
useEffect(()=>{save('dark',dark);document.documentElement.classList.toggle('dark',dark)},[dark]);
useEffect(()=>{if(msg){const t=setTimeout(()=>setMsg(''),2500);return()=>clearTimeout(t)}},[msg]);
const login=(u,remember)=>{const s={name:u.name,email:u.email,role:u.role};sessionStorage.setItem('cp_user',JSON.stringify(s));save('session',remember?s:null);setUser(s)};
const logout=()=>{sessionStorage.removeItem('cp_user');save('session',null);setUser(null)};
if(!user)return <Auth onLogin={login}/>;
const update=(k,v)=>setDb(d=>({...d,[k]:v})),p={db,update,toast:setMsg};
return <Layout user={user} logout={logout} dark={dark} setDark={setDark} notices={db.notices}><Routes>
<Route path="/" element={<Dashboard db={db}/>}/>
{Object.keys(MODULES).map(k=><Route key={k} path={'/'+k} element={<CrudPage key={k+pathname} type={k} {...p}/>}/>)}
<Route path="/attendance" element={<Attendance {...p}/>}/><Route path="/reports" element={<Reports db={db}/>}/>
<Route path="/settings" element={<><h1>Settings</h1><div className="card"><p>Signed in as {user.email}</p><button className="ghost" onClick={()=>setDark(!dark)}>Toggle dark mode</button> <button className="red" onClick={()=>{if(confirm('Reset all demo records?')){setDb(SEED);setMsg('Demo data reset')}}}>Reset demo data</button></div></>}/>
<Route path="*" element={<Navigate to="/"/>}/></Routes>{msg&&<div className="toast" role="status">{msg}</div>}</Layout>}
