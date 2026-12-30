import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Plus,Pencil,Trash2,Eye,Download} from 'lucide-react';
import {MODULES,DAYS,SLOTS,derive,csv} from '../utils/schema';
import {Modal,Badge,Table,label} from './ui';
export default function CrudPage({type,db,update,toast}){
const m=MODULES[type],[params]=useSearchParams();
const [q,setQ]=useState(params.get('q')||''),[filters,setF]=useState({}),[sort,setSort]=useState(''),[page,setPage]=useState(1),[modal,setModal]=useState(null),[error,setError]=useState('');
const all=db[type].map(r=>derive(type,r,db));
const rows=all.filter(r=>Object.values(r).join(' ').toLowerCase().includes(q.toLowerCase())&&m.filters.every(k=>!filters[k]||String(r[k])===filters[k])).sort((a,b)=>sort?String(a[sort]).localeCompare(String(b[sort]),undefined,{numeric:true}):0);
const pages=Math.max(1,Math.ceil(rows.length/8)),current=Math.min(page,pages),close=()=>{setModal(null);setError('')};
const options=o=>Array.isArray(o)?o:db[o].map(x=>x.name);
const submit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));m.fields.forEach(f=>{if(f[2]==='number')data[f[0]]=Number(data[f[0]])});
const old=modal.row,others=db[type].filter(x=>x.id!==old?.id);
if(Object.entries(data).some(([k,v])=>k!=='description'&&!String(v).trim()))return setError('Please fill in every field.');
if(Object.values(data).some(v=>typeof v==='number'&&v<0))return setError('Numbers cannot be negative.');
if(['roll','code','name'].some(k=>k in data&&!(type==='faculty'&&k==='name')&&!(type==='students'&&k==='name')&&others.some(x=>x[k]===data[k])))return setError('That ID or name already exists.');
if(type==='timetable'&&others.some(x=>x.day===data.day&&x.time===data.time&&(x.room===data.room||x.faculty===data.faculty||(x.department===data.department&&x.semester===data.semester))))return setError('Clash: the faculty, room or class is already booked then.');
if(type==='grades'&&(data.max<=0||data.marks>data.max))return setError('Marks must not exceed a positive maximum.');
if(type==='fees'&&data.paid>data.total)return setError('Paid cannot exceed total.');
const record={...data,id:old?.id??Date.now()};update(type,old?db[type].map(x=>x.id===old.id?record:x):[record,...db[type]]);close();toast(old?'Changes saved':'Record added')};
const cell=(r,k)=>k==='status'?<Badge v={r[k]}/>:k==='name'&&['students','faculty'].includes(type)?<span className="who"><i>{r.name.replace(/(Dr|Prof)\. /,'')[0]}</i>{r.name}</span>:r[k];
const shown=db.timetable.filter(r=>(!filters.department||r.department===filters.department)&&(!filters.semester||r.semester===filters.semester));
return <>
<div className="head"><h1>{m.title}</h1><div><button className="ghost" onClick={()=>csv(type,rows)}><Download size={16}/>CSV</button><button onClick={()=>setModal({mode:'form'})}><Plus size={16}/>Add</button></div></div>
<div className="toolbar"><input placeholder={'Search '+m.title.toLowerCase()} value={q} onChange={e=>{setQ(e.target.value);setPage(1)}}/>
{m.filters.map(k=><select key={k} aria-label={k} onChange={e=>{setF({...filters,[k]:e.target.value});setPage(1)}}><option value="">All: {label(m.fields,k)}</option>{[...new Set(all.map(r=>String(r[k])))].sort().map(v=><option key={v}>{v}</option>)}</select>)}
<select aria-label="Sort" onChange={e=>setSort(e.target.value)}><option value="">Sort by</option>{m.cols.map(k=><option key={k} value={k}>{label(m.fields,k)}</option>)}</select></div>
{type==='timetable'&&<div className="card scroll"><div className="week"><b/>{DAYS.map(d=><b key={d}>{d.slice(0,3)}</b>)}{SLOTS.map(s=>[<b key={s}>{s}</b>,...DAYS.map(d=><div key={d+s}>{shown.filter(r=>r.day===d&&r.time===s).map(r=><button key={r.id} className={'slot c'+(r.course.length%4)} onClick={()=>setModal({mode:'form',row:r})}>{r.course}<small>{r.room} · {r.faculty}</small></button>)}</div>)])}</div></div>}
<div className="card"><Table head={[...m.cols.map(k=>label(m.fields,k)),'Actions']} rows={rows.slice((current-1)*8,current*8).map(r=>[...m.cols.map(k=>cell(r,k)),<span className="actions">
<button className="icon" aria-label="View" onClick={()=>setModal({mode:'view',row:r})}><Eye size={16}/></button>
<button className="icon" aria-label="Edit" onClick={()=>setModal({mode:'form',row:r})}><Pencil size={16}/></button>
<button className="icon danger" aria-label="Delete" onClick={()=>setModal({mode:'delete',row:r})}><Trash2 size={16}/></button></span>])}/>
<div className="pager"><span>{rows.length} records</span><button className="ghost" disabled={current<2} onClick={()=>setPage(current-1)}>Previous</button><span>{current} / {pages}</span><button className="ghost" disabled={current>=pages} onClick={()=>setPage(current+1)}>Next</button></div></div>
{modal?.mode==='form'&&<Modal title={(modal.row?'Edit ':'Add to ')+m.title} onClose={close}><form className="grid2" onSubmit={submit}>{m.fields.map(([k,l,t])=><label key={k}>{l}{Array.isArray(t)||db[t]?<select name={k} defaultValue={modal.row?.[k]??''} required><option value="" disabled>Select</option>{options(t).map(o=><option key={o}>{o}</option>)}</select>:<input name={k} type={t||'text'} min="0" defaultValue={modal.row?.[k]??''} required={k!=='description'}/>}</label>)}{error&&<p className="error">{error}</p>}<button>Save</button></form></Modal>}
{modal?.mode==='view'&&<Modal title="Details" onClose={close}><dl>{Object.entries(modal.row).filter(([k])=>k!=='id').map(([k,v])=><div key={k}><dt>{label(m.fields,k)}</dt><dd>{v||'None'}</dd></div>)}</dl></Modal>}
{modal?.mode==='delete'&&<Modal title="Delete record?" onClose={close}><p>This cannot be undone.</p><div className="toolbar"><button className="ghost" onClick={close}>Cancel</button><button className="red" onClick={()=>{update(type,db[type].filter(x=>x.id!==modal.row.id));close();toast('Record deleted')}}>Delete</button></div></Modal>}
</>}
