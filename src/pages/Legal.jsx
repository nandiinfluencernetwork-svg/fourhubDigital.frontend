import React from 'react';
export default function Legal({type}) {
 const content={
  privacy:{title:'Privacy Policy',text:'This policy explains how FourhubDigital collects and uses information submitted through our website and services. We collect only information needed to respond to enquiries, deliver projects and operate the site.'},
  terms:{title:'Terms and Conditions',text:'By using this website or engaging our services, you agree to use it lawfully and provide accurate information. Project scope, fees and timelines are confirmed in a separate written proposal.'},
  cookies:{title:'Cookie Policy',text:'We may use essential website storage and analytics or marketing technologies when enabled. Optional third-party tracking is not activated without the appropriate configuration and consent controls.'}
 };
 const item=content[type]||content.privacy;
 return <><section className="page-hero"><div className="container"><span className="eyebrow">LEGAL</span><h1>{item.title}</h1></div></section><section className="section-pad"><div className="container"><div className="detail-service"><p>{item.text}</p><p>For questions, contact <a href="mailto:hello@fourhubdigital.com">hello@fourhubdigital.com</a>.</p></div></div></section></>;
}
