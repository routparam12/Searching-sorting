import{r as P,p as B,c as G}from"./hoisted.BB_MpUyd.js";const Z="modulepreload",V=function(p){return"/"+p},H={},ce=function(t,o,n){let u=Promise.resolve();if(o&&o.length>0){document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),e=i?.nonce||i?.getAttribute("nonce");u=Promise.allSettled(o.map(a=>{if(a=V(a),a in H)return;H[a]=!0;const c=a.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${a}"]${d}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":Z,c||(h.as="script"),h.crossOrigin="",h.href=a,e&&h.setAttribute("nonce",e),document.head.appendChild(h),c)return new Promise((w,v)=>{h.addEventListener("load",w),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${a}`)))})}))}function s(i){const e=new Event("vite:preloadError",{cancelable:!0});if(e.payload=i,window.dispatchEvent(e),!e.defaultPrevented)throw i}return u.then(i=>{for(const e of i||[])e.status==="rejected"&&s(e.reason);return t().catch(s)})},W=14,r=(p,...t)=>({k:p,p:t});function F(p){const t=String(p).split(/[\s,]+/).filter(Boolean);if(!t.length)return{error:r("err.empty")};if(t.length>W)return{error:r("err.tooMany",W)};const o=t.every(u=>/^-?\d+(\.\d+)?$/.test(u));return{values:o?t.map(Number):t,numeric:o}}function O(p,t){if(typeof p=="number"&&typeof t=="number")return p<t?-1:p>t?1:0;const o=String(p).toLowerCase(),n=String(t).toLowerCase();return o<n?-1:o>n?1:p<t?-1:p>t?1:0}const g=(p,t)=>{const o=[];for(let n=p;n<=t;n++)o.push(n);return o};function j(p){return{a:[...p],sorted:[],steps:[],tag:r("tag.start"),c:0,s:0,w:0}}function C(p){return(t={})=>p.steps.push({array:[...p.a],sorted:[...p.sorted],compare:null,swap:null,write:null,active:[],groupA:[],groupB:[],pivot:null,cursor:null,pointers:null,found:null,hole:null,hold:null,temp:null,stale:[],mood:"idle",tag:p.tag,line:0,say:r(""),stats:{c:p.c,s:p.s,w:p.w},...t})}function J(p){const t=j(p),o=C(t),n=t.a,u=n.length;o({say:r("bubble.intro"),line:0,cursor:0});for(let s=0;s<u-1;s++){t.tag=r("tag.pass",s+1);let i=!1;o({say:r("bubble.passStart",s+1,u-s-2,s),line:1,cursor:0});for(let e=0;e<u-s-1;e++)t.c++,o({compare:[e,e+1],cursor:e,say:r("bubble.compare",n[e],n[e+1]),line:2,mood:"think"}),O(n[e],n[e+1])>0?(o({compare:[e,e+1],cursor:e,say:r("bubble.swapNeeded",n[e],n[e+1]),line:3,mood:"alert"}),[n[e],n[e+1]]=[n[e+1],n[e]],t.s++,i=!0,o({swap:[e,e+1],cursor:e+1,say:r("bubble.swapDone"),line:4,mood:"swap"})):o({compare:[e,e+1],cursor:e,say:r("bubble.inOrder",n[e],n[e+1]),line:2,mood:"ok"});if(t.sorted.push(u-1-s),o({cursor:u-1-s,say:r("bubble.passEnd",s+1,n[u-1-s]),line:5,mood:"happy"}),!i){for(let e=0;e<u-1-s;e++)t.sorted.push(e);o({say:r("bubble.noSwaps"),line:6,mood:"happy"});break}}for(let s=0;s<u;s++)t.sorted.includes(s)||t.sorted.push(s);return t.tag=r("tag.done"),o({say:r("bubble.done",t.c,t.s),line:6,mood:"happy"}),t.steps}function K(p){const t=j(p),o=C(t),n=t.a,u=n.length;o({say:r("selection.intro"),line:0,cursor:0});for(let s=0;s<u-1;s++){t.tag=r("tag.round",s+1);let i=s;o({active:g(s,u-1),pivot:i,cursor:s,say:r("selection.roundStart",s+1,s,n[s]),line:1,mood:"think"});for(let e=s+1;e<u;e++)t.c++,o({active:g(s,u-1),compare:[e,i],pivot:i,cursor:e,say:r("selection.compare",n[e],n[i]),line:2,mood:"think"}),O(n[e],n[i])<0&&(i=e,o({active:g(s,u-1),pivot:i,cursor:e,say:r("selection.newMin",n[e],e),line:3,mood:"alert"}));i!==s?(o({swap:[s,i],cursor:s,say:r("selection.swap",n[i],s,n[s]),line:4,mood:"swap"}),[n[s],n[i]]=[n[i],n[s]],t.s++):o({cursor:s,say:r("selection.alreadyMin",n[s]),line:4,mood:"ok"}),t.sorted.push(s),o({cursor:s,say:r("selection.lock",n[s]),line:5,mood:"happy"})}return t.sorted.push(u-1),t.tag=r("tag.done"),o({say:r("selection.done",t.c,t.s),line:5,mood:"happy"}),t.steps}function Q(p){const t=j(p),o=C(t),n=t.a,u=n.length;t.sorted.push(0),o({say:r("insertion.intro"),line:0,cursor:0});for(let s=1;s<u;s++){t.tag=r("tag.insert",s);const i=n[s];let e=s-1;for(o({active:g(0,s-1),cursor:s,compare:[s],say:r("insertion.pick",i,n.slice(0,s).join(", ")),line:1,mood:"think"}),o({active:g(0,s-1),cursor:s,hole:s,hold:i,say:r("insertion.lift",i,s),line:1,mood:"think"});e>=0&&O(n[e],i)>0;)t.c++,o({active:g(0,s),cursor:e,hole:e+1,hold:i,compare:[e],say:r("insertion.shift",n[e],i),line:2,mood:"alert"}),n[e+1]=n[e],t.w++,o({active:g(0,s),cursor:e,hole:e,hold:i,write:[e+1],say:r("insertion.shifted",e),line:3,mood:"swap"}),e--;e>=0?(t.c++,o({active:g(0,s),cursor:e,hole:e+1,hold:i,compare:[e],say:r("insertion.stop",n[e],i),line:2,mood:"ok"})):o({active:g(0,s),cursor:0,hole:0,hold:i,say:r("insertion.leftEdge",i),line:2,mood:"ok"}),n[e+1]=i,t.w++,t.sorted.push(s),o({write:[e+1],cursor:e+1,say:r("insertion.place",i,e+1),line:4,mood:"happy"})}return t.tag=r("tag.done"),o({say:r("insertion.done"),line:5,mood:"happy"}),t.steps}function Y(p){const t=j(p),o=C(t),n=t.a,u=n.length;o({say:r("merge.intro"),line:0,cursor:0});function s(e,a,c){if(t.tag=r("tag.level",c),e>=a){o({active:[e],cursor:e,say:r("merge.single",n[e]),line:1,mood:"ok"});return}const d=e+a>>1;o({active:g(e,a),groupA:g(e,d),groupB:g(d+1,a),cursor:d,say:r("merge.split",e,a,d),line:2,mood:"think"}),s(e,d,c+1),s(d+1,a,c+1),i(e,d,a)}function i(e,a,c){const d=n.slice(e,a+1),h=n.slice(a+1,c+1),w=[];let v=0,x=0;o({active:g(e,c),groupA:g(e,a),groupB:g(a+1,c),cursor:e,say:r("merge.mergeStart",d.join(", "),h.join(", ")),line:3,mood:"think"});const E=()=>({items:[...w],phase:"build"});for(;v<d.length&&x<h.length;)t.c++,o({active:g(e,c),compare:[e+v,a+1+x],cursor:e+v,temp:E(),say:r("merge.compare",d[v],h[x]),line:4,mood:"think"}),O(d[v],h[x])<=0?(w.push(d[v]),o({active:g(e,c),compare:[e+v],cursor:e+v,temp:E(),say:r("merge.take",d[v]),line:4,mood:"ok"}),v++):(w.push(h[x]),o({active:g(e,c),compare:[a+1+x],cursor:a+1+x,temp:E(),say:r("merge.take",h[x]),line:4,mood:"ok"}),x++);for(;v<d.length;)w.push(d[v++]);for(;x<h.length;)w.push(h[x++]);o({active:g(e,c),cursor:e,temp:E(),say:r("merge.drain",w.join(", ")),line:5,mood:"ok"});for(let k=0;k<w.length;k++)n[e+k]=w[k],t.w++,o({active:g(e,c),write:[e+k],cursor:e+k,stale:g(e+k+1,c),temp:{items:[...w],phase:"copy",at:k},say:r("merge.copy",w[k],e+k),line:6,mood:"swap"});o({active:g(e,c),cursor:e,say:r("merge.rangeDone",e,c),line:6,mood:"happy"})}s(0,u-1,1);for(let e=0;e<u;e++)t.sorted.push(e);return t.tag=r("tag.done"),o({say:r("merge.done"),line:6,mood:"happy"}),t.steps}function ee(p){const t=j(p),o=C(t),n=t.a,u=n.length;o({say:r("quick.intro"),line:0,cursor:0});function s(e,a){const c=n[a];let d=e-1;o({active:g(e,a),pivot:a,cursor:a,say:r("quick.pivotPick",e,a,c),line:1,mood:"think"});for(let h=e;h<a;h++)t.c++,o({active:g(e,a),pivot:a,compare:[h,a],cursor:h,say:r("quick.compare",n[h],c),line:3,mood:"think"}),O(n[h],c)<=0?(d++,d!==h?(o({active:g(e,a),pivot:a,swap:[d,h],cursor:h,say:r("quick.swapLeft",n[h],c,n[d]),line:4,mood:"swap"}),[n[d],n[h]]=[n[h],n[d]],t.s++):o({active:g(e,a),pivot:a,compare:[d],cursor:d,say:r("quick.alreadyLeft",n[h],c),line:4,mood:"ok"})):o({active:g(e,a),pivot:a,compare:[h],cursor:h,say:r("quick.stayRight",n[h],c),line:3,mood:"ok"});return o({active:g(e,a),pivot:a,swap:[d+1,a],cursor:d+1,say:r("quick.placePivot",c,d+1),line:5,mood:"swap"}),[n[d+1],n[a]]=[n[a],n[d+1]],t.s++,t.sorted.push(d+1),o({cursor:d+1,say:r("quick.pivotLocked",c,d+1),line:5,mood:"happy"}),d+1}function i(e,a){if(e>a)return;if(e===a){t.sorted.push(e),o({cursor:e,say:r("quick.single",n[e]),line:6,mood:"ok"});return}t.tag=r("tag.range",e,a);const c=s(e,a);i(e,c-1),i(c+1,a)}i(0,u-1);for(let e=0;e<u;e++)t.sorted.includes(e)||t.sorted.push(e);return t.tag=r("tag.done"),o({say:r("quick.done"),line:6,mood:"happy"}),t.steps}function te(p){const t=j(p),o=C(t),n=t.a,u=n.length;o({say:r("heap.intro"),line:0,cursor:0});function s(i,e){let a=e;const c=2*e+1,d=2*e+2,h=[c,d].filter(w=>w<i);o({active:[e,...h],cursor:e,say:h.length?r("heap.children",e,n[e],h.join(" + ")):r("heap.leaf",e),line:1,mood:"think"}),c<i&&(t.c++,o({active:[e,...h],compare:[c,a],cursor:c,say:r("heap.cmpLeft",n[c],n[a]),line:2,mood:"think"}),O(n[c],n[a])>0&&(a=c)),d<i&&(t.c++,o({active:[e,...h],compare:[d,a],cursor:d,say:r("heap.cmpRight",n[d],n[a]),line:2,mood:"think"}),O(n[d],n[a])>0&&(a=d)),a!==e?(o({active:[e,...h],swap:[e,a],cursor:e,say:r("heap.swapChild",n[a],n[e]),line:3,mood:"swap"}),[n[e],n[a]]=[n[a],n[e]],t.s++,o({active:[e,a],cursor:a,say:r("heap.reheapify"),line:3,mood:"alert"}),s(i,a)):o({active:[e,...h],cursor:e,say:r("heap.parentOk",n[e]),line:3,mood:"ok"})}t.tag=r("tag.buildHeap");for(let i=(u>>1)-1;i>=0;i--)s(u,i);o({say:r("heap.built",n[0]),line:0,mood:"happy",cursor:0});for(let i=u-1;i>0;i--)t.tag=r("tag.extract",u-i),o({swap:[0,i],cursor:0,say:r("heap.extract",n[0],i),line:5,mood:"swap"}),[n[0],n[i]]=[n[i],n[0]],t.s++,t.sorted.push(i),o({cursor:i,say:r("heap.locked",n[i],i),line:6,mood:"happy"}),s(i,0);return t.sorted.push(0),t.tag=r("tag.done"),o({say:r("heap.done"),line:6,mood:"happy"}),t.steps}function se(p,t){const o=j(p),n=C(o),u=o.a,s=u.length;o.tag=r("tag.scan"),n({say:r("linear.intro",t),line:0,cursor:0});for(let i=0;i<s;i++){if(o.c++,n({compare:[i],cursor:i,say:r("linear.check",i,u[i],t),line:1,mood:"think"}),O(u[i],t)===0)return o.tag=r("tag.found"),n({found:i,cursor:i,say:r("linear.found",t,i,o.c),line:1,mood:"happy"}),o.steps;n({cursor:i,say:r("linear.next"),line:1,mood:"ok"})}return o.tag=r("tag.notFound"),n({say:r("linear.notFound",t),line:2,mood:"sad"}),o.steps}function ne(p,t){const o=p.every((c,d)=>d===0||O(p[d-1],c)<=0),n=j([...p].sort(O)),u=C(n),s=n.a,i=s.length;n.tag=r("tag.setup"),u({say:r(o?"binary.introSorted":"binary.introUnsorted"),line:0,mood:o?"ok":"alert",cursor:0});let e=0,a=i-1;for(n.tag=r("tag.search");e<=a;){const c=e+a>>1;if(u({active:g(e,a),pointers:{low:e,high:a,mid:null},cursor:e,say:r("binary.range",e,a),line:1,mood:"think"}),u({active:g(e,a),pointers:{low:e,high:a,mid:c},compare:[c],cursor:c,say:r("binary.mid",e,a,c,s[c]),line:3,mood:"think"}),n.c++,O(s[c],t)===0)return n.tag=r("tag.found"),u({found:c,pointers:{low:e,high:a,mid:c},cursor:c,say:r("binary.found",t,c,n.c),line:4,mood:"happy"}),n.steps;O(s[c],t)<0?(u({active:g(e,a),pointers:{low:e,high:a,mid:c},cursor:c,say:r("binary.goRight",s[c],t,c+1),line:5,mood:"alert"}),e=c+1):(u({active:g(e,a),pointers:{low:e,high:a,mid:c},cursor:c,say:r("binary.goLeft",s[c],t,c-1),line:6,mood:"alert"}),a=c-1)}return n.tag=r("tag.notFound"),u({say:r("binary.notFound",t),line:2,mood:"sad"}),n.steps}const I={bubble:J,selection:K,insertion:Q,merge:Y,quick:ee,heap:te,linear:se,binary:ne},oe={bubble:{slug:"bubble",kind:"sorting",emoji:"🫧",best:"O(n)",avg:"O(n²)",worst:"O(n²)",space:"O(1)",stable:"Stable"},selection:{slug:"selection",kind:"sorting",emoji:"🎯",best:"O(n²)",avg:"O(n²)",worst:"O(n²)",space:"O(1)",stable:"Unstable"},insertion:{slug:"insertion",kind:"sorting",emoji:"🃏",best:"O(n)",avg:"O(n²)",worst:"O(n²)",space:"O(1)",stable:"Stable"},merge:{slug:"merge",kind:"sorting",emoji:"🪓",best:"O(n log n)",avg:"O(n log n)",worst:"O(n log n)",space:"O(n)",stable:"Stable"},quick:{slug:"quick",kind:"sorting",emoji:"⚡",best:"O(n log n)",avg:"O(n log n)",worst:"O(n²)",space:"O(log n)",stable:"Unstable"},heap:{slug:"heap",kind:"sorting",emoji:"🏔️",best:"O(n log n)",avg:"O(n log n)",worst:"O(n log n)",space:"O(1)",stable:"Unstable"},linear:{slug:"linear",kind:"searching",emoji:"🔦",best:"O(1)",avg:"O(n)",worst:"O(n)",space:"O(1)",stable:"—"},binary:{slug:"binary",kind:"searching",emoji:"✂️",best:"O(1)",avg:"O(log n)",worst:"O(log n)",space:"O(1)",stable:"—"}},D={idle:{pupil:'<circle cx="0" cy="0" r="5" fill="var(--owl-pupil)"/><circle cx="1.8" cy="-1.8" r="1.7" fill="#fff" opacity=".9"/>',brow:"",beak:"M-5 0h10l-5 8z",tilt:0},think:{pupil:'<circle cx="2.4" cy="-2.4" r="4.6" fill="var(--owl-pupil)"/><circle cx="4" cy="-4" r="1.5" fill="#fff" opacity=".9"/>',brow:'<path d="M-31 -15q5 -4 11 -2" /><path d="M20 -18q6 -1 11 3" />',beak:"M-4 0h8l-4 7z",tilt:-5},ok:{pupil:'<path d="M-6 2q6 -8 12 0" stroke="var(--owl-pupil)" stroke-width="3.2" fill="none" stroke-linecap="round"/>',brow:"",beak:"M-5 0h10l-5 8z",tilt:0},alert:{pupil:'<circle cx="0" cy="0" r="7" fill="var(--owl-pupil)" opacity=".18"/><circle cx="0" cy="0" r="3" fill="var(--owl-pupil)"/>',brow:'<path d="M-32 -18l12 6" /><path d="M32 -18l-12 6" />',beak:"M-5 0h10l-5 10z",tilt:0},swap:{pupil:'<ellipse cx="0" cy="0" rx="6" ry="4" fill="var(--owl-pupil)"/><circle cx="2" cy="-1.4" r="1.5" fill="#fff" opacity=".9"/>',brow:"",beak:"M-5 0h10l-5 9z",tilt:4},happy:{pupil:'<path d="M-7 3q7 -10 14 0" stroke="var(--owl-pupil)" stroke-width="3.4" fill="none" stroke-linecap="round"/>',brow:"",beak:"M-6 0h12l-6 9z",tilt:0},sad:{pupil:'<circle cx="0" cy="2.6" r="4.4" fill="var(--owl-pupil)"/><circle cx="1.4" cy="1" r="1.3" fill="#fff" opacity=".85"/>',brow:'<path d="M-32 -12l12 -5" /><path d="M32 -12l-12 -5" />',beak:"M-5 2h10l-5 -8z",tilt:0}};function X(p,t=64){const o=D[p]||D.idle,n=Math.round(t*1.15);return`<svg class="owl" viewBox="0 0 80 92" width="${t}" height="${n}" aria-hidden="true">
  <g class="owl-tilt" style="--tilt:${o.tilt}deg">

    <!-- ear tufts -->
    <path class="owl-tuft owl-tuft-l" d="M20 30 L13 7 L34 20 Z" fill="var(--owl-dark)"/>
    <path class="owl-tuft owl-tuft-r" d="M60 30 L67 7 L46 20 Z" fill="var(--owl-dark)"/>

    <!-- body -->
    <ellipse cx="40" cy="50" rx="30" ry="34" fill="var(--owl-body)"/>
    <ellipse cx="40" cy="50" rx="30" ry="34" fill="none" stroke="var(--owl-dark)" stroke-width="1.5" opacity=".55"/>

    <!-- belly patch -->
    <ellipse cx="40" cy="66" rx="19" ry="17" fill="var(--owl-belly)" opacity=".55"/>

    <!-- wings -->
    <path class="owl-wing owl-wing-l" d="M12 44q-5 16 3 28q7 4 8 -4q-4 -12 -3 -24z" fill="var(--owl-dark)"/>
    <path class="owl-wing owl-wing-r" d="M68 44q5 16 -3 28q-7 4 -8 -4q4 -12 3 -24z" fill="var(--owl-dark)"/>

    <!-- spectacles: lenses first, then the eyes on top -->
    <g class="owl-specs">
      <circle cx="27" cy="40" r="12.5" fill="var(--owl-lens)"/>
      <circle cx="53" cy="40" r="12.5" fill="var(--owl-lens)"/>
      <circle cx="27" cy="40" r="12.5" fill="none" stroke="var(--owl-frame)" stroke-width="3"/>
      <circle cx="53" cy="40" r="12.5" fill="none" stroke="var(--owl-frame)" stroke-width="3"/>
      <path d="M39.5 40h1" stroke="var(--owl-frame)" stroke-width="3" stroke-linecap="round"/>
      <path d="M14.5 38l-6 -3M65.5 38l6 -3" stroke="var(--owl-frame)" stroke-width="2.4" stroke-linecap="round"/>
      <!-- lens glare -->
      <path d="M20 33a10 10 0 0 1 7 -5" stroke="#fff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>
      <path d="M46 33a10 10 0 0 1 7 -5" stroke="#fff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>
    </g>

    <g class="owl-eyes">
      <g transform="translate(27,40)">${o.pupil}</g>
      <g transform="translate(53,40)">${o.pupil}</g>
    </g>

    ${o.brow?`<g class="owl-brow" transform="translate(40,40)" stroke="var(--owl-dark)" stroke-width="3" stroke-linecap="round" fill="none">${o.brow}</g>`:""}

    <!-- beak -->
    <g transform="translate(40,54)"><path d="${o.beak}" fill="var(--owl-beak)" stroke="var(--owl-dark)" stroke-width="1" stroke-linejoin="round"/></g>

    <!-- feet -->
    <path d="M30 82v6M26 88h8M50 82v6M46 88h8" stroke="var(--owl-beak)" stroke-width="3" stroke-linecap="round" fill="none"/>
  </g>
</svg>`}const f=p=>String(p).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ae=new Set(["tag","err","ui","site","algo"]);function N(p,t){if(!t)return"";if(typeof t=="string")return t;if(!t.k)return"";const o=t.k.split("."),n=ae.has(o[0])?p:p.say,u=o.reduce((s,i)=>s==null?s:s[i],n);return u==null?t.k:typeof u=="function"?u(...t.p||[]):String(u)}function re(p,t,o){const n=p.kind==="searching",u=t.algo[p.slug];return`
<div class="wrap">
  <header class="head">
    <a class="back" href="${o}">${f(t.ui.backAll)}</a>
    <h1><span class="head-emoji">${p.emoji}</span>${f(u.name)}</h1>
    <p class="tagline">${f(u.tagline)}</p>
    <ul class="chips">
      <li><b>Best</b><span>${p.best}</span></li>
      <li><b>Average</b><span>${p.avg}</span></li>
      <li><b>Worst</b><span>${p.worst}</span></li>
      <li><b>Space</b><span>${p.space}</span></li>
      <li><b>Order</b><span>${p.stable}</span></li>
    </ul>
  </header>

  <section class="setup">
    <label class="field grow"><span>${f(t.ui.array)}</span>
      <input id="arr" type="text" spellcheck="false" placeholder="3, 5, 10, 2, 18, 25" value="3, 5, 10, 2, 18, 25"></label>
    ${n?`<label class="field"><span>${f(t.ui.target)}</span><input id="tgt" type="text" spellcheck="false" value="18"></label>`:""}
    <button id="run" class="btn primary">${f(t.ui.visualise)}</button>
    <button id="dice" class="btn">${f(t.ui.randomNums)}</button>
    <button id="abc" class="btn">${f(t.ui.randomLetters)}</button>
    <button id="wrd" class="btn">${f(t.ui.randomWords)}</button>
    <p id="err" class="err" hidden></p>
  </section>

  <div class="cols">
    <main class="stage" aria-live="polite">
      <div class="saylane"><div id="say" class="say"><span id="saytext"></span><i id="tail" class="tail"></i></div></div>
      <div class="petlane">
        <div id="pet" class="pet">
          <button id="petbtn" class="petbtn" title="${f(t.ui.pokeHint)}" aria-label="${f(t.ui.pokeHint)}">
            <i id="petsvg">${X("idle")}</i>
          </button>
          <b id="hold" class="hold" data-label="${f(t.ui.keyLabel)}" hidden></b>
        </div>
      </div>
      <div id="track" class="track"></div>
      <div id="ptrs" class="ptrs"></div>
      <div id="temp" class="temp" hidden></div>

      <div class="controls">
        <button id="prev" class="btn ctl">${f(t.ui.prev)}</button>
        <button id="play" class="btn ctl primary">${f(t.ui.play)}</button>
        <button id="next" class="btn ctl">${f(t.ui.next)}</button>
        <label class="speed"><span>${f(t.ui.speed)}</span><input id="spd" type="range" min="1" max="10" value="5"></label>
        <span id="count" class="count">0 / 0</span>
      </div>
      <div class="bar"><i id="fill"></i></div>
      <p class="hint">${f(t.ui.kbdHint)}</p>
    </main>

    <aside class="side">
      <section class="card">
        <h2>${f(t.ui.petNote)}</h2>
        <p>${f(u.idea)}</p>
        <p class="when"><b>${f(t.ui.whenUse)}</b> ${f(u.when)}</p>
      </section>
      <section class="card">
        <h2>${f(t.ui.code)} <span class="tagpill" id="tag">${f(t.tag.start)}</span></h2>
        <ol class="code" id="code">${u.code.map(s=>`<li>${f(s)||"&nbsp;"}</li>`).join("")}</ol>
      </section>
      <section class="card">
        <h2>${f(t.ui.counters)}</h2>
        <dl class="stats">
          <div><dt>${f(t.ui.comparisons)}</dt><dd id="sc">0</dd></div>
          <div><dt>${f(t.ui.swaps)}</dt><dd id="ss">0</dd></div>
          <div><dt>${f(t.ui.writes)}</dt><dd id="sw">0</dd></div>
        </dl>
      </section>
      <section class="card">
        <h2>${f(t.ui.legend)}</h2>
        <ul class="legend">
          <li><i class="k-cmp"></i>${f(t.ui.legCmp)}</li>
          <li><i class="k-swp"></i>${f(t.ui.legSwp)}</li>
          <li><i class="k-piv"></i>${f(t.ui.legPiv)}</li>
          <li><i class="k-lok"></i>${f(t.ui.legLok)}</li>
        </ul>
      </section>
    </aside>
  </div>
</div>`}const ie=["mango","apple","kiwi","peach","guava","plum","fig","lychee","banana","cherry","papaya","melon","grape","lemon"],z=(p,t)=>[...p].sort(()=>Math.random()-.5).slice(0,t);function pe(p,t){const o=oe[p.dataset.algo],n=t||window.__ALGO_DICT__;if(!o||!n){p.textContent="Unknown algorithm";return}const u=p.dataset.home||"/";p.innerHTML=re(o,n,u);const s=l=>p.querySelector("#"+l),i=o.kind==="searching";let e=[],a=0,c=null,d=new Map,h=-1;const w=l=>{const y=s("err");y.textContent=N(n,l),y.hidden=!1},v=()=>{const l=F(s("arr").value);if(l.error)return w(l.error);let y=null;if(i){const M=F(s("tgt").value);if(M.error||M.values.length!==1)return w({k:"err.targetOne"});if(M.numeric!==l.numeric)return w({k:"err.typeMismatch"});y=M.values[0]}s("err").hidden=!0;const q=[...new Set(l.values)].sort((M,b)=>String(M).toLowerCase()<String(b).toLowerCase()?-1:String(M).toLowerCase()>String(b).toLowerCase()?1:0);d=new Map(q.map((M,b)=>[M,30+(q.length<2?60:b/(q.length-1)*96)]));const S=Math.max(...l.values.map(M=>String(M).length)),L=S<=3?68:S<=6?84:104;p.querySelector(".stage").style.setProperty("--tilew",L+"px"),p.querySelector(".stage").classList.toggle("words",S>4),e=i?I[o.slug](l.values,y):I[o.slug](l.values),a=0,h=-1,A(),x()};function x(){const l=e[a];if(!l)return;const y=(b,m)=>b&&b.indexOf(m)>-1,q=l.active.length>0;s("track").innerHTML=l.array.map((b,m)=>{const $=["tile"];q&&!y(l.active,m)&&$.push("faded"),y(l.groupA,m)&&$.push("gA"),y(l.groupB,m)&&$.push("gB"),y(l.stale,m)&&$.push("stale"),l.hole===m&&$.push("hole"),y(l.compare,m)&&$.push("cmp"),y(l.swap,m)&&$.push("swp"),y(l.write,m)&&$.push("wrt"),l.pivot===m&&$.push("piv"),y(l.sorted,m)&&$.push("lok"),l.found===m&&$.push("found");const T=l.hole===m?42:d.get(b)||60;return`<div class="${$.join(" ")}" style="--h:${T.toFixed(0)}px">
        <b class="val" title="${f(b)}">${l.hole===m?"":f(b)}</b><i class="bar"></i><u class="idx">${m}</u></div>`}).join("");const S=l.pointers;s("ptrs").innerHTML=l.array.map((b,m)=>{if(!S)return"<span></span>";const $=[];return S.low===m&&$.push("low"),S.high===m&&$.push("high"),S.mid===m&&$.push("mid"),`<span class="ptr">${$.map(T=>`<b class="p-${T}">${T}</b>`).join("")}</span>`}).join("");const L=s("hold");L.hidden=l.hold===null,L.textContent=l.hold===null?"":l.hold;const M=s("temp");if(M.hidden=!l.temp,l.temp&&(M.innerHTML=`<span class="tlabel">${f(n.ui.tempBuffer)}</span>`+l.temp.items.map((b,m)=>`<b class="${l.temp.phase==="copy"&&m===l.temp.at?"tcell on":m<(l.temp.at??-1)?"tcell done":"tcell"}">${f(b)}</b>`).join("")),s("saytext").textContent=N(n,l.say),s("petsvg").innerHTML=X(l.mood),s("pet").dataset.mood=l.mood,s("tag").textContent=N(n,l.tag),s("sc").textContent=l.stats.c,s("ss").textContent=l.stats.s,s("sw").textContent=l.stats.w,[...s("code").children].forEach((b,m)=>b.classList.toggle("on",m===l.line)),s("count").textContent=`${a+1} / ${e.length}`,s("fill").style.width=(a+1)/e.length*100+"%",s("prev").disabled=a===0,s("next").disabled=a===e.length-1,E(l.cursor),a!==h){h=a;const b=G(l);b&&B(b)}}function E(l){const y=s("track").children,q=y[l==null?0:Math.min(l,y.length-1)];if(!q)return;const S=q.offsetLeft+q.offsetWidth/2;s("pet").style.transform=`translateX(${S}px) translateX(-50%)`;const L=s("say"),b=L.parentElement.clientWidth-L.offsetWidth,m=Math.max(0,Math.min(S-L.offsetWidth/2,b));L.style.transform=`translateX(${m}px)`,s("tail").style.left=Math.max(14,Math.min(S-m,L.offsetWidth-14))+"px"}const k=l=>{const y=a+l;if(y<0||y>=e.length){l>0&&A();return}a=y,x()},A=()=>{clearInterval(c),c=null,s("play").textContent=n.ui.play,s("play").classList.add("primary")},R=()=>{if(P(),c)return A();a===e.length-1&&(a=0,x()),s("play").textContent=n.ui.pause,s("play").classList.remove("primary"),c=setInterval(()=>k(1),1100-s("spd").value*100)};let U=null;const _=()=>{B("hoot");const l=s("pet");l.classList.remove("poked"),l.offsetWidth,l.classList.add("poked"),s("saytext").textContent=n.petTips[Math.floor(Math.random()*n.petTips.length)],clearTimeout(U),U=setTimeout(()=>{const y=e[a];y&&(s("saytext").textContent=N(n,y.say))},3600)};s("run").onclick=v,s("dice").onclick=()=>{const l=Array.from({length:7},()=>1+Math.floor(Math.random()*60));s("arr").value=l.join(", "),i&&(s("tgt").value=String(l[3])),v()},s("abc").onclick=()=>{const l=z("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),7);s("arr").value=l.join(", "),i&&(s("tgt").value=l[3]),v()},s("wrd").onclick=()=>{const l=z(ie,6);s("arr").value=l.join(", "),i&&(s("tgt").value=l[3]),v()},s("prev").onclick=()=>{A(),k(-1)},s("next").onclick=()=>{P(),A(),k(1)},s("play").onclick=R,s("petbtn").onclick=()=>{P(),_()},s("spd").oninput=()=>{c&&(clearInterval(c),c=setInterval(()=>k(1),1100-s("spd").value*100))},s("arr").onkeydown=l=>{l.key==="Enter"&&v()},i&&(s("tgt").onkeydown=l=>{l.key==="Enter"&&v()}),document.addEventListener("keydown",l=>{/^(INPUT|TEXTAREA)$/.test(l.target.tagName)||(l.key==="ArrowRight"&&(A(),k(1),l.preventDefault()),l.key==="ArrowLeft"&&(A(),k(-1),l.preventDefault()),l.key===" "&&(R(),l.preventDefault()),(l.key==="p"||l.key==="P")&&(P(),_()))}),window.addEventListener("resize",()=>{const l=e[a];l&&E(l.cursor)}),v()}export{ce as _,pe as m};
