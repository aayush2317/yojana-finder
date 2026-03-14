import { useState, useEffect } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const schemes = [
  {
    id: 1,
    name: "PM Kisan Samman Nidhi",
    category: "Agriculture",
    icon: "🌾",
    benefit: "₹6,000 per year",
    description:
      "Financial support to small and marginal farmers directly transferred to their bank accounts in three equal installments of ₹2,000 each.",
    eligibility: { occupation: ["Farmer"], income: 300000, area: ["Rural", "Any"] },
    documents: ["Aadhaar Card", "Bank Passbook", "Land Records", "Mobile Number"],
    applyLink: "https://pmkisan.gov.in",
    state: "All India",
    tags: ["Farmer", "Income Support"],
  },
  {
    id: 2,
    name: "PM Awas Yojana (Gramin)",
    category: "Housing",
    icon: "🏡",
    benefit: "₹1.2–1.3 Lakh for house construction",
    description:
      "Provides financial assistance to rural households to construct a pucca house with basic amenities.",
    eligibility: { area: ["Rural"], income: 300000, occupation: ["Farmer", "Daily Wage Worker", "Unemployed", "Other"] },
    documents: ["Aadhaar Card", "BPL Card", "Bank Account", "Land Certificate"],
    applyLink: "https://pmayg.nic.in",
    state: "All India",
    tags: ["Rural", "Housing"],
  },
  {
    id: 3,
    name: "PM Awas Yojana (Urban)",
    category: "Housing",
    icon: "🏢",
    benefit: "₹2.5 Lakh subsidy on home loan",
    description:
      "Credit linked subsidy for economically weaker sections to buy or build houses in urban areas.",
    eligibility: { area: ["Urban"], income: 600000 },
    documents: ["Aadhaar Card", "Income Certificate", "Bank Statement", "Property Documents"],
    applyLink: "https://pmaymis.gov.in",
    state: "All India",
    tags: ["Urban", "Housing"],
  },
  {
    id: 4,
    name: "National Scholarship Portal (NSP)",
    category: "Education",
    icon: "🎓",
    benefit: "₹10,000–₹50,000 per year",
    description:
      "Scholarships for students from minority communities, SC/ST, and economically weaker sections to pursue higher education.",
    eligibility: { occupation: ["Student"], income: 250000, ageMin: 10, ageMax: 30 },
    documents: ["Aadhaar Card", "Income Certificate", "Marksheet", "Bank Account", "Category Certificate"],
    applyLink: "https://scholarships.gov.in",
    state: "All India",
    tags: ["Student", "Education"],
  },
  {
    id: 5,
    name: "Pradhan Mantri Mudra Yojana",
    category: "Business",
    icon: "💼",
    benefit: "Loan up to ₹10 Lakh",
    description:
      "Provides micro-finance loans to small businesses and entrepreneurs under three categories: Shishu, Kishor, and Tarun.",
    eligibility: { occupation: ["Small Business Owner", "Self Employed"] },
    documents: ["Aadhaar Card", "Business Plan", "Bank Statement", "Address Proof"],
    applyLink: "https://mudra.org.in",
    state: "All India",
    tags: ["Business", "Loan"],
  },
  {
    id: 6,
    name: "Ayushman Bharat (PMJAY)",
    category: "Health",
    icon: "🏥",
    benefit: "Health cover up to ₹5 Lakh per year",
    description:
      "World's largest health insurance scheme covering hospitalization expenses for secondary and tertiary care.",
    eligibility: { income: 250000 },
    documents: ["Aadhaar Card", "Ration Card", "SECC Data Registration"],
    applyLink: "https://pmjay.gov.in",
    state: "All India",
    tags: ["Health", "Insurance"],
  },
  {
    id: 7,
    name: "PM SVANidhi (Street Vendor Loan)",
    category: "Business",
    icon: "🛒",
    benefit: "Working capital loan up to ₹50,000",
    description:
      "Micro-credit facility for street vendors to restart their livelihoods after COVID-19 impact.",
    eligibility: { occupation: ["Street Vendor", "Self Employed", "Daily Wage Worker"] },
    documents: ["Aadhaar Card", "Vending Certificate", "Bank Account"],
    applyLink: "https://pmsvanidhi.mohua.gov.in",
    state: "All India",
    tags: ["Business", "Street Vendor"],
  },
  {
    id: 8,
    name: "Old Age Pension (NSAP)",
    category: "Social Welfare",
    icon: "👴",
    benefit: "₹200–₹500 per month",
    description:
      "Monthly pension for elderly citizens living below the poverty line under the National Social Assistance Programme.",
    eligibility: { ageMin: 60, income: 120000 },
    documents: ["Aadhaar Card", "Age Proof", "BPL Certificate", "Bank Account"],
    applyLink: "https://nsap.nic.in",
    state: "All India",
    tags: ["Senior Citizen", "Pension"],
  },
  {
    id: 9,
    name: "Sukanya Samriddhi Yojana",
    category: "Social Welfare",
    icon: "👧",
    benefit: "8.2% interest rate savings scheme",
    description:
      "A government-backed savings scheme for the girl child, offering attractive interest rates and tax benefits.",
    eligibility: { gender: ["Female"], ageMin: 0, ageMax: 10 },
    documents: ["Girl's Birth Certificate", "Parent's Aadhaar", "Address Proof"],
    applyLink: "https://www.indiapost.gov.in",
    state: "All India",
    tags: ["Girl Child", "Savings"],
  },
  {
    id: 10,
    name: "PM Fasal Bima Yojana",
    category: "Agriculture",
    icon: "🌱",
    benefit: "Crop insurance coverage",
    description:
      "Comprehensive crop insurance scheme that provides financial support to farmers suffering crop loss due to natural calamities.",
    eligibility: { occupation: ["Farmer"], area: ["Rural", "Any"] },
    documents: ["Aadhaar Card", "Land Records", "Bank Account", "Sowing Certificate"],
    applyLink: "https://pmfby.gov.in",
    state: "All India",
    tags: ["Farmer", "Insurance"],
  },
  {
    id: 11,
    name: "Startup India Seed Fund",
    category: "Business",
    icon: "🚀",
    benefit: "Up to ₹50 Lakh seed funding",
    description:
      "Financial assistance for startups for proof of concept, prototype development, product trials, and market entry.",
    eligibility: { occupation: ["Small Business Owner", "Self Employed"], ageMin: 18, ageMax: 45 },
    documents: ["DPIIT Recognition", "Business Plan", "Incorporation Certificate", "Aadhaar"],
    applyLink: "https://seedfund.startupindia.gov.in",
    state: "All India",
    tags: ["Startup", "Business"],
  },
  {
    id: 12,
    name: "e-Shram Card Benefits",
    category: "Labour",
    icon: "⚙️",
    benefit: "₹2 Lakh accident insurance + welfare benefits",
    description:
      "National database of unorganised workers providing accidental insurance and access to various welfare schemes.",
    eligibility: { occupation: ["Daily Wage Worker", "Farmer", "Self Employed", "Other"], income: 500000 },
    documents: ["Aadhaar Card", "Mobile Number", "Bank Account"],
    applyLink: "https://eshram.gov.in",
    state: "All India",
    tags: ["Labour", "Insurance"],
  },
];

const questions = [
  {
    id: "age",
    label: "How old are you?",
    hint: "Enter your current age in years",
    type: "number",
    placeholder: "e.g. 35",
    emoji: "🎂",
  },
  {
    id: "gender",
    label: "What is your gender?",
    hint: "Select one option",
    type: "select",
    emoji: "👤",
    options: ["Male", "Female", "Other / Prefer not to say"],
  },
  {
    id: "state",
    label: "Which state do you live in?",
    hint: "Select your home state",
    type: "select",
    emoji: "📍",
    options: [
      "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana",
      "Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
      "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
      "Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh","Other",
    ],
  },
  {
    id: "area",
    label: "Do you live in a rural or urban area?",
    hint: "Village = Rural, City/Town = Urban",
    type: "select",
    emoji: "🏘️",
    options: ["Rural", "Urban"],
  },
  {
    id: "occupation",
    label: "What is your main occupation?",
    hint: "Choose the option that best describes you",
    type: "select",
    emoji: "💼",
    options: [
      "Farmer","Student","Small Business Owner","Self Employed","Daily Wage Worker",
      "Street Vendor","Salaried Employee","Unemployed","Other",
    ],
  },
  {
    id: "income",
    label: "What is your yearly household income?",
    hint: "Approximate annual income of your entire family",
    type: "select",
    emoji: "💰",
    options: [
      { label: "Below ₹1 Lakh", value: 100000 },
      { label: "₹1 – 2.5 Lakh", value: 250000 },
      { label: "₹2.5 – 3 Lakh", value: 300000 },
      { label: "₹3 – 5 Lakh", value: 500000 },
      { label: "₹5 – 8 Lakh", value: 800000 },
      { label: "Above ₹8 Lakh", value: 900000 },
    ],
  },
];

// ─── ELIGIBILITY ENGINE ───────────────────────────────────────────────────────

function matchSchemes(answers) {
  return schemes.map((scheme) => {
    const el = scheme.eligibility;
    let score = 0;
    let total = 0;

    if (el.occupation) {
      total++;
      if (el.occupation.includes(answers.occupation)) score++;
    }
    if (el.income !== undefined) {
      total++;
      if (answers.income <= el.income) score++;
    }
    if (el.area) {
      total++;
      if (el.area.includes(answers.area) || el.area.includes("Any")) score++;
    }
    if (el.gender) {
      total++;
      if (el.gender.includes(answers.gender)) score++;
    }
    if (el.ageMin !== undefined) {
      total++;
      if (answers.age >= el.ageMin) score++;
    }
    if (el.ageMax !== undefined) {
      total++;
      if (answers.age <= el.ageMax) score++;
    }

    const ratio = total === 0 ? 1 : score / total;
    let status = "not_eligible";
    if (ratio === 1) status = "eligible";
    else if (ratio >= 0.5) status = "maybe";

    return { ...scheme, status, matchScore: ratio };
  }).filter(s => s.status !== "not_eligible")
    .sort((a, b) => b.matchScore - a.matchScore);
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

const categoryColors = {
  Agriculture: "#2d6a4f",
  Housing: "#e76f51",
  Education: "#457b9d",
  Business: "#6a4c93",
  Health: "#e63946",
  "Social Welfare": "#f4a261",
  Labour: "#264653",
};

function StatusBadge({ status }) {
  const map = {
    eligible: { label: "✔ Eligible", bg: "#d4edda", color: "#155724", border: "#c3e6cb" },
    maybe: { label: "⚠ Possibly Eligible", bg: "#fff3cd", color: "#856404", border: "#ffc107" },
    not_eligible: { label: "✖ Not Eligible", bg: "#f8d7da", color: "#721c24", border: "#f5c6cb" },
  };
  const s = map[status];
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 700,
      letterSpacing: 0.3, fontFamily: "inherit",
    }}>{s.label}</span>
  );
}

function SchemeCard({ scheme, onClick }) {
  const catColor = categoryColors[scheme.category] || "#888";
  return (
    <div
      onClick={() => onClick(scheme)}
      style={{
        background: "#fff",
        border: "1.5px solid #e8e8e8",
        borderRadius: 16,
        padding: "18px 20px",
        cursor: "pointer",
        transition: "transform 0.15s, box-shadow 0.15s",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)"; }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{
          fontSize: 32, width: 52, height: 52, display: "flex", alignItems: "center",
          justifyContent: "center", background: `${catColor}15`, borderRadius: 12, flexShrink: 0,
        }}>{scheme.icon}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#1a1a2e", lineHeight: 1.3, fontFamily: "'Noto Serif', Georgia, serif" }}>
              {scheme.name}
            </h3>
            <StatusBadge status={scheme.status} />
          </div>
          <div style={{ marginTop: 4 }}>
            <span style={{
              fontSize: 11, fontWeight: 600, color: catColor,
              background: `${catColor}15`, borderRadius: 6, padding: "2px 8px",
              textTransform: "uppercase", letterSpacing: 0.5,
            }}>{scheme.category}</span>
          </div>
          <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 18 }}>💫</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#2d6a4f" }}>{scheme.benefit}</span>
          </div>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "#666", lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
            {scheme.description}
          </p>
        </div>
      </div>
      <div style={{ marginTop: 14, display: "flex", justifyContent: "flex-end" }}>
        <button style={{
          background: "#1a1a2e", color: "#fff", border: "none",
          borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 600,
          cursor: "pointer", transition: "background 0.15s",
        }}>View Details →</button>
      </div>
    </div>
  );
}

function LandingPage({ onStart }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: "24px 20px", fontFamily: "'Noto Sans', 'Segoe UI', sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      {/* Decorative circles */}
      {[{ size: 300, top: -80, right: -80, opacity: 0.07 }, { size: 200, bottom: 40, left: -60, opacity: 0.05 }].map((c, i) => (
        <div key={i} style={{
          position: "absolute", width: c.size, height: c.size,
          borderRadius: "50%", border: "60px solid #FF9933",
          top: c.top, right: c.right, bottom: c.bottom, left: c.left, opacity: c.opacity,
          pointerEvents: "none",
        }} />
      ))}

      <div style={{
        maxWidth: 480, width: "100%", textAlign: "center",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.7s ease",
      }}>
        {/* Tricolour accent */}
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 28 }}>
          {["#FF9933", "#fff", "#138808"].map((c, i) => (
            <div key={i} style={{ width: 40, height: 5, borderRadius: 3, background: c, opacity: 0.9 }} />
          ))}
        </div>

        <div style={{
          fontSize: 64, marginBottom: 8,
          filter: "drop-shadow(0 4px 12px rgba(255,153,51,0.3))",
        }}>🇮🇳</div>

        <h1 style={{
          fontFamily: "'Noto Serif', Georgia, serif",
          fontSize: "clamp(28px, 6vw, 42px)",
          fontWeight: 900, color: "#fff",
          margin: "0 0 6px", lineHeight: 1.2,
          textShadow: "0 2px 20px rgba(0,0,0,0.3)",
        }}>
          Yojana Finder
        </h1>
        <p style={{ color: "#FF9933", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", margin: "0 0 28px" }}>
          सरकारी योजनाएं खोजें
        </p>

        <div style={{
          background: "rgba(255,255,255,0.07)", backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20,
          padding: "28px 24px", marginBottom: 32,
        }}>
          <h2 style={{ color: "#fff", fontSize: "clamp(18px, 4vw, 24px)", fontWeight: 700, margin: "0 0 12px", fontFamily: "'Noto Serif', serif" }}>
            Find Government Schemes<br />You Are Eligible For
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, margin: "0 0 0", lineHeight: 1.6 }}>
            Answer a few simple questions and instantly discover benefits you deserve — in under 1 minute.
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 12, marginBottom: 32, justifyContent: "center" }}>
          {[{ n: "12+", l: "Schemes" }, { n: "1 min", l: "Quick Check" }, { n: "Free", l: "No Cost" }].map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.08)", borderRadius: 12,
              padding: "12px 16px", flex: 1, textAlign: "center",
              border: "1px solid rgba(255,255,255,0.1)",
            }}>
              <div style={{ color: "#FF9933", fontSize: 20, fontWeight: 800, fontFamily: "'Noto Serif', serif" }}>{s.n}</div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          style={{
            background: "linear-gradient(135deg, #FF9933, #f77f00)",
            color: "#fff", border: "none", borderRadius: 14,
            padding: "18px 48px", fontSize: 18, fontWeight: 800,
            cursor: "pointer", width: "100%",
            boxShadow: "0 8px 32px rgba(255,153,51,0.4)",
            transition: "transform 0.15s, box-shadow 0.15s",
            fontFamily: "inherit", letterSpacing: 0.5,
          }}
          onMouseEnter={e => { e.target.style.transform = "scale(1.03)"; e.target.style.boxShadow = "0 12px 40px rgba(255,153,51,0.55)"; }}
          onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 8px 32px rgba(255,153,51,0.4)"; }}
        >
          ✦ Check My Eligibility
        </button>

        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 16 }}>
          Free to use · No login required · 100% private
        </p>

        {/* Scheme category chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 28 }}>
          {["🌾 Agriculture","🏡 Housing","🎓 Education","💼 Business","🏥 Health","👴 Pension"].map(t => (
            <span key={t} style={{
              background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.65)",
              borderRadius: 20, padding: "5px 12px", fontSize: 12,
              border: "1px solid rgba(255,255,255,0.12)",
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuestionPage({ onComplete, onBack }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [value, setValue] = useState("");
  const [animDir, setAnimDir] = useState("in");

  const q = questions[step];
  const progress = ((step) / questions.length) * 100;

  const goNext = () => {
    if (!value && value !== 0) return;
    const newAnswers = { ...answers, [q.id]: q.type === "number" ? parseInt(value) : (q.options && typeof q.options[0] === "object" ? q.options.find(o => o.label === value)?.value : value) };
    if (step + 1 >= questions.length) {
      onComplete(newAnswers);
    } else {
      setAnimDir("out");
      setTimeout(() => { setAnswers(newAnswers); setStep(s => s + 1); setValue(""); setAnimDir("in"); }, 200);
    }
  };

  const goPrev = () => {
    if (step === 0) { onBack(); return; }
    setAnimDir("out");
    setTimeout(() => { setStep(s => s - 1); setValue(answers[questions[step - 1].id] || ""); setAnimDir("in"); }, 200);
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#f7f5ef",
      fontFamily: "'Noto Sans', 'Segoe UI', sans-serif",
      display: "flex", flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{ background: "#1a1a2e", padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={goPrev} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 16 }}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>
            Question {step + 1} of {questions.length}
          </div>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, height: 6, overflow: "hidden" }}>
            <div style={{
              height: "100%", background: "linear-gradient(90deg, #FF9933, #f77f00)",
              width: `${progress}%`, borderRadius: 10,
              transition: "width 0.4s ease",
            }} />
          </div>
        </div>
        <div style={{ color: "#FF9933", fontWeight: 700, fontSize: 14 }}>{Math.round(progress)}%</div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 20px 24px", maxWidth: 480, margin: "0 auto", width: "100%" }}>
        <div style={{
          opacity: animDir === "in" ? 1 : 0,
          transform: animDir === "in" ? "translateX(0)" : "translateX(-20px)",
          transition: "all 0.2s ease",
          width: "100%",
        }}>
          <div style={{ fontSize: 52, textAlign: "center", marginBottom: 16 }}>{q.emoji}</div>
          <h2 style={{
            fontFamily: "'Noto Serif', Georgia, serif",
            fontSize: "clamp(20px, 5vw, 26px)",
            fontWeight: 800, color: "#1a1a2e",
            textAlign: "center", margin: "0 0 8px",
          }}>{q.label}</h2>
          <p style={{ textAlign: "center", color: "#888", fontSize: 14, margin: "0 0 28px" }}>{q.hint}</p>

          {q.type === "number" && (
            <input
              type="number"
              value={value}
              onChange={e => setValue(e.target.value)}
              onKeyDown={e => e.key === "Enter" && goNext()}
              placeholder={q.placeholder}
              style={{
                width: "100%", padding: "16px 20px", fontSize: 22, fontWeight: 700,
                border: "2px solid #e0e0e0", borderRadius: 14, outline: "none",
                background: "#fff", color: "#1a1a2e", textAlign: "center",
                boxSizing: "border-box", fontFamily: "inherit",
                transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "#FF9933"}
              onBlur={e => e.target.style.borderColor = "#e0e0e0"}
              autoFocus
            />
          )}

          {q.type === "select" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {q.options.map((opt, i) => {
                const label = typeof opt === "object" ? opt.label : opt;
                const isSelected = value === label;
                return (
                  <button key={i}
                    onClick={() => setValue(label)}
                    style={{
                      padding: "14px 20px", borderRadius: 12, fontSize: 15, textAlign: "left",
                      border: `2px solid ${isSelected ? "#FF9933" : "#e0e0e0"}`,
                      background: isSelected ? "#fff8f0" : "#fff",
                      color: isSelected ? "#f77f00" : "#333",
                      fontWeight: isSelected ? 700 : 500,
                      cursor: "pointer", transition: "all 0.15s",
                      fontFamily: "inherit",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                    }}>
                    {label}
                    {isSelected && <span style={{ fontSize: 18 }}>✓</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div style={{ marginTop: "auto", paddingTop: 32, width: "100%" }}>
          <button
            onClick={goNext}
            disabled={!value && value !== 0}
            style={{
              width: "100%", padding: "16px", borderRadius: 14, fontSize: 17,
              fontWeight: 700, border: "none", cursor: value ? "pointer" : "not-allowed",
              background: value ? "linear-gradient(135deg, #FF9933, #f77f00)" : "#e0e0e0",
              color: value ? "#fff" : "#aaa",
              transition: "all 0.2s", fontFamily: "inherit",
              boxShadow: value ? "0 4px 16px rgba(255,153,51,0.35)" : "none",
            }}>
            {step + 1 >= questions.length ? "See My Schemes →" : "Next Question →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ResultsPage({ answers, onReset, onViewScheme }) {
  const [filter, setFilter] = useState("All");
  const matched = matchSchemes(answers);
  const eligible = matched.filter(s => s.status === "eligible");
  const maybe = matched.filter(s => s.status === "maybe");
  const all = [...eligible, ...maybe];

  const categories = ["All", ...Array.from(new Set(all.map(s => s.category)))];
  const displayed = filter === "All" ? all : all.filter(s => s.category === filter);

  return (
    <div style={{
      minHeight: "100vh", background: "#f7f5ef",
      fontFamily: "'Noto Sans', 'Segoe UI', sans-serif",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e, #302b63)",
        padding: "24px 20px 28px",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h1 style={{ color: "#fff", margin: 0, fontSize: 20, fontFamily: "'Noto Serif', serif", fontWeight: 800 }}>
              Your Schemes
            </h1>
            <button onClick={onReset} style={{
              background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
              color: "#fff", borderRadius: 8, padding: "6px 14px", fontSize: 13,
              cursor: "pointer", fontFamily: "inherit",
            }}>← Start Over</button>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ background: "#138808", borderRadius: 12, padding: "12px 16px", flex: 1, textAlign: "center" }}>
              <div style={{ color: "#fff", fontSize: 28, fontWeight: 900 }}>{eligible.length}</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>✔ Eligible</div>
            </div>
            <div style={{ background: "#b8860b", borderRadius: 12, padding: "12px 16px", flex: 1, textAlign: "center" }}>
              <div style={{ color: "#fff", fontSize: 28, fontWeight: 900 }}>{maybe.length}</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>⚠ Possibly</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 16px", flex: 1, textAlign: "center" }}>
              <div style={{ color: "#FF9933", fontSize: 28, fontWeight: 900 }}>{all.length}</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>Total Found</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "20px 16px" }}>
        {/* Filter chips */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 16 }}>
          {categories.map(cat => (
            <button key={cat}
              onClick={() => setFilter(cat)}
              style={{
                whiteSpace: "nowrap", borderRadius: 20, padding: "7px 16px",
                border: `1.5px solid ${filter === cat ? "#1a1a2e" : "#ddd"}`,
                background: filter === cat ? "#1a1a2e" : "#fff",
                color: filter === cat ? "#fff" : "#555",
                fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                transition: "all 0.15s",
              }}>{cat}</button>
          ))}
        </div>

        {displayed.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#888" }}>
            <div style={{ fontSize: 48 }}>🔍</div>
            <p>No schemes found for this category.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {displayed.map(scheme => (
              <SchemeCard key={scheme.id} scheme={scheme} onClick={onViewScheme} />
            ))}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 28, padding: "16px", background: "#fff", borderRadius: 12, border: "1px solid #eee" }}>
          <p style={{ margin: 0, fontSize: 12, color: "#aaa", lineHeight: 1.6 }}>
            Results based on the information you provided. Eligibility may vary. Visit the official government portal to confirm your eligibility.
          </p>
        </div>
      </div>
    </div>
  );
}

function SchemeDetailPage({ scheme, onBack }) {
  const catColor = categoryColors[scheme.category] || "#888";
  return (
    <div style={{
      minHeight: "100vh", background: "#f7f5ef",
      fontFamily: "'Noto Sans', 'Segoe UI', sans-serif",
    }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${catColor}, ${catColor}cc)`,
        padding: "24px 20px 32px",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <button onClick={onBack} style={{
            background: "rgba(255,255,255,0.2)", border: "none", color: "#fff",
            borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 14, marginBottom: 20,
            fontFamily: "inherit",
          }}>← Back to Results</button>
          <div style={{ fontSize: 52, marginBottom: 12 }}>{scheme.icon}</div>
          <h1 style={{
            color: "#fff", margin: "0 0 8px",
            fontFamily: "'Noto Serif', Georgia, serif",
            fontSize: "clamp(20px, 5vw, 28px)", fontWeight: 900,
          }}>{scheme.name}</h1>
          <div style={{ marginBottom: 12 }}>
            <StatusBadge status={scheme.status} />
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 10, padding: "10px 16px", display: "inline-block" }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>💫 {scheme.benefit}</span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "20px 16px" }}>

        {/* Description */}
        <div style={{ background: "#fff", borderRadius: 16, padding: "20px", marginBottom: 16, border: "1px solid #eee" }}>
          <h3 style={{ margin: "0 0 10px", color: "#1a1a2e", fontFamily: "'Noto Serif', serif", fontSize: 16 }}>About This Scheme</h3>
          <p style={{ margin: 0, color: "#555", lineHeight: 1.7, fontSize: 14 }}>{scheme.description}</p>
        </div>

        {/* Eligibility */}
        <div style={{ background: "#fff", borderRadius: 16, padding: "20px", marginBottom: 16, border: "1px solid #eee" }}>
          <h3 style={{ margin: "0 0 14px", color: "#1a1a2e", fontFamily: "'Noto Serif', serif", fontSize: 16 }}>Eligibility Criteria</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {scheme.eligibility.occupation && (
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "#138808", fontSize: 16 }}>✔</span>
                <span style={{ fontSize: 14, color: "#444" }}>Occupation: {scheme.eligibility.occupation.join(", ")}</span>
              </div>
            )}
            {scheme.eligibility.income && (
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "#138808", fontSize: 16 }}>✔</span>
                <span style={{ fontSize: 14, color: "#444" }}>Annual income below ₹{(scheme.eligibility.income / 100000).toFixed(1)} Lakh</span>
              </div>
            )}
            {scheme.eligibility.area && (
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "#138808", fontSize: 16 }}>✔</span>
                <span style={{ fontSize: 14, color: "#444" }}>Area: {scheme.eligibility.area.join(" or ")}</span>
              </div>
            )}
            {scheme.eligibility.ageMin !== undefined && (
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "#138808", fontSize: 16 }}>✔</span>
                <span style={{ fontSize: 14, color: "#444" }}>
                  Age: {scheme.eligibility.ageMin}{scheme.eligibility.ageMax !== undefined ? `–${scheme.eligibility.ageMax}` : "+"} years
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Documents */}
        <div style={{ background: "#fff", borderRadius: 16, padding: "20px", marginBottom: 16, border: "1px solid #eee" }}>
          <h3 style={{ margin: "0 0 14px", color: "#1a1a2e", fontFamily: "'Noto Serif', serif", fontSize: 16 }}>Required Documents</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {scheme.documents.map((doc, i) => (
              <span key={i} style={{
                background: "#f0f4ff", color: "#1a1a2e",
                borderRadius: 8, padding: "6px 12px", fontSize: 13, fontWeight: 500,
                border: "1px solid #dde4ff",
              }}>📄 {doc}</span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
          {scheme.tags.map((tag, i) => (
            <span key={i} style={{
              background: `${catColor}15`, color: catColor,
              borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600,
            }}>#{tag}</span>
          ))}
        </div>

        {/* Apply Button */}
        <a
          href={scheme.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "block", textAlign: "center",
            background: `linear-gradient(135deg, ${catColor}, ${catColor}cc)`,
            color: "#fff", textDecoration: "none",
            borderRadius: 14, padding: "18px", fontSize: 17, fontWeight: 800,
            boxShadow: `0 6px 24px ${catColor}55`,
            fontFamily: "inherit",
          }}>
          🔗 Apply on Official Website
        </a>

        <p style={{ textAlign: "center", fontSize: 11, color: "#aaa", marginTop: 12 }}>
          You will be redirected to the official government portal
        </p>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("landing"); // landing | questions | results | detail
  const [answers, setAnswers] = useState(null);
  const [selectedScheme, setSelectedScheme] = useState(null);

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      {screen === "landing" && (
        <LandingPage onStart={() => setScreen("questions")} />
      )}
      {screen === "questions" && (
        <QuestionPage
          onComplete={(ans) => { setAnswers(ans); setScreen("results"); }}
          onBack={() => setScreen("landing")}
        />
      )}
      {screen === "results" && answers && (
        <ResultsPage
          answers={answers}
          onReset={() => { setAnswers(null); setScreen("landing"); }}
          onViewScheme={(scheme) => { setSelectedScheme(scheme); setScreen("detail"); }}
        />
      )}
      {screen === "detail" && selectedScheme && (
        <SchemeDetailPage
          scheme={selectedScheme}
          onBack={() => setScreen("results")}
        />
      )}
    </div>
  );
}