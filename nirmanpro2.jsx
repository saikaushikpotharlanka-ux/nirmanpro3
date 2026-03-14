import { useState } from "react";

const TEMPLATES = [
  {
    id: 1,
    name: "2BHK Residential Apartment",
    icon: "🏠",
    description: "Standard 2-bedroom apartment for urban housing",
    badge: "Popular",
    badgeColor: "#22c55e",
    data: {
      plotArea: "120", builtUpArea: "85", soilType: "medium", sbc: "150",
      groundwater: "3", siteSlope: "2", floors: "3", floorHeight: "3",
      structuralSystem: "rcc", concreteGrade: "M25", steelGrade: "Fe500",
      slabType: "two-way", foundationType: "isolated", wallThickness: "230",
      brickType: "red-brick", cementType: "opc-43", sandType: "river-sand",
      aggregate: "20mm", flooring: "vitrified", paint: "emulsion",
      doorMaterial: "flush-door", windowMaterial: "upvc",
      electricalLoad: "5", lightPoints: "20", powerPoints: "15",
      waterSource: "municipal", bathrooms: "2", kitchens: "1",
      tankCapacity: "1000", drainageSystem: "underground",
      budgetMin: "25", budgetMax: "40", qualityLevel: "standard",
      contractType: "item-rate", timeline: "18", location: "tier2"
    }
  },
  {
    id: 2,
    name: "G+2 Independent House",
    icon: "🏡",
    description: "Ground plus 2 floors independent bungalow",
    badge: "Premium",
    badgeColor: "#f59e0b",
    data: {
      plotArea: "200", builtUpArea: "160", soilType: "hard", sbc: "200",
      groundwater: "5", siteSlope: "3", floors: "3", floorHeight: "3.2",
      structuralSystem: "rcc", concreteGrade: "M30", steelGrade: "Fe500",
      slabType: "flat", foundationType: "raft", wallThickness: "230",
      brickType: "aac-block", cementType: "opc-53", sandType: "m-sand",
      aggregate: "20mm", flooring: "marble", paint: "texture",
      doorMaterial: "teak-wood", windowMaterial: "aluminium",
      electricalLoad: "10", lightPoints: "35", powerPoints: "25",
      waterSource: "borewell", bathrooms: "4", kitchens: "2",
      tankCapacity: "2000", drainageSystem: "septic",
      budgetMin: "60", budgetMax: "90", qualityLevel: "premium",
      contractType: "lumpsum", timeline: "24", location: "tier1"
    }
  },
  {
    id: 3,
    name: "Commercial Office Space",
    icon: "🏢",
    description: "Multi-floor commercial office building",
    badge: "Commercial",
    badgeColor: "#3b82f6",
    data: {
      plotArea: "500", builtUpArea: "400", soilType: "hard", sbc: "250",
      groundwater: "6", siteSlope: "1", floors: "5", floorHeight: "3.5",
      structuralSystem: "rcc", concreteGrade: "M30", steelGrade: "Fe550",
      slabType: "flat", foundationType: "pile", wallThickness: "115",
      brickType: "aac-block", cementType: "ppc", sandType: "m-sand",
      aggregate: "20mm", flooring: "granite", paint: "emulsion",
      doorMaterial: "glass-door", windowMaterial: "aluminium",
      electricalLoad: "50", lightPoints: "80", powerPoints: "60",
      waterSource: "municipal", bathrooms: "8", kitchens: "2",
      tankCapacity: "5000", drainageSystem: "underground",
      budgetMin: "200", budgetMax: "350", qualityLevel: "premium",
      contractType: "item-rate", timeline: "30", location: "metro"
    }
  },
  {
    id: 4,
    name: "Warehouse / Industrial",
    icon: "🏭",
    description: "Single-floor industrial warehouse structure",
    badge: "Industrial",
    badgeColor: "#8b5cf6",
    data: {
      plotArea: "1000", builtUpArea: "800", soilType: "hard", sbc: "300",
      groundwater: "4", siteSlope: "0", floors: "1", floorHeight: "6",
      structuralSystem: "load-bearing", concreteGrade: "M20", steelGrade: "Fe415",
      slabType: "flat", foundationType: "strip", wallThickness: "460",
      brickType: "red-brick", cementType: "opc-43", sandType: "river-sand",
      aggregate: "40mm", flooring: "cement", paint: "distemper",
      doorMaterial: "ms-shutter", windowMaterial: "ms-frame",
      electricalLoad: "100", lightPoints: "30", powerPoints: "20",
      waterSource: "borewell", bathrooms: "4", kitchens: "1",
      tankCapacity: "10000", drainageSystem: "open",
      budgetMin: "80", budgetMax: "120", qualityLevel: "economy",
      contractType: "item-rate", timeline: "12", location: "tier2"
    }
  },
  {
    id: 5,
    name: "Rural Housing (Gram Panchayat)",
    icon: "🌾",
    description: "Affordable rural housing under govt schemes",
    badge: "Economy",
    badgeColor: "#10b981",
    data: {
      plotArea: "60", builtUpArea: "40", soilType: "soft", sbc: "80",
      groundwater: "2", siteSlope: "5", floors: "1", floorHeight: "2.8",
      structuralSystem: "load-bearing", concreteGrade: "M15", steelGrade: "Fe415",
      slabType: "one-way", foundationType: "strip", wallThickness: "230",
      brickType: "red-brick", cementType: "opc-43", sandType: "river-sand",
      aggregate: "20mm", flooring: "ceramic", paint: "distemper",
      doorMaterial: "flush-door", windowMaterial: "ms-frame",
      electricalLoad: "2", lightPoints: "6", powerPoints: "4",
      waterSource: "municipal", bathrooms: "1", kitchens: "1",
      tankCapacity: "500", drainageSystem: "open",
      budgetMin: "5", budgetMax: "10", qualityLevel: "economy",
      contractType: "lumpsum", timeline: "6", location: "rural"
    }
  },
  {
    id: 6,
    name: "Luxury Villa",
    icon: "🏰",
    description: "High-end luxury villa with premium finishes",
    badge: "Luxury",
    badgeColor: "#f43f5e",
    data: {
      plotArea: "600", builtUpArea: "450", soilType: "hard", sbc: "300",
      groundwater: "8", siteSlope: "2", floors: "2", floorHeight: "3.6",
      structuralSystem: "rcc", concreteGrade: "M35", steelGrade: "Fe550",
      slabType: "flat", foundationType: "raft", wallThickness: "230",
      brickType: "aac-block", cementType: "opc-53", sandType: "m-sand",
      aggregate: "20mm", flooring: "marble", paint: "texture",
      doorMaterial: "teak-wood", windowMaterial: "upvc",
      electricalLoad: "20", lightPoints: "60", powerPoints: "50",
      waterSource: "municipal", bathrooms: "6", kitchens: "2",
      tankCapacity: "5000", drainageSystem: "underground",
      budgetMin: "250", budgetMax: "400", qualityLevel: "luxury",
      contractType: "lumpsum", timeline: "36", location: "metro"
    }
  }
];

const LOCATION_FACTORS = { metro: 1.3, tier1: 1.15, tier2: 1.0, rural: 0.85 };
const QUALITY_FACTORS = { economy: 0.8, standard: 1.0, premium: 1.25, luxury: 1.6 };
const BASE_RATE_PER_SQM = 18000;

function calculateEstimation(data) {
  const area = parseFloat(data.builtUpArea) || 50;
  const floors = parseInt(data.floors) || 1;
  const locFactor = LOCATION_FACTORS[data.location] || 1.0;
  const qualFactor = QUALITY_FACTORS[data.qualityLevel] || 1.0;
  const totalArea = area * floors;
  const baseRate = BASE_RATE_PER_SQM * locFactor * qualFactor;
  const subtotal = totalArea * baseRate;
  const materialCost = subtotal * 0.69;
  const labourCost = subtotal * 0.24;
  const contingency = subtotal * 0.07;
  const gst = subtotal * 0.09;
  const total = subtotal + contingency + gst;
  return {
    total: (total / 100000).toFixed(2),
    material: (materialCost / 100000).toFixed(2),
    labour: (labourCost / 100000).toFixed(2),
    gstContingency: ((contingency + gst) / 100000).toFixed(2),
    gst: (gst / 100000).toFixed(2),
    ratePerSqft: Math.round(total / (totalArea * 10.764)),
    earthwork: { excavation: (totalArea * 0.12).toFixed(2), filling: (totalArea * 0.048).toFixed(2), pcc: (totalArea * 0.0075).toFixed(2), rccFoundation: (totalArea * 0.03).toFixed(2) },
    rcc: { slab: (totalArea * 0.1).toFixed(2), beam: (totalArea * 0.064).toFixed(2), column: (totalArea * 0.0065).toFixed(2), steel: Math.round(totalArea * 20.05) },
    masonry: { brickwork: (totalArea * 1.649).toFixed(2), plastering: (totalArea * 22.08).toFixed(2), flooring: (totalArea * 0.8).toFixed(2), painting: (totalArea * 22.08).toFixed(2) },
    materials: { cement: Math.round(totalArea * 1.35), sand: (totalArea * 0.0935).toFixed(2), aggregate: (totalArea * 0.187).toFixed(2), doorsWindows: `${Math.max(1, Math.floor(area / 15))} + ${Math.max(1, Math.floor(area / 10))}` }
  };
}

const steps = ["Site Parameters", "Structural Specs", "Materials", "Services", "Cost Control"];

const inputClass = "w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all";
const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";

function SelectField({ label, options, value, onChange }) {
  return (
    <div>
      <label style={{display:"block",fontSize:"0.85rem",fontWeight:600,color:"#374151",marginBottom:6}}>{label}</label>
      <select style={{width:"100%",padding:"10px 14px",borderRadius:10,border:"1px solid #e5e7eb",background:"#f9fafb",fontSize:"0.875rem",outline:"none"}} value={value} onChange={e => onChange(e.target.value)}>
        <option value="">Select {label.toLowerCase()}</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function InputField({ label, placeholder, value, onChange }) {
  return (
    <div>
      <label style={{display:"block",fontSize:"0.85rem",fontWeight:600,color:"#374151",marginBottom:6}}>{label}</label>
      <input style={{width:"100%",padding:"10px 14px",borderRadius:10,border:"1px solid #e5e7eb",background:"#f9fafb",fontSize:"0.875rem",outline:"none",boxSizing:"border-box"}} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

export default function NirmanPro() {
  const [screen, setScreen] = useState("home");
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    plotArea:"",builtUpArea:"",soilType:"",sbc:"",groundwater:"",siteSlope:"",floors:"",floorHeight:"",
    structuralSystem:"",concreteGrade:"",steelGrade:"",slabType:"",foundationType:"",wallThickness:"",
    brickType:"",cementType:"",sandType:"",aggregate:"",flooring:"",paint:"",doorMaterial:"",windowMaterial:"",
    electricalLoad:"",lightPoints:"",powerPoints:"",waterSource:"",bathrooms:"",kitchens:"",
    tankCapacity:"",drainageSystem:"",budgetMin:"",budgetMax:"",qualityLevel:"",contractType:"",timeline:"",location:""
  });
  const [results, setResults] = useState(null);
  const set = (key) => (val) => setFormData(f => ({ ...f, [key]: val }));
  const applyTemplate = (tpl) => { setFormData(tpl.data); setScreen("form"); setStep(0); };
  const calculate = () => { setResults(calculateEstimation(formData)); setScreen("results"); };

  const btnPrimary = {background:"linear-gradient(135deg,#3b82f6,#2563eb)",color:"#fff",border:"none",padding:"12px 28px",borderRadius:10,fontWeight:700,cursor:"pointer",fontSize:"0.9rem"};
  const btnSecondary = {background:"linear-gradient(135deg,#7c3aed,#6d28d9)",color:"#fff",border:"none",padding:"12px 28px",borderRadius:10,fontWeight:700,cursor:"pointer",fontSize:"0.9rem"};
  const btnBack = {background:"#f1f5f9",color:"#64748b",border:"none",padding:"12px 24px",borderRadius:10,fontWeight:600,cursor:"pointer"};
  const card = {background:"#fff",borderRadius:16,padding:"24px",boxShadow:"0 2px 16px rgba(0,0,0,0.06)"};

  // HOME
  if (screen === "home") return (
    <div style={{fontFamily:"'Segoe UI',sans-serif",minHeight:"100vh",background:"linear-gradient(135deg,#0f172a 0%,#1e293b 60%,#0f172a 100%)"}}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}.fu{animation:fadeUp .55s ease forwards}.card-h{transition:transform .2s,box-shadow .2s}.card-h:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(59,130,246,0.25)!important}`}</style>
      <div style={{textAlign:"center",padding:"64px 24px 40px"}} className="fu">
        <div style={{display:"inline-flex",alignItems:"center",gap:14,marginBottom:18}}>
          <div style={{width:58,height:58,background:"linear-gradient(135deg,#3b82f6,#1d4ed8)",borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28}}>🏗️</div>
          <span style={{fontSize:"2.6rem",fontWeight:800,color:"#fff",letterSpacing:"-1px"}}>NirmanPro</span>
        </div>
        <p style={{color:"#94a3b8",fontSize:"1.05rem",maxWidth:580,margin:"0 auto 36px",lineHeight:1.7}}>Integrated Building Planning, Quantity Estimation & Cost Estimation System Based on Indian Standards</p>
        <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
          <button style={{...btnPrimary,padding:"14px 36px",borderRadius:50,fontSize:"1rem",boxShadow:"0 4px 20px rgba(59,130,246,0.4)"}} onClick={()=>{setStep(0);setScreen("form");}}>Start New Estimation →</button>
          <button style={{...btnSecondary,padding:"14px 36px",borderRadius:50,fontSize:"1rem",boxShadow:"0 4px 20px rgba(124,58,237,0.4)"}} onClick={()=>setScreen("templates")}>📋 Planning Templates</button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:18,maxWidth:1060,margin:"0 auto",padding:"0 24px 40px"}}>
        {[
          {icon:"🧮",bg:"#1e3a5f",title:"Automated Calculations",desc:"Precise quantity takeoff based on CPWD specifications and Indian standards"},
          {icon:"📄",bg:"#1a3a2e",title:"Smart Reports",desc:"BOQ, Cost Abstract, material schedules and procurement checklists"},
          {icon:"📈",bg:"#1e2a1e",title:"Cost Analysis",desc:"Detailed breakdowns with GST, contingencies and cash flow forecasts"},
          {icon:"🇮🇳",bg:"#2d1e3e",title:"Indian Standards",desc:"Compliant with IS codes, CPWD rates and Schedule of Rates (SOR)"}
        ].map((c,i)=>(
          <div key={i} className="card-h fu" style={{animationDelay:`${i*0.1}s`,background:c.bg,border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,padding:"26px 22px"}}>
            <div style={{fontSize:30,marginBottom:12}}>{c.icon}</div>
            <div style={{fontWeight:700,color:"#f1f5f9",fontSize:"0.95rem",marginBottom:8}}>{c.title}</div>
            <p style={{color:"#94a3b8",fontSize:"0.82rem",lineHeight:1.65,margin:0}}>{c.desc}</p>
          </div>
        ))}
      </div>
      <div style={{maxWidth:1060,margin:"0 auto",padding:"0 24px 60px"}}>
        <h3 style={{color:"#fff",textAlign:"center",fontWeight:700,fontSize:"1.2rem",marginBottom:22}}>Comprehensive Estimation Outputs</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
          {["Earthwork Quantities","RCC: Slab, Beam & Column","Steel Reinforcement","Formwork & Shuttering","Brickwork & Masonry","Plastering & Finishing","Flooring & Painting","Plumbing & Electrical","Item-wise Cost Breakdown","Material-wise Cost Analysis","Floor-wise Distribution","Total Project Cost + GST"].map(o=>(
            <div key={o} style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:10,padding:"11px 15px",display:"flex",alignItems:"center",gap:8}}>
              <span style={{color:"#3b82f6",fontSize:7}}>●</span>
              <span style={{color:"#cbd5e1",fontSize:"0.8rem"}}>{o}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // TEMPLATES
  if (screen === "templates") return (
    <div style={{fontFamily:"'Segoe UI',sans-serif",minHeight:"100vh",background:"#f0f4f8"}}>
      <div style={{background:"linear-gradient(135deg,#0f172a,#1e293b)",padding:"24px 40px",display:"flex",alignItems:"center",gap:16}}>
        <button onClick={()=>setScreen("home")} style={{background:"none",border:"1px solid rgba(255,255,255,0.2)",color:"#fff",padding:"8px 16px",borderRadius:8,cursor:"pointer",fontSize:"0.82rem"}}>← Back</button>
        <div>
          <h1 style={{color:"#fff",margin:0,fontWeight:800,fontSize:"1.4rem"}}>📋 Planning Templates</h1>
          <p style={{color:"#94a3b8",margin:0,fontSize:"0.8rem"}}>Pre-configured estimation templates for common building types in India</p>
        </div>
      </div>
      <div style={{maxWidth:1060,margin:"0 auto",padding:"32px 24px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:22}}>
          {TEMPLATES.map(tpl=>(
            <div key={tpl.id} style={{background:"#fff",borderRadius:18,boxShadow:"0 2px 18px rgba(0,0,0,0.07)",overflow:"hidden",transition:"all .2s"}}
              onMouseEnter={e=>e.currentTarget.style.boxShadow="0 8px 40px rgba(59,130,246,0.18)"}
              onMouseLeave={e=>e.currentTarget.style.boxShadow="0 2px 18px rgba(0,0,0,0.07)"}>
              <div style={{background:"linear-gradient(135deg,#f8fafc,#e8f0fe)",padding:"26px 22px 18px",display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
                <div style={{fontSize:42}}>{tpl.icon}</div>
                <span style={{display:"inline-block",padding:"3px 11px",borderRadius:20,fontSize:"11px",fontWeight:700,background:tpl.badgeColor+"22",color:tpl.badgeColor,border:`1px solid ${tpl.badgeColor}44`}}>{tpl.badge}</span>
              </div>
              <div style={{padding:"18px 22px 22px"}}>
                <h3 style={{margin:"0 0 7px",fontWeight:700,fontSize:"1rem",color:"#1e293b"}}>{tpl.name}</h3>
                <p style={{margin:"0 0 16px",color:"#64748b",fontSize:"0.82rem",lineHeight:1.55}}>{tpl.description}</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:18}}>
                  {[["Plot Area",tpl.data.plotArea+" sq.m"],["Built-up",tpl.data.builtUpArea+" sq.m"],["Floors",tpl.data.floors],["Quality",tpl.data.qualityLevel],["Budget",`₹${tpl.data.budgetMin}–${tpl.data.budgetMax}L`],["Timeline",tpl.data.timeline+" months"]].map(([k,v])=>(
                    <div key={k} style={{background:"#f8fafc",borderRadius:8,padding:"7px 10px"}}>
                      <div style={{fontSize:"0.65rem",color:"#94a3b8",fontWeight:600,textTransform:"uppercase"}}>{k}</div>
                      <div style={{fontSize:"0.82rem",fontWeight:700,color:"#334155"}}>{v}</div>
                    </div>
                  ))}
                </div>
                <button onClick={()=>applyTemplate(tpl)} style={{width:"100%",background:"linear-gradient(135deg,#3b82f6,#2563eb)",color:"#fff",border:"none",borderRadius:10,padding:"11px",fontWeight:700,fontSize:"0.875rem",cursor:"pointer"}}>
                  Use This Template →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // FORM
  if (screen === "form") return (
    <div style={{fontFamily:"'Segoe UI',sans-serif",minHeight:"100vh",background:"#f0f4f8"}}>
      <div style={{background:"#fff",borderBottom:"1px solid #e2e8f0",padding:"18px 32px",display:"flex",alignItems:"center",gap:14}}>
        <button onClick={()=>setScreen("home")} style={{background:"none",border:"1px solid #e2e8f0",color:"#64748b",padding:"7px 14px",borderRadius:7,cursor:"pointer",fontSize:"0.8rem"}}>← Home</button>
        <div style={{width:34,height:34,background:"linear-gradient(135deg,#3b82f6,#1d4ed8)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🏗️</div>
        <div>
          <h1 style={{margin:0,fontWeight:800,fontSize:"1.1rem",color:"#1e293b"}}>New Project Estimation</h1>
          <p style={{margin:0,color:"#64748b",fontSize:"0.75rem"}}>Comprehensive building planning and cost estimation based on Indian standards</p>
        </div>
        <button onClick={()=>setScreen("templates")} style={{marginLeft:"auto",...btnSecondary,padding:"7px 16px",fontSize:"0.8rem"}}>📋 Templates</button>
      </div>
      <div style={{maxWidth:860,margin:"28px auto",padding:"0 20px"}}>
        <div style={{background:"#fff",borderRadius:16,boxShadow:"0 2px 16px rgba(0,0,0,0.06)",overflow:"hidden"}}>
          <div style={{display:"grid",gridTemplateColumns:`repeat(${steps.length},1fr)`,borderBottom:"1px solid #f1f5f9"}}>
            {steps.map((s,i)=>(
              <button key={s} onClick={()=>setStep(i)} style={{padding:"13px 6px",border:"none",cursor:"pointer",fontWeight:i===step?700:500,fontSize:"0.78rem",background:i===step?"linear-gradient(135deg,#3b82f6,#2563eb)":"transparent",color:i===step?"#fff":i<step?"#3b82f6":"#94a3b8",transition:"all .2s"}}>{s}</button>
            ))}
          </div>
          <div style={{padding:"32px"}}>
            {step===0&&(
              <div>
                <h2 style={{color:"#2563eb",fontWeight:700,marginTop:0,fontSize:"1.1rem"}}>📍 Plot and Site Parameters</h2>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
                  <InputField label="Plot Area (sq.m)" placeholder="Enter plot area" value={formData.plotArea} onChange={set("plotArea")}/>
                  <InputField label="Built-up Area (sq.m)" placeholder="Enter built-up area" value={formData.builtUpArea} onChange={set("builtUpArea")}/>
                  <SelectField label="Soil Type" value={formData.soilType} onChange={set("soilType")} options={[{value:"soft",label:"Soft Soil"},{value:"medium",label:"Medium Soil"},{value:"hard",label:"Hard Rock/Murrum"}]}/>
                  <InputField label="Safe Bearing Capacity (kN/m²)" placeholder="Enter SBC" value={formData.sbc} onChange={set("sbc")}/>
                  <InputField label="Groundwater Level (m)" placeholder="Depth below GL" value={formData.groundwater} onChange={set("groundwater")}/>
                  <InputField label="Site Slope (%)" placeholder="Slope percentage" value={formData.siteSlope} onChange={set("siteSlope")}/>
                  <InputField label="Number of Floors" placeholder="No. of floors" value={formData.floors} onChange={set("floors")}/>
                  <InputField label="Floor Height (m)" placeholder="Height per floor" value={formData.floorHeight} onChange={set("floorHeight")}/>
                </div>
                <div style={{textAlign:"right",marginTop:24}}><button style={btnPrimary} onClick={()=>setStep(1)}>Next: Structural Specs →</button></div>
              </div>
            )}
            {step===1&&(
              <div>
                <h2 style={{color:"#2563eb",fontWeight:700,marginTop:0,fontSize:"1.1rem"}}>🏛️ Structural Specifications</h2>
                <div style={{marginBottom:18}}>
                  <label style={{display:"block",fontSize:"0.85rem",fontWeight:600,color:"#374151",marginBottom:8}}>Structural System</label>
                  <div style={{display:"flex",gap:20}}>
                    {[["rcc","RCC Frame Structure"],["load-bearing","Load Bearing Structure"]].map(([v,l])=>(
                      <label key={v} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}}>
                        <input type="radio" value={v} checked={formData.structuralSystem===v} onChange={()=>set("structuralSystem")(v)}/>
                        <span style={{fontSize:"0.875rem",color:"#334155"}}>{l}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
                  <SelectField label="Concrete Grade" value={formData.concreteGrade} onChange={set("concreteGrade")} options={["M15","M20","M25","M30","M35"].map(v=>({value:v,label:v}))}/>
                  <SelectField label="Steel Grade" value={formData.steelGrade} onChange={set("steelGrade")} options={["Fe415","Fe500","Fe500D","Fe550"].map(v=>({value:v,label:v}))}/>
                  <SelectField label="Slab Type" value={formData.slabType} onChange={set("slabType")} options={[{value:"one-way",label:"One-way Slab"},{value:"two-way",label:"Two-way Slab"},{value:"flat",label:"Flat Slab"},{value:"waffle",label:"Waffle Slab"}]}/>
                  <SelectField label="Foundation Type" value={formData.foundationType} onChange={set("foundationType")} options={[{value:"isolated",label:"Isolated Footing"},{value:"strip",label:"Strip Footing"},{value:"raft",label:"Raft Foundation"},{value:"pile",label:"Pile Foundation"}]}/>
                  <SelectField label="External Wall Thickness (mm)" value={formData.wallThickness} onChange={set("wallThickness")} options={["115","230","345","460"].map(v=>({value:v,label:v+"mm"}))}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:24}}>
                  <button style={btnBack} onClick={()=>setStep(0)}>← Back</button>
                  <button style={btnPrimary} onClick={()=>setStep(2)}>Next: Materials →</button>
                </div>
              </div>
            )}
            {step===2&&(
              <div>
                <h2 style={{color:"#2563eb",fontWeight:700,marginTop:0,fontSize:"1.1rem"}}>📦 Material Selections</h2>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
                  <SelectField label="Brick Type" value={formData.brickType} onChange={set("brickType")} options={[{value:"red-brick",label:"Red Brick"},{value:"fly-ash",label:"Fly Ash Brick"},{value:"aac-block",label:"AAC Block"},{value:"ccc-block",label:"CCC Block"}]}/>
                  <SelectField label="Cement Type" value={formData.cementType} onChange={set("cementType")} options={[{value:"opc-43",label:"OPC 43 Grade"},{value:"opc-53",label:"OPC 53 Grade"},{value:"ppc",label:"PPC"},{value:"psc",label:"PSC"}]}/>
                  <SelectField label="Sand Type" value={formData.sandType} onChange={set("sandType")} options={[{value:"river-sand",label:"River Sand"},{value:"m-sand",label:"M-Sand"},{value:"pit-sand",label:"Pit Sand"}]}/>
                  <SelectField label="Coarse Aggregate" value={formData.aggregate} onChange={set("aggregate")} options={["10mm","20mm","40mm"].map(v=>({value:v,label:v}))}/>
                  <SelectField label="Flooring Type" value={formData.flooring} onChange={set("flooring")} options={[{value:"cement",label:"Cement"},{value:"ceramic",label:"Ceramic Tiles"},{value:"vitrified",label:"Vitrified Tiles"},{value:"marble",label:"Marble"},{value:"granite",label:"Granite"}]}/>
                  <SelectField label="Paint Type" value={formData.paint} onChange={set("paint")} options={[{value:"distemper",label:"Distemper"},{value:"emulsion",label:"Emulsion"},{value:"enamel",label:"Enamel"},{value:"texture",label:"Texture Paint"}]}/>
                  <SelectField label="Door Material" value={formData.doorMaterial} onChange={set("doorMaterial")} options={[{value:"flush-door",label:"Flush Door"},{value:"teak-wood",label:"Teak Wood"},{value:"ms-shutter",label:"MS Shutter"},{value:"glass-door",label:"Glass Door"}]}/>
                  <SelectField label="Window Material" value={formData.windowMaterial} onChange={set("windowMaterial")} options={[{value:"ms-frame",label:"MS Frame"},{value:"aluminium",label:"Aluminium"},{value:"upvc",label:"UPVC"},{value:"timber",label:"Timber"}]}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:24}}>
                  <button style={btnBack} onClick={()=>setStep(1)}>← Back</button>
                  <button style={btnPrimary} onClick={()=>setStep(3)}>Next: Services →</button>
                </div>
              </div>
            )}
            {step===3&&(
              <div>
                <h2 style={{color:"#2563eb",fontWeight:700,marginTop:0,fontSize:"1.1rem"}}>⚡ Service Details</h2>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
                  <InputField label="Electrical Load (kW)" placeholder="Enter load" value={formData.electricalLoad} onChange={set("electricalLoad")}/>
                  <InputField label="Light Points" placeholder="No. of light points" value={formData.lightPoints} onChange={set("lightPoints")}/>
                  <InputField label="Power Points" placeholder="No. of power points" value={formData.powerPoints} onChange={set("powerPoints")}/>
                  <SelectField label="Water Source" value={formData.waterSource} onChange={set("waterSource")} options={[{value:"municipal",label:"Municipal Supply"},{value:"borewell",label:"Borewell"},{value:"tanker",label:"Tanker"}]}/>
                  <InputField label="Number of Bathrooms" placeholder="Enter number" value={formData.bathrooms} onChange={set("bathrooms")}/>
                  <InputField label="Number of Kitchens" placeholder="Enter number" value={formData.kitchens} onChange={set("kitchens")}/>
                  <InputField label="Tank Capacity (Litres)" placeholder="Overhead tank size" value={formData.tankCapacity} onChange={set("tankCapacity")}/>
                  <SelectField label="Drainage System" value={formData.drainageSystem} onChange={set("drainageSystem")} options={[{value:"underground",label:"Underground Drainage"},{value:"septic",label:"Septic Tank"},{value:"open",label:"Open Drain"}]}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:24}}>
                  <button style={btnBack} onClick={()=>setStep(2)}>← Back</button>
                  <button style={btnPrimary} onClick={()=>setStep(4)}>Next: Cost Control →</button>
                </div>
              </div>
            )}
            {step===4&&(
              <div>
                <h2 style={{color:"#16a34a",fontWeight:700,marginTop:0,fontSize:"1.1rem"}}>💰 Cost Control Factors</h2>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
                  <InputField label="Budget Min (₹ Lakhs)" placeholder="Minimum budget" value={formData.budgetMin} onChange={set("budgetMin")}/>
                  <InputField label="Budget Max (₹ Lakhs)" placeholder="Maximum budget" value={formData.budgetMax} onChange={set("budgetMax")}/>
                  <SelectField label="Quality Level" value={formData.qualityLevel} onChange={set("qualityLevel")} options={[{value:"economy",label:"Economy"},{value:"standard",label:"Standard"},{value:"premium",label:"Premium"},{value:"luxury",label:"Luxury"}]}/>
                  <SelectField label="Contract Type" value={formData.contractType} onChange={set("contractType")} options={[{value:"item-rate",label:"Item Rate Contract"},{value:"lumpsum",label:"Lump Sum Contract"},{value:"labour",label:"Labour Only"}]}/>
                  <InputField label="Project Timeline (Months)" placeholder="Duration in months" value={formData.timeline} onChange={set("timeline")}/>
                  <SelectField label="Project Location" value={formData.location} onChange={set("location")} options={[{value:"metro",label:"Metro City"},{value:"tier1",label:"Tier-1 City"},{value:"tier2",label:"Tier-2 City"},{value:"rural",label:"Rural Area"}]}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:24}}>
                  <button style={btnBack} onClick={()=>setStep(3)}>← Back</button>
                  <button style={{background:"linear-gradient(135deg,#16a34a,#15803d)",color:"#fff",border:"none",padding:"12px 28px",borderRadius:10,fontWeight:700,cursor:"pointer",fontSize:"0.9rem"}} onClick={calculate}>📊 Calculate Estimation</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // RESULTS
  if (screen==="results"&&results) {
    const r=results;
    return (
      <div style={{fontFamily:"'Segoe UI',sans-serif",minHeight:"100vh",background:"#f0f4f8"}}>
        <div style={{background:"#fff",borderBottom:"1px solid #e2e8f0",padding:"18px 32px",display:"flex",alignItems:"center",gap:14}}>
          <button onClick={()=>setScreen("form")} style={{background:"none",border:"1px solid #e2e8f0",color:"#64748b",padding:"7px 14px",borderRadius:7,cursor:"pointer",fontSize:"0.8rem"}}>← Edit</button>
          <div style={{width:34,height:34,background:"linear-gradient(135deg,#16a34a,#15803d)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>📊</div>
          <div>
            <h1 style={{margin:0,fontWeight:800,fontSize:"1.1rem",color:"#1e293b"}}>Estimation Results</h1>
            <p style={{margin:0,color:"#64748b",fontSize:"0.75rem"}}>Built-up: {formData.builtUpArea||"–"} sq.m × {formData.floors||"–"} floors | {formData.location||"–"} | {formData.qualityLevel||"–"} quality</p>
          </div>
          <button onClick={()=>setScreen("home")} style={{marginLeft:"auto",background:"none",border:"none",color:"#94a3b8",cursor:"pointer",fontSize:"1.1rem"}}>✕</button>
        </div>
        <div style={{maxWidth:1060,margin:"28px auto",padding:"0 20px"}}>
          {/* Summary */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:18,marginBottom:24}}>
            {[
              {label:"Total Project Cost",value:`₹${r.total}L`,sub:`₹${r.ratePerSqft}/sq.ft`,bg:"#f0fdf4",accent:"#16a34a",icon:"📈"},
              {label:"Material Cost",value:`₹${r.material}L`,sub:"69% of project cost",bg:"#eff6ff",accent:"#2563eb",icon:"📦"},
              {label:"Labour Cost",value:`₹${r.labour}L`,sub:"24% of project cost",bg:"#faf5ff",accent:"#7c3aed",icon:"👷"},
              {label:"GST & Contingency",value:`₹${r.gstContingency}L`,sub:`GST alone: ₹${r.gst}L`,bg:"#fff7ed",accent:"#ea580c",icon:"🧾"}
            ].map(c=>(
              <div key={c.label} style={{background:c.bg,borderRadius:14,padding:"22px",border:`1px solid ${c.accent}22`}}>
                <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:10,color:c.accent,fontWeight:600,fontSize:"0.8rem"}}><span>{c.icon}</span>{c.label}</div>
                <div style={{fontSize:"1.8rem",fontWeight:800,color:c.accent,marginBottom:3}}>{c.value}</div>
                <div style={{fontSize:"0.75rem",color:"#64748b"}}>{c.sub}</div>
              </div>
            ))}
          </div>
          {/* Detail Grids */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
            {[
              {title:"⛏️ Earthwork & Foundation",rows:[["Excavation",r.earthwork.excavation+" cu.m"],["Filling",r.earthwork.filling+" cu.m"],["PCC",r.earthwork.pcc+" cu.m"],["RCC Foundation",r.earthwork.rccFoundation+" cu.m"]]},
              {title:"🏛️ RCC Components",rows:[["Slab",r.rcc.slab+" cu.m"],["Beam",r.rcc.beam+" cu.m"],["Column",r.rcc.column+" cu.m"],["Steel Reinforcement",r.rcc.steel+" kg"]]},
              {title:"🧱 Masonry & Finishes",rows:[["Brickwork",r.masonry.brickwork+" cu.m"],["Plastering",r.masonry.plastering+" sq.m"],["Flooring",r.masonry.flooring+" sq.m"],["Painting",r.masonry.painting+" sq.m"]]},
              {title:"📦 Materials & Services",rows:[["Cement",r.materials.cement+" bags"],["Sand",r.materials.sand+" cu.m"],["Aggregate",r.materials.aggregate+" cu.m"],["Doors & Windows",r.materials.doorsWindows]]}
            ].map(sec=>(
              <div key={sec.title} style={{...card}}>
                <h3 style={{margin:"0 0 18px",fontWeight:700,color:"#1e293b",fontSize:"0.95rem"}}>{sec.title}</h3>
                {sec.rows.map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid #f1f5f9"}}>
                    <span style={{color:"#64748b",fontSize:"0.85rem"}}>{k}</span>
                    <span style={{fontWeight:600,color:"#1e293b",fontSize:"0.85rem"}}>{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:12,marginTop:22,flexWrap:"wrap"}}>
            <button style={btnPrimary} onClick={()=>{setStep(0);setFormData({plotArea:"",builtUpArea:"",soilType:"",sbc:"",groundwater:"",siteSlope:"",floors:"",floorHeight:"",structuralSystem:"",concreteGrade:"",steelGrade:"",slabType:"",foundationType:"",wallThickness:"",brickType:"",cementType:"",sandType:"",aggregate:"",flooring:"",paint:"",doorMaterial:"",windowMaterial:"",electricalLoad:"",lightPoints:"",powerPoints:"",waterSource:"",bathrooms:"",kitchens:"",tankCapacity:"",drainageSystem:"",budgetMin:"",budgetMax:"",qualityLevel:"",contractType:"",timeline:"",location:""});setScreen("form");}}>🔁 New Estimation</button>
            <button style={btnSecondary} onClick={()=>setScreen("templates")}>📋 Planning Templates</button>
          </div>
        </div>
      </div>
    );
  }
  return null;
}