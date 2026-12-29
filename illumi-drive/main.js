(()=>{"use strict";const{courses:O,read:T,save:M,current:P,history:ae,clock:we,prefs:K,music:oe,deepQuery:se}=window.driveConfig,o=e=>document.getElementById(e),U=matchMedia("(prefers-reduced-motion: reduce)"),H=()=>U.matches||T("drive:still",!1),W={auto:"自動",highest:"最高",balanced:"バランス",smooth:"軽快"},p=(e,n,r)=>{let t=document.createElement(e);return n!=null&&(t.textContent=n),r&&(t.className=r),t};let a=null,s=null,Q=null,l="menu",g=null,V=0,x=null;// Only a trusted tap starts audio. A reveal merely removes the control.
const titleMix=(()=>{
 const btn=o('title-audio'),label=btn.querySelector('b'),home=o('home')
 const portrait=matchMedia('(orientation:portrait) and (pointer:coarse)')
 let run=null,player=null,state='off',seq=0
 const visible=()=>!document.hidden&&home.dataset.rotationGuide!=='true'&&!portrait.matches&&!o('panel').open
 const valid=()=>run&&a===run&&!run.failed&&!run.gone&&!run.played&&l==='menu'&&player?.available()&&
   (P().musicVolume??1)>0&&(P().masterVolume??.8)>0
 function set(next){
   state=next
   const pending=state==='pending',on=state==='on'
   if(pending)btn.dataset.pending='true'
   else delete btn.dataset.pending
   btn.setAttribute('aria-pressed',String(on))
   btn.setAttribute('aria-label',pending?'音楽を準備中。タップで取り消し':on?'音楽を再生中。タップでオフ':'タップで音楽を再生')
   label.textContent=pending?'LOADING…':on?'SOUND ON':'TAP FOR SOUND'
 }
 function stop(){
   ++seq
   if(state!=='off')player.stop()
   set('off')
 }
 function clear(old,release=true){
   if(!run||old!==run)return
   // A running preview is handed to the native launch fade. Never hand
   // off an outstanding request that could start behind the countdown.
   if(release||state==='pending')stop()
   else{++seq;set('off')}
   run=null;player=null;btn.hidden=true
 }
 function bind(frame,port){
   if(!a||a.c.id!=='city'||a.frame.contentWindow!==frame||a.ready||a.failed||a.gone||
      s||home.dataset.returning==='true')return
   clear(run)
   run=a;player=port
   btn.hidden=!valid()
 }
 btn.addEventListener('click',async event=>{
   if(!event.isTrusted||!run||run.ready||btn.hidden)return
   if(state!=='off'){stop();return}
   if(!valid()||!visible())return
   const token=++seq
   set('pending')
   try{
     const ok=await player.play()
     if(token!==seq)return
     if(ok&&valid()&&visible())set('on')
     else stop()
   }catch{if(token===seq)stop()}
 })
 function cue(e){
   if(e!==run)return
   btn.hidden=true
   if(!valid()||!visible()||!e.api?.canStart())stop()
 }
 function cancel(e){if(run&&e===run)stop()}
 const leave=()=>cancel(run)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()})
 window.addEventListener('pagehide',leave)
 portrait.addEventListener?.('change',e=>{if(e.matches)leave()})
 return {bind,cue,clear,cancel}
})()

const X=()=>P().autoQuality===!1?P().quality:"auto";function S(){o("quality").querySelector("span").textContent="画質 "+(W[X()]||"自動")}function C(e,n,r){document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),o("panel").open&&o("panel").close(),o("panel").removeAttribute("data-ranking"),o("panelTitle").textContent=e,o("inside").replaceChildren(),o("inside").className="",Q=r,n(o("inside")),o("panel").showModal(),o("panel").scrollTop=0}function k(){let e=Q;Q=null,o("panel").close(),e?.()}o("close").onclick=k,o("panel").oncancel=e=>{e.preventDefault(),k()},o("panel").onclick=e=>{if(e.target===o("panel")){let n=e.target.getBoundingClientRect();(e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom)&&k()}};function j(){C("画質を選ぶ",e=>{for(let[n,r]of Object.entries(W)){let t=p("button",r,"choice");t.setAttribute("aria-pressed",String(X()===n)),t.onclick=()=>{M(K,{...P(),autoQuality:n==="auto",...n==="auto"?{}:{quality:n}}),S(),k(),I(g,!0)},e.append(t)}e.append(p("p","自動では、コースを選んだ後の3D描画に合わせて調整します。"))})}function ce(){C("設定",e=>{const n=p("button","画質　"+W[X()],"choice");n.onclick=j,e.append(n);for(let[i,u]of Object.entries({masterVolume:"全体音量",musicVolume:"音楽",engineVolume:"エンジン",effectsVolume:"効果音"})){let f=p("label",u),h=p("input");h.type="range",h.min=0,h.max=100,h.value=(P()[i]??(i==="masterVolume"?.8:1))*100,h.oninput=()=>M(K,{...P(),[i]:Number(h.value)/100}),f.append(h),e.append(f)}let r=p("label","起動演出を省略"),t=p("input");t.type="checkbox",t.checked=H(),t.disabled=U.matches,t.onchange=()=>M("drive:still",t.checked),r.append(t),e.append(r),e.append(p("p","傾き操作、HDR表示、ゴーストは各コースのスタート画面で設定できます。"));const d=p("button","ランキング　→","choice");d.onclick=()=>z(g),e.append(d)})}function courseSong(id){
    const value=T("drive:song","")
    return driveConfig.courseMusic[id]?.some(([track])=>track===value)?value:""
  }
  function le(){C("最初の曲を選ぶ",e=>{for(let[n,r]of[["","おまかせ"],...(driveConfig.courseMusic?.[a?.c.id]??oe)]){let t=p("button",r,"choice");t.setAttribute("aria-pressed",String(n===courseSong(a?.c.id))),t.onclick=()=>{n&&s&&n!==s.api.status()?.song&&titleMix.cancel(s),M("drive:song",n),n&&s&&s.api.song(n),k()},e.append(t)}})}function ue(){C("操作方法",e=>{for(const[n,r]of[["左右を長押し","アクセルは自動。画面の左半分を押すと左へ、右半分を押すと右へ。指を離すと車がまっすぐに戻ります。"],["切り返す","反対側の合図が出たら、押していた指を離して反対側を押します。"],["キーボード","← と → または A と D でハンドルを操作します。"]])e.append(p("b",n),p("p",r))})}function z(e,n){const r=l==="result",t=document.activeElement;C("RANKING",d=>{const i=p("div","ランキングを確認中…");d.append(i),import("./board.js").then(u=>{i.isConnected&&u.show(i,e,n)}).catch(()=>i.textContent="ランキングを開けませんでした。")},()=>{r?a?.frame.contentDocument?.querySelector(".drive-more")?.focus({preventScroll:!0}):t instanceof HTMLElement&&t.focus({preventScroll:!0})})}function _(e,n,r,t){import("./board.js").then(d=>{e.isConnected&&d.finish(e,n,r,z,t)}).catch(()=>{e.textContent="ランキングに接続できません。";const d=p("button","再接続");d.onclick=()=>_(e,n,r,t),e.append(d)})}function ee(){return P().steeringMode==="tilt"?"":matchMedia("(pointer: coarse)").matches?"GOのあと、曲がる側を長押し":"GOのあと、← → で曲がる"}const y=window.driveCache,q=window.driveFace,v=[],Y=()=>Math.round(performance.now());// A cue starts a self-contained movement. No polling, progress synthesis,
// decode barrier, timer, promise or action on the game frame.
const rearArt=document.querySelector('#boot .chassis')
function lightCue(run,mark){
  if(!rearArt || run!==a || s || l!=='menu' || run.gone || run.failed || run.ready)return
  const flag=rearArt.dataset
  if(mark==='request'){
    for(const key of ['wire','solid','city','charge','fire'])delete flag[key]
    return
  }
  const age=Y()-run.log.request
  const part=run.part||1
  const lag=(key,ms)=>rearArt.style.setProperty(key,Math.max(0,ms)+'ms')
  // Part 1 may have long gaps. Form the perimeter while bytes arrive.
  if(!flag.wire && (run.amount || mark==='payload'||part>1)){
    const delay=Math.max(166,480-age)
    run.lineAt=age+delay
    lag('--trace',delay)
    flag.wire='on'
  }
  // The broad face can only appear once the real bundle passed verification.
  if(!flag.solid && (mark==='payload'||part>=2)){
    lag('--press',Math.max(2260,run.lineAt+1780)-age)
    flag.solid='on'
  }
  if(!flag.city && (part>=3 || mark==='vehicleAssembly'||mark==='scenePreparation')){
    flag.city='on'
  }
  if((mark==='firstDraw'||part>=5)&&!flag.charge)flag.charge='on'
  // This mark belongs to the real child's ready notification. Only a cold
  // first entry uses the abbreviated reveal. Hot entries skip it altogether.
  if(mark==='rendered')flag.fire='on'
  if(mark==='status' && !run.arriving && flag.fire)delete flag.fire
}

function m(e,n){e&&e.log[n]==null&&(e.log[n]=Y(),lightCue(e,n),n==="reveal"&&titleMix.cue(e),performance.mark("drive:"+e.c.id+":"+n))}function w(e,n="",r=null,t=""){if(e!==a||l!=="menu")return;const d=e.failed?"error":e.ready?"ready":s?"wait":"boot";lightCue(e,"status"),q.render({course:g,live:s?.c,phase:d,label:n,percent:r,work:e.work,amount:e.amount,part:e.part,detail:t,hint:d==="ready"?ee():"",reduced:H()})}function Z(e){for(const n of e?.anims||[])n.cancel();e&&(e.anims=[])}function N(e){if(e)titleMix.clear(e);!e||e.gone||(e.gone=!0,clearInterval(e.timer),Z(e),e.frame.remove())}let A;const $=()=>JSON.stringify([P(),T("drive:song",""),innerWidth,innerHeight,devicePixelRatio,H()]);function D(){A&&(clearTimeout(A.expiry),N(A),A=null)}function F(e=!1){if(!x)return;const n=x;x=null,e&&!document.hidden&&navigator.deviceMemory>=8&&n.signature===$()&&!n.played&&n.api.park()?(n.frame.classList.remove("previous","show"),n.frame.hidden=!0,A=n,n.expiry=setTimeout(D,45e3)):N(n)}async function de(e,n){let r;try{await Promise.race([Promise.allSettled(e.map(t=>t.finished)),new Promise(t=>{r=setTimeout(t,n+750)})])}finally{clearTimeout(r)}}async function fe(e){if(a!==e||e.gone||e.failed||e.ready||e.arriving)return;const n=s,r=()=>a===e&&l==="menu"&&!e.gone&&!e.failed;e.arriving=!0,m(e,"rendered");const t=e.frame,d=o("home"),i=()=>new Promise(f=>requestAnimationFrame(f));const instantOpening=!n&&d.dataset.returning!=="true"&&(
    performance.now()-e.artAt<2640 || e.artCached ||
    d.dataset.rotationGuide==="true" ||
    [...(e.data?.keys?.keys()||[])].some(k=>{
      const entry=performance.getEntriesByName(new URL(k,document.baseURI).href,"resource").at(-1)
      return entry?.transferSize===0 && entry?.encodedBodySize>0
    }))
  
  if(!n&&!H()&&!instantOpening&&t.animate&&d.dataset.returning!=="true"&&
     Number.isFinite(e.log.firstDraw)&&!e.log.failed&&!document.hidden){
    const rest=T("drive:steered","")===e.c.id?0:Math.min(480,e.log.firstDraw+900-Y())
    if(rest>0){
      d.dataset.afterglow="on"
      q.render({course:e.c,live:void 0,phase:"arrive",label:"デモ開始",reduced:false})
      await new Promise(done=>setTimeout(done,rest))
      delete d.dataset.afterglow
      if(!r())return
    }
  }
  if(n===e||H()||!t.animate||instantOpening||(!n&&d.dataset.rotationGuide==="true"))t.classList.add("show"),n&&n!==e&&n.frame.classList.add("previous"),m(e,"reveal");else{q.render({course:e.c,live:n?.c,phase:"arrive",label:n?"デモ切替中":"デモ開始",reduced:!1});const f=n?320:d.dataset.returning==="true"?350:142,h={duration:f,fill:"both",easing:!n&&d.dataset.returning!=="true"?"cubic-bezier(.48,0,.61,.94)":"cubic-bezier(.35,.06,.16,1)"},c=E=>n?"polygon(0 0,"+(E+6)+"% 0,"+(E-6)+"% 100%,0 100%)":"polygon("+(E+6)+"% 0,100% 0,100% 100%,"+(E-6)+"% 100%)",b=E=>"translate3d("+E+"%,0,0) skewX("+-Math.atan(innerWidth*.12/innerHeight)+"rad)",L=o("sweep");if(e.anims=[(n?t:o("boot")).animate([{clipPath:c(-12)},{clipPath:c(112)}],h),L.animate([{transform:b(-12),opacity:0},{transform:b(7),opacity:1,offset:.153},{transform:b(92),opacity:1,offset:.839},{transform:b(112),opacity:0}],h)],n&&n!==e&&n.frame.classList.add("previous"),t.classList.add("show"),m(e,"reveal"),await de(e.anims,f),!r())return;await i()}if(r()&&!(document.hidden&&(await new Promise(f=>document.addEventListener("visibilitychange",f,{once:!0})),!r()))){if(!e.api.canStart()){titleMix.clear(e);Z(e),t.classList.remove("show"),n?.frame.classList.remove("previous"),e.arriving=!1,e.api.recheck(),w(e,"デモを準備中");return}s=e,e.arriving=!1,e.ready=!0,clearInterval(e.timer),m(e,"demo"),e.allowAt=performance.now()+32,w(e),S(),Z(e),d.removeAttribute("data-returning"),d.style.removeProperty("--return-poster"),courseSong(e.c.id)&&e.api.song(courseSong(e.c.id)),m(e,"enabled"),n&&n!==e&&(x=n,i().then(i).then(()=>{x===n&&F(!0)})),y.warm(e.c.id,()=>a===e&&s===e&&l==="menu"&&!o("panel").open&&performance.now()>e.allowAt+250)}}function B(e,n){a!==e||e.ready||e.failed||(s?.frame.classList.remove("previous"),e.failed=!0,m(e,"failed"),clearInterval(e.timer),y.stop(),N(e),w(e,"",null,n))}function me(){const e=a;l!=="menu"||!e?.failed||(e.c.id==="sea"&&s&&s!==e&&(o("home").style.setProperty("--return-poster",'url("covers/'+s.c.picture+'")'),o("home").dataset.returning="true",N(s),s=null,F()),I(e.c,!0))}const pe=new Map([["INITIALIZING",["コース構築中","trackAssembly"]],["LOADING DATA",["素材を展開中","trackAssembly"]],["ASSEMBLING VEHICLE",["車両を組み立て中","vehicleAssembly"]],["PREPARING AUDIO",["音を準備中","audioPreparation"]],["PREPARING SCENE",["描画を準備中","scenePreparation"]],["FINALIZING",["デモを確認中","demoCheck"]],["コースを構築中",["コースを組み立て中","trackAssembly"]],["コース生成中",["コースを組み立て中","trackAssembly"]],["車両を組立中",["車両を組み立て中","vehicleAssembly"]],["音声を準備中",["音を準備中","audioPreparation"]],["描画を準備中",["描画を準備中","scenePreparation"]],["最終確認中",["デモを確認中","demoCheck"]]]);function G(e,n,r){if(a!==e||e.failed||e.ready||e.arriving)return;const t=r===null?null:Math.round(r);e.phase===n&&e.progress===t||(e.phase=n,e.progress=t,e.stamp=performance.now(),w(e,n,t))}function I(e,n=!1){if(l!=="menu"||!O.includes(e)||!n&&a?.c===e&&!a.failed)return;titleMix.clear(a);if(a!==s&&(N(a),s?.frame.classList.remove("previous")),F(),g=e,!n&&s?.c===e&&s.ready){y.stop(),a=s,w(s),S(),y.warm(e.id,()=>a===s&&l==="menu"&&!o("panel").open);return}if(A&&!n&&A.c===e&&A.signature===$()){const c=A;if(A=null,clearTimeout(c.expiry),c.log={course:e.id,number:++V,parked:!0},c.frame.hidden=!1,a=c,c.ready=!1,c.part=5,c.stamp=performance.now(),c.api.wake()){v.push(c.log),v.length>30&&v.shift(),m(c,"request"),y.stop(),w(c,"デモを確認中"),c.timer=setTimeout(()=>{a===c&&!c.ready&&!c.arriving&&I(e,!0)},1800);return}N(c)}D();const r=p("iframe"),t={frame:r,c:e,stamp:performance.now(),log:{course:e.id,number:++V},ready:!1};t.signature=$(),a=t,v.push(t.log),v.length>30&&v.shift(),m(t,"request"),t.artAt=performance.now(),t.artHits=y.metrics().hits,r.title=e.name,r.className="game",r.inert=!0,r.allow="fullscreen; accelerometer; gyroscope; autoplay",r.allowFullscreen=!0,w(t,"読み込み中");const d=new Map,i=new Set;let u=0,f=0;const h=(c,b)=>{if(t!==a||t.gone||t.arriving||t.ready||t.received||t.failed||!t.data.keys.has(c))return;const L=b-(d.get(c)||0);L<=0||(f+=L,d.set(c,b),t.stamp=performance.now(),t.amount=(f/1e6).toFixed(2)+" / "+(u/1e6).toFixed(2)+" MB",f===u?(m(t,"bodyEnd"),G(t,"データ確認中",null)):G(t,"データ受信中",Math.floor(f*100/u)))};t.data=h,t.data.begin=c=>{t.primary=!0,u=[...c.values()].reduce((b,L)=>b+L,0)},t.data.verified=c=>{t!==a||t.gone||t.arriving||t.ready||t.received||t.failed||!t.data.keys.has(c)||(h(c,t.data.keys.get(c)),i.add(c),i.size===t.data.keys.size&&(t.received=!0,m(t,"payload"),t.part=2,G(t,"コース構築中",null),y.warm(e.id,()=>a===t&&!t.ready&&!t.failed&&l==="menu"&&!o("panel").open)))},y.prime(e.id,t.data),t.artCached=y.metrics().hits>t.artHits,r.src=e.id+".html"+(e.id==="sea"?se:""),r.onerror=()=>B(t,"データが届きませんでした。"),r.onload=()=>{t===a&&!t.gone&&!t.api&&!t.ready&&B(t,"コースを開けませんでした。")},o("drive").append(r),t.timer=setInterval(()=>{if(a!==t||t.ready||t.failed||t.arriving)return;if(document.hidden){t.stamp=performance.now();return}const c=performance.now()-t.stamp;c>3e4?B(t,"準備が止まりました。ほかのコースも選べます。"):c>8500&&!t.phase&&w(t,"コースを準備中")},750)}function te(e){if(a!==s||!s?.ready){j();return}titleMix.cancel(s);D();const n=s;if(l="settings",n.settingsTrigger=e,n.frame.inert=!1,!n.api.settings()){l="menu",n.frame.inert=!0,n.settingsTrigger=null,j();return}o("home").hidden=!0,n.frame.focus()}function re(e=!1){const n=a;if(l!=="menu"||!n?.ready||n!==s||o("panel").open||n.failed)return;if(D(),F(),n.played=!0,l="launch",y.stop(n.c.id,!0),n.frame.inert=!1,n.frame.focus(),n.frame.contentWindow.focus(),!n.api.start(e)){titleMix.clear(n);n.frame.inert=!0,l="menu",I(g,!0);return}titleMix.clear(n,false);m(n,"start");const r=o("start");r.disabled=!0,o("start-top").textContent="出走準備中",o("home").hidden=!0,ne(n)}function ne(e){if(clearInterval(e.timer),e.c.id!=="sea")return;let n=3e4,r=performance.now();e.timer=setInterval(()=>{if(a!==e||e.gone||l!=="launch"){clearInterval(e.timer);return}const t=performance.now();document.hidden||(n-=Math.min(t-r,2e3)),r=t,n<=0&&(m(e,"launchTimeout"),R())},750)}function R(e){if(s&&a===s&&typeof e=="function"&&(l==="race"||l==="result")){o("panel").open&&k();const t=s;t.frame.inert=!0,t.ready=!1,t.arriving=!1,t.log={course:t.c.id,number:++V,reused:true},v.push(t.log),v.length>30&&v.shift(),l="menu",m(t,"request"),o("home").hidden=!1,w(t,"デモに戻っています"),q.focusCourse(t.c),t.timer=setTimeout(()=>{a===t&&!t.ready&&!t.gone&&I(t.c,!0)},3200);try{t.api.resumeTitle(e);return}catch{clearTimeout(t.timer)}}o("panel").open&&k();const n=s;a=s=null,l="menu";const r=o("home");n?.c&&(r.dataset.returning="true",r.style.setProperty("--return-poster",'url("covers/'+n.c.picture+'")')),N(n),F(),r.hidden=!1,I(g,!0),q.focusCourse(g)}function he(e){const n=a;C("走行を終了しますか？",r=>{r.append(p("p","今回の走行は記録されません。"));const t=p("div",null,"confirm"),d=p("button","ポーズに戻る"),i=p("button","コース選択へ");d.onclick=k,i.onclick=()=>{a===n&&R(e)},t.append(d,i),r.append(t)},()=>a?.frame.focus())}function ve(e,n){e===a&&(l="menu",e.frame.inert=!0,o("home").hidden=!1,w(e),m(e,n?"audioRecovery":"launchRecovery"),C(n?"曲を再生できませんでした":"出走の準備が完了しませんでした",r=>{for(const[t,d]of[["もう一度試す",!1],["音なしで開始",!0]]){if(d&&!n)continue;const i=p("button",t,"choice");i.onclick=()=>{k(),e===a&&re(d)},r.append(i)}}))}window.driveHost={titleSound:titleMix.bind,link(e,n){const r=a;if(!r||r.frame.contentWindow!==e||r.c.id!==n||r.gone)return null;m(r,"document");const t=()=>a===r&&!r.gone,d=()=>s===r&&!r.gone&&!document.hidden&&!o("panel").open&&l!=="settings"&&(l!=="menu"||t()&&r.ready&&!x&&o("home").dataset.rotationGuide!=="true"&&performance.now()>=r.allowAt);return{course:r.c,firstControl:ee,song:courseSong(r.c.id),attach(i){t()&&(r.api=i)},current:t,visible:d,controls:()=>P().steeringMode,milestone(i){t()&&(m(r,i),i==="firstDraw"&&r.received&&(r.part=5,G(r,"デモを確認中",null)))},load:(i,u)=>t()?y.load(i,u,r.data):null,work(i,u){if(!t()||r.part!==2||r.arriving||r.ready||!Number.isInteger(u)||i<=0||i>u)return;const f=Math.floor(100*i/(u+1));r.log.assembled>=f||Y()-(r.workAt||0)<80&&f<95||(r.workAt=Y(),m(r,"assembling"),r.log.assembled=f,r.stamp=performance.now(),r.work=f,w(r,"コース組立中",r.progress))},progress(i,u){if(!t()||r.ready||(Number.isFinite(u)&&u>(r.high??-1)&&(r.stamp=performance.now(),r.high=u),r.primary&&!r.received&&r.log.firstDraw==null))return;const f=pe.get(i);if(f){const[h,c]=f;if(c==="demoCheck"&&r.log.firstDraw==null)return;m(r,c);const b={trackAssembly:2,vehicleAssembly:3,audioPreparation:3,scenePreparation:4,demoCheck:5}[c];if(b<(r.part||1))return;r.part=b;const L=Number.isFinite(u)&&u>=0&&u<100;G(r,h.replace("を組み立て中","組立中"),L?u:null)}},recover(){t()&&(r.c.id==="sea"&&l==="launch"?(m(r,"launchFailure"),R()):B(r,"コースを開けませんでした。"))},ready(){t()&&fe(r)},settingsClosed(){if(!t()||l!=="settings")return;l="menu",r.frame.inert=!0,o("home").hidden=!1,S(),w(r);const i=r.settingsTrigger;r.settingsTrigger=null,i?.isConnected&&i.focus({preventScroll:!0})},cover(i){t()&&m(r,i?"prepare":"prepared")},cancelLaunch(){t()&&s===r&&l==="launch"&&R()},result(){t()&&(m(r,"finish"),l="result")},retry(){t()&&(r.log={course:n,number:++V,retry:!0},v.push(r.log),v.length>30&&v.shift(),m(r,"start"),l="launch",ne(r))},driving(){t()&&(clearInterval(r.timer),m(r,"driving"),l="race")},steered(){t()&&(m(r,"steer"),M("drive:steered",n))},audioError(i){t()&&ve(r,i)},exit(i){t()&&R(i)},leave(i){t()&&he(i)},ranking(){t()&&z(r.c)},mount(i,u,f){t()&&_(i,r.c,u,f)},history:()=>ae(n),record(i,u){return!t()||!Number.isInteger(i)||i<=0||i>36e5||!/^[a-z0-9]{4,40}$/i.test(u)?null:driveConfig.record(n,i,u)}}},light(){return{mode:l,live:!!s,ready:!!a?.ready}},state(){return{mode:l,selected:g?.id,live:s?.c.id,ready:!!a?.ready,cache:y.metrics(),runs:v,scene:s?.api?.status()}}},document.addEventListener("visibilitychange",()=>{document.hidden&&D(),!(l!=="menu"||!s||a!==s)&&(document.hidden?y.stop():y.warm(s.c.id,()=>a===s&&l==="menu"&&!o("panel").open))});const ye={quality:e=>te(e.currentTarget),settings:e=>a===s?te(e.currentTarget):ce(),how:ue,music:le,ranking:()=>z(g)};for(const e of document.querySelectorAll("[data-action]"))e.onclick=ye[e.dataset.action];const J=p("button","","early");J.id="early",J.onclick=()=>C("コースを選ぶ",e=>{for(const n of O){const r=p("button",n.name,"choice");r.setAttribute("aria-pressed",String(n===g)),r.onclick=()=>{k(),I(n)},e.append(r)}}),o("home").append(J),q.init({pick:I,start:()=>re(),retry:me}),S(),performance.mark("courses-usable"),I(O.find(e=>e.id===T("drive:steered",""))||O[0]);let ie=null;document.addEventListener("pointerdown",e=>{ie=a?.ready||a?.failed?a:null},!0),o("start").addEventListener("click",e=>{e.detail>0&&ie!==a&&(e.stopImmediatePropagation(),e.preventDefault())},!0),window.driveMenuLoaded=!0,o("rescue").hidden=!0})();

// Private integration adapter. WADI keeps its native result, ghost and local
// score. Its Record button opens the existing shared ranking dialog.
;(() => {
 const host = window.driveHost
 const link = host.link.bind(host)
 const dialog = document.getElementById('panel')
 const inside = document.getElementById('inside')
 const requests = new Map()
 const uuid = /^[\da-f]{32}$/i
 function runId(key) {
  return [key.slice(0,8),key.slice(8,12),key.slice(12,16),key.slice(16,20),key.slice(20)].join('-').toLowerCase()
 }
 function register(run, refresh) {
  if (!dialog.open || !run || inside.querySelector('.wadi-registration')) return
  const form = document.createElement('form')
  form.className = 'wadi-registration'
  const label = document.createElement('label')
  label.textContent = '今回 ' + driveConfig.clock(run.ms) + '　登録名'
  const name = document.createElement('input')
  name.pattern = '[A-Z0-9]{3}'
  name.required = true
  name.maxLength = 3
  name.placeholder = '英数字3文字'
  name.autocomplete = 'off'
  const submit = document.createElement('button')
  submit.type = 'submit'
  submit.className = 'choice'
  submit.textContent = '記録する'
  const status = document.createElement('p')
  status.role = 'status'
  label.append(name)
  form.append(label,submit,status)
  inside.prepend(form)
  const state = requests.get(run.id) ?? {name:'',saved:false,pending:false}
  requests.set(run.id,state)
  if (requests.size>32) requests.delete(requests.keys().next().value)
  function paint() {
   if (!form.isConnected) return
   submit.disabled = state.pending || state.saved
   name.disabled = Boolean(state.name)
   if (state.saved) status.textContent = '登録済み　' + state.name
   else if (state.pending) status.textContent = '登録を確認中…'
   else status.textContent = state.message || '本人限定の試遊ランキング'
  }
  name.value = state.name
  name.addEventListener('input',()=>{name.value=name.value.toUpperCase().replace(/[^A-Z0-9]/g,'')})
  form.addEventListener('submit',async event=>{
   event.preventDefault()
   if (state.pending || state.saved || !name.checkValidity()) return
   state.name ||= name.value
   state.pending = true
   paint()
   try {
    const findReceipt = result => result.entries.find(entry => entry.id===run.id && entry.ms===run.ms)
    let receipt
    try {
     const result = await fetch('/trial/standings/wadi?period=week',{
      method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(9000),
      body:JSON.stringify({id:run.id,ms:run.ms,name:state.name})
     })
     if (result.ok) receipt = findReceipt(await result.json())
    } catch {}
    if (!receipt) {
     const query = new URLSearchParams({period:'all',around:run.id})
     const result = await fetch('/trial/standings/wadi?'+query,{
      cache:'no-store',redirect:'error',signal:AbortSignal.timeout(9000)
     })
     if (result.ok) receipt = findReceipt(await result.json())
    }
    if (!receipt) throw Error('missing receipt')
    state.saved = true
    state.name = receipt.name
    if (form.isConnected) refresh()
   } catch {
    state.message = '確認できませんでした。同じ走行として再試行できます。'
   } finally {
    state.pending = false
    paint()
   }
  })
  paint()
 }
 host.link = (frame,id) => {
  const result = link(frame,id)
  if (!result || id!=='wadi') return result
  let score = null
  const oldRecord = result.record.bind(result)
  const oldRank = result.ranking.bind(result)
  const oldDriving = result.driving.bind(result)
  result.driving = (...args) => {score=null;return oldDriving(...args)}
  result.record = (ms,key) => {
   const local = oldRecord(ms,key)
   if (local && uuid.test(key)) score = {id:runId(key),ms}
   return local
  }
  result.ranking = (...args) => {
   oldRank(...args)
   const refresh=()=>{oldRank(...args);register(score,refresh)}
   register(score,refresh)
  }
  return result
 }
})()

// Portrait stays interactive only through device orientation and never owns a load.
;(() => {
  const home = document.getElementById('home')
  const guide = document.getElementById('rotation-guide')
  const media = matchMedia('(orientation:portrait) and (pointer:coarse)')
  // A missing optional layer must never draw the browser's broken-image border.
  for (const img of home.querySelectorAll('#boot img, #rotation-guide img')) {
    const fail = () => {
      img.hidden = true
      if (img.classList.contains('alloy')) home.classList.add('no-alloy')
      if (img.classList.contains('paint')) home.classList.add('no-paint')
      if (img.classList.contains('parked') && !img.src.endsWith('/alloy.avif')) {
        img.addEventListener('load',()=>{img.hidden=false},{once:true})
        img.src = 'covers/alloy.avif'
      }
    }
    if (img.complete && !img.naturalWidth) fail()
    else img.addEventListener('error',fail,{once:true})
  }
  let titleSeen = false
  function sync() {
    const error = home.dataset.phase === 'error'
    const ready = home.dataset.phase === 'ready'
    if (ready && !media.matches) titleSeen = true
    const show = media.matches && !error && !titleSeen && !home.hidden &&
      (home.dataset.garage === 'true' || ready)
    if (guide.hidden === show) guide.hidden = !show
    if (show) home.dataset.rotationGuide = 'true'
    else delete home.dataset.rotationGuide
  }
  const watch = new MutationObserver(sync)
  watch.observe(home,{attributes:true,attributeFilter:['data-phase','data-garage','hidden']})
  media.addEventListener('change',sync)
  sync()
})()

;(function wadiHostedSound() {
  const host=window.driveHost, link=host.link.bind(host)
  const tracks=driveConfig.wadiMusic, trim={torsion:1,'slipstream-theory':.763,'no-brakes-baby':1}
  const unit=x=>Number.isFinite(x)?Math.min(1,Math.max(0,x)):0
  host.link=(frame,course)=>{
    const hooks=link(frame,course)
    if(!hooks||course!=='wadi')return hooks
    let active,api,last,selected=hooks.song,skip=false
    function hush(run) {
      if(run.gain)run.gain.gain.value=0
      if(run.audio&&!run.audio.paused){run.request++;run.audio.pause()}
    }
    function finish() {
      const run=active
      if(!run)return
      active=null
      clearInterval(run.timer)
      document.removeEventListener('visibilitychange',run.sync)
      frame.document.removeEventListener('visibilitychange',run.sync)
      frame.removeEventListener('pointerdown',run.unlock,true)
      frame.removeEventListener('keydown',run.unlock,true)
      hush(run)
      run.source?.disconnect()
      run.gain?.disconnect()
      if(run.audio){run.audio.removeAttribute('src');run.audio.load()}
    }
    function sync(run,gesture=false) {
      if(!run||active!==run)return
      if(!hooks.current()){finish();return}
      const pref=driveConfig.current()
      const master=unit(pref.masterVolume??.8),music=unit(pref.musicVolume??1)
      const {ctx,quiet,mode}=api.wadiMix(master,music)
      if(quiet||mode!=='race'||document.hidden||frame.document.hidden||!ctx||ctx.state==='closed') {
        hush(run)
        return
      }
      // Arm playback during the tap even at zero volume. Route before
      // assigning src. Never fall back to unattenuated element playback.
      if(!run.audio) {
        try {
          const audio=run.audio=new frame.Audio()
          run.gain=ctx.createGain()
          run.gain.gain.value=0
          run.source=ctx.createMediaElementSource(audio)
          run.source.connect(run.gain)
          run.gain.connect(ctx.destination)
          run.ctx=ctx
          audio.loop=true
          audio.src=run.track.url
        } catch {finish();return}
      }
      if(gesture&&ctx.state!=='running')ctx.resume().catch(()=>{})
      run.gain.gain.value=run.go?master*music*trim[run.track.id]:0
      if(!run.audio.paused||(!gesture&&run.denied))return
      run.denied=false
      const ticket=++run.request
      const denied=()=>{if(active===run&&ticket===run.request)run.denied=true}
      try {run.audio.play()?.catch(denied)} catch {denied()}
    }
    function begin(retry) {
      finish()
      if(skip||!hooks.current())return
      const eligible=retry?tracks.filter(t=>t.id!==last):tracks
      const track=(!retry&&eligible.find(t=>t.id===selected))||eligible[Math.floor(Math.random()*eligible.length)]
      last=track.id
      const run=active={track,go:false,request:0}
      run.sync=()=>sync(run)
      run.unlock=()=>{if(run.denied||run.audio?.paused||run.ctx?.state==='interrupted'||run.ctx?.state==='suspended')sync(run,true)}
      run.timer=setInterval(run.sync,125)
      document.addEventListener('visibilitychange',run.sync)
      frame.document.addEventListener('visibilitychange',run.sync)
      frame.addEventListener('pointerdown',run.unlock,true)
      frame.addEventListener('keydown',run.unlock,true)
      // Retry is called before W77 changes mode. Its post-reset callback
      // below arms the new player during that same input event.
      if(!retry)sync(run,true)
    }
    hooks.wadiSound=()=>sync(active,true)
    const attach=hooks.attach.bind(hooks)
    hooks.attach=next=>{
      api=next
      attach({...next,
        song(id){selected=id;next.song(id)},
        status(){return {...next.status(),song:last??selected}},
        start(muted,action) {
          const ok=next.start(muted,action)
          if(ok){skip=Boolean(action);begin(false)}
          return ok
        },
        resumeTitle(fn){finish();return next.resumeTitle(fn)}
      })
    }
    for(const key of ['result','exit']) {
      const prior=hooks[key].bind(hooks)
      hooks[key]=(...args)=>{finish();return prior(...args)}
    }
    const driving=hooks.driving.bind(hooks),retry=hooks.retry.bind(hooks)
    hooks.driving=(...args)=>{
      const result=driving(...args),run=active
      if(run&&!run.go&&hooks.current()){
        run.go=true
        if(run.audio)try{run.audio.currentTime=0}catch{}
        sync(run)
      }
      return result
    }
    hooks.retry=(...args)=>{const result=retry(...args);begin(true);return result}
    frame.addEventListener('pagehide',finish,{once:true})
    return hooks
  }
})()
