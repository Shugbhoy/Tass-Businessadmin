import { useState, useRef, useEffect } from "react";

const NAVY  = "#0D1B3E";
const TEAL  = "#1A9E8F";
const AMBER = "#F4A623";
const RUST  = "#C0392B";
const GREEN = "#1A6B3A";
const INDIGO= "#4338CA";
const GREY  = "#F0F4F8";
const WHITE = "#FFFFFF";
const MID   = "#64748B";

function TASSLogo({ size = "md", theme = "light" }) {
  const s = { sm:{the:9,main:18,sub:16,tag:9,rW:16,rH:1.5,gap:2}, md:{the:11,main:24,sub:22,tag:11,rW:22,rH:2,gap:3}, lg:{the:14,main:32,sub:29,tag:13,rW:28,rH:2,gap:4} }[size]||{the:11,main:24,sub:22,tag:11,rW:22,rH:2,gap:3};
  const navy=theme==="dark"?"#fff":NAVY, tag=theme==="dark"?"rgba(255,255,255,0.5)":"#6B7FA3", tagB=theme==="dark"?"rgba(255,255,255,0.75)":"#3D4F6B";
  return (
    <div style={{display:"inline-flex",flexDirection:"column",alignItems:"center",gap:s.gap,userSelect:"none"}}>
      <div style={{display:"flex",alignItems:"center",gap:7}}>
        <div style={{width:s.rW,height:s.rH,background:TEAL,borderRadius:99}}/><span style={{color:TEAL,fontSize:s.the,fontWeight:800,letterSpacing:"0.25em",textTransform:"uppercase",lineHeight:1}}>THE</span><div style={{width:s.rW,height:s.rH,background:TEAL,borderRadius:99}}/>
      </div>
      <div style={{color:navy,fontSize:s.main,fontWeight:900,letterSpacing:"-0.01em",textTransform:"uppercase",lineHeight:1,marginTop:-1}}>APPRENTICESHIP</div>
      <div style={{color:TEAL,fontSize:s.sub,fontWeight:900,letterSpacing:"-0.01em",textTransform:"uppercase",lineHeight:1,marginTop:-3}}>SUCCESS SYSTEM&#x2122;</div>
      <div style={{width:"70%",height:s.rH,background:TEAL,borderRadius:99}}/>
      <div style={{color:tag,fontSize:s.tag,letterSpacing:"0.16em",textTransform:"uppercase",fontWeight:400,marginTop:1}}>Stop Guessing.{" "}<strong style={{fontWeight:800,color:tagB}}>Start Securing.</strong></div>
    </div>
  );
}

const TABS = [
  {id:"home",      icon:"🏠", label:"Home"},
  {id:"sector",    icon:"💼", label:"Sector"},
  {id:"pathways",  icon:"📋", label:"Pathways"},
  {id:"digital",   icon:"💻", label:"Digital"},
  {id:"employers", icon:"🏢", label:"Employers"},
  {id:"cycles",    icon:"📅", label:"Cycles"},
  {id:"mjs",       icon:"🏛️",  label:"MyJobScot"},
  {id:"cv",        icon:"📄", label:"CV"},
  {id:"star",      icon:"⭐", label:"STAR"},
  {id:"interview", icon:"🎤", label:"Interview"},
  {id:"ready",     icon:"✅", label:"Am I Ready"},
  {id:"coach",     icon:"🤖", label:"AI Coach"},
];

function PageHeader({icon,title,subtitle}){
  return (
    <div style={{marginBottom:22}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
        <span style={{fontSize:22}}>{icon}</span>
        <h2 style={{color:NAVY,fontSize:20,fontWeight:900,margin:0,letterSpacing:"-0.02em"}}>{title}</h2>
      </div>
      <div style={{height:3,width:40,background:AMBER,borderRadius:2,marginBottom:8}}/>
      {subtitle&&<p style={{color:MID,fontSize:13,lineHeight:1.6,margin:0}}>{subtitle}</p>}
    </div>
  );
}
function Card({children,style={}}){return <div style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:12,padding:16,marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,0.04)",...style}}>{children}</div>;}
function InfoBox({text,type="tip"}){
  const s={tip:{bg:"#FFFBEB",border:AMBER,col:"#92400E"},info:{bg:"#EFF6FF",border:TEAL,col:"#1A5276"},success:{bg:"#F0FDF4",border:GREEN,col:"#14532D"},warning:{bg:"#FEF2F2",border:RUST,col:"#7F1D1D"},indigo:{bg:"#EEF2FF",border:INDIGO,col:"#312E81"}}[type]||{bg:"#FFFBEB",border:AMBER,col:"#92400E"};
  return <div style={{background:s.bg,borderLeft:`4px solid ${s.border}`,borderRadius:8,padding:"10px 13px",marginBottom:14}}><p style={{color:s.col,fontSize:13,lineHeight:1.65,margin:0}}>{text}</p></div>;
}
function Accordion({items,accent=TEAL}){
  const [open,setOpen]=useState(null);
  return <div>{items.map((item,i)=>(<div key={i} style={{background:WHITE,border:`1px solid ${open===i?accent:"#E2E8F0"}`,borderRadius:10,overflow:"hidden",marginBottom:8}}><button onClick={()=>setOpen(open===i?null:i)} style={{width:"100%",background:"none",border:"none",padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer",fontFamily:"inherit"}}><span style={{color:NAVY,fontWeight:700,fontSize:14,textAlign:"left"}}>{item.title}</span><span style={{color:accent,fontSize:18,flexShrink:0}}>{open===i?"−":"+"}</span></button>{open===i&&<div style={{padding:"0 15px 15px",borderTop:"1px solid #F0F4F8"}}><div style={{paddingTop:12}}>{typeof item.content==="string"?<p style={{color:"#444",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{item.content}</p>:item.content}</div></div>}</div>))}</div>;
}
function ExampleToggle({weak,strong,weakLabel="✗ Weak",strongLabel="✓ Strong"}){
  const [show,setShow]=useState(null);
  return (<div><div style={{display:"flex",gap:8,marginBottom:10}}><button onClick={()=>setShow(show==="weak"?null:"weak")} style={{flex:1,padding:"9px 8px",background:show==="weak"?RUST:WHITE,border:`2px solid ${RUST}`,color:show==="weak"?WHITE:RUST,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{show==="weak"?"Hide":weakLabel}</button><button onClick={()=>setShow(show==="strong"?null:"strong")} style={{flex:1,padding:"9px 8px",background:show==="strong"?GREEN:WHITE,border:`2px solid ${GREEN}`,color:show==="strong"?WHITE:GREEN,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{show==="strong"?"Hide":strongLabel}</button></div>{show==="weak"&&<div style={{background:"#FEF2F2",borderLeft:`3px solid ${RUST}`,borderRadius:8,padding:"12px 14px",marginBottom:8}}><p style={{color:RUST,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 6px"}}>Weak</p><p style={{color:"#7F1D1D",fontSize:13,lineHeight:1.7,margin:0,fontStyle:"italic",whiteSpace:"pre-line"}}>{weak}</p></div>}{show==="strong"&&<div style={{background:"#F0FDF4",borderLeft:`3px solid ${GREEN}`,borderRadius:8,padding:"12px 14px",marginBottom:8}}><p style={{color:GREEN,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 6px"}}>Strong</p><p style={{color:"#14532D",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{strong}</p></div>}</div>);
}
function NavTabBar({options,active,onSelect}){
  return <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>{options.map((opt,i)=>{const id=typeof opt==="object"?opt.id:opt,label=typeof opt==="object"?opt.label:opt,isActive=active===id;return <button key={i} onClick={()=>onSelect(id)} style={{background:isActive?NAVY:WHITE,color:isActive?WHITE:MID,border:`1px solid ${isActive?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"6px 12px",fontSize:11,fontWeight:isActive?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:0.3,whiteSpace:"nowrap"}}>{label}</button>; })}</div>;
}

function HomeModule({setTab}){
  const cards=[
    {id:"sector",icon:"💼",title:"Sector Overview",desc:"Why business admin opens every door in Scotland"},
    {id:"pathways",icon:"📋",title:"Sector Pathways",desc:"Public sector, financial services, NHS, legal, HR, marketing"},
    {id:"digital",icon:"💻",title:"Digital Skills",desc:"Microsoft 365, Excel, SharePoint, GDPR, CRM"},
    {id:"employers",icon:"🏢",title:"Scottish Employers",desc:"Scottish Government, NHS, RBS, abrdn, Registers and more"},
    {id:"cycles",icon:"📅",title:"Recruitment Cycles",desc:"Public sector January-March, financial services September-November"},
    {id:"mjs",icon:"🏛️",title:"MyJobScotland",desc:"The most important portal for business admin in Scotland"},
    {id:"cv",icon:"📄",title:"CV Builder",desc:"Three complete profiles with weak and strong examples"},
    {id:"star",icon:"⭐",title:"STAR Examples",desc:"Four admin-specific worked examples at three quality levels"},
    {id:"interview",icon:"🎤",title:"Interview Prep",desc:"Confidentiality, GDPR, priorities and digital skills questions"},
    {id:"ready",icon:"✅",title:"Am I Ready?",desc:"Honest self-assessment — precision and discretion matter most"},
    {id:"coach",icon:"🤖",title:"AI Coach",desc:"Mock interviews, CV feedback, supporting statement help"},
  ];
  return (
    <div>
      <div style={{background:`linear-gradient(135deg, ${NAVY} 0%, #1A3060 100%)`,borderRadius:14,padding:"32px 20px 20px",display:"flex",flexDirection:"column",alignItems:"center",gap:12,marginBottom:20}}>
        <TASSLogo size="lg" theme="dark"/>
        <a href="https://theapprenticeshipsuccesssystem.co.uk"
          style={{display:"flex",alignItems:"center",gap:6,textDecoration:"none",background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:99,padding:"5px 14px"}}>
          <span style={{fontSize:12}}>🏠</span>
          <span style={{color:"rgba(255,255,255,0.8)",fontSize:11,fontWeight:700,letterSpacing:"0.05em"}}>All Modules</span>
        </a>
      </div>
      <Card style={{borderLeft:`4px solid ${INDIGO}`,background:"#EEF2FF"}}>
        <p style={{color:"#312E81",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 4px"}}>Business Administration</p>
        <p style={{color:NAVY,fontSize:14,lineHeight:1.7,margin:0}}>Scotland's dedicated preparation module for Business Administration Modern Apprenticeships at SCQF Levels 5, 6 and 8. Covers all sector pathways, digital skills expectations, Scottish employers, MyJobScotland guidance and sector-specific STAR examples.</p>
      </Card>
      <Card style={{borderLeft:`4px solid ${TEAL}`,background:"#EFF6FF",marginBottom:20}}>
        <p style={{color:"#1A5276",fontWeight:700,fontSize:13,margin:"0 0 4px",textTransform:"uppercase",letterSpacing:0.5}}>Start here</p>
        <p style={{color:"#1A5276",fontSize:13,lineHeight:1.65,margin:0}}>Read <strong>Sector Overview</strong> first. Then <strong>Digital Skills</strong> — the section most candidates ignore and most employers test. <strong>MyJobScotland</strong> is essential for public sector roles.</p>
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
        {cards.map((c,i)=>(
          <button key={i} onClick={()=>setTab(c.id)} style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:12,padding:"14px 12px",textAlign:"left",cursor:"pointer",fontFamily:"inherit",boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}} onMouseEnter={e=>e.currentTarget.style.borderColor=AMBER} onMouseLeave={e=>e.currentTarget.style.borderColor="#E2E8F0"}>
            <div style={{fontSize:20,marginBottom:6}}>{c.icon}</div>
            <p style={{color:NAVY,fontWeight:700,fontSize:13,margin:"0 0 3px",lineHeight:1.3}}>{c.title}</p>
            <p style={{color:MID,fontSize:11,lineHeight:1.4,margin:0}}>{c.desc}</p>
          </button>
        ))}
      </div>
      <div style={{textAlign:"center",color:"#AAA",fontSize:11}}><strong style={{color:TEAL}}>The Apprenticeship Success System&#x2122;</strong> · tass.scot</div>
    </div>
  );
}

function SectorModule(){
  return (
    <div>
      <PageHeader icon="💼" title="Sector Overview" subtitle="Why business administration opens every door — Scotland's most versatile apprenticeship pathway."/>
      <Card style={{borderLeft:`4px solid ${INDIGO}`,background:"#EEF2FF"}}>
        <p style={{color:"#312E81",fontWeight:800,fontSize:14,margin:"0 0 6px"}}>Every organisation in Scotland needs business administration</p>
        <p style={{color:"#312E81",fontSize:13,lineHeight:1.7,margin:0}}>Unlike engineering or hospitality which serve specific industries, business administration skills are needed everywhere. From a GP surgery to a law firm, from the Scottish Government to a tech startup — you are not locking yourself into one industry. You are building a foundation that opens doors across every sector in Scotland.</p>
      </Card>
      <Accordion accent={INDIGO} items={[
        {title:"What business administration actually involves",content:"Business administration is the operational backbone of every organisation. The work varies by sector and level but typically includes:\n\nCommunication management — drafting emails, letters and reports; managing correspondence; taking and distributing minutes; maintaining professional communication channels.\n\nInformation and records management — maintaining accurate filing systems (digital and physical); updating databases; managing SharePoint or similar document management systems.\n\nDiary and scheduling — managing calendars; booking meetings and venues; coordinating complex schedules across multiple stakeholders.\n\nFinancial administration — processing invoices, purchase orders and expense claims; maintaining budgets; supporting accounts functions.\n\nProject and event support — coordinating logistics; managing action logs; tracking deliverables; liaising with suppliers and stakeholders.\n\nDigital systems — maintaining databases, CRM systems, intranets and shared platforms; producing reports and presentations using Microsoft 365."},
        {title:"SCQF levels — what each means in practice",content:"SCQF Level 5 (SVQ Level 2) — Entry level\nTypical roles: Administrator, Receptionist, Clerical Assistant, Data Entry Clerk\nDuration: typically 12 months\nSalary: £14,000-£18,000\n\nSCQF Level 6 (SVQ Level 3) — Intermediate\nTypical roles: Senior Administrator, Personal Assistant, Office Supervisor, Team Leader\nDuration: typically 18-24 months\nSalary: £18,000-£24,000\n\nSCQF Level 8 (Technical Apprenticeship) — Advanced\nTypical roles: Administration Manager, Office Manager, Executive Officer, Project Coordinator\nDuration: typically 24-36 months\nSalary: £22,000-£30,000\n\nCareer trajectory: Administrator (L5) then Senior Administrator (L6) then PA or Office Supervisor then Administration Manager (L8) then Operations Manager then Director of Operations. Many of Scotland's most senior business managers started as administrators."},
        {title:"Why business admin is underrated as a career choice",content:"Business administration is often chosen by candidates who cannot decide what else to do. This produces mediocre candidates that employers quickly identify.\n\nThe candidates who thrive genuinely enjoy: bringing order to complexity, communicating precisely in writing, supporting other people to do their work better, and building the systems that organisations run on.\n\nSome facts that change the picture:\n* A PA to a senior executive can earn £50,000-£70,000\n* An Executive Assistant at Scottish Government senior grades earns £40,000-£55,000\n* An experienced Office Manager in Edinburgh financial services can earn £35,000-£45,000\n\nThe candidates who succeed treat their administrative work as a craft — not a stepping stone to something else."},
        {title:"Honest challenges — what business admin actually demands",content:"Business administration is not a soft option. It demands specific qualities:\n\nPrecision — one typo in a board report, one digit wrong in a financial record. These matter. Precision is not optional.\n\nConfidentiality — administrators handle sensitive information constantly: personnel records, financial data, legal documents, board decisions. Absolute discretion is non-negotiable.\n\nOrganisational capacity — managing multiple deadlines, competing priorities, complex scheduling and the unexpected simultaneously, without dropping anything.\n\nProfessional communication — written and spoken. At every level, the standard of your communication reflects the standard of your organisation.\n\nPace and adaptability — priorities change. Urgencies arrive. The ability to reprioritise quickly and calmly without losing control of existing commitments is a daily requirement."},
      ]}/>
    </div>
  );
}

function PathwaysModule(){
  const pathways=[
    {id:"publicsector",icon:"🏛️",name:"Public Sector",desc:"The largest single employer of business administration apprentices in Scotland. Scottish Government, all 32 councils, NHS Scotland, Scottish Parliament — all recruit business administration apprentices. Structured, secure and with excellent pension provision.",roles:"Administrative Officer, Clerical Officer, Executive Support Officer, Policy Support Officer",employers:"Scottish Government, City of Edinburgh Council, Glasgow City Council, NHS Scotland, Registers of Scotland, Revenue Scotland",digital:"Microsoft 365 essential, SharePoint, Teams, various case management systems",day:["8:30 — Morning emails: triage inbox, prioritise urgent items, flag for manager.","9:00 — Prepare briefing pack for afternoon meeting.","11:00 — Update action log from yesterday's team meeting, distribute to attendees.","13:30 — Handle enquiries from members of public within service standards.","15:00 — Draft correspondence for manager's signature, proofread carefully.","16:30 — Update case management system, prepare handover note."]},
    {id:"financial",icon:"💰",name:"Financial Services",desc:"Edinburgh is the UK's second largest financial centre. Royal Bank of Scotland, abrdn, Baillie Gifford, Scottish Widows all employ large administrative functions. Better paid than public sector, faster-paced.",roles:"Business Administrator, Fund Administrator, Client Services Administrator, Operations Administrator",employers:"Royal Bank of Scotland, abrdn, Baillie Gifford, Scottish Friendly, Scottish Widows, FNZ, Nucleus Financial",digital:"Microsoft 365, specialist financial systems, CRM systems, strong Excel essential",day:["8:00 — Review overnight system alerts or client communications.","8:30 — Process client account administration requests accurately.","10:30 — Prepare client reporting pack — Excel data manipulation.","13:00 — Team meeting, take minutes accurately.","14:30 — Compliance task: review documentation for regulatory completeness.","16:00 — End of day reconciliation."]},
    {id:"nhs",icon:"🏥",name:"NHS Administration",desc:"NHS Scotland employs approximately 160,000 people. A significant proportion are in administrative and clerical roles — patient administration, medical secretary work, health records, outpatient booking across all 14 health boards.",roles:"Administrative Assistant, Medical Secretary, Patient Services Administrator, Health Records Clerk",employers:"NHS Greater Glasgow and Clyde, NHS Lothian, NHS Grampian, NHS Tayside, NHS Lanarkshire, NHS Highland",digital:"Microsoft 365, NHS clinical systems (TRAK, Emis, Vision), document scanning systems",day:["8:00 — Review patient appointment list for the day.","8:30 — Outpatient booking: process new referrals, book appointments within waiting time targets.","10:00 — Handle patient enquiries professionally and compassionately.","13:00 — Transcribe consultant's clinical letters from dictation. Accuracy is critical.","15:00 — Health records: ensure records are filed correctly and complete.","16:30 — Prepare tomorrow's clinics."]},
    {id:"legal",icon:"⚖️",name:"Legal Administration",desc:"Solicitors and legal executives require specialist administrative support. Legal admin is more regulated and more confidential — errors have direct legal consequences. Edinburgh and Glasgow are Scotland's main legal centres.",roles:"Legal Secretary, Legal Administrator, Court Administrator, Paralegal Support",employers:"Burness Paull, Brodies LLP, Shepherd and Wedderburn, Pinsent Masons, CMS, Sheriff Courts",digital:"Microsoft 365, specialist legal practice management software, court filing systems",day:["8:45 — Check court diary: any filings due today?","9:00 — Prepare court documents — exact formatting matters.","10:30 — Client correspondence: draft letters under solicitor's direction.","13:00 — File management: update matter files with latest correspondence.","14:30 — Time recording: ensure all billable time recorded accurately.","16:30 — Confirm all court filings due today have been submitted."]},
    {id:"hr",icon:"👥",name:"HR Administration",desc:"Human Resources administration handles recruitment processing, contract management, payroll data, absence recording and employee records. Every large Scottish employer has an HR function requiring administrative support.",roles:"HR Administrator, HR Assistant, Recruitment Coordinator, Payroll Administrator",employers:"Every large Scottish employer — Scottish Government HR, NHS Scotland HR, RBS HR, Arnold Clark HR",digital:"Microsoft 365, HRIS systems (SAP HR, Oracle HCM, iTrent), payroll software, ATS systems",day:["9:00 — New starter administration: prepare contracts, set up IT access.","10:00 — Recruitment support: shortlist CVs against person specification.","11:30 — Payroll data: process starters, leavers and changes accurately.","14:00 — Absence management: update absence records.","15:30 — Training coordination: confirm bookings, send joining instructions.","16:30 — Respond to routine HR policy enquiries."]},
  ];
  const [active,setActive]=useState("publicsector");
  const p=pathways.find(x=>x.id===active)||pathways[0];
  return (
    <div>
      <PageHeader icon="📋" title="Sector Pathways" subtitle="Business admin looks different in every sector — select yours to understand the work, employers and digital systems."/>
      <InfoBox text="The sector you choose matters as much as the level. NHS admin, financial services and legal admin are very different environments with different systems, cultures and career ceilings." type="info"/>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
        {pathways.map(pw=>(<button key={pw.id} onClick={()=>setActive(pw.id)} style={{background:active===pw.id?NAVY:WHITE,color:active===pw.id?WHITE:MID,border:`1px solid ${active===pw.id?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"6px 10px",fontSize:10,fontWeight:active===pw.id?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{pw.icon} {pw.name.split(" ")[0]}</button>))}
      </div>
      <Card>
        <p style={{color:INDIGO,fontWeight:800,fontSize:15,margin:"0 0 6px"}}>{p.icon} {p.name}</p>
        <p style={{color:"#444",fontSize:13,lineHeight:1.65,margin:"0 0 12px"}}>{p.desc}</p>
        {[["Typical roles",p.roles],["Key employers",p.employers],["Digital systems",p.digital]].map(([label,val],i)=>(<div key={i} style={{display:"flex",gap:12,padding:"9px 0",borderBottom:"1px solid #F0F4F8"}}><span style={{color:MID,fontSize:11,fontWeight:700,textTransform:"uppercase",minWidth:110,flexShrink:0}}>{label}</span><span style={{color:NAVY,fontSize:13,lineHeight:1.5}}>{val}</span></div>))}
        <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",margin:"12px 0 8px"}}>Day in the life</p>
        {p.day.map((item,i)=>(<div key={i} style={{display:"flex",gap:10,marginBottom:7,alignItems:"flex-start"}}><div style={{width:5,height:5,background:INDIGO,borderRadius:99,flexShrink:0,marginTop:5}}/><p style={{color:"#444",fontSize:13,lineHeight:1.55,margin:0}}>{item}</p></div>))}
      </Card>
    </div>
  );
}

function DigitalModule(){
  const [cat,setCat]=useState("m365");
  const categories={
    m365:{label:"Microsoft 365",icon:"📧",items:[
      {q:"What Microsoft 365 skills does a business admin apprentice need?",a:"Microsoft 365 is the cloud-based productivity suite used by the majority of Scottish employers. Every business administration apprentice is expected to use it from day one.\n\nOutlook: professional email management, calendar, meeting requests, folder organisation, rules for automatic sorting.\n\nWord: document formatting using styles, headers and footers, table of contents, mail merge, track changes and comments. Formal reports and agenda documents to a professional standard.\n\nExcel (by level):\nBasic (Level 5): SUM, AVERAGE, COUNT, sort and filter, basic charts, cell formatting.\nIntermediate (Level 6 / financial services / NHS): VLOOKUP or XLOOKUP, IF functions, PivotTables and PivotCharts, conditional formatting, data validation.\nAdvanced roles: SUMIF, COUNTIF, INDEX/MATCH, Power Query.\n\nTeams: meetings, channel management, file sharing, Teams administration.\n\nSharePoint: document libraries, folder structures, permissions, version history, page editing.\n\nFree learning: Microsoft Learn (learn.microsoft.com) has free training from beginner to advanced across all applications.",why:"Microsoft 365 is not optional knowledge — it is the environment in which the work happens. Demonstrating specific competence (naming Excel functions, explaining SharePoint permissions) is far more impressive than claiming general proficiency."},
      {q:"What is SharePoint and how is it used in business administration?",a:"SharePoint is Microsoft's document management and intranet platform — the digital filing system of most large organisations.\n\nWhat SharePoint does:\n* Document libraries — organised storage for all team and organisational documents\n* Version control — tracks every change to a document and who made it\n* Access permissions — controls who can view, edit or manage documents\n* Intranet pages — internal news, policies, team pages\n* Integration with Teams — Teams channels are backed by SharePoint libraries\n\nIn practice as a business admin apprentice you will:\n* Navigate SharePoint to find documents and templates\n* Upload and organise documents correctly in the right library and folder structure\n* Manage permissions when setting up team sites\n* Create and update intranet pages\n* Use version history to track document changes\n\nSharePoint knowledge is increasingly expected at Level 6 and above and is explicitly mentioned in Scottish Government, NHS and large corporate job descriptions.",why:"Many candidates claim Microsoft 365 skills but cannot explain what SharePoint does. Demonstrating genuine SharePoint knowledge signals you have researched modern office environments."},
    ]},
    gdpr:{label:"GDPR",icon:"🔒",items:[
      {q:"What is UK GDPR and what are the six principles?",a:"UK GDPR (General Data Protection Regulation) governs how organisations collect, store, use and share personal data. It is enforced by the Information Commissioner's Office (ICO).\n\nThe six principles of UK GDPR — personal data must be:\n1. Processed lawfully, fairly and transparently\n2. Collected for specified, explicit and legitimate purposes\n3. Limited to what is necessary (data minimisation)\n4. Accurate and kept up to date\n5. Retained no longer than necessary\n6. Processed securely\n\nPractical implications for administrators:\n* Do not share personal data with people who do not have a legitimate need\n* Store personal data securely — password-protected files, locked cabinets\n* Do not send personal data by unencrypted email unless authorised\n* Report data breaches immediately to your manager or Data Protection Officer\n* Subject Access Requests (individuals requesting their own data) must be handled within one month\n* Data breaches that meet the threshold must be reported to the ICO within 72 hours\n\nPenalty for GDPR breaches: up to £17.5 million or 4% of annual global turnover.",why:"GDPR knowledge is tested in virtually every business administration interview in public sector and financial services. The six principles and practical implications — not just knowing GDPR exists — is what impresses interviewers."},
      {q:"What do you do if you accidentally send a confidential document to the wrong person?",a:"Act immediately and honestly — not try to manage it quietly.\n\n1. Contact the recipient right away — ask them not to open the document or to delete it if already opened. Explain it was sent in error.\n\n2. Report to your manager and the Data Protection Officer the same day. Under UK GDPR a data breach must be assessed immediately. If it meets the threshold, it must be reported to the ICO within 72 hours. That assessment cannot happen if the breach is not reported.\n\n3. Document exactly what happened — when, what data was involved, what steps were taken — for the incident report.\n\nAttempting to cover up a data breach is significantly worse than the breach itself — both in terms of penalty and loss of trust. Organisations depend on administrators to be honest about errors precisely because undisclosed breaches can have severe consequences.",why:"This scenario is tested directly in public sector and financial services interviews. Demonstrating that you would report rather than cover up — and that you know the 72-hour ICO reporting requirement — shows genuine GDPR knowledge and professional integrity."},
    ]},
    writing:{label:"Professional Writing",icon:"✍️",items:[
      {q:"What makes a professional email and what are the most common mistakes?",a:"A professional email has specific standards in a business administration context:\n\nSubject line: descriptive and actionable. 'Meeting request — Q3 Budget Review, 15 March' not 'Quick question'.\n\nOpening: appropriate greeting. 'Dear Ms MacIntosh' for formal first contact. 'Hi Sarah' for established internal colleagues.\n\nStructure: one topic per email where possible. State the purpose in the first sentence. Use short paragraphs. Use numbered lists for multiple action points.\n\nTone: professional but not stiff. Read it back before sending — would you be comfortable if it was forwarded to a senior manager?\n\nClose: 'Kind regards' for most professional emails. 'Yours sincerely' for very formal correspondence. Never 'Cheers' in professional communication.\n\nSignature: full name, job title, organisation, phone number.\n\nMost common mistakes:\n* Uninformative subject lines\n* Casual language in formal contexts ('Hiya', 'Just wanted to check')\n* Walls of text with no structure\n* Reply-all when only one person needs to see it\n* Sending before proofreading",why:"Email communication is directly assessed in many business admin interviews and selection processes. Many employers ask candidates to draft a sample email as part of selection. Demonstrating awareness of professional email standards shows genuine preparation."},
    ]},
  };
  const cat_data=categories[cat];
  const [open,setOpen]=useState(null);
  return (
    <div>
      <PageHeader icon="💻" title="Digital Skills" subtitle="Microsoft 365, Excel, SharePoint, GDPR — what employers actually expect from business admin apprentices."/>
      <InfoBox text="The most common gap between what candidates claim and what employers find is digital skills. Specific knowledge of Excel functions, SharePoint and GDPR impresses. Vague claims of Microsoft Office proficiency do not." type="warning"/>
      <NavTabBar options={Object.entries(categories).map(([k,v])=>({id:k,label:v.icon+" "+v.label}))} active={cat} onSelect={(id)=>{setCat(id);setOpen(null);}}/>
      <div>{cat_data.items.map((item,i)=>(
        <div key={i} style={{background:WHITE,border:`1px solid ${open===i?INDIGO:"#E2E8F0"}`,borderRadius:12,overflow:"hidden",marginBottom:10}}>
          <button onClick={()=>setOpen(open===i?null:i)} style={{width:"100%",background:"none",border:"none",padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"flex-start",cursor:"pointer",fontFamily:"inherit",gap:12}}><span style={{color:NAVY,fontWeight:700,fontSize:14,textAlign:"left",lineHeight:1.4}}>{item.q}</span><span style={{color:INDIGO,fontSize:18,flexShrink:0}}>{open===i?"−":"+"}</span></button>
          {open===i&&(<div style={{padding:"0 15px 15px",borderTop:"1px solid #F0F4F8"}}><div style={{background:"#EEF2FF",borderLeft:`3px solid ${INDIGO}`,borderRadius:8,padding:"11px 13px",margin:"12px 0 10px"}}><p style={{color:"#312E81",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{item.a}</p></div><div style={{background:"#FFFBEB",borderLeft:`3px solid ${AMBER}`,borderRadius:8,padding:"9px 12px"}}><p style={{color:"#92400E",fontSize:12,lineHeight:1.6,margin:0}}>💡 <strong>Why this matters:</strong> {item.why}</p></div></div>)}
        </div>
      ))}</div>
    </div>
  );
}

function EmployersModule(){
  const employers=[
    {id:"scotgov",name:"Scottish Government",icon:"🏛️",sector:"Public Sector",location:"Edinburgh",desc:"One of Scotland's largest employers with approximately 6,000 civil servants. Business administration apprenticeships across multiple directorates. One of the most structured MA programmes in Scotland with excellent pension and career progression.",apprenticeships:"Business Administration SCQF Level 5, 6 and 8 across all directorates",why:"Exceptional structured training, strong progression pathways and one of the best public sector pensions. Working at the heart of Scottish governance gives administrators exposure to policy and ministerial support.",apply:"jobs.gov.scot — Civil Service Jobs portal. Recruitment typically January-March for autumn starts."},
    {id:"councils",name:"Scottish Councils",icon:"🏢",sector:"Local Government",location:"All 32 Scottish councils",desc:"Every Scottish council employs business administration apprentices. City of Edinburgh, Glasgow, Fife, Aberdeenshire and Highland Council are among the largest recruiters. Council admin covers housing, planning, social care, finance and more.",apprenticeships:"Business Administration SCQF Level 5 and 6 — via MyJobScotland",why:"Excellent job security, Local Government pension, generous annual leave and genuine public service purpose. Variety of council business means broad exposure.",apply:"MyJobScotland.gov.uk — set alerts for business administration apprentice. Recruitment typically February-April for August starts."},
    {id:"nhs",name:"NHS Scotland",icon:"🏥",sector:"Health",location:"All 14 NHS health boards",desc:"NHS Scotland employs approximately 160,000 people. NHS Greater Glasgow and Clyde, NHS Lothian, NHS Grampian and NHS Tayside all run regular business administration apprenticeship intakes covering medical secretary, patient services and management support pathways.",apprenticeships:"Business Administration SCQF Level 5 and 6 — medical secretary, patient services, management support",why:"Secure, purposeful and well-supported. The knowledge your administrative work directly supports patient care gives NHS admin meaning that commercial roles sometimes lack.",apply:"jobs.scot.nhs.uk and MyJobScotland. Recruitment year-round with peaks in January-March."},
    {id:"rbs",name:"NatWest Group (Royal Bank of Scotland)",icon:"🏦",sector:"Financial Services",location:"Edinburgh Gogarburn HQ, throughout Scotland",desc:"Royal Bank of Scotland (now part of NatWest Group) has its headquarters and major operations in Scotland. Thousands of administrative and operational support roles across retail banking, commercial banking and support functions.",apprenticeships:"Business Administration SCQF Level 5 and 6 — operations, customer services, branch administration",why:"Financial services salaries are generally higher than public sector equivalents. NatWest Group's scale provides significant internal career mobility and exposure to financial regulation.",apply:"jobs.natwestgroup.com — structured early careers programme with apprenticeship intake typically October-January."},
    {id:"abrdn",name:"abrdn (Standard Life Aberdeen)",icon:"📈",sector:"Asset Management",location:"Edinburgh George Street HQ",desc:"abrdn is one of the world's largest active asset managers, headquartered in Edinburgh. Operations, client services, fund administration and corporate functions all employ business administrators. Edinburgh's financial district is dominated by asset managers.",apprenticeships:"Business Administration SCQF Level 6 and 8 — fund operations, client services, corporate support",why:"Asset management is among the best-paid financial services sectors. Edinburgh's concentration of fund managers means excellent career mobility once qualified.",apply:"abrdn.com/careers — recruitment typically September-November. Also Baillie Gifford (bailliegifford.com/careers)."},
    {id:"registers",name:"Registers of Scotland",icon:"📜",sector:"Public Sector",location:"Edinburgh and Glasgow",desc:"Registers of Scotland is a public body maintaining Scotland's land and property registers. It employs a significant administrative workforce processing property registrations, title deeds and related legal documentation. Stable public sector employer.",apprenticeships:"Business Administration SCQF Level 5 and 6 — registration processing, customer services, legal documentation",why:"Unusual combination of public sector security with exposure to legal and property documentation. Good training programme, reasonable hours and excellent job security.",apply:"ros.gov.uk/about/working-with-us — also advertised on Civil Service Jobs and MyJobScotland."},
    {id:"revenue",name:"Revenue Scotland",icon:"💷",sector:"Tax and Revenue",location:"Edinburgh",desc:"Revenue Scotland is Scotland's tax authority — responsible for Land and Buildings Transaction Tax and Scottish Landfill Tax. A smaller professional organisation of approximately 150 staff where individual contribution is highly visible.",apprenticeships:"Business Administration SCQF Level 5 and 6 — tax processing, correspondence, data management",why:"Working at Scotland's tax authority provides unique exposure to Scottish fiscal policy in a small professional organisation. Excellent training and development in a distinctive environment.",apply:"revenue.scot/about/contact-us/jobs — also advertised on Civil Service Jobs."},
  ];
  const [active,setActive]=useState("scotgov");
  const e=employers.find(x=>x.id===active)||employers[0];
  return (
    <div>
      <PageHeader icon="🏢" title="Scottish Employers" subtitle="The major business administration employers in Scotland — who they are, what they offer and how to apply."/>
      <InfoBox text="Research your target employer before applying. Knowing the organisation's purpose and something specific about their admin function immediately differentiates your application." type="tip"/>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>{employers.map(em=>(<button key={em.id} onClick={()=>setActive(em.id)} style={{background:active===em.id?NAVY:WHITE,color:active===em.id?WHITE:MID,border:`1px solid ${active===em.id?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"6px 10px",fontSize:10,fontWeight:active===em.id?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{em.icon} {em.name.split(" ")[0].split("(")[0]}</button>))}</div>
      <Card>
        <p style={{color:INDIGO,fontWeight:800,fontSize:15,margin:"0 0 4px"}}>{e.icon} {e.name}</p>
        <p style={{color:MID,fontSize:12,margin:"0 0 10px"}}>{e.sector} · {e.location}</p>
        <p style={{color:"#444",fontSize:13,lineHeight:1.65,margin:"0 0 14px"}}>{e.desc}</p>
        {[["Apprenticeships",e.apprenticeships],["Why apply here",e.why],["How to apply",e.apply]].map(([label,val],i)=>(<div key={i} style={{display:"flex",gap:12,padding:"9px 0",borderBottom:i<2?"1px solid #F0F4F8":"none"}}><span style={{color:MID,fontSize:11,fontWeight:700,textTransform:"uppercase",minWidth:110,flexShrink:0}}>{label}</span><span style={{color:NAVY,fontSize:13,lineHeight:1.5}}>{val}</span></div>))}
      </Card>
    </div>
  );
}

function CyclesModule(){
  return (
    <div>
      <PageHeader icon="📅" title="Recruitment Cycles" subtitle="When Scottish business administration employers hire — most candidates apply too late."/>
      <InfoBox text="The best public sector business admin places are filled months before the start date. Prepare in autumn for the following year." type="warning"/>
      <Accordion accent={INDIGO} items={[
        {title:"The recruitment calendar — sector by sector",content:"Public sector (Scottish Government, councils, NHS, agencies):\nApplications open: January-March for August/September starts\nPeak hiring: February-April\nNHS secondary intake: September-October for January starts\nScottish Government also recruits September-November for January starts\nBest time to apply: January and February. By April most public sector admin places are filled.\n\nFinancial services (banks, asset managers, insurers):\nApplications open: September-November for January/February starts\nPeak hiring: October-December\nBest time to apply: September and October.\n\nLegal sector:\nNo fixed intake — vacancies arise when needed\nRecruitment year-round\nMany legal admin roles filled through speculative applications\nBest approach: speculative application in September and January\n\nThe key principle: set up job alerts in August or September. Do not wait for a vacancy to appear before starting your research and preparation."},
        {title:"Company research — what employers are really assessing",content:"Before applying to any organisation, answer in full sentences:\n\n* What does this organisation actually do?\n* Who are their customers or stakeholders?\n* What does their administrative function support?\n* What are their stated values and do any connect to your experience?\n* What do I know about them that I could not say about a competitor?\n\nFor public sector specifically:\n* Scottish Government — which directorate and what does it do?\n* Councils — which services does the council deliver?\n* NHS — which health board and which function?\n\nUsing your personal network:\nDo you know anyone who works in administration? A parent, relative, neighbour or former teacher? A 10-minute conversation with someone in the industry gives you insights no website can provide. Ask: What do employers really look for? What mistakes do applicants make?"},
        {title:"Speculative applications — how and when",content:"Many business administration roles — especially in law firms, financial services and smaller organisations — are never formally advertised.\n\nHow to make a speculative application:\n1. Identify a specific organisation — not a category but a named business\n2. Find the right contact — Office Manager, Practice Manager, HR Manager\n3. Write a short targeted covering letter — mention the organisation by name and why you specifically want to work there\n4. Email with your CV\n5. Follow up by phone 5-7 days later\n\nTiming:\n* September — for January starts across all sectors\n* January — for summer starts, particularly public sector\n* Any time for legal firms and smaller private sector employers"},
      ]}/>
    </div>
  );
}

function MJSModule(){
  const [section,setSection]=useState("overview");
  const sections={
    overview:{label:"Overview",content:"MyJobScotland is the primary recruitment portal for all 32 Scottish councils, the Scottish Government, NHS Scotland, Police Scotland and dozens of other public sector organisations.\n\nFor business administration apprenticeships, MyJobScotland is the single most important portal in Scotland.\n\nKey employers advertising on MyJobScotland:\n* All 32 Scottish councils\n* All 14 NHS health boards\n* Scottish Government (also on Civil Service Jobs)\n* Police Scotland, Scottish Fire and Rescue\n* Scottish Parliament\n* National Records of Scotland, Registers of Scotland, Revenue Scotland\n* Historic Environment Scotland, NatureScot\n* Scottish Enterprise, Highlands and Islands Enterprise\n\nSetting up alerts: Create a free account at myjobscotland.gov.uk. Set alerts for 'business administration', 'modern apprenticeship', 'administrative apprentice'. Set notification to immediate — not weekly — because good roles fill quickly.",tip:"MyJobScotland roles are often undersubscribed because candidates assume public sector is less interesting. A well-prepared candidate with a strong supporting statement has a genuinely strong chance."},
    statement:{label:"Supporting Statement",content:"For public sector business administration applications via MyJobScotland, the supporting statement is the most important element. It is scored against the person specification — every Essential criterion is a potential mark.\n\nHow to write it:\n1. Print the person specification and highlight every Essential criterion\n2. For each criterion, write one paragraph using STAR\n3. Use the exact language from the person specification\n4. Address criteria in order\n5. Keep to 600-800 words maximum\n\nCommon Essential criteria in public sector business administration:\n* Ability to organise and prioritise a varied workload\n* Excellent written and verbal communication skills\n* Proficiency in Microsoft Office applications\n* Ability to handle confidential information with discretion\n* Ability to work accurately and with attention to detail\n* Experience of working as part of a team\n\nFor 'proficiency in Microsoft Office': be specific. Name applications and describe what you can do. 'Proficient in Word, Excel (including VLOOKUP and PivotTables), Outlook and Teams' is far stronger than 'Good knowledge of Microsoft Office'.\n\nFor 'handle confidential information': give a specific example — any context where you were trusted with sensitive information and maintained discretion.",tip:"The supporting statement for public sector admin is a scored exam. Address every Essential criterion with a specific example. Generic statements score zero."},
  };
  const s=sections[section];
  return (
    <div>
      <PageHeader icon="🏛️" title="MyJobScotland Guide" subtitle="The most important portal for business administration in Scotland — how to find roles and win them."/>
      <NavTabBar options={Object.entries(sections).map(([k,v])=>({id:k,label:v.label}))} active={section} onSelect={setSection}/>
      <Card>
        <p style={{color:TEAL,fontWeight:700,fontSize:13,margin:"0 0 10px",textTransform:"uppercase"}}>{s.label}</p>
        <p style={{color:"#444",fontSize:13,lineHeight:1.75,margin:"0 0 14px",whiteSpace:"pre-line"}}>{s.content}</p>
        <div style={{background:"#FFFBEB",borderLeft:`3px solid ${AMBER}`,borderRadius:8,padding:"9px 12px"}}><p style={{color:"#92400E",fontSize:13,lineHeight:1.6,margin:0}}>💡 {s.tip}</p></div>
      </Card>
      {section==="statement"&&(
        <>
          <p style={{color:NAVY,fontWeight:800,fontSize:12,textTransform:"uppercase",letterSpacing:0.5,margin:"16px 0 10px"}}>Supporting statement — weak vs strong</p>
          <ExampleToggle
            weak="I am applying for this business administration apprenticeship because I am organised and I enjoy office work. I have good communication skills and I am good with computers. I am hardworking and I learn quickly."
            strong="I am applying for the Business Administration Apprenticeship with City of Edinburgh Council because I want to develop professional administrative skills within an organisation that delivers essential services to Edinburgh's citizens.\n\nIn response to the Essential criterion 'ability to organise and prioritise a varied workload', I draw on my experience as secretary of Riverside Academy's student council for two years. I managed agendas and papers for 8 formal meetings per year, distributing in advance to 12 members, taking accurate minutes and following up on action points. On several occasions I managed competing priorities simultaneously — preparing meeting papers while coordinating a school event — by mapping all deadlines on a shared calendar and communicating proactively when timescales were tight.\n\nIn response to the criterion 'proficiency in Microsoft Office applications', I am confident in Word (including styles, mail merge and table of contents), Excel (including VLOOKUP, PivotTables and conditional formatting — self-taught via Microsoft Learn), Outlook and Teams. I also used SharePoint to manage shared documents for the student council including setting permissions and organising document libraries.\n\nIn response to the criterion 'ability to handle confidential information with discretion', I have maintained confidentiality in my role as a peer mentor at school — specifically chosen for this role because teachers trusted my discretion with sensitive student information."
            weakLabel="Weak statement"
            strongLabel="Strong statement"
          />
        </>
      )}
    </div>
  );
}

function CVModule(){
  const [cohort,setCohort]=useState("school");
  const cvs={
    school:{label:"School Leaver (16-18)",
      profile:{
        weak:"I am 17 and I am applying for a business administration apprenticeship. I am organised and I enjoy working in an office environment. I have good communication skills and I am good with computers. I am a hard worker.",
        strong:"Organised and detail-oriented 17-year-old with two years of demonstrable administrative experience as secretary of Riverside Academy's student council — managing agendas, distributing papers, taking minutes and following up on actions for 8 meetings per year. Proficient in Microsoft Word, Excel (including PivotTables and VLOOKUP, self-taught via Microsoft Learn), Outlook, Teams and SharePoint. National 5 Administration and IT (A), English (A) and Mathematics (B). Seeking a Business Administration Apprenticeship with City of Edinburgh Council — specifically attracted to the council's commitment to apprenticeship development and the breadth of administrative work across its services."},
      experience:{
        weak:"I was secretary of the school student council. I also have a Saturday job at a cafe. I am good at using computers and I have used Microsoft Office for school work.",
        strong:"Secretary, Riverside Academy Student Council (Sept 2022-June 2024)\n* Managed agendas and papers for 8 formal council meetings per year, distributing in advance to 12 members\n* Took accurate minutes at every meeting, circulating draft within 24 hours for approval before final distribution\n* Maintained action log and followed up on outstanding items between meetings\n* Coordinated the annual school fundraising event — managed RSVPs, logistics and communications for 150-person event\n* Introduced a Microsoft Teams channel for the council, migrating all documents from email to structured SharePoint folders\n\nCafe Assistant, Costa Coffee (Sept 2023-present)\n* Handled card payments accurately and resolved minor customer service issues\n* Responsible for daily stock count and reporting discrepancies to the shift manager\n* Received three consecutive positive mystery shopper evaluations for customer service"}},
    college:{label:"College Leaver / HNC",
      profile:{
        weak:"I have completed my HNC in Business Administration and I am looking for an apprenticeship to develop my skills further in a professional environment. I have a strong academic foundation and I am ready to start work.",
        strong:"HNC Business Administration graduate (Distinction, Edinburgh College, 2024) seeking a Business Administration Modern Apprenticeship to apply academic knowledge in a professional setting. Achieved Distinction in Business Communication and Information Management modules. Eight-week placement at Scottish Enterprise (spring 2024) — supporting the communications team with stakeholder correspondence, SharePoint administration and event coordination. Advanced Microsoft 365 skills including Excel (PivotTables, VLOOKUP, conditional formatting), SharePoint (document libraries, permissions, page editing) and Teams administration. Completed GDPR awareness e-learning during placement induction. Targeting a Level 6 or 8 apprenticeship with Scottish Government — the policy environment and range of administrative work aligns directly with my HNC specialism."},
      experience:{
        weak:"I did a work placement at Scottish Enterprise as part of my HNC. I helped the communications team with various tasks and received positive feedback.",
        strong:"Work Placement, Scottish Enterprise — Communications Team (8 weeks, March-May 2024)\n* Drafted and formatted stakeholder correspondence for review by the Communications Manager — 15 letters sent in final form with no substantive amendments required\n* Administered SharePoint document library: organised 200+ documents into a structured folder hierarchy, set permissions for 6 user groups\n* Coordinated logistics for a stakeholder event attended by 45 guests — venue booking, catering, name badges, attendee communications\n* Took minutes at two formal steering group meetings — circulated drafts within 24 hours, both approved without amendment\n* Placement evaluation: 'Exceptional attention to detail and professional communication. Would strongly recommend for employment.'"}},
    changer:{label:"Career Changer (25+)",
      profile:{
        weak:"I have been working in retail for 6 years but I want to move into business administration because I have transferable skills and I am looking for a more office-based career.",
        strong:"Retail team leader with 7 years of operational and administrative experience at John Lewis Edinburgh, now seeking a Business Administration Modern Apprenticeship to formalise transferable skills and transition into a professional administrative career. Managed a team of 8 staff, maintained departmental rotas, processed supplier invoices, handled customer escalations and produced weekly performance reports using Excel PivotTables. National 5 English (B) and Mathematics (C) completed by evening study (2023). Completed GDPR Foundation Certificate (IAPP, online, 2024). Specifically targeting NHS Lothian administration — motivated by the purposeful nature of NHS administrative work and the health board's commitment to developing administrative apprentices through a structured programme."},
      experience:{
        weak:"I have worked in retail management for 7 years. I have experience managing staff, dealing with customers, and doing administrative tasks like rotas and reports. I have good computer skills.",
        strong:"Team Leader — Home and Technology, John Lewis Edinburgh (Mar 2017-present)\n* Managed operational rota for 8 staff members — weekly planning, holiday cover, shift adjustments communicated 2 weeks in advance\n* Processed supplier invoices weekly using internal procurement system — 100% accuracy rate over 3 years of monthly audits\n* Produced weekly departmental performance report in Excel using PivotTable summary distributed to management every Monday by 9am\n* Managed customer escalations — resolved 94% without further escalation to management in 2023\n* Coordinated staff training schedule for 3 product launches — booked venues, confirmed attendance, prepared briefing materials\n\nSelf-Directed Development (2023-2024)\n* National 5 English (B) and Mathematics (C) — evening study, SQA examinations June 2023\n* GDPR Foundation Certificate (IAPP, online, 2024)\n* Microsoft Excel — completed Microsoft Learn Excel Associate certification modules"}}
  };
  const c=cvs[cohort];
  return (
    <div>
      <PageHeader icon="📄" title="CV Builder" subtitle="Three complete profiles with weak and strong examples — school leaver, college leaver and career changer."/>
      <InfoBox text="Be specific about Microsoft 365 skills. 'Good knowledge of Microsoft Office' impresses no one. 'Proficient in Excel including PivotTables, VLOOKUP and conditional formatting' does." type="tip"/>
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        {Object.entries(cvs).map(([k,v])=>(<button key={k} onClick={()=>setCohort(k)} style={{background:cohort===k?NAVY:WHITE,color:cohort===k?WHITE:MID,border:`1px solid ${cohort===k?NAVY:"#E2E8F0"}`,borderRadius:10,padding:"10px 14px",cursor:"pointer",fontFamily:"inherit",flex:1,fontWeight:700,fontSize:12}}>{v.label.split(" (")[0]}</button>))}
      </div>
      <p style={{color:NAVY,fontWeight:700,fontSize:13,margin:"0 0 10px",textTransform:"uppercase",letterSpacing:0.5}}>Personal Profile</p>
      <ExampleToggle weak={c.profile.weak} strong={c.profile.strong} weakLabel="Weak profile" strongLabel="Strong profile"/>
      <p style={{color:NAVY,fontWeight:700,fontSize:13,margin:"16px 0 10px",textTransform:"uppercase",letterSpacing:0.5}}>Experience</p>
      <ExampleToggle weak={c.experience.weak} strong={c.experience.strong} weakLabel="Weak experience" strongLabel="Strong experience"/>
      <Card style={{marginTop:8}}>
        <p style={{color:TEAL,fontWeight:700,fontSize:12,margin:"0 0 10px",textTransform:"uppercase"}}>Business admin CV checklist</p>
        {["Specific employer named in personal profile","Specific Microsoft 365 skills listed by name including Excel functions","GDPR awareness mentioned if completed any training","Any minute-taking or meeting support experience included","Evidence of organising things — events, rotas, schedules, processes","Evidence of handling confidential or sensitive information","Every experience bullet starts with an action verb","At least one bullet quantifies an outcome","CV saved as PDF — Firstname_Lastname_CV.pdf"].map((item,i)=>(<div key={i} style={{display:"flex",gap:10,marginBottom:7,alignItems:"flex-start"}}><div style={{width:18,height:18,border:`2px solid ${TEAL}`,borderRadius:4,flexShrink:0,marginTop:1}}/><p style={{color:"#444",fontSize:13,lineHeight:1.5,margin:0}}>{item}</p></div>))}
      </Card>
    </div>
  );
}

const STAR_EXAMPLES=[
  {label:"Organising under pressure",question:"Tell me about a time you had to manage multiple tasks or priorities simultaneously.",
   weak:"I had lots of things to do at school and at work at the same time. I made a list and worked through them. Everything got done in the end.",
   good:"Before our school fundraising event, I had to prepare the agenda for a student council meeting and also finalise the event running order. Both were due on the same day. I organised my time carefully, did the meeting agenda first because it needed to be sent in advance, and completed the event running order in the afternoon.",
   strong:"In the week before our school's annual charity dinner, I was simultaneously responsible for finalising the event running order for 150 guests, preparing the agenda and papers for a student council meeting, and completing my Higher Administration coursework deadline.\n\nRather than simply work harder, I mapped all three deadlines on a calendar on the Monday morning and identified that the council papers needed to be distributed by Tuesday to give members reading time, the coursework was due Thursday, and the event running order was needed by the venue on Friday.\n\nI blocked specific time for each task and communicated proactively — I emailed the venue Monday to confirm I would have the running order by Friday, and I told the student council president I would have the papers ready Tuesday morning so she had time to review before distribution.\n\nAll three were completed on time. The charity dinner raised £2,200. My coursework was graded A. The council meeting ran to the agenda without amendment.\n\nWhat I learned is that managing multiple priorities is not about working faster — it is about sequencing correctly, communicating your timelines to the people depending on you, and protecting each task from interruption.",
   why:"The strong answer demonstrates intelligent sequencing — identifying dependencies, proactive communication ahead of being asked, and quantified outcomes. This is how an effective administrator thinks. The learning point — sequencing over speed — is exactly the kind of reflective thinking that impresses business admin interviewers."},
  {label:"Confidentiality",question:"Tell me about a time you were trusted with confidential information and how you handled it.",
   weak:"I sometimes hear confidential things at work and I know it is important to keep them private. I would never share confidential information with people who should not know it.",
   good:"In my role as a peer mentor at school, I was given confidential information about students I was supporting. I never shared this with other students and I only discussed relevant details with the supervising teacher when necessary for the student's welfare.",
   strong:"In my second year as school peer mentor, I was supporting a student who disclosed significant family difficulties that were affecting their attendance and academic performance. This information was sensitive on multiple levels.\n\nI handled it in three specific ways. First, I did not record any details in my general mentoring notes — I spoke directly with the pastoral care teacher and confirmed the information would be logged by them through appropriate channels. Second, I maintained normal friendly interactions with the student in all shared social contexts so no one could infer from my behaviour that I knew anything sensitive. Third, when other students who knew we had a mentoring relationship asked how the student was getting on, I gave only the most general response — 'doing well' — without confirming or denying anything.\n\nThe pastoral teacher later told me my handling was exactly right and that several previous peer mentors had inadvertently shared sensitive information socially. She recommended me for a second year in the role based specifically on my discretion.\n\nThe experience taught me that confidentiality is not just about not telling people things — it is also about not revealing through your behaviour or body language that you know something.",
   why:"This answer demonstrates genuine understanding of confidentiality — the practical dimensions beyond just not sharing. Not recording in general notes, maintaining normal social behaviour, what to say when asked. The reflection at the end — confidentiality includes behaviour not just words — is exactly the nuanced understanding that distinguishes an excellent administrator."},
  {label:"Process improvement",question:"Describe a time you identified a problem with how something was being done and improved it.",
   weak:"I noticed at school that the student council was not very organised so I suggested some improvements. We started using a shared folder and it worked better after that.",
   good:"When I became student council secretary, meeting papers were emailed individually to 12 members in multiple emails. I set up a shared Teams channel with a structured SharePoint folder. Distribution time reduced significantly and we no longer had the problem of members receiving documents at different times.",
   strong:"When I took over as student council secretary, document management was entirely email-based. Meeting papers were sent individually to 12 members in multiple emails. Members frequently replied-all with queries. There was no version control — updated documents were sent as new emails and members sometimes brought outdated versions to meetings.\n\nI mapped the problem specifically before proposing a solution: the core issue was the absence of a single source of truth for documents. I proposed creating a Microsoft Teams channel with an integrated SharePoint document library with a clear folder structure by academic year and meeting date.\n\nI built the structure myself, migrated the previous year's documents, set appropriate permissions, and ran a 20-minute walkthrough with the council president and vice-president before launching to all members.\n\nResults over one academic year: zero instances of members arriving with outdated documents; meeting preparation time for the president reduced from approximately 2 hours to 45 minutes; my own document distribution time reduced from approximately 40 minutes per meeting to under 5 minutes.\n\nThe teacher adviser asked me to document the new process so it could be maintained by future secretaries — which I did in a 2-page user guide stored in the SharePoint library.",
   why:"This answer demonstrates problem analysis before solution, specific technical implementation (Teams, SharePoint, permissions, folder structure), measurable outcomes, and a legacy element — the user guide ensures the improvement lasts. The technical specificity also demonstrates genuine digital skills. This is exactly what a business administrator does for organisations."},
  {label:"Digital self-learning",question:"Tell me about a time you taught yourself something digital or technical.",
   weak:"I taught myself how to use Excel better by watching YouTube videos. I learned some useful functions that I now use regularly.",
   good:"I knew VLOOKUP was an important Excel function but I had never used it. I found a free tutorial on Microsoft Learn and worked through it over a weekend. I then practised by creating a mock employee database and using VLOOKUP to pull information between sheets.",
   strong:"When I was preparing for my placement at Scottish Enterprise, I identified that my Excel skills did not include PivotTables, which I knew were used extensively in data reporting roles. I had three weeks before my placement started.\n\nI found the Microsoft Learn Excel Associate learning pathway — free, self-paced, with practical exercises. I committed to one hour per evening for 10 days.\n\nI structured my practice deliberately: I did not follow tutorials passively — I created my own practice datasets based on realistic scenarios (a mock council budget, a fictional staff directory) and tested each function against questions I set myself.\n\nBy the end of the 10 days I could build PivotTables from scratch, add calculated fields, create PivotCharts and use slicers to filter data dynamically.\n\nIn week 2 of my placement, my supervisor asked me to produce a summary report from a dataset of 400+ stakeholder contacts. I built a PivotTable solution in 35 minutes. She said she had expected it to take several hours and would have been prepared to help. She asked me to document my methodology so others on the team could use it.\n\nWhat I learned is that self-directed digital learning works best when you have a specific goal, a structured resource, deliberate practice with real scenarios, and a deadline that creates genuine urgency.",
   why:"This answer is precisely calibrated to the most important differentiator in business administration — genuine digital skill combined with the self-direction to develop it. The structure, measurable outcome, and legacy element all combine into an answer that demonstrates exactly what a modern business administration employer wants to find."},
];

function STARModule(){
  const [active,setActive]=useState(0);
  const [tier,setTier]=useState("strong");
  const ex=STAR_EXAMPLES[active];
  const tierCol={weak:RUST,good:AMBER,strong:GREEN};
  const tierBg={weak:"#FEF2F2",good:"#FFFBEB",strong:"#F0FDF4"};
  return (
    <div>
      <PageHeader icon="⭐" title="STAR Examples" subtitle="Four business administration-specific worked examples across three quality levels."/>
      <InfoBox text="Use 'I' not 'we'. Business administration interviewers look for evidence that you personally took ownership — not that the team did something." type="warning"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
        {[{l:"S",w:"Situation",d:"Set scene briefly."},{l:"T",w:"Task",d:"Your specific role."},{l:"A",w:"Action",d:"What YOU did. 50% of answer."},{l:"R",w:"Result",d:"Outcome + what you learned."}].map((item,i)=>(<div key={i} style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:10,padding:12}}><div style={{width:30,height:30,borderRadius:6,background:INDIGO,color:WHITE,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:16,marginBottom:6}}>{item.l}</div><p style={{color:NAVY,fontWeight:700,fontSize:12,margin:"0 0 3px",textTransform:"uppercase"}}>{item.w}</p><p style={{color:MID,fontSize:12,margin:0}}>{item.d}</p></div>))}
      </div>
      <NavTabBar options={STAR_EXAMPLES.map((e,i)=>({id:i,label:e.label}))} active={active} onSelect={(id)=>{setActive(id);setTier("strong");}}/>
      <Card><p style={{color:MID,fontSize:11,textTransform:"uppercase",margin:"0 0 5px"}}>Interview question</p><p style={{color:NAVY,fontWeight:800,fontSize:15,margin:0}}>"{ex.question}"</p></Card>
      <div style={{display:"flex",gap:6,marginBottom:12}}>
        {["weak","good","strong"].map(t=>(<button key={t} onClick={()=>setTier(t)} style={{flex:1,padding:"8px 4px",background:tier===t?tierCol[t]:WHITE,border:`2px solid ${tierCol[t]}`,color:tier===t?(t==="good"?NAVY:WHITE):tierCol[t],borderRadius:8,fontWeight:700,fontSize:11,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{t==="weak"?"Weak":t==="good"?"Good":"Strong"}</button>))}
      </div>
      <div style={{background:tierBg[tier],borderLeft:`3px solid ${tierCol[tier]}`,borderRadius:10,padding:14,marginBottom:12}}>
        <p style={{color:tierCol[tier],fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 8px"}}>{tier} answer</p>
        <p style={{color:"#333",fontSize:14,lineHeight:1.75,margin:0,fontStyle:"italic",whiteSpace:"pre-line"}}>"{ex[tier]}"</p>
      </div>
      <div style={{background:"#EEF2FF",borderLeft:`3px solid ${INDIGO}`,borderRadius:8,padding:12,marginBottom:16}}>
        <p style={{color:INDIGO,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 4px"}}>Coach commentary</p>
        <p style={{color:"#312E81",fontSize:13,lineHeight:1.65,margin:0}}>{ex.why}</p>
      </div>
    </div>
  );
}

const INTERVIEW_QS=[
  {q:"Why do you want to work in business administration?",tip:"Connect genuine interest to something specific about the work, the organisation or your skills. Do not say you are organised without evidence.",weak:"I am organised and I enjoy working in an office environment. I think business administration is a good career choice with lots of opportunities.",strong:"I want to work in business administration because I find genuine satisfaction in the work that keeps organisations functioning well — the scheduling, the communication, the records management, the systems. I have been doing this informally for two years as student council secretary and I find it genuinely engaging. I am specifically applying to the Scottish Government because I want my administrative work to support the delivery of public services — the idea that well-managed administration at government level has a direct positive impact on Scottish people is something I find motivating in a way that commercial administration does not."},
  {q:"How would you handle a situation where you had more work than you could complete in a day?",tip:"Describe a specific system. Show you communicate proactively rather than silently missing deadlines.",weak:"I would prioritise my tasks by urgency and importance. I would work efficiently and if necessary stay a bit later to finish.",strong:"First, I would assess which tasks have genuine external deadlines — something going to a client or a meeting at a fixed time — versus internal deadlines with some flexibility. Those with external dependencies are non-negotiable.\n\nSecond, I would communicate proactively with my manager — not at the end of the day when things have been missed, but at the point I realise the workload is unmanageable. I would bring a specific list: here is what I have, here is what I have prioritised, here is what will not be completed today unless priorities change. That gives my manager the information to make a decision or redistribute work.\n\nThird, I would document what I have partially completed and leave clear notes for the following morning.\n\nWhat I would not do is silently attempt everything and deliver nothing to the required standard. A task done poorly to meet a deadline is often worse than a task not done — especially in administration where accuracy matters."},
  {q:"What would you do if you accidentally sent a confidential document to the wrong person?",tip:"This tests GDPR awareness and willingness to escalate rather than cover up. The correct answer involves immediate action and honesty.",weak:"I would apologise to the person and ask them to delete it. I would be more careful in future.",strong:"I would act immediately and honestly — not try to manage it quietly.\n\nFirst, I would contact the recipient right away and ask them not to open the document or to delete it if already opened. I would explain it was sent in error.\n\nSecond — and this is the more important step — I would report it to my manager and the Data Protection Officer the same day. Under UK GDPR, a data breach must be assessed immediately and, if it meets the threshold, reported to the Information Commissioner's Office within 72 hours. That assessment cannot happen if the breach is not reported.\n\nAttempting to cover up a data breach is significantly worse than the breach itself — both in terms of potential penalty and loss of trust. Organisations depend on administrators to be honest about errors precisely because the consequences of undisclosed breaches can be severe."},
  {q:"Tell me about your Microsoft Office skills. What can you do?",tip:"Be specific. Name functions and give examples. Vague claims of 'good knowledge' are not credible.",weak:"I have good knowledge of Microsoft Office. I use Word and Excel regularly and I am also familiar with PowerPoint and Outlook. I am a quick learner.",strong:"I can describe my skills by application:\n\nWord: confident in document formatting — styles, headers and footers, table of contents, mail merge, track changes and comments.\n\nExcel: comfortable with VLOOKUP, IF functions, SUMIF and COUNTIF, PivotTables and PivotCharts, conditional formatting and data validation. I taught myself PivotTables specifically using Microsoft Learn before my placement and used them to produce a stakeholder data report for my supervisor.\n\nOutlook: email and calendar management, flagging, folder organisation, rules for automatic sorting, meeting requests including resource booking.\n\nTeams: meetings, channel management, file sharing, Teams channel setup.\n\nSharePoint: document libraries, folder structures, permissions and version history. I migrated the student council's document archive to SharePoint and managed it throughout.\n\nI would describe my level as strong at the tools I use regularly. I am honest that there are areas — like advanced macros or Power BI — that I have awareness of but have not yet used in practice."},
  {q:"How do you ensure accuracy in your work?",tip:"Describe a specific method or system. Show accuracy is something you actively manage, not just aspire to.",weak:"I am naturally careful and I always check my work before submitting it. Accuracy is very important to me.",strong:"I use a consistent set of practices rather than relying on general care:\n\nFor documents: I read back from the printed-preview version, not the screen I edited on — errors become invisible after repeated editing. For important correspondence I read it aloud, which catches grammatical errors that reading silently misses.\n\nFor data entry: I work in batches and check totals. I never assume a figure looks right — I always verify against the source.\n\nFor minutes and action logs: I send a draft to the chair for accuracy check before final circulation. Factual accuracy in minutes matters because they become the official record.\n\nI also actively seek feedback. If a manager corrects an error in my work, I ask specifically what to look for next time rather than just fixing the instance."},
  {q:"What questions do you have for us?",tip:"Never say none. Business administration interviewers look for genuine curiosity about the role and development pathway.",weak:"No, I think you have covered everything. Thank you very much for your time.",strong:"I have three questions. First — what does the first three months look like for an apprentice in this role? I want to understand how I would be introduced to the team's systems and work. Second — what does the progression pathway look like from Level 5 into Level 6 or Level 8 within this organisation? Third — are there opportunities for apprentices to get involved in process improvement or digital transformation projects, or is the role primarily operational support?"},
];

function InterviewModule(){
  const [current,setCurrent]=useState(0);
  const [reveal,setReveal]=useState(null);
  const q=INTERVIEW_QS[current];
  return (
    <div>
      <PageHeader icon="🎤" title="Interview Preparation" subtitle="Business administration-specific questions with model answers — including confidentiality, GDPR and digital skills."/>
      <InfoBox text="Business administration interviews often include a practical element — drafting an email, taking brief notes, or completing a short data task. Prepare for this as well as the competency questions." type="info"/>
      <NavTabBar options={INTERVIEW_QS.map((_,i)=>({id:i,label:`Q${i+1}`}))} active={current} onSelect={(id)=>{setCurrent(id);setReveal(null);}}/>
      <Card>
        <p style={{color:MID,fontSize:11,textTransform:"uppercase",margin:"0 0 5px"}}>Interview question</p>
        <p style={{color:NAVY,fontWeight:800,fontSize:15,margin:"0 0 12px"}}>"{q.q}"</p>
        <div style={{background:"#EEF2FF",borderLeft:`3px solid ${INDIGO}`,borderRadius:8,padding:"9px 11px"}}><p style={{color:"#312E81",fontSize:13,lineHeight:1.6,margin:0}}>💡 <strong>Coach tip:</strong> {q.tip}</p></div>
      </Card>
      <div style={{display:"flex",gap:8,marginBottom:12}}>
        <button onClick={()=>setReveal(reveal==="strong"?null:"strong")} style={{flex:1,padding:10,background:reveal==="strong"?GREEN:WHITE,border:`2px solid ${GREEN}`,color:reveal==="strong"?WHITE:GREEN,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{reveal==="strong"?"Hide":"Strong"}</button>
        <button onClick={()=>setReveal(reveal==="weak"?null:"weak")} style={{flex:1,padding:10,background:reveal==="weak"?RUST:WHITE,border:`2px solid ${RUST}`,color:reveal==="weak"?WHITE:RUST,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{reveal==="weak"?"Hide":"Weak"}</button>
      </div>
      {reveal==="strong"&&<div style={{background:"#F0FDF4",borderLeft:`3px solid ${GREEN}`,borderRadius:10,padding:14,marginBottom:12}}><p style={{color:GREEN,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 8px"}}>Strong Answer</p><p style={{color:"#14532D",fontSize:14,lineHeight:1.7,margin:0,whiteSpace:"pre-line"}}>{q.strong}</p></div>}
      {reveal==="weak"&&<div style={{background:"#FEF2F2",borderLeft:`3px solid ${RUST}`,borderRadius:10,padding:14,marginBottom:12}}><p style={{color:RUST,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 8px"}}>Weak Answer</p><p style={{color:"#7F1D1D",fontSize:14,lineHeight:1.7,margin:0}}>{q.weak}</p></div>}
      <Card>
        <p style={{color:TEAL,fontWeight:700,fontSize:12,margin:"0 0 8px",textTransform:"uppercase"}}>Practise your answer</p>
        <textarea placeholder="Type your answer here..." rows={4} style={{width:"100%",background:GREY,border:"1px solid #E2E8F0",borderRadius:8,padding:12,color:NAVY,fontSize:13,fontFamily:"inherit",resize:"vertical",boxSizing:"border-box"}}/>
        <p style={{color:MID,fontSize:12,marginTop:8,marginBottom:0}}>Paste into the AI Coach for detailed feedback.</p>
      </Card>
    </div>
  );
}

function ReadyModule(){
  const [scores,setScores]=useState({});
  const questions=[
    {id:"precision",label:"Attention to detail",q:"I naturally work precisely — I notice errors, check my work, and do not submit something until I am confident it is correct.",options:["Yes — precision is a genuine strength and others have commented on it","Mostly — I am careful but can miss things when rushing","Sometimes — inconsistent under pressure","No — I tend to prioritise getting things done over checking them carefully"]},
    {id:"writing",label:"Written communication",q:"I can write professionally — grammatically correct emails, clear reports, accurate meeting notes — to a standard that reflects well on an organisation.",options:["Yes — my written communication is consistently professional and accurate","Mostly — I write clearly but sometimes make grammatical errors","I am developing — I know it needs work","No — writing professionally does not come naturally to me"]},
    {id:"digital",label:"Digital aptitude",q:"I am genuinely comfortable learning and using new digital systems — I adapt quickly and actively improve my technical skills.",options:["Yes — I learn new systems quickly and actively develop my digital skills","Mostly — I adapt but it sometimes takes time","Sometimes — I find new systems stressful until well-practised","No — I find technology frustrating and prefer not to learn new systems"]},
    {id:"confidentiality",label:"Confidentiality",q:"I can be trusted completely with sensitive information — I do not discuss confidential matters informally, even with people I trust personally.",options:["Yes — I understand confidentiality as a professional obligation, not just a rule","Mostly — I am discreet but may discuss with close colleagues","Sometimes — I find it difficult not to share when I know something significant","No — I tend to share things naturally and would find strict confidentiality difficult"]},
    {id:"organisation",label:"Organisational instinct",q:"I naturally bring organisation to things — I build systems, maintain records, track actions and create order rather than waiting for someone else.",options:["Yes — organisation is something I initiate rather than comply with","Mostly — I am organised when the environment supports it","Sometimes — I can be disorganised when busy","No — I struggle with sustained organisation across multiple ongoing commitments"]},
    {id:"purpose",label:"Genuine interest",q:"I have genuine interest in the operational side of organisations — how they are managed, how information flows, how admin systems support the work.",options:["Yes — I find this genuinely interesting and can talk about it specifically","Mostly — I find it interesting enough and I am motivated by the career","Somewhat — more interested in stability than the work itself","No — I am applying mainly because it seems a practical option"]},
  ];
  const totalAnswered=Object.keys(scores).length;
  const totalScore=Object.values(scores).reduce((a,b)=>a+b,0);
  const maxScore=questions.length*3;
  const pct=totalAnswered===questions.length?Math.round((totalScore/maxScore)*100):null;
  function getVerdict(){
    if(pct===null)return null;
    if(pct>=80)return{label:"Strong candidate",color:GREEN,text:"Your responses suggest you have the precision, communication skills, digital aptitude and discretion that business administration employers look for. Focus your preparation on the Digital Skills tab — specific Microsoft 365 knowledge — and the MyJobScotland supporting statement guidance."};
    if(pct>=60)return{label:"Ready with preparation",color:TEAL,text:"You have the foundations but some areas need attention. Look honestly at your weaker responses — particularly around written communication and confidentiality. The Digital Skills tab will help you build the specific knowledge that differentiates strong candidates."};
    if(pct>=40)return{label:"Build your foundation first",color:AMBER,text:"Your responses suggest some genuine gaps. Consider developing these before applying — the free Microsoft Learn resources in the Digital tab and deliberate practice with professional writing will make a significant difference."};
    return{label:"Reconsider your pathway",color:RUST,text:"Based on your responses, business administration may not be the best fit right now. The combination of precision, confidentiality, written communication and digital skills required is specific and demanding. Consider whether a different pathway better aligns with your genuine strengths."};
  }
  const verdict=getVerdict();
  return (
    <div>
      <PageHeader icon="✅" title="Am I Ready for Business Administration?" subtitle="An honest self-assessment — business admin demands more precision than most people expect."/>
      <InfoBox text="Business administration has a high early dropout rate. The primary reason: candidates underestimate the precision, confidentiality and written communication demands. This assessment helps you make a realistic decision." type="warning"/>
      {questions.map((q)=>(<Card key={q.id}>
        <p style={{color:INDIGO,fontSize:11,fontWeight:700,textTransform:"uppercase",margin:"0 0 4px"}}>{q.label}</p>
        <p style={{color:NAVY,fontWeight:700,fontSize:14,margin:"0 0 12px",lineHeight:1.4}}>{q.q}</p>
        {q.options.map((opt,j)=>(<button key={j} onClick={()=>setScores(s=>({...s,[q.id]:3-j}))} style={{width:"100%",display:"flex",alignItems:"center",gap:10,background:scores[q.id]===3-j?INDIGO+"15":WHITE,border:`1px solid ${scores[q.id]===3-j?INDIGO:"#E2E8F0"}`,borderRadius:8,padding:"10px 12px",marginBottom:6,cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}><div style={{width:16,height:16,borderRadius:99,border:`2px solid ${scores[q.id]===3-j?INDIGO:"#CBD5E1"}`,background:scores[q.id]===3-j?INDIGO:WHITE,flexShrink:0}}/><span style={{color:scores[q.id]===3-j?INDIGO:NAVY,fontSize:13,lineHeight:1.4}}>{opt}</span></button>))}
      </Card>))}
      {totalAnswered===questions.length&&verdict&&(<Card style={{borderLeft:`4px solid ${verdict.color}`,background:verdict.color+"12"}}><p style={{color:verdict.color,fontWeight:800,fontSize:15,margin:"0 0 8px"}}>{verdict.label}</p><p style={{color:"#333",fontSize:14,lineHeight:1.7,margin:0}}>{verdict.text}</p></Card>)}
      {totalAnswered<questions.length&&(<div style={{background:GREY,borderRadius:10,padding:14,textAlign:"center"}}><p style={{color:MID,fontSize:13,margin:0}}>Answer all {questions.length} questions to see your result — {totalAnswered}/{questions.length} answered</p></div>)}
    </div>
  );
}

function CoachModule(){
  const [messages,setMessages]=useState([{role:"assistant",content:"I am your TASS Business Administration Coach.\n\nI can help you with:\n• Mock interviews — including GDPR, confidentiality, prioritisation and digital skills questions\n• CV feedback — paste your draft and I will review it section by section\n• Supporting statement help — especially for MyJobScotland public sector applications\n• Digital skills guidance — Microsoft 365, Excel functions, SharePoint, GDPR explained\n• STAR answer building — share a real experience and I will help you structure it\n• Employer research — Scottish Government, NHS, councils, NatWest, abrdn, Registers of Scotland\n• Covering letter drafting for specific employers\n\nWhat would you like to work on?"}]);
  const [input,setInput]=useState("");
  const [loading,setLoading]=useState(false);
  const bottomRef=useRef(null);
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[messages]);
  const PROMPTS=["Run a mock business admin interview","Give feedback on my CV","Help me write a MyJobScotland supporting statement","Quiz me on GDPR","Help me build a STAR answer about organising under pressure","What should I know about the Scottish Government?"];
  async function send(){
    if(!input.trim()||loading)return;
    const userMsg=input.trim();setInput("");
    const newMsgs=[...messages,{role:"user",content:userMsg}];
    setMessages(newMsgs);setLoading(true);
    try{
      const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        model:"claude-sonnet-4-5-20250929",max_tokens:1000,
        system:`You are the TASS Business Administration Apprenticeship Coach — a direct, knowledgeable careers coach helping young people (16-29) and career changers in Scotland secure Business Administration Modern Apprenticeships at SCQF Levels 5, 6 and 8.

Your approach: Direct and specific — no vague encouragement. Give actual next steps. Scotland-specific throughout.

Scottish employers: Scottish Government (civil service, directorates, jobs.gov.scot, January-March recruitment), all 32 Scottish councils via MyJobScotland (February-April), NHS Scotland all 14 health boards (jobs.scot.nhs.uk), NatWest Group/Royal Bank of Scotland (Edinburgh Gogarburn, October-January), abrdn/Standard Life Aberdeen (Edinburgh George Street, September-November), Baillie Gifford, Registers of Scotland, Revenue Scotland.

Sector pathways: public sector admin, financial services admin, NHS/medical secretary, legal administration, HR administration, marketing and communications.

Digital skills: Microsoft 365 (Outlook, Word, Excel including PivotTables/VLOOKUP/SUMIF/COUNTIF/IF, Teams, SharePoint including document libraries/permissions/version control), GDPR (6 principles: lawful/fair/transparent, purpose limitation, data minimisation, accuracy, storage limitation, security; Subject Access Requests 1 month; 72-hour breach reporting to ICO), CRM systems (Salesforce, Dynamics 365, HubSpot), professional email standards, minute-taking.

Recruitment cycles: public sector January-March for August starts; financial services September-November for January starts; legal sector year-round.

MyJobScotland expertise: searching, setting alerts, writing supporting statements scored against person specifications — address every Essential criterion with STAR example.

When running mock interviews: Ask one question at a time. Mix competency questions (prioritisation, confidentiality, accuracy) and knowledge questions (GDPR, Microsoft 365, minute-taking). After each answer: what was strong, what was missing, then show improved version.

When reviewing CVs: Check for specific employer named, specific Microsoft 365 skills named with functions, GDPR awareness, minute-taking experience, confidential information handling, quantified outcomes.

Key things to reinforce: Specific Excel functions matter — vague claims do not. GDPR 6 principles and 72-hour breach reporting. MyJobScotland supporting statements are scored exams. The sector choice matters as much as the level.`,
        messages:newMsgs.map(m=>({role:m.role,content:m.content}))
      })});
      const data=await res.json();
      const reply=data.content?.[0]?.text||"Connection issue — please try again.";
      setMessages([...newMsgs,{role:"assistant",content:reply}]);
    }catch(error){setMessages([...newMsgs,{role:"assistant",content:`Connection issue — please try again. (${error.message})`}]);}
    setLoading(false);
  }
  return (
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 180px)",minHeight:480}}>
      <div style={{background:"#EEF2FF",borderLeft:`3px solid ${INDIGO}`,borderRadius:8,padding:"9px 13px",marginBottom:10}}><p style={{color:"#312E81",fontSize:13,margin:0}}>💡 Ask anything — mock interviews, CV feedback, supporting statements, GDPR, Microsoft 365 or employer research.</p></div>
      <div style={{display:"flex",gap:6,marginBottom:10,overflowX:"auto",paddingBottom:4}}>{PROMPTS.map((p,i)=><button key={i} onClick={()=>setInput(p)} style={{background:INDIGO+"15",border:`1px solid ${INDIGO}40`,color:INDIGO,borderRadius:99,padding:"5px 11px",whiteSpace:"nowrap",fontSize:11,fontWeight:600,cursor:"pointer",flexShrink:0,fontFamily:"inherit"}}>{p}</button>)}</div>
      <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:12,paddingRight:4,paddingBottom:8}}>
        {messages.map((m,i)=>(<div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}><div style={{maxWidth:"88%",padding:"10px 14px",borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px",background:m.role==="user"?NAVY:WHITE,color:m.role==="user"?WHITE:NAVY,fontSize:13,lineHeight:1.7,whiteSpace:"pre-wrap",border:m.role==="assistant"?"1px solid #E2E8F0":"none",boxShadow:m.role==="assistant"?"0 1px 4px rgba(0,0,0,0.06)":"none"}}>{m.content}</div></div>))}
        {loading&&<div style={{display:"flex",justifyContent:"flex-start"}}><div style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:"14px 14px 14px 4px",padding:"11px 15px"}}><div style={{display:"flex",gap:4}}>{[0,1,2].map(i=><div key={i} style={{width:6,height:6,background:TEAL,borderRadius:99,animation:`b 1.2s ${i*0.2}s infinite`}}/>)}</div></div></div>}
        <div ref={bottomRef}/>
      </div>
      <div style={{display:"flex",gap:8,marginTop:10}}>
        <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} placeholder="Ask your coach anything..." rows={3} style={{flex:1,background:WHITE,border:"1px solid #E2E8F0",borderRadius:10,padding:"10px 13px",color:NAVY,fontSize:13,fontFamily:"inherit",resize:"none",minHeight:60,boxSizing:"border-box",lineHeight:1.65}}/>
        <button onClick={send} disabled={loading||!input.trim()} style={{background:input.trim()?TEAL:"#E2E8F0",border:"none",color:input.trim()?WHITE:"#999",borderRadius:10,padding:"0 16px",cursor:input.trim()?"pointer":"default",fontSize:20}}>&#x2191;</button>
      </div>
      <style>{`@keyframes b{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}}`}</style>
    </div>
  );
}

export default function TASSBusinessAdmin(){
  const [tab,setTab]=useState("home");
  const current=TABS.find(t=>t.id===tab);
  return (
    <div style={{fontFamily:"'Segoe UI', system-ui, sans-serif",background:GREY,minHeight:"100vh",color:NAVY}}>
      <style>{`* { box-sizing: border-box; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 4px; } textarea:focus, button:focus { outline: 2px solid ${TEAL}; outline-offset: 2px; }`}</style>
      {tab!=="home"&&(
        <div style={{background:`linear-gradient(135deg, ${NAVY} 0%, #1A3060 100%)`,padding:"12px 16px",display:"flex",alignItems:"center",gap:12,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>
          <TASSLogo size="sm" theme="dark"/>
          <div style={{width:1,height:32,background:"rgba(255,255,255,0.15)",margin:"0 4px"}}/>
          <div style={{flex:1}}>
            <div style={{color:"rgba(255,255,255,0.6)",fontWeight:700,fontSize:11,textTransform:"uppercase",letterSpacing:0.5}}>Business Administration</div>
            <div style={{color:WHITE,fontSize:13,fontWeight:700,marginTop:2}}>{current?.icon} {current?.label}</div>
          </div>
          <button onClick={()=>setTab("home")} style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",
            borderRadius:8,padding:"5px 10px",cursor:"pointer",flexShrink:0,fontFamily:"inherit",
          }}>
            <span style={{fontSize:14}}>⬅️</span>
            <span style={{color:"rgba(255,255,255,0.8)",fontSize:8,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,whiteSpace:"nowrap"}}>Module</span>
          </button>
          <a href="https://theapprenticeshipsuccesssystem.co.uk" style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            textDecoration:"none",background:"rgba(255,255,255,0.1)",
            border:"1px solid rgba(255,255,255,0.2)",borderRadius:8,padding:"5px 10px",flexShrink:0,
          }}>
            <span style={{fontSize:14}}>🏠</span>
            <span style={{color:"rgba(255,255,255,0.8)",fontSize:8,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,whiteSpace:"nowrap"}}>All Modules</span>
          </a>
        </div>
      )}
      <div style={{maxWidth:640,margin:"0 auto",padding:"20px 16px 110px"}}>
        {tab==="home"      &&<HomeModule setTab={setTab}/>}
        {tab==="sector"    &&<SectorModule/>}
        {tab==="pathways"  &&<PathwaysModule/>}
        {tab==="digital"   &&<DigitalModule/>}
        {tab==="employers" &&<EmployersModule/>}
        {tab==="cycles"    &&<CyclesModule/>}
        {tab==="mjs"       &&<MJSModule/>}
        {tab==="cv"        &&<CVModule/>}
        {tab==="star"      &&<STARModule/>}
        {tab==="interview" &&<InterviewModule/>}
        {tab==="ready"     &&<ReadyModule/>}
        {tab==="coach"     &&<CoachModule/>}
      </div>
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:WHITE,borderTop:"1px solid #E2E8F0",display:"flex",justifyContent:"center",padding:"8px 2px 12px",zIndex:100,boxShadow:"0 -2px 12px rgba(0,0,0,0.06)"}}>
        {TABS.map(t=>(<button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,maxWidth:46,background:"none",border:"none",cursor:"pointer",padding:"5px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}><div style={{fontSize:11,filter:tab===t.id?"none":"grayscale(1) opacity(0.3)"}}>{t.icon}</div><div style={{fontSize:6,color:tab===t.id?TEAL:"#999",fontWeight:tab===t.id?800:400,textTransform:"uppercase",letterSpacing:"0.02em"}}>{t.label.substring(0,5)}</div>{tab===t.id&&<div style={{width:12,height:2,background:TEAL,borderRadius:2}}/>}</button>))}
      </div>
    </div>
  );
}
