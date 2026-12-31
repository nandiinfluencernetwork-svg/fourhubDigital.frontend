import React from 'react';
import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../services/api';
export default function Work(){
 const [items,setItems]=useState([]),[category,setCategory]=useState('All');
 useEffect(()=>{api('/portfolio/public',{auth:false}).then(setItems).catch(()=>setItems([]));},[]);
 const categories=['All',...new Set(items.map(x=>x.category).filter(Boolean))];
 const shown=category==='All'?items:items.filter(x=>x.category===category);
 return <><section className="page-hero"><div className="container"><span className="eyebrow">SELECTED WORK</span><h1>Ideas made<br/><span>into impact.</span></h1><p>Explore published brand, campaign and digital experiences.</p></div></section><section className="section-pad"><div className="container">{categories.length>1&&<div className="d-flex flex-wrap gap-2 mb-4">{categories.map(c=><button key={c} className={`btn rounded-pill ${category===c?'btn-primary':'btn-outline-primary'}`} onClick={()=>setCategory(c)}>{c}</button>)}</div>} {shown.length?<div className="row g-4">{shown.map(p=><div className="col-md-6 col-lg-4" key={p._id}><article className="detail-service h-100"><h3>{p.title}</h3><p>{p.summary||p.description||'Project details are available from the FourhubDigital team.'}</p>{p.category&&<small className="d-block mb-3">{p.category}</small>}<Link to={`/work/${p.slug}`}>View project</Link></article></div>)}</div>:<div className="empty-portfolio"><div className="empty-mark">F.</div><h2>Our work is taking shape.</h2><p>Published projects will appear here. In the meantime, tell us what we can create together.</p><Link className="btn btn-primary rounded-pill" to="/contact">Start a project</Link></div>}</div></section></>;
}
