var e=6500,t={start:860,length:520,direction:1},n={start:3600,length:520},r=[2150,4300,e],i={start:2660,length:660},a={approach:5200,passing:5530,departure:5860},o=[{id:`threshold`,start:0,end:860,feature:`発光瀬`,drive:`下降Sと戻し`},{id:`spire`,start:860,end:1520,feature:`柱礁の螺旋`,drive:`上りの右一周と逆向きの出口`},{id:`windows`,start:1520,end:2480,feature:`岩床の孔`,drive:`三つの孔を狙って進入・降下・浮上`},{id:`grotto`,start:2480,end:3600,feature:`暗渠`,drive:`下りの荷重変化と出口の切り返し`},{id:`school`,start:3600,end:4120,feature:`生物の峡谷`,drive:`左の進入報酬と右の退出報酬。別試作では途中で反転`},{id:`rise`,start:4120,end:5090,feature:`上昇峡`,drive:`窪みの向きに合わせた二つの上りカーブ`},{id:`whale`,start:5090,end:6080,feature:`鯨の回廊`,drive:`右の進入報酬か内側の通過。退出までに左へ渡る`},{id:`finish`,start:6080,end:6500,feature:`潮の出口`,drive:`左右の報酬線と着地したフィニッシュ`}],s=[[100,0,-.045],[140,.007,-.1],[34,0,-.13],[162,-.01,-.135],[48,0,-.12],[154,.0085,-.16],[142,-.004,-.06],[80,0,0]],c=[[520,2*Math.PI/476,.145],[140,-.0088,.078]],l=[[122,.009,.025],[120,-.0138,-.12],[78,0,-.2],[210,-.0106,-.235],[142,.0126,.09],[92,0,.135],[196,.0078,-.05]],u=[[162,-.0125,-.18],[182,.013,-.2],[128,0,-.29],[212,.009,-.27],[170,-.011,.04],[122,.01,.07],[144,0,0]],d=[[130,.0107,.18],[130,-.0115,.16],[128,-.01,-.15],[132,.01,-.18]],f=[[520,0,0]],p=[[116,.01,-.07],[170,-.0135,.19],[58,0,.235],[216,.0108,.235],[210,-.012,.18],[140,.007,.145],[60,0,.105]],m=[[244,.007,.135],[102,0,.158],[186,-.014,.085],[124,.012,-.025],[184,-.0115,-.07],[150,.0108,0]],h=[[104,.01,.005],[126,-.009,.008],[102,.007,.025],[88,0,0],[504,0,0]];function g(e){return[...s,...c,...l,...u,...e===`vertical`?f:d,...p,...m,...h]}var _=[{"id":0,"s":773,"length":20,"offset":-3.5,"halfWidth":1.3,"kind":"normal"},{"id":13,"s":462,"offset":1.6,"halfWidth":1.7,"length":20,"kind":"super"},{"id":10,"s":1070,"length":20,"offset":-3.65,"halfWidth":1.35,"kind":"normal"},{"id":2,"s":1344,"length":20,"offset":2.6,"halfWidth":1.4,"kind":"normal"},{"id":3,"s":2144,"length":20,"offset":0,"halfWidth":3,"kind":"normal"},{"id":4,"s":2450,"length":20,"offset":-2.2,"halfWidth":1.25,"kind":"normal"},{"id":5,"s":3516,"length":24,"offset":-2.2,"halfWidth":1.35,"kind":"normal"},{"id":11,"s":3740,"length":22,"offset":3.05,"halfWidth":1.5,"kind":"normal"},{"id":12,"s":3990,"length":22,"offset":-3.05,"halfWidth":1.5,"kind":"normal"},{"id":6,"s":4172,"length":22,"offset":2.2,"halfWidth":1.35,"kind":"normal"},{"id":7,"s":5412,"length":22,"offset":2.35,"halfWidth":1.35,"kind":"normal"},{"id":8,"s":5784,"length":22,"offset":-2.35,"halfWidth":1.35,"kind":"normal"},{"id":9,"s":6400,"length":22,"offset":2.1,"halfWidth":1.4,"kind":"super"}],v=[{id:1,s:557,length:18,offset:2.6,halfWidth:1,kind:`normal`},..._.slice(1)];function y(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function ee(e){return(function(s){ const K=[[0,6.4],[38,8.85],[80,8.85],[134,7.42],[204,8.85],[280,8.85],[320,8.6],[365,8.6],[410,7.45],[420,7.45],[478,6],[600,6],[678,7.25],[760,6.1],[860,7.1],[1390,7.1],[1510,5],[1640,5.75],[1880,5.75],[1960,4.6],[2050,4.6],[2120,5.9],[2430,5.9],[2520,5],[2680,4.5],[2980,4.5],[3080,5],[3420,5],[3560,7.2],[4120,7.2],[4240,6.4],[4640,6.4],[4760,4.6],[5000,4.6],[5130,5.6],[5400,6],[5520,7],[5940,7],[6040,5],[6150,5],[6300,6.9]]; if(s<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(s<K[i][0]){const a=K[i-1],b=K[i];let t=(s-a[0])/(b[0]-a[0]);t=t*t*(3-2*t);return a[1]+(b[1]-a[1])*t}return K[K.length-1][1]})(e);return 5.2+1.9*(y(790,860,e)-y(1390,1510,e))+.55*(y(1530,1670,e)-y(2420,2490,e))+.48*(y(3550,3600,e)-y(4110,4180,e))+1.05*(y(4180,4370,e)-y(4650,4840,e))+.75*(y(5440,5510,e)-y(5940,6040,e))+.95*(y(5610,5680,e)-y(5950,6050,e))+.85*y(6120,6300,e)}var b=typeof location>`u`?null:new URLSearchParams(location.search),x=b?.getAll(`marineAbyssRoute317`).join(`,`)===`1`,S=x&&b?.getAll(`marineAbyssRoute317Loop`).join(`,`)===`1`,C=x&&b?.getAll(`marineOpeningLineTrial`).join(`,`)===`1`,w=typeof location<`u`&&new URLSearchParams(location.search).getAll(`marineLinkedBendFit`).join(`,`)===`1`,T=x?(S?`abyssal-6500m-private-spiral317-vertical-v1`:`abyssal-6500m-private-spiral317-v1`)+(C?`-opening-line-v2`:``):w?`abyssal-6500m-private-linked-bend-bounded-v1`:`abyssal-6500m-private-tidal-acts-v3`,E=5.2,D=x?e:6500,O=x?r:[2150,4300,D],k=S?n:{start:99999,length:400},te=x?[t]:[{start:99999,length:380,direction:-1},{start:100999,length:380,direction:1}];function A(e){return e>=k.start&&e<=k.start+k.length?k:void 0}var j=[{id:`open`,start:101999,length:260,turns:1,direction:1,radius:7,tunnel:!1},{id:`tube`,start:102999,length:340,turns:3,direction:1,radius:3,tunnel:!0}],M=j[1],N=[{id:`open-roll`,start:103999,length:360,lateralLimit:1.55,ease:48},{id:`tube-roll`,start:104999,length:520,lateralLimit:.95,ease:86}];function P(e){return N.find(t=>e>=t.start&&e<t.start+t.length)}var F=x?[i]:[{start:105999,length:250},...j.filter(e=>e.tunnel)];function I(e){return F.some(t=>e>=t.start&&e<=t.start+t.length)}var L=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},ne=e=>(e=B(e,0,1),e*e*e*(e*(e*6-15)+10));function R(e){e=B(e,0,1);let t=.2;return e>1-t?1-R(1-e):e<t?(e*e*e/(t*t)-e*e*e*e/(2*t*t*t))/(1-t):(e-t/2)/(1-t)}var z=(e,t,n,r)=>Math.PI*2*n*R((r-e)/t);function re(e){let t=j.find(t=>e>t.start&&e<t.start+t.length);if(!t)return{x:0,y:0};let n=(e-t.start)/t.length,r=z(t.start,t.length,t.turns*t.direction,e),i=B(Math.min(n,1-n)/.2,0,1),a=Math.PI*2*t.turns*t.direction*(i*i*(3-2*i)/.8)/t.length;return{x:-t.radius*Math.sin(r)*a,y:t.radius*Math.cos(r)*a}}function ie(e){return j.reduce((t,n)=>t+z(n.start,n.length,n.turns*n.direction,e),0)}function ae(e){let t=j.find(t=>e>=t.start&&e<t.start+t.length);if(!t)return{x:0,y:0};let n=z(t.start,t.length,t.turns*t.direction,e);return{x:t.radius*(Math.cos(n)-1),y:t.radius*Math.sin(n)}}function oe(e){return x?(K===answerDeck&&e>420&&e<680?Math.min(ee(e),5.6+1.85*(1-L(0,50,Math.min(e-420,680-e)))):ee(e)):5.2+.8*L(4170,4230,e)*(1-L(4590,4660,e))+.6*L(5320,5380,e)*(1-L(5900,5980,e))}var se=[{id:`opening`,s:99999,length:36,height:.056}];function ce(e){return 0}function le(e){return!1}function ue(e){return se.some(t=>e>=t.s+4&&e<=t.s+t.length)}[-556,-474,-394,-318,-248,-188,-138,-96,-62,-36,-16,0,22,42,62,84,110,142,182].map(e=>D+e);var B=(e,t,n)=>Math.max(t,Math.min(n,e)),V=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),H=x?g(S?`vertical`:`upright`):[[70,.003,-.028],[100,-.0041,-.04],[100,.0031,-.074],[60,0,-.04],[140,0,-.01],[160,.0052,.005],[120,0,0],[120,0,.004],[300,-.0046,.014],[125,0,.009],[230,.0042,-.009],[125,0,-.011],[140,.0046,.025],[40,0,.014],[170,-.0048,-.012],[60,0,-.009],[175,.0049,.02],[55,0,.006],[160,-.0037,-.012],[200,.002,.065],[240,-.003,.052],[180,0,-.043],[230,.0035,-.071],[150,0,-.016],[240,.003,.007],[220,0,.013],[190,-.0034,.012],[100,0,0],[150,.0076,.012],[55,0,.006],[190,-.0083,-.009],[70,0,-.007],[200,.0064,.015],[60,0,.006],[220,-.0059,-.016],[115,0,-.006],[100,0,.008],[150,-.0048,.01],[80,0,-.008],[230,.0072,-.02],[70,0,.003],[120,-.0046,.009],[90,0,-.004],[114,.0062,-.005],[122,-.0038,-.003],[164,0,0],[500,0,0]],U=[];{let e=0;for(let t=0;t<H.length;t++){let[n,r]=H[t];Math.abs(r)>.001&&U.push({id:t,start:e,end:e+n,k:r}),e+=n}}function de(e){return U.find((t,n)=>e>=t.start&&e<Math.min(t.end+100,U[n+1]?.start??1/0))}function fe(e){let t=0,n=-1;for(let r=0;r<H.length;r++)if(Math.abs(H[r][1])>.001&&(n=r),t+=H[r][0],e<t)return n;return n}var pe=C?v:x?_:[{id:0,s:704,length:22,offset:0,halfWidth:4.8,kind:`normal`},{id:1,s:1218,length:24,offset:-1,halfWidth:3.6,kind:`normal`},{id:2,s:3490,length:26,offset:0,halfWidth:4.8,kind:`normal`},{id:3,s:4640,length:18,offset:-3,halfWidth:1.2,kind:`normal`},{id:4,s:6080,length:24,offset:0,halfWidth:4.8,kind:`normal`},{id:5,s:6188,length:18,offset:2.55,halfWidth:1.15,kind:`normal`},{id:6,s:6325,length:18,offset:-2.25,halfWidth:1.15,kind:`normal`},{id:7,s:1965,length:18,offset:2.75,halfWidth:1.15,kind:`normal`},{id:8,s:5840,length:18,offset:-2.85,halfWidth:1.05,kind:`normal`}],W=4754;function G(e){let t=B((e-4264)/90,0,1),n=B((e-4410)/190,0,1),r=B((e-4670)/84,0,1);return-.027815870531172293*Math.sin(Math.PI*t)**4+.045*Math.sin(Math.PI*n)**2*Math.sin(2*Math.PI*n)+.03079366767386465*Math.sin(Math.PI*r)**4}var answerDeck, K=[],q=0,J=x?-68:-56,Y=0,X=0,Z=0,Q=0;for(let[e,t,n]of H){for(let r=0;r<e;r+=2){let i=x||Z>=4204&&Z<5266?44:Z>=2820&&Z<4230?48:Z>=2460&&Z<2820?64:Z>=5310&&Z<6160?56:44,a=Math.max(0,Math.min(1,r/i,(e-r)/i)),o=a*a*(3-2*a),s=A(Z),c=s?(Z-s.start)/s.length:0,l=!x&&w&&Z>=4264&&Z<W?t*o+(G(Z+2)-G(Z))/2:t*o,u=s?.65*Math.PI/s.length*Math.sin(c*Math.PI*2):0,d=s?u:l,f=ne(Math.min(1,r/Math.min(140,e))),p=se.find(e=>Z>=e.s&&Z<=e.s+e.length),m=p?p.height*Math.sin((Z-p.s)/p.length*Math.PI*2):0,h=Q+(n-Q)*f+m+ +(Z>k.start+k.length)*Math.PI*2+(s?c*Math.PI*2-Math.sin(c*Math.PI*2):0),g=ie(Z),_=-B(l*38,-.24,.24),v=(s?_*L(.72,1,c):_)-g,y=ce(Z),ee=y===0?v:v+y,b=ae(Z),S=ae(Z+2),C=S.x-b.x,T=S.y-b.y,E=Math.sqrt(Math.max(.01,4-C*C-T*T)),D=re(Z),O=Math.sqrt(Math.max(.01,1-D.x*D.x-D.y*D.y));if(!x&&w&&Z===W){let e=1760.386947626233,t=-62.54708403434894,n=3876.3777745263965,r=.7147668191429807;if(Math.hypot(q-e,J-t,Y-n)>1e-8||Math.abs(X-r)>1e-8)throw Error(`Private linked bend did not rejoin V3 exactly`);q=e,J=t,Y=n,X=r}let te=X+Math.atan2(D.x,O),j=h+Math.atan2(D.y,Math.hypot(D.x,O));K.push({x:q,y:J,z:Y,heading:te,k:d,s:Z,pitch:j,bank:ee,tunnel:I(Z)});let M=X+d*2/2,N=Math.sin(M)*Math.cos(h)*E+Math.cos(M)*C,P=Math.sin(h)*E+T,F=Math.cos(M)*Math.cos(h)*E-Math.sin(M)*C,R=2/Math.hypot(N,P,F);q+=N*R,J+=P*R,Y+=F*R,X+=d*2,Z+=2}Q=n}function me(e){if(e<0){let t=K[0],n=Math.cos(t.pitch);return{...t,x:t.x+Math.sin(t.heading)*n*e,y:t.y+Math.sin(t.pitch)*e,z:t.z+Math.cos(t.heading)*n*e,s:e}}let t=B(e/2,0,K.length-1.001),n=Math.floor(t),r=t-n,i=K[n],a=K[n+1];return{x:i.x+(a.x-i.x)*r,z:i.z+(a.z-i.z)*r,y:i.y+(a.y-i.y)*r,heading:i.heading+V(a.heading,i.heading)*r,k:i.k+(a.k-i.k)*r,pitch:i.pitch+V(a.pitch,i.pitch)*r,bank:i.bank+(a.bank-i.bank)*r,tunnel:i.tunnel,s:e}}function $(e){let t=me(e),n=Math.sin(t.heading),r=Math.cos(t.heading),i=Math.sin(t.pitch),a=Math.cos(t.pitch),o=Math.sin(t.bank),s=Math.cos(t.bank),c={x:n*a,y:i,z:r*a},l={x:r*s-n*i*o,y:a*o,z:-n*s-r*i*o},u={x:-r*o-n*i*s,y:a*s,z:n*o-r*i*s};return{...t,forward:c,right:l,up:u}}function he(e,t=0,n=0){let r=$(e);return{x:r.x+r.right.x*t+r.up.x*n,y:r.y+r.right.y*t+r.up.y*n,z:r.z+r.right.z*t+r.up.z*n}}function ge(e,t,n,r){let i=Math.floor(n/2),a=1/0,o=n;for(let n=Math.max(0,i-12);n<Math.min(K.length-1,i+25);n++){let i=K[n],s=K[n+1],c=s.x-i.x,l=s.z-i.z,u=r===void 0?0:s.y-i.y,d=r===void 0?0:r-i.y,f=B(((e-i.x)*c+(t-i.z)*l+d*u)/Math.max(1e-9,c*c+l*l+u*u),0,1),p=e-i.x-c*f,m=t-i.z-l*f,h=d-u*f,g=p*p+m*m+h*h;g<a&&(a=g,o=i.s+f*2)}let s=$(o),c=e-s.x,l=t-s.z,u=r===void 0?(c*Math.cos(s.heading)-l*Math.sin(s.heading))/Math.max(.001,Math.cos(s.bank)):c*s.right.x+(r-s.y)*s.right.y+l*s.right.z;return{...s,offset:u}}export{he as C,A as D,x as E,o as O,$ as S,P as T,le as _,D as a,de as b,E as c,N as d,M as f,I as g,fe as h,T as i,a as k,F as l,V as m,O as n,te as o,k as p,U as r,K as s,pe as t,j as u,ue as v,oe as w,me as x,ge as y};
const diveCourse=Object.freeze({"start":1440,"bottom":1590,"rise":1680,"end":1980,"depth":46});
function isDiving(race) {
  return !!race?.seaCurrentActive && race.seaCurrentPath === 'current'
}
function diveDepth(s) {
  const {start,bottom,rise,end,depth}=diveCourse
  if (s <= start || s >= end) return 0
  const u = s < bottom ? (s-start)/(bottom-start) : s > rise ? (end-s)/(end-rise) : 1
  return depth * u*u*u * (10 + u * (-15 + 6*u))
}
function makeWhaleDive(main) {
  const dive = main.slice()
  const step=main[1].s-main[0].s
  for (let i = Math.floor(diveCourse.start/step)+1; i < diveCourse.end/step; ++i) {
    const p = main[i]
    // Keep the horizontal spline, banking and curvature. The game already
    // applies gravity and measures distance on the actual 3D surface.
    const slope = (diveDepth(p.s+1)-diveDepth(p.s-1)) * .5
    dive[i] = {...p, y:p.y-diveDepth(p.s),
      pitch:Math.atan2(Math.sin(p.pitch)-slope,Math.cos(p.pitch))}
  }
  return dive
}
function whaleSelectDive(which){
 const prev=K===answerDeck?'bridge':K===whaleLower
 K=which==='bridge'?answerDeck:which?whaleLower:whaleUpper
 return prev
}
const whaleUpper=K,whaleLower=makeWhaleDive(K); export {whaleSelectDive,isDiving,diveDepth,diveCourse};

function routeFor(r){
 if(r?.echoSide==='bridge'&&r.s<754)return 'bridge'
 return isDiving(r)
}
export {routeFor};

function answerSpline(main){
 const branch=main.slice()
 // The inner high bank shortens the horizontal arc. Compensate with
 // height, then invert arc length. The same speed now means the same
 // travelled metres, including inside the tightest bank.
 const raw=[],arc=new Float64Array(131)
 // At the old summit, counter-steering over the crest sent the driver
 // straight into an unseen reverse turn. Round both inflections while
 // keeping both landings, the shared track and the 260 m arc fixed.
 for(let j=0;j<=130;j++){
  const sample=d=>{
   const p=main[210+d],width=31*Math.sin(Math.PI*d/130)**2.42
   return [p.x+Math.cos(p.heading)*width,p.z-Math.sin(p.heading)*width]
  }
  const [x,z]=sample(j)
  const w=L(20,48,Math.min(j,130-j))
  let dx=0,dz=0
  if(w>0)for(let k=-15;k<=15;k++){
   const [sx,sz]=sample(j+k)
   const weight=(16-Math.abs(k))/256
   dx+=(sx-x)*weight;dz+=(sz-z)*weight
  }
  
   // Spread the blind change of direction over the saddle without
   // moving either landing. Fixed normal, C2 at both ends. Apply
   // before arc-length inversion so the deck remains 260 metres.
   const recess=1.55*Math.max(0,1-((j-64)/31)**2)**3
   const hd=main[274].heading
   raw.push({x:x+w*dx-recess*Math.cos(hd),z:z+w*dz+recess*Math.sin(hd)})
 }
 let lo=20,hi=37
 for(let pass=0;pass<16;pass++){
  const rise=(lo+hi)*.5
  for(let j=0;j<=130;j++){
   const p=main[j+210],a=Math.sin(Math.PI*j/130)**2.42
   const v=raw[j]
   // Flatten the crown independently of the lateral arc. Spread the
   // pitch change over the shoulders without shifting the merge.
   v.y=p.y+rise*a*(1+.70*Math.cos(Math.PI*j/130)**2)
   if(j){
    const u=raw[j-1]
    arc[j]=arc[j-1]+Math.hypot(v.x-u.x,v.y-u.y,v.z-u.z)
   }
  }
  if(arc[130]<260)lo=rise
  else hi=rise
 }
 if(Math.abs(arc[130]-260)>.002)throw Error('Pearl route does not meet the common road')
 for(let j=1,k=1;j<130;j++){
  while(arc[k]<2*j)k++
  const f=(2*j-arc[k-1])/(arc[k]-arc[k-1])
  const a=raw[k-1],b=raw[k]
  branch[210+j]={...main[210+j],x:a.x+f*(b.x-a.x),y:a.y+f*(b.y-a.y),z:a.z+f*(b.z-a.z)}
 }
 for(let i=211;i<340;i++){
  const p=branch[i],l=branch[i-1],r=branch[i+1]
  p.heading=Math.atan2(r.x-l.x,r.z-l.z)
  p.pitch=Math.atan2(r.y-l.y,Math.hypot(r.x-l.x,r.z-l.z))
 }
 for(let i=211;i<340;i++){
  const p=branch[i],l=branch[i-1],r=branch[i+1]
  p.k=(r.heading-l.heading)/Math.hypot(r.x-l.x,r.z-l.z,r.y-l.y)
  const blend=L(22,60,Math.min(p.s-420,680-p.s))
  p.bank=main[i].bank+(-Math.max(-.245,Math.min(.245,38*p.k))-main[i].bank)*blend
 }
 return branch
}
answerDeck=answerSpline(whaleUpper);
