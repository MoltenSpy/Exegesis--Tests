(function(){
const css = `
:root {
  color-scheme: dark;
  --exegesis-bg: #101318;
  --exegesis-panel: #191e26;
  --exegesis-panel-raised: #202631;
  --exegesis-border: #303846;
  --exegesis-text: #e8ebf2;
  --exegesis-muted: #a7b0bf;
  --exegesis-accent: #9b8cff;
}
html, body, [data-testid="stAppViewContainer"], .stApp {
  background: var(--exegesis-bg) !important;
  color: var(--exegesis-text) !important;
}
[data-testid="stHeader"] { background: rgba(16,19,24,.92) !important; }
[data-testid="stMain"], [data-testid="stMainBlockContainer"] {
  background: var(--exegesis-bg) !important;
  color: var(--exegesis-text) !important;
}
[data-testid="stMainBlockContainer"] { padding-top: 1.5rem; }
[data-testid="stSidebar"] {
  background: #171b23 !important;
  border-right: 1px solid #2b3240 !important;
}
[data-testid="stSidebar"] * { color: #e7eaf1 !important; }
[data-testid="stSidebar"] [data-testid="stRadio"] label {
  border-radius: 12px; padding: 8px 10px; transition: background .18s ease;
}
[data-testid="stSidebar"] [data-testid="stRadio"] label:hover {
  background: #292d3b !important;
}
h1,h2,h3,h4,h5,h6,
[data-testid="stMarkdownContainer"], [data-testid="stMarkdownContainer"] p,
[data-testid="stMarkdownContainer"] li, label, .stCaption, small {
  color: var(--exegesis-text) !important;
}
[data-testid="stMarkdownContainer"] a { color: #b5a9ff !important; }
[data-testid="stVerticalBlockBorderWrapper"],
[data-testid="stExpander"],
[data-testid="stForm"],
[data-testid="stPopover"] {
  background: var(--exegesis-panel) !important;
  border: 1px solid var(--exegesis-border) !important;
  border-radius: 16px !important;
  color: var(--exegesis-text) !important;
}
[data-testid="stVerticalBlockBorderWrapper"] { padding: 12px; }
[data-testid="stExpander"] summary,
[data-testid="stExpander"] details,
[data-testid="stExpander"] p { color: var(--exegesis-text) !important; }
[data-testid="stTextInput"] input,
[data-testid="stTextArea"] textarea,
[data-testid="stNumberInput"] input,
[data-testid="stDateInput"] input,
[data-testid="stSelectbox"] [role="combobox"],
[data-testid="stMultiSelect"] [role="combobox"],
[data-testid="stChatInput"] textarea {
  color: #f1f3f8 !important;
  background: #202631 !important;
  border: 1px solid #3a4555 !important;
  border-radius: 12px !important;
  caret-color: #c4baff !important;
}
input::placeholder, textarea::placeholder {
  color: #9aa4b3 !important; opacity: 1 !important;
}
[data-testid="stSelectbox"] [role="combobox"] *,
[data-testid="stMultiSelect"] [role="combobox"] * { color: #f1f3f8 !important; }
[data-baseweb="popover"], [data-baseweb="menu"],
[data-baseweb="select"] [role="listbox"] {
  background: #202631 !important; color: #f1f3f8 !important;
}
[role="option"] { color: #f1f3f8 !important; }
.stButton > button, [data-testid="stDownloadButton"] button,
[data-testid="stFormSubmitButton"] button {
  color: #fff !important;
  background: #6658c8 !important;
  border: 1px solid #8174e4 !important;
  border-radius: 12px !important;
  font-weight: 650;
}
.stButton > button:hover, [data-testid="stDownloadButton"] button:hover,
[data-testid="stFormSubmitButton"] button:hover {
  background: #796be0 !important; border-color: #a69cff !important;
}
[data-testid="stChatInput"] {
  background: #202631 !important; border: 1px solid #3a4555 !important;
  border-radius: 18px !important; box-shadow: 0 6px 22px rgba(0,0,0,.2);
}
[data-testid="stChatMessage"] {
  background: #191e26 !important; border: 1px solid #2d3542 !important;
  border-radius: 18px !important; padding: 12px 15px; margin-bottom: 10px;
}
[data-testid="stChatMessage"] * { color: var(--exegesis-text) !important; }
[data-testid="stAlert"] { border-radius: 14px; }
[data-testid="stMetric"] {
  background: var(--exegesis-panel) !important; padding: 14px;
  border: 1px solid var(--exegesis-border); border-radius: 14px;
}
[data-testid="stMetric"] * { color: var(--exegesis-text) !important; }
hr { border-color: #303846 !important; }
.exegesis-hero {
  border-radius: 22px; padding: 25px 30px; margin: 8px 0 20px;
  color: #fff !important;
  background: radial-gradient(circle at 78% 20%,rgba(255,255,255,.14),transparent 22%),
              linear-gradient(115deg,#25243b 0%,#3d3a68 52%,#565080 100%);
  border: 1px solid #575273; box-shadow: 0 12px 28px rgba(0,0,0,.2);
  min-height: 138px; display: flex; flex-direction: column; justify-content: center;
}
.exegesis-hero * { color: #fff !important; }
.exegesis-hero-kicker { font-size: 11px; font-weight: 800; letter-spacing: .18em; opacity: .8; }
.exegesis-hero-title { font-size: clamp(23px,3vw,34px); font-weight: 800; line-height: 1.2; margin-top: 7px; }
.exegesis-hero-subtitle { font-size: 15px; opacity: .9; margin-top: 7px; }
@media(max-width:700px) {
  [data-testid="stMainBlockContainer"] { padding: 1rem .8rem 2rem; }
  .exegesis-hero { padding: 20px; border-radius: 17px; }
}
@media(prefers-reduced-motion:reduce) {
  *,*::before,*::after { transition: none !important; }
}
`;
function install(){
  try {
    const d = window.parent && window.parent.document;
    if (!d) return;
    let s = d.getElementById("exegesis-ui-theme");
    if (!s) { s = d.createElement("style"); s.id = "exegesis-ui-theme"; d.head.appendChild(s); }
    s.textContent = css;
  } catch(e) {}
}
install();
setTimeout(install, 250);
setTimeout(install, 900);
})();