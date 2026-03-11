import { useState } from "react";
import Memo from "./Memo.jsx";
import Scenarios from "./Scenarios.jsx";
export default function App() {
  const [view, setView] = useState("landing");
  if (view === "landing") return <Landing onSelect={setView} />;
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", background: "#FAFAF8", minHeight: "100vh" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "#FAFAF8EE", backdropFilter: "blur(8px)", borderBottom: "1px solid #E5E5E0", padding: "10px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <button onClick={() => setView("landing")} style={{ background: "none", border: "none", cursor: "pointer", color: "#888", fontSize: 13, fontFamily: "'Inter', sans-serif", letterSpacing: 0.5, padding: 0 }}>&larr; Back</button>
        <div style={{ display: "flex", gap: 0 }}>
          {[{id:"memo",label:"Valuation Memo"},{id:"scenarios",label:"Scenario Analysis"}].map(t => (
            <button key={t.id} onClick={() => setView(t.id)} style={{ background: "none", color: view === t.id ? "#111" : "#999", border: "none", borderBottom: view === t.id ? "2px solid #111" : "2px solid transparent", padding: "8px 20px", fontSize: 13, fontFamily: "'Inter', sans-serif", fontWeight: view === t.id ? 600 : 400, cursor: "pointer", letterSpacing: 0.3 }}>{t.label}</button>
          ))}
        </div>
        <div style={{ width: 40 }} />
      </div>
      {view === "memo" && <Memo />}
      {view === "scenarios" && <Scenarios />}
    </div>
  );
}
function Landing({ onSelect }) {
  const [h, setH] = useState(null);
  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#FAFAF8", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32 }}>
      <div style={{ maxWidth: 720, width: "100%", textAlign: "center" }}>
        <p style={{ fontSize: 11, letterSpacing: 4, color: "#999", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", marginBottom: 24 }}>Investment Analysis</p>
        <h1 style={{ fontSize: 42, fontWeight: 400, color: "#111", margin: "0 0 8px 0", lineHeight: 1.15, letterSpacing: -0.5 }}>SPDR S&P 500 ETF</h1>
        <p style={{ fontSize: 16, color: "#888", margin: "0 0 4px 0", fontStyle: "italic" }}>NYSE: SPY</p>
        <div style={{ width: 40, height: 1, background: "#CCC", margin: "24px auto" }} />
        <p style={{ fontSize: 15, color: "#666", lineHeight: 1.7, margin: "0 0 8px 0" }}>S&P 500 Index Valuation & Market Scenario Modeling</p>
        <p style={{ fontSize: 13, color: "#AAA", fontFamily: "'Inter', sans-serif", margin: "0 0 48px 0" }}>March 10, 2026 &middot; Price: ~$590 &middot; P/E: 28x | AUM: $600B+</p>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { id: "memo", title: "Valuation Memo", desc: "Full fundamental analysis with historical context, valuation framework, key drivers, risk factors, and investment verdict." },
            { id: "scenarios", title: "Scenario Analysis", desc: "Interactive 5-year total return model. What $10,000 invested today becomes under different macro and earnings growth assumptions." },
          ].map(card => (
            <div key={card.id} onMouseEnter={() => setH(card.id)} onMouseLeave={() => setH(null)} onClick={() => onSelect(card.id)} style={{ flex: "1 1 300px", maxWidth: 340, background: "#FFF", border: `1px solid ${h === card.id ? "#111" : "#E5E5E0"}`, padding: "32px 28px", cursor: "pointer", transition: "all 0.2s ease", textAlign: "left" }}>
              <h2 style={{ fontSize: 20, fontWeight: 400, color: "#111", margin: "0 0 12px 0" }}>{card.title}</h2>
              <p style={{ fontSize: 13, color: "#888", lineHeight: 1.65, margin: "0 0 20px 0", fontFamily: "'Inter', sans-serif" }}>{card.desc}</p>
              <span style={{ fontSize: 12, color: h === card.id ? "#111" : "#AAA", fontFamily: "'Inter', sans-serif", fontWeight: 500, letterSpacing: 0.5, transition: "color 0.2s" }}>Open &rarr;</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48, padding: "14px 24px", background: "#F5F5F0", display: "inline-block" }}>
          <span style={{ fontSize: 13, fontFamily: "'Inter', sans-serif", color: "#555", fontWeight: 500 }}>Verdict: Slightly Above Fair Value</span>
          <span style={{ fontSize: 13, fontFamily: "'Inter', sans-serif", color: "#999", marginLeft: 12 }}>Elevated vs 20Y avg P/E of 16-22x, but earnings growth strong</span>
        </div>
        <p style={{ fontSize: 11, color: "#CCC", marginTop: 48, fontFamily: "'Inter', sans-serif" }}>For informational and educational purposes only. Not investment advice.</p>
      </div>
    </div>
  );
}
