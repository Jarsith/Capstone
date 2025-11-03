import React from "react";

/**
 * HomePage - Prototype home dashboard for Educative AI Game
 * This page is intentionally self-contained with inline styles
 * so you can drop it into a Create React App project without extra deps.
 */
export default function HomePage({ user, onStartGame, onLogout }) {
  const displayName = user?.email?.split("@")[0] ?? "Educator";
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <span style={styles.logo}>🧠</span>
          <div>
            <div style={styles.title}>Educative AI</div>
            <div style={styles.subtitle}>Generative Quiz & Classroom Play</div>
          </div>
        </div>

        <nav style={styles.nav}>
          <button style={styles.navBtn}>Dashboard</button>
          <button style={styles.navBtn}>Play</button>
          <button style={styles.navBtn}>Create</button>
          <button style={styles.navBtn}>Classes</button>
          <button style={styles.navBtn}>Leaderboard</button>
          <div style={{width: 1, height: 24, background: "#334155", marginInline: 12}} />
          <div style={styles.userChip}>
            <span style={{opacity: 0.85}}>Hi,</span>&nbsp;<strong>{displayName}</strong>
          </div>
          <button style={styles.logoutBtn} onClick={onLogout}>Log out</button>
        </nav>
      </header>

      <main style={styles.main}>
        <section style={styles.hero}>
          <div>
            <h1 style={styles.h1}>Turn any topic into a playable quiz in seconds</h1>
            <p style={styles.lead}>
              Paste notes, upload a PDF, or pick a subject. Our AI generates multi‑difficulty
              questions, auto‑grades answers, and tracks class progress.
            </p>
            <div style={styles.ctaRow}>
              <button style={styles.primary} onClick={onStartGame}>➕ New game</button>
              <button style={styles.secondary}>📄 Generate quiz</button>
              <button style={styles.tertiary}>🏫 Join classroom</button>
            </div>
            <div style={styles.badges}>
              <span style={styles.badge}>MCQ • Short Answer • Buzzer</span>
              <span style={styles.badge}>Adaptive difficulty</span>
              <span style={styles.badge}>Export to CSV</span>
            </div>
          </div>
          <div style={styles.heroCard}>
            <div style={styles.heroCardHeader}>Quick start</div>
            <div style={styles.quickGrid}>
              {quickItems.map((q) => (
                <button key={q.title} style={styles.quickItem}>
                  <div style={styles.quickIcon}>{q.icon}</div>
                  <div style={styles.quickTitle}>{q.title}</div>
                  <div style={styles.quickDesc}>{q.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section style={styles.grid}>
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.h2}>Recent activity</h2>
              <button style={styles.linkBtn}>View all</button>
            </div>
            <ul style={styles.list}>
              {recentActivity.map((a) => (
                <li key={a.id} style={styles.listItem}>
                  <div style={{display:"flex", alignItems:"center", gap:10}}>
                    <span style={styles.dot(a.color)} />
                    <div>
                      <div style={styles.itemTitle}>{a.title}</div>
                      <div style={styles.itemMeta}>{a.meta}</div>
                    </div>
                  </div>
                  <div style={styles.itemRight}>{a.right}</div>
                </li>
              ))}
            </ul>
          </div>

          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.h2}>Assigned quizzes</h2>
              <button style={styles.linkBtn}>Create new</button>
            </div>
            <ul style={styles.list}>
              {assigned.map((q) => (
                <li key={q.id} style={styles.listItem}>
                  <div>
                    <div style={styles.itemTitle}>{q.title}</div>
                    <div style={styles.itemMeta}>{q.meta}</div>
                  </div>
                  <div style={styles.tagRow}>
                    <span style={styles.tag}>{q.mode}</span>
                    <span style={styles.tag}>{q.count} Qs</span>
                    <button style={styles.smallBtn}>Start</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.h2}>How it works</h2>
            </div>
            <ol style={styles.steps}>
              <li><strong>Input.</strong> Paste notes, upload PDF, or give a topic.</li>
              <li><strong>Generate.</strong> AI creates questions across Easy / Medium / Hard.</li>
              <li><strong>Host or assign.</strong> Live play with buzzers or async homework.</li>
              <li><strong>Track.</strong> See attempts, accuracy, and mastery by concept.</li>
            </ol>
            <div style={styles.note}>
              Prototype: UI only, swap hooks to your real API later.
            </div>
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        <div>© {new Date().getFullYear()} Educative AI</div>
        <div style={{opacity: 0.7}}>Prototype build • v0.1</div>
      </footer>
    </div>
  );
}

const quickItems = [
  { icon: "📝", title: "Blank quiz", desc: "Start from scratch" },
  { icon: "📎", title: "From document", desc: "Upload PDF / DOCX" },
  { icon: "🔍", title: "From topic", desc: "Type a subject" },
  { icon: "🏆", title: "Host game", desc: "Live, with buzzers" },
];

const recentActivity = [
  { id: 1, color: "#22c55e", title: "“Intro to Cells” hosted", meta: "24 players • Avg 78%", right: "2h ago" },
  { id: 2, color: "#eab308", title: "New quiz generated", meta: "Kinematics • 15 questions", right: "Yesterday" },
  { id: 3, color: "#38bdf8", title: "Classroom “CPS101 A1” created", meta: "32 students enrolled", right: "Mon" },
];

const assigned = [
  { id: "a1", title: "Stoichiometry Practice Set", meta: "Due Fri • 11:59pm", mode: "Homework", count: 20 },
  { id: "a2", title: "World War I Review", meta: "Due Sun • 5:00pm", mode: "Homework", count: 12 },
];

const styles = {
  page: { minHeight: "100vh", background: "#0b1220", color: "#e5e7eb", display: "flex", flexDirection: "column" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", borderBottom: "1px solid #1f2937", position: "sticky", top: 0, background: "rgba(11,18,32,0.9)", backdropFilter: "blur(6px)", zIndex: 10 },
  brand: { display: "flex", alignItems: "center", gap: 12 },
  logo: { fontSize: 28 },
  title: { fontWeight: 700, letterSpacing: 0.3 },
  subtitle: { fontSize: 12, opacity: 0.7 },
  nav: { display: "flex", alignItems: "center", gap: 8 },
  navBtn: { background: "transparent", border: "1px solid transparent", color: "#cbd5e1", padding: "8px 10px", borderRadius: 8, cursor: "pointer" },
  userChip: { background: "#111827", border: "1px solid #334155", padding: "8px 10px", borderRadius: 999 },
  logoutBtn: { background: "#111827", border: "1px solid #334155", color: "#e5e7eb", padding: "8px 10px", borderRadius: 8, cursor: "pointer" },

  main: { width: "min(1100px, 92%)", margin: "20px auto", flex: 1, display: "flex", flexDirection: "column", gap: 20 },
  hero: { display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20, alignItems: "stretch" },
  h1: { margin: 0, fontSize: "2rem", lineHeight: 1.2 },
  lead: { marginTop: 8, opacity: 0.85 },
  ctaRow: { display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" },
  primary: { background: "#2563eb", border: "1px solid #1d4ed8", color: "white", padding: "10px 14px", borderRadius: 10, fontWeight: 600, cursor: "pointer" },
  secondary: { background: "#0f172a", border: "1px solid #334155", color: "#e5e7eb", padding: "10px 14px", borderRadius: 10, cursor: "pointer" },
  tertiary: { background: "transparent", border: "1px dashed #334155", color: "#e5e7eb", padding: "10px 14px", borderRadius: 10, cursor: "pointer" },
  badges: { display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" },
  badge: { background: "#0f172a", border: "1px solid #334155", padding: "6px 10px", borderRadius: 999, fontSize: 12, opacity: 0.9 },

  heroCard: { background: "#0f172a", border: "1px solid #334155", borderRadius: 14, padding: 16, display:"flex", flexDirection:"column", gap: 12 },
  heroCardHeader: { fontWeight: 600, borderBottom: "1px solid #1f2937", paddingBottom: 8 },
  quickGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 },
  quickItem: { background: "#0b1220", border: "1px solid #1f2937", borderRadius: 12, padding: 12, textAlign: "left", cursor: "pointer" },
  quickIcon: { fontSize: 20 },
  quickTitle: { fontWeight: 600, marginTop: 6, color: "#ffffff" },
  quickDesc: { color: "#ffffff", fontSize: 12 },

  grid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 },
  card: { background: "#0f172a", border: "1px solid #334155", borderRadius: 14, padding: 16, display:"flex", flexDirection:"column", gap: 12 },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  h2: { margin: 0, fontSize: "1rem" },
  linkBtn: { background: "transparent", border: "1px solid transparent", color: "#93c5fd", cursor: "pointer" },

  list: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 },
  listItem: { display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid #1f2937", borderRadius: 12, padding: 12, background: "#0b1220" },
  dot: (color) => ({ width: 10, height: 10, borderRadius: 999, background: color, marginTop: 4 }),
  itemTitle: { fontWeight: 600 },
  itemMeta: { fontSize: 12, opacity: 0.7, marginTop: 2 },
  itemRight: { fontSize: 12, opacity: 0.7 },
  tagRow: { display: "flex", alignItems: "center", gap: 8 },
  tag: { background: "#0b1220", border: "1px solid #1f2937", padding: "4px 8px", borderRadius: 999, fontSize: 12, opacity: 0.9 },
  smallBtn: { background: "#1f2937", border: "1px solid #334155", color: "#e5e7eb", padding: "6px 10px", borderRadius: 8, cursor: "pointer", fontSize: 12 },

  steps: { margin: 0, paddingLeft: 18, lineHeight: 1.7, opacity: 0.9 },
  note: { marginTop: 8, fontSize: 12, opacity: 0.7 },

  footer: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "18px 20px", borderTop: "1px solid #1f2937", marginTop: 30 }
};
