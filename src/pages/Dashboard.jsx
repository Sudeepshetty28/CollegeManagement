import {Link} from 'react-router-dom';
import {ResponsiveContainer,BarChart,Bar,AreaChart,Area,PieChart,Pie,Cell,XAxis,YAxis,Tooltip,Legend} from 'recharts';
import {Users,UserCheck,GraduationCap,BookOpen,Building2,Percent} from 'lucide-react';
import {Table} from '../components/ui';
const COLORS=['#1A56DB','#16A34A','#F59E0B','#DC2626','#7C3AED','#0891B2'];
export const marks=db=>Object.values(db.attendance).flatMap(x=>Object.values(x));
export default function Dashboard({db}){
const a=marks(db),rate=a.length?Math.round(a.filter(x=>x==='Present'||x==='Late').length/a.length*100)+'%':'No data';
const stats=[['Total students',db.students.length,Users],['Active students',db.students.filter(s=>s.status==='Active').length,UserCheck],['Faculty',db.faculty.length,GraduationCap],['Courses',db.courses.length,BookOpen],['Departments',db.departments.length,Building2],['Attendance',rate,Percent]];
const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((name,i)=>({name,students:db.students.filter(s=>+s.enrolled.slice(5,7)===i+1).length}));
const attend=['Present','Absent','Late','On Leave'].map(name=>({name,value:a.filter(x=>x===name).length}));
const depts=db.departments.map(d=>({name:d.name.split(' ')[0],value:db.students.filter(s=>s.department===d.name).length}));
const perf=db.courses.map(c=>{const g=db.grades.filter(x=>x.course===c.name);return {name:c.code,average:g.length?Math.round(g.reduce((s,x)=>s+x.marks/x.max*100,0)/g.length):0}});
const chart=(title,el,empty)=><div className="card"><h2>{title}</h2>{empty?<p className="empty">{empty}</p>:<ResponsiveContainer width="100%" height={230}>{el}</ResponsiveContainer>}</div>;
const bars=(data,key)=><BarChart data={data}><XAxis dataKey="name" fontSize={12}/><YAxis fontSize={12} width={30} allowDecimals={false}/><Tooltip/><Bar dataKey={key} fill="#1A56DB" radius={[4,4,0,0]}/></BarChart>;
return <><div className="head"><h1>Dashboard</h1><div><Link className="btn" to="/students">Manage students</Link><Link className="btn ghost" to="/attendance">Mark attendance</Link></div></div>
<div className="stats">{stats.map(([l,v,I])=><div className="card stat" key={l}><I size={20}/><span>{l}</span><strong>{v}</strong></div>)}</div>
<div className="two">
{chart('Enrollment by month',<AreaChart data={months}><XAxis dataKey="name" fontSize={12}/><YAxis fontSize={12} width={30} allowDecimals={false}/><Tooltip/><Area dataKey="students" stroke="#1A56DB" fill="#DBEAFE"/></AreaChart>)}
{chart('Attendance overview',<PieChart><Pie data={attend} dataKey="value" innerRadius={55} outerRadius={85}>{attend.map((x,i)=><Cell key={x.name} fill={COLORS[[1,3,2,0][i]]}/>)}</Pie><Tooltip/><Legend/></PieChart>,!a.length&&'Save attendance to see this chart.')}
{chart('Students by department',bars(depts,'value'))}
{chart('Average marks by course',bars(perf,'average'))}
<div className="card"><h2>Recent enrollments</h2><Table head={['Name','Date']} rows={[...db.students].sort((x,y)=>y.enrolled.localeCompare(x.enrolled)).slice(0,5).map(s=>[s.name,s.enrolled])}/></div>
<div className="card"><h2>Upcoming events and notices</h2><Table head={['Title','Date']} rows={[...db.events.filter(e=>e.date>=new Date().toISOString().slice(0,10)),...db.notices].slice(0,5).map(e=>[e.title,e.date])}/></div>
</div></>}
