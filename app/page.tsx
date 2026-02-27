"use client";
import { useState } from "react";

/* ── Types ── */
interface Question {
  id: string;
  category: string;
  text: string;
  options: { label: string; score: number }[];
}

const QUESTIONS: Question[] = [
  // Data & Infrastructure
  { id: "d1", category: "Data & Infrastructure", text: "Hoe is jullie klantdata georganiseerd?", options: [
    { label: "Verspreid over losse spreadsheets en systemen", score: 1 },
    { label: "Gecentraliseerd in een CRM, maar niet altijd up-to-date", score: 2 },
    { label: "Schoon, gecentraliseerd CRM met regelmatige updates", score: 3 },
    { label: "Geïntegreerd data-ecosysteem met real-time syncs", score: 4 },
  ]},
  { id: "d2", category: "Data & Infrastructure", text: "Hoe meten jullie marketing performance?", options: [
    { label: "We kijken af en toe in Google Analytics", score: 1 },
    { label: "Maandelijkse rapportages, handmatig samengesteld", score: 2 },
    { label: "Dashboards met wekelijkse KPI tracking", score: 3 },
    { label: "Real-time dashboards met geautomatiseerde alerts", score: 4 },
  ]},
  { id: "d3", category: "Data & Infrastructure", text: "Hoe worden marketing en sales data aan elkaar gekoppeld?", options: [
    { label: "Niet — marketing en sales werken los van elkaar", score: 1 },
    { label: "Handmatige overdracht (Excel, email)", score: 2 },
    { label: "CRM koppeling, maar beperkt inzicht in de funnel", score: 3 },
    { label: "Volledige closed-loop: van eerste klik tot deal", score: 4 },
  ]},
  // Team & Skills
  { id: "t1", category: "Team & Skills", text: "Hoeveel teamleden gebruiken AI-tools in hun dagelijks werk?", options: [
    { label: "Niemand / we hebben het nog niet geprobeerd", score: 1 },
    { label: "Een enkeling experimenteert (ChatGPT, etc.)", score: 2 },
    { label: "Meerdere teamleden gebruiken AI regelmatig", score: 3 },
    { label: "AI is geïntegreerd in onze workflows en processen", score: 4 },
  ]},
  { id: "t2", category: "Team & Skills", text: "Hoe staat het team tegenover AI-adoptie?", options: [
    { label: "Sceptisch of angstig — 'vervangt het onze baan?'", score: 1 },
    { label: "Nieuwsgierig maar afwachtend", score: 2 },
    { label: "Enthousiast en bereid om te leren", score: 3 },
    { label: "Proactief — team experimenteert en deelt learnings", score: 4 },
  ]},
  { id: "t3", category: "Team & Skills", text: "Is er iemand verantwoordelijk voor AI/innovatie?", options: [
    { label: "Nee, dat ligt bij niemand specifiek", score: 1 },
    { label: "De marketingmanager kijkt ernaar 'als er tijd is'", score: 2 },
    { label: "Er is een innovatie-champion die het trekt", score: 3 },
    { label: "We hebben een dedicated rol of team voor martech/AI", score: 4 },
  ]},
  // Strategy & Processes
  { id: "s1", category: "Strategie & Processen", text: "Hoe worden marketing campagnes momenteel gepland?", options: [
    { label: "Ad-hoc, op gevoel en ervaring", score: 1 },
    { label: "Kwartaalplanning met vaste kalender", score: 2 },
    { label: "Data-informed planning met A/B testing", score: 3 },
    { label: "Predictive planning met AI-gestuurde optimalisatie", score: 4 },
  ]},
  { id: "s2", category: "Strategie & Processen", text: "Hoe wordt content gecreëerd?", options: [
    { label: "Volledig handmatig, kost veel tijd", score: 1 },
    { label: "Handmatig met wat AI-hulp (ChatGPT voor tekst)", score: 2 },
    { label: "Mix van AI-generated en handmatig, met quality check", score: 3 },
    { label: "AI-first workflow: AI genereert, mens curated en publiceert", score: 4 },
  ]},
  { id: "s3", category: "Strategie & Processen", text: "Hoe persoonlijk is jullie klantcommunicatie?", options: [
    { label: "Iedereen krijgt dezelfde berichten", score: 1 },
    { label: "Basis segmentatie (bestaand vs. nieuw)", score: 2 },
    { label: "Segmentatie op gedrag en interesses", score: 3 },
    { label: "Hyper-personalisatie: unieke content per klantprofiel", score: 4 },
  ]},
  // Tools & Budget
  { id: "b1", category: "Tools & Budget", text: "Welke marketing automation tools gebruiken jullie?", options: [
    { label: "Geen — alles gaat handmatig", score: 1 },
    { label: "Email tool (Mailchimp/ActiveCampaign) en social scheduler", score: 2 },
    { label: "Marketing automation platform (HubSpot, Marketo, etc.)", score: 3 },
    { label: "Volledige martech stack met AI-integraties", score: 4 },
  ]},
  { id: "b2", category: "Tools & Budget", text: "Hoeveel budget is er gereserveerd voor AI/innovatie?", options: [
    { label: "Geen specifiek budget", score: 1 },
    { label: "We kunnen kleine experimenten doen (<€5K)", score: 2 },
    { label: "Er is budget voor tools en training (€5-25K)", score: 3 },
    { label: "Serieus innovatiebudget (€25K+) met management buy-in", score: 4 },
  ]},
  { id: "b3", category: "Tools & Budget", text: "Hoe snel kunnen jullie nieuwe tools implementeren?", options: [
    { label: "Maanden — goedkeuring, IT, procurement...", score: 1 },
    { label: "Weken — er moet een business case zijn", score: 2 },
    { label: "Dagen — we zijn wendbaar en beslissen snel", score: 3 },
    { label: "Direct — team mag experimenteren met nieuwe tools", score: 4 },
  ]},
];

const CATEGORIES = ["Data & Infrastructure", "Team & Skills", "Strategie & Processen", "Tools & Budget"];

interface CategoryResult {
  name: string;
  score: number;
  max: number;
  pct: number;
  level: string;
  color: string;
  tips: string[];
}

function getLevel(pct: number): { level: string; color: string } {
  if (pct <= 25) return { level: "Beginner", color: "#FF4757" };
  if (pct <= 50) return { level: "Bewust", color: "#FF8C42" };
  if (pct <= 75) return { level: "Gevorderd", color: "#FFB800" };
  return { level: "AI-Ready", color: "#00D68F" };
}

const TIPS: Record<string, Record<string, string[]>> = {
  "Data & Infrastructure": {
    Beginner: ["Start met het centraliseren van klantdata in één CRM", "Stel Google Analytics 4 in met conversietracking", "Koppel je belangrijkste databronnen (CRM, ads, analytics)"],
    Bewust: ["Implementeer UTM-tracking voor alle campagnes", "Bouw een marketing dashboard met je top-10 KPIs", "Automatiseer maandelijkse rapportages"],
    Gevorderd: ["Implementeer server-side tracking voor betere data", "Bouw predictive lead scoring op basis van historische data", "Zet real-time alerts op voor afwijkingen in KPIs"],
    "AI-Ready": ["Experimenteer met AI-gestuurde attributiemodellen", "Bouw een customer data platform (CDP) voor 360° klantbeeld", "Test automated bidding strategieën met eigen data"],
  },
  "Team & Skills": {
    Beginner: ["Organiseer een AI-introductie workshop voor het hele team", "Geef iedereen toegang tot ChatGPT/Claude voor dagelijks werk", "Start met één AI-use case die direct tijd bespaart"],
    Bewust: ["Creëer een 'AI Champions' programma — enthousiastelingen trainen collega's", "Wijs 2 uur per week toe aan AI-experimenteren", "Deel successen intern om adoptie te versnellen"],
    Gevorderd: ["Investeer in geavanceerde AI-training (prompt engineering, automation)", "Stel KPIs op voor AI-adoptie en tijdsbesparing", "Formaliseer AI-processen in standaard workflows"],
    "AI-Ready": ["Word een thought leader: deel jullie AI-journey extern", "Recruiter specifiek op AI/martech skills", "Bouw eigen custom AI-tools voor jullie unieke processen"],
  },
  "Strategie & Processen": {
    Beginner: ["Begin met A/B testing op de belangrijkste kanalen", "Gebruik AI voor content ideation en eerste drafts", "Segmenteer je emaillijst op minimaal 3 criteria"],
    Bewust: ["Implementeer marketing automation voor lead nurturing", "Bouw customer journeys met getriggerde communicatie", "Test AI-gegenereerde ad copy naast handgeschreven versies"],
    Gevorderd: ["Gebruik predictive analytics voor campagneplanning", "Implementeer dynamic content personalisatie", "Automatiseer reporting en laat AI afwijkingen detecteren"],
    "AI-Ready": ["Bouw een AI-first contentproductie workflow", "Test agentic AI voor autonome campagne-optimalisatie", "Experimenteer met AI-gestuurde pricing en aanbiedingen"],
  },
  "Tools & Budget": {
    Beginner: ["Start met gratis AI-tools: ChatGPT, Canva AI, Google's AI features", "Reserveer minimaal €5K voor AI-experimenten dit jaar", "Kies één marketing automation platform en implementeer het"],
    Bewust: ["Evalueer AI-add-ons voor je bestaande tools", "Budget €10-20K voor een AI-pilot project", "Overweeg een marketing technology audit"],
    Gevorderd: ["Integreer je martech stack met API-koppelingen", "Investeer in custom AI-oplossingen voor jullie grootste bottlenecks", "Bouw een innovatie-roadmap voor de komende 12 maanden"],
    "AI-Ready": ["Evalueer cutting-edge tools: AI agents, autonomous workflows", "Overweeg een dedicated martech/AI budget line", "Word early adopter van nieuwe AI-marketing platforms"],
  },
};

/* ── Lead Form ── */
interface LeadData { name: string; email: string; company: string; phone: string; }

function LeadForm({ onSubmit }: { onSubmit: (data: LeadData) => void }) {
  const [data, setData] = useState<LeadData>({ name: "", email: "", company: "", phone: "" });
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, textAlign: "center" }}>📋 Ontvang je persoonlijk rapport</h2>
      <p style={{ color: "#8888AA", marginBottom: 24, textAlign: "center" }}>Vul je gegevens in en ontvang direct je AI Readiness Score met gepersonaliseerde aanbevelingen.</p>
      {[
        { key: "name", label: "Naam", placeholder: "Jan de Vries", type: "text" },
        { key: "company", label: "Bedrijf", placeholder: "Jouw Bedrijf B.V.", type: "text" },
        { key: "email", label: "Email", placeholder: "jan@bedrijf.nl", type: "email" },
        { key: "phone", label: "Telefoon (optioneel)", placeholder: "+31 6 12345678", type: "tel" },
      ].map(f => (
        <div key={f.key} style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 14, fontWeight: 600, marginBottom: 4, color: "#E0E0F0" }}>{f.label}</label>
          <input
            type={f.type}
            placeholder={f.placeholder}
            value={data[f.key as keyof LeadData]}
            onChange={e => setData({ ...data, [f.key]: e.target.value })}
            required={f.key !== "phone"}
            style={{ width: "100%", padding: "12px 16px", background: "#12122A", border: "1px solid #1E1E3A", borderRadius: 8, color: "#E0E0F0", fontSize: 16 }}
          />
        </div>
      ))}
      <button
        onClick={() => { if (data.name && data.email && data.company) onSubmit(data); }}
        style={{ width: "100%", padding: "14px", background: "#0047FF", border: "none", borderRadius: 8, color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 8 }}
      >
        Bekijk mijn AI Readiness Score →
      </button>
    </div>
  );
}

/* ── Results ── */
function Results({ answers, lead }: { answers: Record<string, number>; lead: LeadData }) {
  const catResults: CategoryResult[] = CATEGORIES.map(cat => {
    const qs = QUESTIONS.filter(q => q.category === cat);
    const score = qs.reduce((s, q) => s + (answers[q.id] || 1), 0);
    const max = qs.length * 4;
    const pct = Math.round((score / max) * 100);
    const { level, color } = getLevel(pct);
    const tips = TIPS[cat]?.[level] || [];
    return { name: cat, score, max, pct, level, color, tips };
  });

  const totalScore = catResults.reduce((s, c) => s + c.score, 0);
  const totalMax = catResults.reduce((s, c) => s + c.max, 0);
  const totalPct = Math.round((totalScore / totalMax) * 100);
  const { level: totalLevel, color: totalColor } = getLevel(totalPct);

  const circumference = 2 * Math.PI * 80;
  const offset = circumference - (totalPct / 100) * circumference;

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <p style={{ color: "#8888AA", marginBottom: 8 }}>AI Readiness Score voor <strong style={{ color: "#E0E0F0" }}>{lead.company}</strong></p>
        <svg width="200" height="200" viewBox="0 0 200 200" style={{ margin: "0 auto", display: "block" }}>
          <circle cx="100" cy="100" r="80" fill="none" stroke="#1E1E3A" strokeWidth="12" />
          <circle cx="100" cy="100" r="80" fill="none" stroke={totalColor} strokeWidth="12"
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round" transform="rotate(-90 100 100)"
            style={{ transition: "stroke-dashoffset 1s ease" }} />
          <text x="100" y="90" textAnchor="middle" fill={totalColor} fontSize="40" fontWeight="800">{totalPct}%</text>
          <text x="100" y="115" textAnchor="middle" fill="#8888AA" fontSize="14" fontWeight="600">{totalLevel}</text>
        </svg>
        <p style={{ color: "#8888AA", marginTop: 12 }}>{totalScore} / {totalMax} punten</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 40 }}>
        {catResults.map(c => (
          <div key={c.name} style={{ background: "#12122A", borderRadius: 12, padding: 24, border: "1px solid #1E1E3A" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{c.name}</h3>
              <span style={{ background: c.color + "20", color: c.color, padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{c.level}</span>
            </div>
            <div style={{ background: "#1E1E3A", borderRadius: 8, height: 8, marginBottom: 16 }}>
              <div style={{ background: c.color, height: 8, borderRadius: 8, width: `${c.pct}%`, transition: "width 1s ease" }} />
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {c.tips.map((tip, i) => (
                <li key={i} style={{ fontSize: 14, color: "#8888AA", marginBottom: 8, paddingLeft: 20, position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>→</span>{tip}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ background: "#0047FF10", border: "1px solid #0047FF40", borderRadius: 12, padding: 32, textAlign: "center" }}>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>🚀 Klaar om de volgende stap te zetten?</h3>
        <p style={{ color: "#8888AA", marginBottom: 20 }}>Nodefy helpt bedrijven als {lead.company} om AI in te zetten voor betere marketing resultaten. Plan een gratis strategiegesprek.</p>
        <a href="https://nodefy.nl/contact" target="_blank" rel="noopener"
          style={{ display: "inline-block", padding: "14px 32px", background: "#0047FF", borderRadius: 8, color: "#fff", fontSize: 16, fontWeight: 700, textDecoration: "none" }}>
          Plan een gesprek →
        </a>
      </div>
    </div>
  );
}

/* ── Main App ── */
export default function Home() {
  const [step, setStep] = useState(0); // 0=intro, 1..12=questions, 13=lead, 14=results
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [lead, setLead] = useState<LeadData | null>(null);

  const totalSteps = QUESTIONS.length;

  if (step === 0) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ maxWidth: 600, textAlign: "center" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#0047FF", letterSpacing: 2, marginBottom: 16 }}>NODEFY AI READINESS SCANNER</div>
          <h1 style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.2, marginBottom: 16 }}>Hoe klaar is jouw bedrijf voor AI in marketing?</h1>
          <p style={{ fontSize: 18, color: "#8888AA", marginBottom: 32 }}>Beantwoord 12 vragen en ontdek je AI Readiness Score. Ontvang gepersonaliseerde aanbevelingen om sneller resultaat te halen met AI.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 32 }}>
            {["⏱ 3 minuten", "📊 4 categorieën", "💡 Concrete tips"].map(t => (
              <span key={t} style={{ background: "#12122A", padding: "8px 16px", borderRadius: 20, fontSize: 14, color: "#8888AA" }}>{t}</span>
            ))}
          </div>
          <button onClick={() => setStep(1)}
            style={{ padding: "16px 40px", background: "#0047FF", border: "none", borderRadius: 8, color: "#fff", fontSize: 18, fontWeight: 700, cursor: "pointer" }}>
            Start de scan →
          </button>
          <p style={{ marginTop: 40, fontSize: 12, color: "#8888AA" }}>Gratis tool door <a href="https://nodefy.nl" style={{ color: "#0047FF" }}>Nodefy</a> — Performance Marketing × AI</p>
        </div>
      </div>
    );
  }

  if (step > 0 && step <= totalSteps) {
    const q = QUESTIONS[step - 1];
    const progress = Math.round((step / totalSteps) * 100);
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ maxWidth: 640, width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: "#0047FF", fontWeight: 700 }}>{q.category.toUpperCase()}</span>
            <span style={{ fontSize: 12, color: "#8888AA" }}>{step} / {totalSteps}</span>
          </div>
          <div style={{ background: "#1E1E3A", borderRadius: 8, height: 4, marginBottom: 32 }}>
            <div style={{ background: "#0047FF", height: 4, borderRadius: 8, width: `${progress}%`, transition: "width 0.3s" }} />
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>{q.text}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {q.options.map((opt, i) => (
              <button key={i} onClick={() => { setAnswers({ ...answers, [q.id]: opt.score }); setStep(step + 1); }}
                style={{
                  padding: "16px 20px", background: answers[q.id] === opt.score ? "#0047FF20" : "#12122A",
                  border: answers[q.id] === opt.score ? "2px solid #0047FF" : "1px solid #1E1E3A",
                  borderRadius: 12, color: "#E0E0F0", fontSize: 16, cursor: "pointer", textAlign: "left",
                  transition: "all 0.2s"
                }}>
                {opt.label}
              </button>
            ))}
          </div>
          {step > 1 && (
            <button onClick={() => setStep(step - 1)}
              style={{ marginTop: 20, padding: "8px 16px", background: "transparent", border: "1px solid #1E1E3A", borderRadius: 8, color: "#8888AA", cursor: "pointer", fontSize: 14 }}>
              ← Vorige
            </button>
          )}
        </div>
      </div>
    );
  }

  if (step === totalSteps + 1 && !lead) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ maxWidth: 600, width: "100%" }}>
          <LeadForm onSubmit={(data) => { setLead(data); setStep(totalSteps + 2); }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", padding: "40px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <Results answers={answers} lead={lead!} />
        <p style={{ textAlign: "center", marginTop: 40, fontSize: 12, color: "#8888AA" }}>
          Powered by <a href="https://nodefy.nl" style={{ color: "#0047FF" }}>Nodefy</a> — Performance Marketing × AI
        </p>
      </div>
    </div>
  );
}
