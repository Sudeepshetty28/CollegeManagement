import {useState} from 'react';
import {GraduationCap} from 'lucide-react';
import {load,save} from '../utils/storage';
export default function Auth({onLogin}){
const [register,setReg]=useState(false),[msg,setMsg]=useState('');
const submit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),users=load('users',[{name:'Admin User',email:'admin@collegepro.edu',password:'admin123',role:'Administrator'}]),email=f.email.trim().toLowerCase(),found=users.find(u=>u.email===email);
if(register){if(found)return setMsg('This email is already registered.');if(f.password.length<6)return setMsg('Use at least 6 characters.');if(f.password!==f.confirm)return setMsg('Passwords do not match.');const u={name:f.name,email,password:f.password,role:f.role};save('users',[...users,u]);return onLogin(u,true)}
if(!found||found.password!==f.password)return setMsg('Wrong email or password.');onLogin(found,!!f.remember)};
return <div className="auth"><form className="card" onSubmit={submit}><h1><GraduationCap/> CollegePro</h1><p>{register?'Create your account':'Sign in to continue'}</p>
{register&&<input name="name" placeholder="Full name" required/>}<input name="email" type="email" placeholder="Email" required/><input name="password" type="password" placeholder="Password" required/>
{register?<><input name="confirm" type="password" placeholder="Confirm password" required/><select name="role" aria-label="Role"><option>Administrator</option><option>Faculty</option></select></>:<><label className="check"><input type="checkbox" name="remember"/>Remember me</label><button type="button" className="link" onClick={()=>setMsg('Demo only: password reset is not available.')}>Forgot password?</button></>}
{msg&&<p className="error">{msg}</p>}<button>{register?'Register':'Login'}</button><button type="button" className="link" onClick={()=>{setReg(!register);setMsg('')}}>{register?'Back to login':'Create an account'}</button>
<small>Demo: admin@collegepro.edu / admin123. Not secure authentication.</small></form></div>}
