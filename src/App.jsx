import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

// Palette et styles
const C = {
  bg: "#0D1117",
  panel: "#161B22",
  border: "#21262D",
  accent: "#F0A500",
  blue: "#2F81F7",
  green: "#3FB950",
  red: "#F85149",
  purple: "#BC8CFF",
  text: "#E6EDF3",
  muted: "#8B949E",
};

const css = {
  app: { display: "flex", minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans', sans-serif", color: C.text },
  sidebar: { width: 240, background: C.panel, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh" },
  logo: { padding: "24px 20px 16px", borderBottom: `1px solid ${C.border}` },
  logoTitle: { fontSize: 15, fontWeight: 700, color: C.accent },
  logoSub: { fontSize: 11, color: C.muted, marginTop: 2 },
  navSection: { padding: "12px 0" },
  navLabel: { fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: 1.5, textTransform: "uppercase", padding: "6px 20px 4px" },
  navItem: (active) => ({ display: "flex", alignItems: "center", gap: 10, padding: "9px 20px", cursor: "pointer", fontSize: 13, fontWeight: 500, borderLeft: active ? `3px solid ${C.accent}` : "3px solid transparent", background: active ? "rgba(240,165,0,0.08)" : "transparent", color: active ? C.accent : C.muted }),
  main: { flex: 1, display: "flex", flexDirection: "column" },
  topbar: { padding: "16px 28px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: C.panel },
  pageTitle: { fontSize: 20, fontWeight: 700 },
  content: { padding: "24px 28px", flex: 1 },
  grid: (cols) => ({ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 16 }),
  card: { background: C.panel, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20 },
  statCard: (accent) => ({ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, borderTop: `3px solid ${accent}` }),
  statVal: { fontSize: 28, fontWeight: 800, marginBottom: 2 },
  statLabel: { fontSize: 12, color: C.muted, textTransform: "uppercase" },
  sectionTitle: { fontSize: 14, fontWeight: 700, marginBottom: 14, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: { textAlign: "left", color: C.muted, fontWeight: 600, fontSize: 11, padding: "8px 12px", borderBottom: `1px solid ${C.border}` },
  td: { padding: "10px 12px", borderBottom: `1px solid ${C.border}22` },
  pill: (color) => ({ display: "inline-block", background: color + "22", color: color, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600 }),
  avatar: (color) => ({ width: 32, height: 32, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff" }),
};

// Données mockées
const productionData = [
  { month: "Jan", production: 420, target: 400 },
  { month: "Fév", production: 380, target: 400 },
  { month: "Mar", production: 460, target: 450 },
  { month: "Avr", production: 510, target: 470 },
  { month: "Mai", production: 490, target: 480 },
  { month: "Jun", production: 540, target: 500 },
];

const stockData = [
  { name: "Aluminium brut", value: 38, color: C.accent },
  { name: "Semi-fini", value: 27, color: C.blue },
  { name: "Produits finis", value: 22, color: C.green },
  { name: "Déchets", value: 13, color: C.muted },
];

const recentOrders = [
  { id: "CMD-001", client: "Sonatrach", qty: "5 000 kg", statut: "En cours", date: "2024-06-01", color: C.blue },
  { id: "CMD-002", client: "Cevital", qty: "2 200 kg", statut: "Livré", date: "2024-05-28", color: C.green },
  { id: "CMD-003", client: "SNVI", qty: "8 100 kg", statut: "En attente", date: "2024-06-08", color: C.accent },
  { id: "CMD-004", client: "Lafarge", qty: "3 400 kg", statut: "Annulé", date: "2024-06-02", color: C.red },
  { id: "CMD-005", client: "Mobilis", qty: "1 700 kg", statut: "En cours", date: "2024-06-10", color: C.blue },
];

const materials = [
  { nom: "Alumine (Al₂O₃)", stock: "12 400 kg", seuil: "5 000 kg", état: "OK", color: C.green },
  { nom: "Cryolite", stock: "3 200 kg", seuil: "3 500 kg", état: "Bas", color: C.accent },
  { nom: "Anode de carbone", stock: "890 kg", seuil: "1 000 kg", état: "Critique", color: C.red },
  { nom: "Fluorure d'aluminium", stock: "6 100 kg", seuil: "2 000 kg", état: "OK", color: C.green },
  { nom: "Électrolyte", stock: "4 500 kg", seuil: "2 000 kg", état: "OK", color: C.green },
];

const tasks = [
  { id: "T-01", tâche: "Fusion lot A12", responsable: "M. Karim", priorité: "Haute", avancement: 75, color: C.accent },
  { id: "T-02", tâche: "Coulée lingots B5", responsable: "Mme Safia", priorité: "Normale", avancement: 40, color: C.blue },
  { id: "T-03", tâche: "Contrôle qualité C3", responsable: "M. Yacine", priorité: "Haute", avancement: 90, color: C.green },
  { id: "T-04", tâche: "Maintenance four 2", responsable: "M. Réda", priorité: "Basse", avancement: 10, color: C.purple },
];

const users = [
  { nom: "Ahmed Benali", rôle: "Admin", email: "a.benali@alupfe.dz", statut: "Actif", initiales: "AB", color: C.accent },
  { nom: "Sara Meziane", rôle: "Responsable", email: "s.meziane@alupfe.dz", statut: "Actif", initiales: "SM", color: C.blue },
  { nom: "Karim Oukaci", rôle: "Employé", email: "k.oukaci@alupfe.dz", statut: "Actif", initiales: "KO", color: C.green },
  { nom: "Lynda Hamdi", rôle: "Employé", email: "l.hamdi@alupfe.dz", statut: "Inactif", initiales: "LH", color: C.muted },
];

function ProgressBar({ value, color }) {
  return (
    <div style={{ background: C.border, borderRadius: 4, height: 6, width: "100%", overflow: "hidden" }}>
      <div style={{ width: `${value}%`, background: color, height: "100%" }} />
    </div>
  );
}

function Dashboard() {
  return (
    <div>
      <div style={css.grid(4)}>
        {[
          { label: "Production ce mois", val: "540 t", delta: "+8%", up: true, color: C.accent },
          { label: "Commandes actives", val: "12", delta: "+3", up: true, color: C.blue },
          { label: "Stock aluminium", val: "12 400 kg", delta: "-2%", up: false, color: C.green },
          { label: "Taux de rendement", val: "94.2%", delta: "+1.4%", up: true, color: C.purple },
        ].map((s) => (
          <div key={s.label} style={css.statCard(s.color)}>
            <div style={{ ...css.statVal, color: s.color }}>{s.val}</div>
            <div style={css.statLabel}>{s.label}</div>
            <div style={{ fontSize: 12, color: s.up ? C.green : C.red, marginTop: 6 }}>{s.up ? "▲" : "▼"} {s.delta} vs mois dernier</div>
          </div>
        ))}
      </div>

      <div style={{ ...css.grid(2), marginTop: 20, marginBottom: 20 }}>
        <div style={css.card}>
          <div style={css.sectionTitle}>📈 Production vs Objectif (tonnes)</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={productionData}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="month" stroke={C.muted} tick={{ fontSize: 11 }} />
              <YAxis stroke={C.muted} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}` }} />
              <Bar dataKey="target" fill={C.border} name="Objectif" radius={[3,3,0,0]} />
              <Bar dataKey="production" fill={C.accent} name="Production" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={css.card}>
          <div style={css.sectionTitle}>🗂️ Répartition des stocks</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={stockData} dataKey="value" cx="50%" cy="50%" outerRadius={75}>
                {stockData.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}` }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={css.card}>
        <div style={css.sectionTitle}>🚚 Commandes récentes</div>
        <table style={css.table}>
          <thead><tr>{["ID", "Client", "Quantité", "Statut", "Date"].map(h => <th key={h} style={css.th}>{h}</th>)}</tr></thead>
          <tbody>
            {recentOrders.slice(0, 4).map(o => (
              <tr key={o.id}>
                <td style={css.td}>{o.id}</td>
                <td style={css.td}>{o.client}</td>
                <td style={css.td}>{o.qty}</td>
                <td style={css.td}><span style={css.pill(o.color)}>{o.statut}</span></td>
                <td style={css.td}>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MatieresPage() {
  return (
    <div>
      <div style={{ ...css.grid(3), marginBottom: 20 }}>
        {[
          { label: "Entrées ce mois", val: "28 400 kg", color: C.green },
          { label: "Sorties ce mois", val: "19 200 kg", color: C.red },
          { label: "Alertes stock", val: "2", color: C.accent },
        ].map(s => (
          <div key={s.label} style={css.statCard(s.color)}>
            <div style={{ ...css.statVal, color: s.color }}>{s.val}</div>
            <div style={css.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={css.card}>
        <div style={css.sectionTitle}>🧱 Inventaire des matières premières</div>
        <table style={css.table}>
          <thead><tr>{["Matière", "Stock actuel", "Seuil critique", "État"].map(h => <th key={h} style={css.th}>{h}</th>)}</tr></thead>
          <tbody>
            {materials.map(m => (
              <tr key={m.nom}>
                <td style={css.td}>{m.nom}</td>
                <td style={css.td}>{m.stock}</td>
                <td style={css.td}>{m.seuil}</td>
                <td style={css.td}><span style={css.pill(m.color)}>{m.état}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductionPage() {
  return (
    <div>
      <div style={css.card}>
        <div style={css.sectionTitle}>⚙️ Tâches de production</div>
        <table style={css.table}>
          <thead><tr>{["ID", "Tâche", "Responsable", "Priorité", "Avancement"].map(h => <th key={h} style={css.th}>{h}</th>)}</tr></thead>
          <tbody>
            {tasks.map(t => (
              <tr key={t.id}>
                <td style={css.td}>{t.id}</td>
                <td style={css.td}>{t.tâche}</td>
                <td style={css.td}>{t.responsable}</td>
                <td style={css.td}><span style={css.pill(t.color)}>{t.priorité}</span></td>
                <td style={css.td}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <ProgressBar value={t.avancement} color={t.color} />
                    <span style={{ fontSize: 12, color: t.color }}>{t.avancement}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ ...css.card, marginTop: 16 }}>
        <div style={css.sectionTitle}>📉 Tendance production mensuelle</div>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={productionData}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis dataKey="month" stroke={C.muted} tick={{ fontSize: 11 }} />
            <YAxis stroke={C.muted} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}` }} />
            <Line type="monotone" dataKey="production" stroke={C.accent} strokeWidth={2} dot={{ r: 4 }} name="Production" />
            <Line type="monotone" dataKey="target" stroke={C.blue} strokeWidth={2} strokeDasharray="5 5" dot={false} name="Objectif" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function CommandesPage() {
  return (
    <div style={css.card}>
      <div style={css.sectionTitle}>📦 Toutes les commandes clients</div>
      <table style={css.table}>
        <thead><tr>{["ID", "Client", "Quantité", "Statut", "Date livraison"].map(h => <th key={h} style={css.th}>{h}</th>)}</tr></thead>
        <tbody>
          {recentOrders.map(o => (
            <tr key={o.id}>
              <td style={css.td}>{o.id}</td>
              <td style={css.td}>{o.client}</td>
              <td style={css.td}>{o.qty}</td>
              <td style={css.td}><span style={css.pill(o.color)}>{o.statut}</span></td>
              <td style={css.td}>{o.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function UtilisateursPage() {
  return (
    <div style={css.card}>
      <div style={css.sectionTitle}>👥 Gestion des utilisateurs</div>
      <table style={css.table}>
        <thead><tr>{["Utilisateur", "Rôle", "Email", "Statut"].map(h => <th key={h} style={css.th}>{h}</th>)}</tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u.nom}>
              <td style={css.td}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={css.avatar(u.color)}>{u.initiales}</div>
                  <span>{u.nom}</span>
                </div>
              </td>
              <td style={css.td}><span style={css.pill(u.rôle === "Admin" ? C.accent : u.rôle === "Responsable" ? C.blue : C.green)}>{u.rôle}</span></td>
              <td style={css.td}>{u.email}</td>
              <td style={css.td}><span style={css.pill(u.statut === "Actif" ? C.green : C.red)}>{u.statut}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RapportsPage() {
  return (
    <div style={css.card}>
      <div style={css.sectionTitle}>📋 Générer un rapport</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400 }}>
        <div><div style={{ fontSize: 12, color: C.muted }}>Type de rapport</div><select style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.text, padding: 8 }}><option>Production mensuelle</option><option>Stock matières</option><option>Commandes clients</option></select></div>
        <div><div style={{ fontSize: 12, color: C.muted }}>Période</div><select style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.text, padding: 8 }}><option>Juin 2024</option><option>Mai 2024</option><option>T2 2024</option></select></div>
        <div><div style={{ fontSize: 12, color: C.muted }}>Format</div><select style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.text, padding: 8 }}><option>PDF</option><option>Excel</option><option>CSV</option></select></div>
        <button style={{ background: C.accent, color: "#000", border: "none", borderRadius: 6, padding: "8px 16px", cursor: "pointer" }}>⬇ Générer le rapport</button>
      </div>
    </div>
  );
}

const PAGES = [
  { group: "Vue générale", items: [{ id: "dashboard", label: "Dashboard", icon: "🏠" }] },
  { group: "Opérations", items: [{ id: "matieres", label: "Matières premières", icon: "🧱" }, { id: "production", label: "Production", icon: "⚙️" }, { id: "commandes", label: "Commandes", icon: "📦" }] },
  { group: "Administration", items: [{ id: "utilisateurs", label: "Utilisateurs", icon: "👥" }, { id: "rapports", label: "Rapports", icon: "📋" }] },
];

const PAGE_TITLES = {
  dashboard: "Dashboard",
  matieres: "Matières premières",
  production: "Planification production",
  commandes: "Commandes clients",
  utilisateurs: "Utilisateurs & rôles",
  rapports: "Rapports & historique",
};

export default function App() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard />;
      case "matieres": return <MatieresPage />;
      case "production": return <ProductionPage />;
      case "commandes": return <CommandesPage />;
      case "utilisateurs": return <UtilisateursPage />;
      case "rapports": return <RapportsPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div style={css.app}>
      <aside style={css.sidebar}>
        <div style={css.logo}>
          <div style={css.logoTitle}>⬡ AluProd</div>
          <div style={css.logoSub}>Gestion de production aluminium</div>
        </div>
        {PAGES.map(group => (
          <div key={group.group}>
            <div style={css.navLabel}>{group.group}</div>
            {group.items.map(item => (
              <div key={item.id} style={css.navItem(page === item.id)} onClick={() => setPage(item.id)}>
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        ))}
        <div style={{ marginTop: "auto", padding: "16px 20px", borderTop: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={css.avatar(C.accent)}>AB</div>
          <div><div style={{ fontSize: 13, fontWeight: 600 }}>Ahmed Benali</div><div style={{ fontSize: 11, color: C.muted }}>Admin</div></div>
        </div>
      </aside>
      <main style={css.main}>
        <div style={css.topbar}>
          <div style={css.pageTitle}>{PAGE_TITLES[page]}</div>
          <span style={{ fontSize: 12, color: C.muted }}>{new Date().toLocaleDateString("fr-DZ")}</span>
        </div>
        <div style={css.content}>{renderPage()}</div>
      </main>
    </div>
  );
}