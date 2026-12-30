export const DEPTS=['Computer Science','Electronics & Communication','Mechanical Engineering','Civil Engineering','Business Administration','Arts & Humanities'];
export const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export const SLOTS=['09:00','10:00','11:00','12:00','14:00','15:00'];
const names=['Aarav Shetty','Diya Rao','Rohan Kamath','Ananya Bhat','Vikram Nair','Sneha Pai','Karthik Hegde','Meera Iyer','Aditya Kulkarni','Priya Menon','Nikhil Shenoy','Kavya Acharya'];
const teachers=['Dr. Suresh Prabhu','Dr. Lakshmi Devi','Prof. Ramesh Gowda','Prof. Farah Khan','Dr. Joseph Dsouza','Dr. Neha Sharma'];
const courseNames=['Data Structures & Algorithms','Database Management Systems','Web Development','Machine Learning','Business Analytics','Digital Marketing'];
const courseDept=[0,0,0,0,4,4];
const mail=n=>n.toLowerCase().replace(/(dr|prof)\. /,'').replace(' ','.')+'@collegepro.edu';
const row=(x,i)=>({id:i+1,...x});
export const SEED={
students:names.map((n,i)=>row({roll:'CP'+(1001+i),name:n,email:mail(n),phone:'98450'+(10000+i),gender:i%2?'Female':'Male',dob:'2005-0'+(1+i%9)+'-15',department:DEPTS[i%6],course:courseNames[i%6],semester:String(1+i%6),year:'2026-27',enrolled:'2026-0'+(1+i%9)+'-10',status:['Active','Active','Enrolled','Active','On Leave','Graduated'][i%6],address:'Udupi, Karnataka'},i)),
faculty:teachers.map((n,i)=>row({code:'FC'+(201+i),name:n,email:mail(n),phone:'99000'+(20000+i),department:DEPTS[i],designation:i<2?'Professor':'Assistant Professor',qualification:i%2?'M.Tech':'PhD',joined:'2021-07-01',status:'Active'},i)),
courses:courseNames.map((n,i)=>row({code:['CS301','CS302','CS303','CS401','BA301','BA302'][i],name:n,department:DEPTS[courseDept[i]],faculty:teachers[i],semester:String(3+i%3),credits:4,duration:'16 weeks',description:'Core course in '+n+'.'},i)),
departments:DEPTS.map((n,i)=>row({name:n,head:teachers[i]},i)),
timetable:courseNames.map((n,i)=>row({day:DAYS[i],time:SLOTS[i%3],department:DEPTS[courseDept[i]],semester:String(3+i%3),course:n,faculty:teachers[i],room:'R-10'+i},i)),
grades:names.slice(0,8).map((n,i)=>row({student:n,course:courseNames[i%6],exam:'Internal 1',marks:58+i*5,max:100,date:'2026-11-2'+i},i)),
fees:names.map((n,i)=>row({student:n,total:85000,paid:[85000,50000,0][i%3],due:'2027-01-31'},i)),
notices:[row({title:'Semester exam timetable released',category:'Exam',date:'2026-12-28',body:'Check the examination cell notice board.'},0),row({title:'Library hours extended',category:'General',date:'2026-12-20',body:'Open until 8 PM on weekdays.'},1)],
events:[row({title:'Annual Tech Fest',type:'Academic',date:'2027-01-15',venue:'Main Auditorium'},0),row({title:'Republic Day',type:'Holiday',date:'2027-01-26',venue:'Campus Ground'},1)],
attendance:{}};
// field: [key,label,type or options]; a string option names a collection
export const MODULES={
students:{title:'Students',filters:['department','status'],cols:['roll','name','department','semester','enrolled','status'],fields:[['roll','Student ID'],['name','Full name'],['email','Email','email'],['phone','Phone','tel'],['gender','Gender',['Female','Male','Other']],['dob','Date of birth','date'],['department','Department',DEPTS],['course','Course','courses'],['semester','Semester',[...'12345678']],['year','Academic year'],['enrolled','Enrollment date','date'],['status','Status',['Active','Enrolled','Graduated','On Leave','Dropped']],['address','Address']]},
faculty:{title:'Faculty',filters:['department','status'],cols:['code','name','department','designation','status'],fields:[['code','Faculty ID'],['name','Full name'],['email','Email','email'],['phone','Phone','tel'],['department','Department',DEPTS],['designation','Designation',['Professor','Associate Professor','Assistant Professor']],['qualification','Qualification'],['joined','Joining date','date'],['status','Status',['Active','On Leave']]]},
courses:{title:'Courses',filters:['department','semester'],cols:['code','name','department','faculty','credits'],fields:[['code','Course code'],['name','Course name'],['department','Department',DEPTS],['faculty','Faculty','faculty'],['semester','Semester',[...'12345678']],['credits','Credits','number'],['duration','Duration'],['description','Description']]},
departments:{title:'Departments',filters:[],cols:['name','head','studentCount','facultyCount','courseCount'],fields:[['name','Department name'],['head','Department head','faculty']]},
timetable:{title:'Timetable',filters:['department','semester'],cols:['day','time','course','faculty','room'],fields:[['day','Day',DAYS],['time','Time',SLOTS],['department','Department',DEPTS],['semester','Semester',[...'12345678']],['course','Course','courses'],['faculty','Faculty','faculty'],['room','Classroom']]},
grades:{title:'Grades',filters:['course'],cols:['student','course','exam','marks','percentage','date'],fields:[['student','Student','students'],['course','Course','courses'],['exam','Exam'],['marks','Marks','number'],['max','Maximum marks','number'],['date','Date','date']]},
fees:{title:'Fees',filters:['status'],cols:['student','total','paid','pending','due','status'],fields:[['student','Student','students'],['total','Total fees (₹)','number'],['paid','Paid (₹)','number'],['due','Due date','date']]},
notices:{title:'Notice Board',filters:['category'],cols:['title','category','date'],fields:[['title','Title'],['category','Category',['General','Exam','Fees','Sports']],['date','Date','date'],['body','Details']]},
events:{title:'Event Calendar',filters:['type'],cols:['title','type','date','venue'],fields:[['title','Title'],['type','Type',['Academic','Holiday','Cultural']],['date','Date','date'],['venue','Venue']]}};
export const LABELS={studentCount:'Students',facultyCount:'Faculty',courseCount:'Courses',percentage:'Percentage',pending:'Pending'};
export const derive=(key,r,db)=>{
if(key==='departments'){const c=db.courses.filter(x=>x.department===r.name);return {...r,studentCount:db.students.filter(x=>x.department===r.name).length,facultyCount:db.faculty.filter(x=>x.department===r.name).length,courseCount:c.length,courses:c.map(x=>x.name).join(', ')}}
if(key==='faculty')return {...r,assignedCourses:db.courses.filter(x=>x.faculty===r.name).map(x=>x.name).join(', ')};
if(key==='grades')return {...r,percentage:Math.round(r.marks/r.max*100)+'%'};
if(key==='fees'){const p=r.total-r.paid;return {...r,pending:p,status:p<=0?'Paid':r.paid>0?'Partial':'Pending'}}
return r};
export const csv=(name,rows)=>{if(!rows.length)return;const keys=Object.keys(rows[0]).filter(k=>k!=='id');const q=v=>`"${String(v??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')}"`;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[keys,...rows.map(r=>keys.map(k=>r[k]))].map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'}));a.download=name+'.csv';a.click()};
