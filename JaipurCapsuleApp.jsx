import { useState, useEffect } from "react";

const CITY = {
  name: "Jaipur",
  subtitle: "गुलाबी शहर",
  tagline: "The Pink City",
  heroLine: "The real Jaipur.",
  heroSub: "Hidden gems, local routes, food secrets & emergency info — curated for every hostel guest.",
};

const GEMS = [
  { emoji:"🪜", title:"Panna Mian ki Baoli", tag:"GEM", tagColor:"#E8470A", desc:"3-storey stepwell near Amber. Go at 7 AM — completely alone. Rajput geometry. Best photo secret in the city.", meta:["Free","7–9 AM only"], map:"https://maps.google.com/?q=Panna+Mian+ki+Baoli+Jaipur" },
  { emoji:"🗼", title:"Isarlat Tower", tag:"GEM", tagColor:"#E8470A", desc:"7-storey minaret, Tripolia Bazar. Climb for 360° walled city views. ₹10. Zero tourists ever.", meta:["₹10","Any time"], map:"https://maps.google.com/?q=Isarlat+Tower+Jaipur" },
  { emoji:"🐒", title:"Galta Ji Monkey Temple", tag:"GEM", tagColor:"#E8470A", desc:"Natural kund in a gorge. Pilgrims at dawn. Ridge view of Jaipur is unreal. Tourists skip it every time.", meta:["₹50","Sunrise"], map:"https://maps.google.com/?q=Galtaji+Temple+Jaipur" },
  { emoji:"⛩️", title:"Gatore ki Chhatriyan", tag:"SECRET", tagColor:"#7B5EA7", desc:"Royal maharaja cenotaphs. Marble carved, nobody visits. ₹20 tip — caretaker unlocks the gate. Surreal silence.", meta:["₹20 tip","Morning"], map:"https://maps.google.com/?q=Gatore+ki+Chhatriyan+Jaipur" },
  { emoji:"🌿", title:"Vidyadhar ka Bagh", tag:"SECRET", tagColor:"#7B5EA7", desc:"Garden by Jaipur's own architect. Symmetrical, empty, near Jal Mahal. Completely ignored by guidebooks.", meta:["Free","9 AM–5 PM"], map:"https://maps.google.com/?q=Vidyadhar+Garden+Jaipur" },
  { emoji:"🐪", title:"Chandpole Gate at 6 PM", tag:"LOCAL", tagColor:"#4A7C4E", desc:"Camel carts, lamp lighting, gate glowing. Cinematic every single evening. Zero tourists. Old Jaipur unchanged.", meta:["Free","6 PM"], map:"https://maps.google.com/?q=Chandpole+Gate+Jaipur" },
  { emoji:"🎨", title:"Sanganer Village", tag:"LOCAL", tagColor:"#4A7C4E", desc:"Block printing, 400 years old. Walk into any workshop. Buy direct: ₹200 vs ₹2000 in city shops.", meta:["Free entry","15 km south"], map:"https://maps.google.com/?q=Sanganer+Jaipur" },
  { emoji:"🦚", title:"Sisodia Rani Ka Bagh", tag:"LOCAL", tagColor:"#4A7C4E", desc:"Terraced Mughal garden, Radha-Krishna murals, peacocks roaming freely. Empty on weekdays.", meta:["₹50","Morning"], map:"https://maps.google.com/?q=Sisodia+Rani+Garden+Jaipur" },
];

const ITINS = [
  { label:"1 Day", title:"Essential Jaipur", stops:[
    { time:"6:30 AM", place:"Panna Mian Baoli", note:"sunrise — completely alone", map:"https://maps.google.com/?q=Panna+Mian+ki+Baoli+Jaipur" },
    { time:"8:30 AM", place:"Amber Fort", note:"beat the heat — Jeep up ₹150", map:"https://maps.google.com/?q=Amber+Fort+Jaipur" },
    { time:"11 AM", place:"Jaigarh Fort", note:"via the secret tunnel", map:"https://maps.google.com/?q=Jaigarh+Fort+Jaipur" },
    { time:"1 PM", place:"Lunch near Hawa Mahal", note:"Mahal restaurant, shaded rooftop", map:"https://maps.google.com/?q=Hawa+Mahal+Jaipur" },
    { time:"2:30 PM", place:"Hawa Mahal + Jantar Mantar", note:"combo visit", map:"https://maps.google.com/?q=Jantar+Mantar+Jaipur" },
    { time:"5:30 PM", place:"Nahargarh sunset", note:"best view in the city", map:"https://maps.google.com/?q=Nahargarh+Fort+Jaipur" },
    { time:"9 PM", place:"Hawa Mahal lit up", note:"cross road, stare up — free", map:"https://maps.google.com/?q=Hawa+Mahal+Jaipur" },
  ], backup:"Amber closed? → Nahargarh + Isarlat + Pink City walk" },
  { label:"Day 2", title:"Forts & Hidden Gardens", stops:[
    { time:"7 AM", place:"Galta Ji sunrise", note:"monkeys + ridge views", map:"https://maps.google.com/?q=Galtaji+Temple+Jaipur" },
    { time:"9:30 AM", place:"Amber → Jaigarh", note:"via tunnel connecting both forts", map:"https://maps.google.com/?q=Amber+Fort+Jaipur" },
    { time:"2:30 PM", place:"Sisodia Rani Bagh", note:"peacocks + Jal Mahal detour", map:"https://maps.google.com/?q=Sisodia+Rani+Garden+Jaipur" },
    { time:"8 PM", place:"Rajasthane Kitchen", note:"rooftop fairy lights, Chef Bhati Ji", map:"https://maps.google.com/?q=Rajasthane+Kitchen+Bani+Park+Jaipur" },
  ], backup:"Amber crowded? → Vidyadhar Bagh + Kanak Vrindavan" },
  { label:"Day 3", title:"Slow & Local", stops:[
    { time:"7:30 AM", place:"Lassiwala, MI Rd", note:"before noon — closes after!", map:"https://maps.google.com/?q=Lassiwala+MI+Road+Jaipur" },
    { time:"9 AM", place:"Sanganer Village", note:"block printing workshops", map:"https://maps.google.com/?q=Sanganer+Jaipur" },
    { time:"11 AM", place:"Gatore ki Chhatriyan", note:"royal cenotaphs, ₹20 tip", map:"https://maps.google.com/?q=Gatore+ki+Chhatriyan+Jaipur" },
    { time:"3 PM", place:"Johari Bazar", note:"gems — haggle hard", map:"https://maps.google.com/?q=Johari+Bazaar+Jaipur" },
    { time:"9 PM", place:"Hawa Mahal at night", note:"final look — never gets old", map:"https://maps.google.com/?q=Hawa+Mahal+Jaipur" },
  ], backup:null },
  { label:"📸 Photo", title:"Photographer's Route", stops:[
    { time:"6 AM", place:"Jal Mahal sunrise", note:"reflection shot — be early", map:"https://maps.google.com/?q=Jal+Mahal+Jaipur" },
    { time:"7:30 AM", place:"Panna Baoli", note:"low angle, portrait — alone", map:"https://maps.google.com/?q=Panna+Mian+ki+Baoli+Jaipur" },
    { time:"9:30 AM", place:"Amber Sheesh Mahal", note:"bring a flashlight!", map:"https://maps.google.com/?q=Amber+Fort+Jaipur" },
    { time:"2 PM", place:"Sisodia Rani Bagh", note:"peacock portraits", map:"https://maps.google.com/?q=Sisodia+Rani+Garden+Jaipur" },
    { time:"5:30 PM", place:"Chandpole Gate", note:"cinematic golden hour", map:"https://maps.google.com/?q=Chandpole+Gate+Jaipur" },
    { time:"9 PM", place:"Hawa Mahal night", note:"ISO 400 · f/5.6 · 4–8 sec", map:"https://maps.google.com/?q=Hawa+Mahal+Jaipur" },
  ], backup:null },
];

const FOOD = [
  { emoji:"🥛", name:"Lassiwala", where:"MI Road", price:"₹40", note:"Before noon — closes after!", map:"https://maps.google.com/?q=Lassiwala+MI+Road+Jaipur" },
  { emoji:"🫓", name:"Pyaaz Kachori", where:"Johari Bazar", price:"₹20", note:"8 AM fresh batch daily", map:"https://maps.google.com/?q=Johari+Bazaar+Jaipur" },
  { emoji:"🌶️", name:"Mirchi Vada", where:"Rawat 1947", price:"₹15", note:"Legendary since forever", map:null },
  { emoji:"🍵", name:"Kulhad Chai", where:"Badi Chaupar", price:"₹10", note:"Clay cup, full vibe", map:null },
  { emoji:"🍛", name:"Rajasthane Kitchen", where:"Bani Park", price:"₹400–700/2", note:"Rooftop, Chef Bhati Ji", map:"https://maps.google.com/?q=Rajasthane+Kitchen+Bani+Park+Jaipur" },
  { emoji:"☕", name:"Blue Door Café", where:"City Palace area", price:"₹300–600/2", note:"City Palace view, quiet oasis", map:"https://maps.google.com/?q=Blue+Door+Cafe+Jaipur" },
];

const PHOTO_TIPS = [
  { icon:"🌅", title:"Golden Hour is Law", body:"6–8 AM and 5–7 PM. Pink sandstone turns burnt orange. Everything else is secondary." },
  { icon:"🏰", title:"Hawa Mahal Angle", body:"Cross the road. Rooftop above Sharma Sweets — free, perfect elevated frame. No one knows this." },
  { icon:"🔦", title:"Sheesh Mahal Trick", body:"Bring a flashlight. Hold it below your face — 1000 mirrors multiply to infinity. No skill needed." },
  { icon:"🪜", title:"Panna Baoli Frame", body:"Shoot low, portrait mode. Steps converge to one point. Go before 8 AM — you'll have it alone." },
  { icon:"🚪", title:"Blue Doors Lane", body:"Behind Govind Dev Ji temple. 5–6 photogenic doors. Zero tourists. Morning light only — don't go after 10." },
  { icon:"👗", title:"Lehnga Rental ₹300", body:"Near Amber Fort gate. Transforms any portrait completely. Dressing room included. 1 hr hire." },
];

const EMERGENCY = [
  { label:"Police", number:"100", emoji:"🚨", bg:"#FFF0EC", border:"#FFB8A0" },
  { label:"Ambulance", number:"108", emoji:"🚑", bg:"#EEF4FF", border:"#B0CCFF" },
  { label:"Fire", number:"101", emoji:"🔥", bg:"#FFF5E6", border:"#FFD090" },
  { label:"Women SOS", number:"1091", emoji:"👩", bg:"#F5F0FF", border:"#D0B8FF" },
];

const HOSPITALS = [
  { name:"Manipal Hospital", area:"Sikar Road", phone:"91166 56540", tel:"tel:+919116656540", gm:"Manipal+Hospital+Jaipur" },
  { name:"Fortis Escorts", area:"JLN Marg", phone:"85888 30118", tel:"tel:+918588830118", gm:"Fortis+Escorts+Jaipur" },
  { name:"SMS Govt Hospital", area:"Free treatment", phone:"0141-2518888", tel:"tel:01412518888", gm:"SMS+Hospital+Jaipur" },
];

export default function CapsuleApp() {
  const [tab, setTab] = useState("home");
  const [itinIdx, setItinIdx] = useState(0);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    setOnline(navigator.onLine);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  const NAV = [
    { id:"home", icon:"🏠", label:"Guide" },
    { id:"gems", icon:"💎", label:"Gems" },
    { id:"routes", icon:"🗺️", label:"Routes" },
    { id:"food", icon:"🍛", label:"Food" },
    { id:"photo", icon:"📸", label:"Photo" },
    { id:"sos", icon:"🆘", label:"SOS" },
  ];

  return (
    <div style={S.shell}>
      <style>{CSS}</style>

      {/* STATUS */}
      <div style={{ ...S.statusBar, background: online ? "#0F2318" : "#2D1A00", color: online ? "#6FCF97" : "#F2994A" }}>
        <span style={{ fontSize: 8 }}>●</span>
        {online ? "All map links active" : "Offline — guide available, maps need connection"}
      </div>

      {/* HEADER */}
      <div style={S.header}>
        <div style={S.headerTop}>
          <div>
            <div style={S.logoMain}>City Capsule</div>
            <div style={S.logoSub}>{CITY.name} · {CITY.subtitle} · Guest Edition</div>
          </div>
          <div style={S.scalablePill}>
            <span style={{ fontSize: 9 }}>🌆</span> Multi-city
          </div>
        </div>
        <div style={S.navScroll} className="hide-scroll">
          {NAV.map(n => (
            <button key={n.id} onClick={() => setTab(n.id)} style={{ ...S.navBtn, ...(tab === n.id ? S.navBtnActive : {}) }}>
              {n.icon} {n.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={S.content}>

        {tab === "home" && (
          <>
            {/* HERO */}
            <div style={S.hero} className="hero-card">
              <div style={S.heroCity}>{CITY.name}</div>
              <div style={S.heroLine}>{CITY.heroLine}</div>
              <div style={S.heroSub}>{CITY.heroSub}</div>
              <div style={S.chipRow}>
                {["🏯 8 Hidden Gems", "🗺️ 4 Itineraries", "📸 Photo Tips", "🆘 SOS Ready"].map(c => (
                  <span key={c} style={S.chip}>{c}</span>
                ))}
              </div>
            </div>

            {/* SCALABLE NOTICE */}
            <div style={S.scaleCard}>
              <div style={S.scaleTitle}>🌆 Built to scale</div>
              <div style={S.scaleBody}>City Capsule works for any destination — Jaipur, Udaipur, Varanasi, Goa, Rishikesh. Each city gets its own curated guide. Each property gets their branding. One platform.</div>
            </div>

            {/* WEATHER */}
            <div style={S.sectionTitle}>Best time to visit</div>
            <div style={S.weatherGrid}>
              {[{s:"Oct–Feb",t:"15–25°C",e:"✅",note:"Peak"},{s:"Mar–Apr",t:"20–35°C",e:"🌤",note:"Good"},{s:"May–Jun",t:"35–48°C",e:"🔥",note:"Hot"},{s:"Jul–Sep",t:"25–35°C",e:"🌧",note:"Monsoon"}].map(w => (
                <div key={w.s} style={S.weatherCard}>
                  <div style={{ fontSize: 18, marginBottom: 3 }}>{w.e}</div>
                  <div style={{ fontSize: 10, color: "#8B6F5E", marginBottom: 2 }}>{w.s}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#1A0F0A" }}>{w.t}</div>
                  <div style={{ fontSize: 10, color: "#C1440E", marginTop: 2 }}>{w.note}</div>
                </div>
              ))}
            </div>

            {/* BUDGET */}
            <div style={S.darkCard}>
              <div style={S.darkCardTitle}>Budget Reality</div>
              {[["Street meal","₹50–150"],["Restaurant (2 pax)","₹300–700"],["Ola/Uber 5km","₹80–120"],["Fort entries","₹100–200"],["Scooty rental/day","₹350"],["Guide hire","₹500"]].map(([l,a]) => (
                <div key={l} style={S.budgetRow}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.65)" }}>{l}</span>
                  <span style={{ fontSize: 13, color: "#E8C5A0", fontWeight: 500 }}>{a}</span>
                </div>
              ))}
            </div>

            {/* PACK */}
            <div style={S.sectionTitle}>Must Pack</div>
            <div style={S.packCard}>
              {["☀️ SPF 50+","💧 ORS sachets","🧣 Scarf (temples)","👟 Closed shoes","🔦 Small flashlight","💵 Cash (small vendors)","🔋 Portable charger"].map(i => (
                <div key={i} style={S.packItem}>{i}</div>
              ))}
            </div>
          </>
        )}

        {tab === "gems" && (
          <>
            <div style={S.sectionTitle}>Hidden Gems</div>
            <div style={{ fontSize: 12, color: "#8B6F5E", marginBottom: 14 }}>What Google won't show you first</div>
            {GEMS.map(g => (
              <div key={g.title} style={S.gemCard} className="gem-card">
                <div style={S.gemHeader}>
                  <span style={{ fontSize: 22 }}>{g.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={S.gemTitle}>{g.title}</div>
                      <span style={{ ...S.tag, background: g.tagColor + "18", color: g.tagColor }}>{g.tag}</span>
                    </div>
                    <div style={S.gemDesc}>{g.desc}</div>
                    <div style={S.gemMeta}>
                      {g.meta.map(m => <span key={m} style={S.metaChip}>{m}</span>)}
                      {g.map && <a href={g.map} target="_blank" rel="noreferrer" style={S.mapBtn}>📍 Map</a>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {tab === "routes" && (
          <>
            <div style={S.sectionTitle}>Itineraries</div>
            <div style={{ fontSize: 12, color: "#8B6F5E", marginBottom: 12 }}>With backup plans for every scenario</div>
            <div style={S.itinTabs} className="hide-scroll">
              {ITINS.map((it, i) => (
                <button key={i} onClick={() => setItinIdx(i)} style={{ ...S.itinTab, ...(itinIdx === i ? S.itinTabActive : {}) }}>
                  {it.label}
                </button>
              ))}
            </div>
            <div style={S.itinCard}>
              <div style={S.itinHeader}>
                <div style={S.itinTitle}>{ITINS[itinIdx].title}</div>
              </div>
              <div style={{ padding: "14px 16px" }}>
                {ITINS[itinIdx].stops.map((s, i) => (
                  <div key={i} style={S.stop}>
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <div style={S.timeBubble}>{s.time}</div>
                      <div style={{ flex: 1, paddingTop: 3 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "#1A0F0A" }}>{s.place}</div>
                        <div style={{ fontSize: 12, color: "#8B6F5E", marginTop: 2 }}>{s.note}</div>
                        {s.map && <a href={s.map} target="_blank" rel="noreferrer" style={S.stopMapBtn}>📍 Open in Maps</a>}
                      </div>
                    </div>
                    {i < ITINS[itinIdx].stops.length - 1 && <div style={S.stopLine} />}
                  </div>
                ))}
                {ITINS[itinIdx].backup && (
                  <div style={S.backup}>⚡ Backup: {ITINS[itinIdx].backup}</div>
                )}
              </div>
            </div>
          </>
        )}

        {tab === "food" && (
          <>
            <div style={S.sectionTitle}>Eat Like a Local</div>
            <div style={{ fontSize: 12, color: "#8B6F5E", marginBottom: 14 }}>Street bites to sit-down gems</div>
            <div style={S.foodGrid}>
              {FOOD.map(f => (
                <div key={f.name} style={S.foodCard} className="food-card">
                  <div style={{ fontSize: 26, marginBottom: 7 }}>{f.emoji}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: "#1A0F0A", marginBottom: 3 }}>{f.name}</div>
                  <div style={{ fontSize: 11, color: "#8B6F5E" }}>{f.where}</div>
                  <div style={{ fontSize: 11, color: "#7A5C35", marginTop: 2 }}>{f.note}</div>
                  <div style={{ fontSize: 13, color: "#C1440E", fontWeight: 600, marginTop: 6 }}>{f.price}</div>
                  {f.map && <a href={f.map} target="_blank" rel="noreferrer" style={S.foodMapBtn}>📍 Go</a>}
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "photo" && (
          <>
            <div style={S.sectionTitle}>Photography Secrets</div>
            <div style={{ fontSize: 12, color: "#8B6F5E", marginBottom: 14 }}>Shots nobody else gets</div>
            {PHOTO_TIPS.map(p => (
              <div key={p.title} style={S.photoCard} className="photo-card">
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
                  <div style={S.photoIcon}>{p.icon}</div>
                  <div style={S.photoTitle}>{p.title}</div>
                </div>
                <div style={S.photoBody}>{p.body}</div>
              </div>
            ))}
            <div style={S.darkCard}>
              <div style={S.darkCardTitle}>Camera Settings Cheat</div>
              {[["Fort interior","ISO 800 · f/2.8 · 1/60s"],["Street portrait","f/1.8 · burst mode"],["Sunrise","ISO 100 · f/8 · bracket"],["Night shot","ISO 400 · f/5.6 · 4–8 sec"]].map(([l,v]) => (
                <div key={l} style={S.budgetRow}>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{l}</span>
                  <span style={{ fontSize: 12, color: "#D4A853" }}>{v}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "sos" && (
          <>
            <div style={S.sectionTitle}>Emergency Numbers</div>
            <div style={{ fontSize: 12, color: "#8B6F5E", marginBottom: 14 }}>Save before you need it</div>
            <div style={S.emergGrid}>
              {EMERGENCY.map(e => (
                <div key={e.label} style={{ ...S.emergCard, background: e.bg, border: `1.5px solid ${e.border}` }}>
                  <div style={{ fontSize: 20 }}>{e.emoji}</div>
                  <div style={{ fontSize: 10, color: "#8B6F5E", textTransform: "uppercase", letterSpacing: "0.08em" }}>{e.label}</div>
                  <div style={S.emergNum}>{e.number}</div>
                </div>
              ))}
            </div>
            <div style={{ ...S.emergCard, background: "#F0EBF8", border: "1.5px solid #C9B0E8", borderRadius: 14, padding: "14px 16px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 10, color: "#7B5EA7", textTransform: "uppercase", letterSpacing: "0.08em" }}>Tourist Police</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#7B5EA7", fontWeight: 700 }}>1363</div>
              </div>
              <span style={{ fontSize: 28 }}>👮</span>
            </div>

            <div style={S.sectionTitle}>Hospitals</div>
            {HOSPITALS.map(h => (
              <div key={h.name} style={S.hospCard}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#1A0F0A", marginBottom: 3 }}>{h.name}</div>
                <div style={{ fontSize: 12, color: "#8B6F5E", marginBottom: 9 }}>{h.area} · ☎ {h.phone}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <a href={h.tel} style={S.callBtn}>📞 Call</a>
                  <a href={`https://maps.google.com/?q=${h.gm}`} target="_blank" rel="noreferrer" style={S.dirBtn}>📍 Directions</a>
                </div>
              </div>
            ))}
            <div style={S.hospCard}>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#1A0F0A", marginBottom: 3 }}>💊 Apollo Pharmacy</div>
              <div style={{ fontSize: 12, color: "#8B6F5E", marginBottom: 9 }}>MI Road · Open 24 hours · UPI accepted</div>
              <a href="https://maps.google.com/?q=Apollo+Pharmacy+MI+Road+Jaipur" target="_blank" rel="noreferrer" style={S.dirBtn}>📍 Directions</a>
            </div>
          </>
        )}

      </div>

      {/* BOTTOM NAV */}
      <div style={S.bottomNav}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setTab(n.id)} style={S.bottomBtn}>
            <span style={{ fontSize: 18 }}>{n.icon}</span>
            <span style={{ fontSize: 9, color: tab === n.id ? "#D4A853" : "#5A4035", letterSpacing: "0.06em", textTransform: "uppercase" }}>{n.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const S = {
  shell: { maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: "#F2E8D9", fontFamily: "'DM Sans', sans-serif", position: "relative" },
  statusBar: { fontSize: 11, padding: "5px 12px", display: "flex", alignItems: "center", gap: 6, letterSpacing: "0.06em" },
  header: { background: "#1A0F0A", padding: "14px 18px 12px", position: "sticky", top: 0, zIndex: 100 },
  headerTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 },
  logoMain: { fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#D4A853", letterSpacing: "0.01em" },
  logoSub: { fontSize: 10, color: "#8B6F5E", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 2 },
  scalablePill: { background: "rgba(212,168,83,0.15)", border: "1px solid rgba(212,168,83,0.4)", color: "#D4A853", fontSize: 10, padding: "5px 11px", borderRadius: 20, display: "flex", alignItems: "center", gap: 4, letterSpacing: "0.06em" },
  navScroll: { display: "flex", gap: 5, overflowX: "auto" },
  navBtn: { background: "transparent", border: "1px solid rgba(212,168,83,0.2)", color: "#8B6F5E", padding: "6px 13px", borderRadius: 20, fontSize: 12, fontFamily: "'DM Sans', sans-serif", cursor: "pointer", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 4 },
  navBtnActive: { background: "#C1440E", borderColor: "#C1440E", color: "white", fontWeight: 500 },
  content: { padding: "16px 15px 92px" },
  hero: { background: "linear-gradient(150deg, #2D1206 0%, #6B2612 60%, #9B3D1A 100%)", borderRadius: 18, padding: "22px 18px 20px", marginBottom: 14, position: "relative", overflow: "hidden" },
  heroCity: { fontFamily: "'Playfair Display', serif", fontSize: 11, color: "#D4A853", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 6 },
  heroLine: { fontFamily: "'Playfair Display', serif", fontSize: 28, color: "white", lineHeight: 1.1, marginBottom: 7 },
  heroSub: { fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: 14 },
  chipRow: { display: "flex", gap: 6, flexWrap: "wrap" },
  chip: { background: "rgba(255,255,255,0.1)", border: "1px solid rgba(212,168,83,0.35)", color: "#E8C5A0", fontSize: 11, padding: "4px 10px", borderRadius: 12 },
  scaleCard: { background: "white", borderRadius: 14, padding: "14px 16px", marginBottom: 14, border: "1.5px solid rgba(212,168,83,0.3)" },
  scaleTitle: { fontSize: 13, fontWeight: 600, color: "#1A0F0A", marginBottom: 6 },
  scaleBody: { fontSize: 12, color: "#8B6F5E", lineHeight: 1.6 },
  sectionTitle: { fontFamily: "'Playfair Display', serif", fontSize: 19, color: "#1A0F0A", marginBottom: 3, marginTop: 6 },
  weatherGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 14 },
  weatherCard: { background: "white", borderRadius: 12, padding: "10px 6px", textAlign: "center", border: "1px solid rgba(193,68,14,0.08)" },
  darkCard: { background: "#1A0F0A", borderRadius: 16, padding: 16, marginBottom: 14 },
  darkCardTitle: { fontFamily: "'Playfair Display', serif", color: "#D4A853", fontSize: 15, marginBottom: 11 },
  budgetRow: { display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" },
  packCard: { background: "white", borderRadius: 14, padding: "4px 16px", marginBottom: 14, border: "1px solid rgba(193,68,14,0.08)" },
  packItem: { fontSize: 13, color: "#5A4035", padding: "8px 0", borderBottom: "1px solid rgba(193,68,14,0.06)" },
  gemCard: { background: "white", borderRadius: 16, padding: 15, marginBottom: 10, border: "1px solid rgba(193,68,14,0.1)" },
  gemHeader: { display: "flex", gap: 10, alignItems: "flex-start" },
  gemTitle: { fontFamily: "'Playfair Display', serif", fontSize: 14, color: "#1A0F0A", lineHeight: 1.3, marginBottom: 5, paddingRight: 8 },
  gemDesc: { fontSize: 12, color: "#5A4035", lineHeight: 1.6, marginBottom: 8 },
  gemMeta: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" },
  tag: { fontSize: 9, padding: "3px 8px", borderRadius: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap" },
  metaChip: { fontSize: 11, color: "#8B6F5E", background: "rgba(139,111,94,0.1)", padding: "3px 8px", borderRadius: 8 },
  mapBtn: { marginLeft: "auto", background: "#C1440E", color: "white", border: "none", padding: "4px 11px", borderRadius: 9, fontSize: 11, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 3 },
  itinTabs: { display: "flex", gap: 5, overflowX: "auto", marginBottom: 13 },
  itinTab: { background: "white", border: "1px solid rgba(193,68,14,0.2)", color: "#5A4035", padding: "6px 13px", borderRadius: 20, fontSize: 11, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", whiteSpace: "nowrap" },
  itinTabActive: { background: "#C1440E", borderColor: "#C1440E", color: "white", fontWeight: 500 },
  itinCard: { background: "white", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(193,68,14,0.1)" },
  itinHeader: { background: "#1A0F0A", padding: "13px 16px" },
  itinTitle: { fontFamily: "'Playfair Display', serif", color: "#D4A853", fontSize: 15 },
  stop: { marginBottom: 12 },
  stopLine: { width: 1, height: 10, background: "rgba(193,68,14,0.15)", marginLeft: 34, marginTop: 4 },
  timeBubble: { minWidth: 52, height: 24, background: "#C1440E", color: "white", fontSize: 10, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, flexShrink: 0 },
  stopMapBtn: { marginTop: 5, fontSize: 10, color: "#C1440E", border: "1px solid rgba(193,68,14,0.25)", background: "rgba(193,68,14,0.06)", padding: "3px 9px", borderRadius: 8, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 3 },
  backup: { background: "rgba(212,168,83,0.15)", borderLeft: "2px solid #D4A853", padding: "8px 11px", borderRadius: "0 8px 8px 0", fontSize: 11, color: "#7A5C20", marginTop: 6, lineHeight: 1.5 },
  foodGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 },
  foodCard: { background: "white", borderRadius: 14, padding: "13px 11px", border: "1px solid rgba(193,68,14,0.08)" },
  foodMapBtn: { display: "block", marginTop: 8, background: "#C1440E", color: "white", border: "none", padding: "4px 0", borderRadius: 8, fontSize: 10, textDecoration: "none", textAlign: "center" },
  photoCard: { background: "#1A0F0A", borderRadius: 16, padding: 15, marginBottom: 10 },
  photoIcon: { width: 34, height: 34, background: "rgba(212,168,83,0.18)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 },
  photoTitle: { fontFamily: "'Playfair Display', serif", fontSize: 15, color: "#D4A853" },
  photoBody: { fontSize: 12, color: "rgba(255,255,255,0.7)", lineHeight: 1.65 },
  emergGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 },
  emergCard: { borderRadius: 14, padding: 14, display: "flex", flexDirection: "column", gap: 4 },
  emergNum: { fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: "#1A0F0A" },
  hospCard: { background: "white", borderRadius: 14, padding: "13px 15px", marginBottom: 9, border: "1px solid rgba(193,68,14,0.08)" },
  callBtn: { background: "#C1440E", color: "white", border: "none", padding: "7px 14px", borderRadius: 8, fontSize: 12, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4 },
  dirBtn: { background: "transparent", color: "#C1440E", border: "1px solid #C1440E", padding: "7px 14px", borderRadius: 8, fontSize: 12, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4 },
  bottomNav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#1A0F0A", borderTop: "1px solid rgba(212,168,83,0.12)", display: "flex", justifyContent: "space-around", padding: "9px 0 16px", zIndex: 100 },
  bottomBtn: { background: "transparent", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 8px", fontFamily: "'DM Sans', sans-serif" },
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
  .hide-scroll::-webkit-scrollbar { display: none; }
  .hide-scroll { scrollbar-width: none; }
  .hero-card::after { content: '🏯'; position: absolute; right: -8px; bottom: -12px; font-size: 90px; opacity: 0.07; pointer-events: none; }
  .gem-card:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(193,68,14,0.1); transition: all 0.2s; }
  .food-card:hover { transform: translateY(-1px); transition: all 0.2s; }
  .photo-card:hover { opacity: 0.95; transition: opacity 0.2s; }
`;
