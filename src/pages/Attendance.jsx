import {useState} from 'react';
import {Table} from '../components/ui';
import {DEPTS,csv} from '../utils/schema';
export default function Attendance({db,update,toast}){
const [dept,setDept]=useState(DEPTS[0]),[course,setCourse]=useState(''),[sem,setSem]=useState(''),[date,setDate]=useState(new Date().toISOString().slice(0,10)),[q,setQ]=useState(''),[draft,setDraft]=useState({});
const courses=db.courses.filter(c=>c.department===dept),c=courses.some(x=>x.name===course)?course:courses[0]?.name||'';
const key=[date,dept,c,sem].join('|'),marked={...db.attendance[key],...draft[key]};
const list=db.students.filter(s=>s.department===dept&&(!sem||s.semester===sem)&&['Active','Enrolled'].includes(s.status));
const count=v=>list.filter(s=>marked[s.id]===v).length;
const percent=id=>{const v=Object.values(db.attendance).map(x=>x[id]).filter(Boolean);return v.length?Math.round(v.filter(x=>x==='Present'||x==='Late').length/v.length*100)+'%':'No data'};
const saveIt=()=>{if(!date||!list.length||list.some(s=>!marked[s.id]))return toast('Choose a date and mark every student');update('attendance',{...db.attendance,[key]:marked});setDraft({});toast('Attendance saved')};
return <><div className="head"><h1>Attendance</h1><div><button className="ghost" onClick={()=>csv('attendance',list.map(s=>({roll:s.roll,name:s.name,date,course:c,status:marked[s.id]||'',overall:percent(s.id)})))}>Export CSV</button><button onClick={saveIt}>Save attendance</button></div></div>
<div className="toolbar"><select aria-label="Department" value={dept} onChange={e=>setDept(e.target.value)}>{DEPTS.map(d=><option key={d}>{d}</option>)}</select><select aria-label="Course" value={c} onChange={e=>setCourse(e.target.value)}>{courses.length?courses.map(x=><option key={x.id}>{x.name}</option>):<option value="">General</option>}</select><select aria-label="Semester" value={sem} onChange={e=>setSem(e.target.value)}><option value="">All semesters</option>{[...'12345678'].map(s=><option key={s}>{s}</option>)}</select><input type="date" aria-label="Date" value={date} onChange={e=>setDate(e.target.value)}/><input placeholder="Search students" value={q} onChange={e=>setQ(e.target.value)}/></div>
<div className="stats">{[['Total',list.length],['Present',count('Present')],['Absent',count('Absent')],['Attendance',list.length?Math.round((count('Present')+count('Late'))/list.length*100)+'%':'0%']].map(([l,v])=><div className="card stat" key={l}><span>{l}</span><strong>{v}</strong></div>)}</div>
<div className="card"><Table head={['ID','Name','Status','Overall']} rows={list.filter(s=>s.name.toLowerCase().includes(q.toLowerCase())).map(s=>[s.roll,s.name,<span className="marks">{['Present','Absent','Late','On Leave'].map(v=><button key={v} className={marked[s.id]===v?'':'ghost'} onClick={()=>setDraft({...draft,[key]:{...draft[key],[s.id]:v}})}>{v}</button>)}</span>,percent(s.id)])}/></div></>}
