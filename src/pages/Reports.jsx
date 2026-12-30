import {useState} from 'react';
import {Table,label} from '../components/ui';
import {DEPTS,derive,csv} from '../utils/schema';
export default function Reports({db}){
const [type,setType]=useState('students'),[dept,setDept]=useState(''),[q,setQ]=useState(''),[from,setFrom]=useState(''),[to,setTo]=useState('');
const find=n=>db.students.find(s=>s.name===n);
const source=type==='attendance'?Object.entries(db.attendance).flatMap(([k,v])=>{const [date,department,course]=k.split('|');return Object.entries(v).map(([id,status])=>({date,department,course,student:db.students.find(s=>s.id===+id)?.name||'Removed',status}))}):type==='performance'?db.grades.map(g=>({...derive('grades',g,db),department:find(g.student)?.department})):db[type].map(r=>derive(type,r,db));
const rows=source.filter(r=>{const d=r.date||r.enrolled||r.joined;return(!dept||(r.department||r.name)===dept)&&(!d||((!from||d>=from)&&(!to||d<=to)))&&Object.values(r).join(' ').toLowerCase().includes(q.toLowerCase())});
const keys=Object.keys(rows[0]||{}).filter(k=>!['id','address','dob','description','courses'].includes(k)).slice(0,7);
return <><div className="head"><h1>Reports</h1><div><button className="ghost" onClick={()=>window.print()}>Print</button><button onClick={()=>csv(type+'-report',rows)}>Export CSV</button></div></div>
<div className="toolbar"><select aria-label="Report" value={type} onChange={e=>setType(e.target.value)}>{['students','faculty','departments','courses','attendance','performance'].map(t=><option key={t} value={t}>{t[0].toUpperCase()+t.slice(1)} report</option>)}</select><select aria-label="Department" onChange={e=>setDept(e.target.value)}><option value="">All departments</option>{DEPTS.map(d=><option key={d}>{d}</option>)}</select><label>From<input type="date" onChange={e=>setFrom(e.target.value)}/></label><label>To<input type="date" onChange={e=>setTo(e.target.value)}/></label><input placeholder="Search report" onChange={e=>setQ(e.target.value)}/></div>
<div className="card"><p>{rows.length} records</p><Table head={keys.map(k=>label([],k))} rows={rows.map(r=>keys.map(k=>r[k]))}/></div></>}
