import { useState, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";

// ─── DATA ────────────────────────────────────────────────────────
const YEAR_STATS = {"1995":{"hotels":518,"rooms":122054},"2001":{"hotels":971,"rooms":224599},"2005":{"hotels":1021,"rooms":255685},"2011":{"hotels":1100,"rooms":293974},"2015":{"hotels":1142,"rooms":310197},"2019":{"hotels":1357,"rooms":361501},"2022":{"hotels":1425,"rooms":378566}};

const COUNTRY_2022 = {"Spain":755,"United States":143,"México":81,"Cuba":72,"Dominican Republic":66,"Germany":27,"Vietnam":23,"Morocco":20,"Croatia":20,"Portugal":19,"Greece":16,"Italy":15,"Jamaica":15,"Brazil":15,"Tunisia":11,"Cabo Verde":11,"Indonesia":8,"Bulgaria":7,"United Arab Emirates":7,"France":7};

const CHAIN_2022_HOTELS = {"Melia International Hotels/Sol Melia":349,"Grupo Barcelo":300,"Riu Hotels":95,"Iberostar Group":92,"Hoteles Globales":53,"Hyatt Hotels":51,"Fiesta/Palladium":37,"Excellence/Prinsotel/VIVA/Zafiro":33,"Be Live/Globalia Hotels":30,"AllSun Hotels":28,"Grupo Hipotels":28,"Blue Sea-Hotels":27,"Grupo Piñero":27,"Fergus Group":21,"HM HOTELS":21};

const CHAIN_2022_ROOMS = {"Melia International Hotels/Sol Melia":93984,"Grupo Barcelo":66940,"Riu Hotels":49364,"Iberostar Group":31713,"Grupo Piñero":13885,"Hyatt Hotels":13006,"Fiesta/Palladium":12067,"Hoteles Globales":10694,"Excellence/Prinsotel/VIVA/Zafiro":9036,"Be Live/Globalia Hotels":8608,"Fergus Group":6789,"Grupo Hipotels":6450,"AllSun Hotels":5586,"Blue Sea-Hotels":4677,"Valentin Hotels":4530};

const CAT_YEAR = {"1995":{"3":239,"4":154,"2":54,"5":50,"1":13,"SD":5,"5GL":3},"2001":{"4":405,"3":366,"2":55,"5":131,"1":9,"5GL":4,"SD":1},"2005":{"4":461,"2":54,"3":297,"5":187,"1":8,"5GL":12,"SD":2},"2011":{"4":532,"3":241,"2":35,"1":11,"5":267,"5GL":12,"SD":2},"2015":{"4":587,"3":216,"2":19,"SD":2,"5":301,"1":4,"5GL":13},"2019":{"4":653,"SD":3,"3":259,"2":24,"5":397,"1":5,"5GL":16},"2022":{"4":718,"3":237,"5":416,"SD":6,"2":25,"1":4,"5GL":19}};

const REG_YEAR = {"1995":{"Explotacio":83,"Filial":154,"Gestio":214,"Propietat":49,"Lloguer":9,"Unknown":9},"2001":{"Gestio":429,"Lloguer":107,"Propietat":212,"Filial":155,"Explotacio":68},"2005":{"Gestio":506,"Explotacio":37,"Lloguer":123,"Propietat":233,"Filial":122},"2011":{"Gestio":249,"Propietat":475,"Franquicia":100,"Lloguer":211,"Unknown":7,"Inversio":4,"Filial":3,"Independent (gestió)":51},"2015":{"Gestio":243,"Lloguer":216,"Franquicia":82,"Propietat":525,"Inversio":13,"Unknown":12,"Independent (gestió)":51},"2019":{"Gestio":367,"Propietat":617,"Lloguer":239,"Franquicia":49,"Independent":3,"Vinculat":7,"Inversio":26,"Independent (gestió)":49},"2022":{"Gestio":462,"Lloguer":257,"Franquicia":82,"Propietat":548,"Independent":25,"Inversio":2,"Independent (gestió)":49}};

const TIPO_2022 = {"Hotel":1231,"Aparthotel":105,"Apartament":58,"Unknown":27,"Rural":2,"Agroturismo":1,"Hostal":1};

const CLASS_YEAR = {"1995":{"B":291,"A":126,"D":36,"C":65},"2001":{"B":528,"A":199,"C":162,"D":82},"2005":{"C":165,"B":585,"D":91,"A":180},"2011":{"C":195,"B":615,"A":182,"D":107,"Unknown":1},"2015":{"C":228,"A":200,"B":629,"D":84,"Unknown":1},"2019":{"C":278,"D":104,"B":728,"A":247},"2022":{"A":268,"C":303,"B":722,"D":132}};

const CHAIN_EVOLUTION = {"Fiesta/Palladium":{"2022":37,"2015":42,"2019":47,"2005":42,"2011":47,"2001":42,"1995":32},"Hyatt Hotels":{"2022":51,"2019":5},"Hoteles Globales":{"2005":47,"2011":21,"1995":22,"2019":48,"2022":53,"2015":39},"Melia International Hotels/Sol Melia":{"2005":306,"2015":302,"2011":290,"2022":349,"2001":340,"2019":324,"1995":205},"Grupo Barcelo":{"2022":300,"2019":211,"2015":160,"2005":120,"2001":111,"2011":172,"1995":36},"AllSun Hotels":{"2001":8,"2005":6,"2011":13,"2019":31,"2022":28,"2015":28},"Iberostar Group":{"1995":15,"2005":93,"2019":100,"2022":92,"2011":90,"2015":83,"2001":61},"Be Live/Globalia Hotels":{"2019":31,"2022":30,"2011":17,"2015":26,"2001":5,"2005":15},"Riu Hotels":{"2001":96,"1995":61,"2015":95,"2011":109,"2005":109,"2022":95,"2019":101},"Excellence/Prinsotel/VIVA/Zafiro":{"2022":33,"2015":18,"2019":29,"2011":18,"2005":25,"2001":24,"1995":7}};

const COASTAL_YEAR = {"1995":{1:417,0:101},"2001":{1:727,0:244},"2005":{0:256,1:765},"2011":{0:302,1:797},"2015":{0:312,1:829},"2019":{0:382,1:975},"2022":{1:990,0:435}};
const URBAN_YEAR = {"1995":{0:327,1:191},"2001":{0:610,1:361},"2005":{1:345,0:676},"2011":{1:377,0:722},"2015":{1:428,0:713},"2019":{1:525,0:832},"2022":{1:571,0:854}};

// ─── PALETTES ────────────────────────────────────────────────────
const ACCENT = "#E8590C";
const BG = "#0F0F0F";
const CARD = "#1A1A1A";
const BORDER = "#2A2A2A";
const TEXT = "#E5E5E5";
const MUTED = "#888";
const CHART_COLORS = ["#E8590C","#F59E0B","#10B981","#3B82F6","#8B5CF6","#EC4899","#06B6D4","#84CC16","#F97316","#6366F1","#14B8A6","#EF4444"];
const CAT_COLORS = {"1":"#94A3B8","2":"#64748B","3":"#F59E0B","4":"#3B82F6","5":"#E8590C","5GL":"#EF4444","SD":"#525252"};
const REG_COLORS = {"Propietat":"#E8590C","Gestio":"#3B82F6","Lloguer":"#F59E0B","Franquicia":"#10B981","Filial":"#8B5CF6","Explotacio":"#EC4899","Independent (gestió)":"#06B6D4","Independent":"#14B8A6","Inversio":"#84CC16","Vinculat":"#6366F1","Unknown":"#525252"};
const CLS_COLORS = {"A":"#E8590C","B":"#3B82F6","C":"#F59E0B","D":"#525252"};

const YEARS = [1995,2001,2005,2011,2015,2019,2022];
const SHORT_NAMES = {"Melia International Hotels/Sol Melia":"Meliá","Grupo Barcelo":"Barceló","Riu Hotels":"Riu","Iberostar Group":"Iberostar","Hoteles Globales":"Globales","Hyatt Hotels":"Hyatt","Fiesta/Palladium":"Palladium","Excellence/Prinsotel/VIVA/Zafiro":"Excellence/VIVA","Be Live/Globalia Hotels":"Be Live","AllSun Hotels":"AllSun","Grupo Hipotels":"Hipotels","Blue Sea-Hotels":"Blue Sea","Grupo Piñero":"Piñero","Fergus Group":"Fergus","HM HOTELS":"HM Hotels","Valentin Hotels":"Valentín"};
const shorten = (n) => SHORT_NAMES[n] || n;

// ─── DERIVED DATA ────────────────────────────────────────────────
const timelineData = YEARS.map(y => ({year:y, hotels:YEAR_STATS[y].hotels, rooms:YEAR_STATS[y].rooms, avgRooms: Math.round(YEAR_STATS[y].rooms/YEAR_STATS[y].hotels)}));

const countryData = Object.entries(COUNTRY_2022).map(([k,v])=>({name:k,hotels:v})).sort((a,b)=>b.hotels-a.hotels);

const chainHotelData = Object.entries(CHAIN_2022_HOTELS).map(([k,v])=>({name:shorten(k),hotels:v})).sort((a,b)=>b.hotels-a.hotels);
const chainRoomData = Object.entries(CHAIN_2022_ROOMS).map(([k,v])=>({name:shorten(k),rooms:v})).sort((a,b)=>b.rooms-a.rooms);

const catTimeData = YEARS.map(y => {
  const d = CAT_YEAR[y];
  return {year:y, "1★":d["1"]||0, "2★":d["2"]||0, "3★":d["3"]||0, "4★":d["4"]||0, "5★":d["5"]||0, "5GL":d["5GL"]||0};
});

const regTimeData = YEARS.map(y => {
  const d = REG_YEAR[y];
  return {year:y, Propietat:d.Propietat||0, Gestio:d.Gestio||0, Lloguer:d.Lloguer||0, Franquicia:d.Franquicia||0, Other:(d.Filial||0)+(d.Explotacio||0)+(d["Independent (gestió)"]||0)+(d.Independent||0)+(d.Inversio||0)+(d.Vinculat||0)+(d.Unknown||0)};
});

const tipoData = Object.entries(TIPO_2022).filter(([k])=>k!=="Unknown").map(([k,v])=>({name:k,value:v})).sort((a,b)=>b.value-a.value);

const classTimeData = YEARS.map(y => {
  const d = CLASS_YEAR[y];
  return {year:y, A:d.A||0, B:d.B||0, C:d.C||0, D:d.D||0};
});

const chainEvoData = YEARS.map(y => {
  const row = {year:y};
  Object.entries(CHAIN_EVOLUTION).forEach(([chain, vals]) => { row[shorten(chain)] = vals[y]||0; });
  return row;
});
const evoChains = Object.keys(CHAIN_EVOLUTION).map(shorten);

const locTimeData = YEARS.map(y => ({year:y, coastal:COASTAL_YEAR[y]?.[1]||0, inland:COASTAL_YEAR[y]?.[0]||0, urban:URBAN_YEAR[y]?.[1]||0, nonUrban:URBAN_YEAR[y]?.[0]||0}));

// ─── COMPONENTS ──────────────────────────────────────────────────
const KPI = ({label, value, sub}) => (
  <div style={{background:CARD, border:`1px solid ${BORDER}`, borderRadius:8, padding:"16px 20px", flex:"1 1 0"}}>
    <div style={{color:MUTED, fontSize:11, textTransform:"uppercase", letterSpacing:1, marginBottom:4, fontFamily:"'DM Mono', monospace"}}>{label}</div>
    <div style={{color:ACCENT, fontSize:28, fontWeight:700, lineHeight:1.1, fontFamily:"'Space Grotesk', sans-serif"}}>{value}</div>
    {sub && <div style={{color:MUTED, fontSize:12, marginTop:4}}>{sub}</div>}
  </div>
);

const Section = ({title, children, span}) => (
  <div style={{background:CARD, border:`1px solid ${BORDER}`, borderRadius:8, padding:20, gridColumn: span ? `span ${span}` : undefined}}>
    <h3 style={{color:TEXT, fontSize:13, fontWeight:600, textTransform:"uppercase", letterSpacing:1.5, marginBottom:16, fontFamily:"'DM Mono', monospace", borderBottom:`2px solid ${ACCENT}`, paddingBottom:8, display:"inline-block"}}>{title}</h3>
    {children}
  </div>
);

const CustomTooltip = ({active, payload, label}) => {
  if (!active || !payload) return null;
  return (
    <div style={{background:"#1e1e1e", border:`1px solid ${BORDER}`, borderRadius:6, padding:"10px 14px", fontSize:12, color:TEXT}}>
      <div style={{fontWeight:600, marginBottom:6, color:ACCENT}}>{label}</div>
      {payload.map((p,i)=>(<div key={i} style={{display:"flex", alignItems:"center", gap:6, marginBottom:2}}>
        <span style={{width:8,height:8,borderRadius:2,background:p.color,display:"inline-block"}}/>
        <span style={{color:MUTED}}>{p.name}:</span>
        <span style={{fontWeight:600}}>{typeof p.value==="number" ? p.value.toLocaleString() : p.value}</span>
      </div>))}
    </div>
  );
};

const TABS = ["Overview", "Chains", "Categories & Regimes", "Geography"];

export default function Dashboard() {
  const [tab, setTab] = useState(0);

  const totalHotels2022 = YEAR_STATS["2022"].hotels;
  const totalRooms2022 = YEAR_STATS["2022"].rooms;
  const countriesCount = Object.keys(COUNTRY_2022).length;
  const chainsCount = Object.keys(CHAIN_2022_HOTELS).length;
  const growthHotels = ((totalHotels2022 - YEAR_STATS["1995"].hotels) / YEAR_STATS["1995"].hotels * 100).toFixed(0);
  const growthRooms = ((totalRooms2022 - YEAR_STATS["1995"].rooms) / YEAR_STATS["1995"].rooms * 100).toFixed(0);

  return (
    <div style={{background:BG, minHeight:"100vh", color:TEXT, fontFamily:"'Space Grotesk', system-ui, sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>

      {/* Header */}
      <div style={{padding:"28px 32px 0", borderBottom:`1px solid ${BORDER}`}}>
        <div style={{display:"flex", alignItems:"baseline", gap:12, marginBottom:4}}>
          <h1 style={{fontSize:22, fontWeight:700, color:TEXT, margin:0}}>DBCH</h1>
          <span style={{color:ACCENT, fontSize:13, fontWeight:500, fontFamily:"'DM Mono', monospace"}}>Database of Hotel Chains</span>
        </div>
        <p style={{color:MUTED, fontSize:12, margin:"4px 0 16px", fontFamily:"'DM Mono', monospace"}}>
          Balearic Islands-based hotel chains · 7,534 records · 1995–2022
        </p>
        <div style={{display:"flex", gap:0}}>
          {TABS.map((t,i)=>(
            <button key={i} onClick={()=>setTab(i)} style={{
              background: i===tab ? CARD : "transparent",
              color: i===tab ? ACCENT : MUTED,
              border:"none", borderBottom: i===tab ? `2px solid ${ACCENT}` : "2px solid transparent",
              padding:"10px 20px", fontSize:12, fontWeight:600, cursor:"pointer",
              fontFamily:"'DM Mono', monospace", textTransform:"uppercase", letterSpacing:1,
              transition:"all 0.2s"
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{padding:"24px 32px", maxWidth:1400, margin:"0 auto"}}>

        {/* ══════════ OVERVIEW ══════════ */}
        {tab === 0 && (
          <div style={{display:"flex", flexDirection:"column", gap:20}}>
            <div style={{display:"flex", gap:12, flexWrap:"wrap"}}>
              <KPI label="Hotels (2022)" value={totalHotels2022.toLocaleString()} sub={`+${growthHotels}% since 1995`}/>
              <KPI label="Rooms (2022)" value={totalRooms2022.toLocaleString()} sub={`+${growthRooms}% since 1995`}/>
              <KPI label="Countries" value={countriesCount} sub="in 2022"/>
              <KPI label="Chains tracked" value={chainsCount} sub="in 2022"/>
              <KPI label="Avg rooms/hotel" value={Math.round(totalRooms2022/totalHotels2022)} sub="2022"/>
            </div>

            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
              <Section title="Hotels & rooms over time">
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                    <XAxis dataKey="year" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <YAxis yAxisId="h" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <YAxis yAxisId="r" orientation="right" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Legend wrapperStyle={{fontSize:11, color:MUTED}}/>
                    <Area yAxisId="r" type="monotone" dataKey="rooms" fill="#3B82F620" stroke="#3B82F6" strokeWidth={2} name="Rooms"/>
                    <Area yAxisId="h" type="monotone" dataKey="hotels" fill={`${ACCENT}30`} stroke={ACCENT} strokeWidth={2} name="Hotels"/>
                  </AreaChart>
                </ResponsiveContainer>
              </Section>

              <Section title="Top 20 countries (2022)">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={countryData.slice(0,12)} layout="vertical" margin={{left:80}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                    <XAxis type="number" tick={{fill:MUTED, fontSize:10}} stroke={BORDER}/>
                    <YAxis type="category" dataKey="name" tick={{fill:MUTED, fontSize:10}} stroke={BORDER} width={75}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Bar dataKey="hotels" fill={ACCENT} radius={[0,4,4,0]} barSize={14}/>
                  </BarChart>
                </ResponsiveContainer>
              </Section>

              <Section title="Typology distribution (2022)">
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={tipoData} cx="50%" cy="50%" outerRadius={95} innerRadius={50} dataKey="value" nameKey="name" label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`} labelLine={false} style={{fontSize:10}}>
                      {tipoData.map((_,i)=>(<Cell key={i} fill={CHART_COLORS[i%CHART_COLORS.length]}/>))}
                    </Pie>
                    <Tooltip/>
                  </PieChart>
                </ResponsiveContainer>
              </Section>

              <Section title="Coastal vs urban over time">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={locTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                    <XAxis dataKey="year" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <YAxis tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Legend wrapperStyle={{fontSize:10}}/>
                    <Bar dataKey="coastal" fill="#3B82F6" name="Coastal" stackId="a" barSize={20}/>
                    <Bar dataKey="inland" fill="#1E3A5F" name="Inland" stackId="a" barSize={20}/>
                    <Bar dataKey="urban" fill={ACCENT} name="Urban" stackId="b" barSize={20}/>
                    <Bar dataKey="nonUrban" fill="#5C2508" name="Non-urban" stackId="b" barSize={20}/>
                  </BarChart>
                </ResponsiveContainer>
              </Section>
            </div>
          </div>
        )}

        {/* ══════════ CHAINS ══════════ */}
        {tab === 1 && (
          <div style={{display:"flex", flexDirection:"column", gap:20}}>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
              <Section title="Top chains by hotel count (2022)">
                <ResponsiveContainer width="100%" height={340}>
                  <BarChart data={chainHotelData} layout="vertical" margin={{left:90}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                    <XAxis type="number" tick={{fill:MUTED, fontSize:10}} stroke={BORDER}/>
                    <YAxis type="category" dataKey="name" tick={{fill:MUTED, fontSize:10}} stroke={BORDER} width={85}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Bar dataKey="hotels" fill={ACCENT} radius={[0,4,4,0]} barSize={14}/>
                  </BarChart>
                </ResponsiveContainer>
              </Section>

              <Section title="Top chains by room count (2022)">
                <ResponsiveContainer width="100%" height={340}>
                  <BarChart data={chainRoomData} layout="vertical" margin={{left:90}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                    <XAxis type="number" tick={{fill:MUTED, fontSize:10}} stroke={BORDER} tickFormatter={v=>v>=1000?`${(v/1000).toFixed(0)}k`:v}/>
                    <YAxis type="category" dataKey="name" tick={{fill:MUTED, fontSize:10}} stroke={BORDER} width={85}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Bar dataKey="rooms" fill="#3B82F6" radius={[0,4,4,0]} barSize={14}/>
                  </BarChart>
                </ResponsiveContainer>
              </Section>
            </div>

            <Section title="Chain portfolio evolution (1995–2022)" span={2}>
              <ResponsiveContainer width="100%" height={340}>
                <LineChart data={chainEvoData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                  <XAxis dataKey="year" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                  <YAxis tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                  <Tooltip content={<CustomTooltip/>}/>
                  <Legend wrapperStyle={{fontSize:10}}/>
                  {evoChains.map((c,i)=>(
                    <Line key={c} type="monotone" dataKey={c} stroke={CHART_COLORS[i%CHART_COLORS.length]} strokeWidth={2} dot={{r:3}} connectNulls/>
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </Section>
          </div>
        )}

        {/* ══════════ CATEGORIES & REGIMES ══════════ */}
        {tab === 2 && (
          <div style={{display:"flex", flexDirection:"column", gap:20}}>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
              <Section title="Star category evolution">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={catTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                    <XAxis dataKey="year" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <YAxis tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Legend wrapperStyle={{fontSize:10}}/>
                    {["5GL","5★","4★","3★","2★","1★"].map(k=>(
                      <Area key={k} type="monotone" dataKey={k} stackId="1" fill={CAT_COLORS[k.replace("★","")]||CAT_COLORS[k]} stroke={CAT_COLORS[k.replace("★","")]||CAT_COLORS[k]} fillOpacity={0.7}/>
                    ))}
                  </AreaChart>
                </ResponsiveContainer>
              </Section>

              <Section title="Management regime evolution">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={regTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                    <XAxis dataKey="year" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <YAxis tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Legend wrapperStyle={{fontSize:10}}/>
                    {["Propietat","Gestio","Lloguer","Franquicia","Other"].map(k=>(
                      <Area key={k} type="monotone" dataKey={k} stackId="1" fill={REG_COLORS[k]||"#525252"} stroke={REG_COLORS[k]||"#525252"} fillOpacity={0.7}/>
                    ))}
                  </AreaChart>
                </ResponsiveContainer>
              </Section>
            </div>

            <Section title="Classification (A/B/C/D) evolution" span={2}>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={classTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                  <XAxis dataKey="year" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                  <YAxis tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                  <Tooltip content={<CustomTooltip/>}/>
                  <Legend wrapperStyle={{fontSize:10}}/>
                  {["A","B","C","D"].map(k=>(
                    <Area key={k} type="monotone" dataKey={k} stackId="1" fill={CLS_COLORS[k]} stroke={CLS_COLORS[k]} fillOpacity={0.7}/>
                  ))}
                </AreaChart>
              </ResponsiveContainer>
            </Section>

            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
              <Section title="2022 category breakdown">
                <div style={{display:"flex", flexDirection:"column", gap:6}}>
                  {["5GL","5","4","3","2","1"].map(cat => {
                    const count = CAT_YEAR["2022"][cat]||0;
                    const pct = (count/totalHotels2022*100).toFixed(1);
                    return (
                      <div key={cat} style={{display:"flex", alignItems:"center", gap:8}}>
                        <span style={{width:40, textAlign:"right", fontSize:12, color:MUTED, fontFamily:"'DM Mono', monospace"}}>{cat==="5GL"?"5GL":cat+"★"}</span>
                        <div style={{flex:1, height:18, background:BORDER, borderRadius:4, overflow:"hidden"}}>
                          <div style={{width:`${pct}%`, height:"100%", background:CAT_COLORS[cat], borderRadius:4, transition:"width 0.5s"}}/>
                        </div>
                        <span style={{width:60, fontSize:11, color:TEXT, fontFamily:"'DM Mono', monospace"}}>{count} ({pct}%)</span>
                      </div>
                    );
                  })}
                </div>
              </Section>

              <Section title="2022 regime breakdown">
                <div style={{display:"flex", flexDirection:"column", gap:6}}>
                  {Object.entries(REG_YEAR["2022"]).sort((a,b)=>b[1]-a[1]).map(([reg, count]) => {
                    const pct = (count/totalHotels2022*100).toFixed(1);
                    return (
                      <div key={reg} style={{display:"flex", alignItems:"center", gap:8}}>
                        <span style={{width:100, textAlign:"right", fontSize:11, color:MUTED, fontFamily:"'DM Mono', monospace", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{reg}</span>
                        <div style={{flex:1, height:18, background:BORDER, borderRadius:4, overflow:"hidden"}}>
                          <div style={{width:`${pct}%`, height:"100%", background:REG_COLORS[reg]||"#525252", borderRadius:4, transition:"width 0.5s"}}/>
                        </div>
                        <span style={{width:65, fontSize:11, color:TEXT, fontFamily:"'DM Mono', monospace"}}>{count} ({pct}%)</span>
                      </div>
                    );
                  })}
                </div>
              </Section>
            </div>
          </div>
        )}

        {/* ══════════ GEOGRAPHY ══════════ */}
        {tab === 3 && (
          <div style={{display:"flex", flexDirection:"column", gap:20}}>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
              <Section title="Top 20 countries by hotels (2022)">
                <div style={{display:"flex", flexDirection:"column", gap:4, maxHeight:500, overflowY:"auto"}}>
                  {countryData.map((c,i) => {
                    const pct = (c.hotels/totalHotels2022*100).toFixed(1);
                    return (
                      <div key={c.name} style={{display:"flex", alignItems:"center", gap:8}}>
                        <span style={{width:16, fontSize:10, color:MUTED, textAlign:"right", fontFamily:"'DM Mono', monospace"}}>{i+1}</span>
                        <span style={{width:130, fontSize:11, color:TEXT, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{c.name}</span>
                        <div style={{flex:1, height:16, background:BORDER, borderRadius:3, overflow:"hidden"}}>
                          <div style={{width:`${(c.hotels/countryData[0].hotels*100)}%`, height:"100%", background: i===0 ? ACCENT : i<5 ? "#3B82F6" : "#1E3A5F", borderRadius:3}}/>
                        </div>
                        <span style={{width:70, fontSize:10, color:MUTED, fontFamily:"'DM Mono', monospace"}}>{c.hotels} ({pct}%)</span>
                      </div>
                    );
                  })}
                </div>
              </Section>

              <Section title="Coastal & urban share over time">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={locTimeData.map(d=>({
                    year:d.year,
                    "% Coastal": ((d.coastal/(d.coastal+d.inland))*100).toFixed(1)*1,
                    "% Urban": ((d.urban/(d.urban+d.nonUrban))*100).toFixed(1)*1,
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                    <XAxis dataKey="year" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                    <YAxis domain={[0,100]} tick={{fill:MUTED, fontSize:11}} stroke={BORDER} tickFormatter={v=>`${v}%`}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Legend wrapperStyle={{fontSize:11}}/>
                    <Line type="monotone" dataKey="% Coastal" stroke="#3B82F6" strokeWidth={2.5} dot={{r:4}}/>
                    <Line type="monotone" dataKey="% Urban" stroke={ACCENT} strokeWidth={2.5} dot={{r:4}}/>
                  </LineChart>
                </ResponsiveContainer>
                <div style={{marginTop:16}}>
                  <p style={{color:MUTED, fontSize:11, lineHeight:1.6, fontFamily:"'DM Mono', monospace"}}>
                    Spain dominates the dataset with 53% of all hotels in 2022 (755 properties), reflecting the Balearic Islands origin of most tracked chains. The Caribbean and Latin America form the second major cluster: México (81), Cuba (72), and Dominican Republic (66). European expansion targets include Germany, Croatia, Portugal, and Greece. Coastal locations account for ~69% of properties, while urban properties have grown from 37% (1995) to 40% (2022).
                  </p>
                </div>
              </Section>
            </div>

            <Section title="Average rooms per hotel over time">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/>
                  <XAxis dataKey="year" tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                  <YAxis tick={{fill:MUTED, fontSize:11}} stroke={BORDER}/>
                  <Tooltip content={<CustomTooltip/>}/>
                  <Bar dataKey="avgRooms" fill={ACCENT} radius={[4,4,0,0]} barSize={36} name="Avg rooms/hotel"/>
                </BarChart>
              </ResponsiveContainer>
            </Section>
          </div>
        )}
      </div>

      <div style={{textAlign:"center", padding:"24px 0 32px", color:"#444", fontSize:10, fontFamily:"'DM Mono', monospace"}}>
        DBCH Dashboard · Data: BASE_DADES · 7,534 records (1995–2022)
      </div>
    </div>
  );
}
