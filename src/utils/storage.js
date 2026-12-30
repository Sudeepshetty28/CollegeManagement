export const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('cp_'+k))??d}catch{return d}};
export const save=(k,v)=>{try{localStorage.setItem('cp_'+k,JSON.stringify(v))}catch{alert('Browser storage is unavailable.')}};
