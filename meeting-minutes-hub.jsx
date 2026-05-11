import { useState, useEffect, useMemo, useRef, createContext, useContext } from "react";
import {
  Loader2, RefreshCw, FileText, Sparkles, Copy, Calendar, Clock,
  Download, Users, GraduationCap, ImageIcon, Upload, X, GripVertical,
  AlertTriangle, CheckCircle2, Info,
} from "lucide-react";

// ─── Toast ─────────────────────────────────────────────────────────────────
let _pushToast = null;
const toast = {
  success: (m) => _pushToast?.({ id: Math.random(), m, t: "ok" }),
  error: (m) => _pushToast?.({ id: Math.random(), m, t: "err" }),
};
function Toaster() {
  const [ts, setTs] = useState([]);
  useEffect(() => {
    _pushToast = (t) => {
      setTs((p) => [...p, t]);
      setTimeout(() => setTs((p) => p.filter((x) => x.id !== t.id)), 3800);
    };
    return () => { _pushToast = null; };
  }, []);
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-xs">
      {ts.map((t) => (
        <div key={t.id} className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-white shadow-lg ${t.t === "err" ? "bg-red-600" : "bg-slate-900"}`}>
          {t.t === "err" ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
          <span className="line-clamp-3">{t.m}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Tabs via Context ───────────────────────────────────────────────────────
const TabsCtx = createContext({ active: "", set: () => {} });
function Tabs({ children, defaultValue, className = "" }) {
  const [active, set] = useState(defaultValue);
  return (
    <TabsCtx.Provider value={{ active, set }}>
      <div className={`w-full ${className}`}>{children}</div>
    </TabsCtx.Provider>
  );
}
function TabsList({ children, className = "" }) {
  return <div className={`inline-flex h-9 items-center justify-center rounded-lg bg-slate-100 p-1 ${className}`}>{children}</div>;
}
function TabsTrig({ children, value }) {
  const { active, set } = useContext(TabsCtx);
  const on = active === value;
  return (
    <button
      onClick={() => set(value)}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm transition-all ${on ? "bg-white text-slate-950 shadow font-medium" : "text-slate-500 hover:text-slate-900"}`}
    >
      {children}
    </button>
  );
}
function TabsPane({ children, value, className = "" }) {
  const { active } = useContext(TabsCtx);
  return active === value ? <div className={`mt-2 ${className}`}>{children}</div> : null;
}

// ─── UI Primitives ──────────────────────────────────────────────────────────
function Btn({ children, onClick, disabled, variant = "default", size = "default", className = "" }) {
  const vs = {
    default: "bg-slate-900 text-white hover:bg-slate-700 shadow-sm",
    outline: "border border-slate-200 bg-white hover:bg-slate-50 text-slate-900",
    ghost: "hover:bg-slate-100 text-slate-900",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
  };
  const ss = { default: "h-9 px-4 py-2", sm: "h-8 px-3 text-xs", icon: "h-8 w-8 p-0" };
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none ${vs[variant] ?? vs.default} ${ss[size] ?? ss.default} ${className}`}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}>{children}</div>;
}
const CardH = ({ children }) => <div className="p-5 pb-0">{children}</div>;
const CardB = ({ children }) => <div className="p-5">{children}</div>;
const CardTitle = ({ children }) => <h3 className="font-semibold text-base leading-none flex items-center gap-2">{children}</h3>;
const CardDesc = ({ children }) => <p className="text-sm text-slate-500 mt-1">{children}</p>;

const Input = ({ value, onChange, placeholder, className = "", type = "text" }) => (
  <input
    type={type} value={value} onChange={onChange} placeholder={placeholder}
    className={`flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-400 ${className}`}
  />
);
const TArea = ({ value, onChange, placeholder, className = "", rows = 3 }) => (
  <textarea
    value={value} onChange={onChange} placeholder={placeholder} rows={rows}
    className={`flex w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-mono placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-400 resize-y ${className}`}
  />
);
const Sel = ({ value, onChange, children, className = "" }) => (
  <select
    value={value} onChange={(e) => onChange(e.target.value)}
    className={`h-8 rounded-md border border-slate-200 bg-white px-2 text-sm focus:outline-none ${className}`}
  >
    {children}
  </select>
);
const Progress = ({ value = 0 }) => (
  <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
    <div className="h-full bg-slate-900 transition-all duration-400" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
  </div>
);
const ScrollArea = ({ children, className = "" }) => (
  <div className={`overflow-y-auto [scrollbar-width:thin] ${className}`}>{children}</div>
);

// ─── Mock Data ──────────────────────────────────────────────────────────────
const NOW = Date.now();
const MEETINGS = [
  { recording_id: 1001, meeting_title: "Rival Roofing — Weekly Implementation Session", scheduled_start_time: new Date(NOW - 2 * 864e5).toISOString(), recording_start_time: new Date(NOW - 2 * 864e5).toISOString(), recording_end_time: new Date(NOW - 2 * 864e5 + 3660000).toISOString(), recorded_by: { email: "balaje@zuper.co" } },
  { recording_id: 1002, meeting_title: "Patriot Roofing — AI CSR & Zuper Connect Setup", scheduled_start_time: new Date(NOW - 4 * 864e5).toISOString(), recording_start_time: new Date(NOW - 4 * 864e5).toISOString(), recording_end_time: new Date(NOW - 4 * 864e5 + 2700000).toISOString(), recorded_by: { email: "balaje@zuper.co" } },
  { recording_id: 1003, meeting_title: "Evans Roofing — Product Catalog & Pipeline Setup", scheduled_start_time: new Date(NOW - 7 * 864e5).toISOString(), recording_start_time: new Date(NOW - 7 * 864e5).toISOString(), recording_end_time: new Date(NOW - 7 * 864e5 + 3240000).toISOString(), recorded_by: { email: "trevon@zuper.co" } },
  { recording_id: 1004, meeting_title: "Roofing Rochester NY — HubSpot Integration Review", scheduled_start_time: new Date(NOW - 12 * 864e5).toISOString(), recording_start_time: new Date(NOW - 12 * 864e5).toISOString(), recording_end_time: new Date(NOW - 12 * 864e5 + 2400000).toISOString(), recorded_by: { email: "rashid@zuper.co" } },
  { recording_id: 1005, meeting_title: "Marasun — QuickBooks Inventory Sync Walkthrough", scheduled_start_time: new Date(NOW - 16 * 864e5).toISOString(), recording_start_time: new Date(NOW - 16 * 864e5).toISOString(), recording_end_time: new Date(NOW - 16 * 864e5 + 3000000).toISOString(), recorded_by: { email: "balaje@zuper.co" } },
];
const TX = {
  1001: `[00:00:00] Balaje Srinivasan: Good morning everyone. Let's get started. Tyler from Rival — good to see you. Rishabh is joining us as well.
[00:00:30] Tyler Johnson: Thanks Balaje, good to be here.
[00:01:05] Balaje Srinivasan: So last week we finished configuring the Zuper Connect web widget for lead intake. Tyler, have you had a chance to test it?
[00:01:40] Tyler Johnson: We tested it briefly but SMS notifications aren't coming through. The form submits fine but no text is received.
[00:02:10] Balaje Srinivasan: That's the 10DLC compliance issue we flagged. I did a quick audit and found three things. First, your legal business name in Zuper doesn't match your carrier registration. Second, there's no Terms of Service page on your website. Third, the SMS consent checkbox is missing required legal language.
[00:03:00] Tyler Johnson: What do I need to do?
[00:03:15] Rishabh Kumar: Tyler I need a few things by Wednesday. The exact legal business name as registered with the state, the URL of your privacy policy, and you need to create a Terms of Service page and send me the URL. Once we have those I can submit the 10DLC registration — it takes 2-3 business days.
[00:04:00] Tyler Johnson: Got it. I'll get those to you Wednesday morning.
[00:04:20] Balaje Srinivasan: Great. The second agenda item is the inspection form. We've been loading your ABC supply catalog — about 300 products. Rishabh, where are we?
[00:04:50] Rishabh Kumar: We've loaded about 60% of it. Some products have inconsistent unit types between ABC and SRS. I need Tyler to confirm which supplier to prioritize for overlapping products.
[00:05:30] Tyler Johnson: We prefer ABC for shingles and SRS for accessories as a general rule.
[00:05:45] Rishabh Kumar: Perfect, I'll use that rule to resolve conflicts. Catalog should be fully loaded by Monday.
[00:06:30] Tyler Johnson: One more thing — we need the pipeline stage "Estimate Approved" renamed to "Contract Signed."
[00:07:00] Balaje Srinivasan: Renaming pipeline stages can break existing automations. Rishabh can you audit what's tied to "Estimate Approved" before making that change?
[00:07:20] Rishabh Kumar: Yes, I'll audit the automations and send Tyler a list before renaming. Done by Thursday.
[00:07:45] Balaje Srinivasan: Summary: Tyler sends 10DLC details by Wednesday. Rishabh completes catalog load by Monday and audits automations by Thursday. Tyler confirms rename after reviewing automation report. Talk next week.`,

  1002: `[00:00:00] Balaje Srinivasan: Good afternoon team. This is the Patriot Roofing session focused on the AI CSR setup. We have Mike from Patriot and Shantosh from our side.
[00:00:45] Mike Patterson: Thanks. We're excited about the AI lead capture feature.
[00:01:00] Balaje Srinivasan: The AI CSR widget on Zuper Connect acts as a 24/7 virtual receptionist that qualifies leads before they hit your CRM. I want to walk through the script we built based on the ALIVO framework you sent.
[00:01:30] Mike Patterson: The draft looks close but the question order felt off. We always ask damage type first, then address, then timeline.
[00:02:00] Balaje Srinivasan: Got it — reorder to: damage type, property address, timeline, insurance claim status, then contact info. Shantosh, can you update the script in the widget config?
[00:02:30] Shantosh Kumar: Yes, I'll update it today. Mike, can you send your list of service areas so the AI can confirm coverage zone before routing the lead?
[00:03:00] Mike Patterson: We serve all of South Carolina plus parts of Georgia. I'll send a county list by end of day.
[00:03:20] Balaje Srinivasan: Good. When the AI qualifies a lead, where should it route — directly to HubSpot or Zuper first?
[00:03:45] Mike Patterson: HubSpot first. Our sales team works out of HubSpot.
[00:04:00] Balaje Srinivasan: Shantosh, for the HubSpot integration we'll need the deal pipeline and stage mapping. Can you send Mike the mapping template?
[00:04:20] Shantosh Kumar: I'll send it this afternoon. Mike, it takes about 10 minutes to fill out.
[00:04:50] Balaje Srinivasan: Also the widget is live on your site but using default Zuper branding. Want us to match your Patriot Roofing colors?
[00:05:10] Mike Patterson: Yes — primary color is dark green, hex #1B4332, with white text.
[00:05:25] Balaje Srinivasan: Shantosh, update widget colors after Mike confirms the script changes.
[00:05:45] Shantosh Kumar: Will do. All updates ready for testing by Friday.
[00:06:00] Balaje Srinivasan: Wrap up: Mike sends service area counties today and fills HubSpot mapping template by tomorrow. Shantosh updates script order, sends mapping template today, applies widget colors, has everything ready for testing by Friday.`,
};
const DEFAULT_TX = `[00:00:00] Balaje Srinivasan: Good morning. Let's jump into today's session.
[00:00:30] Customer Rep: Thanks for having us. We have a few questions about the platform.
[00:01:00] Balaje Srinivasan: Let's go through what was completed last week and what's next.
[00:01:20] Customer Rep: The job creation workflow is working well. Our team has been testing it.
[00:02:00] Balaje Srinivasan: Great. Next step is setting up the customer portal. We'll need your logo by end of this week.
[00:02:30] Customer Rep: We can get that to you by Thursday.
[00:03:00] Balaje Srinivasan: Also we need to complete the QuickBooks mapping. Can you confirm your expense account codes?
[00:03:30] Customer Rep: I'll check with our bookkeeper and send the list by Friday.
[00:04:00] Balaje Srinivasan: Good. On our end, mobile app configured for your field team by Monday. We'll schedule a training session once the portal is live.`;

const TSTAGES = [
  { key: "uploading", label: "Uploading screenshots", pct: 20 },
  { key: "analyzing", label: "Analyzing transcript", pct: 50 },
  { key: "writing", label: "Writing steps", pct: 80 },
  { key: "preparing", label: "Preparing Word export", pct: 95 },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
function norm(raw) {
  const r = raw || {};
  const arr = (v) => (Array.isArray(v) ? v.map((x) => String(x)).filter(Boolean) : []);
  const rows = (v) => (Array.isArray(v) ? v.map((x) => ({ item: String(x?.item || ""), owner: String(x?.owner || ""), dueDate: String(x?.dueDate || "") })) : []);
  const e = r.emailUpdate || {};
  return { date: String(r.date || ""), customerName: String(r.customerName || ""), customerAttendees: arr(r.customerAttendees), zuperAttendees: arr(r.zuperAttendees), customerActionItems: rows(r.customerActionItems), zuperActionItems: rows(r.zuperActionItems), nextSteps: rows(r.nextSteps), emailUpdate: { subject: String(e.subject || ""), whatsAlreadyBuilt: arr(e.whatsAlreadyBuilt), whatWeNeedFromYou: arr(e.whatWeNeedFromYou), whatsComingNext: arr(e.whatsComingNext), agreedNextSteps: rows(e.agreedNextSteps) } };
}
function esc(t) { return String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function tRows(items) {
  if (!items?.length) return `<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>`;
  return items.map((i) => `<tr><td>${esc(i.item)}</td><td>${esc(i.owner)}</td><td>${esc(i.dueDate)}</td></tr>`).join("");
}
function buildDoc(m) {
  return `<!DOCTYPE html><html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'><head><meta charset='utf-8'><style>body{font-family:Calibri,Arial,sans-serif;}table{border-collapse:collapse;width:100%;margin:10px 0;}th,td{border:1px solid #000;padding:8px;}.b{font-weight:bold;}p{margin:5px 0;}</style></head><body>
<p class="b">${esc(m.date)}</p><p class="b">${esc(m.customerName)} | Zuper -- Weekly Session</p>
<p class="b">Attendees:</p><p class="b">Customer:</p><p>${esc((m.customerAttendees || []).join(", "))}</p><p class="b">Zuper:</p><p>${esc((m.zuperAttendees || []).join(", "))}</p>
<p class="b">Action Items — Customer</p><table><thead><tr><th>Item</th><th>Owner</th><th>Due Date</th></tr></thead><tbody>${tRows(m.customerActionItems)}</tbody></table>
<p class="b">Action Items — Zuper</p><table><thead><tr><th>Item</th><th>Owner</th><th>Due Date</th></tr></thead><tbody>${tRows(m.zuperActionItems)}</tbody></table>
<p class="b">Next Steps</p><table><thead><tr><th>Item</th><th>Owner</th><th>Due Date</th></tr></thead><tbody>${tRows(m.nextSteps)}</tbody></table>
</body></html>`;
}
function dlBlob(html, name) {
  const blob = new Blob(["\ufeff", html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
}
function dlWord(m) { dlBlob(buildDoc(m), `Meeting_Minutes_${(m.customerName || "Meeting").replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.doc`); }
function dlText(text, name) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
}
async function dlTrainingWord(t) {
  let html = `<!DOCTYPE html><html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'><head><meta charset='utf-8'><style>body{font-family:Calibri,Arial,sans-serif;}h1{font-size:20pt;}h2{font-size:16pt;}p,li{margin:4px 0;}img{max-width:500px;height:auto;display:block;margin:8px 0;}</style></head><body>`;
  html += `<h1 style="text-align:center">${esc(t.title)}</h1>`;
  if (t.overview) html += `<p>${esc(t.overview)}</p><br/>`;
  (t.sections || []).forEach((s, si) => {
    html += `<h2>${si + 1}. ${esc(s.workflow)}</h2>`;
    if (s.description) html += `<p><em>${esc(s.description)}</em></p>`;
    html += `<ol>`;
    (s.steps || []).forEach((step) => {
      html += `<li><strong>${esc(step.title)}</strong><br/>${esc(step.summary).replace(/\n/g, "<br/>")}`;
      const img = (t.screenshots || [])[step.imageIndex - 1];
      if (img) html += `<br/><img src="${img}"/>`;
      html += `</li>`;
    });
    html += `</ol>`;
  });
  html += `</body></html>`;
  dlBlob(html, `${(t.title || "Training").replace(/[^\w]+/g, "_")}.doc`);
}
function m2text(m) {
  const tbl = (title, rows) => `${title}\n${rows.length ? rows.map((r) => `- ${r.item}${r.owner ? ` — Owner: ${r.owner}` : ""}${r.dueDate ? ` — Due: ${r.dueDate}` : ""}`).join("\n") : "- —"}`;
  return `${m.date || ""}\n${m.customerName || "Customer"} | Zuper -- Weekly Session\n\nAttendees:\nCustomer: ${(m.customerAttendees || []).join(", ") || "—"}\nZuper: ${(m.zuperAttendees || []).join(", ") || "—"}\n\n${tbl("Action Items — Customer", m.customerActionItems)}\n\n${tbl("Action Items — Zuper", m.zuperActionItems)}\n\n${tbl("Next Steps", m.nextSteps)}`;
}
function e2text(e) {
  const bul = (items) => (items.length ? items.map((i) => `- ${i}`).join("\n") : "- —");
  const steps = e.agreedNextSteps.length ? e.agreedNextSteps.map((r) => `- ${r.item}${r.owner ? ` — Owner: ${r.owner}` : ""}${r.dueDate ? ` — Due: ${r.dueDate}` : ""}`).join("\n") : "- —";
  return `Subject: ${e.subject || "[Customer] — Zuper Progress Update + Next Steps"}\n\nWhat's Already Built and Ready to Use (Lead Capture → Inspections → Proposals)\n${bul(e.whatsAlreadyBuilt)}\n\nWhat We Need From You This Week\n${bul(e.whatWeNeedFromYou)}\n\nWhat's Coming Next\n${bul(e.whatsComingNext)}\n\nAgreed Next Steps with owners\n${steps}`;
}
function parseLines(v) { return v.split("\n").map((l) => l.trim()).filter(Boolean); }
function rows2lines(rows) { return rows.map((r) => [r.item, r.owner, r.dueDate].join(" | ")).join("\n"); }
function lines2rows(v) { return v.split("\n").map((line) => { const [item = "", owner = "", dueDate = ""] = line.split("|").map((p) => p.trim()); return { item, owner, dueDate }; }).filter((r) => r.item); }
function fmtDate(iso) { if (!iso) return "—"; try { return new Date(iso).toLocaleString(); } catch { return iso; } }
function durMin(s, e) { if (!s || !e) return null; const ms = new Date(e) - new Date(s); if (!isFinite(ms) || ms <= 0) return null; return Math.round(ms / 60000); }
async function file2url(f) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => rej(r.error || new Error("read failed")); r.readAsDataURL(f); }); }
async function copyText(text, label) { try { await navigator.clipboard.writeText(text); toast.success(`${label} copied`); } catch { toast.error("Copy failed"); } }

// ─── Anthropic API ──────────────────────────────────────────────────────────
// Note: tool_choice is not forwarded by the artifact proxy → use JSON-in-text instead.

const MIN_SYS = `You are an expert meeting minutes extractor for Zuper, a field-service SaaS company.
Extract structured information from the transcript only. Do not invent anything not in the transcript.
- date: "Month Day, Year" or empty
- customerName: client company name
- customerAttendees: people from the customer side
- zuperAttendees: people from Zuper / internal team
- customerActionItems: items owned by the customer
- zuperActionItems: items owned by Zuper
- nextSteps: forward-looking items without a single clear owner
- emailUpdate with subject, whatsAlreadyBuilt, whatWeNeedFromYou, whatsComingNext, agreedNextSteps

IMPORTANT: Respond ONLY with a valid JSON object. No preamble, no explanation, no markdown fences, no backticks. Output must start with { and end with }.`;

const MIN_SCHEMA_HINT = `{"date":"","customerName":"","customerAttendees":[""],"zuperAttendees":[""],"customerActionItems":[{"item":"","owner":"","dueDate":""}],"zuperActionItems":[{"item":"","owner":"","dueDate":""}],"nextSteps":[{"item":"","owner":"","dueDate":""}],"emailUpdate":{"subject":"","whatsAlreadyBuilt":[""],"whatWeNeedFromYou":[""],"whatsComingNext":[""],"agreedNextSteps":[{"item":"","owner":"","dueDate":""}]}}`;

async function callMinutes(transcript, title) {
  const prompt = [
    title ? `Meeting title: ${title}` : null,
    `Output schema: ${MIN_SCHEMA_HINT}`,
    "Transcript:",
    transcript,
  ].filter(Boolean).join("\n\n");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 4096, system: MIN_SYS, messages: [{ role: "user", content: prompt }] }),
  });
  const d = await res.json();
  console.log("[callMinutes] status:", res.status, "stop_reason:", d?.stop_reason, "content[0]:", d?.content?.[0]);
  if (!res.ok) throw new Error(d?.error?.message || `API error ${res.status} — ${JSON.stringify(d?.error || d)}`);
  const raw = d.content?.find((b) => b.type === "text")?.text || "";
  if (!raw) throw new Error(`Empty response (stop_reason: ${d.stop_reason})`);
  try {
    const clean = raw.replace(/^```(?:json)?\n?/i, "").replace(/\n?```$/i, "").trim();
    return JSON.parse(clean);
  } catch (e) {
    console.error("[callMinutes] parse failed. Raw:", raw);
    throw new Error(`Could not parse model JSON: ${e.message}`);
  }
}

const TRN_SYS = `You convert a product demo meeting transcript into a Scribe-style training document.
You are given a transcript and ORDERED screenshots (numbered 1..N). Produce ONE step per screenshot, in order.
For each step:
- imageIndex: 1-based screenshot number
- title: short action title (e.g. "Open the Jobs module")
- summary: numbered sub-steps "1. Click...\n2. Select...\n3. ..." (2-5 steps, each one concrete action)
Group consecutive steps into logical workflows with a workflow title and 1-line description.

IMPORTANT: Respond ONLY with a valid JSON object. No preamble, no explanation, no markdown fences, no backticks. Output must start with { and end with }.`;

const TRN_SCHEMA_HINT = `{"title":"","overview":"","sections":[{"workflow":"","description":"","steps":[{"imageIndex":1,"title":"","summary":""}]}]}`;

async function callTraining(transcript, title, dataUrls) {
  const textPart = [
    title ? `Meeting title: ${title}` : null,
    `There are ${dataUrls.length} screenshots numbered 1..${dataUrls.length}, attached in order.`,
    "Produce exactly one step per screenshot, preserving order.",
    `Output schema: ${TRN_SCHEMA_HINT}`,
    "",
    "Transcript:",
    transcript,
  ].filter(Boolean).join("\n");
  const content = [{ type: "text", text: textPart }];
  dataUrls.forEach((url, i) => {
    content.push({ type: "text", text: `Screenshot ${i + 1}:` });
    const [hdr, b64] = url.split(",");
    const mt = hdr.match(/:(.*?);/)?.[1] || "image/png";
    content.push({ type: "image", source: { type: "base64", media_type: mt, data: b64 } });
  });
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 4096, system: TRN_SYS, messages: [{ role: "user", content }] }),
  });
  const d = await res.json();
  console.log("[callTraining] status:", res.status, "stop_reason:", d?.stop_reason, "content[0]:", d?.content?.[0]);
  if (!res.ok) throw new Error(d?.error?.message || `API error ${res.status} — ${JSON.stringify(d?.error || d)}`);
  const raw = d.content?.find((b) => b.type === "text")?.text || "";
  if (!raw) throw new Error(`Empty response (stop_reason: ${d.stop_reason})`);
  try {
    const clean = raw.replace(/^```(?:json)?\n?/i, "").replace(/\n?```$/i, "").trim();
    return JSON.parse(clean);
  } catch (e) {
    console.error("[callTraining] parse failed. Raw:", raw);
    throw new Error(`Could not parse model JSON: ${e.message}`);
  }
}


// ─── Feature Components ─────────────────────────────────────────────────────
function MTable({ title, rows }) {
  return (
    <div className="mt-3">
      <p className="text-xs font-medium mb-1.5">{title}</p>
      <div className="rounded-md border border-slate-200 overflow-hidden">
        <table className="w-full text-xs">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left p-2 font-medium border-b border-slate-200">Item</th>
              <th className="text-left p-2 font-medium border-b border-slate-200 w-36">Owner</th>
              <th className="text-left p-2 font-medium border-b border-slate-200 w-28">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {!rows?.length ? (
              <tr><td colSpan={3} className="p-2 text-slate-400">None</td></tr>
            ) : (
              rows.map((r, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="p-2 align-top">{r.item}</td>
                  <td className="p-2 align-top text-slate-600">{r.owner || "—"}</td>
                  <td className="p-2 align-top text-slate-600">{r.dueDate || "—"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ESection({ title, items }) {
  return (
    <div className="mb-3">
      <p className="text-xs font-medium mb-1">{title}</p>
      {items.length ? <ul className="list-disc pl-4 text-xs space-y-0.5">{items.map((it, i) => <li key={i}>{it}</li>)}</ul> : <p className="text-xs text-slate-400">—</p>}
    </div>
  );
}

function MinutesPreview({ m }) {
  return (
    <div className="text-xs leading-relaxed space-y-3">
      <div>
        <p className="font-medium">{m.date || "—"}</p>
        <p className="font-medium">{m.customerName || "Customer"} | Zuper -- Weekly Session</p>
      </div>
      <div>
        <p className="font-medium">Attendees:</p>
        <p><span className="font-medium">Customer:</span> {(m.customerAttendees || []).join(", ") || "—"}</p>
        <p><span className="font-medium">Zuper:</span> {(m.zuperAttendees || []).join(", ") || "—"}</p>
      </div>
      <MTable title="Action Items — Customer" rows={m.customerActionItems} />
      <MTable title="Action Items — Zuper" rows={m.zuperActionItems} />
      <MTable title="Next Steps" rows={m.nextSteps} />
    </div>
  );
}

function EmailPreview({ e }) {
  return (
    <div className="text-xs leading-relaxed space-y-3">
      <div>
        <p className="font-medium">Subject:</p>
        <p>{e.subject || "[Customer] — Zuper Progress Update + Next Steps"}</p>
      </div>
      <ESection title="What's Already Built and Ready to Use (Lead Capture → Inspections → Proposals)" items={e.whatsAlreadyBuilt} />
      <ESection title="What We Need From You This Week" items={e.whatWeNeedFromYou} />
      <ESection title="What's Coming Next" items={e.whatsComingNext} />
      <MTable title="Agreed Next Steps with owners" rows={e.agreedNextSteps} />
    </div>
  );
}

function GeneratedOutput({ m, h = "h-64" }) {
  return (
    <Tabs defaultValue="minutes">
      <TabsList className="w-full grid grid-cols-2">
        <TabsTrig value="minutes">Minutes</TabsTrig>
        <TabsTrig value="email">Email update</TabsTrig>
      </TabsList>
      <TabsPane value="minutes">
        <ScrollArea className={`${h} border border-slate-200 rounded-md p-3`}>
          <MinutesPreview m={m} />
        </ScrollArea>
      </TabsPane>
      <TabsPane value="email">
        <div className="flex justify-end mb-1.5">
          <Btn variant="outline" size="sm" onClick={() => copyText(e2text(m.emailUpdate), "Email update")}>
            <Copy size={12} /> Copy email
          </Btn>
        </div>
        <ScrollArea className={`${h} border border-slate-200 rounded-md p-3`}>
          <EmailPreview e={m.emailUpdate} />
        </ScrollArea>
      </TabsPane>
    </Tabs>
  );
}

function Dashboard({ m }) {
  return (
    <div className="border border-slate-200 rounded-lg p-4 space-y-4">
      <div className="flex items-center gap-2 font-medium text-sm">
        <Users size={15} />{m.customerName || "Customer"} — implementation dashboard
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[["Ready / built", m.emailUpdate.whatsAlreadyBuilt.length], ["Needed from customer", m.customerActionItems.length], ["Zuper / next work", m.zuperActionItems.length + m.nextSteps.length]].map(([label, val]) => (
          <div key={label} className="bg-slate-50 rounded-lg p-3">
            <p className="text-xs text-slate-500 mb-1">{label}</p>
            <p className="text-2xl font-semibold">{val}</p>
          </div>
        ))}
      </div>
      <ESection title="What's already built" items={m.emailUpdate.whatsAlreadyBuilt} />
      <MTable title="Open customer items" rows={m.customerActionItems} />
      <MTable title="Upcoming work" rows={[...m.zuperActionItems, ...m.nextSteps]} />
    </div>
  );
}

function TProgress({ stage }) {
  const ci = TSTAGES.findIndex((s) => s.key === stage);
  return (
    <div className="border border-slate-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 text-sm font-medium">
        <Loader2 size={14} className="animate-spin" /> Generating training document…
      </div>
      <Progress value={ci >= 0 ? TSTAGES[ci].pct : 0} />
      <ul className="space-y-1.5">
        {TSTAGES.map((s, i) => {
          const done = ci > i, active = ci === i;
          return (
            <li key={s.key} className={`flex items-center gap-2 text-xs ${active ? "text-slate-900 font-medium" : done ? "text-slate-400" : "text-slate-300"}`}>
              {done ? <CheckCircle2 size={13} className="text-green-600" /> : active ? <Loader2 size={13} className="animate-spin" /> : <span className="h-3.5 w-3.5 rounded-full border border-slate-200 inline-block shrink-0" />}
              {s.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TrainingPanel({ training, stage, setTraining, transcript, onGenerate, h = "h-72", files, setFiles }) {
  const urlCache = useRef(new Map());
  const [drag, setDrag] = useState(null);
  const loading = stage !== "idle" && stage !== "done";

  const previews = useMemo(() => {
    const c = urlCache.current;
    return files.map((f) => { let u = c.get(f); if (!u) { u = URL.createObjectURL(f); c.set(f, u); } return { name: f.name, u }; });
  }, [files]);

  useEffect(() => {
    const c = urlCache.current;
    const act = new Set(files);
    for (const [f, u] of c) { if (!act.has(f)) { URL.revokeObjectURL(u); c.delete(f); } }
  }, [files]);
  useEffect(() => { const c = urlCache.current; return () => { for (const u of c.values()) URL.revokeObjectURL(u); c.clear(); }; }, []);

  function onPick(e) { const l = e.target.files ? Array.from(e.target.files) : []; if (!l.length) return; setFiles([...files, ...l]); e.target.value = ""; }
  function move(from, to) { if (from === to) return; const n = files.slice(); const [it] = n.splice(from, 1); n.splice(to, 0, it); setFiles(n); }

  useEffect(() => {
    function onPaste(e) {
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const items = e.clipboardData?.items; if (!items) return;
      const imgs = [];
      for (const it of Array.from(items)) { if (it.kind === "file" && it.type.startsWith("image/")) { const f = it.getAsFile(); if (f) { const ext = f.type.split("/")[1] || "png"; imgs.push(f.name && f.name !== "image.png" ? f : new File([f], `pasted-${Date.now()}.${ext}`, { type: f.type })); } } }
      if (imgs.length) { e.preventDefault(); setFiles([...files, ...imgs]); }
    }
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [files, setFiles]);

  const warn = useMemo(() => {
    if (!files.length || transcript.trim().length < 20) return null;
    const w = transcript.trim().split(/\s+/).length;
    const mn = Math.max(1, Math.floor(w / 600)), mx = Math.max(3, Math.ceil(w / 80));
    if (files.length < mn) return `Only ${files.length} screenshot${files.length === 1 ? "" : "s"} for a ${w.toLocaleString()}-word transcript (≈${mn}–${mx} expected).`;
    if (files.length > mx) return `${files.length} screenshots is a lot for a ${w.toLocaleString()}-word transcript (≈${mn}–${mx} expected).`;
    return null;
  }, [files.length, transcript]);

  function upStep(si, idx, patch) {
    if (!training || !setTraining) return;
    setTraining({ ...training, sections: training.sections.map((s, i) => i === si ? { ...s, steps: s.steps.map((st, j) => j === idx ? { ...st, ...patch } : st) } : s) });
  }

  return (
    <div className="space-y-3">
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium">Upload demo screenshots</p>
            <p className="text-xs text-slate-500">Upload or paste (Cmd/Ctrl+V). Drag thumbnails to reorder.</p>
          </div>
          <label className="cursor-pointer">
            <input type="file" accept="image/*" multiple className="hidden" onChange={onPick} />
            <span className="inline-flex items-center gap-1.5 text-xs border border-slate-200 bg-white rounded-md px-2.5 py-1.5 cursor-pointer hover:bg-slate-50">
              <Upload size={12} /> Add images
            </span>
          </label>
        </div>

        {previews.length > 0 && (
          <div className="grid grid-cols-6 gap-1.5">
            {previews.map((p, i) => (
              <div key={i} draggable onDragStart={() => setDrag(i)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (drag !== null) move(drag, i); setDrag(null); }} onDragEnd={() => setDrag(null)}
                className={`relative group rounded border overflow-hidden bg-white cursor-move ${drag === i ? "opacity-50 ring-2 ring-slate-900" : "border-slate-200"}`}>
                <img src={p.u} alt={p.name} className="w-full h-16 object-cover" />
                <span className="absolute top-0 left-0 bg-black/60 text-white text-[10px] px-1 rounded-br">{i + 1}</span>
                <button onClick={() => setFiles(files.filter((_, idx) => idx !== i))} className="absolute top-0 right-0 bg-black/60 text-white p-0.5 opacity-0 group-hover:opacity-100">
                  <X size={10} />
                </button>
                <span className="absolute bottom-0 left-0 p-0.5 opacity-0 group-hover:opacity-100"><GripVertical size={10} className="text-white drop-shadow" /></span>
              </div>
            ))}
          </div>
        )}

        {warn && (
          <div className="flex items-start gap-2 text-xs bg-amber-50 border border-amber-200 rounded-md p-2">
            <AlertTriangle size={13} className="text-amber-600 shrink-0 mt-0.5" />
            <span className="text-amber-800">{warn}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">{files.length} screenshot{files.length === 1 ? "" : "s"}</span>
          <div className="flex gap-2">
            {training && (
              <Btn variant="outline" size="sm" onClick={() => dlTrainingWord(training)}>
                <Download size={12} /> Word
              </Btn>
            )}
            {onGenerate && (
              <Btn size="sm" onClick={onGenerate} disabled={loading || !files.length}>
                {loading ? <Loader2 size={12} className="animate-spin" /> : <GraduationCap size={12} />}
                {training ? " Regenerate" : " Generate training"}
              </Btn>
            )}
          </div>
        </div>
      </div>

      {loading ? (
        <TProgress stage={stage} />
      ) : training ? (
        <ScrollArea className={`${h} border border-slate-200 rounded-lg p-3`}>
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold">{training.title}</h3>
              {training.overview && <p className="text-xs text-slate-500 mt-1">{training.overview}</p>}
            </div>
            {(training.sections || []).map((sec, si) => (
              <div key={si} className="space-y-2">
                <div>
                  <h4 className="text-xs font-semibold">{si + 1}. {sec.workflow}</h4>
                  {sec.description && <p className="text-xs text-slate-500">{sec.description}</p>}
                </div>
                <ol className="space-y-3 pl-4">
                  {(sec.steps || []).map((step, idx) => {
                    const img = (training.screenshots || [])[step.imageIndex - 1];
                    return (
                      <li key={idx} className="border border-slate-200 rounded-md p-2.5 bg-white text-xs">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className="text-slate-400 shrink-0">Step {idx + 1}.</span>
                          {setTraining ? (
                            <Input value={step.title} onChange={(e) => upStep(si, idx, { title: e.target.value })} className="h-7 text-xs font-medium flex-1" />
                          ) : (
                            <span className="font-medium">{step.title}</span>
                          )}
                        </div>
                        {setTraining ? (
                          <TArea value={step.summary} onChange={(e) => upStep(si, idx, { summary: e.target.value })} rows={3} className="text-xs" />
                        ) : (
                          <p className="text-slate-600 whitespace-pre-line">{step.summary}</p>
                        )}
                        <div className="mt-2 rounded border border-slate-200 bg-slate-50 overflow-hidden min-h-12 flex items-center justify-center">
                          {img ? <img src={img} alt={step.title} className="w-full h-auto block" /> : (
                            <span className="text-xs text-slate-400 flex items-center gap-1.5 p-3">
                              <ImageIcon size={13} /> Screenshot {step.imageIndex} missing
                            </span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </ScrollArea>
      ) : (
        <div className="text-xs text-slate-400 border border-slate-200 rounded-lg p-6 text-center">
          Add screenshots from the demo, then click "Generate training".
        </div>
      )}
    </div>
  );
}

function EditableOutput({ m, setM, h = "h-64", training, setTraining, tStage, transcript, onGenTrn, tFiles, setTFiles }) {
  const upd = (p) => setM({ ...m, ...p });
  const updE = (p) => setM({ ...m, emailUpdate: { ...m.emailUpdate, ...p } });
  return (
    <Tabs defaultValue="preview">
      <TabsList className="w-full grid grid-cols-5">
        <TabsTrig value="preview">Preview</TabsTrig>
        <TabsTrig value="edit">Edit minutes</TabsTrig>
        <TabsTrig value="email">Edit email</TabsTrig>
        <TabsTrig value="dash">Dashboard</TabsTrig>
        <TabsTrig value="training">Training</TabsTrig>
      </TabsList>
      <TabsPane value="preview"><GeneratedOutput m={m} h={h} /></TabsPane>
      <TabsPane value="edit">
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Input value={m.date} onChange={(e) => upd({ date: e.target.value })} placeholder="Meeting date" />
            <Input value={m.customerName} onChange={(e) => upd({ customerName: e.target.value })} placeholder="Customer name" />
          </div>
          <TArea value={m.customerAttendees.join("\n")} onChange={(e) => upd({ customerAttendees: parseLines(e.target.value) })} placeholder="Customer attendees, one per line" rows={2} className="font-sans" />
          <TArea value={m.zuperAttendees.join("\n")} onChange={(e) => upd({ zuperAttendees: parseLines(e.target.value) })} placeholder="Zuper attendees, one per line" rows={2} className="font-sans" />
          <TArea value={rows2lines(m.customerActionItems)} onChange={(e) => upd({ customerActionItems: lines2rows(e.target.value) })} placeholder="Customer action items: item | owner | due date" rows={3} />
          <TArea value={rows2lines(m.zuperActionItems)} onChange={(e) => upd({ zuperActionItems: lines2rows(e.target.value) })} placeholder="Zuper action items: item | owner | due date" rows={3} />
          <TArea value={rows2lines(m.nextSteps)} onChange={(e) => upd({ nextSteps: lines2rows(e.target.value) })} placeholder="Next steps: item | owner | due date" rows={3} />
        </div>
      </TabsPane>
      <TabsPane value="email">
        <div className="space-y-2">
          <Input value={m.emailUpdate.subject} onChange={(e) => updE({ subject: e.target.value })} placeholder="Email subject" className="font-sans" />
          <TArea value={m.emailUpdate.whatsAlreadyBuilt.join("\n")} onChange={(e) => updE({ whatsAlreadyBuilt: parseLines(e.target.value) })} placeholder="What's already built, one item per line" rows={3} className="font-sans" />
          <TArea value={m.emailUpdate.whatWeNeedFromYou.join("\n")} onChange={(e) => updE({ whatWeNeedFromYou: parseLines(e.target.value) })} placeholder="What we need from you, one item per line" rows={3} className="font-sans" />
          <TArea value={m.emailUpdate.whatsComingNext.join("\n")} onChange={(e) => updE({ whatsComingNext: parseLines(e.target.value) })} placeholder="What's coming next, one item per line" rows={3} className="font-sans" />
          <TArea value={rows2lines(m.emailUpdate.agreedNextSteps)} onChange={(e) => updE({ agreedNextSteps: lines2rows(e.target.value) })} placeholder="Agreed next steps: item | owner | due date" rows={3} />
        </div>
      </TabsPane>
      <TabsPane value="dash"><Dashboard m={m} /></TabsPane>
      <TabsPane value="training">
        <TrainingPanel training={training} setTraining={setTraining} stage={tStage ?? "idle"} transcript={transcript ?? ""} onGenerate={onGenTrn} h={h} files={tFiles} setFiles={setTFiles} />
      </TabsPane>
    </Tabs>
  );
}

// ─── Main App ───────────────────────────────────────────────────────────────
export default function App() {
  const [sel, setSel] = useState(null);
  const [scope, setScope] = useState("team");
  const [myEmail, setMyEmail] = useState("");
  const [tx, setTx] = useState("");
  const [ldTx, setLdTx] = useState(false);
  const [gen, setGen] = useState(false);
  const [mins, setMins] = useState(null);
  const [trn, setTrn] = useState(null);
  const [tStage, setTStage] = useState("idle");
  const [tFiles, setTFiles] = useState([]);
  const [dr, setDr] = useState("all");
  const [showTrn, setShowTrn] = useState(false);
  const [manTx, setManTx] = useState("");
  const [manGen, setManGen] = useState(false);
  const [manMins, setManMins] = useState(null);
  const [manTrn, setManTrn] = useState(null);
  const [manTStage, setManTStage] = useState("idle");
  const [manTFiles, setManTFiles] = useState([]);
  const [showManTrn, setShowManTrn] = useState(false);

  const filt = useMemo(() => {
    let ms = scope === "mine" ? MEETINGS.filter((m) => !myEmail || m.recorded_by.email === myEmail) : MEETINGS;
    if (dr === "all") return ms;
    const cut = Date.now() - parseInt(dr, 10) * 864e5;
    return ms.filter((m) => new Date(m.scheduled_start_time).getTime() >= cut);
  }, [scope, myEmail, dr]);

  async function pickMeeting(m) {
    setSel(m); setTx(""); setMins(null); setTrn(null); setShowTrn(false); setLdTx(true);
    await new Promise((r) => setTimeout(r, 500));
    setTx(TX[m.recording_id] || DEFAULT_TX);
    setLdTx(false);
  }

  async function doGenMins() {
    if (!tx) { toast.error("No transcript loaded"); return; }
    setGen(true); setMins(null);
    try { const r = await callMinutes(tx, sel?.meeting_title); setMins(norm(r)); }
    catch (e) { toast.error(e.message || "Failed to generate minutes"); }
    finally { setGen(false); }
  }

  async function doManGen() {
    if (manTx.trim().length < 20) { toast.error("Paste a longer transcript (min 20 chars)"); return; }
    setManGen(true); setManMins(null);
    try { const r = await callMinutes(manTx); setManMins(norm(r)); }
    catch (e) { toast.error(e.message || "Failed to generate minutes"); }
    finally { setManGen(false); }
  }

  async function doGenTrn(srcTx, title, setSt, setR, files) {
    if (!srcTx || srcTx.trim().length < 20) { toast.error("No transcript available"); return; }
    if (!files.length) { toast.error("Add at least one screenshot"); return; }
    setSt("uploading");
    try {
      const urls = await Promise.all(files.map(file2url));
      setSt("analyzing");
      const r = await callTraining(srcTx, title, urls);
      setSt("writing");
      await new Promise((res) => setTimeout(res, 300));
      setSt("preparing");
      setR(r ? { ...r, screenshots: urls } : null);
      setSt("done");
    } catch (e) { toast.error(e.message || "Failed to generate training"); setSt("idle"); }
  }

  const H = "h-64", MH = "h-96";

  return (
    <div className="min-h-screen bg-white">
      <Toaster />
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-6 py-5">
          <h1 className="text-xl font-semibold tracking-tight">Meeting Minutes</h1>
          <p className="text-sm text-slate-500 mt-0.5">Load Fathom meetings or paste a transcript, then generate clean AI minutes.</p>
        </div>
      </header>

      <main className="mx-auto max-w-screen-xl px-6 py-6">
        <Tabs defaultValue="fathom">
          <div className="max-w-sm mb-5">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrig value="fathom">From Fathom</TabsTrig>
              <TabsTrig value="manual">Paste Transcript</TabsTrig>
            </TabsList>
          </div>

          {/* ── FATHOM TAB ─────────────────────────────────────────── */}
          <TabsPane value="fathom">
            <div className="mb-4 flex items-start gap-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-slate-600">
              <Info size={14} className="shrink-0 mt-0.5 text-slate-400" />
              <span>
                <strong>Demo mode</strong> — showing 5 sample Zuper onboarding calls. Click any meeting to load its transcript and generate AI minutes.
                Real Fathom calls require the Supabase backend with a configured <code className="bg-slate-200 rounded px-1 text-[11px]">FATHOM_API_KEY</code>.
              </span>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
              {/* Meetings list */}
              <Card>
                <CardH>
                  <div className="flex justify-between items-start pb-4">
                    <div>
                      <CardTitle>{scope === "mine" ? "My calls" : "Team calls"}</CardTitle>
                      <CardDesc>Showing {filt.length} sample meeting{filt.length === 1 ? "" : "s"}{dr !== "all" ? ` — last ${dr} days` : ""}</CardDesc>
                    </div>
                    <Btn variant="outline" size="sm" disabled><RefreshCw size={12} /> Refresh</Btn>
                  </div>
                  <div className="grid grid-cols-2 gap-1 bg-slate-100 rounded-lg p-1 mb-3">
                    {["mine", "team"].map((v) => (
                      <button key={v} onClick={() => setScope(v)} className={`py-1 px-2 rounded-md text-xs font-medium transition-all ${scope === v ? "bg-white text-slate-900 shadow" : "text-slate-500 hover:text-slate-900"}`}>
                        {v === "mine" ? "My calls" : "Team calls"}
                      </button>
                    ))}
                  </div>
                  {scope === "mine" && (
                    <div className="flex gap-1.5 mb-3">
                      <Input value={myEmail} onChange={(e) => setMyEmail(e.target.value)} placeholder="Your Fathom recorder email" className="text-xs h-8" />
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs text-slate-500 shrink-0">Date range</span>
                    <Sel value={dr} onChange={setDr} className="flex-1">
                      <option value="all">All time</option>
                      <option value="7">Last 7 days</option>
                      <option value="30">Last 30 days</option>
                      <option value="90">Last 90 days</option>
                    </Sel>
                  </div>
                </CardH>
                <CardB>
                  {filt.length === 0 ? (
                    <div className="py-10 text-center text-xs text-slate-400">
                      <p>No meetings in the last {dr} days.</p>
                      <button onClick={() => setDr("all")} className="mt-2 underline text-slate-600">Show all time</button>
                    </div>
                  ) : (
                    <ScrollArea className="h-[480px] pr-1">
                      <ul className="space-y-1.5">
                        {filt.map((m) => {
                          const isSel = sel?.recording_id === m.recording_id;
                          const dur = durMin(m.recording_start_time, m.recording_end_time);
                          return (
                            <li key={m.recording_id}>
                              <button onClick={() => pickMeeting(m)} className={`w-full text-left rounded-lg border p-2.5 transition-colors hover:bg-slate-50 ${isSel ? "bg-slate-50 border-slate-300" : "bg-white border-slate-200"}`}>
                                <p className="font-medium text-xs leading-snug line-clamp-2">{m.meeting_title}</p>
                                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5">
                                  <span className="flex items-center gap-1 text-[11px] text-slate-400"><Calendar size={11} />{fmtDate(m.scheduled_start_time)}</span>
                                  {dur != null && <span className="flex items-center gap-1 text-[11px] text-slate-400"><Clock size={11} />{dur} min</span>}
                                </div>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </ScrollArea>
                  )}
                </CardB>
              </Card>

              {/* Detail panel */}
              <Card>
                <CardH>
                  <div className="pb-4">
                    <CardTitle><FileText size={15} />{sel ? sel.meeting_title : "Select a meeting"}</CardTitle>
                    <CardDesc>{sel ? "Review the transcript, then generate minutes." : "Pick a meeting from the list to load its transcript."}</CardDesc>
                  </div>
                </CardH>
                <CardB>
                  {!sel ? (
                    <div className="flex items-center justify-center h-48 text-sm text-slate-400">Nothing selected.</div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <Btn onClick={doGenMins} disabled={!tx || gen || ldTx}>
                          {gen ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />} Generate minutes
                        </Btn>
                        <Btn variant="outline" onClick={() => setShowTrn((v) => !v)} disabled={!tx || ldTx}>
                          <GraduationCap size={13} />{showTrn ? " Hide training" : " Generate training"}
                        </Btn>
                        {tx && <Btn variant="outline" onClick={() => copyText(tx, "Transcript")}><Copy size={13} /> Copy transcript</Btn>}
                      </div>

                      {showTrn && (
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-3">
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-medium flex items-center gap-1.5"><GraduationCap size={13} /> Training walkthrough</p>
                            <Btn variant="ghost" size="sm" onClick={() => setShowTrn(false)}><X size={13} /> Close</Btn>
                          </div>
                          <TrainingPanel training={trn} setTraining={setTrn} stage={tStage} transcript={tx} onGenerate={() => doGenTrn(tx, sel?.meeting_title, setTStage, setTrn, tFiles)} h={H} files={tFiles} setFiles={setTFiles} />
                        </div>
                      )}

                      {!showTrn && (
                        <div>
                          <p className="text-xs font-medium mb-1.5">Transcript</p>
                          {ldTx ? (
                            <div className="flex items-center justify-center h-20 border border-slate-200 rounded-md text-xs text-slate-400">
                              <Loader2 size={14} className="mr-2 animate-spin" /> Loading transcript…
                            </div>
                          ) : tx ? (
                            <ScrollArea className="h-56 border border-slate-200 rounded-md p-2.5">
                              <pre className="text-[11px] whitespace-pre-wrap font-mono leading-relaxed">{tx}</pre>
                            </ScrollArea>
                          ) : (
                            <div className="text-xs text-slate-400 border border-slate-200 rounded-md p-2.5">No transcript available.</div>
                          )}
                        </div>
                      )}

                      {!showTrn && (
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <p className="text-xs font-medium">Minutes</p>
                            {mins && (
                              <div className="flex flex-wrap gap-1.5 justify-end">
                                <Btn variant="outline" size="sm" onClick={() => copyText(m2text(mins), "Minutes")}><Copy size={11} /> Copy</Btn>
                                <Btn variant="outline" size="sm" onClick={() => copyText(e2text(mins.emailUpdate), "Email")}><Copy size={11} /> Email</Btn>
                                <Btn variant="outline" size="sm" onClick={() => dlText(e2text(mins.emailUpdate), `Email_Update_${(mins.customerName || "Customer").replace(/\s+/g, "_")}.txt`)}><Download size={11} /> .txt</Btn>
                                <Btn variant="outline" size="sm" onClick={() => dlWord(mins)}><Download size={11} /> Word</Btn>
                              </div>
                            )}
                          </div>
                          {gen ? (
                            <div className="flex items-center justify-center h-20 border border-slate-200 rounded-md text-xs text-slate-400">
                              <Loader2 size={14} className="mr-2 animate-spin" /> Generating…
                            </div>
                          ) : mins ? (
                            <EditableOutput m={mins} setM={setMins} h={H} training={trn} setTraining={setTrn} tStage={tStage} transcript={tx} onGenTrn={() => doGenTrn(tx, sel?.meeting_title, setTStage, setTrn, tFiles)} tFiles={tFiles} setTFiles={setTFiles} />
                          ) : (
                            <div className="text-xs text-slate-400 border border-slate-200 rounded-md p-2.5">Click "Generate minutes" to produce structured notes.</div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </CardB>
              </Card>
            </div>
          </TabsPane>

          {/* ── MANUAL TAB ─────────────────────────────────────────── */}
          <TabsPane value="manual">
            <div className="grid gap-5 lg:grid-cols-2">
              <Card>
                <CardH>
                  <CardTitle>Paste a transcript</CardTitle>
                  <CardDesc>Paste raw transcript text from any meeting source.</CardDesc>
                </CardH>
                <CardB className="space-y-3">
                  <TArea value={manTx} onChange={(e) => setManTx(e.target.value)} placeholder="Paste your meeting transcript here…" rows={18} className="text-[11px]" />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{manTx.length.toLocaleString()} chars</span>
                    <div className="flex gap-2">
                      <Btn onClick={doManGen} disabled={manGen || manTx.trim().length < 20}>
                        {manGen ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />} Generate minutes
                      </Btn>
                      <Btn variant="outline" onClick={() => setShowManTrn((v) => !v)} disabled={manTx.trim().length < 20}>
                        <GraduationCap size={13} />{showManTrn ? " Hide training" : " Generate training"}
                      </Btn>
                    </div>
                  </div>
                  {showManTrn && (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium flex items-center gap-1.5"><GraduationCap size={13} /> Training walkthrough</p>
                        <Btn variant="ghost" size="sm" onClick={() => setShowManTrn(false)}><X size={13} /> Close</Btn>
                      </div>
                      <TrainingPanel training={manTrn} setTraining={setManTrn} stage={manTStage} transcript={manTx} onGenerate={() => doGenTrn(manTx, undefined, setManTStage, setManTrn, manTFiles)} h={MH} files={manTFiles} setFiles={setManTFiles} />
                    </div>
                  )}
                </CardB>
              </Card>

              <Card>
                <CardH>
                  <div className="flex justify-between items-start pb-0">
                    <div>
                      <CardTitle>Minutes</CardTitle>
                      <CardDesc>Generated output will appear here.</CardDesc>
                    </div>
                    {manMins && (
                      <div className="flex flex-wrap gap-1.5 justify-end">
                        <Btn variant="outline" size="sm" onClick={() => copyText(m2text(manMins), "Minutes")}><Copy size={11} /> Minutes</Btn>
                        <Btn variant="outline" size="sm" onClick={() => copyText(e2text(manMins.emailUpdate), "Email")}><Copy size={11} /> Email</Btn>
                        <Btn variant="outline" size="sm" onClick={() => dlText(e2text(manMins.emailUpdate), `Email_Update_${(manMins.customerName || "Customer").replace(/\s+/g, "_")}.txt`)}><Download size={11} /> .txt</Btn>
                        <Btn variant="outline" size="sm" onClick={() => dlWord(manMins)}><Download size={11} /> Word</Btn>
                      </div>
                    )}
                  </div>
                </CardH>
                <CardB>
                  {manGen ? (
                    <div className="flex items-center justify-center h-48 text-xs text-slate-400">
                      <Loader2 size={14} className="mr-2 animate-spin" /> Generating…
                    </div>
                  ) : manMins ? (
                    <EditableOutput m={manMins} setM={setManMins} h={MH} training={manTrn} setTraining={setManTrn} tStage={manTStage} transcript={manTx} onGenTrn={() => doGenTrn(manTx, undefined, setManTStage, setManTrn, manTFiles)} tFiles={manTFiles} setTFiles={setManTFiles} />
                  ) : (
                    <div className="text-xs text-slate-400 border border-slate-200 rounded-lg p-10 text-center">
                      Paste a transcript and click "Generate minutes".
                    </div>
                  )}
                </CardB>
              </Card>
            </div>
          </TabsPane>
        </Tabs>
      </main>
    </div>
  );
}
