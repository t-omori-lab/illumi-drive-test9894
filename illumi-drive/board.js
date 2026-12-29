const{courses:R,clock:P}=window.driveConfig;function o(a,c,n){const i=document.createElement(a);return c!=null&&(i.textContent=c),n&&(i.className=n),i}function T(a,c,n){const i=o("button",a,n);return i.type="button",i.onclick=c,i}async function N(a,c,n){const i=await fetch("/trial/standings/"+a.id+"?"+new URLSearchParams(c),{signal:AbortSignal.timeout(9e3),cache:"no-store",redirect:"error",...n?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}:{}});if(!i.ok)throw Error("ranking unavailable");return i.json()}function B(a,c){const n=["今週","全期間"].map((i,d)=>{const m=d?"all":"week",h=T(i,()=>c(m));return h.dataset.period=m,h.append(o("small")),a.append(h),h});return(i,d)=>n.forEach(m=>{m.setAttribute("aria-pressed",String(i===m.dataset.period)),m.lastChild.textContent=d?" "+d[m.dataset.period]+"件":""})}function D(a,c,n){const i=o("li",null,a?.id&&a.id===n?.id?"marked":""),d=o("span",a?.name||"—");if(a){const m=a.at?new Date(a.at+324e5).toISOString().slice(0,16).replace("T"," "):"未登録";d.append(o("small",m))}return i.append(o("span",c+1+"位"),d,o("b",a?P(a.ms):"—")),i}export function show(a,c,n){const i=a.closest("dialog"),d=a.ownerDocument;if(!d.getElementById("ranking-style")){const r=o("style");r.id="ranking-style",r.textContent=`#panel[data-ranking]{
 width:min(700px,94vw);max-height:93dvh;padding:0 clamp(12px,3vw,26px) 10px;
 border:1px solid #4b5970;border-radius:0;border-top:2px solid var(--rank-tone,#fff);
 background:linear-gradient(135deg,#141f34,#060a14 72%);overflow:auto;
}
#panel[data-ranking] .bar{background:#121b2c;margin-bottom:5px;border-color:#35435a}
#panel[data-ranking] .bar h2{margin:0;font:italic 900 21px/1 Arial,sans-serif;letter-spacing:.08em}
#panel[data-ranking] #close{min-height:44px}
#panel[data-ranking] .records{display:grid;gap:5px}
.records .rank-course{
 display:flex;align-items:center;height:clamp(40px,10dvh,92px);padding:0 13px;
 background:linear-gradient(90deg,#091121db 10%,#09112122),var(--rank-cover) center 56% / cover;
 border-left:3px solid var(--rank-tone);
}
.rank-course img{width:min(54%,245px);height:76%;object-fit:contain;object-position:left center}
.records .periods,.records .pager{display:grid;gap:6px;grid-auto-flow:column;grid-auto-columns:1fr}
.records .periods{grid-template-columns:1.35fr 1fr 1fr}
.records :is(select,button){width:100%;min-width:0;min-height:44px;border-radius:0;font-weight:750;font-size:12px}
.records button{color:#f1f5ff;background:#19273d;border-bottom:2px solid #465571;
 clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);padding:4px 8px}
.records select{color:#fff;background:#10192b;border-color:#596681}
.records button[aria-pressed=true],.records button:hover:not(:disabled){color:var(--rank-tone);border-color:var(--rank-tone);background:#223047}
.records :focus-visible{outline:2px solid white;outline-offset:-4px}
.records button:disabled{opacity:.54}
.records small{font-size:11px;color:#c2cee0}
.records .periods small,.records li small{display:block}
.records .rank-columns,.records li{display:grid;grid-template-columns:minmax(3.9em,.35fr) 1fr minmax(6.6em,.55fr);gap:7px;text-align:left}
.records .rank-columns{font-size:11px;color:#c2cee0;padding:3px 8px;border-bottom:1px solid #465571}
.records ol{max-height:clamp(58px,calc(90dvh - 220px),470px);overflow:auto;margin:0;overscroll-behavior:contain}
.records li{min-height:43px;margin:0;padding:3px 8px;border-bottom:1px solid #2d3c55;font-size:clamp(12px,2.2vw,16px)}
.records :is(.rank-columns,li)>:last-child{text-align:right}
.records li b{color:#fff;font-style:italic}
.records li:nth-child(odd){background:#111a2c}
.records li.marked{color:#fff;background:#293449;box-shadow:inset 3px 0 var(--rank-tone)}
.records .marked b{color:var(--rank-tone)}
#panel[data-ranking][open]{display:flex;flex-direction:column;height:min(630px,93dvh);overflow:hidden}
#panel[data-ranking] #inside{display:flex;flex-direction:column;min-height:0;flex:1}
#panel[data-ranking] .records{min-height:0;flex:1;grid-template-rows:auto auto auto auto minmax(0,1fr) auto}
.records ol{min-height:0;max-height:none}
@media(orientation:landscape) and (max-height:350px){
 #panel[data-ranking]{padding-bottom:5px}
 #panel[data-ranking] .bar{margin-bottom:2px}
 #panel[data-ranking] .records{gap:3px}
 .records .rank-course{height:30px}
 .records .periods small{display:inline}
 .records li small{display:inline;margin-left:6px}
 .records li{min-height:34px;gap:4px;grid-template-columns:3.9em 1fr 6.6em}
}
.records .rank-course{position:relative;overflow:hidden}
.records .rank-course:after{content:"";height:2px;background:linear-gradient(90deg,transparent,#ffffff90,var(--rank-tone));position:absolute;inset:auto 0 0 10%}
.records .marked{font-weight:800}
.records .marked b{font-size:1.05em;font-variant-numeric:tabular-nums}
.records .marked span:first-child{color:var(--rank-tone)}
.records .pager button:nth-child(2):not([hidden]){color:#070d19;background:linear-gradient(165deg,#fff 22%,var(--rank-tone) 135%)}
@media(prefers-reduced-motion:no-preference){
 .records .marked{animation:find-line .46s ease-out}
 @keyframes find-line{from{background-color:color-mix(in srgb,var(--rank-tone) 37%,#091226)}}
}
/* On a landscape phone keep three complete rows in view, including the place just ahead. */
@media(orientation:landscape) and (max-height:500px){
 #panel[data-ranking] .bar{position:absolute;left:3vw;right:3vw;top:0;height:44px;background:none;border:none;pointer-events:none}
 #panel[data-ranking] .bar h2{font-size:15px;letter-spacing:.03em;padding-left:8px}
 #panel[data-ranking] #close{pointer-events:auto;background:#080f1dcc}
 #panel[data-ranking] .rank-course{height:44px;justify-content:center;align-items:center}
 #panel[data-ranking] .rank-course img{width:45%;height:66%;object-position:center}
 #panel[data-ranking] .records li{min-height:40px;padding-block:4px;font-size:14px}
 #panel[data-ranking] .records li small{display:inline;margin-left:14px}
 #panel[data-ranking] .rank-columns{padding-block:1px}
 #panel[data-ranking] .records{gap:4px}
}
@media(orientation:landscape) and (max-height:350px){
 #panel[data-ranking] .records li{min-height:34px}
}
`,d.head.append(r)}i.dataset.ranking="";const m=o("div",null,"rank-course"),h=o("img"),S=o("div",null,"rank-columns");for(const r of["順位","登録名・日時","タイム"])S.append(o("span",r));S.setAttribute("aria-hidden","true"),m.append(h);const z=o("div",null,"periods"),w=o("select");w.setAttribute("aria-label","コース");for(const r of R)w.add(new Option(r.name,r.id,!1,r.id===c.id));z.append(w);const v=o("small"),g=o("ol"),C=o("div",null,"pager");v.setAttribute("role","status");const j=B(z,r=>l(r));let b=n?.period||"week",y=0,e;const u=T("上位から見る",()=>l(b)),k=T("今回の記録へ",()=>l(b,"mine")),t=T("さらに表示",()=>l(b,"next"));k.hidden=!n,C.append(u,k,t),w.onchange=()=>l(b),g.tabIndex=0,a.className="records",a.replaceChildren(m,z,v,S,g,C);let p=!1;g.onscroll=()=>{!p&&e?.next!=null&&g.scrollHeight>g.clientHeight&&g.scrollTop+g.clientHeight>=g.scrollHeight-80&&l(b,"next")};async function l(r,s="top"){const q=++y,f=R.find(x=>x.id===w.value);m.style.setProperty("--rank-cover",'url("covers/'+f.picture+'")'),i.style.setProperty("--rank-tone",f.hue),h.src="covers/"+f.word,h.alt=f.name,b=r,p=!0;const O=n&&f.id===c.id,E={period:r};s==="next"&&e?.next!=null?Object.assign(E,{after:e.next,snapshot:e.snapshot}):(e=null,g.replaceChildren(),g.scrollTop=0),s==="mine"&&O&&n.saved&&(E.around=n.id),k.hidden=!O,j(r,e?.counts),t.disabled=!0,v.textContent="ランキングを確認中…";try{const x=await N(f,E);if(q!==y||!a.isConnected)return;e=x,j(r,x.counts),v.textContent=x.entries.length?"登録日時は日本時間。件数は登録された走行数。":"まだ記録がありません。";for(const[A,H]of x.entries.entries())g.append(D(H,x.start+A,O?n:null));if(s==="mine"&&O&&n.saved&&x.focus){const A=x.entries[x.focus-2-x.start];A&&(v.textContent=x.focus-1+"位　"+A.name+"　との差　"+((n.ms-A.ms)/1e3).toFixed(3)+" 秒")}if(s==="mine"){const A=g.querySelector(".marked");if(A){const H=A.getBoundingClientRect(),F=Math.floor((g.clientHeight/H.height-1)/2);g.scrollTop=H.top-g.getBoundingClientRect().top-Math.max(0,F)*H.height}else v.textContent=n.saved?"この期間に今回の記録はありません。":"未登録のタイムです。リザルトから登録できます。"}t.disabled=x.next==null,t.textContent="さらに表示",t.onclick=()=>l(b,"next")}catch{if(q!==y)return;v.textContent="接続できませんでした。",t.disabled=!1,t.textContent="再接続",t.onclick=()=>l(r,s)}finally{q===y&&(p=!1)}}l(b)}export function finish(a,c,n,i,d){const m=o("div",null,"periods"),h=o("ol"),S=o("strong","","standing"),z=n||{period:"week"};let w=0;const v=B(m,y),g=T("すべての順位を見る　›",()=>i(c,n),"drive-more"),C=o("div","","rank-gap");C.hidden=!0,a.replaceChildren(m,h,C,g);const j=a.parentElement;j.querySelector(".finish-tag").append(S);const b=j.querySelector(".entry");if((n||d)&&b){let r=function(){t.hidden=p.hidden=!!e.saved,t.disabled=!!e.saving,p.textContent=e.saving?"登録中…":"記録する",k.textContent=e.saved?e.name+"　登録済み":e.error?"登録未確認。再試行できます。":e===d?"前回分の登録はここまで":"英数字3文字。次の完走後も登録可。",k.className=e.saved?"registered":"",u.disabled=!!e.saving,d&&(u.value=e===d?"last":"now"),j.querySelectorAll(".drive-again,.drive-other,.drive-silent").forEach(s=>{e.saving&&!s.disabled?(s.dataset.saving="",s.disabled=!0):!e.saving&&s.hasAttribute("data-saving")&&(delete s.dataset.saving,s.disabled=!1)}),l()},e=n||d;const u=o("select",null,"score-choice");u.setAttribute("aria-label","登録するタイム"),n&&u.add(new Option("今回　"+P(n.ms),"now")),d&&u.add(new Option("前回　"+P(d.ms),"last")),u.onchange=()=>{e=u.value==="last"?d:n,t.value=e.name||"",r()};const k=o("small"),t=o("input"),p=o("button","記録する");k.setAttribute("role","status"),t.type="text",t.autocomplete="off",t.spellcheck=!1,t.setAttribute("aria-label","登録名　英数字3文字"),t.placeholder="AAA",t.autocapitalize="characters";const l=()=>{t.value=t.value.normalize("NFKC").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3),e.name=t.value,p.disabled=t.value.length!==3||!!e.saving};t.oninput=s=>{s.isComposing||l()},t.oncompositionend=l,t.value=e.name||"",l(),p.type="submit",b.onsubmit=async s=>{if(s.preventDefault(),!(e.saving||e.saved||!/^[A-Z0-9]{3}$/.test(t.value))){e.saving=!0,r();try{const findReceipt = result => result.entries.find(row => row.id === e.id && row.ms === e.ms);
    let receipt;
    try { receipt = findReceipt(await N(c, {period:e.period}, {id:e.id,name:t.value,ms:e.ms})); } catch {}
    if (!receipt) receipt = findReceipt(await N(c, {period:'all',around:e.id}));
    if (!receipt) throw Error("Registration not confirmed");
    e.name=receipt.name; t.value=receipt.name; e.saved=true; e.error=false;}catch{e.error=!0}finally{e.saving=!1,r(),y(z.period)}}},b.replaceChildren(...d?[u]:[],t,p,k),r()}async function y(e){z.period=e;const u=++w,k={period:e};n&&!n.saved&&(k.preview=n.ms),n?.saved&&(k.around=n.id),v(e),h.replaceChildren(o("li","順位を確認中…")),S.textContent="",C.hidden=!0;try{const t=await N(c,k),p=n?.saved?t.focus:t.place,l=p>1?p-2:null,r=l!=null&&l>=t.start+t.entries.length?await N(c,{period:e,after:l,snapshot:t.snapshot}):t,s=l==null?null:r.entries[l-r.start],q=t.start?await N(c,{period:e,snapshot:t.snapshot}):t;if(u!==w||!a.isConnected)return;const f=q.entries.slice(0,5);s&&n&&s.ms<=n.ms&&(C.textContent=p-1+"位と"+(n.ms===s.ms?"同タイム":"の差　"+((n.ms-s.ms)/1e3).toFixed(3)+" 秒"),C.hidden=!1),p&&p<=5&&!n.saved&&f.splice(p-1,0,{...n,name:"YOU"}),v(e,t.counts),S.textContent=p?(n.saved?"":"暫定 ")+p+"位":"",h.replaceChildren(...Array.from({length:5},(O,E)=>D(f[E],E,n)))}catch{w===u&&h.replaceChildren(T("ランキングに再接続",()=>y(e)))}}y(z.period)}
