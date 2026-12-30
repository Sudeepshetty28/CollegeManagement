import {X} from 'lucide-react';
import {LABELS} from '../utils/schema';
export const Modal=({title,onClose,children})=><div className="overlay" onClick={onClose}><div className="modal" role="dialog" aria-label={title} onClick={e=>e.stopPropagation()}><header><h2>{title}</h2><button className="icon" aria-label="Close" onClick={onClose}><X size={18}/></button></header>{children}</div></div>;
export const Badge=({v})=><span className={'badge '+String(v).toLowerCase().replace(' ','-')}>{v}</span>;
export const label=(fields,k)=>fields.find(f=>f[0]===k)?.[1]||LABELS[k]||k.replace(/^./,c=>c.toUpperCase()).replace(/([a-z])([A-Z])/g,'$1 $2');
export const Table=({head,rows})=>rows.length?<div className="scroll"><table><thead><tr>{head.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>:<p className="empty">No records found.</p>;
