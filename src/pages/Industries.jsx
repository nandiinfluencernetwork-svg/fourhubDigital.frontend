import React from 'react';
export default function Industries(){
 const industries=['Restaurants and hotels','Retail stores','Educational institutions','Real estate','Healthcare businesses','Startups','Local service providers','E-commerce brands','Personal brands','Manufacturing businesses'];
 return <><section className="page-hero"><div className="container"><span className="eyebrow">INDUSTRIES</span><h1>Digital strategy shaped<br/><span>around your market.</span></h1><p>We adapt creative and performance strategy to the customer journey of each industry.</p></div></section><section className="section-pad"><div className="container"><div className="row g-4">{industries.map((name,i)=><div className="col-md-6 col-lg-4" key={name}><article className="detail-service h-100"><span className="service-number">0{i+1}</span><h3>{name}</h3><p>Audience research, clear positioning, local discovery and measurable campaigns for this sector.</p></article></div>)}</div></div></section></>;
}
