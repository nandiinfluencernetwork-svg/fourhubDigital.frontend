import React from 'react';
import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../services/api';
export default function Blog(){
 const [posts,setPosts]=useState([]),[query,setQuery]=useState('');
 useEffect(()=>{api('/blog/public',{auth:false}).then(setPosts).catch(()=>setPosts([]));},[]);
 const shown=posts.filter(p=>`${p.title} ${p.excerpt||''}`.toLowerCase().includes(query.toLowerCase()));
 return <><section className="page-hero"><div className="container"><span className="eyebrow">DIGITAL INSIGHTS</span><h1>Ideas for smarter<br/><span>digital growth.</span></h1><p>Practical perspectives on branding, marketing and technology.</p></div></section><section className="section-pad"><div className="container"><input className="form-control mb-4" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search insights"/>{shown.length? <div className="row g-4">{shown.map(p=><div className="col-md-6 col-lg-4" key={p._id}><article className="detail-service h-100"><h3>{p.title}</h3><p>{p.excerpt||'Read the latest insight from the FourhubDigital team.'}</p><Link to={`/blog/${p.slug}`}>Read article</Link></article></div>)}</div>:<div className="empty-portfolio"><h2>No published insights yet.</h2><p>New articles will appear here once published by the admin team.</p></div>}</div></section></>;
}
