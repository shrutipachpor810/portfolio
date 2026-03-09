import { useState, useEffect, useRef } from "react";

const ME = {
  name: "Shruti Pachpor",
  roles: ["Data Analyst", "Data Scientist", "AI/ML Engineer", "MERN Developer", "AI Engineer"],
  tagline: "Turning raw data into real decisions — and building the apps that act on them.",
  about: `Hi! I'm Shruti — a curious, driven fresher at the intersection of data and intelligence. I thrive on extracting meaning from messy datasets, building predictive models, and crafting full-stack applications powered by AI. Whether it's a regression pipeline, a React dashboard, or a fine-tuned LLM workflow — I love the full picture.`,
  about2: `I'm actively looking for opportunities in Data Analytics, Data Science, AI/ML Engineering, or MERN Development, and I bring enthusiasm, adaptability, and a hunger to grow with every project I touch.`,
  email: "shruti.pachpor@email.com",
  github: "https://github.com/shrutipachpor810",
  linkedin: "https://www.linkedin.com/in/shrutipachpor/",
  skills: {
    "Data Science & Analytics": { icon: "📊", color: "#10b981", items: ["Python", "Pandas", "NumPy", "SQL", "EDA", "Data Cleaning","Power BI", "Tableau", "Excel"] },
    "ML / DL / AI": { icon: "🤖", color: "#6366f1", items: ["Scikit-learn", "TensorFlow", "PyTorch","Deep Learning", "BERT", "LLMs", "AI Agents", "NLP"] },
    "MERN Stack": { icon: "⚡", color: "#f59e0b", items: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs", "JWT Auth"] },
    "Tools & Platforms": { icon: "🛠️", color: "#3B82F6", items: ["Git", "Docker", "Canva", "Figma", "Databricks", "Microsoft Azure"] },
  },
  projects: [
    { title: "Sales Analytics Dashboard", desc: "Interactive Excel-based sales analytics dashboard transforming raw data into actionable insights. Visualizes KPIs like revenue trends, top-performing cities and products using Pivot Tables, Charts, and slicers.", stack: ["Microsoft Excel", "Pivot Tables", "Pivot Charts", "Slicers", "Data Cleaning"], tag: "Data Analytics / BI", link: "https://github.com/shrutipachpor810/sales_dashboard", icon: "📊", color: "#10b981", img: "/images/rainfall_dashboard.png" },
    { title: "Trader Behavior vs Bitcoin Sentiment", desc: "Data science project analyzing trader profitability and volume on Hyperliquid exchange across Bitcoin Fear & Greed Index states. Uncovers behavioral patterns via EDA and visualizations.", stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"], tag: "Data Science / Crypto", link: "https://github.com/shrutipachpor810/trader-sentiment-analysis/tree/main/ds_shruti_pachpor", icon: "📈", color: "#f59e0b", img: "/images/traders-sentiment.png" },
    { title: "Rainfall Analysis Dashboard", desc: "Interactive Excel dashboard analyzing rainfall patterns across multiple states and years. Visualizes seasonal distribution, yearly trends, and state-wise comparisons with dynamic slicers.", stack: ["Microsoft Excel", "Pivot Tables", "Pivot Charts", "Slicers", "Data Visualization"], tag: "Data Analytics / Environment", link: "#", icon: "🌧️", color: "#3B82F6", img: "/images/rainfall_dashboard.png" },
    { title: "GBV Detection & Sentiment Analysis", desc: "Real-time NLP web app identifying gender-based violence content with sentiment analysis on social media data. Supports voice input, automated tweet analysis, and downloadable PDF reports.", stack: ["Streamlit", "PyTorch", "BERT/mBERT", "Supabase", "Twitter API"], tag: "AI / NLP", link: "https://github.com/shrutipachpor810/gbv-classifier", icon: "🧠", color: "#6366f1", img: "/images/gbv.jpeg" },
    { title: "NeoDetect: Pain Detection in Newborns", desc: "AI-powered pain detection for newborns via facial expression analysis. Combines HOG + Random Forest and CNN models for real-time Streamlit predictions.", stack: ["Python", "TensorFlow", "Keras", "OpenCV", "Scikit-learn"], tag: "AI / Computer Vision", link: "https://github.com/shrutipachpor810/Pain-Detection-in-neonates", icon: "👶", color: "#ec4899", img: "/images/neonate.png" },
    { title: "MediLink – Smart Healthcare Platform", desc: "Full-stack healthcare app for booking appointments, managing medical records, tracking vitals, OCR-based report extraction, and interactive health analytics.", stack: ["React.js", "Node.js", "MongoDB Atlas", "Tailwind CSS", "Tesseract.js"], tag: "Full Stack / HealthTech", link: "https://medilink-frontend-theta.vercel.app/", icon: "🏥", color: "#10b981", img: "/images/medilink.png" },
    { title: "StayFinder – Airbnb-Inspired Platform", desc: "Travel booking platform with property listings, AI-powered trip planning using Gemini, mock PayPal payments, favorites, and a full community feature.", stack: ["React.js", "Node.js", "MongoDB", "Gemini API", "PayPal Sandbox"], tag: "Full Stack / TravelTech", link: "https://stayfinder-frontend-gray.vercel.app/", icon: "🏠", color: "#f59e0b", img: "/images/stayfinder.png" },
    { title: "ExpenSooo – Expense Tracker", desc: "Responsive React app for daily expense tracking with categorization, real-time updates, and clean UI. Deployed on Microsoft Azure for reliable cloud hosting.", stack: ["React.js", "JavaScript", "CSS", "Microsoft Azure"], tag: "Frontend / FinTech", link: "#", icon: "💰", color: "#8b5cf6", img: "/images/expenso.png" },
    {
      title: "MentHER – Women Mentorship Platform",
      desc: "A full-stack mentorship platform connecting aspiring women in tech with experienced mentors to foster networking, guidance, and career growth in a supportive community.",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      tag: "Full Stack Web App",
      link: "https://github.com/shrutipachpor810/MentHER",
      icon: "👩‍💻",
      color: "#EC4899",
      img: "/images/Menther.jpeg"
    }
  ],
  education: [
    { degree: "B.E. in Computer Engineering", school: "University of Mumbai", year: "2022 – 2026", detail: "Relevant Coursework: Machine Learning, Data Structures & Algorithms, Database Management, Big Data Analytics, Web Technologies.", gpa: "CGPA: 7.5 / 10", icon: "🎓" },
    { degree: "HSC – Science (PCM + CS)", school: "Junior College, Maharashtra Board", year: "2020 – 2022", detail: "Graduated with distinction. Developed foundational programming skills in C++ and Python.", gpa: "72.67%", icon: "📚" },
  ],
  stats: [{ n: "9+", label: "Projects" }, { n: "5+", label: "Domains" }, { n: "2026", label: "Graduating" }, { n: "∞", label: "Curiosity" }],
};

const TABS = ["About", "Skills", "Projects", "Education"];
const A = "#3B82F6", A2 = "#60A5FA";

/* ── Fixed-height image, no crop ── */
function ProjImage({ img, icon, color, title }) {
  const [err, setErr] = useState(false);
  const wrap = { width: "100%", height: 190, flexShrink: 0, background: `linear-gradient(135deg, ${color}22, ${color}0a)`, borderBottom: `1px solid ${color}28`, borderRadius: "14px 14px 0 0", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" };
  if (img && !err) return (
    <div style={wrap}>
      <img src={img} alt={title} onError={() => setErr(true)} style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", display: "block", objectFit: "contain" }} />
    </div>
  );
  return (
    <div style={wrap}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 44, lineHeight: 1 }}>{icon}</div>
        <div style={{ fontSize: 10, color: `${color}aa`, fontWeight: 600, letterSpacing: "0.08em", marginTop: 8 }}>PROJECT PREVIEW</div>
      </div>
    </div>
  );
}

/* ── Orbit ring — JS-animated, each skill chip orbits the center hub ── */
function OrbitRing({ category, data, size, radius, speed, offset, dark }) {
  const angleRef = useRef(offset);
  const [chips, setChips] = useState(() => data.items.map((item, i) => ({ item, angle: offset + (360 / data.items.length) * i })));
  const rafRef = useRef(null);
  const lastRef = useRef(null);

  useEffect(() => {
    const animate = (ts) => {
      if (lastRef.current !== null) {
        const dt = ts - lastRef.current;
        angleRef.current += (dt * speed) / 1000;
        setChips(data.items.map((item, i) => ({ item, angle: angleRef.current + (360 / data.items.length) * i })));
      }
      lastRef.current = ts;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [data.items, speed]);

  const cx = size / 2, cy = size / 2;

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      {/* dashed orbit ring */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke={`${data.color}40`} strokeWidth="1.2" strokeDasharray="5 9" />
        {/* glow circle */}
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke={`${data.color}15`} strokeWidth={8} />
      </svg>

      {/* center hub */}
      <div style={{ position: "absolute", left: cx - 44, top: cy - 44, width: 88, height: 88, borderRadius: "50%", background: dark ? `radial-gradient(circle, ${data.color}30, ${data.color}08)` : `radial-gradient(circle, ${data.color}22, ${data.color}06)`, border: `2px solid ${data.color}55`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, boxShadow: `0 0 30px ${data.color}30, inset 0 0 20px ${data.color}10` }}>
        <span style={{ fontSize: 26 }}>{data.icon}</span>
        <span style={{ fontSize: 8, color: data.color, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", textAlign: "center", maxWidth: 64, lineHeight: 1.2 }}>{category.split(" & ")[0].split(" / ")[0]}</span>
      </div>

      {/* orbiting chips */}
      {chips.map(({ item, angle }) => {
        const rad = (angle * Math.PI) / 180;
        const x = cx + radius * Math.cos(rad);
        const y = cy + radius * Math.sin(rad);
        return (
          <div key={item} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", background: dark ? `${data.color}1c` : `${data.color}16`, border: `1px solid ${data.color}50`, borderRadius: 20, padding: "4px 12px", fontSize: 11, fontWeight: 600, color: data.color, whiteSpace: "nowrap", boxShadow: `0 2px 12px ${data.color}25`, pointerEvents: "none", userSelect: "none", backdropFilter: "blur(4px)" }}>{item}</div>
        );
      })}
    </div>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState("About");
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSkill, setActiveSkill] = useState(null);
  const timerRef = useRef(null);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const role = ME.roles[roleIdx]; let i = 0;
    setDisplayed(""); setTyping(true);
    clearInterval(timerRef.current); clearTimeout(timerRef.current);
    timerRef.current = setInterval(() => {
      i++; setDisplayed(role.slice(0, i));
      if (i === role.length) { clearInterval(timerRef.current); setTyping(false); timerRef.current = setTimeout(() => setRoleIdx(x => (x + 1) % ME.roles.length), 2200); }
    }, 60);
    return () => { clearInterval(timerRef.current); clearTimeout(timerRef.current); };
  }, [roleIdx]);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); let W, H, particles;
    const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    resize(); window.addEventListener("resize", resize);
    const COUNT = window.innerWidth < 600 ? 25 : 50;
    particles = Array.from({ length: COUNT }, () => ({ x: Math.random() * (W || 1200), y: Math.random() * (H || 800), r: Math.random() * 1.4 + 0.4, vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22, alpha: Math.random() * 0.45 + 0.1 }));
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = dark ? "rgba(59,130,246,0.035)" : "rgba(59,130,246,0.055)"; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(96,165,250,${p.alpha})`; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 110) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = `rgba(59,130,246,${0.1 * (1 - d / 110)})`; ctx.lineWidth = 0.5; ctx.stroke(); }
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, [dark]);

  const t = { bg: dark ? "#070b14" : "#f0f4ff", surface: dark ? "#0d1525" : "#ffffff", border: dark ? "#1a2540" : "#dde8ff", text: dark ? "#e2eaff" : "#0f1a35", muted: dark ? "#4a5980" : "#8899cc", sub: dark ? "#6b7fb5" : "#5566aa", navBg: dark ? "rgba(7,11,20,0.88)" : "rgba(240,244,255,0.88)", tagBg: dark ? `${A}18` : `${A}12` };

  const orbitCfg = [
    { size: 320, radius: 128, speed: 20, offset: 0 },
    { size: 320, radius: 128, speed: -15, offset: 45 },
    { size: 300, radius: 118, speed: 18, offset: 90 },
    { size: 300, radius: 118, speed: -22, offset: 135 },
  ];

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, fontFamily: "'Outfit', sans-serif", transition: "background 0.3s, color 0.3s", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Fraunces:opsz,wght@9..144,700;9..144,900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${A}44; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: ${A}66; border-radius: 2px; }

        @keyframes fadeUp  { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes blink   { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse   { 0%,100%{box-shadow:0 0 0 0 ${A}55} 60%{box-shadow:0 0 0 8px ${A}00} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes spin    { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }

        .fu  { animation: fadeUp 0.5s cubic-bezier(.22,1,.36,1) both; }
        .fu1 { animation: fadeUp 0.5s .07s cubic-bezier(.22,1,.36,1) both; }
        .fu2 { animation: fadeUp 0.5s .14s cubic-bezier(.22,1,.36,1) both; }
        .fu3 { animation: fadeUp 0.5s .21s cubic-bezier(.22,1,.36,1) both; }
        .fu4 { animation: fadeUp 0.5s .28s cubic-bezier(.22,1,.36,1) both; }
        .fu5 { animation: fadeUp 0.5s .35s cubic-bezier(.22,1,.36,1) both; }

        .blink     { animation: blink 0.85s infinite; }
        .dot-pulse { animation: pulse 1.8s infinite; }
        .shimmer-text {
          background: linear-gradient(90deg, ${A2}, #c7d9ff, ${A}, ${A2});
          background-size: 200% auto;
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; animation: shimmer 3.5s linear infinite;
        }
        .avatar-ring { animation: spin 10s linear infinite; }
        .float-card  { animation: floatUp 5s ease-in-out infinite; }

        .tab-btn { transition: all 0.2s; cursor: pointer; border: none; }
        .tab-btn:hover:not(.active-tab) { color: ${A2} !important; background: ${A}18 !important; }

        .proj-card { transition: transform 0.22s, box-shadow 0.22s, border-color 0.22s; display: flex; flex-direction: column; height: 100%; }
        .proj-card:hover { transform: translateY(-5px); box-shadow: 0 20px 50px ${A}28; border-color: ${A} !important; }
        .proj-cell { display: flex; flex-direction: column; }
        .proj-body { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .proj-desc { flex: 1; }

        /* ALL stack tags — pill style, wrap freely, uniform height */
        .stack-row { display: flex; flex-wrap: wrap; gap: 5px; padding-top: 12px; border-top: 1px solid; margin-top: auto; }
        .stack-tag { font-size: 10.5px; padding: 3px 10px; border-radius: 20px; font-weight: 600; white-space: nowrap; border: 1px solid; line-height: 1.5; }

        .edu-card { transition: transform 0.22s, box-shadow 0.22s; }
        .edu-card:hover { transform: translateY(-3px); box-shadow: 0 14px 40px ${A}1e; }

        .clink { transition: all 0.18s; }
        .clink:hover { border-color: ${A} !important; color: ${A} !important; transform: translateY(-2px); box-shadow: 0 4px 16px ${A}33; }

        .img-holder { background: linear-gradient(135deg, ${A}22, ${A}08); border: 2px dashed ${A}44; border-radius: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: ${A2}; font-size: 12px; font-weight: 500; letter-spacing: 0.05em; transition: all 0.22s; cursor: pointer; }
        .img-holder:hover { border-color: ${A}99; background: ${A}18; }

        .orbit-box { transition: all 0.3s; }
        .orbit-box:hover { transform: scale(1.02); }

        .cat-pill { transition: all 0.2s; cursor: pointer; border: none; }
        .cat-pill:hover { transform: translateY(-2px); }

        .skill-chip-mobile { transition: all 0.15s; }
        .skill-chip-mobile:hover { transform: scale(1.06); }

        @media (max-width: 1024px) { .proj-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 768px) {
          .hide-sm { display: none !important; }
          .show-sm { display: flex !important; }
          .hero-row { flex-direction: column !important; }
          .hero-img-col { width: 100% !important; justify-content: center !important; }
          .hero-text-col { width: 100% !important; }
          .stats-row { grid-template-columns: repeat(2,1fr) !important; }
          .proj-grid { grid-template-columns: 1fr !important; }
          .edu-row { flex-direction: column !important; }
          .orbit-grid { display: none !important; }
          .mobile-skills { display: grid !important; }
        }
        @media (min-width: 769px) {
          .show-sm { display: none !important; }
          .mobile-skills { display: none !important; }
        }
      `}</style>

      <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: dark ? `radial-gradient(ellipse 55% 45% at 75% 15%, ${A}1a 0%, transparent 70%)` : `radial-gradient(ellipse 55% 45% at 75% 15%, ${A}0d 0%, transparent 70%)` }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: dark ? `radial-gradient(ellipse 40% 35% at 20% 85%, #1d4ed822 0%, transparent 70%)` : `radial-gradient(ellipse 40% 35% at 20% 85%, ${A}0a 0%, transparent 70%)` }} />

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: t.navBg, backdropFilter: "blur(20px)", borderBottom: `1px solid ${scrollY > 10 ? t.border : "transparent"}`, transition: "border-color 0.3s" }}>
        <div style={{ maxWidth: "100%", padding: "0 40px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 900, fontSize: 22, letterSpacing: "-0.5px" }}>SP<span style={{ color: A }}>.</span></span>
          <div className="hide-sm" style={{ display: "flex", gap: 3, background: dark ? "#0d152566" : "#ffffff88", border: `1px solid ${t.border}`, borderRadius: 12, padding: 3 }}>
            {TABS.map(tb => (<button key={tb} className={`tab-btn ${tab === tb ? "active-tab" : ""}`} onClick={() => setTab(tb)} style={{ padding: "7px 22px", borderRadius: 9, fontSize: 13.5, fontWeight: 500, color: tab === tb ? "#fff" : t.muted, background: tab === tb ? A : "transparent", boxShadow: tab === tb ? `0 2px 14px ${A}55` : "none" }}>{tb}</button>))}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button onClick={() => setDark(d => !d)} style={{ width: 38, height: 38, borderRadius: 9, border: `1px solid ${t.border}`, background: t.surface, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>{dark ? "☀️" : "🌙"}</button>
            <button className="show-sm" onClick={() => setMenuOpen(o => !o)} style={{ width: 38, height: 38, borderRadius: 9, border: `1px solid ${t.border}`, background: t.surface, cursor: "pointer", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5 }}>
              {[0,1,2].map(i => <span key={i} style={{ width: 18, height: 2, background: t.text, borderRadius: 2, transition: "all 0.2s", transform: menuOpen ? (i===0?"rotate(45deg) translateY(7px)":i===2?"rotate(-45deg) translateY(-7px)":"none"):"none", opacity: menuOpen && i===1 ? 0 : 1 }} />)}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div style={{ borderTop: `1px solid ${t.border}`, background: t.navBg, backdropFilter: "blur(20px)", display: "flex", flexDirection: "column", padding: "8px 16px 14px" }}>
            {TABS.map(tb => (<button key={tb} onClick={() => { setTab(tb); setMenuOpen(false); }} style={{ padding: "12px 16px", borderRadius: 8, fontSize: 14, fontWeight: 500, textAlign: "left", color: tab === tb ? A : t.text, background: tab === tb ? `${A}18` : "transparent", border: "none", cursor: "pointer" }}>{tb}</button>))}
          </div>
        )}
      </nav>

      <div style={{ paddingTop: 62, position: "relative", zIndex: 1 }}>

        {/* ═══ ABOUT ═══ */}
        {tab === "About" && (
          <div>
            <section style={{ width: "100%", padding: "60px 40px 0", borderBottom: `1px solid ${t.border}` }}>
              <div className="hero-row" style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", gap: 48, paddingBottom: 60 }}>
                <div className="hero-text-col fu" style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: t.tagBg, border: `1px solid ${A}33`, borderRadius: 20, padding: "5px 14px", marginBottom: 28 }}>
                    <span className="dot-pulse" style={{ width: 7, height: 7, background: A, borderRadius: "50%", display: "inline-block" }} />
                    <span style={{ fontSize: 11.5, color: A2, fontWeight: 600, letterSpacing: "0.1em" }}>OPEN TO OPPORTUNITIES · 2026</span>
                  </div>
                  <h1 className="fu1" style={{ fontFamily: "'Fraunces', serif", fontWeight: 900, fontSize: "clamp(42px, 6vw, 80px)", lineHeight: 1.0, letterSpacing: "-2.5px", marginBottom: 20 }}>
                    Shruti<br /><span className="shimmer-text">Pachpor</span>
                  </h1>
                  <div className="fu2" style={{ fontSize: "clamp(15px, 2vw, 19px)", marginBottom: 24, fontWeight: 400, color: t.sub, minHeight: "1.6em", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ color: t.muted, fontWeight: 300 }}>Aspiring</span>
                    <span style={{ color: A, fontWeight: 700 }}>{displayed}</span>
                    {typing && <span className="blink" style={{ display: "inline-block", width: 2, height: "0.9em", background: A, borderRadius: 1, verticalAlign: "middle", marginLeft: 2 }} />}
                  </div>
                  <p className="fu3" style={{ fontSize: 15, lineHeight: 1.85, color: t.sub, maxWidth: 520, marginBottom: 16 }}>{ME.about}</p>
                  <p className="fu3" style={{ fontSize: 14, lineHeight: 1.85, color: t.muted, maxWidth: 520, marginBottom: 36 }}>{ME.about2}</p>
                  <div className="fu4" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {[{ label: "✉ Email Me", href: `mailto:${ME.email}` }, { label: "⌥ GitHub", href: ME.github }, { label: "◈ LinkedIn", href: ME.linkedin }].map(l => (
                      <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="clink" style={{ padding: "10px 22px", borderRadius: 10, fontSize: 13, fontWeight: 500, border: `1px solid ${t.border}`, color: t.sub, background: t.surface, textDecoration: "none" }}>{l.label}</a>
                    ))}
                  </div>
                </div>
                <div className="hero-img-col fu2" style={{ width: 340, flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, position: "relative" }}>
                  <div style={{ position: "relative", width: 240, height: 240 }}>
                    <svg className="avatar-ring" style={{ position: "absolute", inset: -12, width: "calc(100% + 24px)", height: "calc(100% + 24px)" }} viewBox="0 0 264 264">
                      <circle cx="132" cy="132" r="128" fill="none" stroke={`${A}33`} strokeWidth="1.5" strokeDasharray="6 10" />
                    </svg>
                    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, ${A}22 0%, transparent 70%)`, filter: "blur(16px)" }} />
                    <div className="img-holder" style={{ width: "100%", height: "100%", borderRadius: "50%", flexDirection: "column" }}>
                    <span style={{ fontSize: 48 }}>👩‍💻</span>
                  </div>
                  </div>
                  <div className="float-card" style={{ position: "absolute", top: 10, right: -10, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "10px 16px", boxShadow: `0 8px 24px ${A}22` }}>
                    <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "'Fraunces', serif", color: A }}>9+</div>
                    <div style={{ fontSize: 10, color: t.muted, letterSpacing: "0.06em" }}>PROJECTS</div>
                  </div>
                  <div className="float-card" style={{ position: "absolute", bottom: 40, left: -20, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "10px 16px", boxShadow: `0 8px 24px ${A}22`, animationDelay: "2.5s" }}>
                    <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "'Fraunces', serif", color: A }}>5+</div>
                    <div style={{ fontSize: 10, color: t.muted, letterSpacing: "0.06em" }}>TECH DOMAINS</div>
                  </div>
                </div>
              </div>
            </section>

            <section style={{ borderBottom: `1px solid ${t.border}`, padding: "0 40px" }}>
              <div className="stats-row" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
                {ME.stats.map((s, i) => (
                  <div key={i} style={{ padding: "28px 20px", borderRight: i < 3 ? `1px solid ${t.border}` : "none", textAlign: "center" }}>
                    <div style={{ fontFamily: "'Fraunces', serif", fontSize: 36, fontWeight: 900, color: A, lineHeight: 1 }}>{s.n}</div>
                    <div style={{ fontSize: 11, color: t.muted, marginTop: 7, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ padding: "60px 40px" }}>
              <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
                  <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 900, fontSize: 22, letterSpacing: "-0.5px" }}>Core Technologies<span style={{ color: A }}>.</span></h2>
                  <button onClick={() => setTab("Skills")} style={{ fontSize: 12, color: A, background: t.tagBg, border: `1px solid ${A}33`, borderRadius: 8, padding: "6px 16px", cursor: "pointer", fontWeight: 600 }}>View All →</button>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Data Analysis","Data Science","MERN Development","AIML"].map(s => (
                    <span key={s} style={{ padding: "7px 18px", borderRadius: 8, fontSize: 13, fontWeight: 400, border: `1px solid ${t.border}`, background: t.surface, color: t.text, transition: "all 0.17s", cursor: "default" }}>{s}</span>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ═══ SKILLS — ORBIT VIEW ═══ */}
        {tab === "Skills" && (
          <div style={{ padding: "52px 40px 80px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <SHead>Skills</SHead>
              <p className="fu1" style={{ fontSize: 14.5, color: t.sub, marginBottom: 40, maxWidth: 500, lineHeight: 1.75 }}>
                Each domain orbits live — hover to see what's in my toolkit.
              </p>

              {/* Filter pills */}
              <div className="fu2" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 44 }}>
                <button className="cat-pill" onClick={() => setActiveSkill(null)} style={{ padding: "8px 18px", borderRadius: 20, fontSize: 12.5, fontWeight: 600, border: `1.5px solid ${activeSkill === null ? A : t.border}`, background: activeSkill === null ? `${A}20` : t.surface, color: activeSkill === null ? A : t.muted, boxShadow: activeSkill === null ? `0 0 14px ${A}33` : "none" }}>All Domains</button>
                {Object.entries(ME.skills).map(([cat, data]) => (
                  <button key={cat} className="cat-pill" onClick={() => setActiveSkill(activeSkill === cat ? null : cat)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 18px", borderRadius: 20, fontSize: 12.5, fontWeight: 600, border: `1.5px solid ${activeSkill === cat ? data.color : t.border}`, background: activeSkill === cat ? `${data.color}20` : t.surface, color: activeSkill === cat ? data.color : t.muted, boxShadow: activeSkill === cat ? `0 0 14px ${data.color}33` : "none" }}>
                    <span>{data.icon}</span>{cat.split(" & ")[0].split(" / ")[0]}
                  </button>
                ))}
              </div>

              {/* Orbit grid — desktop */}
              <div className="orbit-grid fu3" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 28 }}>
                {Object.entries(ME.skills).map(([cat, data], idx) => {
                  const cfg = orbitCfg[idx];
                  const dimmed = activeSkill !== null && activeSkill !== cat;
                  return (
                    <div key={cat} className="orbit-box" style={{ background: t.surface, border: `1.5px solid ${dimmed ? t.border : data.color + "44"}`, borderRadius: 22, padding: "20px 12px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 0, opacity: dimmed ? 0.3 : 1, boxShadow: dimmed ? "none" : `0 0 40px ${data.color}15`, transition: "all 0.35s" }}>
                      <OrbitRing category={cat} data={data} size={cfg.size} radius={cfg.radius} speed={cfg.speed} offset={cfg.offset} dark={dark} />
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: data.color, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 6 }}>{cat}</div>
                    </div>
                  );
                })}
              </div>

              {/* Mobile fallback chip grid */}
              <div className="mobile-skills" style={{ gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                {Object.entries(ME.skills).map(([cat, data]) => (
                  <div key={cat} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: "20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                      <span style={{ fontSize: 18 }}>{data.icon}</span>
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: data.color, letterSpacing: "0.1em", textTransform: "uppercase" }}>{cat}</span>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {data.items.map(c => (
                        <span key={c} className="skill-chip-mobile" style={{ padding: "5px 12px", borderRadius: 6, fontSize: 12, border: `1px solid ${data.color}33`, background: `${data.color}12`, color: data.color, fontWeight: 500 }}>{c}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══ PROJECTS ═══ */}
        {tab === "Projects" && (
          <div style={{ padding: "52px 40px 80px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <SHead>Projects</SHead>
              <p className="fu1" style={{ fontSize: 14.5, color: t.sub, marginBottom: 48, maxWidth: 500, lineHeight: 1.75 }}>
                End-to-end builds across data science, AI, and full-stack engineering.
              </p>
              <div className="proj-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, gridAutoRows: "1fr" }}>
                {ME.projects.map((p, i) => (
                  <div key={i} className={`proj-cell fu${i % 3}`}>
                    <div className="proj-card" style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, overflow: "hidden" }}>
                      <ProjImage img={p.img} icon={p.icon} color={p.color} title={p.title} />
                      <div className="proj-body">
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 9.5, fontWeight: 700, color: p.color, background: `${p.color}18`, padding: "3px 10px", borderRadius: 20, border: `1px solid ${p.color}33`, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{p.tag.toUpperCase()}</span>
                          <a href={p.link} target="_blank" rel="noreferrer" style={{ fontSize: 16, color: t.muted, textDecoration: "none", flexShrink: 0, transition: "color 0.18s", lineHeight: 1 }}
                            onMouseEnter={e => e.target.style.color = p.color} onMouseLeave={e => e.target.style.color = t.muted}>↗</a>
                        </div>
                        <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 15.5, fontWeight: 700, lineHeight: 1.35, color: t.text }}>{p.title}</h3>
                        <p className="proj-desc" style={{ fontSize: 12, color: t.sub, lineHeight: 1.72 }}>{p.desc}</p>

                        {/* ── ALL stack tags, pill-shaped, all visible ── */}
                        <div className="stack-row" style={{ borderTopColor: t.border }}>
                          {p.stack.map(s => (
                            <span key={s} className="stack-tag" style={{ background: `${p.color}14`, color: p.color, borderColor: `${p.color}35` }}>{s}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══ EDUCATION — no certificates ═══ */}
        {tab === "Education" && (
          <div style={{ padding: "52px 40px 80px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <SHead>Education</SHead>
              <p className="fu1" style={{ fontSize: 14.5, color: t.sub, marginBottom: 48, maxWidth: 500, lineHeight: 1.75 }}>
                Academic foundation fueling a passion for data and technology.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {ME.education.map((e, i) => (
                  <div key={i} className={`edu-card fu${i}`} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, overflow: "hidden" }}>
                    <div style={{ height: 4, background: `linear-gradient(90deg, ${A}, ${A2}, transparent)` }} />
                    <div className="edu-row" style={{ display: "flex", gap: 32, padding: "36px 40px", alignItems: "flex-start" }}>
                      {/* icon */}
                      <div style={{ width: 72, height: 72, borderRadius: 18, background: t.tagBg, border: `1px solid ${A}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, flexShrink: 0, boxShadow: `0 0 20px ${A}18` }}>
                        {e.icon}
                      </div>
                      {/* content — full width, no certificate col */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
                          <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 700 }}>{e.degree}</h3>
                          <span style={{ fontSize: 12, color: A2, fontWeight: 600, background: `${A}15`, padding: "5px 14px", borderRadius: 7, fontFamily: "monospace", whiteSpace: "nowrap" }}>{e.year}</span>
                        </div>
                        <div style={{ fontSize: 15, color: A, fontWeight: 700, marginBottom: 14 }}>{e.school}</div>
                        <p style={{ fontSize: 14, color: t.sub, lineHeight: 1.85, marginBottom: 18 }}>{e.detail}</p>
                        <span style={{ fontSize: 13, background: t.tagBg, color: A, padding: "6px 18px", borderRadius: 8, fontWeight: 700, border: `1px solid ${A}22` }}>{e.gpa}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${t.border}`, padding: "24px 40px", position: "relative", zIndex: 1, background: dark ? "rgba(7,11,20,0.7)" : "rgba(240,244,255,0.7)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 900, fontSize: 18 }}>SP<span style={{ color: A }}>.</span></span>
        <p style={{ fontSize: 12, color: t.muted, letterSpacing: "0.04em" }}>Shruti Pachpor · 2026 <span style={{ color: A, margin: "0 4px" }}>✦</span> Built to impress</p>
        <div style={{ display: "flex", gap: 12 }}>
          {[{ l: "GitHub", h: ME.github }, { l: "LinkedIn", h: ME.linkedin }].map(x => (
            <a key={x.l} href={x.h} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: t.muted, textDecoration: "none", transition: "color 0.18s" }}
               onMouseEnter={e => e.target.style.color = A} onMouseLeave={e => e.target.style.color = t.muted}>{x.l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}

function SHead({ children }) {
  return (
    <h2 className="fu" style={{ fontFamily: "'Fraunces', serif", fontWeight: 900, fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "-1px", marginBottom: 12, lineHeight: 1.05 }}>
      {children}<span style={{ color: A }}>.</span>
    </h2>
  );
}