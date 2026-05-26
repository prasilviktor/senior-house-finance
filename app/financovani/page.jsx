"use client";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Péče doma", href: "#" },
  { label: "Pobytová péče", href: "#" },
  { label: "Příspěvek na péči", href: "#" },
  { label: "Financování", href: "#" },
];

const CARE_COSTS = [
  {
    icon: "🏠",
    type: "Domácí péče",
    range: "4 000 – 12 000 Kč",
    desc: "Základní pomoc v domácnosti — hygiena, stravování, doprovod. Hodiny péče dle potřeby.",
    tag: "Nejčastější volba",
    tagColor: "#4a7c6f",
    tagBg: "#e8f4f1",
  },
  {
    icon: "🤝",
    type: "Pečovatelská služba",
    range: "6 000 – 18 000 Kč",
    desc: "Terénní péče od registrované agentury. Sdílí profil přes SENIOR HOUSE — bez opakování dokumentů.",
    tag: null,
  },
  {
    icon: "👐",
    type: "Osobní asistence",
    range: "12 000 – 35 000 Kč",
    desc: "Intenzivnější doprovod pro seniory s vyšší potřebou podpory nebo pro aktivní život s omezenou mobilitou.",
    tag: null,
  },
  {
    icon: "🌅",
    type: "Denní stacionář",
    range: "3 000 – 9 000 Kč",
    desc: "Senior tráví den mimo domov — aktivity, stravování, odborná péče. Rodina může pracovat.",
    tag: "Úleva pro rodinu",
    tagColor: "#7a6545",
    tagBg: "#f5ede0",
  },
  {
    icon: "🏡",
    type: "Pobytová péče",
    range: "18 000 – 40 000 Kč",
    desc: "Celodenní péče v domově seniorů nebo v komunitním bydlení. Vhodné při vyšší závislosti.",
    tag: null,
  },
  {
    icon: "🧠",
    type: "Domov se zvláštním režimem",
    range: "20 000 – 45 000 Kč",
    desc: "Specializovaná péče pro seniory s demencí nebo Alzheimerem. Bezpečné prostředí, odborný tým.",
    tag: null,
  },
];

const FUNDING_SOURCES = [
  {
    icon: "💰",
    title: "Důchod seniora",
    text: "Nejčastější základ financování. Průměrný starobní důchod v ČR je kolem 19 000 Kč měsíčně — u řady seniorů tvoří 40–60 % nákladů na péči.",
    color: "#4a7c6f",
    bg: "#e8f4f1",
  },
  {
    icon: "📋",
    title: "Příspěvek na péči",
    text: "Státní dávka 880 – 19 200 Kč měsíčně, dle stupně závislosti. Přijde přímo rodině — lze použít na jakoukoli péči. Je to právo, ne žádost o laskavost.",
    color: "#2d6a9f",
    bg: "#e6f1fb",
    highlight: true,
  },
  {
    icon: "👨‍👩‍👧",
    title: "Příspěvky rodiny",
    text: "Sourozenci, děti nebo partneři se mohou domluvit na pravidelných příspěvcích. SENIOR HOUSE pomáhá vše koordinovat transparentně — bez konfliktů.",
    color: "#7a6545",
    bg: "#f5ede0",
  },
  {
    icon: "🏘️",
    title: "Příspěvek na bydlení",
    text: "Pokud senior žije sám a má nízké příjmy, může mít nárok na příspěvek na bydlení. Lze kombinovat s příspěvkem na péči.",
    color: "#5a5a5a",
    bg: "#f4f3f1",
  },
  {
    icon: "🏦",
    title: "Úspory a majetek",
    text: "Vlastní naspořené prostředky, případně výnos z pronájmu nemovitosti. Rozhodnutí o využití majetku patří vždy seniorovi nebo rodině — nikoliv nám.",
    color: "#5a5a5a",
    bg: "#f4f3f1",
  },
  {
    icon: "📄",
    title: "Pojistné produkty",
    text: "Někteří senioři mají sjednané životní nebo úrazové pojištění, které může krýt část nákladů. Pomůžeme zjistit, co se vztahuje.",
    color: "#5a5a5a",
    bg: "#f4f3f1",
  },
  {
    icon: "🤲",
    title: "Odlehčovací služby",
    text: "Obec nebo kraj může platit krátkodobé odlehčovací pobyty — zejména pokud pečuje člen rodiny a potřebuje přestávku. Mnohé rodiny o tom nevědí.",
    color: "#4a7c6f",
    bg: "#e8f4f1",
  },
];

const FAMILY_SITUATIONS = [
  {
    title: "Maminka potřebuje domácí péči",
    icon: "🏠",
    scenario: {
      monthly: "14 500 Kč",
      sources: [
        { label: "Důchod maminky", amount: "18 000 Kč" },
        { label: "Příspěvek na péči (stupeň II)", amount: "4 400 Kč" },
        { label: "Domácí péče", amount: "−8 000 Kč" },
        { label: "Zbývá na ostatní výdaje", amount: "14 400 Kč" },
      ],
      note: "Při II. stupni závislosti pokryjí důchod + příspěvek domácí péči s rezervou. Stojí za to podat žádost.",
    },
  },
  {
    title: "Tatínek po mrtvici",
    icon: "🏥",
    scenario: {
      monthly: "26 000 Kč",
      sources: [
        { label: "Důchod tatínka", amount: "19 500 Kč" },
        { label: "Příspěvek na péči (stupeň III)", amount: "8 800 Kč" },
        { label: "Pečovatelská služba + rehabilitace", amount: "−18 000 Kč" },
        { label: "Doplatek rodiny", amount: "−2 300 Kč" },
      ],
      note: "Po mrtvici se zvyšuje stupeň závislosti — příspěvek roste. Rodina doplácí minimum.",
    },
  },
  {
    title: "Demence a celodenní dohled",
    icon: "🧠",
    scenario: {
      monthly: "38 000 Kč",
      sources: [
        { label: "Důchod seniora", amount: "17 000 Kč" },
        { label: "Příspěvek na péči (stupeň IV)", amount: "19 200 Kč" },
        { label: "Pobytové zařízení", amount: "−35 000 Kč" },
        { label: "Doplatek rodiny", amount: "−2 000 Kč" },
      ],
      note: "IV. stupeň + důchod pokryje naprostou většinu pobytové péče. Doplatek rodiny je zvládnutelný.",
    },
  },
  {
    title: "Rodina je vyčerpaná",
    icon: "💆",
    scenario: {
      monthly: "9 000 Kč",
      sources: [
        { label: "Příspěvek na péči", amount: "4 400 Kč" },
        { label: "Odlehčovací pobyt (1× měsíčně)", amount: "3 500 Kč" },
        { label: "Denní stacionář (2 dny/týden)", amount: "−5 600 Kč" },
        { label: "Doplatek rodiny", amount: "−2 300 Kč" },
      ],
      note: "Kombinace denního stacionáře a odlehčovacích pobytů dává pečující rodině prostor vydechnout.",
    },
  },
  {
    title: "Nevíme, zda zvládneme domov seniorů",
    icon: "🤔",
    scenario: {
      monthly: "38 500 Kč",
      sources: [
        { label: "Důchod seniora", amount: "20 000 Kč" },
        { label: "Příspěvek na péči (stupeň II–III)", amount: "6 600 Kč" },
        { label: "Pobytová péče", amount: "−28 000 Kč" },
        { label: "Zbývá seniorovi", amount: "−1 400 Kč" },
      ],
      note: "Při II. nebo III. stupni pobytová péče na důchod + příspěvek vychází. Pomůžeme vybrat zařízení v rozpočtu.",
    },
  },
];

const CARE_TYPES = ["Domácí péče", "Pečovatelská služba", "Osobní asistence", "Denní stacionář", "Pobytová péče", "Domov se zvláštním režimem"];
const CARE_BASE_COSTS = [8000, 12000, 24000, 6000, 28000, 32000];

export default function FinancovaniPece() {
  const [activeScenario, setActiveScenario] = useState(null);
  const [careType, setCareType] = useState(0);
  const [careHours, setCareHours] = useState(40);
  const [prispevek, setPrispevek] = useState(4400);
  const [duchod, setDuchod] = useState(19000);
  const [rodina, setRodina] = useState(3000);

  const careBaseCost = CARE_BASE_COSTS[careType];
  const totalIncome = prispevek + duchod + rodina;
  const deficit = Math.max(0, careBaseCost - totalIncome);
  const surplus = Math.max(0, totalIncome - careBaseCost);

  return (
    <div style={{ fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif", background: "#faf9f7", color: "#2a2a28", minHeight: "100vh" }}>
      {/* FONTS */}
      <link href="https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=DM+Sans:wght@400;450;500&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{ background: "#faf9f7", borderBottom: "1px solid #e8e4dc", position: "sticky", top: 0, zIndex: 100, padding: "0 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, background: "#3d6b61", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M3 12L12 4l9 8v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9z" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M9 21V12h6v9" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={{ fontFamily: "'Lora', serif", fontSize: 16, fontWeight: 600, color: "#2a2a28", letterSpacing: "-0.01em" }}>SENIOR HOUSE</span>
          </a>
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} style={{ fontSize: 14, color: "#6b6b67", textDecoration: "none", fontWeight: 450 }}>{l.label}</a>
            ))}
            <a href="#" style={{ fontSize: 14, background: "#3d6b61", color: "white", padding: "8px 18px", borderRadius: 8, textDecoration: "none", fontWeight: 500 }}>
              Začít zdarma
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: "linear-gradient(180deg, #f0ede6 0%, #faf9f7 100%)", padding: "96px 24px 80px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#e8f4f1", color: "#3d6b61", fontSize: 13, fontWeight: 500, padding: "6px 14px", borderRadius: 100, marginBottom: 28 }}>
              <span>💛</span> Průvodce financováním péče
            </div>
            <h1 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 600, lineHeight: 1.18, color: "#1e1e1c", marginBottom: 20, letterSpacing: "-0.02em" }}>
              Péče o rodiče je náročná sama o sobě. Financování by nemělo být další boj.
            </h1>
            <p style={{ fontSize: 18, color: "#6b6b67", lineHeight: 1.65, marginBottom: 36, maxWidth: 480 }}>
              Pomůžeme vám zorientovat se v možnostech financování domácí i pobytové péče — jednoduše a bez zbytečného stresu.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#kalkulator" style={{ background: "#3d6b61", color: "white", padding: "14px 24px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 8 }}>
                Spočítat orientační náklady
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a href="#zdroje" style={{ background: "white", color: "#3d6b61", padding: "14px 24px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 500, border: "1.5px solid #c8ddd9" }}>
                Zjistit možnosti financování
              </a>
            </div>
          </div>

          {/* Illustration card */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ background: "white", borderRadius: 20, padding: "40px 36px", boxShadow: "0 4px 32px rgba(0,0,0,0.07)", maxWidth: 380, width: "100%" }}>
              <div style={{ width: 56, height: 56, background: "#e8f4f1", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 20 }}>🤝</div>
              <p style={{ fontFamily: "'Lora', serif", fontSize: 20, fontWeight: 500, color: "#1e1e1c", lineHeight: 1.4, marginBottom: 16 }}>
                "Nemusíte na to přijít sami."
              </p>
              <p style={{ fontSize: 14, color: "#8a8a85", lineHeight: 1.6, marginBottom: 24 }}>
                Většina rodin kombinuje více zdrojů. Pomůžeme vám sestavit realistický plán — krok za krokem.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["Příspěvek na péči", "Důchod seniora", "Pomoc od rodiny", "Státní dávky"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 20, height: 20, background: "#e8f4f1", borderRadius: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#3d6b61" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <span style={{ fontSize: 14, color: "#4a4a46" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — Kolik péče stojí */}
      <section style={{ padding: "80px 24px", background: "#faf9f7" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ marginBottom: 48, maxWidth: 560 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: "#3d6b61", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Orientační náklady</p>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 600, color: "#1e1e1c", lineHeight: 1.25, letterSpacing: "-0.02em", marginBottom: 14 }}>
              Kolik péče obvykle stojí?
            </h2>
            <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65 }}>
              Ceny se liší podle intenzity péče, regionu a poskytovatele. Tyhle čísla vám dají první představu — bez závazků.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {CARE_COSTS.map((c, i) => (
              <div key={i} style={{ background: "white", borderRadius: 16, padding: "28px 28px", border: "1.5px solid #ece9e2", position: "relative", overflow: "hidden" }}>
                {c.tag && (
                  <span style={{ position: "absolute", top: 20, right: 20, fontSize: 11, fontWeight: 500, color: c.tagColor, background: c.tagBg, padding: "4px 10px", borderRadius: 100 }}>
                    {c.tag}
                  </span>
                )}
                <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 500, color: "#1e1e1c", marginBottom: 6 }}>{c.type}</h3>
                <p style={{ fontFamily: "'Lora', serif", fontSize: 22, fontWeight: 600, color: "#3d6b61", marginBottom: 12 }}>{c.range} <span style={{ fontSize: 13, color: "#9a9a95", fontFamily: "inherit", fontWeight: 400 }}>/ měsíc</span></p>
                <p style={{ fontSize: 14, color: "#6b6b67", lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, background: "#f5ede0", borderRadius: 12, padding: "20px 24px", display: "flex", gap: 12, alignItems: "flex-start" }}>
            <span style={{ fontSize: 20 }}>ℹ️</span>
            <p style={{ fontSize: 14, color: "#5a4a35", lineHeight: 1.65 }}>
              <strong>Ceny jsou orientační.</strong> Konkrétní náklady závisí na poskytovateli, regionu a rozsahu péče. Zařízení ve Středočeském kraji budou jiná než v Praze. Pomůžeme vám porovnat reálné nabídky.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Zdroje financování */}
      <section id="zdroje" style={{ padding: "80px 24px", background: "#f4f2ee" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ marginBottom: 48, maxWidth: 560 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: "#3d6b61", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Odkud přicházejí peníze</p>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 600, color: "#1e1e1c", lineHeight: 1.25, letterSpacing: "-0.02em", marginBottom: 14 }}>
              Z čeho lze péči financovat
            </h2>
            <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65 }}>
              Mnoho rodin kombinuje více zdrojů a péči tak zvládne bez dramatických zásahů do rodinného rozpočtu.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {FUNDING_SOURCES.map((s, i) => (
              <div key={i} style={{
                background: s.highlight ? "white" : "white",
                borderRadius: 14,
                padding: "24px 24px",
                border: s.highlight ? `2px solid #3d6b61` : "1.5px solid #ece9e2",
                position: "relative"
              }}>
                {s.highlight && (
                  <div style={{ position: "absolute", top: -1, right: 20, background: "#3d6b61", color: "white", fontSize: 11, fontWeight: 500, padding: "4px 12px", borderRadius: "0 0 8px 8px" }}>
                    Nejdůležitější zdroj
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 44, height: 44, background: s.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                    {s.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 15, fontWeight: 500, color: "#1e1e1c", marginBottom: 6 }}>{s.title}</h3>
                    <p style={{ fontSize: 14, color: "#6b6b67", lineHeight: 1.6 }}>{s.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, background: "#e8f4f1", borderRadius: 14, padding: "28px 32px", display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "center" }}>
            <div>
              <p style={{ fontFamily: "'Lora', serif", fontSize: 18, fontWeight: 500, color: "#1e1e1c", marginBottom: 8 }}>
                Většina rodin kombinuje tři zdroje.
              </p>
              <p style={{ fontSize: 14, color: "#5a7a74", lineHeight: 1.6 }}>
                Důchod seniora + příspěvek na péči + příspěvek od rodiny. Tato kombinace pokryje běžnou domácí péči pro velkou část seniorů.
              </p>
            </div>
            <a href="#kalkulator" style={{ background: "#3d6b61", color: "white", padding: "13px 22px", borderRadius: 10, textDecoration: "none", fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", flexShrink: 0 }}>
              Spočítat →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Kalkulačka */}
      <section id="kalkulator" style={{ padding: "80px 24px", background: "#faf9f7" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ marginBottom: 48, textAlign: "center" }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: "#3d6b61", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Orientační kalkulačka</p>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 600, color: "#1e1e1c", lineHeight: 1.25, letterSpacing: "-0.02em", marginBottom: 14 }}>
              Sestavte si přibližný rozpočet
            </h2>
            <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65, maxWidth: 500, margin: "0 auto" }}>
              Tato kalkulačka je orientační pomůcka — ne přesný výpočet. Konkrétní čísla vám pomůže upřesnit váš koordinátor.
            </p>
          </div>

          <div style={{ background: "white", borderRadius: 20, border: "1.5px solid #ece9e2", overflow: "hidden" }}>
            {/* Inputs */}
            <div style={{ padding: "36px 36px", borderBottom: "1.5px solid #ece9e2" }}>
              <h3 style={{ fontSize: 16, fontWeight: 500, color: "#1e1e1c", marginBottom: 28 }}>Zadejte údaje</h3>

              <div style={{ marginBottom: 28 }}>
                <label style={{ display: "block", fontSize: 13, color: "#6b6b67", fontWeight: 500, marginBottom: 10 }}>Typ péče</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 8 }}>
                  {CARE_TYPES.map((t, i) => (
                    <button key={i} onClick={() => setCareType(i)} style={{
                      padding: "10px 14px",
                      borderRadius: 8,
                      border: careType === i ? "2px solid #3d6b61" : "1.5px solid #ece9e2",
                      background: careType === i ? "#e8f4f1" : "white",
                      color: careType === i ? "#3d6b61" : "#4a4a46",
                      fontSize: 13,
                      fontWeight: careType === i ? 500 : 400,
                      cursor: "pointer",
                      textAlign: "left",
                    }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
                {[
                  { label: "Příspěvek na péči", id: "prispevek", val: prispevek, set: setPrispevek, min: 0, max: 19200, step: 880, hint: "880 – 19 200 Kč / měsíc" },
                  { label: "Důchod seniora", id: "duchod", val: duchod, set: setDuchod, min: 8000, max: 45000, step: 1000, hint: "Průměr cca 19 000 Kč" },
                  { label: "Příspěvek rodiny", id: "rodina", val: rodina, set: setRodina, min: 0, max: 30000, step: 500, hint: "Kolik rodina přidá" },
                ].map(({ label, id, val, set, min, max, step, hint }) => (
                  <div key={id}>
                    <label style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#6b6b67", fontWeight: 500, marginBottom: 8 }}>
                      {label}
                      <span style={{ color: "#3d6b61", fontWeight: 600 }}>{val.toLocaleString("cs-CZ")} Kč</span>
                    </label>
                    <input type="range" min={min} max={max} step={step} value={val}
                      onChange={e => set(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#3d6b61" }}
                    />
                    <p style={{ fontSize: 11, color: "#aaa", marginTop: 4 }}>{hint}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Result */}
            <div style={{ padding: "36px 36px", background: deficit > 0 ? "#fff8f4" : "#f2f9f7" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
                <div style={{ background: "white", borderRadius: 12, padding: "20px 20px", border: "1.5px solid #ece9e2" }}>
                  <p style={{ fontSize: 12, color: "#9a9a95", marginBottom: 6 }}>Odhadované náklady</p>
                  <p style={{ fontSize: 24, fontWeight: 600, color: "#1e1e1c" }}>{careBaseCost.toLocaleString("cs-CZ")} <span style={{ fontSize: 13, fontWeight: 400, color: "#9a9a95" }}>Kč/měs</span></p>
                </div>
                <div style={{ background: "white", borderRadius: 12, padding: "20px 20px", border: "1.5px solid #ece9e2" }}>
                  <p style={{ fontSize: 12, color: "#9a9a95", marginBottom: 6 }}>Celkové příjmy</p>
                  <p style={{ fontSize: 24, fontWeight: 600, color: "#3d6b61" }}>{totalIncome.toLocaleString("cs-CZ")} <span style={{ fontSize: 13, fontWeight: 400, color: "#9a9a95" }}>Kč/měs</span></p>
                </div>
                <div style={{ background: deficit > 0 ? "#fff4ef" : "#e8f4f1", borderRadius: 12, padding: "20px 20px", border: `1.5px solid ${deficit > 0 ? "#f4c5a8" : "#b8d8d2"}` }}>
                  <p style={{ fontSize: 12, color: deficit > 0 ? "#9a5a3a" : "#2d6b5a", marginBottom: 6 }}>{deficit > 0 ? "Chybí" : "Přebytek"}</p>
                  <p style={{ fontSize: 24, fontWeight: 600, color: deficit > 0 ? "#c0623a" : "#3d6b61" }}>
                    {deficit > 0 ? `${deficit.toLocaleString("cs-CZ")}` : `${surplus.toLocaleString("cs-CZ")}`} <span style={{ fontSize: 13, fontWeight: 400, color: "#9a9a95" }}>Kč/měs</span>
                  </p>
                </div>
              </div>

              <div style={{ background: "white", borderRadius: 12, padding: "18px 20px", border: "1.5px solid #ece9e2" }}>
                {deficit > 0 ? (
                  <p style={{ fontSize: 14, color: "#5a4a35", lineHeight: 1.65 }}>
                    💡 <strong>Zkontrolujte výši příspěvku na péči.</strong> Při vyšším stupni závislosti může dávka výrazně vzrůst a schodek zmizet. Pomůžeme vám zjistit, na co máte nárok.
                  </p>
                ) : (
                  <p style={{ fontSize: 14, color: "#3a5a50", lineHeight: 1.65 }}>
                    ✅ <strong>Rozpočet vychází.</strong> Dostupné příjmy pokrývají odhadované náklady na péči. Zbývající prostředky mohou jít na ostatní výdaje seniora.
                  </p>
                )}
              </div>

              <p style={{ fontSize: 12, color: "#b0aba5", marginTop: 16, textAlign: "center" }}>
                Tato kalkulačka je orientační pomůcka. Přesné náklady závisí na konkrétním poskytovateli a situaci.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Nemovitost */}
      <section style={{ padding: "80px 24px", background: "#f4f2ee" }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: "#3d6b61", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Majetek seniora</p>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 600, color: "#1e1e1c", lineHeight: 1.3, letterSpacing: "-0.02em", marginBottom: 16 }}>
                Když senior vlastní byt nebo dům
              </h2>
              <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65, marginBottom: 16 }}>
                Nemovitost je pro mnoho rodin jedním z reálných zdrojů, které mohou zlepšit kvalitu péče. Nemusíte se rozhodovat hned a nikdo vás do ničeho netlačí.
              </p>
              <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65, marginBottom: 24 }}>
                Existují různé modely — pronájem, prodej s právem doživotního bydlení, nebo postupný převod v rámci rodiny. Každý má své podmínky a každá rodina je jiná.
              </p>
              <div style={{ background: "#e8f4f1", borderRadius: 12, padding: "18px 20px" }}>
                <p style={{ fontSize: 14, color: "#3a5a50", lineHeight: 1.65 }}>
                  <strong>Rozhodnutí patří vždy seniorovi nebo rodině.</strong> SENIOR HOUSE pomáhá zorientovat se v možnostech — ne doporučovat prodeje nebo úvěry.
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "🏘️", title: "Pronájem bytu", text: "Pokud má senior vlastní byt a přestěhuje se ke svým nebo do zařízení, příjem z pronájmu může výrazně ulevit rodinám." },
                { icon: "🤝", title: "Prodej s doživotním bydlením", text: "Existují bezpečné modely, kde senior prodá nemovitost, ale zachová si právo v ní bydlet po zbytek života." },
                { icon: "👨‍👩‍👧", title: "Dohoda v rodině", text: "Část příjmu z prodeje nebo pronájmu nemovitosti se použije na péči — jasně, transparentně, dohodou." },
              ].map((item, i) => (
                <div key={i} style={{ background: "white", borderRadius: 12, padding: "20px 20px", border: "1.5px solid #ece9e2", display: "flex", gap: 14 }}>
                  <div style={{ width: 40, height: 40, background: "#f5ede0", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: 14, fontWeight: 500, color: "#1e1e1c", marginBottom: 4 }}>{item.title}</h4>
                    <p style={{ fontSize: 13, color: "#6b6b67", lineHeight: 1.55 }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — Situace rodin */}
      <section style={{ padding: "80px 24px", background: "#faf9f7" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ marginBottom: 48, maxWidth: 560 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: "#3d6b61", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Příklady z praxe</p>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 600, color: "#1e1e1c", lineHeight: 1.25, letterSpacing: "-0.02em", marginBottom: 14 }}>
              Nejčastější situace rodin
            </h2>
            <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65 }}>
              Vyberte situaci, která se blíží vaší — ukážeme vám, jak to jiné rodiny zvládají.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginBottom: 32 }}>
            {FAMILY_SITUATIONS.map((s, i) => (
              <button key={i} onClick={() => setActiveScenario(activeScenario === i ? null : i)} style={{
                padding: "18px 18px",
                borderRadius: 12,
                border: activeScenario === i ? "2px solid #3d6b61" : "1.5px solid #ece9e2",
                background: activeScenario === i ? "#e8f4f1" : "white",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s",
              }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
                <p style={{ fontSize: 14, fontWeight: 500, color: activeScenario === i ? "#3d6b61" : "#2a2a28", lineHeight: 1.4 }}>{s.title}</p>
              </button>
            ))}
          </div>

          {activeScenario !== null && (
            <div style={{ background: "white", borderRadius: 16, border: "1.5px solid #c8ddd9", padding: "32px 36px", animation: "fadeIn 0.2s ease" }}>
              <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
              <h3 style={{ fontFamily: "'Lora', serif", fontSize: 20, fontWeight: 500, color: "#1e1e1c", marginBottom: 24 }}>
                {FAMILY_SITUATIONS[activeScenario].title}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                {FAMILY_SITUATIONS[activeScenario].scenario.sources.map((src, j) => (
                  <div key={j} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: src.amount.startsWith("−") ? "#fff8f4" : "#f8faf9", borderRadius: 8 }}>
                    <span style={{ fontSize: 14, color: "#4a4a46" }}>{src.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: src.amount.startsWith("−") ? "#c0623a" : "#3d6b61" }}>{src.amount}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: "#e8f4f1", borderRadius: 10, padding: "16px 18px" }}>
                <p style={{ fontSize: 14, color: "#3a5a50", lineHeight: 1.65 }}>💡 {FAMILY_SITUATIONS[activeScenario].scenario.note}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6 — Koordinace */}
      <section style={{ padding: "80px 24px", background: "#f4f2ee" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: "#3d6b61", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Pomoc s dokumenty</p>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 600, color: "#1e1e1c", lineHeight: 1.3, letterSpacing: "-0.02em", marginBottom: 16 }}>
                Jedna platforma pro celou koordinaci
              </h2>
              <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65, marginBottom: 16 }}>
                Rodiny řeší zároveň dávky, smlouvy, pojišťovny, zařízení, lékaře a finance. Najednou, bez průvodce.
              </p>
              <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65, marginBottom: 28 }}>
                SENIOR HOUSE pomáhá vše sjednotit na jednom místě — bezpečně, přehledně, pro celou rodinu.
              </p>
              <a href="#" style={{ background: "#3d6b61", color: "white", padding: "13px 22px", borderRadius: 10, textDecoration: "none", fontSize: 14, fontWeight: 500, display: "inline-block" }}>
                Vytvořit profil zdarma
              </a>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { icon: "📁", title: "Dokumenty na jednom místě", text: "Lékařské zprávy, smlouvy, pojistky. Sdílíte jednou — neposíláte znova." },
                { icon: "💬", title: "Komunikace s péčí", text: "Rodina, poskytovatel i koordinátor vidí totéž — bez nedorozumění." },
                { icon: "🧾", title: "Přehled dávek", text: "Víme, na co máte nárok. Pomůžeme s podáním žádosti." },
                { icon: "🔒", title: "Bezpečné sdílení", text: "Dokumenty sdílíte jen s těmi, komu důvěřujete. GDPR compliant." },
              ].map((item, i) => (
                <div key={i} style={{ background: "white", borderRadius: 12, padding: "20px 18px", border: "1.5px solid #ece9e2" }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>{item.icon}</div>
                  <h4 style={{ fontSize: 14, fontWeight: 500, color: "#1e1e1c", marginBottom: 6 }}>{item.title}</h4>
                  <p style={{ fontSize: 13, color: "#6b6b67", lineHeight: 1.55 }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — Důvěra */}
      <section style={{ padding: "80px 24px", background: "#faf9f7" }}>
        <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
          <div style={{ marginBottom: 48 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: "#3d6b61", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Bezpečí a transparentnost</p>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 600, color: "#1e1e1c", lineHeight: 1.25, letterSpacing: "-0.02em", marginBottom: 14 }}>
              Vaše data jsou v bezpečí
            </h2>
            <p style={{ fontSize: 16, color: "#6b6b67", lineHeight: 1.65, maxWidth: 500, margin: "0 auto" }}>
              Věříme, že rodiny v těžké situaci si zaslouží klid. Nejenom v péči — ale i v tom, jak nakládáme s jejich informacemi.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 40 }}>
            {[
              { icon: "🔒", title: "GDPR compliance", text: "Data zpracováváme v souladu s evropskou legislativou. Nikdy neprodáváme vaše informace." },
              { icon: "🛡️", title: "Bez skrytých poplatků", text: "Ceny jsou jasné a předem dohodnuté. Žádné překvapení v zápisech malým písmem." },
              { icon: "👁️", title: "Vy rozhodujete", text: "Dokumenty sdílíte jen se souhlasem. Přístup kdykoli zrušíte. Kontrolu máte vždy vy." },
            ].map((item, i) => (
              <div key={i} style={{ background: "white", borderRadius: 14, padding: "28px 24px", border: "1.5px solid #ece9e2" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 500, color: "#1e1e1c", marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#6b6b67", lineHeight: 1.6 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <div style={{ background: "#f0ede6", borderRadius: 16, padding: "36px 40px" }}>
            <p style={{ fontFamily: "'Lora', serif", fontSize: 20, fontWeight: 500, color: "#1e1e1c", lineHeight: 1.5, marginBottom: 8 }}>
              "Nejste case manager. Jste dcera, syn, partner."
            </p>
            <p style={{ fontSize: 15, color: "#6b6b67", lineHeight: 1.65, marginBottom: 28, maxWidth: 500, margin: "0 auto 28px" }}>
              Péče o blízkého je emocionálně náročná. Administrativa by neměla být další zátěž. To řešíme my.
            </p>
            <a href="#" style={{ background: "#3d6b61", color: "white", padding: "14px 28px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 500, display: "inline-block" }}>
              Začít zdarma — bez závazků
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1e1e1c", color: "#a0a09a", padding: "56px 24px 40px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, background: "#3d6b61", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M3 12L12 4l9 8v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9z" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/><path d="M9 21V12h6v9" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/></svg>
                </div>
                <span style={{ fontFamily: "'Lora', serif", fontSize: 15, fontWeight: 600, color: "white" }}>SENIOR HOUSE</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.65, color: "#6b6b67", maxWidth: 260 }}>
                Platforma pro koordinaci péče o seniory v Evropě. Jasně, eticky, bez chaosu.
              </p>
            </div>
            {[
              { title: "Péče", links: ["Domácí péče", "Pobytová péče", "Respitní péče", "Pečovatelská služba"] },
              { title: "Financování", links: ["Příspěvek na péči", "Možnosti financování", "Kalkulačka", "Dávky a nároky"] },
              { title: "Platforma", links: ["Pro rodiny", "Pro poskytovatele", "Dokumenty", "Soukromí & GDPR"] },
            ].map((col, i) => (
              <div key={i}>
                <p style={{ fontSize: 13, fontWeight: 500, color: "#e0ddd6", marginBottom: 16 }}>{col.title}</p>
                {col.links.map(l => (
                  <a key={l} href="#" style={{ display: "block", fontSize: 13, color: "#6b6b67", textDecoration: "none", marginBottom: 10, lineHeight: 1.4 }}>{l}</a>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid #2e2e2a", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ fontSize: 13, color: "#4a4a46" }}>© 2025 SENIOR HOUSE. Všechna práva vyhrazena.</p>
            <p style={{ fontSize: 12, color: "#4a4a46" }}>Tato platforma neposkytuje finanční ani zdravotní poradenství.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
