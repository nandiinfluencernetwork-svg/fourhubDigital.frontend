import React from 'react';
import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import {api} from '../services/api';
const fallback=[
 ['Starter','For businesses building a consistent digital presence','₹4,999','month',['Social media planning','Basic creative support','Monthly content calendar','Performance summary']],
 ['Growth','For brands ready to build momentum','₹9,999','month',['Everything in Starter','Expanded content support','Campaign management support','Monthly review and insights']],
 ['Premium','For businesses seeking a broader digital partner','₹19,999','month',['Everything in Growth','Multi-channel coordination','Priority support','Detailed performance review']]
];
export default function Pricing(){
 const [plans,setPlans]=useState(fallback);
 useEffect(()=>{api('/pricing/public',{auth:false}).then(rows=>{if(rows.length)setPlans(rows.map(x=>[x.name,x.description,x.price,x.billingPeriod,x.features||[]]))}).catch(()=>{});},[]);
 return <><section className="page-hero"><div className="container"><span className="eyebrow">ENGAGEMENT OPTIONS</span><h1>Flexible ways to<br/><span>grow together.</span></h1><p>Start with a package that fits your current goals. We'll confirm scope and deliverables before any engagement begins.</p></div></section><section className="section-pad"><div className="container"><SectionTitle eyebrow="START A CONVERSATION" title="Choose your starting point." description="Indicative monthly agency packages. Final pricing depends on scope, deliverables and campaign complexity." center/><div className="row g-4 mt-3">{plans.map(([name,desc,price,period,features],i)=><div className="col-lg-4" key={name}><div className={`price-card h-100 ${i===1?'featured':''}`}>{i===1&&<span className="popular-tag">POPULAR START</span>}<h3>{name}</h3><p>{desc}</p><div className="price">{price}<small> / {period}</small></div><ul>{features.map(f=><li key={f}>✓ {f}</li>)}</ul><small className="d-block text-secondary mb-3">Advertising spend, taxes and third-party costs are separate.</small><Link to="/contact" className={`btn ${i===1?'btn-primary':'btn-outline-primary'} rounded-pill w-100`}>Enquire about {name}</Link></div></div>)}</div></div></section></>;
}
