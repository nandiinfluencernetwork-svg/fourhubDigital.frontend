const BASE=(import.meta.env.VITE_API_URL||'http://localhost:5000/api').replace(/\/$/,'');
export function getToken(){return localStorage.getItem('fhd_token');}
export async function api(path,{method='GET',body,auth=true}={}){const headers={'Content-Type':'application/json'};if(auth&&getToken())headers.Authorization=`Bearer ${getToken()}`;const res=await fetch(`${BASE}${path}`,{method,headers,body:body?JSON.stringify(body):undefined});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.message||`Request failed (${res.status})`);return data;}
