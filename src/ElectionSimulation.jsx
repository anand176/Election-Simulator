import { useState, useEffect, useRef } from "react";

const CANDIDATES = [
  { id: 0, serial: "1", name: "Rajan Varghese", party: "Indian National Congress", alliance: "UDF", symbol: "hand", color: "#1a6b3c", bg: "#e8f5ee" },
  { id: 1, serial: "2", name: "Sreekumar P.", party: "Communist Party of India (M)", alliance: "LDF", symbol: "star", color: "#cc2020", bg: "#fdf0f0" },
  { id: 2, serial: "3", name: "Anitha Nair", party: "Bharatiya Janata Party", alliance: "NDA", symbol: "lotus", color: "#d45e00", bg: "#fff4ec" },
  { id: 3, serial: "4", name: "Thomas Kurian", party: "Kerala Congress (M)", alliance: "KC(M)", symbol: "bell", color: "#1a50a0", bg: "#eef4ff" },
  { id: 4, serial: "5", name: "None of the Above", party: "NOTA", alliance: "NOTA", symbol: "nota", color: "#555", bg: "#f5f5f5" },
];

const STEPS = ["Queue", "ID Check", "Verification", "Ink", "Vote", "Done"];

function Symbol({ type, size = 32 }) {
  const s = size;
  if (type === "hand") return (
    <svg width={s} height={s} viewBox="0 0 32 32">
      <rect x="6" y="14" width="5" height="12" rx="2" fill="#1a6b3c" />
      <rect x="12" y="10" width="5" height="16" rx="2" fill="#1a6b3c" />
      <rect x="18" y="11" width="5" height="15" rx="2" fill="#1a6b3c" />
      <rect x="24" y="13" width="4" height="13" rx="2" fill="#1a6b3c" />
      <rect x="4" y="20" width="24" height="8" rx="3" fill="#1a6b3c" />
    </svg>
  );
  if (type === "star") return (
    <svg width={s} height={s} viewBox="0 0 32 32">
      <polygon points="16,3 19.5,12 29,12 21.5,18 24,27 16,21.5 8,27 10.5,18 3,12 12.5,12" fill="#cc2020" />
    </svg>
  );
  if (type === "lotus") return (
    <svg width={s} height={s} viewBox="0 0 32 32">
      <ellipse cx="16" cy="20" rx="10" ry="6" fill="#ff8800" />
      <ellipse cx="10" cy="16" rx="6" ry="9" rx2="4" fill="#ff8800" transform="rotate(-30 10 16)" />
      <ellipse cx="22" cy="16" rx="6" ry="9" fill="#ff8800" transform="rotate(30 22 16)" />
      <ellipse cx="16" cy="12" rx="5" ry="9" fill="#ffaa44" />
    </svg>
  );
  if (type === "bell") return (
    <svg width={s} height={s} viewBox="0 0 32 32">
      <path d="M16 4 C10 4 7 9 7 15 L7 22 L25 22 L25 15 C25 9 22 4 16 4Z" fill="#1a50a0" />
      <rect x="11" y="22" width="10" height="3" rx="1" fill="#1a50a0" />
      <ellipse cx="16" cy="26" rx="3" ry="2" fill="#1a50a0" />
    </svg>
  );
  if (type === "nota") return (
    <svg width={s} height={s} viewBox="0 0 32 32">
      <line x1="7" y1="7" x2="25" y2="25" stroke="#888" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="25" y1="7" x2="7" y2="25" stroke="#888" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
  return null;
}

function ProgressBar({ current }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 24 }}>
      {STEPS.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: i < current ? "#1a6b3c" : i === current ? "#1a50a0" : "#ddd",
              color: i <= current ? "#fff" : "#999",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, fontFamily: "monospace",
              border: i === current ? "2px solid #0a3070" : "2px solid transparent",
              transition: "all 0.3s"
            }}>
              {i < current ? "✓" : i + 1}
            </div>
            <div style={{ fontSize: 9, color: i === current ? "#1a50a0" : i < current ? "#1a6b3c" : "#aaa", marginTop: 3, fontWeight: i === current ? 700 : 400, whiteSpace: "nowrap" }}>{s}</div>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{ height: 2, flex: 1, background: i < current ? "#1a6b3c" : "#ddd", marginBottom: 14, transition: "background 0.3s" }} />
          )}
        </div>
      ))}
    </div>
  );
}

function QueueStep({ onNext }) {
  const [waiting, setWaiting] = useState(true);
  const [pos, setPos] = useState(4);

  useEffect(() => {
    if (!waiting) return;
    const t = setInterval(() => {
      setPos(p => {
        if (p <= 1) { clearInterval(t); setWaiting(false); return 1; }
        return p - 1;
      });
    }, 900);
    return () => clearInterval(t);
  }, [waiting]);

  const people = [1, 2, 3, 4];
  return (
    <div>
      <div style={{ background: "#f0f4ff", border: "1px solid #c0d0f0", borderRadius: 10, padding: "14px 16px", marginBottom: 16 }}>
        <div style={{ fontSize: 13, color: "#2a3a5c", fontWeight: 600, marginBottom: 4 }}>Polling Station — Ward 12, Kottayam</div>
        <div style={{ fontSize: 12, color: "#556" }}>General Election 2026 · Assembly Constituency No. 99</div>
      </div>

      <div style={{ background: "#fffbe8", border: "1px solid #e0d090", borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: "#665500", marginBottom: 12, fontWeight: 600 }}>Queue status</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, justifyContent: "center", marginBottom: 12 }}>
          {people.map(p => {
            const isYou = p === pos;
            const isAhead = p < pos;
            return (
              <div key={p} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: isAhead ? 0.35 : 1, transition: "opacity 0.5s" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: isYou ? "#1a50a0" : "#ddd", border: isYou ? "3px solid #0a3070" : "3px solid #bbb", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: isYou ? "#fff" : "#888", transition: "all 0.5s" }}>
                  {isYou ? "YOU" : `V${p}`}
                </div>
                <div style={{ fontSize: 9, color: isYou ? "#1a50a0" : "#aaa" }}>{isYou ? "← you" : isAhead ? "voted" : "waiting"}</div>
              </div>
            );
          })}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{ width: 38, height: 38, borderRadius: 4, background: "#2a3a5c", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 18 18"><rect x="2" y="2" width="14" height="14" rx="2" fill="#c8d8f0" /><rect x="5" y="7" width="8" height="2" rx="1" fill="#2a3a5c" /><rect x="5" y="10" width="5" height="2" rx="1" fill="#2a3a5c" /></svg>
            </div>
            <div style={{ fontSize: 9, color: "#aaa" }}>booth</div>
          </div>
        </div>
        <div style={{ textAlign: "center", fontSize: 12, color: "#776600" }}>
          {pos > 1 ? `${pos - 1} voter${pos - 1 > 1 ? "s" : ""} ahead of you…` : "Your turn is next!"}
        </div>
      </div>

      <div style={{ background: "#f5f5f5", border: "1px solid #ddd", borderRadius: 8, padding: "10px 14px", marginBottom: 16, display: "flex", gap: 10, alignItems: "flex-start" }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#2a3a5c", color: "#c8d8f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>OC</div>
        <div style={{ fontSize: 12, color: "#333", lineHeight: 1.6 }}>Please keep your Voter ID or Aadhaar ready. Mobile phones must be switched off before entering. Do not campaign within 100m of the booth.</div>
      </div>

      <button onClick={onNext} disabled={pos > 1} style={{ width: "100%", padding: "12px", borderRadius: 8, background: pos > 1 ? "#ccc" : "#1a50a0", color: pos > 1 ? "#888" : "#fff", border: "none", fontSize: 14, fontWeight: 600, cursor: pos > 1 ? "not-allowed" : "pointer", transition: "all 0.3s" }}>
        {pos > 1 ? `Waiting in queue… (position ${pos})` : "Proceed to ID verification →"}
      </button>
    </div>
  );
}

function IDStep({ onNext }) {
  const [form, setForm] = useState({ name: "", voterId: "", dob: "", constituency: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.voterId.trim()) e.voterId = "Voter ID is required";
    if (!form.dob) e.dob = "Date of birth required";
    if (!form.constituency) e.constituency = "Select constituency";
    setErrors(e);
    if (Object.keys(e).length === 0) onNext(form);
  };

  const inp = { width: "100%", padding: "9px 12px", borderRadius: 6, border: "1px solid #ccc", fontSize: 13, background: "#fff", color: "#222", outline: "none", boxSizing: "border-box" };

  return (
    <div>
      <div style={{ background: "#f0f4ff", border: "1px solid #c0d0f0", borderRadius: 10, padding: "12px 16px", marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#2a3a5c", color: "#c8d8f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>OC</div>
          <div style={{ fontSize: 12, color: "#2a3a5c", lineHeight: 1.6 }}>Please provide your identification details. Your name will be checked against the electoral roll.</div>
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 10, padding: 16, marginBottom: 14 }}>
        {[
          { key: "name", label: "Full name (as on voter card)", type: "text", placeholder: "e.g. Rajan Mathew" },
          { key: "voterId", label: "Voter ID number (EPIC)", type: "text", placeholder: "e.g. KLA1234567" },
          { key: "dob", label: "Date of birth", type: "date", placeholder: "" },
        ].map(f => (
          <div key={f.key} style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 11, color: "#666", display: "block", marginBottom: 4, fontWeight: 600 }}>{f.label}</label>
            <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} style={{ ...inp, borderColor: errors[f.key] ? "#cc2020" : "#ccc" }} />
            {errors[f.key] && <div style={{ fontSize: 11, color: "#cc2020", marginTop: 3 }}>{errors[f.key]}</div>}
          </div>
        ))}
        <div style={{ marginBottom: 4 }}>
          <label style={{ fontSize: 11, color: "#666", display: "block", marginBottom: 4, fontWeight: 600 }}>Constituency</label>
          <select value={form.constituency} onChange={e => setForm({ ...form, constituency: e.target.value })} style={{ ...inp, borderColor: errors.constituency ? "#cc2020" : "#ccc" }}>
            <option value="">Select your constituency</option>
            {["Kottayam", "Changanacherry", "Pala", "Ettumanoor", "Vaikom"].map(c => <option key={c}>{c}</option>)}
          </select>
          {errors.constituency && <div style={{ fontSize: 11, color: "#cc2020", marginTop: 3 }}>{errors.constituency}</div>}
        </div>
      </div>

      <button onClick={validate} style={{ width: "100%", padding: 12, borderRadius: 8, background: "#1a50a0", color: "#fff", border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
        Submit for verification →
      </button>
    </div>
  );
}

function VerifyStep({ voter, onNext }) {
  const [checking, setChecking] = useState(true);
  const [checks, setChecks] = useState([]);
  const checkList = ["Name found in electoral roll", "Voter ID number matches", "Not voted previously today", "Constituency verified", "Eligible voter confirmed"];

  useEffect(() => {
    checkList.forEach((_, i) => {
      setTimeout(() => {
        setChecks(c => [...c, i]);
        if (i === checkList.length - 1) setTimeout(() => setChecking(false), 400);
      }, (i + 1) * 600);
    });
  }, []);

  return (
    <div>
      <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 10, overflow: "hidden", marginBottom: 14 }}>
        <div style={{ background: "#2a3a5c", padding: "8px 14px", fontSize: 11, color: "#c8d8f0", fontWeight: 600, letterSpacing: 1 }}>VOTER ID CARD — ELECTION COMMISSION OF INDIA</div>
        <div style={{ padding: "12px 14px" }}>
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div style={{ width: 52, height: 64, background: "#e8f0ff", border: "1px solid #c0d0f0", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="28" height="36" viewBox="0 0 28 36"><circle cx="14" cy="10" r="8" fill="#2a3a5c" /><path d="M2 36 Q14 26 26 36" fill="#2a3a5c" /></svg>
            </div>
            <div style={{ flex: 1 }}>
              {[["Name", voter.name], ["Voter ID", voter.voterId.toUpperCase()], ["DOB", voter.dob], ["Constituency", voter.constituency], ["Serial No.", Math.floor(Math.random() * 90000 + 10000)]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", gap: 8, marginBottom: 4, fontSize: 12 }}>
                  <span style={{ color: "#888", minWidth: 80 }}>{k}</span>
                  <span style={{ color: "#1a1a2e", fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 10, padding: 14, marginBottom: 14 }}>
        <div style={{ fontSize: 11, color: "#666", fontWeight: 600, marginBottom: 10, letterSpacing: 0.5 }}>VERIFICATION CHECKS</div>
        {checkList.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: i < checkList.length - 1 ? "1px solid #f0f0f0" : "none" }}>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: checks.includes(i) ? "#e8f5ee" : "#f5f5f5", border: `1.5px solid ${checks.includes(i) ? "#1a6b3c" : "#ddd"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#1a6b3c", transition: "all 0.3s", flexShrink: 0 }}>
              {checks.includes(i) ? "✓" : ""}
            </div>
            <div style={{ fontSize: 12, color: checks.includes(i) ? "#1a3a2e" : "#bbb", transition: "color 0.3s" }}>{c}</div>
          </div>
        ))}
      </div>

      <button onClick={onNext} disabled={checking} style={{ width: "100%", padding: 12, borderRadius: 8, background: checking ? "#ccc" : "#1a6b3c", color: "#fff", border: "none", fontSize: 14, fontWeight: 600, cursor: checking ? "not-allowed" : "pointer", transition: "all 0.3s" }}>
        {checking ? "Verifying…" : "Sign register & proceed to ink →"}
      </button>
    </div>
  );
}

function InkStep({ onNext }) {
  const [inked, setInked] = useState(false);

  return (
    <div>
      <div style={{ background: "#f0f4ff", border: "1px solid #c0d0f0", borderRadius: 10, padding: "12px 16px", marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#2a3a5c", color: "#c8d8f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>IO</div>
          <div style={{ fontSize: 12, color: "#2a3a5c", lineHeight: 1.6 }}>Please extend your left index finger. I will apply the indelible ink mark as required by the Representation of the People Act.</div>
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 10, padding: 20, marginBottom: 14, textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "flex-end", gap: 5, marginBottom: 20 }}>
          {[{ h: 55, label: "ring" }, { h: 75, label: "middle" }, { h: 80, label: "index" }, { h: 65, label: "little" }].map((f, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div style={{ position: "relative", width: 26, height: f.h, background: "#e8c8a8", border: "1.5px solid #c0a080", borderRadius: "10px 10px 4px 4px" }}>
                {i === 1 && inked && (
                  <div style={{ position: "absolute", bottom: 10, left: 3, width: 18, height: 8, background: "#1a6b3c", borderRadius: 4, animation: "fadeIn 0.4s ease" }} />
                )}
              </div>
              <div style={{ width: 32, height: 14, background: "#d8b890", border: "1.5px solid #b09070", borderRadius: 3 }} />
            </div>
          ))}
        </div>

        {inked ? (
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 13, color: "#1a6b3c", fontWeight: 600, marginBottom: 4 }}>Indelible ink applied!</div>
            <div style={{ fontSize: 11, color: "#666" }}>This mark lasts 2–3 weeks and confirms you have voted.</div>
          </div>
        ) : (
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>Your left index finger — awaiting ink mark</div>
        )}
      </div>

      <button onClick={() => { if (!inked) { setInked(true); } else { onNext(); } }} style={{ width: "100%", padding: 12, borderRadius: 8, background: inked ? "#1a6b3c" : "#1a50a0", color: "#fff", border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "background 0.3s" }}>
        {inked ? "Proceed to voting booth →" : "Apply ink mark"}
      </button>
    </div>
  );
}

function EVMStep({ onVote }) {
  const [selected, setSelected] = useState(null);
  const [btnLit, setBtnLit] = useState(null);
  const [beep, setBeep] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [screenText, setScreenText] = useState("READY TO VOTE");
  const [error, setError] = useState(false);

  const doBlink = (idx) => {
    setBeep(true);
    setTimeout(() => setBeep(false), 300);
    setBtnLit(idx);
    setTimeout(() => setBtnLit(null), 300);
  };

  const select = (idx) => {
    setSelected(idx);
    setError(false);
    setScreenText(CANDIDATES[idx].name.toUpperCase());
    doBlink(idx);
  };

  const clear = () => {
    setSelected(null);
    setScreenText("READY TO VOTE");
    setError(false);
  };

  const tryVote = () => {
    if (selected === null) { setError(true); setScreenText("SELECT CANDIDATE"); setTimeout(() => { setError(false); setScreenText("READY TO VOTE"); }, 1800); return; }
    setConfirm(true);
  };

  return (
    <div>
      <div style={{ background: "#d8d4c4", border: "2.5px solid #a09888", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ background: "#2a3a5c", padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#f0e68c", border: "2px solid #8b7355", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#2a3a5c", border: "2px solid #f0e68c" }} />
          </div>
          <div style={{ color: "#c8d8f0", fontSize: 10, fontWeight: 700, letterSpacing: 1, textAlign: "center" }}>ELECTION COMMISSION OF INDIA<br /><span style={{ fontSize: 9, opacity: 0.7 }}>Electronic Voting Machine</span></div>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: beep ? "#ff4444" : "#440000", border: "2px solid #660000", transition: "background 0.2s" }} />
        </div>

        <div style={{ background: "#111", margin: 10, borderRadius: 6, padding: "8px 12px", border: "2px solid #333" }}>
          <div style={{ color: error ? "#ff4444" : "#00ff88", fontFamily: "monospace", fontSize: 12, textAlign: "center", letterSpacing: 1 }}>{screenText}</div>
          <div style={{ color: "#00aa44", fontFamily: "monospace", fontSize: 9, textAlign: "center", marginTop: 3 }}>Kottayam · Constituency 99 · 2026 General Election</div>
        </div>

        <div style={{ background: "#1a50a0", color: "#c8d8f0", fontSize: 9, fontWeight: 700, padding: "4px 14px", letterSpacing: 2 }}>BALLOT UNIT — SELECT ONE CANDIDATE</div>

        <div style={{ padding: "8px 10px", background: "#ccc8b8" }}>
          {CANDIDATES.map((c, i) => (
            <div key={i} onClick={() => select(i)} style={{ display: "flex", alignItems: "center", border: `1.5px solid ${selected === i ? c.color : "#a09888"}`, background: selected === i ? c.bg : "#f0ece0", marginBottom: 6, borderRadius: 4, cursor: "pointer", overflow: "hidden", transition: "all 0.2s" }}>
              <div style={{ background: "#2a3a5c", color: "#c8d8f0", fontSize: 13, fontWeight: 700, width: 28, minWidth: 28, textAlign: "center", padding: "10px 0", alignSelf: "stretch", display: "flex", alignItems: "center", justifyContent: "center" }}>{c.serial}</div>
              <div style={{ width: 50, minWidth: 50, padding: 6, display: "flex", alignItems: "center", justifyContent: "center", borderLeft: "1px solid #a09888", borderRight: "1px solid #a09888", background: "#fff8e8" }}>
                <div style={{ width: 36, height: 36, borderRadius: 4, border: "1px solid #ddd", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Symbol type={c.symbol} size={28} />
                </div>
              </div>
              <div style={{ flex: 1, padding: "7px 10px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#1a1a2e" }}>{c.name}</div>
                <div style={{ fontSize: 10, color: "#555544", marginTop: 1 }}>{c.party}</div>
              </div>
              <div style={{ width: 42, minWidth: 42, display: "flex", alignItems: "center", justifyContent: "center", padding: 4, borderLeft: "1px solid #a09888" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: btnLit === i ? "#00bb44" : selected === i ? "#00880a" : "#1a3a8a", border: `2px solid ${selected === i ? "#005500" : "#0a2a6a"}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: selected === i ? "#fff" : "#4a8aff" }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "#bbb8a8", borderTop: "2px solid #a09888", padding: "10px 14px", display: "flex", gap: 10, alignItems: "center", justifyContent: "center" }}>
          <button onClick={clear} style={{ padding: "8px 20px", borderRadius: 4, background: "#e8c840", border: "2px solid #c0a000", color: "#3a2a00", fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5 }}>CLEAR</button>
          <button onClick={tryVote} style={{ padding: "10px 32px", borderRadius: 4, background: "#cc2020", border: "2px solid #881010", color: "#fff8f0", fontSize: 14, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5 }}>VOTE</button>
        </div>
      </div>

      {confirm && (
        <div style={{ marginTop: 12, background: "#fff", border: "2px solid #2a3a5c", borderRadius: 10, padding: 20, textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "#888", letterSpacing: 1, marginBottom: 6 }}>CONFIRM YOUR VOTE</div>
          <div style={{ fontSize: 14, color: "#333", marginBottom: 6 }}>You are voting for:</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e", marginBottom: 2 }}>{selected !== null ? CANDIDATES[selected].name : ""}</div>
          <div style={{ fontSize: 12, color: "#666", marginBottom: 6 }}>{selected !== null ? CANDIDATES[selected].party : ""}</div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#e8f5ee", border: "1px solid #a0d0b0", borderRadius: 20, padding: "3px 10px", marginBottom: 14 }}>
            <Symbol type={selected !== null ? CANDIDATES[selected].symbol : "nota"} size={16} />
          </div>
          <div style={{ fontSize: 11, color: "#aa6600", marginBottom: 14 }}>Once confirmed, this vote cannot be changed.</div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setConfirm(false)} style={{ flex: 1, padding: 10, borderRadius: 6, background: "#f5f5f5", border: "1.5px solid #ccc", color: "#333", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
            <button onClick={() => onVote(selected)} style={{ flex: 1, padding: 10, borderRadius: 6, background: "#1a6b3c", border: "1.5px solid #0a4a2a", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Confirm vote</button>
          </div>
        </div>
      )}
    </div>
  );
}

function DoneStep({ voter, votedIdx, onRestart }) {
  const c = CANDIDATES[votedIdx];
  const time = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const serial = "KTM99-" + Math.floor(Math.random() * 90000 + 10000);

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#e8f5ee", border: "3px solid #1a6b3c", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: 28, color: "#1a6b3c" }}>✓</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e", marginBottom: 4 }}>Vote recorded successfully</div>
        <div style={{ fontSize: 12, color: "#666" }}>Thank you for participating in democracy</div>
      </div>

      <div style={{ background: "#fffbe8", border: "1px dashed #c0a050", borderRadius: 8, padding: 14, marginBottom: 14 }}>
        <div style={{ fontSize: 10, color: "#887744", fontWeight: 700, letterSpacing: 1, textAlign: "center", marginBottom: 10 }}>VVPAT SLIP — VOTER VERIFIED PAPER AUDIT TRAIL</div>
        {[["Voter", voter.name], ["Constituency", voter.constituency], ["Voted for", c.name], ["Party", c.party], ["Time", time], ["Serial no.", serial]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "5px 0", borderBottom: "1px solid #e8e0c0" }}>
            <span style={{ color: "#888" }}>{k}</span>
            <span style={{ fontWeight: 600, color: "#1a1a2e" }}>{v}</span>
          </div>
        ))}
        <div style={{ fontSize: 9, color: "#999", marginTop: 8, textAlign: "center", lineHeight: 1.5 }}>This VVPAT slip is for visual verification only. It is retained inside the machine and destroyed after counting.</div>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 12, marginBottom: 14 }}>
        {["Ink mark applied to left index finger", "Vote registered in EVM", "Electoral roll marked as voted", "VVPAT record generated"].map((t, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", borderBottom: i < 3 ? "1px solid #f0f0f0" : "none", fontSize: 12, color: "#333" }}>
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#e8f5ee", border: "1.5px solid #1a6b3c", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#1a6b3c", flexShrink: 0 }}>✓</div>
            {t}
          </div>
        ))}
      </div>

      <button onClick={onRestart} style={{ width: "100%", padding: 12, borderRadius: 8, background: "#2a3a5c", color: "#c8d8f0", border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer", marginBottom: 8 }}>
        Restart simulation
      </button>
    </div>
  );
}

export default function ElectionSimulation() {
  const [step, setStep] = useState(0);
  const [voter, setVoter] = useState(null);
  const [votedIdx, setVotedIdx] = useState(null);

  const reset = () => { setStep(0); setVoter(null); setVotedIdx(null); };

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "1.5rem 1rem", fontFamily: "'Georgia', serif" }}>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#2a3a5c", color: "#c8d8f0", padding: "8px 18px", borderRadius: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#f0e68c", border: "2px solid #8b7355", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#2a3a5c", border: "1.5px solid #f0e68c" }} />
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 0.5 }}>Election Commission of India</div>
        </div>
        <div style={{ fontSize: 11, color: "#888", marginTop: 6 }}>Voter simulation — Kottayam Assembly Constituency 2026</div>
      </div>

      <ProgressBar current={step} />

      {step === 0 && <QueueStep onNext={() => setStep(1)} />}
      {step === 1 && <IDStep onNext={f => { setVoter(f); setStep(2); }} />}
      {step === 2 && <VerifyStep voter={voter} onNext={() => setStep(3)} />}
      {step === 3 && <InkStep onNext={() => setStep(4)} />}
      {step === 4 && <EVMStep onVote={idx => { setVotedIdx(idx); setStep(5); }} />}
      {step === 5 && <DoneStep voter={voter} votedIdx={votedIdx} onRestart={reset} />}
    </div>
  );
}
