(function(){
const css = `
:root {
  color-scheme: dark;
  --ex-bg: #0f1117;
  --ex-panel: #191d27;
  --ex-panel-2: #202535;
  --ex-border: #30384a;
  --ex-text: #edf0f7;
  --ex-muted: #a5adbd;
  --ex-accent: #9a8cff;
}
html, body, .stApp, [data-testid="stAppViewContainer"], [data-testid="stMain"], [data-testid="stMainBlockContainer"] {
  background: var(--ex-bg) !important;
  color: var(--ex-text) !important;
}
[data-testid="stHeader"] { background: rgba(15,17,23,.96) !important; }
[data-testid="stMainBlockContainer"] {
  max-width: 1180px; padding-top: 2rem; padding-bottom: 8rem;
}
[data-testid="stSidebar"] {
  min-width: 285px !important; max-width: 285px !important;
  background: linear-gradient(180deg,#201b3a 0%,#19172b 55%,#151923 100%) !important;
  border-right: 1px solid #39334f !important;
}
[data-testid="stSidebar"] > div:first-child { background: transparent !important; }
[data-testid="stSidebar"] * { color: #eeeaff !important; }
.exegesis-sidebar-brand {
  display:flex; align-items:center; gap:11px; padding:10px 8px 5px;
  color:#fff; font-size:17px; font-weight:750; letter-spacing:.09em;
}
.exegesis-brand-mark {
  width:34px; height:34px; display:grid; place-items:center;
  border-radius:11px; background:linear-gradient(140deg,#8b79f2,#5745b6);
  color:#fff; font-size:21px; box-shadow:0 5px 16px rgba(0,0,0,.25);
}
[data-testid="stSidebar"] [data-testid="stRadio"] > label {
  color:#aaa4c7 !important; font-size:11px !important;
  font-weight:800 !important; letter-spacing:.12em !important;
  margin:12px 0 8px;
}
[data-testid="stSidebar"] [data-testid="stRadio"] div[role="radiogroup"] { gap:7px; }
[data-testid="stSidebar"] [data-testid="stRadio"] div[role="radiogroup"] label {
  padding:10px 12px; border-radius:12px; border:1px solid transparent;
  background:rgba(255,255,255,.035); transition:all .18s ease;
}
[data-testid="stSidebar"] [data-testid="stRadio"] div[role="radiogroup"] label:hover {
  background:rgba(151,132,255,.15); border-color:rgba(177,164,255,.2);
}
[data-testid="stSidebar"] [data-testid="stRadio"] div[role="radiogroup"] label:has(input:checked) {
  background:linear-gradient(100deg,rgba(126,105,229,.34),rgba(126,105,229,.12));
  border-color:rgba(174,160,255,.36);
}
[data-testid="stSidebar"] hr { border-color:rgba(255,255,255,.12) !important; }
h1,h2,h3,h4,h5,h6,
[data-testid="stMarkdownContainer"], [data-testid="stMarkdownContainer"] p,
[data-testid="stMarkdownContainer"] li, label, .stCaption, small {
  color:var(--ex-text) !important;
}
[data-testid="stMarkdownContainer"] a { color:#b8adff !important; }
[data-testid="stVerticalBlockBorderWrapper"], [data-testid="stExpander"],
[data-testid="stForm"], [data-testid="stPopover"] {
  background:var(--ex-panel) !important; border:1px solid var(--ex-border) !important;
  border-radius:17px !important; color:var(--ex-text) !important;
}
[data-testid="stVerticalBlockBorderWrapper"] { padding:13px 15px; }
[data-testid="stExpander"] summary, [data-testid="stExpander"] p {
  color:var(--ex-text) !important;
}
[data-testid="stTextInput"] input, [data-testid="stTextArea"] textarea,
[data-testid="stNumberInput"] input, [data-testid="stDateInput"] input,
[data-testid="stSelectbox"] [role="combobox"],
[data-testid="stMultiSelect"] [role="combobox"],
[data-testid="stChatInput"] textarea {
  color:#f3f4fa !important; background:#202634 !important;
  border:1px solid #3a4356 !important; border-radius:12px !important;
  caret-color:#c7bcff !important;
}
input::placeholder, textarea::placeholder { color:#9ca6b8 !important; opacity:1 !important; }
[data-baseweb="popover"], [data-baseweb="menu"], [role="listbox"] {
  background:#202634 !important; color:#f3f4fa !important;
}
[role="option"] { color:#f3f4fa !important; }
.stButton>button, [data-testid="stDownloadButton"] button,
[data-testid="stFormSubmitButton"] button {
  color:#fff !important; background:#6558c8 !important;
  border:1px solid #8377e5 !important; border-radius:12px !important;
  font-weight:650; min-height:40px;
}
.stButton>button:hover, [data-testid="stDownloadButton"] button:hover,
[data-testid="stFormSubmitButton"] button:hover {
  background:#796ce0 !important; border-color:#a69cff !important;
}
.exegesis-hero {
  border-radius:22px; padding:28px 30px; margin:8px 0 22px;
  color:#fff !important;
  background:radial-gradient(circle at 80% 18%,rgba(255,255,255,.16),transparent 24%),
             linear-gradient(115deg,#28233f 0%,#49416e 52%,#655b91 100%);
  border:1px solid #5a5279; box-shadow:0 12px 28px rgba(0,0,0,.2);
  min-height:132px; display:flex; flex-direction:column; justify-content:center;
}
.exegesis-hero * { color:#fff !important; }
.exegesis-hero-kicker { font-size:11px; font-weight:800; letter-spacing:.18em; opacity:.8; }
.exegesis-hero-title { font-size:clamp(23px,3vw,32px); font-weight:800; line-height:1.2; margin-top:7px; }
.exegesis-hero-subtitle { font-size:15px; opacity:.9; margin-top:7px; }
[data-testid="stChatMessage"] {
  background:#191e28 !important; border:1px solid #303849 !important;
  border-radius:18px !important; padding:13px 16px; margin-bottom:12px;
}
[data-testid="stChatMessage"] * { color:var(--ex-text) !important; }
/* Compact, bottom-docked ChatGPT-style composer. */
[data-testid="stBottom"] {
  position:fixed !important; bottom:0 !important; left:0 !important; right:0 !important;
  z-index:1000 !important; padding:8px 0 10px !important;
  background:linear-gradient(180deg,rgba(15,17,23,0),rgba(15,17,23,.94) 24%,#0f1117 100%) !important;
  backdrop-filter:blur(12px);
}
[data-testid="stChatInput"] {
  width:min(100% - 32px, 820px) !important;
  margin:0 auto 2px !important; padding:5px 7px !important;
  background:linear-gradient(135deg,rgba(40,43,61,.99),rgba(24,28,40,.99)) !important;
  border:1px solid rgba(151,137,232,.42) !important; border-radius:21px !important;
  box-shadow:0 8px 25px rgba(0,0,0,.28),0 0 0 1px rgba(255,255,255,.025) inset !important;
  transition:border-color .2s ease,box-shadow .2s ease !important;
}
[data-testid="stChatInput"]:hover { border-color:rgba(174,160,255,.72) !important; }
[data-testid="stChatInput"]:focus-within {
  border-color:#a396ff !important;
  box-shadow:0 0 0 3px rgba(151,132,255,.15),0 10px 28px rgba(0,0,0,.32) !important;
}
[data-testid="stChatInput"] > div {
  background:transparent !important; border:0 !important; box-shadow:none !important;
  align-items:center !important;
}
[data-testid="stChatInput"] textarea {
  min-height:38px !important; max-height:120px !important;
  padding:9px 12px !important; margin:0 !important; background:transparent !important;
  border:0 !important; color:#f6f4ff !important; font-size:14px !important;
  line-height:1.4 !important; box-shadow:none !important; resize:none !important;
}
[data-testid="stChatInput"] textarea::placeholder { color:#a9a6bd !important; opacity:1 !important; }
[data-testid="stChatInput"] textarea:focus { border:0 !important; box-shadow:none !important; outline:none !important; }
[data-testid="stChatInput"] button {
  min-width:34px !important; min-height:34px !important; width:34px !important; height:34px !important;
  margin:0 2px !important; border-radius:12px !important;
  background:linear-gradient(145deg,#9385ff,#6252c8) !important;
  border:1px solid rgba(205,197,255,.48) !important; color:#fff !important;
  box-shadow:0 4px 12px rgba(91,76,190,.30) !important;
  transition:transform .16s ease,filter .16s ease !important;
}
[data-testid="stChatInput"] button:hover { transform:translateY(-1px); filter:brightness(1.12); }
[data-testid="stChatInput"] button:disabled { opacity:.55 !important; filter:saturate(.6); }
[data-testid="stMetric"] {
  background:var(--ex-panel) !important; border:1px solid var(--ex-border);
  border-radius:14px; padding:14px;
}
[data-testid="stMetric"] * { color:var(--ex-text) !important; }
[data-testid="stAlert"] { border-radius:14px; }
hr { border-color:#30384a !important; }
@media(max-width:700px) {
  [data-testid="stSidebar"] { min-width:225px !important; max-width:225px !important; }
  [data-testid="stMainBlockContainer"] {
    width:100% !important; max-width:100% !important;
    padding: .85rem .7rem 5rem !important;
  }
  [data-testid="stMainBlockContainer"] h1 { font-size:1.55rem !important; line-height:1.18 !important; }
  [data-testid="stMainBlockContainer"] h2 { font-size:1.28rem !important; }
  [data-testid="stMainBlockContainer"] h3 { font-size:1.08rem !important; }
  [data-testid="stMainBlockContainer"] p,
  [data-testid="stMainBlockContainer"] li { font-size:.92rem !important; }
  .exegesis-hero {
    min-height:0; padding:17px 18px; margin:5px 0 15px;
    border-radius:16px;
  }
  .exegesis-hero-title { font-size:clamp(19px,5.3vw,25px); }
  .exegesis-hero-subtitle { font-size:13px; }
  [data-testid="stVerticalBlockBorderWrapper"] { padding:10px 11px; border-radius:14px !important; }
  [data-testid="stBottom"] {
    bottom:0 !important; padding:5px 0 calc(5px + env(safe-area-inset-bottom)) !important;
  }
  [data-testid="stChatInput"] {
    width:calc(100% - 20px) !important; margin:0 auto !important;
    padding:3px 5px !important; border-radius:17px !important;
  }
  [data-testid="stChatInput"] textarea {
    min-height:34px !important; max-height:88px !important;
    padding:7px 8px !important; font-size:13px !important;
  }
  [data-testid="stChatInput"] button {
    width:30px !important; height:30px !important; min-width:30px !important;
    min-height:30px !important; border-radius:10px !important;
  }
  [data-testid="stChatMessage"] { padding:10px 11px !important; border-radius:14px !important; }
  [data-testid="stSidebar"] [data-testid="stRadio"] div[role="radiogroup"] label {
    padding:8px 9px; font-size:13px !important;
  }
  .exegesis-sticky-disclaimer {
    min-height:23px !important; padding:4px 8px !important;
    font-size:10px !important; line-height:1.15 !important;
  }

}
@media(max-width:390px) {
  [data-testid="stSidebar"] { min-width:210px !important; max-width:210px !important; }
  [data-testid="stMainBlockContainer"] { padding-left:.55rem !important; padding-right:.55rem !important; }
  .exegesis-hero { padding:14px 15px; }
  [data-testid="stChatInput"] textarea { font-size:13px !important; }
}
@media(prefers-reduced-motion:reduce) { *,*::before,*::after { transition:none !important; } }
`;
function install(){
  try {
    const d=window.parent&&window.parent.document;
    if(!d)return;
    let s=d.getElementById("exegesis-ui-theme");
    if(!s){s=d.createElement("style");s.id="exegesis-ui-theme";d.head.appendChild(s);}
    s.textContent=css;
  }catch(e){}
}
install(); setTimeout(install,250); setTimeout(install,900);
})();