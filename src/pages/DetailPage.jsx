import React from 'react';
import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {api} from '../services/api';
export default function DetailPage({type}) {
 const {slug}=useParams();
 const [item,setItem]=useState(null),[error,setError]=useState('');
 useEffect(()=>{setItem(null);setError('');api(`/${type}/public/${slug}`,{auth:false}).then(setItem).catch(e=>setError(e.message));},[type,slug]);
 if(error)return <section className="section-pad"><div className="container"><div className="alert alert-danger">{error}</div><Link to={`/${type==='portfolio'?'work':type}`}>Back</Link></div></section>;
 if(!item)return <section className="section-pad"><div className="container">Loading...</div></section>;
 return <><section className="page-hero"><div className="container"><span className="eyebrow">{type==='blog'?'DIGITAL INSIGHT':type.toUpperCase()}</span><h1>{item.title||item.name}</h1>{(item.shortDescription||item.summary||item.excerpt)&&<p>{item.shortDescription||item.summary||item.excerpt}</p>}</div></section><section className="section-pad"><div className="container"><div className="detail-service"><p>{item.description||item.content||item.message||'Please contact the FourhubDigital team for full details.'}</p><Link className="btn btn-primary rounded-pill" to="/contact">Discuss this opportunity</Link></div></div></section></>;
}
