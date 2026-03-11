import { useState } from "react";
const CP = 590;
const BASE_EPS = 21.16;
const font = "'Inter', -apple-system, sans-serif";
const scenarios = [
  {id:"recession",name:"Recession",sub:"Downturn, earnings contract",epsGrowth:[-8,-3,4,8,10],termPE:20,divs:[8.50,8.00,8.00,8.50,9.00],note:"U.S. enters recession driven by Iran conflict oil shock, rising rates, and consumer weakness. Earnings contract 10%+ before recovering. Multiple compresses to long-term average."},
  {id:"stag",name:"Stagnation",sub:"Flat earnings, muddling through",epsGrowth:[3,4,5,5,6],termPE:23,divs:[8.80,9.00,9.20,9.50,9.80],note:"No recession but no growth catalyst. Earnings grow in low single digits. Multiple gradually compresses toward historical norms as the AI premium fades."},
  {id:"base",name:"Base Case",sub:"Steady growth, AI lifts all boats",epsGrowth:[8,9,9,8,8],termPE:25,divs:[9.00,9.50,10.00,10.50,11.00],note:"U.S. economy avoids recession. Corporate earnings grow 8-9% driven by AI productivity gains, cost cutting, and moderate revenue growth. Multiple holds near 25x."},
  {id:"bull",name:"Bull Case",sub:"Goldilocks, broad earnings expansion",epsGrowth:[12,12,11,10,10],termPE:27,divs:[9.50,10.00,10.50,11.00,12.00],note:"Rate cuts accelerate. AI productivity gains boost corporate margins. Earnings growth broadens beyond tech. Market broadens and rerates higher."},
  {id:"super",name:"Super Bull",sub:"New secular bull market",epsGrowth:[15,14,13,12,11],termPE:30,divs:[10.00,10.50,11.50,12.50,13.50],note:"AI-driven productivity revolution lifts corporate earnings across all sectors. Rate cuts fuel revaluation. The S&P enters a new secular bull similar to the 1990s."}
];
function compute(s) {
  let eps = BASE_EPS;
  const yd = [];
  let cumDiv = 0;
  for (let i = 0; i < 5; i++) { eps = eps * (1 + s.epsGrowth[i] / 100); cumDiv += s.divs[i]; yd.push({ yr: 2026 + i, epsG: s.epsGrowth[i], eps: eps.toFixed(2), div: s.divs[i], cumDiv: cumDiv.toFixed(2) }); }
  const termPrice = eps * s.termPE;
  const totDiv = s.divs.reduce((a, b) => a + b, 0);
  const total = termPrice + totDiv;
  const totRet = (total / CP - 1) * 100;
  const ann = (Math.pow(total / CP, 0.2) - 1) * 100;
  return { yd, termPrice, totDiv, totRet, ann };
}
export default function Scenarios() {
  const [sel, setSel] = useState("base");
  const all = {};
  scenarios.forEach(s => { all[s.id] = compute(s); });
  const act = scenarios.find(s => s.id === sel);
  const ad = all[sel];
  return (
    <div style={{ background: "#FAFAF8", minHeight: "100vh", fontFamily: font }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ fontSize: 11, letterSpacing: 4, color: "#AAA", textTransform: "uppercase", marginBottom: 8 }}>Five-Year Total Return Analysis</p>
          <h1 style={{ fontSize: 32, fontWeight: 400, color: "#111", margin: "0 0 6px 0", fontFamily: "'Georgia', serif" }}>SPY (SPY)</h1>
          <p style={{ fontSize: 13, color: "#999" }}>Entry at ~$590 &middot; Broad market earnings + dividends + buyback support</p>
        </div>
        <div style={{ overflowX: "auto", marginBottom: 40 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ borderBottom: "2px solid #333" }}>
              {["Scenario", "Terminal P/E", "Price 2030", "Dividends", "Total Return", "Annualized"].map(h => (
                <th key={h} style={{ padding: "8px 10px", textAlign: h === "Scenario" ? "left" : "right", fontSize: 11, letterSpacing: 0.5, color: "#999", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {scenarios.map((s) => { const d = all[s.id]; const active = s.id === sel; return (
                <tr key={s.id} onClick={() => setSel(s.id)} style={{ cursor: "pointer", borderBottom: "1px solid #E5E5E0", background: active ? "#F5F5F0" : undefined, borderLeft: active ? "3px solid #111" : "3px solid transparent" }}>
                  <td style={{ padding: "10px" }}><span style={{ fontWeight: 600, color: "#111" }}>{s.name}</span><div style={{ fontSize: 11, color: "#999", marginTop: 2 }}>{s.sub}</div></td>
                  <td style={{ textAlign: "right", padding: "10px", color: "#555" }}>{s.termPE}x</td>
                  <td style={{ textAlign: "right", padding: "10px", fontWeight: 600, color: d.termPrice > CP ? "#111" : "#C00" }}>${Math.round(d.termPrice).toLocaleString()}</td>
                  <td style={{ textAlign: "right", padding: "10px", color: "#888" }}>${d.totDiv.toFixed(2)}</td>
                  <td style={{ textAlign: "right", padding: "10px", fontWeight: 700, color: d.totRet > 0 ? "#111" : "#C00" }}>{d.totRet > 0 ? "+" : ""}{d.totRet.toFixed(0)}%</td>
                  <td style={{ textAlign: "right", padding: "10px", fontWeight: 600, color: d.ann > 0 ? "#555" : "#C00" }}>{d.ann > 0 ? "+" : ""}{d.ann.toFixed(1)}%/yr</td>
                </tr>); })}
            </tbody>
          </table>
        </div>
        <div style={{ display: "flex", gap: 0, marginBottom: 24, borderBottom: "1px solid #E5E5E0" }}>
          {scenarios.map(s => (<button key={s.id} onClick={() => setSel(s.id)} style={{ background: "none", border: "none", borderBottom: sel === s.id ? "2px solid #111" : "2px solid transparent", padding: "8px 14px", fontSize: 12, fontWeight: sel === s.id ? 600 : 400, color: sel === s.id ? "#111" : "#999", cursor: "pointer" }}>{s.name}</button>))}
        </div>
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 22, fontWeight: 400, color: "#111", margin: "0 0 6px 0", fontFamily: "'Georgia', serif" }}>{act.name}: {act.sub}</h2>
          <p style={{ fontSize: 13, color: "#999", margin: "0 0 24px 0" }}>{act.note}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
            {[{ label: "Entry Price", val: `$590`, sub: "March 2026" },{ label: "Exit Price (2030)", val: `$${Math.round(ad.termPrice).toLocaleString()}`, sub: `${ad.termPrice > CP ? "+" : ""}${((ad.termPrice / CP - 1) * 100).toFixed(0)}% appreciation` },{ label: "Dividends Collected", val: `$${ad.totDiv.toFixed(2)}/sh`, sub: `${(ad.totDiv / CP * 100).toFixed(1)}% cumulative yield` },{ label: "5-Year Total Return", val: `${ad.totRet > 0 ? "+" : ""}${ad.totRet.toFixed(0)}%`, sub: `${ad.ann.toFixed(1)}% annualized` }].map((c, i) => (
              <div key={i} style={{ background: "#FFF", border: "1px solid #E5E5E0", padding: "16px 14px" }}>
                <p style={{ fontSize: 10, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", margin: "0 0 8px 0" }}>{c.label}</p>
                <p style={{ fontSize: 24, fontWeight: 600, color: "#111", margin: "0 0 4px 0" }}>{c.val}</p>
                <p style={{ fontSize: 11, color: "#999", margin: 0 }}>{c.sub}</p>
              </div>))}
          </div>
          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 8px 0" }}>Year-by-Year EPS</p>
          <div style={{ overflowX: "auto", marginBottom: 28 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr style={{ borderBottom: "2px solid #333" }}>{["Year","EPS Growth","EPS","Div/Sh","Cumul. Div"].map(h=>(<th key={h} style={{ padding: "8px 10px", textAlign: h === "Year" ? "left" : "right", fontSize: 11, letterSpacing: 0.5, color: "#999", fontWeight: 600 }}>{h}</th>))}</tr></thead>
              <tbody>{ad.yd.map((yr)=>(<tr key={yr.yr} style={{ borderBottom: "1px solid #E5E5E0" }}><td style={{ padding: "7px 10px", fontWeight: 600, color: "#333" }}>{yr.yr}</td><td style={{ textAlign: "right", padding: "7px 10px", color: yr.epsG < 0 ? "#C00" : "#555" }}>{yr.epsG > 0 ? "+" : ""}{yr.epsG}%</td><td style={{ textAlign: "right", padding: "7px 10px", fontWeight: 600, color: "#111" }}>${yr.eps}</td><td style={{ textAlign: "right", padding: "7px 10px", color: "#888" }}>${yr.div.toFixed(2)}</td><td style={{ textAlign: "right", padding: "7px 10px", fontWeight: 600, color: "#555" }}>${yr.cumDiv}</td></tr>))}</tbody>
            </table>
          </div>
          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 12px 0" }}>$10,000 Invested Today</p>
          {(()=>{const shares=10000/CP;const divInc=shares*ad.totDiv;const exitVal=shares*ad.termPrice;const total=exitVal+divInc;const profit=total-10000;return(<div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:16,marginBottom:28}}>{[{label:"Invested",val:"$10,000",sub:`${shares.toFixed(1)} shares`},{label:"Stock Value (2030)",val:`$${Math.round(exitVal).toLocaleString()}`,sub:`@ $${Math.round(ad.termPrice).toLocaleString()}/share`},{label:"Dividends Collected",val:`$${Math.round(divInc).toLocaleString()}`,sub:"Cash over 5 years"},{label:"Total Value",val:`$${Math.round(total).toLocaleString()}`,sub:`${profit>0?"+":""}$${Math.round(profit).toLocaleString()} profit`}].map((c,i)=>(<div key={i} style={{background:i===3?"#F5F5F0":"#FFF",border:"1px solid #E5E5E0",padding:"16px 14px"}}><p style={{fontSize:10,letterSpacing:1,color:"#AAA",textTransform:"uppercase",margin:"0 0 8px 0"}}>{c.label}</p><p style={{fontSize:22,fontWeight:600,color:i===3?(profit>0?"#111":"#C00"):"#111",margin:"0 0 4px 0"}}>{c.val}</p><p style={{fontSize:11,color:"#999",margin:0}}>{c.sub}</p></div>))}</div>);})()}
          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 12px 0" }}>All Scenarios ($10k invested)</p>
          {scenarios.map(s=>{const d=all[s.id];const shares=10000/CP;const total=shares*d.termPrice+shares*d.totDiv;const maxT=(()=>{const e=all[scenarios[scenarios.length-1].id];return 10000/CP*e.termPrice+10000/CP*e.totDiv;})();const w=Math.max(8,total/maxT*100);return(<div key={s.id} style={{marginBottom:10,cursor:"pointer"}} onClick={()=>setSel(s.id)}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}><span style={{fontSize:12,fontWeight:600,color:s.id===sel?"#111":"#888",width:110}}>{s.name}</span><span style={{fontSize:11,color:"#BBB",width:60}}>{s.termPE}x</span></div><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{height:24,width:`${w}%`,background:s.id===sel?"#111":"#CCC",borderRadius:2,display:"flex",alignItems:"center",paddingLeft:8,transition:"all 0.2s",minWidth:70}}><span style={{fontSize:12,fontWeight:700,color:"#FFF"}}>${Math.round(total).toLocaleString()}</span></div><span style={{fontSize:12,fontWeight:600,color:d.totRet>0?"#555":"#C00"}}>{d.totRet>0?"+":""}{d.totRet.toFixed(0)}%</span></div></div>);})}
        </div>
        <div style={{ borderTop: "2px solid #111", borderBottom: "2px solid #111", padding: "16px 0", marginTop: 32, marginBottom: 24 }}>
          <p style={{ fontSize: 13, color: "#555", lineHeight: 1.8, margin: 0 }}>The S&P 500 at 28x is above its 20-year average of 16-22x but within the 5-year range. You are paying a premium for quality. The base case delivers 7-8% annualized returns, roughly in line with the long-term historical average. The risk is a recession that brings the P/E back to 20x (implying ~25% downside). SPY is the anchor of any portfolio, not because it offers the most upside, but because it offers the best risk-adjusted compound over decades.</p>
        </div>
        <p style={{ fontSize: 11, color: "#CCC", fontStyle: "italic" }}>For informational and educational purposes only. Not investment advice.</p>
      </div>
    </div>
  );
}
