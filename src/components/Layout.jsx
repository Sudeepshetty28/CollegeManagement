import {useState} from 'react';
import {NavLink,useNavigate,useLocation} from 'react-router-dom';
import * as I from 'lucide-react';
export const NAV=[['','Dashboard','LayoutDashboard'],['students','Students','Users'],['faculty','Faculty','GraduationCap'],['courses','Courses','BookOpen'],['departments','Departments','Building2'],['attendance','Attendance','ClipboardCheck'],['timetable','Timetable','CalendarClock'],['reports','Reports','BarChart3'],['grades','Grades','Award'],['fees','Fees','Wallet'],['notices','Notice Board','Megaphone'],['events','Event Calendar','CalendarDays'],['settings','Settings','Settings']];
export default function Layout({user,logout,dark,setDark,notices,children}){
const [mini,setMini]=useState(false),[drawer,setDrawer]=useState(false),[pop,setPop]=useState(''),go=useNavigate(),{pathname}=useLocation();
const toggle=p=>setPop(pop===p?'':p);
return <div className={'app'+(mini?' mini':'')}>
<aside className={drawer?'open':''}><div className="brand"><I.GraduationCap/><span>CollegePro</span></div><nav>{NAV.map(([p,l,icon])=>{const Ic=I[icon];return <NavLink key={p} to={'/'+p} end title={l} onClick={()=>setDrawer(false)}><Ic size={18}/><span>{l}</span></NavLink>})}<button onClick={logout}><I.LogOut size={18}/><span>Logout</span></button></nav></aside>
{drawer&&<div className="shade" onClick={()=>setDrawer(false)}/>}
<main><header className="top"><button className="icon" aria-label="Menu" onClick={()=>window.innerWidth<900?setDrawer(true):setMini(!mini)}><I.Menu size={20}/></button><b>{NAV.find(n=>'/'+n[0]===pathname)?.[1]}</b>
<form onSubmit={e=>{e.preventDefault();go('/students?q='+encodeURIComponent(e.target.q.value))}}><input name="q" placeholder="Search students"/></form>
<button className="icon" aria-label="Notifications" onClick={()=>toggle('n')}><I.Bell size={18}/></button><button className="icon" aria-label="Dark mode" onClick={()=>setDark(!dark)}>{dark?<I.Sun size={18}/>:<I.Moon size={18}/>}</button>
<button className="profile" onClick={()=>toggle('p')}><i>{user.name[0]}</i><span>{user.name}<small>{user.role}</small></span></button>
{pop&&<div className="pop" onClick={()=>setPop('')}>{pop==='n'?notices.slice(0,4).map(n=><button className="link" key={n.id} onClick={()=>go('/notices')}>{n.title}</button>):<><button className="link" onClick={()=>go('/settings')}>Settings</button><button className="link" onClick={logout}>Logout</button></>}</div>}</header>
<section>{children}</section><footer>CollegePro · Frontend demo with sample data</footer></main></div>}
