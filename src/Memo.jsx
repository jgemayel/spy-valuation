const font = "'Inter', -apple-system, sans-serif";
const serif = "'Georgia', serif";
function Section({n,title,children}){return(<div style={{marginBottom:48}}><div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:16,borderBottom:"1px solid #DDD",paddingBottom:8}}><span style={{fontSize:13,color:"#AAA",fontFamily:font,fontWeight:600}}>{n}</span><h2 style={{fontSize:22,fontWeight:400,color:"#111",margin:0,fontFamily:serif}}>{title}</h2></div>{children}</div>);}
function P({children}){return <p style={{fontSize:14,lineHeight:1.8,color:"#666",margin:"0 0 14px 0",fontFamily:font,fontWeight:400}}>{children}</p>;}
function T({headers,rows}){return(<div style={{overflowX:"auto",marginBottom:24}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:font}}><thead><tr style={{borderBottom:"2px solid #333"}}>{headers.map((h,i)=><th key={i} style={{padding:"8px 10px",color:"#333",fontWeight:600,textAlign:i===0?"left":"right",fontSize:11,letterSpacing:0.5,textTransform:"uppercase"}}>{h}</th>)}</tr></thead><tbody>{rows.map((r,ri)=><tr key={ri} style={{borderBottom:"1px solid #E5E5E0",background:r.em?"#F5F5F0":undefined}}>{r.c.map((c,ci)=><td key={ci} style={{padding:"7px 10px",textAlign:ci===0?"left":"right",color:r.em?"#111":"#555",fontWeight:r.em?600:400}}>{c}</td>)}</tr>)}</tbody></table></div>);}
export default function Memo(){
  return (
    <div style={{background:"#FAFAF8",minHeight:"100vh",fontFamily:serif}}>
      <div style={{maxWidth:780,margin:"0 auto",padding:"48px 24px"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <p style={{fontSize:11,letterSpacing:4,color:"#AAA",textTransform:"uppercase",fontFamily:font,marginBottom:20}}>Confidential</p>
          <h1 style={{fontSize:36,fontWeight:400,color:"#111",margin:"0 0 6px 0"}}>SPDR S&P 500 ETF Trust</h1>
          <p style={{fontSize:15,color:"#888",fontStyle:"italic",margin:"0 0 4px 0"}}>The S&P 500 Index</p>
          <p style={{fontSize:12,color:"#BBB",fontFamily:font,margin:0}}>March 10, 2026 &middot; NYSE: SPY &middot; ~$590</p>
        </div>
        <div style={{borderTop:"2px solid #111",borderBottom:"2px solid #111",padding:"16px 0",textAlign:"center",marginBottom:48}}>
          <p style={{fontSize:11,letterSpacing:3,color:"#999",textTransform:"uppercase",fontFamily:font,margin:"0 0 6px 0"}}>Verdict</p>
          <p style={{fontSize:20,fontWeight:400,color:"#111",margin:"0 0 4px 0"}}>Slightly Above Fair Value</p>
          <p style={{fontSize:13,color:"#888",fontFamily:font,margin:0}}>P/E 28x vs 20Y avg 16-22x &middot; YTD flat &middot; 10Y CAGR 14.9% &middot; Expected forward return 6-10% annualized</p>
        </div>
        <Section n="" title="What This Means in Plain English">
          <P>SPY is the single most important investment product in the world. It tracks the S&P 500, the benchmark against which virtually all professional investors are measured. It holds 500 of the largest U.S. companies, weighted by market capitalization. When someone says "the market," they usually mean the S&P 500.</P>
          <P>The index has delivered a 10.1% compound annual return over the past 30 years and 14.9% over the past 10 years. The recent decade has been unusually strong, driven by the dominance of mega-cap technology. The top 10 holdings (Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta, Broadcom, Tesla, Berkshire Hathaway, Costco) represent roughly 35% of the index, the highest concentration in decades.</P>
          <P>At a P/E of 28x, the S&P is trading well above its 20-year average of 16-22x. It is not at bubble levels, but it is elevated. The conventional wisdom from valuation research (Shiller, GMO, AQR) suggests that buying the S&P 500 at elevated P/E ratios leads to lower forward returns. Specifically, at 28x earnings, the expected 10-year annualized real return is historically around 3-5%, implying nominal returns of 6-8% after inflation.</P>
          <P>For you as an investor, SPY is the gravitational center of any portfolio. The question is never whether to own it, but how much. At current valuations, the expected return is positive but moderate. This is not a market you should be aggressively overweight, but it is also not a market you should be sitting out.</P>
        </Section>
        <Section n="01" title="Index Overview">
          <T headers={["Metric","Value"]} rows={[
            {c:["Price (Mar 10, 2026)","~$590"]},{c:["AUM (SPY)","$600B+"]},{c:["Holdings","500 companies"]},
            {c:["Expense Ratio","0.09%"]},{c:["P/E Ratio","~28x"]},{c:["Dividend Yield","~1.3%"]},
            {c:["52-Week Range","$488 - $637"]},{c:["YTD Return","~flat"]},{c:["5Y Annualized","~13.7%"],em:true},
            {c:["10Y Annualized","~14.9%"],em:true},{c:["20Y Annualized","~10.7%"]},{c:["30Y Annualized","~10.1%"]},
          ]} />
        </Section>
        <Section n="02" title="Sector Composition">
          <T headers={["Sector","Weight","P/E","2025 Return"]} rows={[
            {c:["Technology","~31%","30x","+20%"],em:true},{c:["Financials","~13%","16x","+15%"]},
            {c:["Healthcare","~12%","18x","+5%"]},{c:["Consumer Discretionary","~10%","28x","+12%"]},
            {c:["Communication Services","~9%","20x","+18%"]},{c:["Industrials","~8%","22x","+10%"]},
            {c:["Consumer Staples","~6%","22x","+8%"]},{c:["Energy","~4%","12x","+25%"]},
            {c:["Materials","~2.5%","22x","+0%"]},{c:["Utilities","~2.5%","18x","+12%"]},{c:["Real Estate","~2%","35x","-5%"]},
          ]} />
        </Section>
        <Section n="03" title="Valuation Context">
          <T headers={["Period","Avg P/E","Current P/E","Assessment"]} rows={[
            {c:["1-Year Average","26.9x","28x","Slightly above"]},{c:["5-Year Average","22.9x","28x","22% premium"]},
            {c:["10-Year Average","20.8x","28x","35% premium"]},{c:["20-Year Average","16.4-22x","28x","Above range"],em:true},
          ]} />
          <P>The Shiller CAPE ratio (cyclically adjusted P/E) for the S&P 500 is currently around 35-37x, which is in the top decile historically. Research from multiple sources suggests that buying at CAPE above 30x has historically led to 10-year real returns of 2-4% annualized. This does not mean the market will crash, but it does mean expected returns from this entry point are below historical averages.</P>
          <T headers={["","Conservative","Base","Optimistic"]} rows={[
            {c:["Annual EPS Growth","5%","8%","12%"]},{c:["Terminal P/E","22x","25x","28x"]},
            {c:["Implied 2030 Price","$560","$728","$985"]},{c:["+ Cumul. Dividends","~$42","~$50","~$58"]},
            {c:["5Y Total Return","+2%","+32%","+77%"],em:true},{c:["Annualized","0.4%","5.7%","12.1%"],em:true},
          ]} />
        </Section>
        <Section n="04" title="Historical Performance">
          <T headers={["Year","S&P 500","Key Driver"]} rows={[
            {c:["2020","+18.4%","Pandemic recovery, Fed stimulus"]},{c:["2021","+28.7%","Reopening, strong earnings"]},
            {c:["2022","-18.1%","Rate hikes, inflation"],em:true},{c:["2023","+26.3%","AI rally, rate pause"]},
            {c:["2024","+24.9%","AI infrastructure, strong earnings"]},{c:["2025","~+20%","Broadening rally, rate cuts"]},
          ]} />
        </Section>
        <Section n="05" title="Key Risks">
          {[
            ["Valuation Overshoot","At 28x earnings, the market prices in strong growth continuing. A P/E compression to 22x (5-year average) would imply ~20% downside. This is not a prediction, but a mathematical reality of the starting valuation."],
            ["Iran Conflict / Oil Shock","Brent crude above $110 risks stagflation (slow growth + rising inflation), the worst possible environment for equities. Every $10/bbl oil increase reduces S&P 500 EPS by roughly $2-3."],
            ["Concentration Risk","Top 10 stocks are ~35% of the index. The S&P 500 is less diversified than it appears. A selloff in mega-cap tech would disproportionately drag the index."],
            ["Recession","Probability estimates vary, but the combination of high oil prices, geopolitical uncertainty, and tight monetary conditions creates a non-trivial recession risk. In a recession, the S&P typically falls 25-35% peak to trough."],
            ["Interest Rates","Higher-for-longer rates compress equity multiples by raising the discount rate on future earnings. The Fed's path is uncertain given conflicting inflation and growth signals."],
          ].map(([t,d],i)=><div key={i} style={{marginBottom:16}}><p style={{fontSize:13,fontWeight:600,color:"#333",margin:"0 0 4px 0",fontFamily:font}}>{t}</p><p style={{fontSize:13,color:"#888",lineHeight:1.65,margin:0,fontFamily:font}}>{d}</p></div>)}
        </Section>
        <div style={{borderTop:"1px solid #DDD",paddingTop:20}}><p style={{fontSize:11,color:"#BBB",lineHeight:1.7,fontFamily:font,fontStyle:"italic"}}>For informational and educational purposes only. Not investment advice.</p></div>
      </div>
    </div>
  );
}
