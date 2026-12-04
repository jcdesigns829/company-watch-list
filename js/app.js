/* BEHAVIOR ONLY. Rendering, filters, tabs, theme toggle. */
document.getElementById("stamp").textContent="Last checked "+CHECKED+" · your application history is from your docket";
const LABEL={hiring:"Hiring now",watch:"Hiring, not a fit yet",evergreen:"Evergreen",rolling:"Rolling postings",check:"Needs check",none:"Not hiring"};
const ORDER={hiring:0,evergreen:1,rolling:2,watch:3,check:4,none:5};
let tab="nyc",filter="all",tfilter="all",q="",done={};
try{done=JSON.parse(localStorage.getItem("cwl-done")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("cwl-done",JSON.stringify(done))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function render(){
 const v=document.getElementById("view");
 const data=tab==="nyc"?NYC:LOCAL;
 const types=[...new Set(data.map(r=>r.type))];
 let rows=data.slice().sort((a,b)=>(b.act-a.act)||ORDER[a.s]-ORDER[b.s]||a.co.localeCompare(b.co));
 const base=rows.filter(r=>tfilter==="all"||r.type===tfilter);
 const count=k=>base.filter(r=>k==="all"||r.s===k).length;
 const keys=["all","hiring","evergreen","rolling","watch","check","none"];
 const tiles=keys.map(k=>`<button class="tile ${filter===k?"on":""}" data-f="${k}"><b>${count(k)}</b><span>${k==="all"?"All companies":LABEL[k]}</span></button>`).join("");
 const list=base.filter(r=>(filter==="all"||r.s===filter)&&(!q||(r.co+" "+r.role+" "+r.app).toLowerCase().includes(q)));
 const body=list.map(r=>{
  const links=r.links.map(l=>`<a class="go" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join("");
  const srch=r.careers.includes("google.com/search");
  return `<tr class="${done[r.co]?"done":""}"><td><div class="co">${esc(r.co)}</div><div class="small">${esc(r.type)}</div>${r.act?'<span class="pill check">Needs you</span>':""}</td>
  <td><span class="pill ${r.s}">${LABEL[r.s]}</span></td>
  <td>${esc(r.role)}<div class="small mono">${esc(r.seen)}</div>${r.note?`<div class="small">${esc(r.note)}</div>`:""}</td>
  <td class="small">${esc(r.app)}</td>
  <td>${links}<a class="go alt" href="${esc(r.careers)}" target="_blank" rel="noopener">${srch?"Search for openings":"Careers page"}</a></td>
  <td><label class="small"><input type="checkbox" data-d="${esc(r.co)}" ${done[r.co]?"checked":""}> Applied to new listing</label></td></tr>`}).join("");
 const intro=tab==="nyc"?"NYC creative, advertising and staffing agencies you applied to.":"Westchester and Connecticut employers you applied to. Hiring status is mostly unchecked here, so treat the search links as the starting point.";
 v.innerHTML=`<div class="tiles">${tiles}</div>
 <div class="bar"><input type="search" id="q" placeholder="Search companies, roles or your history" value="${esc(q)}">
 <select id="t"><option value="all">All types</option>${types.map(t=>`<option ${tfilter===t?"selected":""}>${esc(t)}</option>`).join("")}</select></div>
 <div class="note">${intro} Snapshot from ${CHECKED}. Open the link and confirm a role is still live before you apply. Early applicants get seen first.</div>
 ${list.length?`<table><thead><tr><th>Company</th><th>Status</th><th>Open design role</th><th>Your applications</th><th>Where to apply</th><th>You</th></tr></thead><tbody>${body}</tbody></table>`:'<div class="empty">No companies match.</div>'}`;
 v.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filter=b.dataset.f;render()});
 document.getElementById("t").onchange=e=>{tfilter=e.target.value;render()};
 const qi=document.getElementById("q");qi.oninput=e=>{q=e.target.value.toLowerCase();const p=qi.selectionStart;render();const n=document.getElementById("q");n.focus();n.setSelectionRange(p,p)};
 v.querySelectorAll("[data-d]").forEach(c=>c.onchange=()=>{done[c.dataset.d]=c.checked;save();render()});
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===b));render()});
document.getElementById("theme").onclick=()=>{const d=document.documentElement;const dark=d.dataset.theme==="dark"||(!d.dataset.theme&&matchMedia("(prefers-color-scheme:dark)").matches);d.dataset.theme=dark?"light":"dark"};
render();
