(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function s(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(a){if(a.ep)return;a.ep=!0;const o=s(a);fetch(a.href,o)}})();const l=t=>`./img/${t}.webp`,w=10,X=11,ot=["첫","두","세","네","다섯","여섯","일곱","여덟","아홉","열","열한"],g=[{key:"wash",title:"씻기",say:"일단… 씻는 것부터 시작하자!",art:l("t1"),zoom:1.06,pads:[{label:"미지근한 물",short:"물",icon:"💧",fail:"물만 잔뜩 틀어서 욕실이 물바다가 됐어요!"},{label:"거품 세정",short:"거품",icon:"🫧",fail:"거품만 산더미로 내서 거품인간이 됐어요!"}],target:[60,40],done:"물온도 딱 좋아. 개운해!"},{key:"face",title:"세수 · 여드름 케어",say:"거울 속 피부… 내가 구해줄게!",art:l("t2"),pads:[{label:"약산성 폼",short:"폼",icon:"🧼",fail:"세안만 열 번 해서 얼굴이 뻣뻣해졌어요!"},{label:"진정 패치",short:"패치",icon:"🩹",fail:"패치만 얼굴에 붙여서 미라가 됐어요!"}],target:[50,50],done:"피부가 조용해졌어. 촉촉!"},{key:"dry",title:"머리 말리기",say:"젖은 머리, 어떻게 말리지?",art:l("t3"),pads:[{label:"수건 톡톡",short:"수건",icon:"🧺",fail:"수건으로 박박 밀어서 머리가 수세미가 됐어요!"},{label:"찬바람 드라이",short:"찬바람",icon:"💨",fail:"찬바람만 오래 쐈더니 얼굴이 얼었어요!"}],target:[40,60],done:"보송보송, 까치집 완성 전!"},{key:"diet",title:"식단 관리",say:"오늘부터 식단 관리 시작!",art:l("t4"),pads:[{label:"단백질",short:"단백질",icon:"🍗",fail:"닭가슴살만 먹어서 하루 종일 지쳤어요!"},{label:"채소",short:"채소",icon:"🥬",fail:"풀만 뜯어서 토끼가 됐어요!"},{label:"탄수화물",short:"탄수",icon:"🍚",fail:"밥만 두 공기 먹고 바로 누웠어요!"}],target:[40,40,20],done:"접시가 알록달록, 완벽한 한 끼!"},{key:"workout",title:"운동하기",say:"땀 흘린 만큼 라인이 달라져!",art:l("t5"),pads:[{label:"스트레칭",short:"스트레칭",icon:"🧘",fail:"스트레칭만 하루 종일 해서 몸이 푹 늘어졌어요!"},{label:"유산소",short:"유산소",icon:"🏃",fail:"달리기만 세 시간, 다리가 후들후들!"}],target:[60,40],done:"몸이 가벼워! 라인이 살아난다."},{key:"hair",title:"헤어케어",say:"찰랑이는 머릿결을 위해!",art:l("t6"),after:"ts",pads:[{label:"트리트먼트",short:"트리트먼트",icon:"🧴",fail:"트리트먼트를 한 통 다 부어서 머리가 축축!"},{label:"헤어 에센스",short:"에센스",icon:"✨",fail:"에센스만 발라서 머리가 번들번들!"}],target:[50,50],done:"머릿결이 거울처럼 반짝!"},{key:"top",title:"상의 고르기",say:"이제 옷을 고르자! 상의부터!",art:l("t7"),pads:[{label:"청순한 무드",short:"청순",icon:"🎀",fail:"청순함만 쌓아서 너무 얌전해 보여요!"},{label:"러블리한 무드",short:"러블리",icon:"🍬",fail:"러블리만 가득해서 사탕 인간이 됐어요!"}],target:[60,40],done:"아이보리 니트, 완벽한 조화!"},{key:"bottom",title:"하의 고르기",say:"어울리는 하의를 골라보자!",art:l("t8"),pick:"outfit",pads:[{label:"플리츠 스커트",short:"스커트",icon:"👗",fail:"스커트만 고집해서 상의가 놀고 있어요!"},{label:"롱부츠",short:"부츠",icon:"👢",fail:"부츠만 신겨도 다리는 안 바뀌어요!"}],target:[70,30],done:"코디가 딱 맞아떨어졌어!"},{key:"voice",title:"목소리 다듬기",say:"아, 아— 마이크 테스트!",art:l("t8"),zoom:1.7,pads:[{label:"가벼운 숨",short:"숨",icon:"🌬️",fail:"숨만 들이쉬어서 말을 못 했어요!"},{label:"맑은 울림",short:"울림",icon:"🎵",fail:"울림만 넣어서 노래방 에코가 됐어요!"}],target:[50,50],done:"목소리가 반짝, 들리나요?"},{key:"motion",title:"미소녀 모션 연습",say:"몸짓 하나에도 분위기가 담겨!",art:l("t10"),pads:[{label:"윙크",short:"윙크",icon:"😉",fail:"윙크만 연습해서 눈이 경련나요!"},{label:"손끝 브이",short:"브이",icon:"✌️",fail:"브이만 흔들어서 손목이 아파요!"}],target:[50,50],done:"짜잔! 완벽한 모션."},{key:"style",title:"헤어스타일 정하기",say:"마지막! 운명의 헤어스타일은?",art:l("t11"),zoom:1.12,pads:[{label:"트윈테일",short:"트윈테일",icon:"🎀",fail:"트윈테일만 세 번 풀었다 묶어서 머리가 뻣뻣!"},{label:"앞머리 컷",short:"앞머리",icon:"✂️",fail:"앞머리를 너무 잘라서 눈이 안 보여요!"}],target:[60,40],done:"두 갈래 리본, 완성이다!"}],K=[{id:"skirt",label:"플리츠 스커트 + 롱부츠",icon:"👗",ok:!0},{id:"suit",label:"남자 정장 바지",icon:"👔",bad:!0},{id:"cargo",label:"남자 카고 바지",icon:"🩳",bad:!0,note:"주머니만 열두 개"}],M={poster:l("poster"),arrow:l("arrow"),before:l("hero_m"),after:l("t6"),final:l("t11"),pick:l("t8"),badEnd:l("bad")},ht=[l("poster"),l("t1"),l("t2"),l("t3"),l("t4")],gt="./audio/bgm_kawaii_8bit.mp3",ct="bishoujo-mute-v4";let d=null,$=!1,Y=.32,R=null,v=null;try{$=localStorage.getItem(ct)==="1"}catch{}function yt(){if(d)return d;d=new Audio(gt),d.loop=!0,d.preload="none",d.volume=0,d.id="bgm",d.setAttribute("playsinline",""),d.style.display="none";try{document.body.appendChild(d)}catch{}return d}function C(t,e){if(!d)return;clearInterval(R);const s=d.volume,n=Math.max(1,Math.round(e/40));let a=0;R=setInterval(()=>{if(a++,!d)return clearInterval(R);d.volume=Math.min(1,Math.max(0,s+(t-s)*(a/n))),a>=n&&clearInterval(R)},40)}function I(){return $}function A(){const t=yt();if($)return;const e=t.play();e&&e.catch&&e.catch(()=>{}),C(Y,1400)}function $t(){$=!$;try{localStorage.setItem(ct,$?"1":"0")}catch{}return $?(C(0,220),setTimeout(()=>{d&&$&&d.pause()},280)):A(),$}function rt(t=.07,e=420){C(Math.min(Y,t),e)}function lt(t=900){$||C(Y,t)}function vt(t=1600){d&&(C(0,t),setTimeout(()=>{d&&d.volume<.02&&d.pause()},t+120))}function U(){try{v=v||new(window.AudioContext||window.webkitAudioContext),v.state==="suspended"&&v.resume()}catch{}}function L(t=720,e=.07,s="sine",n=.05){try{if(!v)return;const a=v.createOscillator(),o=v.createGain();a.type=s,a.frequency.value=t,o.gain.value=n,a.connect(o),o.connect(v.destination),a.start(),o.gain.exponentialRampToValueAtTime(1e-4,v.currentTime+e),a.stop(v.currentTime+e+.02)}catch{}}function H(t,e=90){t.forEach(([s,n,a],o)=>setTimeout(()=>L(s,.14,a||"triangle",.055),o*e+(n||0)))}const i=document.getElementById("app"),Q="bishoujo-save-v4",it="bishoujo-best-v4",x=["#ff4f9a","#ff9f3d","#7b5bd6"],kt=[660,880,520];let c={step:0,sec:0},b=[],T=!1,F=null,J=null,st=null;const wt=()=>{try{return JSON.parse(localStorage.getItem(Q))}catch{return null}},P=()=>{try{localStorage.setItem(Q,JSON.stringify(c))}catch{}},W=()=>{try{localStorage.removeItem(Q)}catch{}},V=()=>{try{return Number(localStorage.getItem(it))||0}catch{return 0}},St=t=>{try{(!V()||t<V())&&localStorage.setItem(it,String(t))}catch{}},N=t=>`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`,_=t=>{try{navigator.vibrate?.(t)}catch{}},y=t=>String(t).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),k=t=>t.reduce((e,s)=>e+s,0);function q(t){clearInterval(st),t&&(st=setInterval(()=>{c.sec++;const e=document.querySelector(".time");e&&(e.textContent=N(c.sec))},1e3))}function nt(t){const e=t.length,s=t.map(r=>r*w/100),n=s.map(r=>Math.floor(r+1e-4)),a=w-k(n),o=s.map((r,p)=>[r-n[p],p]).sort((r,p)=>p[0]-r[0]);for(let r=0;r<a;r++)n[o[r%e][1]]++;return n}function j(t){const e=k(t);return e?t.map(s=>s/e*100):t.map(()=>0)}function dt(t,e){return j(t).every((n,a)=>Math.abs(n-e[a])<=X)}function Z(){q(!1),T=!1;const t=wt();i.innerHTML=`
  <main class="home">
    <button class="mute" data-a="mute" aria-label="BGM 켜기/끄기" aria-pressed="${I()}"><span>${I()?"🔇":"🔊"}</span></button>
    <div class="poster-wrap">
      <img class="poster" src="${M.poster}" alt="미소녀 되기 대작전" width="900" height="993">
    </div>
    <div class="home-foot">
      <button class="btn primary big" data-a="new">지금, 미소녀로 변신하기!</button>
      ${t&&t.step>0&&t.step<g.length?`<button class="btn ghost" data-a="cont">이어하기 · ${ot[t.step]||t.step+1} 번째 관리부터</button>`:""}
      <p class="home-credit">ⓒ ifmst</p>
    </div>
  </main>`,i.querySelector("[data-a=new]").onclick=()=>{U(),A(),L(880,.08,"sine",.05),c={step:0,sec:0},W(),O()};const e=i.querySelector("[data-a=cont]");e&&(e.onclick=()=>{U(),A(),L(760,.08,"sine",.05),c=t,O()}),tt(),ht.forEach(s=>{const n=new Image;n.src=s})}function tt(){const t=i.querySelector("[data-a=mute]");t&&(t.onclick=()=>{U();const e=$t();t.setAttribute("aria-pressed",String(e));const s=t.querySelector("span");s&&(s.textContent=e?"🔇":"🔊"),e||A()})}function O(){b=g[c.step].pads.map(()=>0),T=!1,q(!0),D()}function D(){const t=g[c.step],e=b,s=k(e);i.innerHTML=`
  <main class="play">
    <header class="bar">
      <span class="chip">${ot[c.step]||c.step+1} 번째</span>
      <span class="time">${N(c.sec)}</span>
      <button class="icn" data-a="mute" aria-label="BGM 켜기/끄기" aria-pressed="${I()}"><span>${I()?"🔇":"🔊"}</span></button>
      <button class="icn" data-a="home" aria-label="처음으로">✕</button>
    </header>
    <div class="dots">${g.map((n,a)=>`<i class="${a<c.step?"on":a===c.step?"now":""}"></i>`).join("")}</div>
    <section class="stage">
      <p class="say">${y(t.say)}</p>
      <div class="frame" id="frame">
        <img class="art" id="art" src="${t.art}" style="transform:scale(${t.zoom||1})" alt="">
        <span class="glow"></span>
        <span class="spark s1">✦</span><span class="spark s2">✧</span><span class="spark s3">✦</span>
      </div>
    </section>
    <section class="mix">
      <div class="mix-head">
        <span class="tgt">목표 ${t.pads.map((n,a)=>`<b style="color:${x[a]}">${t.target[a]}</b>`).join("<i>:</i>")}</span>
        <span class="left">남은 <b id="left">${w-s}</b>번</span>
      </div>
      <div class="mix-bar-wrap" id="bar">${et(t,e)}</div>
      <div class="mix-now" id="now">${pt(e,t)}</div>
    </section>
    <section class="pads ${t.pads.length===3?"three":"two"}" id="pads">
      ${t.pads.map((n,a)=>`
        <button class="pad" data-pad="${a}" style="--c:${x[a]}" aria-label="${y(n.label)} 누르기">
          <em>${n.icon}</em><span>${y(n.label)}</span><small>×<b id="n${a}">${e[a]}</b></small>
        </button>`).join("")}
    </section>
    <p class="hint" id="hint">버튼을 <b>번갈아</b> 눌러 목표 비율을 맞춰요 · 꾹 누르면 계속</p>
  </main>`,i.querySelector("[data-a=home]").onclick=()=>{P(),S(),Z()},tt(),i.querySelectorAll(".pad").forEach(n=>{n.addEventListener("pointerdown",a=>{a.preventDefault(),Tt(+n.dataset.pad,a)}),n.addEventListener("pointerup",S),n.addEventListener("pointercancel",S),n.addEventListener("pointerleave",S),n.addEventListener("contextmenu",a=>a.preventDefault())})}function et(t,e){const s=j(e),n=t.target.map((p,u)=>`<i class="zone" style="left:${t.target.slice(0,u).reduce((m,h)=>m+h,0)}%;width:${p}%;background:${x[u]}"></i>`).join(""),a=e.map((p,u)=>`<i class="seg" data-seg="${u}" style="left:${s.slice(0,u).reduce((f,m)=>f+m,0)}%;width:${s[u]}%;background:${x[u]}"></i>`).join(""),o=t.target.slice(0,-1).map((p,u)=>`<i class="tick" style="left:${t.target.slice(0,u+1).reduce((m,h)=>m+h,0)}%"></i>`).join(""),r=k(e)?e.slice(0,-1).map((p,u)=>{const f=s.slice(0,u+1).reduce((h,E)=>h+E,0),m=t.target.slice(0,u+1).reduce((h,E)=>h+E,0);return`<b class="hand${Math.abs(f-m)<=X?" ok":""}" data-hand="${u}" style="left:${f}%"></b>`}).join(""):"";return`<div class="mix-bar">${n}${a}</div><div class="mix-markers">${o}${r}</div>`}function pt(t,e){const s=j(t),n=dt(t,e.target);return e.pads.map((a,o)=>`<span style="color:${x[o]}">${y(a.short)} ${Math.round(s[o])}%</span>`).join("<i>·</i>")+(k(t)&&n&&k(t)<w?'<b class="ok">균형 ✓</b>':"")}function Tt(t,e){S(),z(t,e),F=setTimeout(()=>{J=setInterval(()=>z(t,null),120)},200)}function S(){clearTimeout(F),clearInterval(J),F=null,J=null}function z(t,e){if(T||k(b)>=w)return;b[t]++;const s=g[c.step];_(9),L(kt[t]+k(b)*10,.05,"sine",.04),e&&It(e,"+1"),Et(s),k(b)>=w&&(T=!0,Mt(s))}function Et(t){const e=b,s=j(e),n=k(e),a=document.getElementById("bar");a&&n&&!a.querySelector(".hand")&&(a.innerHTML=et(t,e));const o=document.getElementById("left");o&&(o.textContent=String(w-n)),e.forEach((u,f)=>{const m=i.querySelector(`[data-seg="${f}"]`);m&&(m.style.left=`${s.slice(0,f).reduce((E,B)=>E+B,0)}%`,m.style.width=`${s[f]}%`);const h=document.getElementById("n"+f);h&&(h.textContent=String(u))}),t.target.slice(0,-1).forEach((u,f)=>{const m=i.querySelector(`[data-hand="${f}"]`);if(!m)return;const h=s.slice(0,f+1).reduce((B,G)=>B+G,0);m.style.left=`${h}%`;const E=t.target.slice(0,f+1).reduce((B,G)=>B+G,0);m.classList.toggle("ok",Math.abs(h-E)<=X)});const r=document.getElementById("now");r&&(r.innerHTML=pt(e,t));const p=document.getElementById("art");p&&(p.style.filter=`brightness(${1+.04*(n/w)}) saturate(${1+.12*(n/w)})`)}function Mt(t){if(dt(b,t.target)){H([[880],[1100],[1320]]);const o=document.getElementById("frame");o&&o.classList.add("done");const r=document.getElementById("hint");r&&(r.innerHTML=`<b>완성!</b> ${y(t.done)}`),i.querySelectorAll(".pad").forEach(p=>p.disabled=!0),P(),setTimeout(()=>{if(t.pick==="outfit")return ut();if(t.after==="ts")return mt();at()},1e3);return}const s=j(b);let n=0,a=-999;s.forEach((o,r)=>{const p=o-t.target[r];p>a&&(a=p,n=r)}),setTimeout(()=>Lt(t,n),260)}function It(t,e){const s=document.createElement("span");s.className="pop",s.textContent=e,s.style.left=`${t.clientX}px`,s.style.top=`${t.clientY}px`,s.style.color=x[0],document.body.appendChild(s),setTimeout(()=>s.remove(),620)}function at(){if(c.step++,b=g[c.step]?g[c.step].pads.map(()=>0):[],T=!1,c.step>=g.length)return bt();P(),D()}function Lt(t,e){S(),rt(.08,400),_(80),H([[300,0,"square"],[220,140,"square"]],120);const s=t.pads[e].fail;i.innerHTML=`
  <main class="play fail">
    <header class="bar"><span class="chip">배합 실패</span><span class="time">${N(c.sec)}</span>
      <button class="icn" data-a="mute" aria-label="BGM 켜기/끄기" aria-pressed="${I()}"><span>${I()?"🔇":"🔊"}</span></button>
      <button class="icn" data-a="home" aria-label="처음으로">✕</button></header>
    <section class="stage sad">
      <p class="say">괜찮아, 비율만 다시 맞추면 돼!</p>
      <div class="frame">
        <img class="art" src="${t.art}" style="transform:scale(${t.zoom||1})" alt="">
        <span class="stamp">탈락</span>
      </div>
    </section>
    <section class="mix-result">
      <div class="mix-bar-wrap read">${et(t,b)}</div>
      <p class="mix-cmp">${t.pads.map((n,a)=>`${y(n.short)} <b>${Math.round(j(b)[a])}</b><i>/${t.target[a]}</i>`).join(" &nbsp; ")}</p>
    </section>
    <section class="result">
      <h2>${y(s)}</h2>
      <p>목표는 <b>${t.pads.map((n,a)=>`${y(n.short)} ${t.target[a]}%`).join(" · ")}</b>였어요. 한쪽만 누르면 안 돼요!</p>
      <button class="btn plum" data-a="retry">이 단계 다시 하기</button>
    </section>
  </main>`,i.querySelector("[data-a=home]").onclick=()=>{P(),Z()},i.querySelector("[data-a=retry]").onclick=()=>{lt(),L(760,.08,"sine",.05),O()},tt()}function ut(){i.innerHTML=`
  <main class="pick">
    <p class="pick-top">코디 확정!</p>
    <div class="pick-art"><img src="${M.pick}" alt="코디를 고르는 중"></div>
    <h2 class="pick-title">이제 마지막 코디만 남았어요</h2>
    <div class="pick-list">
      ${K.map(t=>`<button class="pick-item ${t.bad?"bad":""}" data-o="${t.id}"><em>${t.icon}</em><span>${y(t.label)}</span>${t.note?`<small>${y(t.note)}</small>`:""}</button>`).join("")}
    </div>
  </main>`,i.querySelectorAll(".pick-item").forEach(t=>{t.onclick=()=>{const e=K.find(s=>s.id===t.dataset.o);if(L(e.bad?300:900,.1,e.bad?"square":"sine",.05),e.bad)return ft(e);at()}})}function ft(t){S(),q(!1),rt(.04,600),_(160),H([[440,0],[330,120],[247,260]],140),i.innerHTML=`
  <main class="play dark">
    <header class="bar"><span class="chip">BAD ENDING</span><span class="time">${N(c.sec)}</span><span></span></header>
    <section class="stage sad">
      <p class="say">어…? 마법이… 풀려버렸다…!</p>
      <div class="frame">
        <img class="art fadein" src="${M.badEnd}" alt="">
        <span class="glow dim"></span>
        <span class="stamp bad">변신 해제</span>
      </div>
    </section>
    <section class="result">
      <small>배드 엔딩 · ${y(t.label)}</small>
      <h2>변신이 풀려버렸어요</h2>
      <p>남자 옷을 입는 순간 지금까지의 노력이 원래대로 돌아갔어요. 미소녀의 완성은 예쁜 옷이에요!</p>
      <button class="btn plum" data-a="retry">이 단계 다시 하기</button>
      <button class="btn ghost" data-a="new">처음부터 다시 하기</button>
    </section>
  </main>`,i.querySelector("[data-a=retry]").onclick=()=>{lt(),c.step=7,b=g[7].pads.map(()=>0),T=!1,q(!0),D()},i.querySelector("[data-a=new]").onclick=()=>{W(),c={step:0,sec:0},O()}}function mt(){S(),_(220),H([[523],[659],[784],[1046,180]],110),i.innerHTML=`
  <main class="ts">
    <p class="ts-top">자기관리 게이지 MAX!</p>
    <div class="ts-art">
      <img class="a" src="${M.before}" alt="">
      <img class="b" src="${M.after}" alt="">
      <img class="arw" src="${M.arrow}" alt="">
      <i class="ring"></i>
    </div>
    <h2 class="ts-title">TS 변신!</h2>
    <p class="ts-sub">꾸준한 관리가 기적을 불렀어요</p>
    <button class="btn primary late" data-a="go">옷 고르러 가기</button>
  </main>`,i.querySelector("[data-a=go]").onclick=()=>{L(900,.08,"sine",.05),at()}}function bt(){q(!1),W(),_(240);const t=V();St(c.sec),vt(1400),H([[784],[988],[1175],[1568,220]],130),i.innerHTML=`
  <main class="end">
    <p class="ts-top">쨘—!</p>
    <div class="end-art">
      <img src="${M.final}" alt="변신 완료">
      <span class="tt l">✦</span><span class="tt r">✦</span>
      <i class="ring"></i>
    </div>
    <h2 class="ts-title">미소녀 변신 대성공!</h2>
    <p class="ts-sub">클리어 타임 <b>${N(c.sec)}</b>${t&&c.sec<t?" · 신기록!":""}</p>
    <div class="grow">
      <span class="grow-title">변신 타임라인</span>
      <div class="grow-row">
        ${["t2","t4","t6","t8","t11"].map((e,s)=>`<figure><img src="./img/${e}.webp" alt=""><figcaption>${["피부","라인","머리","코디","완성"][s]}</figcaption></figure>`).join("")}
      </div>
    </div>
    <button class="btn primary" data-a="new">처음부터 다시 하기</button>
  </main>`,i.querySelector("[data-a=new]").onclick=()=>{A(),c={step:0,sec:0},O()}}new URLSearchParams(location.search).has("debug")&&(window.__game={jump:t=>{c.step=t,c.sec=0,b=g[t].pads.map(()=>0),T=!1,q(!0),D()},press:(t,e=1)=>{for(let s=0;s<e;s++)z(t)},target:(t=c.step)=>nt(g[t].target),solve:()=>{nt(g[c.step].target).forEach((e,s)=>{for(let n=0;n<e;n++)z(s)})},ts:mt,end:bt,bad:()=>ft(K[1]),outfit:ut,state:()=>({...c,counts:[...b],locked:T,muted:I(),stepKey:g[c.step]?.key})});Z();
