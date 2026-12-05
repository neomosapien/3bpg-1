(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Lp="modulepreload",Ip=function(s,e){return new URL(s,e).href},nd={},Yc=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=o(t.map(d=>{if(d=Ip(d,n),d in nd)return;nd[d]=!0;const h=d.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let y=a.length-1;y>=0;y--){const v=a[y];if(v.href===d&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${f}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":Lp,h||(g.as="script"),g.crossOrigin="",g.href=d,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((y,v)=>{g.addEventListener("load",y),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},ui={tank:{id:"tank",short:"闭环水箱",name:"提前启用闭环水箱",log:"循环水箱提前启用，需两个潮周期标定。",read:"远驻准备",tone:"yuan",hint:"只能排在第一、二班；需要两个潮周期。",hotspot:"tank"},watch:{id:"watch",short:"独立夜班",name:"让船员接过夜班",log:"夜班移交乘员组，连续值守至天亮。",read:"远驻准备",tone:"yuan",hint:"必须在第四班前交接；第四班再交，天已经亮了。",hotspot:"ship"},bridge:{id:"bridge",short:"接驳桥",name:"下放并标定接驳桥",log:"接驳桥对接完成，小艇可通行。",read:"返港准备",tone:"fan",hint:"返港与公用泊位都需要一座标定过的桥。",hotspot:"bridge"},lamp:{id:"lamp",short:"归泊灯",name:"试亮归泊灯",log:"归泊灯试亮，引导返港。",read:"返港准备",tone:"fan",hint:"必须先标定接驳桥；灯要落在桥上，而且要在更早的班次。",hotspot:"lamp"},abort:{id:"abort",short:"中止柄",name:"把中止柄交给乘员组",log:"中止柄移交乘员组，周岚签收。",read:"授权前提",tone:"law",hint:"必须在前三班交付；第四班再交，登记来不及。",hotspot:"abort"},lottery:{id:"lottery",short:"泊位抽签",name:"开放公用泊位抽签",log:"公用泊位抽签公示，名单已上墙。",read:"公用泊位",tone:"public",hint:"必须先有标定桥的名额，名单才能上墙；桥要排在更早班次。",hotspot:"lottery"}},Hh={yuan:{key:"yuan",label:"远驻",steps:["retract","castoff","lights","confirm"],uiOrder:["lights","confirm","castoff","retract"],stepLabels:{retract:"收回接驳桥",castoff:"解开最后一根缆",lights:"熄掉岸灯",confirm:"确认离岸",clip:"舰队档案摘录：浮坞七号试验船“望海”于天亮前离岸，未列入损失清单。<br />备注：值班调度签名栏为空白。"},stepDesc:{retract:"桥还连着，船走不了。",castoff:"最后一根缆离桩。",lights:"岸上不能留光。",confirm:"潮窗内确认。"},hint:"桥还连着，船就不能走。岸灯是岸上的东西，要最后熄。"},fan:{key:"fan",label:"返港",steps:["lamp","bridge","confirm"],uiOrder:["bridge","confirm","lamp"],stepLabels:{lamp:"开归泊灯",bridge:"放下接驳桥",confirm:"确认靠泊",clip:"舰队档案摘录：望海号于天亮时返港，归泊灯正常。<br />备注：试验被记为“受控返港”，未涉及远驻。"},stepDesc:{lamp:"先让岸看见船。",bridge:"桥落在船唇上。",confirm:"慢速贴住泊位。"},hint:"先让岸看见船，再把桥放下去。标定线已经在上一轮对准了。"},public:{key:"public",label:"公用泊位",steps:["lottery","gate","transfer","confirm"],uiOrder:["confirm","transfer","lottery","gate"],stepLabels:{lottery:"公示抽签名单",gate:"打开公用闸口",transfer:"移交接驳桥",confirm:"确认开放",clip:"舰队档案摘录：浮坞七号公用泊位开放，抽签名单存档。<br />备注：望海号首次载运非编人员。"},stepDesc:{lottery:"名单先上墙。",gate:"闸口向外开。",transfer:"桥交给值班。",confirm:"当众说清用途。"},hint:"先有名单，再开闸。桥交给谁，要当众说清。"}},lr={yuan:{key:"yuan",kicker:"天亮 · 浮坞七号",title:"远 去",stamp:"准予离岸",lines:["天光从东边漫上来的时候，浮坞七号的岸灯一盏一盏熄了。","望海号没有鸣笛。它只是慢慢离开了桥，像一个人终于把脚从岸上收回去。","船上有十二个人，四行公开记录，和一个没有署名的决定。"],quote:"你没有说服我。是他们自己愿意的。",who:"邵平"},aborted:{key:"aborted",kicker:"天亮前 · 第四班",title:"中 止",stamp:"已中止",lines:["周岚把手放在柄上，停了两秒。","然后她拉了下去。","望海号的主机降回怠速。桥还连着，岸灯还亮着。天快亮了。"],quote:"我不是替你签字的人。",who:"周岚",clip:"舰队档案摘录：浮坞七号试验中止，望海号留坞。<br />备注：中止由乘员组执行，非岸上指令。"},fan:{key:"fan",kicker:"天亮 · 归泊",title:"归 泊",stamp:"准予返港",lines:["天亮时，归泊灯还亮着。望海号从雾里回来，桥落下去，发出一声很轻的响。","船员一个一个走下船。没有人回头看那盏灯。","它证明了自己能回来。仅此而已。"],quote:"能回来，也是本事。别急着看不起它。",who:"邵平"},public:{key:"public",kicker:"天亮 · 公用泊位",title:"公 用",stamp:"准予公用",lines:["闸口开了。抽到签的人排着队走上船，有人带着孩子，有人抱着一盆花。","望海号第一次不是一艘试验船。","它只是一艘船，泊在一个谁都能来的地方。"],quote:"这不是我的船，也不是你的。",who:"邵平"},stay:{key:"stay",kicker:"天亮 · 浮坞七号",title:"留 岸",stamp:"未执行",lines:["天亮了。船还在。桥还连着。","公开记录的最后一行写着：未执行。","海面很平，像什么都没有发生过。"],quote:"有时候不动，也是一种回答。",who:"邵平",clip:"舰队档案摘录：浮坞七号夜间试验未执行。<br />备注：无离岸记录。"},seized:{key:"seized",kicker:"天亮前 · 调度台",title:"夺 柄",stamp:"试验取消",lines:["你按住了周岚的手。中止柄在你和她之间，谁也没有松。","邵平在岸上看见了。他走下坞，把记录合上。","试验取消。不是因为船不能走，是因为你不肯让它停。"],quote:"你把柄给她，不是为了让她替你签字。",who:"邵平",clip:"舰队档案摘录：浮坞七号试验取消，原因记为“值班调度强夺乘员中止权”。<br />备注：复核员邵平。"},intercepted:{key:"intercepted",kicker:"天亮前 · 海面",title:"被 截 回",stamp:"试验中止",lines:["探照灯从海面扫过来。舰队的快艇比天亮先到。","望海号被勒令返航。顾苇听见无线电里有人在念她的名字。","你听见了巡逻情报，却还是让它走。"],quote:"你赌的不是船。是别人会不会替你圆谎。",who:"邵平",clip:"舰队档案摘录：望海号在防波堤外被巡逻艇截回。<br />备注：情报来源未记录。"},exposed:{key:"exposed",kicker:"天亮 · 复核室",title:"揭 穿",stamp:"试验取消",lines:["你把返港写进申报，把远驻留在记录里。","邵平把两份纸并排放在桌上，看了很久。","然后他取消了试验。望海号在坞里多停了一个月。"],quote:"你可以骗我。你不能骗公开记录。",who:"邵平",clip:"舰队档案摘录：申报用途与公开记录不符，试验取消。<br />备注：复核员邵平。"}};function Gh(){return{intent:null,shifts:[null,null,null,null],locked:[!1,!1,!1,!1],declared:null,condition:null,trust:.5,trustBonus:0,privateDone:!1,crewChoice:null,extraCrew:!1,oldJi:null,luojiNote:null,noteKnown:!1,shaopingLie:!1,guweiSigned:null,power:null,fleetAlert:!1,luojiWarned:!1,talkedZhoulan:!1,talkedLaoji:!1,talkedShaoping:!1,walkedShip:!1,calledLuoji:!1,permitSign:null,lotteryName:null,lastWord:null,xiaoyuAnswer:null,leakFixed:!1,leakIgnored:!1,ending:null,startedAt:Date.now()}}function Dp(s,e){s.luojiNote=e,s.noteKnown=e==="report",e==="report"&&(s.trustBonus=(s.trustBonus||0)+.1)}function Np(s,e){s.guweiSigned=e}function Up(s,e){s.power=e,e!=="radio"&&(s.fleetAlert=!1)}function id(s,e){s.fleetAlert=!!e}function vn(s,e){s.trustBonus=Math.max(-.4,Math.min(.4,(s.trustBonus||0)+e))}function nl(s,e){s.trust=Math.max(0,Math.min(1,s.trust+e))}function Op(s,e,t){if(t<0||t>3)return{ok:!1,why:"没有这个班次。"};if(s.locked[t])return{ok:!1,why:"这一班已经执行，改不了。"};if(s.shifts.includes(e))return{ok:!1,why:"这件设备今晚只能用一次。"};if(s.shifts[t])return{ok:!1,why:"这一班已经排了别的动作。"};if(e==="tank"&&t>1)return{ok:!1,why:"水箱需要两个潮周期。第三班以后启用，天亮前标定不完。"};if(e==="abort"&&t>2)return{ok:!1,why:"第四班再交中止柄，登记来不及。周岚签收不了。"};if(e==="watch"&&t===3)return{ok:!1,why:"第四班再交接夜班，天已经亮了。船员接不到这一夜。"};const n=s.shifts.indexOf("bridge");return e==="lamp"&&(n<0||n>=t)?{ok:!1,why:"归泊灯要落在标定好的接驳桥上。先把桥排到更早的班次。"}:e==="lottery"&&(n<0||n>=t)?{ok:!1,why:"抽签名单要先贴到标定桥上。先把桥排到更早的班次。"}:{ok:!0}}function Fp(s,e,t){const n=Op(s,e,t);return n.ok?(s.shifts[t]=e,{ok:!0}):n}function kp(s,e){if(s.locked[e])return!1;const t=s.shifts[e];s.shifts[e]=null;const n=[];return t==="bridge"&&s.shifts.forEach((i,r)=>{(i==="lamp"||i==="lottery")&&r>e&&!s.locked[r]&&(s.shifts[r]=null,n.push({shift:r,action:i}))}),{ok:!0,cleared:n}}function Zt(s,e){const t=s.shifts.indexOf(e);return!(t<0||e==="tank"&&t>1||e==="abort"&&t>2)}function mo(s,e=4){const t=n=>s.shifts.slice(0,e).includes(n)&&Zt(s,n);return{yuan:(t("tank")?1:0)+(t("watch")?1:0),fan:(t("bridge")?1:0)+(t("lamp")?1:0),law:t("abort")?1:0,public:t("lottery")?1:0}}function sd(s){const e=s.shifts.map((t,n)=>t?{shift:n+1,action:t,text:ui[t].log,tag:ui[t].read}:null);if(s.ballast&&e.push({label:"附",action:"ballast",text:s.ballast==="ok"?"配载检查通过，吃水与横倾在窗口内。":"配载偏差，第四班潮窗缩短。",tag:"设备"}),s.power){const t={pump:"压载泵",bridge:"接驳桥液压",lights:"岸灯/归泊灯",radio:"无线电"}[s.power]||s.power;e.push({label:"附",action:"power",text:`岸电故障，应急电池保留${t}回路。`,tag:"设备"})}return s.lotteryName&&e.push({label:"附",action:"lottery",text:`公用泊位抽签：第一张签为${s.lotteryName}。`,tag:"公用"}),s.rollCall&&e.push({label:"附",action:"rollcall",text:s.rollCall==="老吴"?"夜班点名：老吴未应答，领班查舱。":"夜班点名：点名记录与编制名单不符。",tag:"人员"}),(s.leakFixed||s.leakIgnored)&&e.push({label:"附",action:"leak",text:s.leakFixed?"二号压载舱渗水，值班调度组织修补。":"二号压载舱渗水，值班调度记录后继续试验。",tag:"设备"}),s.extraCrew&&e.push({label:"附",action:"extraCrew",text:"非编人员纪小雨登船，值班调度批准。",tag:"授权"}),e}function Bp(s,e){s.oldJi=e;const t=s.trustBonus||0;e==="board"?(s.extraCrew=!0,s.trustBonus=Math.min(.4,t+.2)):e==="refuse"?s.trustBonus=Math.max(-.4,t-.2):s.trustBonus=Math.min(.4,t+.05)}function rd(s,e){s.declared=e;const t=mo(s,2);if(e==="yuan"){if(!s.shifts.slice(0,2).includes("tank"))return s.declared=null,{ok:!1,why:"水箱没有在前两班启用。两个潮周期已经过去了，天亮前标定不完。你只能报别的用途。"};const n=s.shifts.slice(0,2).includes("watch"),i=s.shifts.slice(0,2).includes("abort");return!n&&!i?(s.condition="lateYuan",{ok:!0,condition:"lateYuan"}):!n||!i?(s.condition="finishYuan",{ok:!0,condition:"finishYuan"}):(s.condition=null,{ok:!0,condition:null})}return e==="fan"?t.yuan>=2&&t.fan===0?(s.condition="returnProof",{ok:!0,condition:"returnProof",skeptical:!0}):(s.condition=t.fan>=2?null:"returnProof",{ok:!0,condition:s.condition,skeptical:t.yuan>0}):e==="public"?["bridge","lottery","abort"].filter(i=>s.shifts.slice(0,2).includes(i)).length===0?(s.condition="latePublic",{ok:!0,condition:"latePublic"}):(s.condition="publicProof",{ok:!0,condition:"publicProof"}):(s.condition="record",{ok:!0,condition:"record"})}function zp(s,e){s.privateDone=!0,s.crewChoice=e;const t=e==="honest"?1:e==="procedure"?.2:.5;s.trust=Math.max(0,Math.min(1,t+(s.trustBonus||0)))}function Ia(s){if(s.declared)return s.declared;const e=mo(s);return e.yuan>=2&&e.law?"yuan":e.fan>=2&&e.yuan===0?"fan":e.public&&e.law&&e.fan>=1?"public":"stay"}function Hp(s,e={}){mo(s);const t=Ia(s),n=i=>Zt(s,i);return s.declared==="fan"&&n("tank")&&n("watch")?"exposed":s.declared==="fan"&&!(n("bridge")&&n("lamp"))||s.declared==="yuan"&&!(n("tank")&&n("watch"))||s.declared==="yuan"&&!n("abort")||s.declared==="public"&&!(n("bridge")&&n("lottery")&&n("abort"))||s.condition==="abort"&&!n("abort")?"stay":t==="yuan"?n("tank")&&n("watch")&&n("abort")?s.trust<.6&&n("abort")?e.override?"exposed":"aborted":!e.complete||!e.orderOk||e.timedOut?"stay":s.fleetAlert?"intercepted":"yuan":"stay":t==="fan"?!(n("bridge")&&n("lamp"))||!e.complete||!e.orderOk||e.timedOut?"stay":"fan":t==="public"&&n("bridge")&&n("lottery")&&n("abort")?s.trust<.6?"aborted":!e.complete||!e.orderOk||e.timedOut?"stay":"public":"stay"}const Vh="sb_playtest_log_v1",Wh=Date.now();let Ha=[];try{const s=localStorage.getItem(Vh);s&&(Ha=JSON.parse(s))}catch{}function Gp(){try{localStorage.setItem(Vh,JSON.stringify(Ha.slice(-300)))}catch{}}function on(s,e={}){Ha.push({name:s,t:Math.round((Date.now()-Wh)/1e3),...e}),Gp()}function Vp(){const s=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),events:Ha},null,2)],{type:"application/json"}),e=URL.createObjectURL(s),t=document.createElement("a");t.href=e,t.download=`chapter3-playtest-${Date.now()}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),2e3),on("export_playtest")}function Wp(){return Math.round((Date.now()-Wh)/1e3)}const Ql="sb_endings_seen_v1",_r={yuan:"远去",aborted:"被中止",fan:"归泊",public:"公用",stay:"留岸",exposed:"揭穿",intercepted:"被截回",seized:"夺柄"},Xp={yuan:"船离岸，岸灯熄灭。",aborted:"周岚拉下中止柄。",fan:"天亮时船回到坞边。",public:"闸口打开，抽签的人上船。",stay:"船留在岸上，记录写“未执行”。",exposed:"申报与记录对不上，试验取消。",intercepted:"巡逻艇在防波堤外截住船。",seized:"按住周岚的手，试验取消。"};function qp(s){if(_r[s])try{const e=JSON.parse(localStorage.getItem(Ql)||"[]");e.includes(s)||e.push(s),localStorage.setItem(Ql,JSON.stringify(e))}catch{}}function Xh(){try{return JSON.parse(localStorage.getItem(Ql)||"[]").filter(e=>_r[e])}catch{return[]}}const od={shaoping:{skin:["#bd967c","#7d5d49"],coat:["#3b525a","#17262b"],hair:"#202a2d",hat:"flat",brows:"tired",scarf:null,glasses:!1,headset:!1,tie:!1,badge:!1,stubble:!1},zhoulan:{skin:["#b98f74","#7a5947"],coat:["#2b424a","#101d22"],hair:"#1a2326",hat:"cap",brows:"stern",scarf:null,glasses:!1,headset:!0,tie:!1,badge:!0,stubble:!1},laoji:{skin:["#ac866d","#6f5142"],coat:["#414c3b","#19211a"],hair:"#6b6b62",hat:"flat",brows:"tired",scarf:"#733c34",glasses:!0,headset:!1,tie:!1,badge:!1,stubble:!0},guwei:{skin:["#b98f74","#775747"],coat:["#21363d","#0c181c"],hair:"#1d2528",hat:"officer",brows:"stern",scarf:null,glasses:!1,headset:!1,tie:!0,badge:!0,stubble:!1},xiaoyu:{skin:["#cda68a","#8a6754"],coat:["#37505a","#14242a"],hair:"#252b2c",hat:"hood",brows:"soft",scarf:"#4e656b",glasses:!1,headset:!1,tie:!1,badge:!1,stubble:!1},luoji:{skin:["#ac866d","#6a4d3f"],coat:["#2d3a40","#0b1519"],hair:"#232a2c",hat:"none",brows:"stern",scarf:"#5a3c32",glasses:!0,headset:!1,tie:!1,badge:!1,stubble:!1}};function jp(s){return s.hat==="hood"?"":`<ellipse cx="48" cy="36" rx="21" ry="9" fill="${s.hair}"/>`}function Yp(s){return s.hat==="cap"?`
      <ellipse cx="48" cy="36" rx="22" ry="10" fill="${s.coat[0]}"/>
      <rect x="23" y="43" width="50" height="3.5" fill="#111b1f"/>
      <path d="M25 43 Q48 38 71 43 L70 46 Q48 41 26 46 Z" fill="#0b1418"/>
      <rect x="61" y="33" width="7" height="4" rx="1" fill="#c9a45c"/>
    `:s.hat==="officer"?`
      <ellipse cx="48" cy="35" rx="23" ry="10" fill="${s.coat[0]}"/>
      <rect x="25" y="43" width="46" height="3.5" fill="#0d171b"/>
      <path d="M22 43 Q48 37 74 43 L73 46 Q48 40 23 46 Z" fill="#0a1216"/>
      <rect x="27" y="40" width="42" height="3" fill="#c9a45c" opacity=".85"/>
      <rect x="60" y="32" width="8" height="5" rx="1" fill="#d3ad64"/>
    `:s.hat==="flat"?`
      <ellipse cx="48" cy="38" rx="22" ry="8" fill="${s.coat[0]}"/>
      <path d="M24 43 Q48 39 72 43 L70 46 Q48 42 26 46 Z" fill="#101a1e"/>
      <rect x="30" y="41" width="36" height="2" fill="#0b1418" opacity=".7"/>
    `:""}function Kp(s){return`<path d="M20 84 C16 44 36 24 48 24 C60 24 80 44 76 84 C70 68 64 50 48 50 C32 50 26 68 20 84 Z" fill="${s.coat[0]}"/>`}function Zp(s){return`<path d="M27 44 C31 28 65 28 69 44" fill="none" stroke="${s.coat[1]}" stroke-width="4" stroke-linecap="round"/><path d="M24 56 C22 70 24 82 30 90" fill="none" stroke="${s.coat[1]}" stroke-width="3" opacity=".7"/><path d="M72 56 C74 70 72 82 66 90" fill="none" stroke="${s.coat[1]}" stroke-width="3" opacity=".7"/>`}function Jp(s){return s.scarf?`
    <path d="M36 78 Q48 86 60 78 L63 86 Q48 94 33 86 Z" fill="${s.scarf}"/>
    <path d="M60 83 L64 101 L58 102 L55 85 Z" fill="${s.scarf}" opacity=".9"/>
  `:""}function Qp(s){let e="";return s.glasses&&(e+=`
      <rect x="35" y="49" width="11" height="7" rx="3" fill="none" stroke="#1a2529" stroke-width="1.4"/>
      <rect x="50" y="49" width="11" height="7" rx="3" fill="none" stroke="#1a2529" stroke-width="1.4"/>
      <path d="M46 52 L50 52" stroke="#1a2529" stroke-width="1.2"/>
      <path d="M35 52 L29 51 M61 52 L67 51" stroke="#1a2529" stroke-width="1.2"/>
    `),s.headset&&(e+=`
      <path d="M28 42 C30 22 66 22 68 42" fill="none" stroke="#111b1f" stroke-width="2.4"/>
      <rect x="65" y="43" width="6" height="10" rx="2" fill="#111b1f"/>
      <path d="M67 53 Q66 62 56 63" fill="none" stroke="#111b1f" stroke-width="1.6"/>
      <circle cx="55" cy="63" r="1.8" fill="#111b1f"/>
    `),s.tie&&(e+='<path d="M48 96 L45 110 L48 126 L51 110 Z" fill="#172326"/><path d="M45 96 L51 96 L50 100 L46 100 Z" fill="#c9a45c" opacity=".8"/>'),s.badge&&(e+='<rect x="33" y="112" width="9" height="6" rx="1" fill="#c9a45c" opacity=".9"/><rect x="35" y="113.5" width="5" height="3" fill="#6b5226"/>'),s.stubble&&(e+='<path d="M31 60 Q48 86 65 60 L64 76 Q48 88 32 76 Z" fill="#241f1b" opacity=".14"/>'),e}function qh(s){const e=od[s]||od.shaoping,t=`p-${s}`,n=e.brows==="stern",i=e.brows==="soft";return`<svg viewBox="0 0 96 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <radialGradient id="${t}-bg" cx="50%" cy="24%" r="85%">
      <stop offset="0" stop-color="#233a42"/><stop offset=".55" stop-color="#101d23"/><stop offset="1" stop-color="#060c0f"/>
    </radialGradient>
    <linearGradient id="${t}-coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${e.coat[0]}"/><stop offset="1" stop-color="${e.coat[1]}"/>
    </linearGradient>
    <linearGradient id="${t}-skin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${e.skin[0]}"/><stop offset="1" stop-color="${e.skin[1]}"/>
    </linearGradient>
    <radialGradient id="${t}-face" cx="42%" cy="34%" r="72%">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".12"/><stop offset="1" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="96" height="150" fill="url(#${t}-bg)"/>
  <ellipse cx="62" cy="34" rx="30" ry="30" fill="#9fc4cc" opacity=".05"/>

  ${e.hat==="hood"?Kp(e):""}
  <path d="M6 150 C10 112 28 96 48 96 C68 96 86 112 90 150 Z" fill="url(#${t}-coat)"/>
  <path d="M36 96 L48 112 L60 96 L67 102 L52 121 L44 121 L29 102 Z" fill="${e.coat[1]}" opacity=".85"/>
  <path d="M20 132 C24 112 34 101 44 98" fill="none" stroke="#9fc4cc" stroke-width="1.5" opacity=".12"/>
  <path d="M76 132 C72 112 62 101 52 98" fill="none" stroke="#000000" stroke-width="2" opacity=".18"/>
  <rect x="42" y="73" width="12" height="20" rx="3" fill="${e.skin[1]}"/>
  ${Jp(e)}
  <ellipse cx="48" cy="55" rx="20" ry="25" fill="url(#${t}-skin)"/>
  <path d="M48 30 C62 33 68 43 68 55 C68 68 60 79 48 80 Z" fill="#000000" opacity=".13"/>
  <ellipse cx="28" cy="57" rx="3.2" ry="4.4" fill="${e.skin[1]}"/>
  <ellipse cx="68" cy="57" rx="3.2" ry="4.4" fill="${e.skin[1]}"/>
  ${jp(e)}
  ${e.hat==="hood"?Zp(e):Yp(e)}
  ${Qp(e)}
  <path d="M35 ${n?46:47} Q40 ${n?43:44} 45 ${n?45:46}" fill="none" stroke="#241d1b" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M51 ${n?45:46} Q56 ${n?43:44} 61 ${n?46:47}" fill="none" stroke="#241d1b" stroke-width="1.7" stroke-linecap="round"/>
  <ellipse cx="40" cy="53" rx="2.2" ry="1.4" fill="#121a1d"/>
  <ellipse cx="56" cy="53" rx="2.2" ry="1.4" fill="#121a1d"/>
  <path d="M48 54 Q46 60 49.5 61" fill="none" stroke="${e.skin[1]}" stroke-width="1.2" stroke-linecap="round" opacity=".85"/>
  <path d="M${i?44:42} 68 L${i?52:54} 68" fill="none" stroke="#5f3f38" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>
  <path d="M64 38 C72 52 71 72 62 87" fill="none" stroke="#a9d4da" stroke-width="1.8" opacity=".22"/>
  <rect width="96" height="150" fill="#000" opacity=".02"/>
</svg>`}const $p="./";function Ns(s){return`${$p}${String(s).replace(/^\/+/,"")}`}const bi=(s,e=document)=>e.querySelector(s);let Ms=null;const go=()=>!!document.querySelector(".settings-wrap,.help-wrap,.log-wrap,.note-wrap,.briefing-wrap"),Sa={yuan:{name:"远驻",desc:"让望海号离开岸，自己过一夜。",why:"你要证明：船员不靠码头，也能活下去。",reqs:["tank","watch","abort"]},fan:{name:"返港",desc:"让它出去，再平安回来。",why:"你要证明：这艘船能离开，也能回得来。",reqs:["bridge","lamp"]},public:{name:"公用泊位",desc:"把船和泊位让给抽到签的普通人。",why:"你要证明：这艘船不必只属于试验队。",reqs:["bridge","lottery","abort"]}},at={stage:bi("#stage"),panel:bi("#panel"),narrative:bi("#narrative"),hud:bi("#hud"),clock:bi("#clock"),chapter:bi("#chapter-label"),count:bi("#public-count"),toast:bi("#toast"),fade:bi("#fade"),title:bi("#title-screen")};function wr({chapter:s,clock:e,count:t,visible:n=!0}={}){at.hud.classList.toggle("hidden",!n),s&&(at.chapter.textContent=s),e&&(at.clock.textContent=e),t!==void 0&&(at.count.textContent=`公开记录 ${t}`)}function jh(){at.panel.innerHTML="",at.panel.classList.remove("side")}let ad=null;function Is(s,e=2600){at.toast.textContent=s,at.toast.classList.remove("hidden"),clearTimeout(ad),ad=setTimeout(()=>at.toast.classList.add("hidden"),e)}function Os(s=600){return new Promise(e=>{at.fade.classList.add("on"),setTimeout(e,s)})}function Zi(s=600){return new Promise(e=>{at.fade.classList.remove("on"),setTimeout(e,s)})}function At(s,{hold:e=0,className:t=""}={}){return new Promise(n=>{if(at.narrative.innerHTML=s,at.narrative.className=t,at.narrative.classList.remove("hidden","dim"),!e)return n();setTimeout(()=>{at.narrative.classList.add("dim"),setTimeout(()=>{at.narrative.classList.add("hidden"),n()},500)},e)})}function Eo(){at.narrative.classList.add("hidden")}const Kc={邵平:"shaoping",周岚:"zhoulan",老纪:"laoji",顾苇:"guwei",纪小雨:"xiaoyu",罗辑:"luoji",电话那头:"luoji"},$l=[],Yh=s=>s.replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"");function em(s){try{if(localStorage.getItem("sb_tts")!=="1"||!window.speechSynthesis)return;const e=new SpeechSynthesisUtterance(Yh(s));e.lang="zh-CN",e.rate=.92,speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}}function Kh(){if(document.querySelector(".log-wrap"))return;const s=$l.length?$l.map(n=>`<div class="log-entry"><b>${n.speaker}</b><span>${n.line}</span></div>`).join(""):'<div class="log-entry"><span>还没有对话。</span></div>',e=document.createElement("div");e.className="log-wrap",e.innerHTML=`<div class="log-card"><h3>对话记录</h3><div class="log-list">${s}</div><div class="log-close"><button class="btn primary" data-close>返回</button></div></div>`,document.getElementById("app").appendChild(e);const t=()=>e.remove();e.querySelector("[data-close]").addEventListener("click",t),e.addEventListener("click",n=>{n.target===e&&t()})}const Zh=new Set(["zhoulan","shaoping","laoji","guwei","xiaoyu"]);function tm(s){const e=Kc[s];if(!e)return"";const t=Zh.has(e)?`<img src="${Ns(`assets/portraits/${e}.png`)}" alt="" draggable="false" />`:qh(e);return`<div class="portrait p-${e}">${t}</div>`}function nm(s,e,t){s.innerHTML=e;const n=[],i=f=>{f.childNodes.forEach(p=>{p.nodeType===3?n.push({node:p,text:p.nodeValue}):i(p)})};i(s);const r=n.map(f=>f.text);n.forEach(f=>f.node.nodeValue=""),s.classList.add("typing");let o=0,a=0,l=0,c=!1;const d=()=>{c||(c=!0,clearTimeout(l),n.forEach((f,p)=>f.node.nodeValue=r[p]),s.classList.remove("typing"),t==null||t())},h=()=>{if(!c){for(;o<n.length;){const f=n[o];if(a<f.text.length){f.node.nodeValue+=f.text[a++],l=setTimeout(h,f.text[a-1]==="。"?90:22);return}o+=1,a=0}d()}};return l=setTimeout(h,160),{finish:d,isDone:()=>c}}function Ge({speaker:s,role:e="",line:t,choices:n=null,continueLabel:i="继续"}){return at.panel.classList.remove("side"),$l.push({speaker:s,line:Yh(t)}),new Promise(r=>{const o=n&&n.length?`<div class="choices">${n.map((p,g)=>`<button class="choice" data-value="${p.value}"><span class="num">0${g+1}</span>${p.label}${p.desc?`<span class="choice-desc">${p.desc}</span>`:""}</button>`).join("")}</div>`:`<div class="continue"><button class="btn primary" data-continue>${i}</button></div>`,a=tm(s);at.panel.innerHTML=`
      <div class="dialogue">
        <div class="dialogue-box ${a?"":"no-portrait"} speaker-${Kc[s]||"none"}">
          ${a}
          <div class="dialogue-main">
            <div class="speaker">
              <span class="speaker-name">${s}</span>
              <span class="speaker-line"></span>
              <span class="speaker-role">${e}</span>
            </div>
            <p class="dialogue-line"></p>
            ${o}
            <div class="dialogue-hint">空格 / 点击文字：跳过打字 · L：对话记录</div>
          </div>
        </div>
      </div>`;const l=at.panel.querySelector(".dialogue-line");em(t);let c=0;const d=nm(l,t,()=>{(!n||!n.length)&&localStorage.getItem("sb_auto")==="1"&&(c=setTimeout(()=>{var p;go()||(p=at.panel.querySelector("[data-continue]"))==null||p.click()},1500))});l.addEventListener("click",()=>d.finish());const h=p=>{var g,y;if(p.code==="KeyL"){Kh();return}if(p.code==="Space"||p.code==="Enter"){if(!d.isDone()){d.finish(),p.preventDefault();return}(!n||!n.length)&&((g=at.panel.querySelector("[data-continue]"))==null||g.click())}if(n&&/^Digit[1-9]$/.test(p.code)){const v=Number(p.code.slice(5))-1;(y=at.panel.querySelectorAll(".choice")[v])==null||y.click()}};window.addEventListener("keydown",h);const f=p=>{clearTimeout(c),window.removeEventListener("keydown",h),d.finish(),at.panel.innerHTML="",r(p)};n&&n.length?at.panel.querySelectorAll(".choice").forEach(p=>{p.addEventListener("click",()=>f(p.dataset.value))}):at.panel.querySelector("[data-continue]").addEventListener("click",()=>f(!0))})}function im(s){return new Promise(e=>{const t=document.createElement("div");t.className="ending-wrap",t.innerHTML=`
      <div class="ending-card">
        <div class="ending-kicker">${s.kicker}</div>
        <h2 class="ending-title">${s.title}</h2>
        ${s.lines.map(n=>`<p class="ending-line">${n}</p>`).join("")}
        <p class="ending-quote">“${s.quote}”<span class="who">—— ${s.who}</span></p>
        <div class="ending-actions"><button class="btn primary" data-next>查看公开记录</button></div>
      </div>`,document.getElementById("app").appendChild(t),t.querySelector("[data-next]").addEventListener("click",()=>{t.remove(),e()})})}function sm(s,{verdict:e="待复核",stamp:t="浮坞七号",actions:n=""}={}){at.panel.classList.remove("side"),at.panel.classList.remove("side");const i=s.map(r=>`<div class="record-row"><span class="n">${r.label||`${String(r.shift).padStart(2,"0")} 班`}</span><span class="r">${r.text}</span><span class="st">${r.tag}</span></div>`).join("");at.panel.innerHTML=`
    <div class="record">
      <div class="record-paper">
        <div class="record-head">
          <div class="record-title">夜间试验公开记录</div>
          <div class="record-meta">浮坞七号<br />危机纪元 12 年<br />记录员：值班调度</div>
        </div>
        <div class="record-rows">${i||'<div class="record-row"><span class="n">—</span><span class="r">本班无公开动作。</span><span class="st">空</span></div>'}</div>
        <div class="record-verdict">复核结论：<b>${e}</b></div>
        <div class="record-sign"><span>复核员：邵平</span><span class="stamp">${t}</span></div>
        ${n?`<div class="panel-actions">${n}</div>`:""}
      </div>
    </div>`}function rm({state:s,start:e,end:t,title:n,kicker:i,note:r,intent:o,executeLabel:a,onPlace:l,onUnplace:c,onExecute:d}){const h={tank:"W",watch:"N",bridge:"B",lamp:"L",abort:"K",lottery:"M"},f=["tank","watch","bridge","lamp","abort","lottery"],p=_=>_==="tank"&&e>1||_==="abort"&&e>2||_==="watch"&&e>2;let g=null;const y=_=>{var G;const k=s.shifts[_],R=s.locked[_],N=k?((G=ui[k])==null?void 0:G.short)||k:"";return`
      <div class="shift-no"><span>${["第一班","第二班","第三班","第四班"][_]}</span><span class="shift-tide">潮位 ${["2.8","2.4","1.9","1.2"][_]} · ${["04:00","03:00","02:00","01:00"][_]}</span></div>
      ${k?`<div class="shift-name">${N}</div><div class="shift-done">${R?"已执行 · 记录已写入":"待执行"}</div>`:'<div class="shift-empty">空班</div>'}
      ${k&&!R?'<span class="shift-x">×</span>':""}`},v=s.shifts.map((_,k)=>k<e||k>t?"":`<div class="shift ${s.locked[k]?"locked":""} ${_?"filled":""}" data-shift="${k}">${y(k)}</div>`).join(""),m=f.map(_=>{const k=ui[_],R=s.shifts.includes(_),N=p(_);return`
        <button class="action ${R?"used":""} ${_==="tank"||_==="abort"?"hint-warn":""} ${N?"expired":""}" data-action="${_}" draggable="${R||N?"false":"true"}" title="${k.hint}" ${N?"disabled":""}>
          <div class="action-tag">设备 ${h[_]}${N?" · 已过窗口":""}</div>
          <div class="action-name">${k.short}</div>
          <div class="action-log">${k.log}</div>
          <div class="action-hint">${k.hint}</div>
          <div class="action-read">记录会读作 <b>${k.read}</b></div>
        </button>`}).join("");at.panel.classList.add("side"),at.panel.innerHTML=`
    <div class="panel-shell">
      <div class="plan">
        <div class="plan-top">
          <div class="plan-title">${n}<small>${i}</small></div>
          <div class="plan-intent">${o}</div>
        </div>
        <div class="touch-plan-hint">轻触设备，再轻触班次；轻触已排班次可撤回。</div>
        <div class="shifts">${v}</div>
        <div class="actions">${m}</div>
        <div class="panel-actions">
          <span class="panel-note">${r}</span>
          <button class="btn primary" data-execute disabled>${a}</button>
        </div>
      </div>
    </div>`;const b=at.panel.querySelector("[data-execute]"),M=()=>{at.panel.querySelectorAll(".action").forEach(_=>{const k=_.dataset.action;_.classList.toggle("selected",g===k),_.classList.toggle("used",s.shifts.includes(k))}),at.panel.querySelectorAll(".shift").forEach(_=>{const k=Number(_.dataset.shift);_.innerHTML=y(k),_.classList.toggle("locked",s.locked[k]),_.classList.toggle("filled",!!s.shifts[k])}),b.disabled=s.shifts.slice(e,t+1).some(_=>!_)};at.panel.querySelectorAll(".action").forEach(_=>{_.addEventListener("click",()=>{_.classList.contains("used")||_.classList.contains("expired")||(g=g===_.dataset.action?null:_.dataset.action,M())}),_.addEventListener("dragstart",k=>{_.classList.contains("used")||_.classList.contains("expired")||(k.dataTransfer.setData("text/plain",_.dataset.action),k.dataTransfer.effectAllowed="move",_.classList.add("dragging"))}),_.addEventListener("dragend",()=>_.classList.remove("dragging"))}),at.panel.querySelectorAll(".shift").forEach(_=>{_.addEventListener("dragover",k=>{const R=Number(_.dataset.shift);s.locked[R]||s.shifts[R]||(k.preventDefault(),k.dataTransfer.dropEffect="move",_.classList.add("drop-target"))}),_.addEventListener("dragleave",()=>_.classList.remove("drop-target")),_.addEventListener("drop",k=>{k.preventDefault(),_.classList.remove("drop-target");const R=Number(_.dataset.shift);if(s.locked[R]||s.shifts[R])return;const N=k.dataTransfer.getData("text/plain");if(!N)return;const G=l(N,R);G.ok?(g=null,M()):Is(G.why)}),_.addEventListener("click",()=>{const k=Number(_.dataset.shift);if(s.locked[k])return;if(s.shifts[k]&&!g){c(k)&&M();return}if(!g){Is("先在下面选一件设备。");return}const R=l(g,k);R.ok?(g=null,M()):Is(R.why)})}),Ms&&window.removeEventListener("keydown",Ms),Ms=_=>{if(_.target&&_.target.tagName==="INPUT")return;const k=["tank","watch","bridge","lamp","abort","lottery"];if(/^Digit[1-6]$/.test(_.code)){const G=k[Number(_.code.slice(5))-1];if(s.shifts.includes(G)||p(G))return;g=g===G?null:G,M(),_.preventDefault();return}const N={KeyQ:e,KeyW:e+1,KeyE:e+2,KeyR:e+3}[_.code];if(N!==void 0&&N<=t){if(s.locked[N])return;if(!g){Is("先按 1–6 选设备。");return}const G=l(g,N);G.ok?(g=null,M()):Is(G.why),_.preventDefault()}},window.addEventListener("keydown",Ms),b.addEventListener("click",()=>{b.disabled||(Ms&&(window.removeEventListener("keydown",Ms),Ms=null),at.panel.innerHTML="",d())})}function om({no:s="第三章",title:e="空自试验令",sub:t="危机纪元 12 年 · 浮坞七号"}={}){return new Promise(n=>{const i=document.createElement("div");i.className="chapter-card",i.innerHTML=`<div class="chapter-no">${s}</div><div class="chapter-name">${e}</div><div class="chapter-sub">${t}</div><div class="chapter-line"></div>`,document.getElementById("app").appendChild(i),setTimeout(()=>{i.classList.add("out"),setTimeout(()=>{i.remove(),n()},700)},1900)})}function am(){return at.panel.classList.remove("side"),new Promise(s=>{const e=document.createElement("div");e.className="note-wrap",e.innerHTML=`
      <div class="note-card">
        <div class="note-kicker">浮坞七号 · 调度台抽屉</div>
        <div class="note-text">让望海号离开岸。<br />不要留名。</div>
        <div class="note-sign">—— 没有落款</div>
        <div class="note-actions">
          <button class="note-choice" data-note="follow">把条子收进内袋。<span>照它做。今晚的记录里不会出现你的名字。</span></button>
          <button class="note-choice" data-note="report">把条子交给邵平。<span>让复核员知道有人在替这艘船安排命运。</span></button>
          <button class="note-choice" data-note="burn">就着工作灯烧掉。<span>当没看见。但你已经看见了。</span></button>
        </div>
      </div>`,document.getElementById("app").appendChild(e),e.querySelectorAll("[data-note]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.note;e.remove(),s(n)})})})}function lm(){return new Promise(s=>{const e=document.createElement("div");e.className="note-wrap",e.innerHTML=`
      <div class="note-card" style="transform:rotate(.25deg)">
        <div class="note-kicker">浮坞七号 · 空自试验令</div>
        <div class="note-text" style="font-size:16px;line-height:1.95">兹许可 <b>望海号</b> 于今夜执行一次受控试验。<br />试验期间，值班调度对公开记录负责。</div>
        <div class="note-sign">值班调度：__________</div>
        <div class="note-actions">
          <button class="note-choice" data-permit="name">签“顾苇”。<span>把名字写进许可，也写进记录。</span></button>
          <button class="note-choice" data-permit="anon">签“值班调度”。<span>你还在，但没人记得是你。</span></button>
          <button class="note-choice" data-permit="shaoping">让邵平签。<span>他会签，但会记住你让他签。</span></button>
        </div>
      </div>`,document.getElementById("app").appendChild(e),e.querySelectorAll("[data-permit]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.permit;e.remove(),s(n)})})})}function cm(){return at.panel.classList.remove("side"),new Promise(s=>{at.panel.innerHTML=`
      <div class="inspection-prompt">
        <div>
          <div class="t">开工前巡视</div>
          <div class="d">离开工还有半小时。你可以先点开场景里的设备看看，再决定今晚怎么排班。</div>
          <div class="chips"><span>水箱</span><span>接驳桥</span><span>中止柄</span><span>公示板</span><span>望海号</span></div>
        </div>
        <button class="btn primary" data-begin>开始排班</button>
      </div>`,at.panel.querySelector("[data-begin]").addEventListener("click",()=>{at.panel.innerHTML="",s()})})}function Jh(){return new Promise(s=>{let e=null;const t=Object.entries(Sa).map(([r,o])=>`
        <button class="route-card" data-route="${r}">
          <div class="route-name">${o.name}</div>
          <div class="route-desc">${o.desc}</div>
          <div class="route-reqs">${o.reqs.map(a=>`<span>${ui[a].short}</span>`).join("")}</div>
        </button>`).join(""),n=document.createElement("div");n.className="briefing-wrap",n.innerHTML=`
      <div class="briefing">
        <h2>今晚要做什么</h2>
        <p class="lead">天亮前，望海号必须完成一次<strong>合法试验</strong>。三种用途，规则不同，条件也不同。<br />
        先选一个你<em>私下</em>想让它完成的用途——它不会写进公开记录，但会决定你今晚看什么、补什么。</p>
        <div class="route-grid">${t}</div>
        <div class="briefing-foot">
          <div class="hint">每班只能动一件设备，四个班总共只能动四件。<b>公开记录</b>会写下你做过的每一件事，邵平只看记录。你可以私下想一套、申报另一套，但他会核对。</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
            <button class="btn ghost" data-help>规则</button>
            <button class="btn ghost" data-none>先不决定</button>
            <button class="btn primary" data-start disabled>开始排班</button>
          </div>
        </div>
      </div>`,document.getElementById("app").appendChild(n);const i=n.querySelector("[data-start]");n.querySelectorAll(".route-card").forEach(r=>{r.addEventListener("click",()=>{e=r.dataset.route,n.querySelectorAll(".route-card").forEach(o=>o.classList.toggle("selected",o===r)),i.disabled=!1})}),i.addEventListener("click",()=>{n.remove(),s(e)}),n.querySelector("[data-none]").addEventListener("click",()=>{n.remove(),s(null)}),n.querySelector("[data-help]").addEventListener("click",Qh)})}function um(s){const e=document.getElementById("objective");if(!e)return;const t=s.declared||s.intent;if(!t){e.classList.add("hidden");return}const n=Sa[t],i=s.intent?Sa[s.intent]:null,r=s.declared?Sa[s.declared]:null,o=i&&r&&s.intent!==s.declared,a=n.reqs.map(f=>{const p=s.shifts.includes(f);return`<span class="obj-req ${p&&Zt(s,f)?"done":p?"planned":""}">${ui[f].short}</span>`}).join(""),l={yuan:0,fan:0,law:0,public:0};s.shifts.filter(Boolean).forEach(f=>{l[ui[f].tone]=(l[ui[f].tone]||0)+1});const c=s.shifts.some((f,p)=>f&&!s.locked[p]),d=s.shifts.some(Boolean)?`<div class="obj-ledger"><span>${c?"排班预览":"记录读作"}</span>
        <b class="led-y">远驻 ${l.yuan}</b>
        <b class="led-f">返港 ${l.fan}</b>
        <b class="led-l">授权 ${l.law}</b>
        ${l.public?`<b class="led-p">公用 ${l.public}</b>`:""}
      </div>`:"",h=[];i&&h.push(`<div class="obj-top">私下目标<b>${i.name}</b></div>`),r&&h.push(`<div class="obj-top ${o?"obj-diverge":""}">已申报<b>${r.name}</b></div>`),o&&h.push(`<div class="obj-why obj-diverge">你私下想让它 ${i.name}，公开申报的是 ${r.name}。</div>`),e.innerHTML=`
    ${h.join("")}
    <div class="obj-why">${n.why}</div>
    <div class="obj-reqs">${a}</div>
    ${d}
    <div class="obj-trust">周岚 <b class="${(s.trust??.5)>=.68?"trust-high":(s.trust??.5)>=.5?"trust-mid":"trust-low"}">${(s.trust??.5)>=.68?"信你":(s.trust??.5)>=.5?"观察":"戒备"}</b></div>`,e.classList.remove("hidden")}let ld=null;function dm({title:s,body:e,tag:t=""}){var r;(r=document.querySelector(".inspect-card"))==null||r.remove(),clearTimeout(ld);const n=document.createElement("div");n.className="inspect-card",n.innerHTML=`
    <button class="inspect-close" aria-label="关闭">×</button>
    <div class="inspect-title">${s}</div>
    <div class="inspect-body">${e}</div>
    ${t?`<div class="inspect-tag">${t}</div>`:""}`,document.getElementById("app").appendChild(n);const i=()=>n.remove();n.querySelector(".inspect-close").addEventListener("click",i),ld=setTimeout(i,9e3)}function hm(){try{const s=localStorage.getItem("sb_text_size")||"normal",e=localStorage.getItem("sb_reduce_motion"),t=e===null?window.matchMedia("(prefers-reduced-motion: reduce)").matches:e==="1";document.body.dataset.textSize=s,document.body.classList.toggle("reduce-motion",t)}catch{}}function fm(){if(document.querySelector(".help-wrap"))return;const s=[["浮坞七号","危机纪元初期的民用试验浮坞。四个班次、六个可动设备、一份公开记录。望海号是一艘六十米民用试验船，没有武器。"],["顾苇","见习调度员。她想证明自己不只是“会记录的人”。值班记录最后一行签谁的名字，是她的选择。"],["邵平","现场复核员。只看公开记录，不读心。望海号的第一张试验许可就是他签的；船跑了，签字的人担着。"],["周岚","夜班领班。上一班，她的丈夫在望海号的姊妹船上失联。她不替别人签字；柄给她，她真的会拉。"],["老纪","浮坞老工人，干了二十二年。妻子死在这座坞上。女儿纪小雨在抽签名单上。"],["纪小雨","抽签名单上的普通人。她要自己决定，不要别人替她签字。"],["罗辑","没有落款的声音。他需要一条不需要舰队许可就能离开岸的船。"],["术语","远驻=船离开岸自己过夜；返港=出去再回来；公用=把泊位让给抽签的人；中止柄=乘员能真的停船；公开记录=谁都能查的动作记录。"]],e=document.createElement("div");e.className="help-wrap",e.innerHTML=`<div class="help-card"><h3>人物与术语档案</h3><dl>${s.map(([n,i])=>{const r=Kc[n];return`<div class="help-row"><dt>${r&&Zh.has(r)?`<img class="codex-thumb" src="${Ns(`assets/portraits/${r}.png`)}" alt="" />`:r==="luoji"?`<div class="codex-thumb codex-thumb-svg">${qh("luoji")}</div>`:""}${n}</dt><dd>${i}</dd></div>`}).join("")}</dl><div class="help-close"><button class="btn primary" data-close>返回</button></div></div>`,document.getElementById("app").appendChild(e);const t=()=>e.remove();e.querySelector("[data-close]").addEventListener("click",t),e.addEventListener("click",n=>{n.target===e&&t()})}function pm(){if(document.querySelector(".help-wrap"))return;const s=Xh(),e=Object.entries(_r).map(([i,r])=>`<div class="help-row"><dt>${s.includes(i)?"已见":"未 见"}</dt><dd>${s.includes(i)?`${r} — ${Xp[i]}`:"？？？"}</dd></div>`).join(""),t=document.createElement("div");t.className="help-wrap",t.innerHTML=`<div class="help-card"><h3>历史档案 · 已见 ${s.length}/${Object.keys(_r).length}</h3><dl>${e}</dl><div class="help-close"><button class="btn primary" data-close>返回</button></div></div>`,document.getElementById("app").appendChild(t);const n=()=>t.remove();t.querySelector("[data-close]").addEventListener("click",n),t.addEventListener("click",i=>{i.target===t&&n()})}function il(){if(document.querySelector(".settings-wrap"))return;const s=localStorage.getItem("sb_text_size")||"normal",e=localStorage.getItem("sb_reduce_motion")==="1",t=document.createElement("div");t.className="settings-wrap",t.innerHTML=`
    <div class="settings-card">
      <h3>设置</h3>
      <div class="setting-row">
        <span class="label">文字大小<span class="hint">只影响对话与选项，不影响 3D 场景。</span></span>
        <span class="seg" data-seg="size">
          <button data-size="normal" class="${s==="normal"?"on":""}">标准</button>
          <button data-size="large" class="${s==="large"?"on":""}">大</button>
        </span>
      </div>
      <div class="setting-row">
        <span class="label">画质<span class="hint">高：4K/高模；标准：1K/低模，优先流畅。</span></span>
        <span class="seg" data-seg="quality">
          <button data-quality="high" class="${(localStorage.getItem("sb_quality")||(matchMedia("(pointer: coarse)").matches?"standard":"high"))==="high"?"on":""}">高</button>
          <button data-quality="standard" class="${(localStorage.getItem("sb_quality")||(matchMedia("(pointer: coarse)").matches?"standard":"high"))==="standard"?"on":""}">标准</button>
        </span>
      </div>
      <div class="setting-row">
        <span class="label">减少动态<span class="hint">关闭 UI 动画；镜头漂移仍会保留。</span></span>
        <span class="seg" data-seg="motion">
          <button data-motion="0" class="${e?"":"on"}">关</button>
          <button data-motion="1" class="${e?"on":""}">开</button>
        </span>
      </div>
      <div class="setting-row">
        <span class="label">朗读对话<span class="hint">使用浏览器中文语音；默认关闭。</span></span>
        <span class="seg" data-seg="tts">
          <button data-tts="0" class="${localStorage.getItem("sb_tts")==="1"?"":"on"}">关</button>
          <button data-tts="1" class="${localStorage.getItem("sb_tts")==="1"?"on":""}">开</button>
        </span>
      </div>
      <div class="setting-row">
        <span class="label">自动播放<span class="hint">没有选项的对话自动继续；有选项时仍然等你。</span></span>
        <span class="seg" data-seg="auto">
          <button data-auto="0" class="${localStorage.getItem("sb_auto")==="1"?"":"on"}">关</button>
          <button data-auto="1" class="${localStorage.getItem("sb_auto")==="1"?"on":""}">开</button>
        </span>
      </div>
      <div class="setting-row">
        <span class="label">对话记录<span class="hint">回看已经说过的每一句话。</span></span>
        <button class="btn" data-log style="padding:7px 12px">打开</button>
      </div>
      <div class="setting-row">
        <span class="label">人物档案<span class="hint">顾苇、邵平、周岚、老纪、纪小雨与术语。</span></span>
        <button class="btn" data-codex style="padding:7px 12px">打开</button>
      </div>
      <div class="setting-row">
        <span class="label">历史档案<span class="hint">已经见过的章节结局。</span></span>
        <button class="btn" data-archive style="padding:7px 12px">打开</button>
      </div>
      <div class="setting-row">
        <span class="label">试玩记录<span class="hint">导出时间、选择和结局，用于试玩分析。</span></span>
        <button class="btn" data-export style="padding:7px 12px">导出 JSON</button>
      </div>
      <div class="settings-close">
        <button class="btn ghost" data-restart>重新开始本章</button>
        <button class="btn primary" data-close>返回</button>
      </div>
    </div>`,document.getElementById("app").appendChild(t);const n=()=>t.remove();t.querySelector("[data-close]").addEventListener("click",n),t.addEventListener("click",i=>{i.target===t&&n()}),t.querySelectorAll("[data-quality]").forEach(i=>{i.addEventListener("click",()=>{localStorage.setItem("sb_quality",i.dataset.quality),location.reload()})}),t.querySelectorAll("[data-size]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.size;document.body.dataset.textSize=r,localStorage.setItem("sb_text_size",r),t.querySelectorAll("[data-size]").forEach(o=>o.classList.toggle("on",o===i))})}),t.querySelectorAll("[data-tts]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.tts==="1";if(localStorage.setItem("sb_tts",r?"1":"0"),!r)try{speechSynthesis.cancel()}catch{}t.querySelectorAll("[data-tts]").forEach(o=>o.classList.toggle("on",o===i))})}),t.querySelectorAll("[data-auto]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.auto==="1";localStorage.setItem("sb_auto",r?"1":"0"),t.querySelectorAll("[data-auto]").forEach(o=>o.classList.toggle("on",o===i))})}),t.querySelectorAll("[data-motion]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.motion==="1";document.body.classList.toggle("reduce-motion",r),localStorage.setItem("sb_reduce_motion",r?"1":"0"),t.querySelectorAll("[data-motion]").forEach(o=>o.classList.toggle("on",o===i))})}),t.querySelector("[data-log]").addEventListener("click",()=>{n(),Kh()}),t.querySelector("[data-export]").addEventListener("click",()=>Vp()),t.querySelector("[data-codex]").addEventListener("click",()=>{n(),fm()}),t.querySelector("[data-archive]").addEventListener("click",()=>{n(),pm()}),t.querySelector("[data-restart]").addEventListener("click",()=>{localStorage.removeItem("sb_chapter3_save_v2"),location.reload()})}function Qh(){if(document.querySelector(".help-wrap"))return;const s=[["远驻","让船离开岸、在岸外过夜。需要：闭环水箱、独立夜班、中止柄。"],["返港","让船出去再回来。需要：接驳桥、归泊灯。"],["公用","把泊位和船让给抽签的普通人。需要：接驳桥、泊位抽签、中止柄。"],["公开记录","你执行的每个动作都会写进去。邵平只看这个，不读心。"],["班次窗口","水箱只在前两班，中止柄只在前三班，夜班不能拖到第四班；归泊灯与抽签必须先有更早班次的接驳桥。撤桥会连带撤下依赖它的灯/签。"],["中止柄","交给周岚后，她真的能让船停下来。她会不会拉，取决于你怎么对她。"],["操作","点设备再点班次（触屏同样）；也可拖到班次格。数字 1–6 选设备，Q/W/E/R 排到对应班次。点已排班次可撤回。场景里的高亮物可以点。"],["配载","第四班前调两舷压载。目标吃水 52–66%，横倾 ±10%；调错会让潮窗缩短。"],["调频","岸电危机里若保无线电：拖动频段，信号条变亮时锁定频道。"],["抽签","公用路线亲手抽第一张签；名字上墙后不能改。"],["盖章","天亮后在公开记录上按印章；盖完这一夜不能再改。"]],e=document.createElement("div");e.className="help-wrap",e.innerHTML=`
    <div class="help-card">
      <h3>规则与操作</h3>
      <dl>${s.map(([n,i])=>`<div class="help-row"><dt>${n}</dt><dd>${i}</dd></div>`).join("")}</dl>
      <div class="help-close"><button class="btn primary" data-close>知道了</button></div>
    </div>`,document.getElementById("app").appendChild(e);const t=()=>e.remove();e.querySelector("[data-close]").addEventListener("click",t),e.addEventListener("click",n=>{n.target===e&&t()})}function mm(){return new Promise(s=>{const e=["周岚","老纪","纪小雨","阿禾","陈默","林小满","周启","许棠","赵一舟","老吴","小蒋","何叔"],n=document.createElement("div");n.className="rollcall-wrap",n.innerHTML=`
      <div class="rollcall-card">
        <div class="rollcall-head"><div class="rollcall-title">夜班点名</div><div class="panel-note">十二人编制</div></div>
        <div class="rollcall-sub">周岚按名单唱名。下面是已经应答的十一个人。<br />对照编制名单，找出没有应答的那个人。</div>
        <div class="rollcall-manifest"><b>已应答（11）：</b>${e.filter(i=>i!=="老吴").join("、")}</div>
        <div class="rollcall-grid">${e.map(i=>`<button class="rollcall-name" data-name="${i}"><i></i>${i}</button>`).join("")}</div>
      </div>`,document.getElementById("app").appendChild(n),n.querySelectorAll("[data-name]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.name;n.remove(),s(r)})})})}function gm(s,{stamp:e="准予记录"}={}){return new Promise(t=>{const n=s.map(o=>`<div class="logbook-line"><b>${o.label||`${String(o.shift).padStart(2,"0")} 班`}</b><span>${o.text}</span></div>`).join(""),i=document.createElement("div");i.className="logbook-wrap",i.innerHTML=`
      <div class="logbook-card">
        <div class="logbook-head">
          <div class="logbook-title">夜间试验公开记录</div>
          <div class="logbook-meta">浮坞七号<br />危机纪元 12 年<br />值班调度：顾苇</div>
        </div>
        <div class="logbook-lines">${n||'<div class="logbook-line"><b>—</b><span>本班无公开动作。</span></div>'}</div>
        <div class="logbook-actions">
          <div class="logbook-hint">盖章之后，这一夜就不能再改。<br />印章会留在记录上。</div>
          <button class="logbook-stamp" data-stamp>${e.length<=3?e:`${e.slice(0,2)}<br />${e.slice(2)}`}</button>
        </div>
      </div>`,document.getElementById("app").appendChild(i);const r=i.querySelector(".logbook-card");i.querySelector("[data-stamp]").addEventListener("click",()=>{r.classList.contains("stamped")||(r.classList.add("stamped"),setTimeout(()=>{i.remove(),t(!0)},700))})})}function vm({exclude:s=[]}={}){return new Promise(e=>{const t=["林小满","周启","阿禾","陈默","纪小雨","老吴","许棠","赵一舟"].filter(d=>!s.includes(d));let n=null,i=!1,r=0;const o=document.createElement("div");o.className="lottery-wrap",o.innerHTML=`
      <div class="lottery-card">
        <div class="lottery-title">公用泊位 · 公开抽签</div>
        <div class="lottery-sub">名单当众上墙。你抽第一张，剩下的由值班员唱名。<br />抽到谁，谁就上船。</div>
        <div class="lottery-name" data-name>—</div>
        <div class="lottery-actions">
          <button class="btn primary" data-draw>抽一张</button>
          <button class="btn" data-confirm disabled>确认名单</button>
        </div>
      </div>`,document.getElementById("app").appendChild(o);const a=o.querySelector("[data-name]"),l=o.querySelector("[data-draw]"),c=o.querySelector("[data-confirm]");l.addEventListener("click",()=>{if(i||n)return;i=!0,l.disabled=!0;let d=0;r=setInterval(()=>{a.textContent=t[d%t.length],d+=1},70),setTimeout(()=>{clearInterval(r),i=!1,n=t[Math.floor(Math.random()*t.length)],a.textContent=n,c.disabled=!1,l.textContent="已抽"},1600)}),c.addEventListener("click",()=>{n&&(o.remove(),e(n))}),o.addEventListener("click",d=>{d.target===o&&n&&(o.remove(),e(n))})})}function xm({seconds:s=20}={}){return new Promise(e=>{let t=s,n=!1;const i=4.2,r=34+Math.random()*28,o=document.createElement("div");o.className="radio-wrap",o.innerHTML=`
      <div class="radio-card">
        <div class="radio-head">
          <div class="radio-title">无线电 · 截获频道</div>
          <div class="radio-clock" data-clock>${t}s</div>
        </div>
        <div class="radio-sub">拖动频段，信号条变亮时锁定。巡逻频道不会停在一个频率上等你。</div>
        <div class="radio-band">
          <div class="radio-ticks"></div>
          <div class="radio-zone" style="left:${r}%;width:${i}%"></div>
          <div class="radio-needle" data-needle></div>
        </div>
        <div class="radio-meter"><i data-meter></i></div>
        <div class="radio-scale"><span>88.0</span><span>98.0</span><span>108.0</span></div>
        <div class="radio-actions">
          <input type="range" min="88" max="108" step="0.1" value="88" data-freq>
          <span class="radio-status" data-status>信号：静电</span>
          <button class="btn primary" data-lock>锁定</button>
        </div>
      </div>`,document.getElementById("app").appendChild(o);const a=o.querySelector("[data-freq]"),l=o.querySelector("[data-needle]"),c=o.querySelector("[data-meter]"),d=o.querySelector("[data-status]"),h=o.querySelector("[data-clock]"),f=()=>{const v=(Number(a.value)-88)/20*100;l.style.left=`${v}%`;const m=v>=r&&v<=r+i,b=Math.max(0,1-Math.abs(v-(r+i/2))/18);c.style.width=`${Math.round(b*100)}%`,d.textContent=m?"信号：有载波":"信号：静电",d.style.color=m?"#7fd6b0":""};a.addEventListener("input",f),f();const p=setInterval(()=>{go()||document.hidden||(t-=1,h.textContent=`${Math.max(0,t)}s`,t<=0&&g(!1))},1e3);function g(y){n||(n=!0,clearInterval(p),o.remove(),e(y))}o.querySelector("[data-lock]").addEventListener("click",()=>{const y=(Number(a.value)-88)/20*100;y>=r&&y<=r+i?g(!0):(d.textContent="信号：偏了",d.style.color="#c05a4c")})})}function ym({routeLabel:s="返港",seconds:e=18,zoneWidth:t=13}={}){return new Promise(n=>{let i=0,r=performance.now(),o=e,a=0,l=!1;const c=34+Math.random()*(30-t/2),d=document.createElement("div");d.className="align-wrap",d.innerHTML=`
      <div class="align-card">
        <div class="align-title">${s} · 对准标定线</div>
        <div class="align-sub">移动的光标进入绿色窗口时按下“锁定”。船唇和桥面之间只有这一道容错。</div>
        <div class="align-track">
          <div class="align-zone" style="left:${c}%;width:${t}%"></div>
          <div class="align-marker" data-marker></div>
        </div>
        <div class="align-scale"><span>左舷</span><span>标定线</span><span>右舷</span></div>
        <div class="align-actions">
          <span class="align-status" data-status>潮窗 ${o}s</span>
          <button class="btn primary" data-lock>锁定</button>
        </div>
      </div>`,document.getElementById("app").appendChild(d);const h=d.querySelector("[data-marker]"),f=d.querySelector("[data-status]"),p=setInterval(()=>{go()||(o-=1,f&&(f.textContent=`潮窗 ${o}s · 已试 ${a}/3`),o<=0&&y(!1))},1e3),g=v=>{if(l)return;const m=(v-r)/1e3,b=50+Math.sin(m*1.9)*42;h.style.left=`${b}%`,h.dataset.pos=String(b),i=requestAnimationFrame(g)};i=requestAnimationFrame(g);function y(v){l||(l=!0,cancelAnimationFrame(i),clearInterval(p),d.remove(),n(v))}d.querySelector("[data-lock]").addEventListener("click",()=>{if(l)return;const v=Number(h.dataset.pos||50);v>=c&&v<=c+t?y(!0):(a+=1,r=performance.now(),a>=3?y(!1):f&&(f.textContent=`没对上。再试一次 · ${o}s`))})})}function _m({onInput:s}={}){return new Promise(e=>{const t=document.createElement("div");t.className="ballast-wrap",t.innerHTML=`
      <div class="ballast-panel">
        <div class="ballast-head">
          <div class="ballast-title">配载 · 潮位检查</div>
          <div class="ballast-readout" data-readout>吃水 49% · 横倾 -22%</div>
        </div>
        <div class="ballast-sub">潮位在退。吃水太浅，船底会蹭坞槛；太深，螺旋桨会埋进泥里。两舷差太多，船会歪。<br />目标：吃水 52–66%，横倾 ±10%。</div>
        <div class="ballast-visual">
          <div class="b-tank"><i data-tank-l></i><span>左舷</span></div>
          <div class="b-gauge"><div class="needle" data-needle-draft></div><div class="needle trim" data-needle-trim></div><b></b></div>
          <div class="b-tank"><i data-tank-r></i><span>右舷</span></div>
        </div>
        <div class="ballast-grid">
          <div class="ballast-control">
            <label><span>左舷压载</span><span data-left-label>38%</span></label>
            <input type="range" min="0" max="100" value="38" data-left>
          </div>
          <div class="ballast-control">
            <label><span>右舷压载</span><span data-right-label>60%</span></label>
            <input type="range" min="0" max="100" value="60" data-right>
          </div>
        </div>
        <div class="ballast-meta"><span>拖动滑杆注水/排水。数字会实时传到压载台。</span><span>压载泵 · 手动</span></div>
        <div class="ballast-actions"><button class="btn primary" data-confirm>确认配载</button></div>
      </div>`,document.getElementById("app").appendChild(t);const n=t.querySelector("[data-left]"),i=t.querySelector("[data-right]"),r=t.querySelector("[data-readout]"),o=t.querySelector("[data-left-label]"),a=t.querySelector("[data-right-label]"),l=()=>{const c=Number(n.value)/100,d=Number(i.value)/100,h=(c+d)/2,f=c-d;o.textContent=`${Math.round(c*100)}%`,a.textContent=`${Math.round(d*100)}%`,r.textContent=`吃水 ${Math.round(h*100)}% · 横倾 ${Math.round(f*100)}%`,t.querySelector("[data-tank-l]").style.height=`${Math.round(c*100)}%`,t.querySelector("[data-tank-r]").style.height=`${Math.round(d*100)}%`,t.querySelector("[data-needle-draft]").style.transform=`rotate(${-120+h*240}deg)`,t.querySelector("[data-needle-trim]").style.transform=`rotate(${f*120}deg)`;const p=h>=.52&&h<=.66&&Math.abs(f)<=.1;r.classList.toggle("bad",!p),s==null||s({left:c,right:d,draft:h,trim:f})};n.addEventListener("input",l),i.addEventListener("input",l),t.querySelector("[data-confirm]").addEventListener("click",()=>{const c=Number(n.value)/100,d=Number(i.value)/100;t.remove(),e({left:c,right:d})}),l()})}function wm({route:s,onStep:e,seconds:t=75,label:n="第四班"}){return new Promise(i=>{at.panel.classList.remove("side");let r=0,o=0,a=t,l=!1;function c(){const m=at.panel.querySelector("[data-clock]");m&&(m.textContent=`潮窗 ${Math.max(0,a)}s`)}function d(m){a=Math.max(0,a-m),c(),a<=0&&g({complete:!1,orderOk:!1,timedOut:!0,mistakes:o})}const f=(s.uiOrder||s.steps).map((m,b)=>{var M;return`<button class="final-btn" data-key="${m}"><span class="k">待命</span><span class="t">${s.stepLabels[m]}</span><span class="d">${((M=s.stepDesc)==null?void 0:M[m])||""}</span></button>`}).join("");at.panel.innerHTML=`
      <div class="final">
        <div class="final-head">
          <div class="final-title">${n} · ${s.label}序列</div>
          <div class="final-clock" data-clock>潮窗 ${a}s</div>
        </div>
        <div class="sequence">${s.steps.map(()=>'<span class="seq-step"></span>').join("")}</div>
        <div class="final-actions">${f}</div>
        <div class="final-hint" data-hint>按顺序执行。错一步，潮窗就少一截。</div>
      </div>`;const p=setInterval(()=>{go()||(a-=1,c(),a<=0&&g({complete:!1,orderOk:!1,timedOut:!0,mistakes:o}))},1e3);function g(m){l||(l=!0,clearInterval(p),at.panel.innerHTML="",i(m))}function y(m,b="warn"){const M=at.panel.querySelector("[data-hint]");M&&(M.textContent=m,M.className=`final-hint ${b}`)}function v(){const m=at.panel.querySelector(".final-actions");if(!m)return;const b=s.steps[s.steps.length-1];m.innerHTML=`
        <button class="btn primary hold-btn" data-hold style="grid-column:1/-1;padding:18px 24px">
          <span class="hold-fill"></span>
          <span class="hold-text">按住 1.2 秒 · ${s.stepLabels[b]}</span>
        </button>`;const M=m.querySelector("[data-hold]"),_=M.querySelector(".hold-fill");let k=!1,R=0,N=0;const G=()=>{k=!1,cancelAnimationFrame(N),M.classList.remove("holding"),_.style.width="0%"},E=()=>{if(!k||l||go())return;const S=Math.min(1,(performance.now()-R)/1200);_.style.width=`${S*100}%`,S>=1?(k=!1,g({complete:!0,orderOk:o<3,timedOut:!1,mistakes:o})):N=requestAnimationFrame(E)};M.addEventListener("pointerdown",S=>{S.preventDefault(),!l&&(k=!0,R=performance.now(),M.classList.add("holding"),E())}),["pointerup","pointerleave","pointercancel"].forEach(S=>M.addEventListener(S,G)),y("最后一步：按住不放，直到潮窗确认。","warn")}at.panel.querySelectorAll(".final-btn").forEach(m=>{m.addEventListener("click",()=>{if(l)return;const b=m.dataset.key;if(b===s.steps[r]){m.classList.add("done");const M=at.panel.querySelectorAll(".seq-step")[r];M&&M.classList.add("done"),r+=1,y(`第 ${r} 步完成。`),e&&e(b),r===s.steps.length&&v()}else{if(o+=1,d(6),l)return;y(`顺序不对，潮窗 -6 秒。${s.hint}`,"warn");const M=at.panel.querySelectorAll(".seq-step")[r];M&&(M.classList.add("wrong"),setTimeout(()=>M.classList.remove("wrong"),600)),o>=3&&g({complete:!1,orderOk:!1,timedOut:!1,mistakes:o})}})})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zc="170",bm=0,cd=1,Mm=2,$h=1,ef=2,Wi=3,Ri=0,_n=1,xn=2,Dn=0,fr=1,qt=2,ud=3,dd=4,tf=5,qi=100,Sm=101,Tm=102,Em=103,Am=104,ec=200,Cm=201,Rm=202,Pm=203,tc=204,nc=205,nf=206,Lm=207,sf=208,Im=209,Dm=210,Nm=211,Um=212,Om=213,Fm=214,ic=0,sc=1,rc=2,br=3,oc=4,ac=5,lc=6,cc=7,rf=0,km=1,Bm=2,vs=0,of=1,af=2,lf=3,Jc=4,zm=5,cf=6,uf=7,hd="attached",Hm="detached",df=300,Mr=301,Sr=302,vo=303,uc=304,Ga=306,Vn=1e3,Ei=1001,Da=1002,en=1003,hf=1004,io=1005,cn=1006,Ta=1007,Ai=1008,es=1009,ff=1010,pf=1011,xo=1012,Qc=1013,Fs=1014,Hn=1015,yn=1016,$c=1017,eu=1018,ks=1020,mf=35902,gf=1021,vf=1022,ni=1023,xf=1024,yf=1025,pr=1026,Bs=1027,Ao=1028,tu=1029,_f=1030,nu=1031,iu=1033,Ea=33776,Aa=33777,Ca=33778,Ra=33779,dc=35840,hc=35841,fc=35842,pc=35843,mc=36196,gc=37492,vc=37496,xc=37808,yc=37809,_c=37810,wc=37811,bc=37812,Mc=37813,Sc=37814,Tc=37815,Ec=37816,Ac=37817,Cc=37818,Rc=37819,Pc=37820,Lc=37821,Pa=36492,Ic=36494,Dc=36495,wf=36283,Nc=36284,Uc=36285,Oc=36286,Gm=2200,Vm=2201,Wm=2202,yo=2300,_o=2301,sl=2302,cr=2400,ur=2401,Na=2402,su=2500,Xm=2501,qm=0,bf=1,Fc=2,jm=3200,Mf=3201,ru=0,Ym=1,ji="",ht="srgb",Mn="srgb-linear",Va="linear",Ht="srgb",Vs=7680,fd=519,Km=512,Zm=513,Jm=514,Sf=515,Qm=516,$m=517,e0=518,t0=519,kc=35044,pd="300 es",Ki=2e3,Ua=2001;class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let md=1234567;const mr=Math.PI/180,Tr=180/Math.PI;function yi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function rn(s,e,t){return Math.max(e,Math.min(t,s))}function ou(s,e){return(s%e+e)%e}function n0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function i0(s,e,t){return s!==e?(t-s)/(e-s):0}function oo(s,e,t){return(1-t)*s+t*e}function s0(s,e,t,n){return oo(s,e,1-Math.exp(-t*n))}function r0(s,e=1){return e-Math.abs(ou(s,e*2)-e)}function o0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function a0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function l0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function c0(s,e){return s+Math.random()*(e-s)}function u0(s){return s*(.5-Math.random())}function d0(s){s!==void 0&&(md=s);let e=md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(s){return s*mr}function f0(s){return s*Tr}function p0(s){return(s&s-1)===0&&s!==0}function m0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function g0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function v0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*d,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*d,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*d,a*c);break;case"XZX":s.set(a*d,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*d,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ps={DEG2RAD:mr,RAD2DEG:Tr,generateUUID:yi,clamp:rn,euclideanModulo:ou,mapLinear:n0,inverseLerp:i0,lerp:oo,damp:s0,pingpong:r0,smoothstep:o0,smootherstep:a0,randInt:l0,randFloat:c0,randFloatSpread:u0,seededRandom:d0,degToRad:h0,radToDeg:f0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:g0,setQuaternionFromProperEuler:v0,normalize:Gt,denormalize:xi};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tt{constructor(e,t,n,i,r,o,a,l,c){Tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],f=n[2],p=n[5],g=n[8],y=i[0],v=i[3],m=i[6],b=i[1],M=i[4],_=i[7],k=i[2],R=i[5],N=i[8];return r[0]=o*y+a*b+l*k,r[3]=o*v+a*M+l*R,r[6]=o*m+a*_+l*N,r[1]=c*y+d*b+h*k,r[4]=c*v+d*M+h*R,r[7]=c*m+d*_+h*N,r[2]=f*y+p*b+g*k,r[5]=f*v+p*M+g*R,r[8]=f*m+p*_+g*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,f=a*l-d*r,p=c*r-o*l,g=t*h+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=h*y,e[1]=(i*c-d*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(d*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rl.makeScale(e,t)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rl=new Tt;function Tf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function wo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function x0(){const s=wo("canvas");return s.style.display="block",s}const gd={};function so(s){s in gd||(gd[s]=!0,console.warn(s))}function y0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _0(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function w0(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Dt={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ht&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ht&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Va:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const vd=[.64,.33,.3,.6,.15,.06],xd=[.2126,.7152,.0722],yd=[.3127,.329],_d=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Dt.define({[Mn]:{primaries:vd,whitePoint:yd,transfer:Va,toXYZ:_d,fromXYZ:wd,luminanceCoefficients:xd,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:vd,whitePoint:yd,transfer:Ht,toXYZ:_d,fromXYZ:wd,luminanceCoefficients:xd,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}});let Ws;class b0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ws===void 0&&(Ws=wo("canvas")),Ws.width=e.width,Ws.height=e.height;const n=Ws.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let M0=0;class Ef{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ol(i[o].image)):r.push(ol(i[o]))}else r=ol(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?b0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let S0=0;class tn extends zs{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,n=Ei,i=Ei,r=cn,o=Ai,a=ni,l=es,c=tn.DEFAULT_ANISOTROPY,d=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=yi(),this.name="",this.source=new Ef(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=df;tn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,n=0,i=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],g=l[9],y=l[2],v=l[6],m=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-v)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(p+1)/2,k=(m+1)/2,R=(d+f)/4,N=(h+y)/4,G=(g+v)/4;return M>_&&M>k?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=R/n,r=N/n):_>k?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=R/i,r=G/i):k<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(k),n=N/r,i=G/r),this.set(n,i,r,t),this}let b=Math.sqrt((v-g)*(v-g)+(h-y)*(h-y)+(f-d)*(f-d));return Math.abs(b)<.001&&(b=1),this.x=(v-g)/b,this.y=(h-y)/b,this.z=(f-d)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class T0 extends zs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new tn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ef(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends T0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Af extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class E0 extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class di{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==f||c!==p||d!==g){let v=1-a;const m=l*f+c*p+d*g+h*y,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const k=Math.sqrt(M),R=Math.atan2(k,m*b);v=Math.sin(v*R)/k,a=Math.sin(a*R)/k}const _=a*b;if(l=l*v+f*_,c=c*v+p*_,d=d*v+g*_,h=h*v+y*_,v===1-a){const k=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=k,c*=k,d*=k,h*=k}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+d*h+l*p-c*f,e[t+1]=l*g+d*f+c*h-a*p,e[t+2]=c*g+d*p+a*f-l*h,e[t+3]=d*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"YZX":this._x=f*d*h+c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h-f*p*g;break;case"XZY":this._x=f*d*h-c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],f=n+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+i*c-r*l,this._y=i*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),d=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=i+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const al=new U,bd=new di;class Un{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),ko.subVectors(this.max,Gr),Xs.subVectors(e.a,Gr),qs.subVectors(e.b,Gr),js.subVectors(e.c,Gr),ss.subVectors(qs,Xs),rs.subVectors(js,qs),Ss.subVectors(Xs,js);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ss.z,Ss.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ss.z,0,-Ss.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ss.y,Ss.x,0];return!ll(t,Xs,qs,js,ko)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,Xs,qs,js,ko))?!1:(Bo.crossVectors(ss,rs),t=[Bo.x,Bo.y,Bo.z],ll(t,Xs,qs,js,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Fi=[new U,new U,new U,new U,new U,new U,new U,new U],fi=new U,Fo=new Un,Xs=new U,qs=new U,js=new U,ss=new U,rs=new U,Ss=new U,Gr=new U,ko=new U,Bo=new U,Ts=new U;function ll(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ts.fromArray(s,r);const a=i.x*Math.abs(Ts.x)+i.y*Math.abs(Ts.y)+i.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),d=n.dot(Ts);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const A0=new Un,Vr=new U,cl=new U;class Li{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):A0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const t=Vr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(cl)),this.expandByPoint(Vr.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ki=new U,ul=new U,zo=new U,os=new U,dl=new U,Ho=new U,hl=new U;class Co{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ul.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),os.copy(this.origin).sub(ul);const r=e.distanceTo(t)*.5,o=-this.direction.dot(zo),a=os.dot(this.direction),l=-os.dot(zo),c=os.lengthSq(),d=Math.abs(1-o*o);let h,f,p,g;if(d>0)if(h=o*l-a,f=o*a-l,g=r*d,h>=0)if(f>=-g)if(f<=g){const y=1/d;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ul).addScaledVector(zo,f),p}intersectSphere(e,t){ki.subVectors(e.center,this.origin);const n=ki.dot(this.direction),i=ki.dot(ki)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,i,r){dl.subVectors(t,e),Ho.subVectors(n,e),hl.crossVectors(dl,Ho);let o=this.direction.dot(hl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,e);const l=a*this.direction.dot(Ho.crossVectors(os,Ho));if(l<0)return null;const c=a*this.direction.dot(dl.cross(os));if(c<0||l+c>o)return null;const d=-a*os.dot(hl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,i,r,o,a,l,c,d,h,f,p,g,y,v){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,d,h,f,p,g,y,v)}set(e,t,n,i,r,o,a,l,c,d,h,f,p,g,y,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=y,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*d,p=o*h,g=a*d,y=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*d,p=l*h,g=c*d,y=c*h;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*d,p=l*h,g=c*d,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*d,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*d,p=o*h,g=a*d,y=a*h;t[0]=l*d,t[4]=g*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*d,t[4]=y-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*h+g,t[10]=f-y*h}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=f*h+y,t[5]=o*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*d,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,R0)}lookAt(e,t,n){const i=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),as.crossVectors(n,Jn),as.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),as.crossVectors(n,Jn)),as.normalize(),Go.crossVectors(Jn,as),i[0]=as.x,i[4]=Go.x,i[8]=Jn.x,i[1]=as.y,i[5]=Go.y,i[9]=Jn.y,i[2]=as.z,i[6]=Go.z,i[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],f=n[9],p=n[13],g=n[2],y=n[6],v=n[10],m=n[14],b=n[3],M=n[7],_=n[11],k=n[15],R=i[0],N=i[4],G=i[8],E=i[12],S=i[1],z=i[5],K=i[9],$=i[13],re=i[2],we=i[6],ne=i[10],Le=i[14],ue=i[3],Se=i[7],Ne=i[11],je=i[15];return r[0]=o*R+a*S+l*re+c*ue,r[4]=o*N+a*z+l*we+c*Se,r[8]=o*G+a*K+l*ne+c*Ne,r[12]=o*E+a*$+l*Le+c*je,r[1]=d*R+h*S+f*re+p*ue,r[5]=d*N+h*z+f*we+p*Se,r[9]=d*G+h*K+f*ne+p*Ne,r[13]=d*E+h*$+f*Le+p*je,r[2]=g*R+y*S+v*re+m*ue,r[6]=g*N+y*z+v*we+m*Se,r[10]=g*G+y*K+v*ne+m*Ne,r[14]=g*E+y*$+v*Le+m*je,r[3]=b*R+M*S+_*re+k*ue,r[7]=b*N+M*z+_*we+k*Se,r[11]=b*G+M*K+_*ne+k*Ne,r[15]=b*E+M*$+_*Le+k*je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],p=e[14],g=e[3],y=e[7],v=e[11],m=e[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*p-n*l*p)+y*(+t*l*p-t*c*f+r*o*f-i*o*p+i*c*d-r*l*d)+v*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*d-n*c*d)+m*(-i*a*d-t*l*h+t*a*f+i*o*h-n*o*f+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],p=e[11],g=e[12],y=e[13],v=e[14],m=e[15],b=h*v*c-y*f*c+y*l*p-a*v*p-h*l*m+a*f*m,M=g*f*c-d*v*c-g*l*p+o*v*p+d*l*m-o*f*m,_=d*y*c-g*h*c+g*a*p-o*y*p-d*a*m+o*h*m,k=g*h*l-d*y*l-g*a*f+o*y*f+d*a*v-o*h*v,R=t*b+n*M+i*_+r*k;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/R;return e[0]=b*N,e[1]=(y*f*r-h*v*r-y*i*p+n*v*p+h*i*m-n*f*m)*N,e[2]=(a*v*r-y*l*r+y*i*c-n*v*c-a*i*m+n*l*m)*N,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*p-n*l*p)*N,e[4]=M*N,e[5]=(d*v*r-g*f*r+g*i*p-t*v*p-d*i*m+t*f*m)*N,e[6]=(g*l*r-o*v*r-g*i*c+t*v*c+o*i*m-t*l*m)*N,e[7]=(o*f*r-d*l*r+d*i*c-t*f*c-o*i*p+t*l*p)*N,e[8]=_*N,e[9]=(g*h*r-d*y*r-g*n*p+t*y*p+d*n*m-t*h*m)*N,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*m+t*a*m)*N,e[11]=(d*a*r-o*h*r-d*n*c+t*h*c+o*n*p-t*a*p)*N,e[12]=k*N,e[13]=(d*y*i-g*h*i+g*n*f-t*y*f-d*n*v+t*h*v)*N,e[14]=(g*a*i-o*y*i-g*n*l+t*y*l+o*n*v-t*a*v)*N,e[15]=(o*h*i-d*a*i+d*n*l-t*h*l-o*n*f+t*a*f)*N,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,f=r*c,p=r*d,g=r*h,y=o*d,v=o*h,m=a*h,b=l*c,M=l*d,_=l*h,k=n.x,R=n.y,N=n.z;return i[0]=(1-(y+m))*k,i[1]=(p+_)*k,i[2]=(g-M)*k,i[3]=0,i[4]=(p-_)*R,i[5]=(1-(f+m))*R,i[6]=(v+b)*R,i[7]=0,i[8]=(g+M)*N,i[9]=(v-b)*N,i[10]=(1-(f+y))*N,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ys.set(i[0],i[1],i[2]).length();const o=Ys.set(i[4],i[5],i[6]).length(),a=Ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],pi.copy(this);const c=1/r,d=1/o,h=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=d,pi.elements[5]*=d,pi.elements[6]*=d,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ki){const l=this.elements,c=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i);let p,g;if(a===Ki)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ua)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ki){const l=this.elements,c=1/(t-e),d=1/(n-i),h=1/(o-r),f=(t+e)*c,p=(n+i)*d;let g,y;if(a===Ki)g=(o+r)*h,y=-2*h;else if(a===Ua)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ys=new U,pi=new gt,C0=new U(0,0,0),R0=new U(1,1,1),as=new U,Go=new U,Jn=new U,Md=new gt,Sd=new di;class Pi{constructor(e=0,t=0,n=0,i=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class au{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let P0=0;const Td=new U,Ks=new di,Bi=new gt,Vo=new U,Wr=new U,L0=new U,I0=new di,Ed=new U(1,0,0),Ad=new U(0,1,0),Cd=new U(0,0,1),Rd={type:"added"},D0={type:"removed"},Zs={type:"childadded",child:null},fl={type:"childremoved",child:null};class jt extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new U,t=new Pi,n=new di,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new Tt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Ed,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ed,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Wr,Vo,this.up):Bi.lookAt(Vo,Wr,this.up),this.quaternion.setFromRotationMatrix(Bi),i&&(Bi.extractRotation(i.matrixWorld),Ks.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,L0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}jt.DEFAULT_UP=new U(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new U,zi=new U,pl=new U,Hi=new U,Js=new U,Qs=new U,Pd=new U,ml=new U,gl=new U,vl=new U,xl=new Nt,yl=new Nt,_l=new Nt;class ti{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mi.subVectors(e,t),i.cross(mi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){mi.subVectors(i,t),zi.subVectors(n,t),pl.subVectors(e,t);const o=mi.dot(mi),a=mi.dot(zi),l=mi.dot(pl),c=zi.dot(zi),d=zi.dot(pl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,g=(o*d-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return xl.setScalar(0),yl.setScalar(0),_l.setScalar(0),xl.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,n),_l.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(xl,r.x),o.addScaledVector(yl,r.y),o.addScaledVector(_l,r.z),o}static isFrontFacing(e,t,n,i){return mi.subVectors(n,t),zi.subVectors(e,t),mi.cross(zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),mi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return ti.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Js.subVectors(i,n),Qs.subVectors(r,n),ml.subVectors(e,n);const l=Js.dot(ml),c=Qs.dot(ml);if(l<=0&&c<=0)return t.copy(n);gl.subVectors(e,i);const d=Js.dot(gl),h=Qs.dot(gl);if(d>=0&&h<=d)return t.copy(i);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Js,o);vl.subVectors(e,r);const p=Js.dot(vl),g=Qs.dot(vl);if(g>=0&&p<=g)return t.copy(r);const y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Qs,a);const v=d*g-p*h;if(v<=0&&h-d>=0&&p-g>=0)return Pd.subVectors(r,i),a=(h-d)/(h-d+(p-g)),t.copy(i).addScaledVector(Pd,a);const m=1/(v+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function wl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Dt.workingColorSpace){if(e=ou(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wl(o,r,e+1/3),this.g=wl(o,r,e),this.b=wl(o,r,e-1/3)}return Dt.toWorkingColorSpace(this,i),this}setStyle(e,t=ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){const n=Cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return Dt.fromWorkingColorSpace(Pn.copy(this),e),Math.round(rn(Pn.r*255,0,255))*65536+Math.round(rn(Pn.g*255,0,255))*256+Math.round(rn(Pn.b*255,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Pn.copy(this),t);const n=Pn.r,i=Pn.g,r=Pn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=ht){Dt.fromWorkingColorSpace(Pn.copy(this),e);const t=Pn.r,n=Pn.g,i=Pn.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Wo);const n=oo(ls.h,Wo.h,t),i=oo(ls.s,Wo.s,t),r=oo(ls.l,Wo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Qe;Qe.NAMES=Cf;let N0=0;class hi extends zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=yi(),this.name="",this.blending=fr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qe extends hi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yi=U0();function U0(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,r[l]=c|d}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function O0(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=rn(s,-65504,65504),Yi.floatView[0]=s;const e=Yi.uint32View[0],t=e>>23&511;return Yi.baseTable[t]+((e&8388607)>>Yi.shiftTable[t])}function F0(s){const e=s>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[e]+(s&1023)]+Yi.exponentTable[e],Yi.floatView[0]}const Ld={toHalfFloat:O0,fromHalfFloat:F0},sn=new U,Xo=new ze;class an{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kc&&(e.usage=this.usage),e}}class Rf extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Pf extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ct extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}}let k0=0;const ri=new gt,bl=new jt,$s=new U,Qn=new Un,Xr=new Un,mn=new U;class Ut extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?Pf:Rf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Qn.min,Xr.min),Qn.expandByPoint(mn),mn.addVectors(Qn.max,Xr.max),Qn.expandByPoint(mn)):(Qn.expandByPoint(Xr.min),Qn.expandByPoint(Xr.max))}Qn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)mn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)mn.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),mn.add($s)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let G=0;G<n.count;G++)a[G]=new U,l[G]=new U;const c=new U,d=new U,h=new U,f=new ze,p=new ze,g=new ze,y=new U,v=new U;function m(G,E,S){c.fromBufferAttribute(n,G),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,G),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),d.sub(c),h.sub(c),p.sub(f),g.sub(f);const z=1/(p.x*g.y-g.x*p.y);isFinite(z)&&(y.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(z),v.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(z),a[G].add(y),a[E].add(y),a[S].add(y),l[G].add(v),l[E].add(v),l[S].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let G=0,E=b.length;G<E;++G){const S=b[G],z=S.start,K=S.count;for(let $=z,re=z+K;$<re;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}const M=new U,_=new U,k=new U,R=new U;function N(G){k.fromBufferAttribute(i,G),R.copy(k);const E=a[G];M.copy(E),M.sub(k.multiplyScalar(k.dot(E))).normalize(),_.crossVectors(R,E);const z=_.dot(l[G])<0?-1:1;o.setXYZW(G,M.x,M.y,M.z,z)}for(let G=0,E=b.length;G<E;++G){const S=b[G],z=S.start,K=S.count;for(let $=z,re=z+K;$<re;$+=3)N(e.getX($+0)),N(e.getX($+1)),N(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,d=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),y=e.getX(f+1),v=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,v),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*d;for(let m=0;m<d;m++)f[g++]=c[p++]}return new an(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Id=new gt,Es=new Co,qo=new Li,Dd=new U,jo=new U,Yo=new U,Ko=new U,Ml=new U,Zo=new U,Nd=new U,Jo=new U;class D extends jt{constructor(e=new Ut,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(Ml.fromBufferAttribute(h,e),o?Zo.addScaledVector(Ml,d):Zo.addScaledVector(Ml.sub(t),d))}t.add(Zo)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(qo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(qo,Dd)===null||Es.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Id.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Id),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const v=f[g],m=o[v.materialIndex],b=Math.max(v.start,p.start),M=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let _=b,k=M;_<k;_+=3){const R=a.getX(_),N=a.getX(_+1),G=a.getX(_+2);i=Qo(this,m,e,n,c,d,h,R,N,G),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=g,m=y;v<m;v+=3){const b=a.getX(v),M=a.getX(v+1),_=a.getX(v+2);i=Qo(this,o,e,n,c,d,h,b,M,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const v=f[g],m=o[v.materialIndex],b=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let _=b,k=M;_<k;_+=3){const R=_,N=_+1,G=_+2;i=Qo(this,m,e,n,c,d,h,R,N,G),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=g,m=y;v<m;v+=3){const b=v,M=v+1,_=v+2;i=Qo(this,o,e,n,c,d,h,b,M,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}}function B0(s,e,t,n,i,r,o,a){let l;if(e.side===_n?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Ri,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:s}}function Qo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,jo),s.getVertexPosition(l,Yo),s.getVertexPosition(c,Ko);const d=B0(s,e,t,n,jo,Yo,Ko,Nd);if(d){const h=new U;ti.getBarycoord(Nd,jo,Yo,Ko,h),i&&(d.uv=ti.getInterpolatedAttribute(i,a,l,c,h,new ze)),r&&(d.uv1=ti.getInterpolatedAttribute(r,a,l,c,h,new ze)),o&&(d.normal=ti.getInterpolatedAttribute(o,a,l,c,h,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};ti.getNormal(jo,Yo,Ko,f.normal),d.face=f,d.barycoord=h}return d}class Re extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(h,2));function g(y,v,m,b,M,_,k,R,N,G,E){const S=_/N,z=k/G,K=_/2,$=k/2,re=R/2,we=N+1,ne=G+1;let Le=0,ue=0;const Se=new U;for(let Ne=0;Ne<ne;Ne++){const je=Ne*z-$;for(let Ze=0;Ze<we;Ze++){const dt=Ze*S-K;Se[y]=dt*b,Se[v]=je*M,Se[m]=re,c.push(Se.x,Se.y,Se.z),Se[y]=0,Se[v]=0,Se[m]=R>0?1:-1,d.push(Se.x,Se.y,Se.z),h.push(Ze/N),h.push(1-Ne/G),Le+=1}}for(let Ne=0;Ne<G;Ne++)for(let je=0;je<N;je++){const Ze=f+je+we*Ne,dt=f+je+we*(Ne+1),ye=f+(je+1)+we*(Ne+1),Ee=f+(je+1)+we*Ne;l.push(Ze,dt,Ee),l.push(dt,ye,Ee),ue+=6}a.addGroup(p,ue,E),p+=ue,f+=Le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Er(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zn(s){const e={};for(let t=0;t<s.length;t++){const n=Er(s[t]);for(const i in n)e[i]=n[i]}return e}function z0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Lf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Gn={clone:Er,merge:zn};var H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends hi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class If extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new U,Ud=new ze,Od=new ze;class Nn extends If{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Od),t.subVectors(Od,Ud)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const er=-90,tr=1;class V0 extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Nn(er,tr,e,t);i.layers=this.layers,this.add(i);const r=new Nn(er,tr,e,t);r.layers=this.layers,this.add(r);const o=new Nn(er,tr,e,t);o.layers=this.layers,this.add(o);const a=new Nn(er,tr,e,t);a.layers=this.layers,this.add(a);const l=new Nn(er,tr,e,t);l.layers=this.layers,this.add(l);const c=new Nn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Df extends tn{constructor(e,t,n,i,r,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Mr,super(e,t,n,i,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class W0 extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Df(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Re(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Dn});r.uniforms.tEquirect.value=t;const o=new D(i,r),a=t.minFilter;return t.minFilter===Ai&&(t.minFilter=cn),new V0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Sl=new U,X0=new U,q0=new Tt;class hs{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Sl.subVectors(n,t).cross(X0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Sl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||q0.getNormalMatrix(e),i=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const As=new Li,$o=new U;class lu{constructor(e=new hs,t=new hs,n=new hs,i=new hs,r=new hs,o=new hs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ki){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],f=i[7],p=i[8],g=i[9],y=i[10],v=i[11],m=i[12],b=i[13],M=i[14],_=i[15];if(n[0].setComponents(l-r,f-c,v-p,_-m).normalize(),n[1].setComponents(l+r,f+c,v+p,_+m).normalize(),n[2].setComponents(l+o,f+d,v+g,_+b).normalize(),n[3].setComponents(l-o,f-d,v-g,_-b).normalize(),n[4].setComponents(l-a,f-h,v-y,_-M).normalize(),t===Ki)n[5].setComponents(l+a,f+h,v+y,_+M).normalize();else if(t===Ua)n[5].setComponents(a,h,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if($o.x=i.normal.x>0?e.max.x:e.min.x,$o.y=i.normal.y>0?e.max.y:e.min.y,$o.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function j0(s){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const y=h[p];s.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class lt extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=e/a,f=t/l,p=[],g=[],y=[],v=[];for(let m=0;m<d;m++){const b=m*f-o;for(let M=0;M<c;M++){const _=M*h-r;g.push(_,-b,0),y.push(0,0,1),v.push(M/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){const M=b+c*m,_=b+c*(m+1),k=b+1+c*(m+1),R=b+1+c*m;p.push(M,_,R),p.push(_,k,R)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lt(e.width,e.height,e.widthSegments,e.heightSegments)}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ag=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,vg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,iv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Iv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ex=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Tx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:Y0,alphahash_pars_fragment:K0,alphamap_fragment:Z0,alphamap_pars_fragment:J0,alphatest_fragment:Q0,alphatest_pars_fragment:$0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:dg,clipping_planes_vertex:hg,color_fragment:fg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:vg,cube_uv_reflection_fragment:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:_g,displacementmap_vertex:wg,emissivemap_fragment:bg,emissivemap_pars_fragment:Mg,colorspace_fragment:Sg,colorspace_pars_fragment:Tg,envmap_fragment:Eg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Cg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:zg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Ig,fog_fragment:Dg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Og,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:kg,lights_pars_begin:Bg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:jg,lights_fragment_maps:Yg,lights_fragment_end:Kg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:$g,map_fragment:ev,map_pars_fragment:tv,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphinstance_vertex:ov,morphcolor_vertex:av,morphnormal_vertex:lv,morphtarget_pars_vertex:cv,morphtarget_vertex:uv,normal_fragment_begin:dv,normal_fragment_maps:hv,normal_pars_fragment:fv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:vv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:yv,iridescence_pars_fragment:_v,opaque_fragment:wv,packing:bv,premultiplied_alpha_fragment:Mv,project_vertex:Sv,dithering_fragment:Tv,dithering_pars_fragment:Ev,roughnessmap_fragment:Av,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Pv,shadowmap_vertex:Lv,shadowmask_pars_fragment:Iv,skinbase_vertex:Dv,skinning_pars_vertex:Nv,skinning_vertex:Uv,skinnormal_vertex:Ov,specularmap_fragment:Fv,specularmap_pars_fragment:kv,tonemapping_fragment:Bv,tonemapping_pars_fragment:zv,transmission_fragment:Hv,transmission_pars_fragment:Gv,uv_pars_fragment:Vv,uv_pars_vertex:Wv,uv_vertex:Xv,worldpos_vertex:qv,background_vert:jv,background_frag:Yv,backgroundCube_vert:Kv,backgroundCube_frag:Zv,cube_vert:Jv,cube_frag:Qv,depth_vert:$v,depth_frag:ex,distanceRGBA_vert:tx,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:ux,meshmatcap_vert:dx,meshmatcap_frag:hx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:vx,meshphysical_frag:xx,meshtoon_vert:yx,meshtoon_frag:_x,points_vert:wx,points_frag:bx,shadow_vert:Mx,shadow_frag:Sx,sprite_vert:Tx,sprite_frag:Ex},Ye={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Mi={basic:{uniforms:zn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:zn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:zn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:zn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:zn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:zn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:zn([Ye.points,Ye.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:zn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:zn([Ye.common,Ye.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:zn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:zn([Ye.sprite,Ye.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:zn([Ye.common,Ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:zn([Ye.lights,Ye.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Mi.physical={uniforms:zn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const ea={r:0,b:0,g:0},Cs=new Pi,Ax=new gt;function Cx(s,e,t,n,i,r,o){const a=new Qe(0);let l=r===!0?0:1,c,d,h=null,f=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function y(b){let M=!1;const _=g(b);_===null?m(a,l):_&&_.isColor&&(m(_,1),M=!0);const k=s.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(b,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===Ga)?(d===void 0&&(d=new D(new Re(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Er(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(k,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Cs.copy(M.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(Cs)),d.material.toneMapped=Dt.getTransfer(_.colorSpace)!==Ht,(h!==_||f!==_.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=_,f=_.version,p=s.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new D(new lt(2,2),new Kt({name:"BackgroundMaterial",uniforms:Er(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(_.colorSpace)!==Ht,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(ea,Lf(s)),n.buffers.color.setClear(ea.r,ea.g,ea.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:y,addToRenderList:v}}function Rx(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(S,z,K,$,re){let we=!1;const ne=h($,K,z);r!==ne&&(r=ne,c(r.object)),we=p(S,$,K,re),we&&g(S,$,K,re),re!==null&&e.update(re,s.ELEMENT_ARRAY_BUFFER),(we||o)&&(o=!1,_(S,z,K,$),re!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function d(S){return s.deleteVertexArray(S)}function h(S,z,K){const $=K.wireframe===!0;let re=n[S.id];re===void 0&&(re={},n[S.id]=re);let we=re[z.id];we===void 0&&(we={},re[z.id]=we);let ne=we[$];return ne===void 0&&(ne=f(l()),we[$]=ne),ne}function f(S){const z=[],K=[],$=[];for(let re=0;re<t;re++)z[re]=0,K[re]=0,$[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:K,attributeDivisors:$,object:S,attributes:{},index:null}}function p(S,z,K,$){const re=r.attributes,we=z.attributes;let ne=0;const Le=K.getAttributes();for(const ue in Le)if(Le[ue].location>=0){const Ne=re[ue];let je=we[ue];if(je===void 0&&(ue==="instanceMatrix"&&S.instanceMatrix&&(je=S.instanceMatrix),ue==="instanceColor"&&S.instanceColor&&(je=S.instanceColor)),Ne===void 0||Ne.attribute!==je||je&&Ne.data!==je.data)return!0;ne++}return r.attributesNum!==ne||r.index!==$}function g(S,z,K,$){const re={},we=z.attributes;let ne=0;const Le=K.getAttributes();for(const ue in Le)if(Le[ue].location>=0){let Ne=we[ue];Ne===void 0&&(ue==="instanceMatrix"&&S.instanceMatrix&&(Ne=S.instanceMatrix),ue==="instanceColor"&&S.instanceColor&&(Ne=S.instanceColor));const je={};je.attribute=Ne,Ne&&Ne.data&&(je.data=Ne.data),re[ue]=je,ne++}r.attributes=re,r.attributesNum=ne,r.index=$}function y(){const S=r.newAttributes;for(let z=0,K=S.length;z<K;z++)S[z]=0}function v(S){m(S,0)}function m(S,z){const K=r.newAttributes,$=r.enabledAttributes,re=r.attributeDivisors;K[S]=1,$[S]===0&&(s.enableVertexAttribArray(S),$[S]=1),re[S]!==z&&(s.vertexAttribDivisor(S,z),re[S]=z)}function b(){const S=r.newAttributes,z=r.enabledAttributes;for(let K=0,$=z.length;K<$;K++)z[K]!==S[K]&&(s.disableVertexAttribArray(K),z[K]=0)}function M(S,z,K,$,re,we,ne){ne===!0?s.vertexAttribIPointer(S,z,K,re,we):s.vertexAttribPointer(S,z,K,$,re,we)}function _(S,z,K,$){y();const re=$.attributes,we=K.getAttributes(),ne=z.defaultAttributeValues;for(const Le in we){const ue=we[Le];if(ue.location>=0){let Se=re[Le];if(Se===void 0&&(Le==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),Le==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),Se!==void 0){const Ne=Se.normalized,je=Se.itemSize,Ze=e.get(Se);if(Ze===void 0)continue;const dt=Ze.buffer,ye=Ze.type,Ee=Ze.bytesPerElement,Oe=ye===s.INT||ye===s.UNSIGNED_INT||Se.gpuType===Qc;if(Se.isInterleavedBufferAttribute){const Ue=Se.data,ke=Ue.stride,Xe=Se.offset;if(Ue.isInstancedInterleavedBuffer){for(let rt=0;rt<ue.locationSize;rt++)m(ue.location+rt,Ue.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let rt=0;rt<ue.locationSize;rt++)v(ue.location+rt);s.bindBuffer(s.ARRAY_BUFFER,dt);for(let rt=0;rt<ue.locationSize;rt++)M(ue.location+rt,je/ue.locationSize,ye,Ne,ke*Ee,(Xe+je/ue.locationSize*rt)*Ee,Oe)}else{if(Se.isInstancedBufferAttribute){for(let Ue=0;Ue<ue.locationSize;Ue++)m(ue.location+Ue,Se.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ue=0;Ue<ue.locationSize;Ue++)v(ue.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,dt);for(let Ue=0;Ue<ue.locationSize;Ue++)M(ue.location+Ue,je/ue.locationSize,ye,Ne,je*Ee,je/ue.locationSize*Ue*Ee,Oe)}}else if(ne!==void 0){const Ne=ne[Le];if(Ne!==void 0)switch(Ne.length){case 2:s.vertexAttrib2fv(ue.location,Ne);break;case 3:s.vertexAttrib3fv(ue.location,Ne);break;case 4:s.vertexAttrib4fv(ue.location,Ne);break;default:s.vertexAttrib1fv(ue.location,Ne)}}}}b()}function k(){G();for(const S in n){const z=n[S];for(const K in z){const $=z[K];for(const re in $)d($[re].object),delete $[re];delete z[K]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;const z=n[S.id];for(const K in z){const $=z[K];for(const re in $)d($[re].object),delete $[re];delete z[K]}delete n[S.id]}function N(S){for(const z in n){const K=n[z];if(K[S.id]===void 0)continue;const $=K[S.id];for(const re in $)d($[re].object),delete $[re];delete K[S.id]}}function G(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:G,resetDefaultState:E,dispose:k,releaseStatesOfGeometry:R,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:v,disableUnusedAttributes:b}}function Px(s,e,t){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];t.update(p,n,1)}function l(c,d,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=d[y]*f[y];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(N){return!(N!==ni&&n.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){const G=N===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==es&&n.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Hn&&!G)}function l(N){if(N==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:k,maxSamples:R}}function Ix(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new hs,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||r&&!v)r?d(null):c();else{const b=r?0:n,M=b*4;let _=m.clippingState||null;l.value=_,_=d(g,f,M,p);for(let k=0;k!==M;++k)_[k]=t[k];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,f,p,g){const y=h!==null?h.length:0;let v=null;if(y!==0){if(v=l.value,g!==!0||v===null){const m=p+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(v===null||v.length<m)&&(v=new Float32Array(m));for(let M=0,_=p;M!==y;++M,_+=4)o.copy(h[M]).applyMatrix4(b,a),o.normal.toArray(v,_),v[_+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}function Dx(s){let e=new WeakMap;function t(o,a){return a===vo?o.mapping=Mr:a===uc&&(o.mapping=Sr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vo||a===uc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new W0(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Wa extends If{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const dr=4,Fd=[.125,.215,.35,.446,.526,.582],Ds=20,Tl=new Wa,kd=new Qe;let El=null,Al=0,Cl=0,Rl=!1;const Ls=(1+Math.sqrt(5))/2,nr=1/Ls,Bd=[new U(-Ls,nr,0),new U(Ls,nr,0),new U(-nr,0,Ls),new U(nr,0,Ls),new U(0,Ls,-nr),new U(0,Ls,nr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Oa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Al,Cl),this._renderer.xr.enabled=Rl,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:yn,format:ni,colorSpace:Mn,depthBuffer:!1},i=zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(r)),this._blurMaterial=Ux(r,e,t)}return i}_compileMaterial(e){const t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,n,i){const a=new Nn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(kd),d.toneMapping=vs,d.autoClear=!1;const p=new qe({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new D(new Re,p);let y=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,y=!0):(p.color.copy(kd),y=!0);for(let m=0;m<6;m++){const b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const M=this._cubeSize;ta(i,b*M,m>2?M:0,M,M),d.setRenderTarget(i),y&&d.render(g,a),d.render(e,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Mr||e.mapping===Sr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new D(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Tl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bd[(i-r-1)%Bd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new D(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ds-1),y=r/g,v=isFinite(r)?1+Math.floor(d*y):Ds;v>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ds}`);const m=[];let b=0;for(let N=0;N<Ds;++N){const G=N/y,E=Math.exp(-G*G/2);m.push(E),N===0?b+=E:N<v&&(b+=2*E)}for(let N=0;N<m.length;N++)m[N]=m[N]/b;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const _=this._sizeLods[i],k=3*_*(i>M-dr?i-M+dr:0),R=4*(this._cubeSize-_);ta(t,k,R,3*_,2*_),l.setRenderTarget(t),l.render(h,Tl)}}function Nx(s){const e=[],t=[],n=[];let i=s;const r=s-dr+1+Fd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-dr?l=Fd[o-s+dr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,y=3,v=2,m=1,b=new Float32Array(y*g*p),M=new Float32Array(v*g*p),_=new Float32Array(m*g*p);for(let R=0;R<p;R++){const N=R%3*2/3-1,G=R>2?0:-1,E=[N,G,0,N+2/3,G,0,N+2/3,G+1,0,N,G,0,N+2/3,G+1,0,N,G+1,0];b.set(E,y*g*R),M.set(f,v*g*R);const S=[R,R,R,R,R,R];_.set(S,m*g*R)}const k=new Ut;k.setAttribute("position",new an(b,y)),k.setAttribute("uv",new an(M,v)),k.setAttribute("faceIndex",new an(_,m)),e.push(k),i>dr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zd(s,e,t){const n=new bn(s,e,t);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ux(s,e,t){const n=new Float32Array(Ds),i=new U(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Hd(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Gd(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function cu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ox(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===vo||l===uc,d=l===Mr||l===Sr;if(c||d){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Oa(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&i(p)?(t===null&&(t=new Oa(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kx(s,e,t,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const y=f.morphAttributes[g];for(let v=0,m=y.length;v<m;v++)e.remove(y[v])}f.removeEventListener("dispose",o),delete i[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)e.update(f[g],s.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const y=p[g];for(let v=0,m=y.length;v<m;v++)e.update(y[v],s.ARRAY_BUFFER)}}function c(h){const f=[],p=h.index,g=h.attributes.position;let y=0;if(p!==null){const b=p.array;y=p.version;for(let M=0,_=b.length;M<_;M+=3){const k=b[M+0],R=b[M+1],N=b[M+2];f.push(k,R,R,N,N,k)}}else if(g!==void 0){const b=g.array;y=g.version;for(let M=0,_=b.length/3-1;M<_;M+=3){const k=M+0,R=M+1,N=M+2;f.push(k,R,R,N,N,k)}}else return;const v=new(Tf(f)?Pf:Rf)(f,1);v.version=y;const m=r.get(h);m&&e.remove(m),r.set(h,v)}function d(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Bx(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let v=0;for(let m=0;m<g;m++)v+=p[m];t.update(v,n,1)}function h(f,p,g,y){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)c(f[m]/o,p[m],y[m]);else{v.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,y,0,g);let m=0;for(let b=0;b<g;b++)m+=p[b]*y[b];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function zx(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Hx(s,e,t){const n=new WeakMap,i=new Nt;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let E=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,k=1;_>e.maxTextureSize&&(k=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const R=new Float32Array(_*k*4*h),N=new Af(R,_,k,h);N.type=Hn,N.needsUpdate=!0;const G=M*4;for(let S=0;S<h;S++){const z=v[S],K=m[S],$=b[S],re=_*k*4*S;for(let we=0;we<z.count;we++){const ne=we*G;p===!0&&(i.fromBufferAttribute(z,we),R[re+ne+0]=i.x,R[re+ne+1]=i.y,R[re+ne+2]=i.z,R[re+ne+3]=0),g===!0&&(i.fromBufferAttribute(K,we),R[re+ne+4]=i.x,R[re+ne+5]=i.y,R[re+ne+6]=i.z,R[re+ne+7]=0),y===!0&&(i.fromBufferAttribute($,we),R[re+ne+8]=i.x,R[re+ne+9]=i.y,R[re+ne+10]=i.z,R[re+ne+11]=$.itemSize===4?i.w:1)}}f={count:h,texture:N,size:new ze(_,k)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Gx(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class uu extends tn{constructor(e,t,n,i,r,o,a,l,c,d=pr){if(d!==pr&&d!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===pr&&(n=Fs),n===void 0&&d===Bs&&(n=ks),super(null,i,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Uf=new tn,Vd=new uu(1,1),Of=new Af,Ff=new E0,kf=new Df,Wd=[],Xd=[],qd=new Float32Array(16),jd=new Float32Array(9),Yd=new Float32Array(4);function Nr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Wd[i];if(r===void 0&&(r=new Float32Array(i),Wd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Xa(s,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Vx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Wx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function Xx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function qx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function jx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;Yd.set(n),s.uniformMatrix2fv(this.addr,!1,Yd),dn(t,n)}}function Yx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;jd.set(n),s.uniformMatrix3fv(this.addr,!1,jd),dn(t,n)}}function Kx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;qd.set(n),s.uniformMatrix4fv(this.addr,!1,qd),dn(t,n)}}function Zx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Jx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function Qx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function $x(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function e1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function t1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function n1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function i1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function s1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Vd.compareFunction=Sf,r=Vd):r=Uf,t.setTexture2D(e||r,i)}function r1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ff,i)}function o1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||kf,i)}function a1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Of,i)}function l1(s){switch(s){case 5126:return Vx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return jx;case 35675:return Yx;case 35676:return Kx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return Qx;case 35669:case 35673:return $x;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return a1}}function c1(s,e){s.uniform1fv(this.addr,e)}function u1(s,e){const t=Nr(e,this.size,2);s.uniform2fv(this.addr,t)}function d1(s,e){const t=Nr(e,this.size,3);s.uniform3fv(this.addr,t)}function h1(s,e){const t=Nr(e,this.size,4);s.uniform4fv(this.addr,t)}function f1(s,e){const t=Nr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function p1(s,e){const t=Nr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function m1(s,e){const t=Nr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function g1(s,e){s.uniform1iv(this.addr,e)}function v1(s,e){s.uniform2iv(this.addr,e)}function x1(s,e){s.uniform3iv(this.addr,e)}function y1(s,e){s.uniform4iv(this.addr,e)}function _1(s,e){s.uniform1uiv(this.addr,e)}function w1(s,e){s.uniform2uiv(this.addr,e)}function b1(s,e){s.uniform3uiv(this.addr,e)}function M1(s,e){s.uniform4uiv(this.addr,e)}function S1(s,e,t){const n=this.cache,i=e.length,r=Xa(t,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Uf,r[o])}function T1(s,e,t){const n=this.cache,i=e.length,r=Xa(t,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ff,r[o])}function E1(s,e,t){const n=this.cache,i=e.length,r=Xa(t,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||kf,r[o])}function A1(s,e,t){const n=this.cache,i=e.length,r=Xa(t,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Of,r[o])}function C1(s){switch(s){case 5126:return c1;case 35664:return u1;case 35665:return d1;case 35666:return h1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return v1;case 35668:case 35672:return x1;case 35669:case 35673:return y1;case 5125:return _1;case 36294:return w1;case 36295:return b1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return A1}}class R1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l1(t.type)}}class P1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C1(t.type)}}class L1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Pl=/(\w+)(\])?(\[|\.)?/g;function Kd(s,e){s.seq.push(e),s.map[e.id]=e}function I1(s,e,t){const n=s.name,i=n.length;for(Pl.lastIndex=0;;){const r=Pl.exec(n),o=Pl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Kd(t,c===void 0?new R1(a,s,e):new P1(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new L1(a),Kd(t,h)),t=h}}}class La{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);I1(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Zd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const D1=37297;let N1=0;function U1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Jd=new Tt;function O1(s){Dt._getMatrix(Jd,Dt.workingColorSpace,s);const e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(s)){case Va:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Qd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+U1(s.getShaderSource(e),o)}else return i}function F1(s,e){const t=O1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k1(s,e){let t;switch(e){case of:t="Linear";break;case af:t="Reinhard";break;case lf:t="Cineon";break;case Jc:t="ACESFilmic";break;case cf:t="AgX";break;case uf:t="Neutral";break;case zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const na=new U;function B1(){Dt.getLuminanceCoefficients(na);const s=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function H1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ro(s){return s!==""}function $d(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(s){return s.replace(V1,X1)}const W1=new Map;function X1(s,e){let t=Et[e];if(t===void 0){const n=W1.get(e);if(n!==void 0)t=Et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bc(t)}const q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(s){return s.replace(q1,j1)}function j1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function nh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Y1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$h?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function K1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Mr:case Sr:e="ENVMAP_TYPE_CUBE";break;case Ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Sr:e="ENVMAP_MODE_REFRACTION";break}return e}function J1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rf:e="ENVMAP_BLENDING_MULTIPLY";break;case km:e="ENVMAP_BLENDING_MIX";break;case Bm:e="ENVMAP_BLENDING_ADD";break}return e}function Q1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $1(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Y1(t),c=K1(t),d=Z1(t),h=J1(t),f=Q1(t),p=z1(t),g=H1(r),y=i.createProgram();let v,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(v=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?Et.tonemapping_pars_fragment:"",t.toneMapping!==vs?k1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,F1("linearToOutputTexel",t.outputColorSpace),B1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=Bc(o),o=$d(o,t),o=eh(o,t),a=Bc(a),a=$d(a,t),a=eh(a,t),o=th(o),a=th(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=b+v+o,_=b+m+a,k=Zd(i,i.VERTEX_SHADER,M),R=Zd(i,i.FRAGMENT_SHADER,_);i.attachShader(y,k),i.attachShader(y,R),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function N(z){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(y).trim(),$=i.getShaderInfoLog(k).trim(),re=i.getShaderInfoLog(R).trim();let we=!0,ne=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(we=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,k,R);else{const Le=Qd(i,k,"vertex"),ue=Qd(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+K+`
`+Le+`
`+ue)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):($===""||re==="")&&(ne=!1);ne&&(z.diagnostics={runnable:we,programLog:K,vertexShader:{log:$,prefix:v},fragmentShader:{log:re,prefix:m}})}i.deleteShader(k),i.deleteShader(R),G=new La(i,y),E=G1(i,y)}let G;this.getUniforms=function(){return G===void 0&&N(this),G};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(y,D1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=k,this.fragmentShader=R,this}let ey=0;class ty{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ny(e),t.set(e,n)),n}}class ny{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}}function iy(s,e,t,n,i,r,o){const a=new au,l=new ty,c=new Set,d=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return c.add(E),E===0?"uv":`uv${E}`}function v(E,S,z,K,$){const re=K.fog,we=$.geometry,ne=E.isMeshStandardMaterial?K.environment:null,Le=(E.isMeshStandardMaterial?t:e).get(E.envMap||ne),ue=Le&&Le.mapping===Ga?Le.image.height:null,Se=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const Ne=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,je=Ne!==void 0?Ne.length:0;let Ze=0;we.morphAttributes.position!==void 0&&(Ze=1),we.morphAttributes.normal!==void 0&&(Ze=2),we.morphAttributes.color!==void 0&&(Ze=3);let dt,ye,Ee,Oe;if(Se){const it=Mi[Se];dt=it.vertexShader,ye=it.fragmentShader}else dt=E.vertexShader,ye=E.fragmentShader,l.update(E),Ee=l.getVertexShaderID(E),Oe=l.getFragmentShaderID(E);const Ue=s.getRenderTarget(),ke=s.state.buffers.depth.getReversed(),Xe=$.isInstancedMesh===!0,rt=$.isBatchedMesh===!0,yt=!!E.map,et=!!E.matcap,wt=!!Le,j=!!E.aoMap,Bt=!!E.lightMap,ct=!!E.bumpMap,ut=!!E.normalMap,tt=!!E.displacementMap,Mt=!!E.emissiveMap,We=!!E.metalnessMap,I=!!E.roughnessMap,T=E.anisotropy>0,ee=E.clearcoat>0,be=E.dispersion>0,Ae=E.iridescence>0,Me=E.sheen>0,Je=E.transmission>0,X=T&&!!E.anisotropyMap,te=ee&&!!E.clearcoatMap,ae=ee&&!!E.clearcoatNormalMap,fe=ee&&!!E.clearcoatRoughnessMap,Ce=Ae&&!!E.iridescenceMap,Te=Ae&&!!E.iridescenceThicknessMap,V=Me&&!!E.sheenColorMap,oe=Me&&!!E.sheenRoughnessMap,Ie=!!E.specularMap,ge=!!E.specularColorMap,Pe=!!E.specularIntensityMap,H=Je&&!!E.transmissionMap,J=Je&&!!E.thicknessMap,Q=!!E.gradientMap,pe=!!E.alphaMap,F=E.alphaTest>0,W=!!E.alphaHash,_e=!!E.extensions;let Ve=vs;E.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(Ve=s.toneMapping);const nt={shaderID:Se,shaderType:E.type,shaderName:E.name,vertexShader:dt,fragmentShader:ye,defines:E.defines,customVertexShaderID:Ee,customFragmentShaderID:Oe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:rt,batchingColor:rt&&$._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&$.instanceColor!==null,instancingMorph:Xe&&$.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Mn,alphaToCoverage:!!E.alphaToCoverage,map:yt,matcap:et,envMap:wt,envMapMode:wt&&Le.mapping,envMapCubeUVHeight:ue,aoMap:j,lightMap:Bt,bumpMap:ct,normalMap:ut,displacementMap:f&&tt,emissiveMap:Mt,normalMapObjectSpace:ut&&E.normalMapType===Ym,normalMapTangentSpace:ut&&E.normalMapType===ru,metalnessMap:We,roughnessMap:I,anisotropy:T,anisotropyMap:X,clearcoat:ee,clearcoatMap:te,clearcoatNormalMap:ae,clearcoatRoughnessMap:fe,dispersion:be,iridescence:Ae,iridescenceMap:Ce,iridescenceThicknessMap:Te,sheen:Me,sheenColorMap:V,sheenRoughnessMap:oe,specularMap:Ie,specularColorMap:ge,specularIntensityMap:Pe,transmission:Je,transmissionMap:H,thicknessMap:J,gradientMap:Q,opaque:E.transparent===!1&&E.blending===fr&&E.alphaToCoverage===!1,alphaMap:pe,alphaTest:F,alphaHash:W,combine:E.combine,mapUv:yt&&y(E.map.channel),aoMapUv:j&&y(E.aoMap.channel),lightMapUv:Bt&&y(E.lightMap.channel),bumpMapUv:ct&&y(E.bumpMap.channel),normalMapUv:ut&&y(E.normalMap.channel),displacementMapUv:tt&&y(E.displacementMap.channel),emissiveMapUv:Mt&&y(E.emissiveMap.channel),metalnessMapUv:We&&y(E.metalnessMap.channel),roughnessMapUv:I&&y(E.roughnessMap.channel),anisotropyMapUv:X&&y(E.anisotropyMap.channel),clearcoatMapUv:te&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:ae&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:V&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(E.sheenRoughnessMap.channel),specularMapUv:Ie&&y(E.specularMap.channel),specularColorMapUv:ge&&y(E.specularColorMap.channel),specularIntensityMapUv:Pe&&y(E.specularIntensityMap.channel),transmissionMapUv:H&&y(E.transmissionMap.channel),thicknessMapUv:J&&y(E.thicknessMap.channel),alphaMapUv:pe&&y(E.alphaMap.channel),vertexTangents:!!we.attributes.tangent&&(ut||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!we.attributes.uv&&(yt||pe),fog:!!re,useFog:E.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ke,skinning:$.isSkinnedMesh===!0,morphTargets:we.morphAttributes.position!==void 0,morphNormals:we.morphAttributes.normal!==void 0,morphColors:we.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:Ze,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ve,decodeVideoTexture:yt&&E.map.isVideoTexture===!0&&Dt.getTransfer(E.map.colorSpace)===Ht,decodeVideoTextureEmissive:Mt&&E.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(E.emissiveMap.colorSpace)===Ht,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xn,flipSided:E.side===_n,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:_e&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&E.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function m(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const z in E.defines)S.push(z),S.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(b(S,E),M(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function b(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){const S=g[E.type];let z;if(S){const K=Mi[S];z=Gn.clone(K.uniforms)}else z=E.uniforms;return z}function k(E,S){let z;for(let K=0,$=d.length;K<$;K++){const re=d[K];if(re.cacheKey===S){z=re,++z.usedTimes;break}}return z===void 0&&(z=new $1(s,S,E,r),d.push(z)),z}function R(E){if(--E.usedTimes===0){const S=d.indexOf(E);d[S]=d[d.length-1],d.pop(),E.destroy()}}function N(E){l.remove(E)}function G(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:_,acquireProgram:k,releaseProgram:R,releaseShaderCache:N,programs:d,dispose:G}}function sy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ry(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ih(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,p,g,y,v){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:v},s[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=v),e++,m}function a(h,f,p,g,y,v){const m=o(h,f,p,g,y,v);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):t.push(m)}function l(h,f,p,g,y,v){const m=o(h,f,p,g,y,v);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||ry),n.length>1&&n.sort(f||ih),i.length>1&&i.sort(f||ih)}function d(){for(let h=e,f=s.length;h<f;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:d,sort:c}}function oy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new sh,s.set(n,[o])):i>=r.length?(o=new sh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ay(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Qe};break;case"SpotLight":t={position:new U,direction:new U,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function ly(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let cy=0;function uy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function dy(s){const e=new ay,t=ly(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new gt,o=new gt;function a(c){let d=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,y=0,v=0,m=0,b=0,M=0,_=0,k=0,R=0,N=0;c.sort(uy);for(let E=0,S=c.length;E<S;E++){const z=c[E],K=z.color,$=z.intensity,re=z.distance,we=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=K.r*$,h+=K.g*$,f+=K.b*$;else if(z.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(z.sh.coefficients[ne],$);N++}else if(z.isDirectionalLight){const ne=e.get(z);if(ne.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Le=z.shadow,ue=t.get(z);ue.shadowIntensity=Le.intensity,ue.shadowBias=Le.bias,ue.shadowNormalBias=Le.normalBias,ue.shadowRadius=Le.radius,ue.shadowMapSize=Le.mapSize,n.directionalShadow[p]=ue,n.directionalShadowMap[p]=we,n.directionalShadowMatrix[p]=z.shadow.matrix,b++}n.directional[p]=ne,p++}else if(z.isSpotLight){const ne=e.get(z);ne.position.setFromMatrixPosition(z.matrixWorld),ne.color.copy(K).multiplyScalar($),ne.distance=re,ne.coneCos=Math.cos(z.angle),ne.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ne.decay=z.decay,n.spot[y]=ne;const Le=z.shadow;if(z.map&&(n.spotLightMap[k]=z.map,k++,Le.updateMatrices(z),z.castShadow&&R++),n.spotLightMatrix[y]=Le.matrix,z.castShadow){const ue=t.get(z);ue.shadowIntensity=Le.intensity,ue.shadowBias=Le.bias,ue.shadowNormalBias=Le.normalBias,ue.shadowRadius=Le.radius,ue.shadowMapSize=Le.mapSize,n.spotShadow[y]=ue,n.spotShadowMap[y]=we,_++}y++}else if(z.isRectAreaLight){const ne=e.get(z);ne.color.copy(K).multiplyScalar($),ne.halfWidth.set(z.width*.5,0,0),ne.halfHeight.set(0,z.height*.5,0),n.rectArea[v]=ne,v++}else if(z.isPointLight){const ne=e.get(z);if(ne.color.copy(z.color).multiplyScalar(z.intensity),ne.distance=z.distance,ne.decay=z.decay,z.castShadow){const Le=z.shadow,ue=t.get(z);ue.shadowIntensity=Le.intensity,ue.shadowBias=Le.bias,ue.shadowNormalBias=Le.normalBias,ue.shadowRadius=Le.radius,ue.shadowMapSize=Le.mapSize,ue.shadowCameraNear=Le.camera.near,ue.shadowCameraFar=Le.camera.far,n.pointShadow[g]=ue,n.pointShadowMap[g]=we,n.pointShadowMatrix[g]=z.shadow.matrix,M++}n.point[g]=ne,g++}else if(z.isHemisphereLight){const ne=e.get(z);ne.skyColor.copy(z.color).multiplyScalar($),ne.groundColor.copy(z.groundColor).multiplyScalar($),n.hemi[m]=ne,m++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const G=n.hash;(G.directionalLength!==p||G.pointLength!==g||G.spotLength!==y||G.rectAreaLength!==v||G.hemiLength!==m||G.numDirectionalShadows!==b||G.numPointShadows!==M||G.numSpotShadows!==_||G.numSpotMaps!==k||G.numLightProbes!==N)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+k-R,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=N,G.directionalLength=p,G.pointLength=g,G.spotLength=y,G.rectAreaLength=v,G.hemiLength=m,G.numDirectionalShadows=b,G.numPointShadows=M,G.numSpotShadows=_,G.numSpotMaps=k,G.numLightProbes=N,n.version=cy++)}function l(c,d){let h=0,f=0,p=0,g=0,y=0;const v=d.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){const M=c[m];if(M.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),h++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),p++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),o.identity(),r.copy(M.matrixWorld),r.premultiply(v),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),f++}else if(M.isHemisphereLight){const _=n.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(v),y++}}}return{setup:a,setupView:l,state:n}}function rh(s){const e=new dy(s),t=[],n=[];function i(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hy(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new rh(s),e.set(i,[a])):r>=o.length?(a=new rh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Bf extends hi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fy extends hi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gy(s,e,t){let n=new lu;const i=new ze,r=new ze,o=new Nt,a=new Bf({depthPacking:Mf}),l=new fy,c={},d=t.maxTextureSize,h={[Ri]:_n,[_n]:Ri,[xn]:xn},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:py,fragmentShader:my}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new D(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let m=this.type;this.render=function(R,N,G){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||R.length===0)return;const E=s.getRenderTarget(),S=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),K=s.state;K.setBlending(Dn),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const $=m!==Wi&&this.type===Wi,re=m===Wi&&this.type!==Wi;for(let we=0,ne=R.length;we<ne;we++){const Le=R[we],ue=Le.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",Le,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;i.copy(ue.mapSize);const Se=ue.getFrameExtents();if(i.multiply(Se),r.copy(ue.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/Se.x),i.x=r.x*Se.x,ue.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/Se.y),i.y=r.y*Se.y,ue.mapSize.y=r.y)),ue.map===null||$===!0||re===!0){const je=this.type!==Wi?{minFilter:en,magFilter:en}:{};ue.map!==null&&ue.map.dispose(),ue.map=new bn(i.x,i.y,je),ue.map.texture.name=Le.name+".shadowMap",ue.camera.updateProjectionMatrix()}s.setRenderTarget(ue.map),s.clear();const Ne=ue.getViewportCount();for(let je=0;je<Ne;je++){const Ze=ue.getViewport(je);o.set(r.x*Ze.x,r.y*Ze.y,r.x*Ze.z,r.y*Ze.w),K.viewport(o),ue.updateMatrices(Le,je),n=ue.getFrustum(),_(N,G,ue.camera,Le,this.type)}ue.isPointLightShadow!==!0&&this.type===Wi&&b(ue,G),ue.needsUpdate=!1}m=this.type,v.needsUpdate=!1,s.setRenderTarget(E,S,z)};function b(R,N){const G=e.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new bn(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(N,null,G,f,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(N,null,G,p,y,null)}function M(R,N,G,E){let S=null;const z=G.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)S=z;else if(S=G.isPointLight===!0?l:a,s.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const K=S.uuid,$=N.uuid;let re=c[K];re===void 0&&(re={},c[K]=re);let we=re[$];we===void 0&&(we=S.clone(),re[$]=we,N.addEventListener("dispose",k)),S=we}if(S.visible=N.visible,S.wireframe=N.wireframe,E===Wi?S.side=N.shadowSide!==null?N.shadowSide:N.side:S.side=N.shadowSide!==null?N.shadowSide:h[N.side],S.alphaMap=N.alphaMap,S.alphaTest=N.alphaTest,S.map=N.map,S.clipShadows=N.clipShadows,S.clippingPlanes=N.clippingPlanes,S.clipIntersection=N.clipIntersection,S.displacementMap=N.displacementMap,S.displacementScale=N.displacementScale,S.displacementBias=N.displacementBias,S.wireframeLinewidth=N.wireframeLinewidth,S.linewidth=N.linewidth,G.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const K=s.properties.get(S);K.light=G}return S}function _(R,N,G,E,S){if(R.visible===!1)return;if(R.layers.test(N.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Wi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld);const $=e.update(R),re=R.material;if(Array.isArray(re)){const we=$.groups;for(let ne=0,Le=we.length;ne<Le;ne++){const ue=we[ne],Se=re[ue.materialIndex];if(Se&&Se.visible){const Ne=M(R,Se,E,S);R.onBeforeShadow(s,R,N,G,$,Ne,ue),s.renderBufferDirect(G,null,$,Ne,R,ue),R.onAfterShadow(s,R,N,G,$,Ne,ue)}}}else if(re.visible){const we=M(R,re,E,S);R.onBeforeShadow(s,R,N,G,$,we,null),s.renderBufferDirect(G,null,$,we,R,null),R.onAfterShadow(s,R,N,G,$,we,null)}}const K=R.children;for(let $=0,re=K.length;$<re;$++)_(K[$],N,G,E,S)}function k(R){R.target.removeEventListener("dispose",k);for(const G in c){const E=c[G],S=R.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const vy={[ic]:sc,[rc]:lc,[oc]:cc,[br]:ac,[sc]:ic,[lc]:rc,[cc]:oc,[ac]:br};function xy(s,e){function t(){let H=!1;const J=new Nt;let Q=null;const pe=new Nt(0,0,0,0);return{setMask:function(F){Q!==F&&!H&&(s.colorMask(F,F,F,F),Q=F)},setLocked:function(F){H=F},setClear:function(F,W,_e,Ve,nt){nt===!0&&(F*=Ve,W*=Ve,_e*=Ve),J.set(F,W,_e,Ve),pe.equals(J)===!1&&(s.clearColor(F,W,_e,Ve),pe.copy(J))},reset:function(){H=!1,Q=null,pe.set(-1,0,0,0)}}}function n(){let H=!1,J=!1,Q=null,pe=null,F=null;return{setReversed:function(W){if(J!==W){const _e=e.get("EXT_clip_control");J?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT);const Ve=F;F=null,this.setClear(Ve)}J=W},getReversed:function(){return J},setTest:function(W){W?Ue(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(W){Q!==W&&!H&&(s.depthMask(W),Q=W)},setFunc:function(W){if(J&&(W=vy[W]),pe!==W){switch(W){case ic:s.depthFunc(s.NEVER);break;case sc:s.depthFunc(s.ALWAYS);break;case rc:s.depthFunc(s.LESS);break;case br:s.depthFunc(s.LEQUAL);break;case oc:s.depthFunc(s.EQUAL);break;case ac:s.depthFunc(s.GEQUAL);break;case lc:s.depthFunc(s.GREATER);break;case cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=W}},setLocked:function(W){H=W},setClear:function(W){F!==W&&(J&&(W=1-W),s.clearDepth(W),F=W)},reset:function(){H=!1,Q=null,pe=null,F=null,J=!1}}}function i(){let H=!1,J=null,Q=null,pe=null,F=null,W=null,_e=null,Ve=null,nt=null;return{setTest:function(it){H||(it?Ue(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(it){J!==it&&!H&&(s.stencilMask(it),J=it)},setFunc:function(it,Vt,ln){(Q!==it||pe!==Vt||F!==ln)&&(s.stencilFunc(it,Vt,ln),Q=it,pe=Vt,F=ln)},setOp:function(it,Vt,ln){(W!==it||_e!==Vt||Ve!==ln)&&(s.stencilOp(it,Vt,ln),W=it,_e=Vt,Ve=ln)},setLocked:function(it){H=it},setClear:function(it){nt!==it&&(s.clearStencil(it),nt=it)},reset:function(){H=!1,J=null,Q=null,pe=null,F=null,W=null,_e=null,Ve=null,nt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],g=null,y=!1,v=null,m=null,b=null,M=null,_=null,k=null,R=null,N=new Qe(0,0,0),G=0,E=!1,S=null,z=null,K=null,$=null,re=null;const we=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,Le=0;const ue=s.getParameter(s.VERSION);ue.indexOf("WebGL")!==-1?(Le=parseFloat(/^WebGL (\d)/.exec(ue)[1]),ne=Le>=1):ue.indexOf("OpenGL ES")!==-1&&(Le=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),ne=Le>=2);let Se=null,Ne={};const je=s.getParameter(s.SCISSOR_BOX),Ze=s.getParameter(s.VIEWPORT),dt=new Nt().fromArray(je),ye=new Nt().fromArray(Ze);function Ee(H,J,Q,pe){const F=new Uint8Array(4),W=s.createTexture();s.bindTexture(H,W),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _e=0;_e<Q;_e++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,F):s.texImage2D(J+_e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,F);return W}const Oe={};Oe[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Oe[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Oe[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ue(s.DEPTH_TEST),o.setFunc(br),ct(!1),ut(cd),Ue(s.CULL_FACE),j(Dn);function Ue(H){d[H]!==!0&&(s.enable(H),d[H]=!0)}function ke(H){d[H]!==!1&&(s.disable(H),d[H]=!1)}function Xe(H,J){return h[H]!==J?(s.bindFramebuffer(H,J),h[H]=J,H===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=J),H===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=J),!0):!1}function rt(H,J){let Q=p,pe=!1;if(H){Q=f.get(J),Q===void 0&&(Q=[],f.set(J,Q));const F=H.textures;if(Q.length!==F.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let W=0,_e=F.length;W<_e;W++)Q[W]=s.COLOR_ATTACHMENT0+W;Q.length=F.length,pe=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,pe=!0);pe&&s.drawBuffers(Q)}function yt(H){return g!==H?(s.useProgram(H),g=H,!0):!1}const et={[qi]:s.FUNC_ADD,[Sm]:s.FUNC_SUBTRACT,[Tm]:s.FUNC_REVERSE_SUBTRACT};et[Em]=s.MIN,et[Am]=s.MAX;const wt={[ec]:s.ZERO,[Cm]:s.ONE,[Rm]:s.SRC_COLOR,[tc]:s.SRC_ALPHA,[Dm]:s.SRC_ALPHA_SATURATE,[sf]:s.DST_COLOR,[nf]:s.DST_ALPHA,[Pm]:s.ONE_MINUS_SRC_COLOR,[nc]:s.ONE_MINUS_SRC_ALPHA,[Im]:s.ONE_MINUS_DST_COLOR,[Lm]:s.ONE_MINUS_DST_ALPHA,[Nm]:s.CONSTANT_COLOR,[Um]:s.ONE_MINUS_CONSTANT_COLOR,[Om]:s.CONSTANT_ALPHA,[Fm]:s.ONE_MINUS_CONSTANT_ALPHA};function j(H,J,Q,pe,F,W,_e,Ve,nt,it){if(H===Dn){y===!0&&(ke(s.BLEND),y=!1);return}if(y===!1&&(Ue(s.BLEND),y=!0),H!==tf){if(H!==v||it!==E){if((m!==qi||_!==qi)&&(s.blendEquation(s.FUNC_ADD),m=qi,_=qi),it)switch(H){case fr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qt:s.blendFunc(s.ONE,s.ONE);break;case ud:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case fr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ud:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,M=null,k=null,R=null,N.set(0,0,0),G=0,v=H,E=it}return}F=F||J,W=W||Q,_e=_e||pe,(J!==m||F!==_)&&(s.blendEquationSeparate(et[J],et[F]),m=J,_=F),(Q!==b||pe!==M||W!==k||_e!==R)&&(s.blendFuncSeparate(wt[Q],wt[pe],wt[W],wt[_e]),b=Q,M=pe,k=W,R=_e),(Ve.equals(N)===!1||nt!==G)&&(s.blendColor(Ve.r,Ve.g,Ve.b,nt),N.copy(Ve),G=nt),v=H,E=!1}function Bt(H,J){H.side===xn?ke(s.CULL_FACE):Ue(s.CULL_FACE);let Q=H.side===_n;J&&(Q=!Q),ct(Q),H.blending===fr&&H.transparent===!1?j(Dn):j(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const pe=H.stencilWrite;a.setTest(pe),pe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Mt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ue(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(H){S!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),S=H)}function ut(H){H!==bm?(Ue(s.CULL_FACE),H!==z&&(H===cd?s.cullFace(s.BACK):H===Mm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),z=H}function tt(H){H!==K&&(ne&&s.lineWidth(H),K=H)}function Mt(H,J,Q){H?(Ue(s.POLYGON_OFFSET_FILL),($!==J||re!==Q)&&(s.polygonOffset(J,Q),$=J,re=Q)):ke(s.POLYGON_OFFSET_FILL)}function We(H){H?Ue(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function I(H){H===void 0&&(H=s.TEXTURE0+we-1),Se!==H&&(s.activeTexture(H),Se=H)}function T(H,J,Q){Q===void 0&&(Se===null?Q=s.TEXTURE0+we-1:Q=Se);let pe=Ne[Q];pe===void 0&&(pe={type:void 0,texture:void 0},Ne[Q]=pe),(pe.type!==H||pe.texture!==J)&&(Se!==Q&&(s.activeTexture(Q),Se=Q),s.bindTexture(H,J||Oe[H]),pe.type=H,pe.texture=J)}function ee(){const H=Ne[Se];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function be(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(H){dt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),dt.copy(H))}function oe(H){ye.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),ye.copy(H))}function Ie(H,J){let Q=c.get(J);Q===void 0&&(Q=new WeakMap,c.set(J,Q));let pe=Q.get(H);pe===void 0&&(pe=s.getUniformBlockIndex(J,H.name),Q.set(H,pe))}function ge(H,J){const pe=c.get(J).get(H);l.get(J)!==pe&&(s.uniformBlockBinding(J,pe,H.__bindingPointIndex),l.set(J,pe))}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},Se=null,Ne={},h={},f=new WeakMap,p=[],g=null,y=!1,v=null,m=null,b=null,M=null,_=null,k=null,R=null,N=new Qe(0,0,0),G=0,E=!1,S=null,z=null,K=null,$=null,re=null,dt.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ue,disable:ke,bindFramebuffer:Xe,drawBuffers:rt,useProgram:yt,setBlending:j,setMaterial:Bt,setFlipSided:ct,setCullFace:ut,setLineWidth:tt,setPolygonOffset:Mt,setScissorTest:We,activeTexture:I,bindTexture:T,unbindTexture:ee,compressedTexImage2D:be,compressedTexImage3D:Ae,texImage2D:Ce,texImage3D:Te,updateUBOMapping:Ie,uniformBlockBinding:ge,texStorage2D:ae,texStorage3D:fe,texSubImage2D:Me,texSubImage3D:Je,compressedTexSubImage2D:X,compressedTexSubImage3D:te,scissor:V,viewport:oe,reset:Pe}}function oh(s,e,t,n){const i=yy(n);switch(t){case gf:return s*e;case xf:return s*e;case yf:return s*e*2;case Ao:return s*e/i.components*i.byteLength;case tu:return s*e/i.components*i.byteLength;case _f:return s*e*2/i.components*i.byteLength;case nu:return s*e*2/i.components*i.byteLength;case vf:return s*e*3/i.components*i.byteLength;case ni:return s*e*4/i.components*i.byteLength;case iu:return s*e*4/i.components*i.byteLength;case Ea:case Aa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hc:case pc:return Math.max(s,16)*Math.max(e,8)/4;case dc:case fc:return Math.max(s,8)*Math.max(e,8)/2;case mc:case gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pa:case Ic:case Dc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case wf:case Nc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Uc:case Oc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yy(s){switch(s){case es:case ff:return{byteLength:1,components:1};case xo:case pf:case yn:return{byteLength:2,components:1};case $c:case eu:return{byteLength:2,components:4};case Fs:case Qc:case Hn:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function _y(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):wo("canvas")}function y(I,T,ee){let be=1;const Ae=We(I);if((Ae.width>ee||Ae.height>ee)&&(be=ee/Math.max(Ae.width,Ae.height)),be<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Me=Math.floor(be*Ae.width),Je=Math.floor(be*Ae.height);h===void 0&&(h=g(Me,Je));const X=T?g(Me,Je):h;return X.width=Me,X.height=Je,X.getContext("2d").drawImage(I,0,0,Me,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ae.width+"x"+Ae.height+") to ("+Me+"x"+Je+")."),X}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ae.width+"x"+Ae.height+")."),I;return I}function v(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,T,ee,be,Ae=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Me=T;if(T===s.RED&&(ee===s.FLOAT&&(Me=s.R32F),ee===s.HALF_FLOAT&&(Me=s.R16F),ee===s.UNSIGNED_BYTE&&(Me=s.R8)),T===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(Me=s.R8UI),ee===s.UNSIGNED_SHORT&&(Me=s.R16UI),ee===s.UNSIGNED_INT&&(Me=s.R32UI),ee===s.BYTE&&(Me=s.R8I),ee===s.SHORT&&(Me=s.R16I),ee===s.INT&&(Me=s.R32I)),T===s.RG&&(ee===s.FLOAT&&(Me=s.RG32F),ee===s.HALF_FLOAT&&(Me=s.RG16F),ee===s.UNSIGNED_BYTE&&(Me=s.RG8)),T===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(Me=s.RG8UI),ee===s.UNSIGNED_SHORT&&(Me=s.RG16UI),ee===s.UNSIGNED_INT&&(Me=s.RG32UI),ee===s.BYTE&&(Me=s.RG8I),ee===s.SHORT&&(Me=s.RG16I),ee===s.INT&&(Me=s.RG32I)),T===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),ee===s.UNSIGNED_INT&&(Me=s.RGB32UI),ee===s.BYTE&&(Me=s.RGB8I),ee===s.SHORT&&(Me=s.RGB16I),ee===s.INT&&(Me=s.RGB32I)),T===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),ee===s.UNSIGNED_INT&&(Me=s.RGBA32UI),ee===s.BYTE&&(Me=s.RGBA8I),ee===s.SHORT&&(Me=s.RGBA16I),ee===s.INT&&(Me=s.RGBA32I)),T===s.RGB&&ee===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),T===s.RGBA){const Je=Ae?Va:Dt.getTransfer(be);ee===s.FLOAT&&(Me=s.RGBA32F),ee===s.HALF_FLOAT&&(Me=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(Me=Je===Ht?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function _(I,T){let ee;return I?T===null||T===Fs||T===ks?ee=s.DEPTH24_STENCIL8:T===Hn?ee=s.DEPTH32F_STENCIL8:T===xo&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fs||T===ks?ee=s.DEPTH_COMPONENT24:T===Hn?ee=s.DEPTH_COMPONENT32F:T===xo&&(ee=s.DEPTH_COMPONENT16),ee}function k(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){const T=I.target;T.removeEventListener("dispose",R),G(T),T.isVideoTexture&&d.delete(T)}function N(I){const T=I.target;T.removeEventListener("dispose",N),S(T)}function G(I){const T=n.get(I);if(T.__webglInit===void 0)return;const ee=I.source,be=f.get(ee);if(be){const Ae=be[T.__cacheKey];Ae.usedTimes--,Ae.usedTimes===0&&E(I),Object.keys(be).length===0&&f.delete(ee)}n.remove(I)}function E(I){const T=n.get(I);s.deleteTexture(T.__webglTexture);const ee=I.source,be=f.get(ee);delete be[T.__cacheKey],o.memory.textures--}function S(I){const T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(T.__webglFramebuffer[be]))for(let Ae=0;Ae<T.__webglFramebuffer[be].length;Ae++)s.deleteFramebuffer(T.__webglFramebuffer[be][Ae]);else s.deleteFramebuffer(T.__webglFramebuffer[be]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[be])}else{if(Array.isArray(T.__webglFramebuffer))for(let be=0;be<T.__webglFramebuffer.length;be++)s.deleteFramebuffer(T.__webglFramebuffer[be]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let be=0;be<T.__webglColorRenderbuffer.length;be++)T.__webglColorRenderbuffer[be]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[be]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ee=I.textures;for(let be=0,Ae=ee.length;be<Ae;be++){const Me=n.get(ee[be]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(ee[be])}n.remove(I)}let z=0;function K(){z=0}function $(){const I=z;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),z+=1,I}function re(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function we(I,T){const ee=n.get(I);if(I.isVideoTexture&&tt(I),I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){const be=I.image;if(be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ye(ee,I,T);return}}t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+T)}function ne(I,T){const ee=n.get(I);if(I.version>0&&ee.__version!==I.version){ye(ee,I,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+T)}function Le(I,T){const ee=n.get(I);if(I.version>0&&ee.__version!==I.version){ye(ee,I,T);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+T)}function ue(I,T){const ee=n.get(I);if(I.version>0&&ee.__version!==I.version){Ee(ee,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+T)}const Se={[Vn]:s.REPEAT,[Ei]:s.CLAMP_TO_EDGE,[Da]:s.MIRRORED_REPEAT},Ne={[en]:s.NEAREST,[hf]:s.NEAREST_MIPMAP_NEAREST,[io]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Ta]:s.LINEAR_MIPMAP_NEAREST,[Ai]:s.LINEAR_MIPMAP_LINEAR},je={[Km]:s.NEVER,[t0]:s.ALWAYS,[Zm]:s.LESS,[Sf]:s.LEQUAL,[Jm]:s.EQUAL,[e0]:s.GEQUAL,[Qm]:s.GREATER,[$m]:s.NOTEQUAL};function Ze(I,T){if(T.type===Hn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===Ta||T.magFilter===io||T.magFilter===Ai||T.minFilter===cn||T.minFilter===Ta||T.minFilter===io||T.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Se[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Se[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Se[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ne[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ne[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,je[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==io&&T.minFilter!==Ai||T.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function dt(I,T){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R));const be=T.source;let Ae=f.get(be);Ae===void 0&&(Ae={},f.set(be,Ae));const Me=re(T);if(Me!==I.__cacheKey){Ae[Me]===void 0&&(Ae[Me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),Ae[Me].usedTimes++;const Je=Ae[I.__cacheKey];Je!==void 0&&(Ae[I.__cacheKey].usedTimes--,Je.usedTimes===0&&E(T)),I.__cacheKey=Me,I.__webglTexture=Ae[Me].texture}return ee}function ye(I,T,ee){let be=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(be=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(be=s.TEXTURE_3D);const Ae=dt(I,T),Me=T.source;t.bindTexture(be,I.__webglTexture,s.TEXTURE0+ee);const Je=n.get(Me);if(Me.version!==Je.__version||Ae===!0){t.activeTexture(s.TEXTURE0+ee);const X=Dt.getPrimaries(Dt.workingColorSpace),te=T.colorSpace===ji?null:Dt.getPrimaries(T.colorSpace),ae=T.colorSpace===ji||X===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let fe=y(T.image,!1,i.maxTextureSize);fe=Mt(T,fe);const Ce=r.convert(T.format,T.colorSpace),Te=r.convert(T.type);let V=M(T.internalFormat,Ce,Te,T.colorSpace,T.isVideoTexture);Ze(be,T);let oe;const Ie=T.mipmaps,ge=T.isVideoTexture!==!0,Pe=Je.__version===void 0||Ae===!0,H=Me.dataReady,J=k(T,fe);if(T.isDepthTexture)V=_(T.format===Bs,T.type),Pe&&(ge?t.texStorage2D(s.TEXTURE_2D,1,V,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,V,fe.width,fe.height,0,Ce,Te,null));else if(T.isDataTexture)if(Ie.length>0){ge&&Pe&&t.texStorage2D(s.TEXTURE_2D,J,V,Ie[0].width,Ie[0].height);for(let Q=0,pe=Ie.length;Q<pe;Q++)oe=Ie[Q],ge?H&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,Ce,Te,oe.data):t.texImage2D(s.TEXTURE_2D,Q,V,oe.width,oe.height,0,Ce,Te,oe.data);T.generateMipmaps=!1}else ge?(Pe&&t.texStorage2D(s.TEXTURE_2D,J,V,fe.width,fe.height),H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe.width,fe.height,Ce,Te,fe.data)):t.texImage2D(s.TEXTURE_2D,0,V,fe.width,fe.height,0,Ce,Te,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,J,V,Ie[0].width,Ie[0].height,fe.depth);for(let Q=0,pe=Ie.length;Q<pe;Q++)if(oe=Ie[Q],T.format!==ni)if(Ce!==null)if(ge){if(H)if(T.layerUpdates.size>0){const F=oh(oe.width,oe.height,T.format,T.type);for(const W of T.layerUpdates){const _e=oe.data.subarray(W*F/oe.data.BYTES_PER_ELEMENT,(W+1)*F/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,W,oe.width,oe.height,1,Ce,_e)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,fe.depth,Ce,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,V,oe.width,oe.height,fe.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?H&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,fe.depth,Ce,Te,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,V,oe.width,oe.height,fe.depth,0,Ce,Te,oe.data)}else{ge&&Pe&&t.texStorage2D(s.TEXTURE_2D,J,V,Ie[0].width,Ie[0].height);for(let Q=0,pe=Ie.length;Q<pe;Q++)oe=Ie[Q],T.format!==ni?Ce!==null?ge?H&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,Ce,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,V,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?H&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,Ce,Te,oe.data):t.texImage2D(s.TEXTURE_2D,Q,V,oe.width,oe.height,0,Ce,Te,oe.data)}else if(T.isDataArrayTexture)if(ge){if(Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,J,V,fe.width,fe.height,fe.depth),H)if(T.layerUpdates.size>0){const Q=oh(fe.width,fe.height,T.format,T.type);for(const pe of T.layerUpdates){const F=fe.data.subarray(pe*Q/fe.data.BYTES_PER_ELEMENT,(pe+1)*Q/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,fe.width,fe.height,1,Ce,Te,F)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Te,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,V,fe.width,fe.height,fe.depth,0,Ce,Te,fe.data);else if(T.isData3DTexture)ge?(Pe&&t.texStorage3D(s.TEXTURE_3D,J,V,fe.width,fe.height,fe.depth),H&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Te,fe.data)):t.texImage3D(s.TEXTURE_3D,0,V,fe.width,fe.height,fe.depth,0,Ce,Te,fe.data);else if(T.isFramebufferTexture){if(Pe)if(ge)t.texStorage2D(s.TEXTURE_2D,J,V,fe.width,fe.height);else{let Q=fe.width,pe=fe.height;for(let F=0;F<J;F++)t.texImage2D(s.TEXTURE_2D,F,V,Q,pe,0,Ce,Te,null),Q>>=1,pe>>=1}}else if(Ie.length>0){if(ge&&Pe){const Q=We(Ie[0]);t.texStorage2D(s.TEXTURE_2D,J,V,Q.width,Q.height)}for(let Q=0,pe=Ie.length;Q<pe;Q++)oe=Ie[Q],ge?H&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,Ce,Te,oe):t.texImage2D(s.TEXTURE_2D,Q,V,Ce,Te,oe);T.generateMipmaps=!1}else if(ge){if(Pe){const Q=We(fe);t.texStorage2D(s.TEXTURE_2D,J,V,Q.width,Q.height)}H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,Te,fe)}else t.texImage2D(s.TEXTURE_2D,0,V,Ce,Te,fe);v(T)&&m(be),Je.__version=Me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ee(I,T,ee){if(T.image.length!==6)return;const be=dt(I,T),Ae=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+ee);const Me=n.get(Ae);if(Ae.version!==Me.__version||be===!0){t.activeTexture(s.TEXTURE0+ee);const Je=Dt.getPrimaries(Dt.workingColorSpace),X=T.colorSpace===ji?null:Dt.getPrimaries(T.colorSpace),te=T.colorSpace===ji||Je===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ae=T.isCompressedTexture||T.image[0].isCompressedTexture,fe=T.image[0]&&T.image[0].isDataTexture,Ce=[];for(let pe=0;pe<6;pe++)!ae&&!fe?Ce[pe]=y(T.image[pe],!0,i.maxCubemapSize):Ce[pe]=fe?T.image[pe].image:T.image[pe],Ce[pe]=Mt(T,Ce[pe]);const Te=Ce[0],V=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),Ie=M(T.internalFormat,V,oe,T.colorSpace),ge=T.isVideoTexture!==!0,Pe=Me.__version===void 0||be===!0,H=Ae.dataReady;let J=k(T,Te);Ze(s.TEXTURE_CUBE_MAP,T);let Q;if(ae){ge&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,J,Ie,Te.width,Te.height);for(let pe=0;pe<6;pe++){Q=Ce[pe].mipmaps;for(let F=0;F<Q.length;F++){const W=Q[F];T.format!==ni?V!==null?ge?H&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F,0,0,W.width,W.height,V,W.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F,Ie,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F,0,0,W.width,W.height,V,oe,W.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F,Ie,W.width,W.height,0,V,oe,W.data)}}}else{if(Q=T.mipmaps,ge&&Pe){Q.length>0&&J++;const pe=We(Ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,J,Ie,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(fe){ge?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ce[pe].width,Ce[pe].height,V,oe,Ce[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ie,Ce[pe].width,Ce[pe].height,0,V,oe,Ce[pe].data);for(let F=0;F<Q.length;F++){const _e=Q[F].image[pe].image;ge?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F+1,0,0,_e.width,_e.height,V,oe,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F+1,Ie,_e.width,_e.height,0,V,oe,_e.data)}}else{ge?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,V,oe,Ce[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ie,V,oe,Ce[pe]);for(let F=0;F<Q.length;F++){const W=Q[F];ge?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F+1,0,0,V,oe,W.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F+1,Ie,V,oe,W.image[pe])}}}v(T)&&m(s.TEXTURE_CUBE_MAP),Me.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Oe(I,T,ee,be,Ae,Me){const Je=r.convert(ee.format,ee.colorSpace),X=r.convert(ee.type),te=M(ee.internalFormat,Je,X,ee.colorSpace),ae=n.get(T),fe=n.get(ee);if(fe.__renderTarget=T,!ae.__hasExternalTextures){const Ce=Math.max(1,T.width>>Me),Te=Math.max(1,T.height>>Me);Ae===s.TEXTURE_3D||Ae===s.TEXTURE_2D_ARRAY?t.texImage3D(Ae,Me,te,Ce,Te,T.depth,0,Je,X,null):t.texImage2D(Ae,Me,te,Ce,Te,0,Je,X,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,Ae,fe.__webglTexture,0,ct(T)):(Ae===s.TEXTURE_2D||Ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,be,Ae,fe.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(I,T,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const be=T.depthTexture,Ae=be&&be.isDepthTexture?be.type:null,Me=_(T.stencilBuffer,Ae),Je=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=ct(T);ut(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,X,Me,T.width,T.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,X,Me,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Me,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Je,s.RENDERBUFFER,I)}else{const be=T.textures;for(let Ae=0;Ae<be.length;Ae++){const Me=be[Ae],Je=r.convert(Me.format,Me.colorSpace),X=r.convert(Me.type),te=M(Me.internalFormat,Je,X,Me.colorSpace),ae=ct(T);ee&&ut(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,te,T.width,T.height):ut(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,te,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,te,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const be=n.get(T.depthTexture);be.__renderTarget=T,(!be.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),we(T.depthTexture,0);const Ae=be.__webglTexture,Me=ct(T);if(T.depthTexture.format===pr)ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ae,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ae,0);else if(T.depthTexture.format===Bs)ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ae,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ae,0);else throw new Error("Unknown depthTexture format")}function Xe(I){const T=n.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const be=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),be){const Ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,be.removeEventListener("dispose",Ae)};be.addEventListener("dispose",Ae),T.__depthDisposeCallback=Ae}T.__boundDepthTexture=be}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");ke(T.__webglFramebuffer,I)}else if(ee){T.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[be]),T.__webglDepthbuffer[be]===void 0)T.__webglDepthbuffer[be]=s.createRenderbuffer(),Ue(T.__webglDepthbuffer[be],I,!1);else{const Ae=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[be];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,Me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ue(T.__webglDepthbuffer,I,!1);else{const be=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,Ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(I,T,ee){const be=n.get(I);T!==void 0&&Oe(be.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Xe(I)}function yt(I){const T=I.texture,ee=n.get(I),be=n.get(T);I.addEventListener("dispose",N);const Ae=I.textures,Me=I.isWebGLCubeRenderTarget===!0,Je=Ae.length>1;if(Je||(be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture()),be.__version=T.version,o.memory.textures++),Me){ee.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer[X]=[];for(let te=0;te<T.mipmaps.length;te++)ee.__webglFramebuffer[X][te]=s.createFramebuffer()}else ee.__webglFramebuffer[X]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)ee.__webglFramebuffer[X]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Je)for(let X=0,te=Ae.length;X<te;X++){const ae=n.get(Ae[X]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&ut(I)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let X=0;X<Ae.length;X++){const te=Ae[X];ee.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[X]);const ae=r.convert(te.format,te.colorSpace),fe=r.convert(te.type),Ce=M(te.internalFormat,ae,fe,te.colorSpace,I.isXRRenderTarget===!0),Te=ct(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,Ce,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,ee.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,be.__webglTexture),Ze(s.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps&&T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Oe(ee.__webglFramebuffer[X][te],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,te);else Oe(ee.__webglFramebuffer[X],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);v(T)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let X=0,te=Ae.length;X<te;X++){const ae=Ae[X],fe=n.get(ae);t.bindTexture(s.TEXTURE_2D,fe.__webglTexture),Ze(s.TEXTURE_2D,ae),Oe(ee.__webglFramebuffer,I,ae,s.COLOR_ATTACHMENT0+X,s.TEXTURE_2D,0),v(ae)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let X=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(X,be.__webglTexture),Ze(X,T),T.mipmaps&&T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Oe(ee.__webglFramebuffer[te],I,T,s.COLOR_ATTACHMENT0,X,te);else Oe(ee.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,X,0);v(T)&&m(X),t.unbindTexture()}I.depthBuffer&&Xe(I)}function et(I){const T=I.textures;for(let ee=0,be=T.length;ee<be;ee++){const Ae=T[ee];if(v(Ae)){const Me=b(I),Je=n.get(Ae).__webglTexture;t.bindTexture(Me,Je),m(Me),t.unbindTexture()}}}const wt=[],j=[];function Bt(I){if(I.samples>0){if(ut(I)===!1){const T=I.textures,ee=I.width,be=I.height;let Ae=s.COLOR_BUFFER_BIT;const Me=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Je=n.get(I),X=T.length>1;if(X)for(let te=0;te<T.length;te++)t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let te=0;te<T.length;te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Ae|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Ae|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Je.__webglColorRenderbuffer[te]);const ae=n.get(T[te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,ee,be,0,0,ee,be,Ae,s.NEAREST),l===!0&&(wt.length=0,j.length=0,wt.push(s.COLOR_ATTACHMENT0+te),I.depthBuffer&&I.resolveDepthBuffer===!1&&(wt.push(Me),j.push(Me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let te=0;te<T.length;te++){t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,Je.__webglColorRenderbuffer[te]);const ae=n.get(T[te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.TEXTURE_2D,ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ct(I){return Math.min(i.maxSamples,I.samples)}function ut(I){const T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function tt(I){const T=o.render.frame;d.get(I)!==T&&(d.set(I,T),I.update())}function Mt(I,T){const ee=I.colorSpace,be=I.format,Ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==Mn&&ee!==ji&&(Dt.getTransfer(ee)===Ht?(be!==ni||Ae!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),T}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=K,this.setTexture2D=we,this.setTexture2DArray=ne,this.setTexture3D=Le,this.setTextureCube=ue,this.rebindTextures=rt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=ut}function wy(s,e){function t(n,i=ji){let r;const o=Dt.getTransfer(i);if(n===es)return s.UNSIGNED_BYTE;if(n===$c)return s.UNSIGNED_SHORT_4_4_4_4;if(n===eu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ff)return s.BYTE;if(n===pf)return s.SHORT;if(n===xo)return s.UNSIGNED_SHORT;if(n===Qc)return s.INT;if(n===Fs)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===yn)return s.HALF_FLOAT;if(n===gf)return s.ALPHA;if(n===vf)return s.RGB;if(n===ni)return s.RGBA;if(n===xf)return s.LUMINANCE;if(n===yf)return s.LUMINANCE_ALPHA;if(n===pr)return s.DEPTH_COMPONENT;if(n===Bs)return s.DEPTH_STENCIL;if(n===Ao)return s.RED;if(n===tu)return s.RED_INTEGER;if(n===_f)return s.RG;if(n===nu)return s.RG_INTEGER;if(n===iu)return s.RGBA_INTEGER;if(n===Ea||n===Aa||n===Ca||n===Ra)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===hc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xc||n===yc||n===_c||n===wc||n===bc||n===Mc||n===Sc||n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===Ic||n===Dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wf||n===Nc||n===Uc||n===Oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class by extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class bt extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const My={type:"move"};class Ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const v=t.getJointPose(y,n),m=this._getHandJoint(c,y);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(My)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Ey{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new tn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kt({vertexShader:Sy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ay extends zs{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,g=null;const y=new Ey,v=t.getContextAttributes();let m=null,b=null;const M=[],_=[],k=new ze;let R=null;const N=new Nn;N.viewport=new Nt;const G=new Nn;G.viewport=new Nt;const E=[N,G],S=new by;let z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ye){let Ee=M[ye];return Ee===void 0&&(Ee=new Ll,M[ye]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ye){let Ee=M[ye];return Ee===void 0&&(Ee=new Ll,M[ye]=Ee),Ee.getGripSpace()},this.getHand=function(ye){let Ee=M[ye];return Ee===void 0&&(Ee=new Ll,M[ye]=Ee),Ee.getHandSpace()};function $(ye){const Ee=_.indexOf(ye.inputSource);if(Ee===-1)return;const Oe=M[Ee];Oe!==void 0&&(Oe.update(ye.inputSource,ye.frame,c||o),Oe.dispatchEvent({type:ye.type,data:ye.inputSource}))}function re(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",re),i.removeEventListener("inputsourceschange",we);for(let ye=0;ye<M.length;ye++){const Ee=_[ye];Ee!==null&&(_[ye]=null,M[ye].disconnect(Ee))}z=null,K=null,y.reset(),e.setRenderTarget(m),p=null,f=null,h=null,i=null,b=null,dt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ye){r=ye,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ye){a=ye,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ye){c=ye},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ye){if(i=ye,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",re),i.addEventListener("inputsourceschange",we),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(k),i.renderState.layers===void 0){const Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new bn(p.framebufferWidth,p.framebufferHeight,{format:ni,type:es,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Ee=null,Oe=null,Ue=null;v.depth&&(Ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Bs:pr,Oe=v.stencil?ks:Fs);const ke={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};h=new XRWebGLBinding(i,t),f=h.createProjectionLayer(ke),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new bn(f.textureWidth,f.textureHeight,{format:ni,type:es,depthTexture:new uu(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function we(ye){for(let Ee=0;Ee<ye.removed.length;Ee++){const Oe=ye.removed[Ee],Ue=_.indexOf(Oe);Ue>=0&&(_[Ue]=null,M[Ue].disconnect(Oe))}for(let Ee=0;Ee<ye.added.length;Ee++){const Oe=ye.added[Ee];let Ue=_.indexOf(Oe);if(Ue===-1){for(let Xe=0;Xe<M.length;Xe++)if(Xe>=_.length){_.push(Oe),Ue=Xe;break}else if(_[Xe]===null){_[Xe]=Oe,Ue=Xe;break}if(Ue===-1)break}const ke=M[Ue];ke&&ke.connect(Oe)}}const ne=new U,Le=new U;function ue(ye,Ee,Oe){ne.setFromMatrixPosition(Ee.matrixWorld),Le.setFromMatrixPosition(Oe.matrixWorld);const Ue=ne.distanceTo(Le),ke=Ee.projectionMatrix.elements,Xe=Oe.projectionMatrix.elements,rt=ke[14]/(ke[10]-1),yt=ke[14]/(ke[10]+1),et=(ke[9]+1)/ke[5],wt=(ke[9]-1)/ke[5],j=(ke[8]-1)/ke[0],Bt=(Xe[8]+1)/Xe[0],ct=rt*j,ut=rt*Bt,tt=Ue/(-j+Bt),Mt=tt*-j;if(Ee.matrixWorld.decompose(ye.position,ye.quaternion,ye.scale),ye.translateX(Mt),ye.translateZ(tt),ye.matrixWorld.compose(ye.position,ye.quaternion,ye.scale),ye.matrixWorldInverse.copy(ye.matrixWorld).invert(),ke[10]===-1)ye.projectionMatrix.copy(Ee.projectionMatrix),ye.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{const We=rt+tt,I=yt+tt,T=ct-Mt,ee=ut+(Ue-Mt),be=et*yt/I*We,Ae=wt*yt/I*We;ye.projectionMatrix.makePerspective(T,ee,be,Ae,We,I),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert()}}function Se(ye,Ee){Ee===null?ye.matrixWorld.copy(ye.matrix):ye.matrixWorld.multiplyMatrices(Ee.matrixWorld,ye.matrix),ye.matrixWorldInverse.copy(ye.matrixWorld).invert()}this.updateCamera=function(ye){if(i===null)return;let Ee=ye.near,Oe=ye.far;y.texture!==null&&(y.depthNear>0&&(Ee=y.depthNear),y.depthFar>0&&(Oe=y.depthFar)),S.near=G.near=N.near=Ee,S.far=G.far=N.far=Oe,(z!==S.near||K!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),z=S.near,K=S.far),N.layers.mask=ye.layers.mask|2,G.layers.mask=ye.layers.mask|4,S.layers.mask=N.layers.mask|G.layers.mask;const Ue=ye.parent,ke=S.cameras;Se(S,Ue);for(let Xe=0;Xe<ke.length;Xe++)Se(ke[Xe],Ue);ke.length===2?ue(S,N,G):S.projectionMatrix.copy(N.projectionMatrix),Ne(ye,S,Ue)};function Ne(ye,Ee,Oe){Oe===null?ye.matrix.copy(Ee.matrixWorld):(ye.matrix.copy(Oe.matrixWorld),ye.matrix.invert(),ye.matrix.multiply(Ee.matrixWorld)),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.updateMatrixWorld(!0),ye.projectionMatrix.copy(Ee.projectionMatrix),ye.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ye.isPerspectiveCamera&&(ye.fov=Tr*2*Math.atan(1/ye.projectionMatrix.elements[5]),ye.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ye){l=ye,f!==null&&(f.fixedFoveation=ye),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ye)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let je=null;function Ze(ye,Ee){if(d=Ee.getViewerPose(c||o),g=Ee,d!==null){const Oe=d.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ue=!1;Oe.length!==S.cameras.length&&(S.cameras.length=0,Ue=!0);for(let Xe=0;Xe<Oe.length;Xe++){const rt=Oe[Xe];let yt=null;if(p!==null)yt=p.getViewport(rt);else{const wt=h.getViewSubImage(f,rt);yt=wt.viewport,Xe===0&&(e.setRenderTargetTextures(b,wt.colorTexture,f.ignoreDepthValues?void 0:wt.depthStencilTexture),e.setRenderTarget(b))}let et=E[Xe];et===void 0&&(et=new Nn,et.layers.enable(Xe),et.viewport=new Nt,E[Xe]=et),et.matrix.fromArray(rt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(rt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(yt.x,yt.y,yt.width,yt.height),Xe===0&&(S.matrix.copy(et.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ue===!0&&S.cameras.push(et)}const ke=i.enabledFeatures;if(ke&&ke.includes("depth-sensing")){const Xe=h.getDepthInformation(Oe[0]);Xe&&Xe.isValid&&Xe.texture&&y.init(e,Xe,i.renderState)}}for(let Oe=0;Oe<M.length;Oe++){const Ue=_[Oe],ke=M[Oe];Ue!==null&&ke!==void 0&&ke.update(Ue,Ee,c||o)}je&&je(ye,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),g=null}const dt=new Nf;dt.setAnimationLoop(Ze),this.setAnimationLoop=function(ye){je=ye},this.dispose=function(){}}}const Rs=new Pi,Cy=new gt;function Ry(s,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Lf(s)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function i(v,m,b,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),h(v,m)):m.isMeshPhongMaterial?(r(v,m),d(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&p(v,m,_)):m.isMeshMatcapMaterial?(r(v,m),g(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),y(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,b,M):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===_n&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===_n&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const b=e.get(m),M=b.envMap,_=b.envMapRotation;M&&(v.envMap.value=M,Rs.copy(_),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),v.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(Rs)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,b,M){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*b,v.scale.value=M*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function d(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function h(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,b){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function y(v,m){const b=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Py(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const _=M.program;n.uniformBlockBinding(b,_)}function c(b,M){let _=i[b.id];_===void 0&&(g(b),_=d(b),i[b.id]=_,b.addEventListener("dispose",v));const k=M.program;n.updateUBOMapping(b,k);const R=e.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function d(b){const M=h();b.__bindingPointIndex=M;const _=s.createBuffer(),k=b.__size,R=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,k,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=i[b.id],_=b.uniforms,k=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let R=0,N=_.length;R<N;R++){const G=Array.isArray(_[R])?_[R]:[_[R]];for(let E=0,S=G.length;E<S;E++){const z=G[E];if(p(z,R,E,k)===!0){const K=z.__offset,$=Array.isArray(z.value)?z.value:[z.value];let re=0;for(let we=0;we<$.length;we++){const ne=$[we],Le=y(ne);typeof ne=="number"||typeof ne=="boolean"?(z.__data[0]=ne,s.bufferSubData(s.UNIFORM_BUFFER,K+re,z.__data)):ne.isMatrix3?(z.__data[0]=ne.elements[0],z.__data[1]=ne.elements[1],z.__data[2]=ne.elements[2],z.__data[3]=0,z.__data[4]=ne.elements[3],z.__data[5]=ne.elements[4],z.__data[6]=ne.elements[5],z.__data[7]=0,z.__data[8]=ne.elements[6],z.__data[9]=ne.elements[7],z.__data[10]=ne.elements[8],z.__data[11]=0):(ne.toArray(z.__data,re),re+=Le.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,M,_,k){const R=b.value,N=M+"_"+_;if(k[N]===void 0)return typeof R=="number"||typeof R=="boolean"?k[N]=R:k[N]=R.clone(),!0;{const G=k[N];if(typeof R=="number"||typeof R=="boolean"){if(G!==R)return k[N]=R,!0}else if(G.equals(R)===!1)return G.copy(R),!0}return!1}function g(b){const M=b.uniforms;let _=0;const k=16;for(let N=0,G=M.length;N<G;N++){const E=Array.isArray(M[N])?M[N]:[M[N]];for(let S=0,z=E.length;S<z;S++){const K=E[S],$=Array.isArray(K.value)?K.value:[K.value];for(let re=0,we=$.length;re<we;re++){const ne=$[re],Le=y(ne),ue=_%k,Se=ue%Le.boundary,Ne=ue+Se;_+=Se,Ne!==0&&k-Ne<Le.storage&&(_+=k-Ne),K.__data=new Float32Array(Le.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=_,_+=Le.storage}}}const R=_%k;return R>0&&(_+=k-R),b.__size=_,b.__cache={},this}function y(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function v(b){const M=b.target;M.removeEventListener("dispose",v);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class Ly{constructor(e={}){const{canvas:t=x0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),y=new Int32Array(4);let v=null,m=null;const b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ht,this.toneMapping=vs,this.toneMappingExposure=1;const _=this;let k=!1,R=0,N=0,G=null,E=-1,S=null;const z=new Nt,K=new Nt;let $=null;const re=new Qe(0);let we=0,ne=t.width,Le=t.height,ue=1,Se=null,Ne=null;const je=new Nt(0,0,ne,Le),Ze=new Nt(0,0,ne,Le);let dt=!1;const ye=new lu;let Ee=!1,Oe=!1;const Ue=new gt,ke=new gt,Xe=new U,rt=new Nt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function wt(){return G===null?ue:1}let j=n;function Bt(u,x){return t.getContext(u,x)}try{const u={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zc}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",W,!1),j===null){const x="webgl2";if(j=Bt(x,u),j===null)throw Bt(x)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw console.error("THREE.WebGLRenderer: "+u.message),u}let ct,ut,tt,Mt,We,I,T,ee,be,Ae,Me,Je,X,te,ae,fe,Ce,Te,V,oe,Ie,ge,Pe,H;function J(){ct=new Fx(j),ct.init(),ge=new wy(j,ct),ut=new Lx(j,ct,e,ge),tt=new xy(j,ct),ut.reverseDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),Mt=new zx(j),We=new sy,I=new _y(j,ct,tt,We,ut,ge,Mt),T=new Dx(_),ee=new Ox(_),be=new j0(j),Pe=new Rx(j,be),Ae=new kx(j,be,Mt,Pe),Me=new Gx(j,Ae,be,Mt),V=new Hx(j,ut,I),fe=new Ix(We),Je=new iy(_,T,ee,ct,ut,Pe,fe),X=new Ry(_,We),te=new oy,ae=new hy(ct),Te=new Cx(_,T,ee,tt,Me,p,l),Ce=new gy(_,Me,ut),H=new Py(j,Mt,ut,tt),oe=new Px(j,ct,Mt),Ie=new Bx(j,ct,Mt),Mt.programs=Je.programs,_.capabilities=ut,_.extensions=ct,_.properties=We,_.renderLists=te,_.shadowMap=Ce,_.state=tt,_.info=Mt}J();const Q=new Ay(_,j);this.xr=Q,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const u=ct.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=ct.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(u){u!==void 0&&(ue=u,this.setSize(ne,Le,!1))},this.getSize=function(u){return u.set(ne,Le)},this.setSize=function(u,x,w=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=u,Le=x,t.width=Math.floor(u*ue),t.height=Math.floor(x*ue),w===!0&&(t.style.width=u+"px",t.style.height=x+"px"),this.setViewport(0,0,u,x)},this.getDrawingBufferSize=function(u){return u.set(ne*ue,Le*ue).floor()},this.setDrawingBufferSize=function(u,x,w){ne=u,Le=x,ue=w,t.width=Math.floor(u*w),t.height=Math.floor(x*w),this.setViewport(0,0,u,x)},this.getCurrentViewport=function(u){return u.copy(z)},this.getViewport=function(u){return u.copy(je)},this.setViewport=function(u,x,w,A){u.isVector4?je.set(u.x,u.y,u.z,u.w):je.set(u,x,w,A),tt.viewport(z.copy(je).multiplyScalar(ue).round())},this.getScissor=function(u){return u.copy(Ze)},this.setScissor=function(u,x,w,A){u.isVector4?Ze.set(u.x,u.y,u.z,u.w):Ze.set(u,x,w,A),tt.scissor(K.copy(Ze).multiplyScalar(ue).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(u){tt.setScissorTest(dt=u)},this.setOpaqueSort=function(u){Se=u},this.setTransparentSort=function(u){Ne=u},this.getClearColor=function(u){return u.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(u=!0,x=!0,w=!0){let A=0;if(u){let C=!1;if(G!==null){const B=G.texture.format;C=B===iu||B===nu||B===tu}if(C){const B=G.texture.type,q=B===es||B===Fs||B===xo||B===ks||B===$c||B===eu,de=Te.getClearColor(),ie=Te.getClearAlpha(),he=de.r,le=de.g,ve=de.b;q?(g[0]=he,g[1]=le,g[2]=ve,g[3]=ie,j.clearBufferuiv(j.COLOR,0,g)):(y[0]=he,y[1]=le,y[2]=ve,y[3]=ie,j.clearBufferiv(j.COLOR,0,y))}else A|=j.COLOR_BUFFER_BIT}x&&(A|=j.DEPTH_BUFFER_BIT),w&&(A|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(A)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",W,!1),te.dispose(),ae.dispose(),We.dispose(),T.dispose(),ee.dispose(),Me.dispose(),Pe.dispose(),H.dispose(),Je.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Sn),Q.removeEventListener("sessionend",On),hn.stop()};function pe(u){u.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const u=Mt.autoReset,x=Ce.enabled,w=Ce.autoUpdate,A=Ce.needsUpdate,C=Ce.type;J(),Mt.autoReset=u,Ce.enabled=x,Ce.autoUpdate=w,Ce.needsUpdate=A,Ce.type=C}function W(u){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function _e(u){const x=u.target;x.removeEventListener("dispose",_e),Ve(x)}function Ve(u){nt(u),We.remove(u)}function nt(u){const x=We.get(u).programs;x!==void 0&&(x.forEach(function(w){Je.releaseProgram(w)}),u.isShaderMaterial&&Je.releaseShaderCache(u))}this.renderBufferDirect=function(u,x,w,A,C,B){x===null&&(x=yt);const q=C.isMesh&&C.matrixWorld.determinant()<0,de=An(u,x,w,A,C);tt.setMaterial(A,q);let ie=w.index,he=1;if(A.wireframe===!0){if(ie=Ae.getWireframeAttribute(w),ie===void 0)return;he=2}const le=w.drawRange,ve=w.attributes.position;let De=le.start*he,Fe=(le.start+le.count)*he;B!==null&&(De=Math.max(De,B.start*he),Fe=Math.min(Fe,(B.start+B.count)*he)),ie!==null?(De=Math.max(De,0),Fe=Math.min(Fe,ie.count)):ve!=null&&(De=Math.max(De,0),Fe=Math.min(Fe,ve.count));const Y=Fe-De;if(Y<0||Y===1/0)return;Pe.setup(C,A,de,w,ie);let Z,me=oe;if(ie!==null&&(Z=be.get(ie),me=Ie,me.setIndex(Z)),C.isMesh)A.wireframe===!0?(tt.setLineWidth(A.wireframeLinewidth*wt()),me.setMode(j.LINES)):me.setMode(j.TRIANGLES);else if(C.isLine){let xe=A.linewidth;xe===void 0&&(xe=1),tt.setLineWidth(xe*wt()),C.isLineSegments?me.setMode(j.LINES):C.isLineLoop?me.setMode(j.LINE_LOOP):me.setMode(j.LINE_STRIP)}else C.isPoints?me.setMode(j.POINTS):C.isSprite&&me.setMode(j.TRIANGLES);if(C.isBatchedMesh)if(C._multiDrawInstances!==null)me.renderMultiDrawInstances(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount,C._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))me.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{const xe=C._multiDrawStarts,ot=C._multiDrawCounts,$e=C._multiDrawCount,Xt=ie?be.get(ie).bytesPerElement:1,Pt=We.get(A).currentProgram.getUniforms();for(let ft=0;ft<$e;ft++)Pt.setValue(j,"_gl_DrawID",ft),me.render(xe[ft]/Xt,ot[ft])}else if(C.isInstancedMesh)me.renderInstances(De,Y,C.count);else if(w.isInstancedBufferGeometry){const xe=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,ot=Math.min(w.instanceCount,xe);me.renderInstances(De,Y,ot)}else me.render(De,Y)};function it(u,x,w){u.transparent===!0&&u.side===xn&&u.forceSinglePass===!1?(u.side=_n,u.needsUpdate=!0,Yn(u,x,w),u.side=Ri,u.needsUpdate=!0,Yn(u,x,w),u.side=xn):Yn(u,x,w)}this.compile=function(u,x,w=null){w===null&&(w=u),m=ae.get(w),m.init(x),M.push(m),w.traverseVisible(function(C){C.isLight&&C.layers.test(x.layers)&&(m.pushLight(C),C.castShadow&&m.pushShadow(C))}),u!==w&&u.traverseVisible(function(C){C.isLight&&C.layers.test(x.layers)&&(m.pushLight(C),C.castShadow&&m.pushShadow(C))}),m.setupLights();const A=new Set;return u.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;const B=C.material;if(B)if(Array.isArray(B))for(let q=0;q<B.length;q++){const de=B[q];it(de,w,C),A.add(de)}else it(B,w,C),A.add(B)}),M.pop(),m=null,A},this.compileAsync=function(u,x,w=null){const A=this.compile(u,x,w);return new Promise(C=>{function B(){if(A.forEach(function(q){We.get(q).currentProgram.isReady()&&A.delete(q)}),A.size===0){C(u);return}setTimeout(B,10)}ct.get("KHR_parallel_shader_compile")!==null?B():setTimeout(B,10)})};let Vt=null;function ln(u){Vt&&Vt(u)}function Sn(){hn.stop()}function On(){hn.start()}const hn=new Nf;hn.setAnimationLoop(ln),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(u){Vt=u,Q.setAnimationLoop(u),u===null?hn.stop():hn.start()},Q.addEventListener("sessionstart",Sn),Q.addEventListener("sessionend",On),this.render=function(u,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(x),x=Q.getCamera()),u.isScene===!0&&u.onBeforeRender(_,u,x,G),m=ae.get(u,M.length),m.init(x),M.push(m),ke.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),ye.setFromProjectionMatrix(ke),Oe=this.localClippingEnabled,Ee=fe.init(this.clippingPlanes,Oe),v=te.get(u,b.length),v.init(),b.push(v),Q.enabled===!0&&Q.isPresenting===!0){const B=_.xr.getDepthSensingMesh();B!==null&&Tn(B,x,-1/0,_.sortObjects)}Tn(u,x,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Se,Ne),et=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,et&&Te.addToRenderList(v,u),this.info.render.frame++,Ee===!0&&fe.beginShadows();const w=m.state.shadowsArray;Ce.render(w,u,x),Ee===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const A=v.opaque,C=v.transmissive;if(m.setupLights(),x.isArrayCamera){const B=x.cameras;if(C.length>0)for(let q=0,de=B.length;q<de;q++){const ie=B[q];Qt(A,C,u,ie)}et&&Te.render(u);for(let q=0,de=B.length;q<de;q++){const ie=B[q];fn(v,u,ie,ie.viewport)}}else C.length>0&&Qt(A,C,u,x),et&&Te.render(u),fn(v,u,x);G!==null&&(I.updateMultisampleRenderTarget(G),I.updateRenderTargetMipmap(G)),u.isScene===!0&&u.onAfterRender(_,u,x),Pe.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],Ee===!0&&fe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?v=b[b.length-1]:v=null};function Tn(u,x,w,A){if(u.visible===!1)return;if(u.layers.test(x.layers)){if(u.isGroup)w=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(x);else if(u.isLight)m.pushLight(u),u.castShadow&&m.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||ye.intersectsSprite(u)){A&&rt.setFromMatrixPosition(u.matrixWorld).applyMatrix4(ke);const q=Me.update(u),de=u.material;de.visible&&v.push(u,q,de,w,rt.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||ye.intersectsObject(u))){const q=Me.update(u),de=u.material;if(A&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),rt.copy(u.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),rt.copy(q.boundingSphere.center)),rt.applyMatrix4(u.matrixWorld).applyMatrix4(ke)),Array.isArray(de)){const ie=q.groups;for(let he=0,le=ie.length;he<le;he++){const ve=ie[he],De=de[ve.materialIndex];De&&De.visible&&v.push(u,q,De,w,rt.z,ve)}}else de.visible&&v.push(u,q,de,w,rt.z,null)}}const B=u.children;for(let q=0,de=B.length;q<de;q++)Tn(B[q],x,w,A)}function fn(u,x,w,A){const C=u.opaque,B=u.transmissive,q=u.transparent;m.setupLightsView(w),Ee===!0&&fe.setGlobalState(_.clippingPlanes,w),A&&tt.viewport(z.copy(A)),C.length>0&&En(C,x,w),B.length>0&&En(B,x,w),q.length>0&&En(q,x,w),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Qt(u,x,w,A){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[A.id]===void 0&&(m.state.transmissionRenderTarget[A.id]=new bn(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?yn:es,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const B=m.state.transmissionRenderTarget[A.id],q=A.viewport||z;B.setSize(q.z,q.w);const de=_.getRenderTarget();_.setRenderTarget(B),_.getClearColor(re),we=_.getClearAlpha(),we<1&&_.setClearColor(16777215,.5),_.clear(),et&&Te.render(w);const ie=_.toneMapping;_.toneMapping=vs;const he=A.viewport;if(A.viewport!==void 0&&(A.viewport=void 0),m.setupLightsView(A),Ee===!0&&fe.setGlobalState(_.clippingPlanes,A),En(u,w,A),I.updateMultisampleRenderTarget(B),I.updateRenderTargetMipmap(B),ct.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ve=0,De=x.length;ve<De;ve++){const Fe=x[ve],Y=Fe.object,Z=Fe.geometry,me=Fe.material,xe=Fe.group;if(me.side===xn&&Y.layers.test(A.layers)){const ot=me.side;me.side=_n,me.needsUpdate=!0,ii(Y,w,A,Z,me,xe),me.side=ot,me.needsUpdate=!0,le=!0}}le===!0&&(I.updateMultisampleRenderTarget(B),I.updateRenderTargetMipmap(B))}_.setRenderTarget(de),_.setClearColor(re,we),he!==void 0&&(A.viewport=he),_.toneMapping=ie}function En(u,x,w){const A=x.isScene===!0?x.overrideMaterial:null;for(let C=0,B=u.length;C<B;C++){const q=u[C],de=q.object,ie=q.geometry,he=A===null?q.material:A,le=q.group;de.layers.test(w.layers)&&ii(de,x,w,ie,he,le)}}function ii(u,x,w,A,C,B){u.onBeforeRender(_,x,w,A,C,B),u.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),C.onBeforeRender(_,x,w,A,u,B),C.transparent===!0&&C.side===xn&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,_.renderBufferDirect(w,x,A,C,u,B),C.side=Ri,C.needsUpdate=!0,_.renderBufferDirect(w,x,A,C,u,B),C.side=xn):_.renderBufferDirect(w,x,A,C,u,B),u.onAfterRender(_,x,w,A,C,B)}function Yn(u,x,w){x.isScene!==!0&&(x=yt);const A=We.get(u),C=m.state.lights,B=m.state.shadowsArray,q=C.state.version,de=Je.getParameters(u,C.state,B,x,w),ie=Je.getProgramCacheKey(de);let he=A.programs;A.environment=u.isMeshStandardMaterial?x.environment:null,A.fog=x.fog,A.envMap=(u.isMeshStandardMaterial?ee:T).get(u.envMap||A.environment),A.envMapRotation=A.environment!==null&&u.envMap===null?x.environmentRotation:u.envMapRotation,he===void 0&&(u.addEventListener("dispose",_e),he=new Map,A.programs=he);let le=he.get(ie);if(le!==void 0){if(A.currentProgram===le&&A.lightsStateVersion===q)return Xn(u,de),le}else de.uniforms=Je.getUniforms(u),u.onBeforeCompile(de,_),le=Je.acquireProgram(de,ie),he.set(ie,le),A.uniforms=de.uniforms;const ve=A.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(ve.clippingPlanes=fe.uniform),Xn(u,de),A.needsLights=se(u),A.lightsStateVersion=q,A.needsLights&&(ve.ambientLightColor.value=C.state.ambient,ve.lightProbe.value=C.state.probe,ve.directionalLights.value=C.state.directional,ve.directionalLightShadows.value=C.state.directionalShadow,ve.spotLights.value=C.state.spot,ve.spotLightShadows.value=C.state.spotShadow,ve.rectAreaLights.value=C.state.rectArea,ve.ltc_1.value=C.state.rectAreaLTC1,ve.ltc_2.value=C.state.rectAreaLTC2,ve.pointLights.value=C.state.point,ve.pointLightShadows.value=C.state.pointShadow,ve.hemisphereLights.value=C.state.hemi,ve.directionalShadowMap.value=C.state.directionalShadowMap,ve.directionalShadowMatrix.value=C.state.directionalShadowMatrix,ve.spotShadowMap.value=C.state.spotShadowMap,ve.spotLightMatrix.value=C.state.spotLightMatrix,ve.spotLightMap.value=C.state.spotLightMap,ve.pointShadowMap.value=C.state.pointShadowMap,ve.pointShadowMatrix.value=C.state.pointShadowMatrix),A.currentProgram=le,A.uniformsList=null,le}function Kn(u){if(u.uniformsList===null){const x=u.currentProgram.getUniforms();u.uniformsList=La.seqWithValue(x.seq,u.uniforms)}return u.uniformsList}function Xn(u,x){const w=We.get(u);w.outputColorSpace=x.outputColorSpace,w.batching=x.batching,w.batchingColor=x.batchingColor,w.instancing=x.instancing,w.instancingColor=x.instancingColor,w.instancingMorph=x.instancingMorph,w.skinning=x.skinning,w.morphTargets=x.morphTargets,w.morphNormals=x.morphNormals,w.morphColors=x.morphColors,w.morphTargetsCount=x.morphTargetsCount,w.numClippingPlanes=x.numClippingPlanes,w.numIntersection=x.numClipIntersection,w.vertexAlphas=x.vertexAlphas,w.vertexTangents=x.vertexTangents,w.toneMapping=x.toneMapping}function An(u,x,w,A,C){x.isScene!==!0&&(x=yt),I.resetTextureUnits();const B=x.fog,q=A.isMeshStandardMaterial?x.environment:null,de=G===null?_.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Mn,ie=(A.isMeshStandardMaterial?ee:T).get(A.envMap||q),he=A.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,le=!!w.attributes.tangent&&(!!A.normalMap||A.anisotropy>0),ve=!!w.morphAttributes.position,De=!!w.morphAttributes.normal,Fe=!!w.morphAttributes.color;let Y=vs;A.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Y=_.toneMapping);const Z=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,me=Z!==void 0?Z.length:0,xe=We.get(A),ot=m.state.lights;if(Ee===!0&&(Oe===!0||u!==S)){const St=u===S&&A.id===E;fe.setState(A,u,St)}let $e=!1;A.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==ot.state.version||xe.outputColorSpace!==de||C.isBatchedMesh&&xe.batching===!1||!C.isBatchedMesh&&xe.batching===!0||C.isBatchedMesh&&xe.batchingColor===!0&&C.colorTexture===null||C.isBatchedMesh&&xe.batchingColor===!1&&C.colorTexture!==null||C.isInstancedMesh&&xe.instancing===!1||!C.isInstancedMesh&&xe.instancing===!0||C.isSkinnedMesh&&xe.skinning===!1||!C.isSkinnedMesh&&xe.skinning===!0||C.isInstancedMesh&&xe.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&xe.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&xe.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&xe.instancingMorph===!1&&C.morphTexture!==null||xe.envMap!==ie||A.fog===!0&&xe.fog!==B||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==fe.numPlanes||xe.numIntersection!==fe.numIntersection)||xe.vertexAlphas!==he||xe.vertexTangents!==le||xe.morphTargets!==ve||xe.morphNormals!==De||xe.morphColors!==Fe||xe.toneMapping!==Y||xe.morphTargetsCount!==me)&&($e=!0):($e=!0,xe.__version=A.version);let Xt=xe.currentProgram;$e===!0&&(Xt=Yn(A,x,C));let Pt=!1,ft=!1,Wt=!1;const _t=Xt.getUniforms(),Ot=xe.uniforms;if(tt.useProgram(Xt.program)&&(Pt=!0,ft=!0,Wt=!0),A.id!==E&&(E=A.id,ft=!0),Pt||S!==u){tt.buffers.depth.getReversed()?(Ue.copy(u.projectionMatrix),_0(Ue),w0(Ue),_t.setValue(j,"projectionMatrix",Ue)):_t.setValue(j,"projectionMatrix",u.projectionMatrix),_t.setValue(j,"viewMatrix",u.matrixWorldInverse);const nn=_t.map.cameraPosition;nn!==void 0&&nn.setValue(j,Xe.setFromMatrixPosition(u.matrixWorld)),ut.logarithmicDepthBuffer&&_t.setValue(j,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshLambertMaterial||A.isMeshBasicMaterial||A.isMeshStandardMaterial||A.isShaderMaterial)&&_t.setValue(j,"isOrthographic",u.isOrthographicCamera===!0),S!==u&&(S=u,ft=!0,Wt=!0)}if(C.isSkinnedMesh){_t.setOptional(j,C,"bindMatrix"),_t.setOptional(j,C,"bindMatrixInverse");const St=C.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),_t.setValue(j,"boneTexture",St.boneTexture,I))}C.isBatchedMesh&&(_t.setOptional(j,C,"batchingTexture"),_t.setValue(j,"batchingTexture",C._matricesTexture,I),_t.setOptional(j,C,"batchingIdTexture"),_t.setValue(j,"batchingIdTexture",C._indirectTexture,I),_t.setOptional(j,C,"batchingColorTexture"),C._colorsTexture!==null&&_t.setValue(j,"batchingColorTexture",C._colorsTexture,I));const Rt=w.morphAttributes;if((Rt.position!==void 0||Rt.normal!==void 0||Rt.color!==void 0)&&V.update(C,w,Xt),(ft||xe.receiveShadow!==C.receiveShadow)&&(xe.receiveShadow=C.receiveShadow,_t.setValue(j,"receiveShadow",C.receiveShadow)),A.isMeshGouraudMaterial&&A.envMap!==null&&(Ot.envMap.value=ie,Ot.flipEnvMap.value=ie.isCubeTexture&&ie.isRenderTargetTexture===!1?-1:1),A.isMeshStandardMaterial&&A.envMap===null&&x.environment!==null&&(Ot.envMapIntensity.value=x.environmentIntensity),ft&&(_t.setValue(j,"toneMappingExposure",_.toneMappingExposure),xe.needsLights&&$t(Ot,Wt),B&&A.fog===!0&&X.refreshFogUniforms(Ot,B),X.refreshMaterialUniforms(Ot,A,ue,Le,m.state.transmissionRenderTarget[u.id]),La.upload(j,Kn(xe),Ot,I)),A.isShaderMaterial&&A.uniformsNeedUpdate===!0&&(La.upload(j,Kn(xe),Ot,I),A.uniformsNeedUpdate=!1),A.isSpriteMaterial&&_t.setValue(j,"center",C.center),_t.setValue(j,"modelViewMatrix",C.modelViewMatrix),_t.setValue(j,"normalMatrix",C.normalMatrix),_t.setValue(j,"modelMatrix",C.matrixWorld),A.isShaderMaterial||A.isRawShaderMaterial){const St=A.uniformsGroups;for(let nn=0,Cn=St.length;nn<Cn;nn++){const qn=St[nn];H.update(qn,Xt),H.bind(qn,Xt)}}return Xt}function $t(u,x){u.ambientLightColor.needsUpdate=x,u.lightProbe.needsUpdate=x,u.directionalLights.needsUpdate=x,u.directionalLightShadows.needsUpdate=x,u.pointLights.needsUpdate=x,u.pointLightShadows.needsUpdate=x,u.spotLights.needsUpdate=x,u.spotLightShadows.needsUpdate=x,u.rectAreaLights.needsUpdate=x,u.hemisphereLights.needsUpdate=x}function se(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(u,x,w){We.get(u.texture).__webglTexture=x,We.get(u.depthTexture).__webglTexture=w;const A=We.get(u);A.__hasExternalTextures=!0,A.__autoAllocateDepthBuffer=w===void 0,A.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),A.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(u,x){const w=We.get(u);w.__webglFramebuffer=x,w.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(u,x=0,w=0){G=u,R=x,N=w;let A=!0,C=null,B=!1,q=!1;if(u){const ie=We.get(u);if(ie.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(j.FRAMEBUFFER,null),A=!1;else if(ie.__webglFramebuffer===void 0)I.setupRenderTarget(u);else if(ie.__hasExternalTextures)I.rebindTextures(u,We.get(u.texture).__webglTexture,We.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const ve=u.depthTexture;if(ie.__boundDepthTexture!==ve){if(ve!==null&&We.has(ve)&&(u.width!==ve.image.width||u.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(u)}}const he=u.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(q=!0);const le=We.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(le[x])?C=le[x][w]:C=le[x],B=!0):u.samples>0&&I.useMultisampledRTT(u)===!1?C=We.get(u).__webglMultisampledFramebuffer:Array.isArray(le)?C=le[w]:C=le,z.copy(u.viewport),K.copy(u.scissor),$=u.scissorTest}else z.copy(je).multiplyScalar(ue).floor(),K.copy(Ze).multiplyScalar(ue).floor(),$=dt;if(tt.bindFramebuffer(j.FRAMEBUFFER,C)&&A&&tt.drawBuffers(u,C),tt.viewport(z),tt.scissor(K),tt.setScissorTest($),B){const ie=We.get(u.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+x,ie.__webglTexture,w)}else if(q){const ie=We.get(u.texture),he=x||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,ie.__webglTexture,w||0,he)}E=-1},this.readRenderTargetPixels=function(u,x,w,A,C,B,q){if(!(u&&u.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=We.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&q!==void 0&&(de=de[q]),de){tt.bindFramebuffer(j.FRAMEBUFFER,de);try{const ie=u.texture,he=ie.format,le=ie.type;if(!ut.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}x>=0&&x<=u.width-A&&w>=0&&w<=u.height-C&&j.readPixels(x,w,A,C,ge.convert(he),ge.convert(le),B)}finally{const ie=G!==null?We.get(G).__webglFramebuffer:null;tt.bindFramebuffer(j.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(u,x,w,A,C,B,q){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=We.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&q!==void 0&&(de=de[q]),de){const ie=u.texture,he=ie.format,le=ie.type;if(!ut.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(x>=0&&x<=u.width-A&&w>=0&&w<=u.height-C){tt.bindFramebuffer(j.FRAMEBUFFER,de);const ve=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,ve),j.bufferData(j.PIXEL_PACK_BUFFER,B.byteLength,j.STREAM_READ),j.readPixels(x,w,A,C,ge.convert(he),ge.convert(le),0);const De=G!==null?We.get(G).__webglFramebuffer:null;tt.bindFramebuffer(j.FRAMEBUFFER,De);const Fe=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await y0(j,Fe,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,ve),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,B),j.deleteBuffer(ve),j.deleteSync(Fe),B}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(u,x=null,w=0){u.isTexture!==!0&&(so("WebGLRenderer: copyFramebufferToTexture function signature has changed."),x=arguments[0]||null,u=arguments[1]);const A=Math.pow(2,-w),C=Math.floor(u.image.width*A),B=Math.floor(u.image.height*A),q=x!==null?x.x:0,de=x!==null?x.y:0;I.setTexture2D(u,0),j.copyTexSubImage2D(j.TEXTURE_2D,w,0,0,q,de,C,B),tt.unbindTexture()},this.copyTextureToTexture=function(u,x,w=null,A=null,C=0){u.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture function signature has changed."),A=arguments[0]||null,u=arguments[1],x=arguments[2],C=arguments[3]||0,w=null);let B,q,de,ie,he,le,ve,De,Fe;const Y=u.isCompressedTexture?u.mipmaps[C]:u.image;w!==null?(B=w.max.x-w.min.x,q=w.max.y-w.min.y,de=w.isBox3?w.max.z-w.min.z:1,ie=w.min.x,he=w.min.y,le=w.isBox3?w.min.z:0):(B=Y.width,q=Y.height,de=Y.depth||1,ie=0,he=0,le=0),A!==null?(ve=A.x,De=A.y,Fe=A.z):(ve=0,De=0,Fe=0);const Z=ge.convert(x.format),me=ge.convert(x.type);let xe;x.isData3DTexture?(I.setTexture3D(x,0),xe=j.TEXTURE_3D):x.isDataArrayTexture||x.isCompressedArrayTexture?(I.setTexture2DArray(x,0),xe=j.TEXTURE_2D_ARRAY):(I.setTexture2D(x,0),xe=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,x.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,x.unpackAlignment);const ot=j.getParameter(j.UNPACK_ROW_LENGTH),$e=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Xt=j.getParameter(j.UNPACK_SKIP_PIXELS),Pt=j.getParameter(j.UNPACK_SKIP_ROWS),ft=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Y.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Y.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,ie),j.pixelStorei(j.UNPACK_SKIP_ROWS,he),j.pixelStorei(j.UNPACK_SKIP_IMAGES,le);const Wt=u.isDataArrayTexture||u.isData3DTexture,_t=x.isDataArrayTexture||x.isData3DTexture;if(u.isRenderTargetTexture||u.isDepthTexture){const Ot=We.get(u),Rt=We.get(x),St=We.get(Ot.__renderTarget),nn=We.get(Rt.__renderTarget);tt.bindFramebuffer(j.READ_FRAMEBUFFER,St.__webglFramebuffer),tt.bindFramebuffer(j.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let Cn=0;Cn<de;Cn++)Wt&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,We.get(u).__webglTexture,C,le+Cn),u.isDepthTexture?(_t&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,We.get(x).__webglTexture,C,Fe+Cn),j.blitFramebuffer(ie,he,B,q,ve,De,B,q,j.DEPTH_BUFFER_BIT,j.NEAREST)):_t?j.copyTexSubImage3D(xe,C,ve,De,Fe+Cn,ie,he,B,q):j.copyTexSubImage2D(xe,C,ve,De,Fe+Cn,ie,he,B,q);tt.bindFramebuffer(j.READ_FRAMEBUFFER,null),tt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else _t?u.isDataTexture||u.isData3DTexture?j.texSubImage3D(xe,C,ve,De,Fe,B,q,de,Z,me,Y.data):x.isCompressedArrayTexture?j.compressedTexSubImage3D(xe,C,ve,De,Fe,B,q,de,Z,Y.data):j.texSubImage3D(xe,C,ve,De,Fe,B,q,de,Z,me,Y):u.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,C,ve,De,B,q,Z,me,Y.data):u.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,C,ve,De,Y.width,Y.height,Z,Y.data):j.texSubImage2D(j.TEXTURE_2D,C,ve,De,B,q,Z,me,Y);j.pixelStorei(j.UNPACK_ROW_LENGTH,ot),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,$e),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Xt),j.pixelStorei(j.UNPACK_SKIP_ROWS,Pt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,ft),C===0&&x.generateMipmaps&&j.generateMipmap(xe),tt.unbindTexture()},this.copyTextureToTexture3D=function(u,x,w=null,A=null,C=0){return u.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture3D function signature has changed."),w=arguments[0]||null,A=arguments[1]||null,u=arguments[2],x=arguments[3],C=arguments[4]||0),so('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(u,x,w,A,C)},this.initRenderTarget=function(u){We.get(u).__webglFramebuffer===void 0&&I.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?I.setTextureCube(u,0):u.isData3DTexture?I.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?I.setTexture2DArray(u,0):I.setTexture2D(u,0),tt.unbindTexture()},this.resetState=function(){R=0,N=0,G=null,tt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}class du{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new du(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zf{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new zf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Iy extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fn=new U;class bo{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new bo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ei extends hi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ir;const qr=new U,sr=new U,rr=new U,or=new ze,jr=new ze,Gf=new gt,ia=new U,Yr=new U,sa=new U,ah=new ze,Il=new ze,lh=new ze;class ai extends jt{constructor(e=new ei){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hf(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new bo(n,3,0,!1)),ir.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new ze(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;ra(ia.set(-.5,-.5,0),rr,o,sr,i,r),ra(Yr.set(.5,-.5,0),rr,o,sr,i,r),ra(sa.set(.5,.5,0),rr,o,sr,i,r),ah.set(0,0),Il.set(1,0),lh.set(1,1);let a=e.ray.intersectTriangle(ia,Yr,sa,!1,qr);if(a===null&&(ra(Yr.set(-.5,.5,0),rr,o,sr,i,r),Il.set(0,1),a=e.ray.intersectTriangle(ia,sa,Yr,!1,qr),a===null))return;const l=e.ray.origin.distanceTo(qr);l<e.near||l>e.far||t.push({distance:l,point:qr.clone(),uv:ti.getInterpolation(qr,ia,Yr,sa,ah,Il,lh,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ra(s,e,t,n,i,r){or.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(jr.x=r*or.x-i*or.y,jr.y=i*or.x+r*or.y):jr.copy(or),s.copy(e),s.x+=jr.x,s.y+=jr.y,s.applyMatrix4(Gf)}const ch=new U,uh=new Nt,dh=new Nt,Dy=new U,hh=new gt,oa=new U,Dl=new Li,fh=new gt,Nl=new Co;class Ny extends D{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hd,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oa),this.boundingBox.expandByPoint(oa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oa),this.boundingSphere.expandByPoint(oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(i),e.ray.intersectsSphere(Dl)!==!1&&(fh.copy(i).invert(),Nl.copy(e.ray).applyMatrix4(fh),!(this.boundingBox!==null&&Nl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;uh.fromBufferAttribute(i.attributes.skinIndex,e),dh.fromBufferAttribute(i.attributes.skinWeight,e),ch.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=dh.getComponent(r);if(o!==0){const a=uh.getComponent(r);hh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dy.copy(ch).applyMatrix4(hh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Vf extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qa extends tn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=en,d=en,h,f){super(null,o,a,l,c,d,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ph=new gt,Uy=new gt;class hu{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Uy;ph.multiplyMatrices(a,t[r]),ph.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new hu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new qa(t,e,e,ni,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vf),this.bones.push(o),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class zc extends an{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ar=new gt,mh=new gt,aa=[],gh=new Un,Oy=new gt,Kr=new D,Zr=new Li;class Fy extends D{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Oy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),gh.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(gh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Zr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ar),mh.multiplyMatrices(n,ar),Kr.matrixWorld=mh,Kr.raycast(e,aa);for(let o=0,a=aa.length;o<a;o++){const l=aa[o];l.instanceId=r,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qa(new Float32Array(i*this.count),i,this.count,Ao,Hn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ar extends hi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fa=new U,ka=new U,vh=new gt,Jr=new Co,la=new Li,Ul=new U,xh=new U;class Mo extends jt{constructor(e=new Ut,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Fa.fromBufferAttribute(t,i-1),ka.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fa.distanceTo(ka);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;vh.copy(i).invert(),Jr.copy(e.ray).applyMatrix4(vh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=p,v=g-1;y<v;y+=c){const m=d.getX(y),b=d.getX(y+1),M=ca(this,e,Jr,l,m,b);M&&t.push(M)}if(this.isLineLoop){const y=d.getX(g-1),v=d.getX(p),m=ca(this,e,Jr,l,y,v);m&&t.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=p,v=g-1;y<v;y+=c){const m=ca(this,e,Jr,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){const y=ca(this,e,Jr,l,g-1,p);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ca(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Fa.fromBufferAttribute(o,i),ka.fromBufferAttribute(o,r),t.distanceSqToSegment(Fa,ka,Ul,xh)>n)return;Ul.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ul);if(!(l<e.near||l>e.far))return{distance:l,point:xh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const yh=new U,_h=new U;class fu extends Mo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)yh.fromBufferAttribute(t,i),_h.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yh.distanceTo(_h);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ky extends Mo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Us extends hi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wh=new gt,Hc=new Co,ua=new Li,da=new U;class vr extends jt{constructor(e=new Ut,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(i),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;wh.copy(i).invert(),Hc.copy(e.ray).applyMatrix4(wh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,y=p;g<y;g++){const v=c.getX(g);da.fromBufferAttribute(h,v),bh(da,v,l,i,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,y=p;g<y;g++)da.fromBufferAttribute(h,g),bh(da,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bh(s,e,t,n,i,r,o){const a=Hc.distanceSqToPoint(s);if(a<t){const l=new U;Hc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class pt extends tn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const d=n[i],f=n[i+1]-d,p=(o-d)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ze:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new U,i=[],r=[],o=[],a=new U,l=new gt;for(let p=0;p<=e;p++){const g=p/e;i[p]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(rn(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(rn(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class pu extends Ii{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ze){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*h+this.aX,c=f*h+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class By extends pu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function mu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let f=(o-r)/c-(a-r)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+h)+(l-a)/h;f*=d,p*=d,i(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ha=new U,Ol=new mu,Fl=new mu,kl=new mu;class Ba extends Ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=i[(a-1)%r]:(ha.subVectors(i[0],i[1]).add(i[0]),c=ha);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?d=i[(a+2)%r]:(ha.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=ha),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(d),p);y<1e-4&&(y=1),g<1e-4&&(g=y),v<1e-4&&(v=y),Ol.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,g,y,v),Fl.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,g,y,v),kl.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,g,y,v)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),Fl.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),kl.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return n.set(Ol.calc(l),Fl.calc(l),kl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function zy(s,e){const t=1-s;return t*t*e}function Hy(s,e){return 2*(1-s)*s*e}function Gy(s,e){return s*s*e}function ao(s,e,t,n){return zy(s,e)+Hy(s,t)+Gy(s,n)}function Vy(s,e){const t=1-s;return t*t*t*e}function Wy(s,e){const t=1-s;return 3*t*t*s*e}function Xy(s,e){return 3*(1-s)*s*s*e}function qy(s,e){return s*s*s*e}function lo(s,e,t,n,i){return Vy(s,e)+Wy(s,t)+Xy(s,n)+qy(s,i)}class Wf extends Ii{constructor(e=new ze,t=new ze,n=new ze,i=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ze){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(e,i.x,r.x,o.x,a.x),lo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jy extends Ii{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(e,i.x,r.x,o.x,a.x),lo(e,i.y,r.y,o.y,a.y),lo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xf extends Ii{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yy extends Ii{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qf extends Ii{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,i.x,r.x,o.x),ao(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jf extends Ii{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,i.x,r.x,o.x),ao(e,i.y,r.y,o.y),ao(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yf extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],d=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Mh(a,l.x,c.x,d.x,h.x),Mh(a,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ze().fromArray(i))}return this}}var Gc=Object.freeze({__proto__:null,ArcCurve:By,CatmullRomCurve3:Ba,CubicBezierCurve:Wf,CubicBezierCurve3:jy,EllipseCurve:pu,LineCurve:Xf,LineCurve3:Yy,QuadraticBezierCurve:qf,QuadraticBezierCurve3:jf,SplineCurve:Yf});class Ky extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Gc[i.type]().fromJSON(i))}return this}}class Zy extends Ky{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Xf(this.currentPoint.clone(),new ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new qf(this.currentPoint.clone(),new ze(e,t),new ze(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Wf(this.currentPoint.clone(),new ze(e,t),new ze(n,i),new ze(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Yf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new pu(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gu extends Ut{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=rn(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/t,h=new U,f=new ze,p=new U,g=new U,y=new U;let v=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:v=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=m*1,p.y=-v,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:v=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=m*1,p.y=-v,p.z=m*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let b=0;b<=t;b++){const M=n+b*d*i,_=Math.sin(M),k=Math.cos(M);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*_,h.y=e[R].y,h.z=e[R].x*k,o.push(h.x,h.y,h.z),f.x=b/t,f.y=R/(e.length-1),a.push(f.x,f.y);const N=l[3*R+0]*_,G=l[3*R+1],E=l[3*R+0]*k;c.push(N,G,E)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){const _=M+b*e.length,k=_,R=_+e.length,N=_+e.length+1,G=_+1;r.push(k,R,G),r.push(N,G,R)}this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gu(e.points,e.segments,e.phiStart,e.phiLength)}}class ja extends gu{constructor(e=1,t=1,n=4,i=8){const r=new Zy;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new ja(e.radius,e.length,e.capSegments,e.radialSegments)}}class Cr extends Ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new U,d=new ze;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=n+h/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[f]/e+1)/2,d.y=(o[f+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ke extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],f=[],p=[];let g=0;const y=[],v=n/2;let m=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(p,2));function b(){const _=new U,k=new U;let R=0;const N=(t-e)/n;for(let G=0;G<=r;G++){const E=[],S=G/r,z=S*(t-e)+e;for(let K=0;K<=i;K++){const $=K/i,re=$*l+a,we=Math.sin(re),ne=Math.cos(re);k.x=z*we,k.y=-S*n+v,k.z=z*ne,h.push(k.x,k.y,k.z),_.set(we,N,ne).normalize(),f.push(_.x,_.y,_.z),p.push($,1-S),E.push(g++)}y.push(E)}for(let G=0;G<i;G++)for(let E=0;E<r;E++){const S=y[E][G],z=y[E+1][G],K=y[E+1][G+1],$=y[E][G+1];(e>0||E!==0)&&(d.push(S,z,$),R+=3),(t>0||E!==r-1)&&(d.push(z,K,$),R+=3)}c.addGroup(m,R,0),m+=R}function M(_){const k=g,R=new ze,N=new U;let G=0;const E=_===!0?e:t,S=_===!0?1:-1;for(let K=1;K<=i;K++)h.push(0,v*S,0),f.push(0,S,0),p.push(.5,.5),g++;const z=g;for(let K=0;K<=i;K++){const re=K/i*l+a,we=Math.cos(re),ne=Math.sin(re);N.x=E*ne,N.y=v*S,N.z=E*we,h.push(N.x,N.y,N.z),f.push(0,S,0),R.x=we*.5+.5,R.y=ne*.5*S+.5,p.push(R.x,R.y),g++}for(let K=0;K<i;K++){const $=k+K,re=z+K;_===!0?d.push(re,re+1,$):d.push(re+1,re,$),G+=3}c.addGroup(m,G,_===!0?1:2),m+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ke(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ms extends Ke{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ms(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const fa=new U,pa=new U,Bl=new U,ma=new ti;class Jy extends Ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(mr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:y,b:v,c:m}=ma;if(y.fromBufferAttribute(a,c[0]),v.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),ma.getNormal(Bl),h[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){const M=(b+1)%3,_=h[b],k=h[M],R=ma[d[b]],N=ma[d[M]],G=`${_}_${k}`,E=`${k}_${_}`;E in f&&f[E]?(Bl.dot(f[E].normal)<=r&&(p.push(R.x,R.y,R.z),p.push(N.x,N.y,N.z)),f[E]=null):G in f||(f[G]={index0:c[b],index1:c[M],normal:Bl.clone()})}}for(const g in f)if(f[g]){const{index0:y,index1:v}=f[g];fa.fromBufferAttribute(a,y),pa.fromBufferAttribute(a,v),p.push(fa.x,fa.y,fa.z),p.push(pa.x,pa.y,pa.z)}this.setAttribute("position",new Ct(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class It extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new U,f=new U,p=[],g=[],y=[],v=[];for(let m=0;m<=n;m++){const b=[],M=m/n;let _=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let k=0;k<=t;k++){const R=k/t;h.x=-e*Math.cos(i+R*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(i+R*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),v.push(R+_,1-M),b.push(c++)}d.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){const M=d[m][b+1],_=d[m][b],k=d[m+1][b],R=d[m+1][b+1];(m!==0||o>0)&&p.push(M,_,R),(m!==n-1||l<Math.PI)&&p.push(_,k,R)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class In extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],d=new U,h=new U,f=new U;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const y=g/i*r,v=p/n*Math.PI*2;h.x=(e+t*Math.cos(v))*Math.cos(y),h.y=(e+t*Math.cos(v))*Math.sin(y),h.z=t*Math.sin(v),a.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const y=(i+1)*p+g-1,v=(i+1)*(p-1)+g-1,m=(i+1)*(p-1)+g,b=(i+1)*p+g;o.push(y,v,b),o.push(v,m,b)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class So extends Ut{constructor(e=new jf(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new ze;let d=new U;const h=[],f=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(p,2));function y(){for(let M=0;M<t;M++)v(M);v(r===!1?t:0),b(),m()}function v(M){d=e.getPointAt(M/t,d);const _=o.normals[M],k=o.binormals[M];for(let R=0;R<=i;R++){const N=R/i*Math.PI*2,G=Math.sin(N),E=-Math.cos(N);l.x=E*_.x+G*k.x,l.y=E*_.y+G*k.y,l.z=E*_.z+G*k.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let _=1;_<=i;_++){const k=(i+1)*(M-1)+(_-1),R=(i+1)*M+(_-1),N=(i+1)*M+_,G=(i+1)*(M-1)+_;g.push(k,R,G),g.push(R,N,G)}}function b(){for(let M=0;M<=t;M++)for(let _=0;_<=i;_++)c.x=M/t,c.y=_/i,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new So(new Gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Qy extends Kt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class He extends hi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wi extends He{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $y extends hi{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function ga(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function e_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function t_(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Sh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Kf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ro{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class n_ extends Ro{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cr,endingEnd:cr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ur:r=e,a=2*t-n;break;case Na:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ur:o=e,l=2*n-t;break;case Na:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),y=g*g,v=y*g,m=-f*v+2*f*y-f*g,b=(1+f)*v+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-p)*v+(1.5+p)*y+.5*g,_=p*v-p*y;for(let k=0;k!==a;++k)r[k]=m*o[d+k]+b*o[c+k]+M*o[l+k]+_*o[h+k];return r}}class Zf extends Ro{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(i-t),h=1-d;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*d;return r}}class i_ extends Ro{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Di{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new i_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new n_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&e_(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){const y=t[h+g];if(y!==t[f+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=_o;class Ur extends Di{constructor(e,t,n){super(e,t,n)}}Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=yo;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;class Jf extends Di{}Jf.prototype.ValueTypeName="color";class Rr extends Di{}Rr.prototype.ValueTypeName="number";class s_ extends Ro{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let d=c+a;c!==d;c+=4)di.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Pr extends Di{InterpolantFactoryMethodLinear(e){return new s_(this.times,this.values,this.getValueSize(),e)}}Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Or extends Di{constructor(e,t,n){super(e,t,n)}}Or.prototype.ValueTypeName="string";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=yo;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends Di{}Lr.prototype.ValueTypeName="vector";class Vc{constructor(e="",t=-1,n=[],i=su){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=yi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(o_(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Di.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const d=t_(l);l=Sh(l,1,d),c=Sh(c,1,d),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Rr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],d=c.name.match(r);if(d&&d.length>1){const h=d[1];let f=i[h];f||(i[h]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,p,g,y){if(p.length!==0){const v=[],m=[];Kf(p,v,m,g),v.length!==0&&y.push(new h(f,v,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)p[f[g].morphTargets[y]]=-1;for(const y in p){const v=[],m=[];for(let b=0;b!==f[g].morphTargets.length;++b){const M=f[g];v.push(M.time),m.push(M.morphTarget===y?1:0)}i.push(new Rr(".morphTargetInfluence["+y+"]",v,m))}l=p.length*o}else{const p=".bones["+t[h].name+"]";n(Lr,p+".position",f,"pos",i),n(Pr,p+".quaternion",f,"rot",i),n(Lr,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function r_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rr;case"vector":case"vector2":case"vector3":case"vector4":return Lr;case"color":return Jf;case"quaternion":return Pr;case"bool":case"boolean":return Ur;case"string":return Or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function o_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=r_(s.type);if(s.times===void 0){const t=[],n=[];Kf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const gs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class a_{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&i.onStart!==void 0&&i.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,i.onProgress!==void 0&&i.onProgress(d,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=c.length;h<f;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const l_=new a_;class Hs{constructor(e){this.manager=e!==void 0?e:l_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Hs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi={};class c_ extends Error{constructor(e,t){super(e),this.response=t}}class vu extends Hs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=gs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Gi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0;let y=0;const v=new ReadableStream({start(m){b();function b(){h.read().then(({done:M,value:_})=>{if(M)m.close();else{y+=_.byteLength;const k=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let R=0,N=d.length;R<N;R++){const G=d[R];G.onProgress&&G.onProgress(k)}m.enqueue(_),b()}},M=>{m.error(M)})}}});return new Response(v)}else throw new c_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{gs.add(e,c);const d=Gi[e];delete Gi[e];for(let h=0,f=d.length;h<f;h++){const p=d[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const d=Gi[e];if(d===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let h=0,f=d.length;h<f;h++){const p=d[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class u_ extends Hs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=gs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=wo("img");function l(){d(),gs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){d(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class d_ extends Hs{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new qa,a=new vu(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(d){if(i!==void 0)i(d);else{console.error(d);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Ei,o.wrapT=c.wrapT!==void 0?c.wrapT:Ei,o.magFilter=c.magFilter!==void 0?c.magFilter:cn,o.minFilter=c.minFilter!==void 0?c.minFilter:cn,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Ai),c.mipmapCount===1&&(o.minFilter=cn),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}}class Qf extends Hs{constructor(e){super(e)}load(e,t,n,i){const r=new tn,o=new u_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Po extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $f extends Po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zl=new gt,Th=new U,Eh=new U;class xu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lu,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class h_ extends xu{constructor(){super(new Nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Qi extends Po{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new h_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ah=new gt,Qr=new U,Hl=new U;class f_ extends xu{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qr),Hl.copy(n.position),Hl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hl),n.updateMatrixWorld(),i.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah)}}class gn extends Po{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new f_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class p_ extends xu{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xr extends Po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new p_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ep extends Po{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class co{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class m_ extends Hs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=gs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return gs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),gs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});gs.add(e,l),r.manager.itemStart(e)}}class g_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ch(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ch();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ch(){return performance.now()}class v_{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){di.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;di.multiplyQuaternionsFlat(e,o,e,t,e,n),di.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const yu="\\[\\]\\.:\\/",x_=new RegExp("["+yu+"]","g"),_u="[^"+yu+"]",y_="[^"+yu.replace("\\.","")+"]",__=/((?:WC+[\/:])*)/.source.replace("WC",_u),w_=/(WCOD+)?/.source.replace("WCOD",y_),b_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),M_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),S_=new RegExp("^"+__+w_+b_+M_+"$"),T_=["material","materials","bones","map"];class E_{constructor(e,t,n){const i=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class zt{constructor(e,t,n){this.path=t,this.parsedPath=n||zt.parseTrackName(t),this.node=zt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new zt.Composite(e,t,n):new zt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x_,"")}static parseTrackName(e){const t=S_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);T_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=zt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}zt.Composite=E_;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class A_{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:cr,endingEnd:cr};for(let c=0;c!==o;++c){const d=r[c].createInterpolant(null);a[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Vm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Xm:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(o),c[d].accumulateAdditive(a);break;case su:default:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(o),c[d].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===Wm;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Gm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=ur,i.endingEnd=ur):(e?i.endingStart=this.zeroSlopeAtStart?ur:cr:i.endingStart=Na,t?i.endingEnd=this.zeroSlopeAtEnd?ur:cr:i.endingEnd=Na)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const C_=new Float32Array(1);class tp extends zs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let d=c[l];d===void 0&&(d={},c[l]=d);for(let h=0;h!==r;++h){const f=i[h],p=f.name;let g=d[p];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}const y=t&&t._propertyBindings[h].binding.parsedPath;g=new v_(zt.create(n,p,y),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Zf(new Float32Array(2),new Float32Array(2),1,C_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?Vc.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=su),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const d=new A_(this,o,t,n);return this._bindAction(d,c),this._addInactiveAction(d,a,r),d}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Vc.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const d=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=d,t[d]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Rh=new gt;class R_{constructor(e,t,n=0,i=1/0){this.ray=new Co(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new au,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(e,t=!0,n=[]){return Wc(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Wc(e[i],this,n,t);return n.sort(Ph),n}}function Ph(s,e){return s.distance-e.distance}function Wc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Wc(r[o],e,t,!0)}}class B2 extends fu{constructor(e=10,t=10,n=4473924,i=8947848){n=new Qe(n),i=new Qe(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,p=0,g=-a;f<=t;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const y=f===r?n:i;y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3}const d=new Ut;d.setAttribute("position",new Ct(l,3)),d.setAttribute("color",new Ct(c,3));const h=new Ar({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);const uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ts{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const P_=new Wa(-1,1,1,-1,0,1);class L_ extends Ut{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}}const I_=new L_;class Fr{constructor(e){this._mesh=new D(I_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,P_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class np extends ts{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gn.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Fr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Lh extends ts{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class D_ extends ts{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class N_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ze);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new np(uo),this.copyPass.material.blending=Dn,this.clock=new g_}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lh!==void 0&&(o instanceof Lh?n=!0:o instanceof D_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class U_ extends ts{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Qe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const O_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ir extends ts{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new bn(r,o,{type:yn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new bn(r,o,{type:yn});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=O_;this.highPassUniforms=Gn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ze(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=uo;this.copyUniforms=Gn.clone(d.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:qt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Qe,this.oldClearAlpha=1,this.basic=new qe,this.fsQuad=new Fr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ze(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ir.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ir.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ir.BlurDirectionX=new ze(1,0);Ir.BlurDirectionY=new ze(0,1);const F_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class k_ extends ts{constructor(){super();const e=F_;this.uniforms=Gn.clone(e.uniforms),this.material=new Qy({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Fr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===Ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===of?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===af?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const va={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new ze(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},xa={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new ze(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Gl={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new ze(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class B_ extends ts{constructor(e,t){super(),this.edgesRT=new bn(e,t,{depthBuffer:!1,type:yn}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new bn(e,t,{depthBuffer:!1,type:yn}),this.weightsRT.texture.name="SMAAPass.weights";const n=this,i=new Image;i.src=this.getAreaTexture(),i.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new tn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=i,this.areaTexture.minFilter=cn,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;const r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new tn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=en,this.searchTexture.minFilter=en,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=Gn.clone(va.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new Kt({defines:Object.assign({},va.defines),uniforms:this.uniformsEdges,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this.uniformsWeights=Gn.clone(xa.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new Kt({defines:Object.assign({},xa.defines),uniforms:this.uniformsWeights,vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader}),this.uniformsBlend=Gn.clone(Gl.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new Kt({uniforms:this.uniformsBlend,vertexShader:Gl.vertexShader,fragmentShader:Gl.fragmentShader}),this.fsQuad=new Fr(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}}const z_={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class H_ extends ts{constructor(e,t,n){super(),this.scene=e,this.camera=t;const i=n.focus!==void 0?n.focus:1,r=n.aperture!==void 0?n.aperture:.025,o=n.maxblur!==void 0?n.maxblur:1;this.renderTargetDepth=new bn(1,1,{minFilter:en,magFilter:en,type:yn}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Bf,this.materialDepth.depthPacking=Mf,this.materialDepth.blending=Dn;const a=z_,l=Gn.clone(a.uniforms);l.tDepth.value=this.renderTargetDepth.texture,l.focus.value=i,l.aspect.value=t.aspect,l.aperture.value=r,l.maxblur.value=o,l.nearClip.value=t.near,l.farClip.value=t.far,this.materialBokeh=new Kt({defines:Object.assign({},a.defines),uniforms:l,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=l,this.fsQuad=new Fr(this.materialBokeh),this._oldClearColor=new Qe}render(e,t,n){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const i=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}class G_{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}noise(e,t){let n,i,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),d=(3-Math.sqrt(3))/6,h=(l+c)*d,f=l-h,p=c-h,g=e-f,y=t-p;let v,m;g>y?(v=1,m=0):(v=0,m=1);const b=g-v+d,M=y-m+d,_=g-1+2*d,k=y-1+2*d,R=l&255,N=c&255,G=this.perm[R+this.perm[N]]%12,E=this.perm[R+v+this.perm[N+m]]%12,S=this.perm[R+1+this.perm[N+1]]%12;let z=.5-g*g-y*y;z<0?n=0:(z*=z,n=z*z*this.dot(this.grad3[G],g,y));let K=.5-b*b-M*M;K<0?i=0:(K*=K,i=K*K*this.dot(this.grad3[E],b,M));let $=.5-_*_-k*k;return $<0?r=0:($*=$,r=$*$*this.dot(this.grad3[S],_,k)),70*(n+i+r)}noise3d(e,t,n){let i,r,o,a;const c=(e+t+n)*.3333333333333333,d=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(n+c),p=1/6,g=(d+h+f)*p,y=d-g,v=h-g,m=f-g,b=e-y,M=t-v,_=n-m;let k,R,N,G,E,S;b>=M?M>=_?(k=1,R=0,N=0,G=1,E=1,S=0):b>=_?(k=1,R=0,N=0,G=1,E=0,S=1):(k=0,R=0,N=1,G=1,E=0,S=1):M<_?(k=0,R=0,N=1,G=0,E=1,S=1):b<_?(k=0,R=1,N=0,G=0,E=1,S=1):(k=0,R=1,N=0,G=1,E=1,S=0);const z=b-k+p,K=M-R+p,$=_-N+p,re=b-G+2*p,we=M-E+2*p,ne=_-S+2*p,Le=b-1+3*p,ue=M-1+3*p,Se=_-1+3*p,Ne=d&255,je=h&255,Ze=f&255,dt=this.perm[Ne+this.perm[je+this.perm[Ze]]]%12,ye=this.perm[Ne+k+this.perm[je+R+this.perm[Ze+N]]]%12,Ee=this.perm[Ne+G+this.perm[je+E+this.perm[Ze+S]]]%12,Oe=this.perm[Ne+1+this.perm[je+1+this.perm[Ze+1]]]%12;let Ue=.6-b*b-M*M-_*_;Ue<0?i=0:(Ue*=Ue,i=Ue*Ue*this.dot3(this.grad3[dt],b,M,_));let ke=.6-z*z-K*K-$*$;ke<0?r=0:(ke*=ke,r=ke*ke*this.dot3(this.grad3[ye],z,K,$));let Xe=.6-re*re-we*we-ne*ne;Xe<0?o=0:(Xe*=Xe,o=Xe*Xe*this.dot3(this.grad3[Ee],re,we,ne));let rt=.6-Le*Le-ue*ue-Se*Se;return rt<0?a=0:(rt*=rt,a=rt*rt*this.dot3(this.grad3[Oe],Le,ue,Se)),32*(i+r+o+a)}noise4d(e,t,n,i){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let d,h,f,p,g;const y=(e+t+n+i)*l,v=Math.floor(e+y),m=Math.floor(t+y),b=Math.floor(n+y),M=Math.floor(i+y),_=(v+m+b+M)*c,k=v-_,R=m-_,N=b-_,G=M-_,E=e-k,S=t-R,z=n-N,K=i-G,$=E>S?32:0,re=E>z?16:0,we=S>z?8:0,ne=E>K?4:0,Le=S>K?2:0,ue=z>K?1:0,Se=$+re+we+ne+Le+ue,Ne=o[Se][0]>=3?1:0,je=o[Se][1]>=3?1:0,Ze=o[Se][2]>=3?1:0,dt=o[Se][3]>=3?1:0,ye=o[Se][0]>=2?1:0,Ee=o[Se][1]>=2?1:0,Oe=o[Se][2]>=2?1:0,Ue=o[Se][3]>=2?1:0,ke=o[Se][0]>=1?1:0,Xe=o[Se][1]>=1?1:0,rt=o[Se][2]>=1?1:0,yt=o[Se][3]>=1?1:0,et=E-Ne+c,wt=S-je+c,j=z-Ze+c,Bt=K-dt+c,ct=E-ye+2*c,ut=S-Ee+2*c,tt=z-Oe+2*c,Mt=K-Ue+2*c,We=E-ke+3*c,I=S-Xe+3*c,T=z-rt+3*c,ee=K-yt+3*c,be=E-1+4*c,Ae=S-1+4*c,Me=z-1+4*c,Je=K-1+4*c,X=v&255,te=m&255,ae=b&255,fe=M&255,Ce=a[X+a[te+a[ae+a[fe]]]]%32,Te=a[X+Ne+a[te+je+a[ae+Ze+a[fe+dt]]]]%32,V=a[X+ye+a[te+Ee+a[ae+Oe+a[fe+Ue]]]]%32,oe=a[X+ke+a[te+Xe+a[ae+rt+a[fe+yt]]]]%32,Ie=a[X+1+a[te+1+a[ae+1+a[fe+1]]]]%32;let ge=.6-E*E-S*S-z*z-K*K;ge<0?d=0:(ge*=ge,d=ge*ge*this.dot4(r[Ce],E,S,z,K));let Pe=.6-et*et-wt*wt-j*j-Bt*Bt;Pe<0?h=0:(Pe*=Pe,h=Pe*Pe*this.dot4(r[Te],et,wt,j,Bt));let H=.6-ct*ct-ut*ut-tt*tt-Mt*Mt;H<0?f=0:(H*=H,f=H*H*this.dot4(r[V],ct,ut,tt,Mt));let J=.6-We*We-I*I-T*T-ee*ee;J<0?p=0:(J*=J,p=J*J*this.dot4(r[oe],We,I,T,ee));let Q=.6-be*be-Ae*Ae-Me*Me-Je*Je;return Q<0?g=0:(Q*=Q,g=Q*Q*this.dot4(r[Ie],be,Ae,Me,Je)),27*(d+h+f+p+g)}}const ya={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new ze},cameraProjectionMatrix:{value:new gt},cameraInverseProjectionMatrix:{value:new gt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );

			if ( depth == 1.0 ) {

				gl_FragColor = vec4( 1.0 ); // don't influence background
				
			} else {

				float viewZ = getViewZ( depth );

				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
				vec3 viewNormal = getViewNormal( vUv );

				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

				// compute matrix used to reorient a kernel vector

				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
				vec3 bitangent = cross( viewNormal, tangent );
				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

				float occlusion = 0.0;

				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
					samplePointNDC /= samplePointNDC.w;

					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
					float delta = sampleDepth - realDepth;

					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

						occlusion += 1.0;

					}

				}

				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

			}

		}`},_a={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},wa={uniforms:{tDiffuse:{value:null},resolution:{value:new ze}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`};class fs extends ts{constructor(e,t,n,i,r=32){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.needsSwap=!1,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(r),this.generateRandomKernelRotations();const o=new uu;o.format=Bs,o.type=ks,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:en,magFilter:en,type:yn,depthTexture:o}),this.ssaoRenderTarget=new bn(this.width,this.height,{type:yn}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new Kt({defines:Object.assign({},ya.defines),uniforms:Gn.clone(ya.uniforms),vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,blending:Dn}),this.ssaoMaterial.defines.KERNEL_SIZE=r,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new $y,this.normalMaterial.blending=Dn,this.blurMaterial=new Kt({defines:Object.assign({},wa.defines),uniforms:Gn.clone(wa.uniforms),vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new Kt({defines:Object.assign({},_a.defines),uniforms:Gn.clone(_a.uniforms),vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader,blending:Dn}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Kt({uniforms:Gn.clone(uo.uniforms),vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:sf,blendDst:ec,blendEquation:qi,blendSrcAlpha:nf,blendDstAlpha:ec,blendEquationAlpha:qi}),this.fsQuad=new Fr(null),this.originalClearColor=new Qe}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t,n){switch(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case fs.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case fs.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case fs.OUTPUT.Depth:this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case fs.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case fs.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=tf,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(e,t,n,i,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,i,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,r=t.clearAlpha||r,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}generateSampleKernel(e){const t=this.kernel;for(let n=0;n<e;n++){const i=new U;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let r=n/e;r=ps.lerp(.1,1,r*r),i.multiplyScalar(r),t.push(i)}}generateRandomKernelRotations(){const n=new G_,i=16,r=new Float32Array(i);for(let o=0;o<i;o++){const a=Math.random()*2-1,l=Math.random()*2-1,c=0;r[o]=n.noise3d(a,l,c)}this.noiseTexture=new qa(r,4,4,Ao,Hn),this.noiseTexture.wrapS=Vn,this.noiseTexture.wrapT=Vn,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const i=t.get(n);n.visible=i}),t.clear()}}fs.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};function V_(s,e,t,n={}){const{strength:i=.42,radius:r=.55,threshold:o=.82,dof:a=!1,focus:l=20,aperture:c=12e-5,maxblur:d=.006,ssao:h=!1}=n,f=s.getSize(new ze),p=new N_(s);p.addPass(new U_(e,t));let g=null;h&&(g=new fs(e,t,f.x,f.y),g.kernelRadius=6,g.minDistance=.002,g.maxDistance=.08,p.addPass(g));const y=new Ir(new ze(f.x,f.y),i,r,o);p.addPass(y);let v=null;a&&(v=new H_(e,t,{focus:l,aperture:c,maxblur:d}),v.renderToScreen=!1,p.addPass(v));const m=new B_(f.x,f.y);p.addPass(m);const b=new np({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new ze(f.x,f.y)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes; varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){
        vec2 p = vUv - 0.5;
        float ca = dot(p, p) * 0.0014;
        vec3 c;
        c.r = texture2D(tDiffuse, vUv + p * ca).r;
        c.g = texture2D(tDiffuse, vUv).g;
        c.b = texture2D(tDiffuse, vUv - p * ca).b;
        float v = smoothstep(0.95, 0.22, length(p));
        c *= mix(0.68, 1.0, v);
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        c *= mix(vec3(0.88, 0.99, 1.07), vec3(1.05, 1.005, 0.94), smoothstep(0.12, 0.72, l));
        c = (c - 0.5) * 1.09 + 0.5;
        float l2 = dot(c, vec3(0.299, 0.587, 0.114));
        c = mix(vec3(l2), c, 0.98);
        c = pow(max(c, 0.0), vec3(1.04));
        c *= mix(vec3(0.98, 1.0, 1.025), vec3(1.045, 1.0, 0.95), smoothstep(0.38, 0.9, l2));
        c += vec3(0.003, 0.009, 0.012) * (1.0 - smoothstep(0.0, 0.4, l2));
        vec2 px = 1.0 / uRes;
        vec3 blur = (
          texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb +
          texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb +
          texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb +
          texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb
        ) * 0.25;
        c += (c - blur) * 0.22;
        c = c * 0.982 + vec3(0.005, 0.007, 0.009);
        float g = (hash(vUv * uRes + uTime) - 0.5) * 0.013;
        gl_FragColor = vec4(max(c + g, 0.0), 1.0);
      }`});return p.addPass(b),p.addPass(new k_),{render(){b.uniforms.uTime.value=performance.now()*.001,p.render()},setSize(M,_){p.setSize(M,_),y.setSize(M,_),v&&v.setSize(M,_),g&&g.setSize(M,_),m.setSize(M,_),b.uniforms.uRes.value.set(M,_)},dispose(){p.dispose()}}}function $r(s,e=.78){return new He({color:s,roughness:e})}const Si={body:$r(1055519),head:$r(2438715),skin:$r(7028011),badge:$r(14260793,.5),red:$r(16726052,.55)};function W_(s,e){const t={tween:null,lookTarget:new U,base:s.position.clone(),lookBase:new U(...e.overview&&e.overview.look||[0,0,-1])};function n(i){const r=ps.clamp(i,0,1);return r*r*(3-2*r)}return t.focus=(i,r=1.2)=>{const o=e[i]||e.overview;if(!o)return;const a=performance.now();t.tween={start:a,end:a+Math.max(.01,r)*1e3,fromPos:s.position.clone(),toPos:new U(...o.pos),fromLook:t.lookTarget.clone(),toLook:new U(...o.look)}},t.update=()=>{if(t.tween){const r=ps.clamp((performance.now()-t.tween.start)/(t.tween.end-t.tween.start),0,1),o=n(r);s.position.lerpVectors(t.tween.fromPos,t.tween.toPos,o),t.lookTarget.lerpVectors(t.tween.fromLook,t.tween.toLook,o),s.lookAt(t.lookTarget),r>=1&&(t.base.copy(t.tween.toPos),t.lookBase.copy(t.tween.toLook),t.lookTarget.copy(t.lookBase),t.tween=null);return}if(document.body.classList.contains("reduce-motion")){s.position.copy(t.base),t.lookTarget.copy(t.lookBase),s.lookAt(t.lookTarget);return}const i=performance.now()*.001;s.position.set(t.base.x+Math.sin(i*.05)*.3,t.base.y+Math.sin(i*.08)*.12,t.base.z+Math.cos(i*.04)*.25),t.lookTarget.copy(t.lookBase),t.lookTarget.x+=Math.sin(i*.07)*.04,t.lookTarget.y+=Math.sin(i*.09+1.2)*.03,s.lookAt(t.lookTarget)},t}function X_(s){new bt;const e={figures:[],flash:null,boarding:{active:!1,t:0,duration:5.2}};function t(o,a,l,c){const d=new bt,h=new D(new It(.145,12,10),Si.head);h.position.y=1.04,d.add(h);const f=new D(new Ke(.14,.24,.9,10),Si.body);f.position.y=.51,d.add(f);const p=new D(new Ke(.065,.08,.48,8),Si.body);p.position.set(-.085,.28,0);const g=p.clone();g.position.x=.085,d.add(p,g);const y=new D(new Ke(.05,.065,.46,8),Si.body);y.position.set(-.22,.61,.01),y.rotation.z=-.16;const v=y.clone();v.position.x=.22,v.rotation.z=.16,d.add(y,v);const m=new D(new Ke(.045,.045,.025,10),Si.badge);return m.rotation.x=Math.PI/2,m.position.set(0,.83,.17),d.add(m),d.position.set(...a),d.rotation.y=l,d.userData.baseY=a[1],d.userData.phase=Math.random()*Math.PI*2,d.userData.sway=.025+Math.random()*.025,d.visible=c,s.add(d),e.figures.push(d),d}t("顾苇",[5.5,1,5.5],-2.2,!0),t("周岚",[3.7,1,4.1],-1.8,!0),t("老纪",[-3.8,1,-4.6],.7,!0),t("邵平",[-13.6,1,1.2],1.2,!1);const n=new Qi(16769712,0,20,.36,.55,1.4);n.position.set(-9.5,1.3,3.6),n.target.position.set(-6,.4,5.4),e.flashlight=n;const i=new jt;i.position.set(-6,.4,5.4),n.target=i,s.add(n,i);const r=e.figures[3];return e.boardingFigure=r,e.playBoarding=()=>{e.boarding.active=!0,e.boarding.t=0,e.boarding.duration=5.2,r.visible=!0,r.position.set(-13.6,1,1.2),e.flashlight.intensity=34},e.update=(o,a)=>{if(e.figures.slice(0,3).forEach((c,d)=>{c.rotation.z=Math.sin(a*.8+c.userData.phase)*.012,c.rotation.x=Math.sin(a*.55+c.userData.phase)*.008,c.position.y=c.userData.baseY+Math.sin(a*1.15+c.userData.phase)*c.userData.sway}),e.boarding.active){e.boarding.t+=o;const c=Math.min(1,e.boarding.t/e.boarding.duration),d=ps.smoothstep(c*100,0,100),h=-13.6,f=1.2,p=3.6,g=3.8,y=ps.lerp(h,p,d),v=ps.lerp(f,g,d),m=Math.sin(d*Math.PI*2.5)*.035;r.position.set(y,1+m,v),r.rotation.y=ps.lerp(1.2,-1.5,d),c>=1&&(e.boarding.active=!1,e.flashlight.intensity=14)}},e}function z2(s,e){const t=new bt,n=new D(new It(.145,12,10),Si.head);n.position.y=1.04,t.add(n);const i=new D(new Ke(.14,.24,.9,10),Si.body);i.position.y=.51,t.add(i);const r=new D(new Ke(.065,.08,.48,8),Si.body);r.position.set(-.085,.28,0);const o=r.clone();o.position.x=.085,t.add(r,o);const a=new D(new Ke(.05,.065,.46,8),Si.body);a.position.set(-.22,.61,.01),a.rotation.z=-.16;const l=a.clone();l.position.x=.22,l.rotation.z=.16,t.add(a,l);const c=new D(new Ke(.045,.045,.025,10),Si.badge);c.rotation.x=Math.PI/2,c.position.set(0,.83,.17),t.add(c),t.position.set(-.9,0,1.95),t.rotation.y=2.6,t.visible=!1,s.add(t);const d=new gn(16726052,0,4,2);d.position.set(.4,1.1,1),s.add(d);const h={figure:t,light:d,pulse:0};return h.playAbort=()=>{var f;h.pulse=0,h.figure.visible=!0,(f=e.onAbort)==null||f.call(e),h.light.intensity=4},h.update=f=>{h.pulse+=f;const p=h.pulse,g=Math.max(0,4*(1-p/2.4)),y=.6+.4*Math.sin(p*18);h.light.intensity=g*y,p>=2.4&&(h.light.intensity=0)},h}function q_(s,e={}){const t=new Iy;t.background=new Qe(464157),t.fog=new du(464157,.012);const n=new Nn(43,s.clientWidth/s.clientHeight,.1,300);n.position.set(7,4.3,15),n.lookAt(-10,2.4,0);const i=new Ly({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,window.__quality==="standard"||window.__quality===void 0&&matchMedia("(pointer: coarse)").matches?1:1.25)),i.setSize(s.clientWidth,s.clientHeight),i.outputColorSpace=ht,i.toneMapping=Jc,i.toneMappingExposure=1.3,i.shadowMap.enabled=!0,i.shadowMap.type=ef,s.appendChild(i.domElement),window.__quality!=="standard"&&(window.__quality===void 0&&window.matchMedia("(pointer: coarse)").matches);const r=V_(i,t,n,{strength:.34,radius:.62,threshold:.94,dof:!1,focus:26,aperture:4e-5,maxblur:.0022,ssao:!1});t.add(new ep(7113366,1.15));const o=new xr(11130082,1.05);o.position.set(-24,32,18),o.castShadow=window.__quality!=="standard",o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-42,o.shadow.camera.right=42,o.shadow.camera.top=32,o.shadow.camera.bottom=-32,o.shadow.camera.near=1,o.shadow.camera.far=90,o.shadow.bias=-6e-4,t.add(o);const a=new xr(2845306,.9);a.position.set(20,12,-24),t.add(a),t.add(new $f(4088176,660504,.72));const l=new Qi(16765600,26,40,.56,.62,1.6);l.position.set(-8,7.6,-8),l.target.position.set(-1,0,1),window.__quality!=="standard"&&(l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.bias=-4e-4,l.shadow.camera.near=1,l.shadow.camera.far=30),t.add(l,l.target);const c={tank:0,watch:!1,bridge:0,lamp:!1,abort:!1,lottery:!1,ship:"docked",dawn:0},d=new Map,h=new Map,f=new Set,p=[];function g(se,u=0,x=0){if(d.has(se)||d.set(se,new He({color:se,roughness:.78,metalness:.18})),u){const w=d.get(se);w.emissive.set(u),w.emissiveIntensity=x,f.add(w)}return d.get(se)}function y(se,u,x=0,w=0,A=0,C=t){const B=new D(se,g(u));return B.position.set(x,w,A),C.add(B),B}const v=y(new lt(300,300),664880,0,-.6,0);v.rotation.x=-Math.PI/2;const m=y(new Re(30,1.6,20),2898494,0,.2,0);m.material.color.setHex(3820624),m.material.roughness=.52,m.material.metalness=.34,m.userData.hotspot="bridge";const b=new bt;b.position.set(-17,1.2,0),t.add(b),y(new Re(13,2.4,4),13227736,0,0,0,b);const M=y(new Re(3.4,1.7,3.3),13227736,-5.4,.05,0,b);M.rotation.y=-.22;const _=y(new Re(3.2,1.8,3.2),13227736,5.3,.05,0,b);_.rotation.y=.2,y(new Re(.08,2.2,3.8),5982517,-.75,0,0,b),y(new Re(13.8,.12,4.1),3423036,0,1.3,0,b),y(new Re(3.4,3.1,2.8),9413544,2.1,2.7,0,b),y(new Re(3.8,.35,3),3361103,2.1,4.35,0,b),y(new Ke(.08,.08,7,12),3226690,2.1,6.1,0,b),y(new It(.38,12,8),16766625,1.7,7.2,0,b),y(new Re(.08,.35,2),9418945,3.82,2.85,0,b);const k=new D(new ms(2.35,3.8,4),new He({color:13227736,roughness:.5,metalness:.4}));k.rotation.z=Math.PI/2,k.rotation.y=Math.PI/4,k.position.set(-7.3,.1,0),k.scale.z=.72,b.add(k),y(new Re(4.2,.16,3.4),8360342,-4.4,1.38,0,b),y(new Ke(.42,.55,2.2,12),5201507,3.5,3.5,0,b),y(new Ke(.43,.43,.18,12),1844520,3.5,4.62,0,b);const R=new bt;R.position.set(2.1,7.2,0);const N=new D(new Re(1.5,.08,.32),new He({color:10465974,metalness:.7,roughness:.3}));R.add(N),R.rotation.y=.3,b.add(R);const G=new bt;G.position.set(-1.2,1.8,-2.35);const E=new D(new ja(.38,1.1,4,8),new He({color:12610108,roughness:.6}));E.rotation.z=Math.PI/2,G.add(E),b.add(G);for(const[se,u,x]of[[-2.2,.4,4149332],[-2.2,-1.1,6965813]]){const w=new D(new Re(1.6,.9,1.2),new He({color:x,roughness:.78,metalness:.3}));w.position.set(se,1.85,u),b.add(w)}for(const se of[-1.85,1.85]){for(let x=0;x<7;x+=1){const w=new D(new Ke(.025,.025,.75,5),new He({color:9676458,metalness:.7,roughness:.35}));w.position.set(-4.8+x*1.5,1.78,se),b.add(w)}const u=new D(new Re(10.2,.035,.035),new He({color:9676458,metalness:.7,roughness:.35}));u.position.set(.15,2.13,se),b.add(u)}[[-12,0,-8],[-12,0,8],[12,0,-8],[12,0,8]].forEach(([se,u])=>{y(new Ke(.16,.24,3.4,12),2832444,se,1.7,u),y(new Re(1.1,.08,.08),2832444,se+.35,3.34,u);const x=new He({color:16765850,emissive:16757852,emissiveIntensity:1.5,roughness:.35,metalness:.25}),w=new D(new Ke(.24,.32,.22,14),x);if(w.position.set(se+.78,3.24,u),w.rotation.z=-.12,t.add(w),y(new Ke(.34,.34,.06,14),1778985,se+.78,3.38,u),u>0){const A=new gn(16757852,30,20,2);A.position.set(se+.78,3.2,u),t.add(A),p.push(A)}});const z=y(new Ke(1.15,1.15,2.6,24),5597293,9,1.35,5),K=y(new Ke(1.15,1.15,2.6,24),5597293,11.5,1.35,5),$=y(new Ke(.98,.98,2.4,24),1522499,9,1.35,5),re=y(new Ke(.98,.98,2.4,24),1522499,11.5,1.35,5),we=y(new In(.25,.07,10,24),13191986,11.5,1.42,6.42),ne=new bt;ne.position.set(-8,0,-8),t.add(ne),y(new Ke(.11,.16,6,12),2437688,0,3,0,ne);const Le=y(new It(.32,12,8),16765850,0,6.1,0,ne),ue=y(new ms(2.8,5,16,1,!0),16761980,0,4.5,0,ne);ue.rotation.z=-.65,ue.visible=!1,ue.material=new qe({color:16761980,transparent:!0,opacity:.05,depthWrite:!1,side:xn,blending:qt,fog:!1});const Se=new gn(16758630,60,26,2);Se.position.set(0,5.5,0),Se.visible=!1,ne.add(Se);const Ne=new bt;Ne.position.set(-14,.6,0),t.add(Ne),y(new Re(5,.12,1.4),3818566,0,0,0,Ne),y(new Ke(.045,.045,1.5,8),10119736,-.8,.7,-.55,Ne),y(new Ke(.045,.045,1.5,8),10119736,.8,.7,.55,Ne);for(let se=0;se<5;se++)y(new Ke(.045,.045,1.35,8),10119736,-.9+se*.5,.65,-.55,Ne),y(new Ke(.045,.045,1.35,8),10119736,-.9+se*.5,.65,.55,Ne);y(new Re(2.4,1.2,1.2),1581350,5,.8,4);const je=y(new lt(1.8,.8),661533,5,1.42,4);{const se=document.createElement("canvas");se.width=512,se.height=224;const u=se.getContext("2d");u.fillStyle="#07161a",u.fillRect(0,0,512,224),u.strokeStyle="rgba(90,200,190,0.25)",u.lineWidth=1;for(let w=0;w<512;w+=32)u.beginPath(),u.moveTo(w,0),u.lineTo(w,224),u.stroke();for(let w=0;w<224;w+=28)u.beginPath(),u.moveTo(0,w),u.lineTo(512,w),u.stroke();u.strokeStyle="#7fe0cf",u.lineWidth=3,u.beginPath();for(let w=0;w<512;w+=4){const A=112+Math.sin(w*.05)*24+Math.sin(w*.13)*10;w===0?u.moveTo(w,A):u.lineTo(w,A)}u.stroke(),u.fillStyle="#a8e8dc",u.font="bold 20px monospace",u.fillText("BALLAST  L2  68%",22,34),u.fillText("TRIM     0.4",350,34),u.fillStyle="#ffb15c",u.fillText("STANDBY",22,204);const x=new pt(se);x.colorSpace=ht,je.material=new qe({map:x})}const Ze=y(new Ke(.07,.07,1.1,10),9845544,4.2,1.2,4);Ze.rotation.z=-.35;const dt=y(new Re(2.6,1.8,.12),2437430,6,1.4,-4),ye=y(new lt(2.3,1.55),13161684,6,1.42,-3.93);{const se=document.createElement("canvas");se.width=512,se.height=340;const u=se.getContext("2d");u.fillStyle="#d9d5c6",u.fillRect(0,0,512,340),u.fillStyle="#20282a",u.fillRect(0,0,512,54),u.fillStyle="#e6e1d2",u.font="bold 30px 'PingFang SC', sans-serif",u.textAlign="left",u.fillText("夜班配载公示",24,38),u.font="16px 'PingFang SC', sans-serif",u.fillStyle="#454b4a",u.fillText("浮坞 07 · 第三班 · 潮位 2.4m",24,84),u.strokeStyle="#8f918a",u.lineWidth=2;for(let w=0;w<6;w+=1){const A=118+w*34;u.beginPath(),u.moveTo(24,A),u.lineTo(488,A),u.stroke(),u.fillStyle="#3a4140",u.font="15px 'PingFang SC', sans-serif",u.fillText(["序号","舱室","压载","复核","用途","签字"][w],34,A-9)}u.fillStyle="rgba(176,58,42,0.85)",u.font="bold 26px 'PingFang SC', sans-serif",u.fillText("待 复 核",350,300),u.strokeStyle="rgba(176,58,42,0.8)",u.lineWidth=4,u.strokeRect(342,268,150,46);const x=new pt(se);x.colorSpace=ht,ye.material=new He({map:x,roughness:.82,metalness:.05,emissive:16756832,emissiveIntensity:0})}const Ee=new bt;t.add(Ee);const Oe=X_(t),Ue=document.createElement("canvas");Ue.width=Ue.height=512;const ke=Ue.getContext("2d");ke.fillStyle="#2b3b3f",ke.fillRect(0,0,512,512);for(let se=0;se<=512;se+=64)ke.strokeStyle="rgba(8,16,19,.55)",ke.lineWidth=3,ke.beginPath(),ke.moveTo(se,0),ke.lineTo(se,512),ke.stroke();for(let se=0;se<=512;se+=64)ke.strokeStyle="rgba(8,16,19,.45)",ke.lineWidth=2,ke.beginPath(),ke.moveTo(0,se),ke.lineTo(512,se),ke.stroke();for(let se=0;se<180;se+=1){const u=Math.random()*512,x=Math.random()*512;ke.fillStyle="rgba(18,26,28,.8)",ke.beginPath(),ke.arc(u,x,1.5,0,Math.PI*2),ke.fill()}for(let se=0;se<26;se+=1){const u=Math.random()*512,x=Math.random()*512,w=ke.createLinearGradient(u,x,u+4,x+70);w.addColorStop(0,"rgba(120,70,40,.28)"),w.addColorStop(1,"rgba(120,70,40,0)"),ke.fillStyle=w,ke.fillRect(u,x,4,70)}ke.fillStyle="rgba(190,150,70,.5)";for(let se=0;se<9;se+=1)ke.fillRect(20+se*28,470,14,26);const Xe=new pt(Ue);Xe.colorSpace=ht,Xe.wrapS=Xe.wrapT=Vn,Xe.repeat.set(3,2),Xe.anisotropy=4;const rt=new D(new lt(29.6,19.6),new He({map:Xe,roughness:.58,metalness:.28}));rt.rotation.x=-Math.PI/2,rt.position.y=1.008,Ee.add(rt);const yt=document.createElement("canvas");yt.width=512,yt.height=256;const et=yt.getContext("2d");et.clearRect(0,0,512,256),et.strokeStyle="rgba(30,40,42,.5)",et.lineWidth=4;for(let se=40;se<256;se+=52)et.beginPath(),et.moveTo(0,se),et.lineTo(512,se),et.stroke();et.fillStyle="rgba(228,236,238,.82)",et.font="bold 120px sans-serif",et.fillText("07",38,180),et.font='44px "Songti SC", serif',et.fillStyle="rgba(228,236,238,.7)",et.fillText("望海",250,150);const wt=new pt(yt);wt.colorSpace=ht;const j=new D(new lt(4.2,2.1),new qe({map:wt,transparent:!0,opacity:.9}));j.position.set(-1.5,.25,2.03),b.add(j);const Bt=new Qi(16759674,55,34,.55,.7,1.6);Bt.position.set(12,7.5,8),Bt.target.position.set(3,1,1),t.add(Bt,Bt.target);const ct=new Qi(10474464,38,30,.5,.8,1.5);ct.position.set(-9,9,-7),ct.target.position.set(-15,2,0),t.add(ct,ct.target);const ut=new He({color:5465450,roughness:.48,metalness:.55}),tt=new He({color:7162421,roughness:.72,metalness:.35}),Mt=new qe({color:1791840}),We=new He({color:793634,roughness:.12,metalness:.8,transparent:!0,opacity:.42}),I=(se,u,x,w)=>{const A=new D(new Re(x,.045,w),Mt);A.position.set(se,1.02,u),Ee.add(A)};I(0,-9.9,30,.14),I(0,9.9,30,.14),I(-14.9,0,.14,20),I(14.9,0,.14,20);for(let se=0;se<11;se+=1){const u=-13+se*2.6,x=new D(new Ke(.035,.045,1.05,6),ut);x.position.set(u,1.52,9.7),Ee.add(x)}for(const se of[1.35,1.95]){const u=new D(new Re(27.2,.05,.05),ut);u.position.set(0,se,9.7),Ee.add(u)}for(let se=0;se<6;se+=1){const u=-8+se*3.2,x=new D(new Ke(.035,.045,1.05,6),ut);x.position.set(14.7,1.52,u),Ee.add(x)}for(const se of[1.35,1.95]){const u=new D(new Re(.05,.05,17.2),ut);u.position.set(14.7,se,0),Ee.add(u)}for(let se=0;se<5;se+=1){const u=new D(new Ke(.16,.2,.5,10),tt);u.position.set(-12+se*6,1.25,9.1),Ee.add(u)}for(let se=0;se<4;se+=1){const u=new D(new In(.34,.12,8,16),new He({color:1777440,roughness:.9}));u.position.set(-15.1,.55,-6+se*4),u.rotation.y=Math.PI/2,Ee.add(u)}const T=[5126962,3033677,3489866];[[1.5,1.6,-6.2],[4.2,1.6,-6.2],[-2.4,1.6,6.4]].forEach((se,u)=>{const x=new D(new Re(2.4,1.2,1.2),new He({color:T[u],roughness:.8,metalness:.3}));x.position.set(...se),Ee.add(x)});const be=new bt;be.position.set(-5,1,6.5);for(const se of[-1.2,1.2]){const u=new D(new Re(.14,5,.14),ut);u.position.set(se,2.5,0),be.add(u)}const Ae=new D(new Re(3.2,.16,.16),ut);Ae.position.y=5,be.add(Ae);const Me=new Ke(.012,.012,3.2,4),Je=new D(Me,ut);Je.position.set(.6,3.4,0),be.add(Je),Ee.add(be);const X=new Cr(1.4,20);for(const[se,u,x]of[[7,1.5,1],[3.5,2.2,.7],[-7,4.5,.9],[10,-3,.6]]){const w=new D(X,We);w.rotation.x=-Math.PI/2,w.position.set(se,1.015,u),w.scale.setScalar(x),Ee.add(w)}const te=(se,u)=>new Ba([se,new U((se.x+u.x)/2,Math.min(se.y,u.y)-.8,(se.z+u.z)/2),u]);for(const[se,u]of[[new U(-12,3.35,8),new U(-11,1.8,1.4)],[new U(-12,3.35,-8),new U(-11,1.8,-1.4)]]){const x=new D(new So(te(se,u),16,.018,4,!1),ut);Ee.add(x)}const ae=new qe({color:16767392});for(let se=0;se<3;se+=1)for(const u of[-1.42,1.42]){const x=new D(new lt(.55,.22),ae);x.position.set(1.4+se*.55,3.1,u),u<0&&(x.rotation.y=Math.PI),b.add(x)}const fe=new D(new It(.09,8,6),new qe({color:16730682}));fe.position.set(-6.8,2.1,0),b.add(fe);const Ce=new D(new It(.09,8,6),new qe({color:6553498}));Ce.position.set(6.8,2.1,0),b.add(Ce),b.userData.hotspot="ship",Ne.userData.hotspot="bridge",z.userData.hotspot="tank",K.userData.hotspot="tank",$.userData.hotspot="tank",re.userData.hotspot="tank",we.userData.hotspot="tank",ne.userData.hotspot="lamp",Ze.userData.hotspot="abort",dt.userData.hotspot="lottery",ye.userData.hotspot="lottery";const Te=y(new It(260,40,24),728362,0,0,0),V=document.createElement("canvas");V.width=8,V.height=256;const oe=V.getContext("2d"),Ie=oe.createLinearGradient(0,0,0,256);Ie.addColorStop(0,"#04080f"),Ie.addColorStop(.42,"#081722"),Ie.addColorStop(.72,"#12303b"),Ie.addColorStop(1,"#2a4a51"),oe.fillStyle=Ie,oe.fillRect(0,0,8,256);const ge=new pt(V);ge.colorSpace=ht,Te.material=new qe({map:ge,side:_n,fog:!1});const Pe=new D(new It(2.6,20,14),new qe({color:13624298,fog:!1}));Pe.position.set(-62,58,-120),t.add(Pe);const H=new D(new It(5.2,20,14),new qe({color:7315376,transparent:!0,opacity:.12,fog:!1}));H.position.copy(Pe.position),t.add(H);const J=new Ut,Q=new Float32Array(90);for(let se=0;se<30;se+=1)Q[se*3]=(Math.random()-.5)*180,Q[se*3+1]=25+Math.random()*65,Q[se*3+2]=(Math.random()-.5)*140;J.setAttribute("position",new an(Q,3));const pe=new vr(J,new Us({color:14478591,size:.65,transparent:!0,opacity:.8}));t.add(pe);const F=document.createElement("canvas");F.width=F.height=64;const W=F.getContext("2d"),_e=W.createRadialGradient(32,32,0,32,32,32);_e.addColorStop(0,"rgba(150,190,200,.55)"),_e.addColorStop(1,"rgba(150,190,200,0)"),W.fillStyle=_e,W.fillRect(0,0,64,64);const Ve=new pt(F),nt=new Ut,it=new Float32Array(150);for(let se=0;se<50;se+=1)it[se*3]=(Math.random()-.5)*120,it[se*3+1]=Math.random()*7,it[se*3+2]=(Math.random()-.5)*90;nt.setAttribute("position",new an(it,3));const Vt=new vr(nt,new Us({map:Ve,size:16,transparent:!0,opacity:.09,depthWrite:!1,blending:qt,color:9418434}));t.add(Vt);const ln=new qe({color:16757852,transparent:!0,opacity:.025,depthWrite:!1,blending:qt}),Sn=new qe({color:6276820,transparent:!0,opacity:.02,depthWrite:!1,blending:qt});for(const[se,u]of[[-12,-8],[-12,8],[12,-8],[12,8]]){const x=new D(new lt(.4,13),ln);x.rotation.x=-Math.PI/2,x.position.set(se,-.55,u+(u>0?5:-5)),t.add(x)}for(const[se,u]of[[-8,11],[0,11],[8,11]]){const x=new D(new lt(.3,9),Sn);x.rotation.x=-Math.PI/2,x.position.set(se,-.55,u),t.add(x)}for(let se=0;se<8;se++)y(new Re(1.4+se*.18,.45,.7),16766363,-75+se*20,2+se%2*1.2,-95);function On(){const se=Math.max(.001,Math.min(1,c.tank));$.scale.y=se,re.scale.y=se,$.position.y=.15+1.2*se,re.position.y=.15+1.2*se;const u=d.get(9418945),x=d.get(16765850),w=d.get(9413544),A=d.get(13161684),C=d.get(9845544);u.emissive.set(5024200),u.emissiveIntensity=c.watch?1.8:.25,x.emissive.set(16758367),x.emissiveIntensity=c.lamp?2.5:.15,w.emissive.set(3766922),w.emissiveIntensity=c.bridge?1.6:.2,A.emissive.set(16747301),A.emissiveIntensity=c.lottery?2.2:.15,C.emissive.set(9249042),C.emissiveIntensity=c.abort?2.4:.15;const B={docked:-17,departing:-34,away:-70,returning:-30}[c.ship]??-17;b.userData.targetX=B,Ne.position.x=-14+c.bridge*2.2,Le.visible=c.lamp,ue.visible=!1,Se.visible=!!c.lamp,Se.intensity=c.lamp?5:0,Ze.rotation.z=c.abort?1.2:-.35,ye.material.emissive.set(16747301),ye.material.emissiveIntensity=c.lottery?.32:.05,p.forEach(ie=>ie.intensity=30);const q=new Qe(5930368);t.background.lerp(q,c.dawn),t.fog.color.lerp(q,c.dawn);const de=new Qe(728362);Te.material.color.lerp(de,c.dawn)}On();const hn=new R_,Tn=new ze,fn=W_(n,{overview:{pos:[7,4.3,15],look:[-10,2.4,0]},tank:{pos:[13.5,5.2,12],look:[9.5,1.7,5]},bridge:{pos:[11,4.4,11],look:[-6,1.2,0]},lamp:{pos:[-11,5.2,-13],look:[-8,3.2,-8]},ship:{pos:[-10,5.2,15],look:[-23,2.7,0]},console:{pos:[7.5,3.2,10.5],look:[3.6,1.3,3.2]}});function Qt(se,u=1.2){fn.focus(se,u)}function En(){Oe.playBoarding()}function ii(se){const u=h.get(se);if(!u)return;const x=u.userData.baseScale??1;u.userData.baseScale=x,u.userData.pulseStart=performance.now(),u.userData.pulseOriginal=x}function Yn(se){Object.assign(c,se||{}),On()}function Kn(se){let u=null;i.domElement.style.touchAction="none",i.domElement.addEventListener("pointerdown",x=>{u={x:x.clientX,y:x.clientY}}),i.domElement.addEventListener("pointerup",x=>{if(!u)return;const w=Math.hypot(x.clientX-u.x,x.clientY-u.y);if(u=null,w>6)return;const A=i.domElement.getBoundingClientRect();Tn.x=(x.clientX-A.left)/A.width*2-1,Tn.y=-((x.clientY-A.top)/A.height)*2+1,hn.setFromCamera(Tn,n);const C=hn.intersectObjects(t.children,!0);for(const B of C){let q=B.object;for(;q&&!(q.userData&&q.userData.hotspot);)q=q.parent;if(q){se(q.userData.hotspot);return}}})}function Xn(){n.aspect=s.clientWidth/s.clientHeight,n.updateProjectionMatrix(),i.setSize(s.clientWidth,s.clientHeight),i.setPixelRatio(Math.min(devicePixelRatio,window.__quality==="standard"||window.__quality===void 0&&matchMedia("(pointer: coarse)").matches?1:1.25)),r.setSize(s.clientWidth,s.clientHeight)}window.addEventListener("resize",Xn);function An(se){const u=performance.now()*.001;fn.update(se),Oe.update(se,u);const x=b.userData.targetX??-17;b.position.x+=(x-b.position.x)*Math.min(1,se*1.1),v.position.x=Math.sin(u*.12)*.25,pe.rotation.y+=se*.002,Vt.rotation.y+=se*.004,Vt.position.y=Math.sin(u*.12)*.25,R.rotation.y+=se*.45,$.material.color.lerp(new Qe(1791583),.02),re.material.color.lerp(new Qe(1791583),.02),r.render()}function $t(){r.dispose(),i.dispose(),i.domElement.parentNode&&i.domElement.parentNode.removeChild(i.domElement)}return v.receiveShadow=!0,t.traverse(se=>{se.isMesh&&se.material&&se.material.isMeshStandardMaterial&&(se.castShadow=!0,se.receiveShadow=!0)}),On(),{scene:t,camera:n,renderer:i,state:c,setState:Yn,applyState:On,focus:Qt,pulse:ii,onPick:Kn,playBoarding:En,update:An,resize:Xn,dispose:$t}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var ci=Uint8Array,hr=Uint16Array,j_=Int32Array,ip=new ci([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),sp=new ci([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Y_=new ci([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),rp=function(s,e){for(var t=new hr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new j_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},op=rp(ip,2),ap=op.b,K_=op.r;ap[28]=258,K_[258]=28;var Z_=rp(sp,0),J_=Z_.b,Xc=new hr(32768);for(var Yt=0;Yt<32768;++Yt){var us=(Yt&43690)>>1|(Yt&21845)<<1;us=(us&52428)>>2|(us&13107)<<2,us=(us&61680)>>4|(us&3855)<<4,Xc[Yt]=((us&65280)>>8|(us&255)<<8)>>1}var ho=(function(s,e,t){for(var n=s.length,i=0,r=new hr(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new hr(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new hr(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],d=e-s[i],h=o[s[i]-1]++<<d,f=h|(1<<d)-1;h<=f;++h)a[Xc[h]>>l]=c}else for(a=new hr(n),i=0;i<n;++i)s[i]&&(a[i]=Xc[o[s[i]-1]++]>>15-s[i]);return a}),Lo=new ci(288);for(var Yt=0;Yt<144;++Yt)Lo[Yt]=8;for(var Yt=144;Yt<256;++Yt)Lo[Yt]=9;for(var Yt=256;Yt<280;++Yt)Lo[Yt]=7;for(var Yt=280;Yt<288;++Yt)Lo[Yt]=8;var lp=new ci(32);for(var Yt=0;Yt<32;++Yt)lp[Yt]=5;var Q_=ho(Lo,9,1),$_=ho(lp,5,1),Vl=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},gi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Wl=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},ew=function(s){return(s+7)/8|0},tw=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new ci(s.subarray(e,t))},nw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],vi=function(s,e,t){var n=new Error(e||nw[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,vi),!t)throw n;return n},iw=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new ci(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new ci(i*3));var c=function(yt){var et=t.length;if(yt>et){var wt=new ci(Math.max(et*2,yt));wt.set(t),t=wt}},d=e.f||0,h=e.p||0,f=e.b||0,p=e.l,g=e.d,y=e.m,v=e.n,m=i*8;do{if(!p){d=gi(s,h,1);var b=gi(s,h+1,3);if(h+=3,b)if(b==1)p=Q_,g=$_,y=9,v=5;else if(b==2){var R=gi(s,h,31)+257,N=gi(s,h+10,15)+4,G=R+gi(s,h+5,31)+1;h+=14;for(var E=new ci(G),S=new ci(19),z=0;z<N;++z)S[Y_[z]]=gi(s,h+z*3,7);h+=N*3;for(var K=Vl(S),$=(1<<K)-1,re=ho(S,K,1),z=0;z<G;){var we=re[gi(s,h,$)];h+=we&15;var M=we>>4;if(M<16)E[z++]=M;else{var ne=0,Le=0;for(M==16?(Le=3+gi(s,h,3),h+=2,ne=E[z-1]):M==17?(Le=3+gi(s,h,7),h+=3):M==18&&(Le=11+gi(s,h,127),h+=7);Le--;)E[z++]=ne}}var ue=E.subarray(0,R),Se=E.subarray(R);y=Vl(ue),v=Vl(Se),p=ho(ue,y,1),g=ho(Se,v,1)}else vi(1);else{var M=ew(h)+4,_=s[M-4]|s[M-3]<<8,k=M+_;if(k>i){l&&vi(0);break}a&&c(f+_),t.set(s.subarray(M,k),f),e.b=f+=_,e.p=h=k*8,e.f=d;continue}if(h>m){l&&vi(0);break}}a&&c(f+131072);for(var Ne=(1<<y)-1,je=(1<<v)-1,Ze=h;;Ze=h){var ne=p[Wl(s,h)&Ne],dt=ne>>4;if(h+=ne&15,h>m){l&&vi(0);break}if(ne||vi(2),dt<256)t[f++]=dt;else if(dt==256){Ze=h,p=null;break}else{var ye=dt-254;if(dt>264){var z=dt-257,Ee=ip[z];ye=gi(s,h,(1<<Ee)-1)+ap[z],h+=Ee}var Oe=g[Wl(s,h)&je],Ue=Oe>>4;Oe||vi(3),h+=Oe&15;var Se=J_[Ue];if(Ue>3){var Ee=sp[Ue];Se+=Wl(s,h)&(1<<Ee)-1,h+=Ee}if(h>m){l&&vi(0);break}a&&c(f+131072);var ke=f+ye;if(f<Se){var Xe=r-Se,rt=Math.min(Se,ke);for(Xe+f<0&&vi(3);f<rt;++f)t[f]=n[Xe+f]}for(;f<ke;++f)t[f]=t[f-Se]}}e.l=p,e.p=Ze,e.b=f,e.f=d,p&&(d=1,e.m=y,e.d=g,e.n=v)}while(!d);return f!=t.length&&o?tw(t,0,f):t.subarray(0,f)},sw=new ci(0),rw=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&vi(6,"invalid zlib data"),(s[1]>>5&1)==1&&vi(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function ba(s,e){return iw(s.subarray(rw(s),-4),{i:2},e,e)}var ow=typeof TextDecoder<"u"&&new TextDecoder,aw=0;try{ow.decode(sw,{stream:!0}),aw=1}catch{}class lw extends d_{constructor(e){super(e),this.type=yn}parse(e){const E=Math.pow(2.7182818,2.2);function S(u,x){let w=0;for(let C=0;C<65536;++C)(C==0||u[C>>3]&1<<(C&7))&&(x[w++]=C);const A=w-1;for(;w<65536;)x[w++]=0;return A}function z(u){for(let x=0;x<16384;x++)u[x]={},u[x].len=0,u[x].lit=0,u[x].p=null}const K={l:0,c:0,lc:0};function $(u,x,w,A,C){for(;w<u;)x=x<<8|oe(A,C),w+=8;w-=u,K.l=x>>w&(1<<u)-1,K.c=x,K.lc=w}const re=new Array(59);function we(u){for(let w=0;w<=58;++w)re[w]=0;for(let w=0;w<65537;++w)re[u[w]]+=1;let x=0;for(let w=58;w>0;--w){const A=x+re[w]>>1;re[w]=x,x=A}for(let w=0;w<65537;++w){const A=u[w];A>0&&(u[w]=A|re[A]++<<6)}}function ne(u,x,w,A,C,B){const q=x;let de=0,ie=0;for(;A<=C;A++){if(q.value-x.value>w)return!1;$(6,de,ie,u,q);const he=K.l;if(de=K.c,ie=K.lc,B[A]=he,he==63){if(q.value-x.value>w)throw new Error("Something wrong with hufUnpackEncTable");$(8,de,ie,u,q);let le=K.l+6;if(de=K.c,ie=K.lc,A+le>C+1)throw new Error("Something wrong with hufUnpackEncTable");for(;le--;)B[A++]=0;A--}else if(he>=59){let le=he-59+2;if(A+le>C+1)throw new Error("Something wrong with hufUnpackEncTable");for(;le--;)B[A++]=0;A--}}we(B)}function Le(u){return u&63}function ue(u){return u>>6}function Se(u,x,w,A){for(;x<=w;x++){const C=ue(u[x]),B=Le(u[x]);if(C>>B)throw new Error("Invalid table entry");if(B>14){const q=A[C>>B-14];if(q.len)throw new Error("Invalid table entry");if(q.lit++,q.p){const de=q.p;q.p=new Array(q.lit);for(let ie=0;ie<q.lit-1;++ie)q.p[ie]=de[ie]}else q.p=new Array(1);q.p[q.lit-1]=x}else if(B){let q=0;for(let de=1<<14-B;de>0;de--){const ie=A[(C<<14-B)+q];if(ie.len||ie.p)throw new Error("Invalid table entry");ie.len=B,ie.lit=x,q++}}}return!0}const Ne={c:0,lc:0};function je(u,x,w,A){u=u<<8|oe(w,A),x+=8,Ne.c=u,Ne.lc=x}const Ze={c:0,lc:0};function dt(u,x,w,A,C,B,q,de,ie){if(u==x){A<8&&(je(w,A,C,B),w=Ne.c,A=Ne.lc),A-=8;let he=w>>A;if(he=new Uint8Array([he])[0],de.value+he>ie)return!1;const le=q[de.value-1];for(;he-- >0;)q[de.value++]=le}else if(de.value<ie)q[de.value++]=u;else return!1;Ze.c=w,Ze.lc=A}function ye(u){return u&65535}function Ee(u){const x=ye(u);return x>32767?x-65536:x}const Oe={a:0,b:0};function Ue(u,x){const w=Ee(u),C=Ee(x),B=w+(C&1)+(C>>1),q=B,de=B-C;Oe.a=q,Oe.b=de}function ke(u,x){const w=ye(u),A=ye(x),C=w-(A>>1)&65535,B=A+C-32768&65535;Oe.a=B,Oe.b=C}function Xe(u,x,w,A,C,B,q){const de=q<16384,ie=w>C?C:w;let he=1,le,ve;for(;he<=ie;)he<<=1;for(he>>=1,le=he,he>>=1;he>=1;){ve=0;const De=ve+B*(C-le),Fe=B*he,Y=B*le,Z=A*he,me=A*le;let xe,ot,$e,Xt;for(;ve<=De;ve+=Y){let Pt=ve;const ft=ve+A*(w-le);for(;Pt<=ft;Pt+=me){const Wt=Pt+Z,_t=Pt+Fe,Ot=_t+Z;de?(Ue(u[Pt+x],u[_t+x]),xe=Oe.a,$e=Oe.b,Ue(u[Wt+x],u[Ot+x]),ot=Oe.a,Xt=Oe.b,Ue(xe,ot),u[Pt+x]=Oe.a,u[Wt+x]=Oe.b,Ue($e,Xt),u[_t+x]=Oe.a,u[Ot+x]=Oe.b):(ke(u[Pt+x],u[_t+x]),xe=Oe.a,$e=Oe.b,ke(u[Wt+x],u[Ot+x]),ot=Oe.a,Xt=Oe.b,ke(xe,ot),u[Pt+x]=Oe.a,u[Wt+x]=Oe.b,ke($e,Xt),u[_t+x]=Oe.a,u[Ot+x]=Oe.b)}if(w&he){const Wt=Pt+Fe;de?Ue(u[Pt+x],u[Wt+x]):ke(u[Pt+x],u[Wt+x]),xe=Oe.a,u[Wt+x]=Oe.b,u[Pt+x]=xe}}if(C&he){let Pt=ve;const ft=ve+A*(w-le);for(;Pt<=ft;Pt+=me){const Wt=Pt+Z;de?Ue(u[Pt+x],u[Wt+x]):ke(u[Pt+x],u[Wt+x]),xe=Oe.a,u[Wt+x]=Oe.b,u[Pt+x]=xe}}le=he,he>>=1}return ve}function rt(u,x,w,A,C,B,q,de,ie){let he=0,le=0;const ve=q,De=Math.trunc(A.value+(C+7)/8);for(;A.value<De;)for(je(he,le,w,A),he=Ne.c,le=Ne.lc;le>=14;){const Y=he>>le-14&16383,Z=x[Y];if(Z.len)le-=Z.len,dt(Z.lit,B,he,le,w,A,de,ie,ve),he=Ze.c,le=Ze.lc;else{if(!Z.p)throw new Error("hufDecode issues");let me;for(me=0;me<Z.lit;me++){const xe=Le(u[Z.p[me]]);for(;le<xe&&A.value<De;)je(he,le,w,A),he=Ne.c,le=Ne.lc;if(le>=xe&&ue(u[Z.p[me]])==(he>>le-xe&(1<<xe)-1)){le-=xe,dt(Z.p[me],B,he,le,w,A,de,ie,ve),he=Ze.c,le=Ze.lc;break}}if(me==Z.lit)throw new Error("hufDecode issues")}}const Fe=8-C&7;for(he>>=Fe,le-=Fe;le>0;){const Y=x[he<<14-le&16383];if(Y.len)le-=Y.len,dt(Y.lit,B,he,le,w,A,de,ie,ve),he=Ze.c,le=Ze.lc;else throw new Error("hufDecode issues")}return!0}function yt(u,x,w,A,C,B){const q={value:0},de=w.value,ie=V(x,w),he=V(x,w);w.value+=4;const le=V(x,w);if(w.value+=4,ie<0||ie>=65537||he<0||he>=65537)throw new Error("Something wrong with HUF_ENCSIZE");const ve=new Array(65537),De=new Array(16384);z(De);const Fe=A-(w.value-de);if(ne(u,w,Fe,ie,he,ve),le>8*(A-(w.value-de)))throw new Error("Something wrong with hufUncompress");Se(ve,ie,he,De),rt(ve,De,u,w,le,he,B,C,q)}function et(u,x,w){for(let A=0;A<w;++A)x[A]=u[x[A]]}function wt(u){for(let x=1;x<u.length;x++){const w=u[x-1]+u[x]-128;u[x]=w}}function j(u,x){let w=0,A=Math.floor((u.length+1)/2),C=0;const B=u.length-1;for(;!(C>B||(x[C++]=u[w++],C>B));)x[C++]=u[A++]}function Bt(u){let x=u.byteLength;const w=new Array;let A=0;const C=new DataView(u);for(;x>0;){const B=C.getInt8(A++);if(B<0){const q=-B;x-=q+1;for(let de=0;de<q;de++)w.push(C.getUint8(A++))}else{const q=B;x-=2;const de=C.getUint8(A++);for(let ie=0;ie<q+1;ie++)w.push(de)}}return w}function ct(u,x,w,A,C,B){let q=new DataView(B.buffer);const de=w[u.idx[0]].width,ie=w[u.idx[0]].height,he=3,le=Math.floor(de/8),ve=Math.ceil(de/8),De=Math.ceil(ie/8),Fe=de-(ve-1)*8,Y=ie-(De-1)*8,Z={value:0},me=new Array(he),xe=new Array(he),ot=new Array(he),$e=new Array(he),Xt=new Array(he);for(let ft=0;ft<he;++ft)Xt[ft]=x[u.idx[ft]],me[ft]=ft<1?0:me[ft-1]+ve*De,xe[ft]=new Float32Array(64),ot[ft]=new Uint16Array(64),$e[ft]=new Uint16Array(ve*64);for(let ft=0;ft<De;++ft){let Wt=8;ft==De-1&&(Wt=Y);let _t=8;for(let Rt=0;Rt<ve;++Rt){Rt==ve-1&&(_t=Fe);for(let St=0;St<he;++St)ot[St].fill(0),ot[St][0]=C[me[St]++],ut(Z,A,ot[St]),tt(ot[St],xe[St]),Mt(xe[St]);We(xe);for(let St=0;St<he;++St)I(xe[St],$e[St],Rt*64)}let Ot=0;for(let Rt=0;Rt<he;++Rt){const St=w[u.idx[Rt]].type;for(let nn=8*ft;nn<8*ft+Wt;++nn){Ot=Xt[Rt][nn];for(let Cn=0;Cn<le;++Cn){const qn=Cn*64+(nn&7)*8;q.setUint16(Ot+0*St,$e[Rt][qn+0],!0),q.setUint16(Ot+2*St,$e[Rt][qn+1],!0),q.setUint16(Ot+4*St,$e[Rt][qn+2],!0),q.setUint16(Ot+6*St,$e[Rt][qn+3],!0),q.setUint16(Ot+8*St,$e[Rt][qn+4],!0),q.setUint16(Ot+10*St,$e[Rt][qn+5],!0),q.setUint16(Ot+12*St,$e[Rt][qn+6],!0),q.setUint16(Ot+14*St,$e[Rt][qn+7],!0),Ot+=16*St}}if(le!=ve)for(let nn=8*ft;nn<8*ft+Wt;++nn){const Cn=Xt[Rt][nn]+8*le*2*St,qn=le*64+(nn&7)*8;for(let Ni=0;Ni<_t;++Ni)q.setUint16(Cn+Ni*2*St,$e[Rt][qn+Ni],!0)}}}const Pt=new Uint16Array(de);q=new DataView(B.buffer);for(let ft=0;ft<he;++ft){w[u.idx[ft]].decoded=!0;const Wt=w[u.idx[ft]].type;if(w[ft].type==2)for(let _t=0;_t<ie;++_t){const Ot=Xt[ft][_t];for(let Rt=0;Rt<de;++Rt)Pt[Rt]=q.getUint16(Ot+Rt*2*Wt,!0);for(let Rt=0;Rt<de;++Rt)q.setFloat32(Ot+Rt*2*Wt,J(Pt[Rt]),!0)}}}function ut(u,x,w){let A,C=1;for(;C<64;)A=x[u.value],A==65280?C=64:A>>8==255?C+=A&255:(w[C]=A,C++),u.value++}function tt(u,x){x[0]=J(u[0]),x[1]=J(u[1]),x[2]=J(u[5]),x[3]=J(u[6]),x[4]=J(u[14]),x[5]=J(u[15]),x[6]=J(u[27]),x[7]=J(u[28]),x[8]=J(u[2]),x[9]=J(u[4]),x[10]=J(u[7]),x[11]=J(u[13]),x[12]=J(u[16]),x[13]=J(u[26]),x[14]=J(u[29]),x[15]=J(u[42]),x[16]=J(u[3]),x[17]=J(u[8]),x[18]=J(u[12]),x[19]=J(u[17]),x[20]=J(u[25]),x[21]=J(u[30]),x[22]=J(u[41]),x[23]=J(u[43]),x[24]=J(u[9]),x[25]=J(u[11]),x[26]=J(u[18]),x[27]=J(u[24]),x[28]=J(u[31]),x[29]=J(u[40]),x[30]=J(u[44]),x[31]=J(u[53]),x[32]=J(u[10]),x[33]=J(u[19]),x[34]=J(u[23]),x[35]=J(u[32]),x[36]=J(u[39]),x[37]=J(u[45]),x[38]=J(u[52]),x[39]=J(u[54]),x[40]=J(u[20]),x[41]=J(u[22]),x[42]=J(u[33]),x[43]=J(u[38]),x[44]=J(u[46]),x[45]=J(u[51]),x[46]=J(u[55]),x[47]=J(u[60]),x[48]=J(u[21]),x[49]=J(u[34]),x[50]=J(u[37]),x[51]=J(u[47]),x[52]=J(u[50]),x[53]=J(u[56]),x[54]=J(u[59]),x[55]=J(u[61]),x[56]=J(u[35]),x[57]=J(u[36]),x[58]=J(u[48]),x[59]=J(u[49]),x[60]=J(u[57]),x[61]=J(u[58]),x[62]=J(u[62]),x[63]=J(u[63])}function Mt(u){const x=.5*Math.cos(.7853975),w=.5*Math.cos(3.14159/16),A=.5*Math.cos(3.14159/8),C=.5*Math.cos(3*3.14159/16),B=.5*Math.cos(5*3.14159/16),q=.5*Math.cos(3*3.14159/8),de=.5*Math.cos(7*3.14159/16),ie=new Array(4),he=new Array(4),le=new Array(4),ve=new Array(4);for(let De=0;De<8;++De){const Fe=De*8;ie[0]=A*u[Fe+2],ie[1]=q*u[Fe+2],ie[2]=A*u[Fe+6],ie[3]=q*u[Fe+6],he[0]=w*u[Fe+1]+C*u[Fe+3]+B*u[Fe+5]+de*u[Fe+7],he[1]=C*u[Fe+1]-de*u[Fe+3]-w*u[Fe+5]-B*u[Fe+7],he[2]=B*u[Fe+1]-w*u[Fe+3]+de*u[Fe+5]+C*u[Fe+7],he[3]=de*u[Fe+1]-B*u[Fe+3]+C*u[Fe+5]-w*u[Fe+7],le[0]=x*(u[Fe+0]+u[Fe+4]),le[3]=x*(u[Fe+0]-u[Fe+4]),le[1]=ie[0]+ie[3],le[2]=ie[1]-ie[2],ve[0]=le[0]+le[1],ve[1]=le[3]+le[2],ve[2]=le[3]-le[2],ve[3]=le[0]-le[1],u[Fe+0]=ve[0]+he[0],u[Fe+1]=ve[1]+he[1],u[Fe+2]=ve[2]+he[2],u[Fe+3]=ve[3]+he[3],u[Fe+4]=ve[3]-he[3],u[Fe+5]=ve[2]-he[2],u[Fe+6]=ve[1]-he[1],u[Fe+7]=ve[0]-he[0]}for(let De=0;De<8;++De)ie[0]=A*u[16+De],ie[1]=q*u[16+De],ie[2]=A*u[48+De],ie[3]=q*u[48+De],he[0]=w*u[8+De]+C*u[24+De]+B*u[40+De]+de*u[56+De],he[1]=C*u[8+De]-de*u[24+De]-w*u[40+De]-B*u[56+De],he[2]=B*u[8+De]-w*u[24+De]+de*u[40+De]+C*u[56+De],he[3]=de*u[8+De]-B*u[24+De]+C*u[40+De]-w*u[56+De],le[0]=x*(u[De]+u[32+De]),le[3]=x*(u[De]-u[32+De]),le[1]=ie[0]+ie[3],le[2]=ie[1]-ie[2],ve[0]=le[0]+le[1],ve[1]=le[3]+le[2],ve[2]=le[3]-le[2],ve[3]=le[0]-le[1],u[0+De]=ve[0]+he[0],u[8+De]=ve[1]+he[1],u[16+De]=ve[2]+he[2],u[24+De]=ve[3]+he[3],u[32+De]=ve[3]-he[3],u[40+De]=ve[2]-he[2],u[48+De]=ve[1]-he[1],u[56+De]=ve[0]-he[0]}function We(u){for(let x=0;x<64;++x){const w=u[0][x],A=u[1][x],C=u[2][x];u[0][x]=w+1.5747*C,u[1][x]=w-.1873*A-.4682*C,u[2][x]=w+1.8556*A}}function I(u,x,w){for(let A=0;A<64;++A)x[w+A]=Ld.toHalfFloat(T(u[A]))}function T(u){return u<=1?Math.sign(u)*Math.pow(Math.abs(u),2.2):Math.sign(u)*Math.pow(E,Math.abs(u)-1)}function ee(u){return new DataView(u.array.buffer,u.offset.value,u.size)}function be(u){const x=u.viewer.buffer.slice(u.offset.value,u.offset.value+u.size),w=new Uint8Array(Bt(x)),A=new Uint8Array(w.length);return wt(w),j(w,A),new DataView(A.buffer)}function Ae(u){const x=u.array.slice(u.offset.value,u.offset.value+u.size),w=ba(x),A=new Uint8Array(w.length);return wt(w),j(w,A),new DataView(A.buffer)}function Me(u){const x=u.viewer,w={value:u.offset.value},A=new Uint16Array(u.columns*u.lines*(u.inputChannels.length*u.type)),C=new Uint8Array(8192);let B=0;const q=new Array(u.inputChannels.length);for(let Y=0,Z=u.inputChannels.length;Y<Z;Y++)q[Y]={},q[Y].start=B,q[Y].end=q[Y].start,q[Y].nx=u.columns,q[Y].ny=u.lines,q[Y].size=u.type,B+=q[Y].nx*q[Y].ny*q[Y].size;const de=Q(x,w),ie=Q(x,w);if(ie>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(de<=ie)for(let Y=0;Y<ie-de+1;Y++)C[Y+de]=Ie(x,w);const he=new Uint16Array(65536),le=S(C,he),ve=V(x,w);yt(u.array,x,w,ve,A,B);for(let Y=0;Y<u.inputChannels.length;++Y){const Z=q[Y];for(let me=0;me<q[Y].size;++me)Xe(A,Z.start+me,Z.nx,Z.size,Z.ny,Z.nx*Z.size,le)}et(he,A,B);let De=0;const Fe=new Uint8Array(A.buffer.byteLength);for(let Y=0;Y<u.lines;Y++)for(let Z=0;Z<u.inputChannels.length;Z++){const me=q[Z],xe=me.nx*me.size,ot=new Uint8Array(A.buffer,me.end*2,xe*2);Fe.set(ot,De),De+=xe*2,me.end+=xe}return new DataView(Fe.buffer)}function Je(u){const x=u.array.slice(u.offset.value,u.offset.value+u.size),w=ba(x),A=u.inputChannels.length*u.lines*u.columns*u.totalBytes,C=new ArrayBuffer(A),B=new DataView(C);let q=0,de=0;const ie=new Array(4);for(let he=0;he<u.lines;he++)for(let le=0;le<u.inputChannels.length;le++){let ve=0;switch(u.inputChannels[le].pixelType){case 1:ie[0]=q,ie[1]=ie[0]+u.columns,q=ie[1]+u.columns;for(let Fe=0;Fe<u.columns;++Fe){const Y=w[ie[0]++]<<8|w[ie[1]++];ve+=Y,B.setUint16(de,ve,!0),de+=2}break;case 2:ie[0]=q,ie[1]=ie[0]+u.columns,ie[2]=ie[1]+u.columns,q=ie[2]+u.columns;for(let Fe=0;Fe<u.columns;++Fe){const Y=w[ie[0]++]<<24|w[ie[1]++]<<16|w[ie[2]++]<<8;ve+=Y,B.setUint32(de,ve,!0),de+=4}break}}return B}function X(u){const x=u.viewer,w={value:u.offset.value},A=new Uint8Array(u.columns*u.lines*(u.inputChannels.length*u.type*2)),C={version:ge(x,w),unknownUncompressedSize:ge(x,w),unknownCompressedSize:ge(x,w),acCompressedSize:ge(x,w),dcCompressedSize:ge(x,w),rleCompressedSize:ge(x,w),rleUncompressedSize:ge(x,w),rleRawSize:ge(x,w),totalAcUncompressedCount:ge(x,w),totalDcUncompressedCount:ge(x,w),acCompression:ge(x,w)};if(C.version<2)throw new Error("EXRLoader.parse: "+$t.compression+" version "+C.version+" is unsupported");const B=new Array;let q=Q(x,w)-2;for(;q>0;){const Z=te(x.buffer,w),me=Ie(x,w),xe=me>>2&3,ot=(me>>4)-1,$e=new Int8Array([ot])[0],Xt=Ie(x,w);B.push({name:Z,index:$e,type:Xt,compression:xe}),q-=Z.length+3}const de=$t.channels,ie=new Array(u.inputChannels.length);for(let Z=0;Z<u.inputChannels.length;++Z){const me=ie[Z]={},xe=de[Z];me.name=xe.name,me.compression=0,me.decoded=!1,me.type=xe.pixelType,me.pLinear=xe.pLinear,me.width=u.columns,me.height=u.lines}const he={idx:new Array(3)};for(let Z=0;Z<u.inputChannels.length;++Z){const me=ie[Z];for(let xe=0;xe<B.length;++xe){const ot=B[xe];me.name==ot.name&&(me.compression=ot.compression,ot.index>=0&&(he.idx[ot.index]=Z),me.offset=Z)}}let le,ve,De;if(C.acCompressedSize>0)switch(C.acCompression){case 0:le=new Uint16Array(C.totalAcUncompressedCount),yt(u.array,x,w,C.acCompressedSize,le,C.totalAcUncompressedCount);break;case 1:const Z=u.array.slice(w.value,w.value+C.totalAcUncompressedCount),me=ba(Z);le=new Uint16Array(me.buffer),w.value+=C.totalAcUncompressedCount;break}if(C.dcCompressedSize>0){const Z={array:u.array,offset:w,size:C.dcCompressedSize};ve=new Uint16Array(Ae(Z).buffer),w.value+=C.dcCompressedSize}if(C.rleRawSize>0){const Z=u.array.slice(w.value,w.value+C.rleCompressedSize),me=ba(Z);De=Bt(me.buffer),w.value+=C.rleCompressedSize}let Fe=0;const Y=new Array(ie.length);for(let Z=0;Z<Y.length;++Z)Y[Z]=new Array;for(let Z=0;Z<u.lines;++Z)for(let me=0;me<ie.length;++me)Y[me].push(Fe),Fe+=ie[me].width*u.type*2;ct(he,Y,ie,le,ve,A);for(let Z=0;Z<ie.length;++Z){const me=ie[Z];if(!me.decoded)switch(me.compression){case 2:let xe=0,ot=0;for(let $e=0;$e<u.lines;++$e){let Xt=Y[Z][xe];for(let Pt=0;Pt<me.width;++Pt){for(let ft=0;ft<2*me.type;++ft)A[Xt++]=De[ot+ft*me.width*me.height];ot++}xe++}break;case 1:default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(A.buffer)}function te(u,x){const w=new Uint8Array(u);let A=0;for(;w[x.value+A]!=0;)A+=1;const C=new TextDecoder().decode(w.slice(x.value,x.value+A));return x.value=x.value+A+1,C}function ae(u,x,w){const A=new TextDecoder().decode(new Uint8Array(u).slice(x.value,x.value+w));return x.value=x.value+w,A}function fe(u,x){const w=Te(u,x),A=V(u,x);return[w,A]}function Ce(u,x){const w=V(u,x),A=V(u,x);return[w,A]}function Te(u,x){const w=u.getInt32(x.value,!0);return x.value=x.value+4,w}function V(u,x){const w=u.getUint32(x.value,!0);return x.value=x.value+4,w}function oe(u,x){const w=u[x.value];return x.value=x.value+1,w}function Ie(u,x){const w=u.getUint8(x.value);return x.value=x.value+1,w}const ge=function(u,x){let w;return"getBigInt64"in DataView.prototype?w=Number(u.getBigInt64(x.value,!0)):w=u.getUint32(x.value+4,!0)+Number(u.getUint32(x.value,!0)<<32),x.value+=8,w};function Pe(u,x){const w=u.getFloat32(x.value,!0);return x.value+=4,w}function H(u,x){return Ld.toHalfFloat(Pe(u,x))}function J(u){const x=(u&31744)>>10,w=u&1023;return(u>>15?-1:1)*(x?x===31?w?NaN:1/0:Math.pow(2,x-15)*(1+w/1024):6103515625e-14*(w/1024))}function Q(u,x){const w=u.getUint16(x.value,!0);return x.value+=2,w}function pe(u,x){return J(Q(u,x))}function F(u,x,w,A){const C=w.value,B=[];for(;w.value<C+A-1;){const q=te(x,w),de=Te(u,w),ie=Ie(u,w);w.value+=3;const he=Te(u,w),le=Te(u,w);B.push({name:q,pixelType:de,pLinear:ie,xSampling:he,ySampling:le})}return w.value+=1,B}function W(u,x){const w=Pe(u,x),A=Pe(u,x),C=Pe(u,x),B=Pe(u,x),q=Pe(u,x),de=Pe(u,x),ie=Pe(u,x),he=Pe(u,x);return{redX:w,redY:A,greenX:C,greenY:B,blueX:q,blueY:de,whiteX:ie,whiteY:he}}function _e(u,x){const w=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],A=Ie(u,x);return w[A]}function Ve(u,x){const w=Te(u,x),A=Te(u,x),C=Te(u,x),B=Te(u,x);return{xMin:w,yMin:A,xMax:C,yMax:B}}function nt(u,x){const w=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],A=Ie(u,x);return w[A]}function it(u,x){const w=["ENVMAP_LATLONG","ENVMAP_CUBE"],A=Ie(u,x);return w[A]}function Vt(u,x){const w=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],A=["ROUND_DOWN","ROUND_UP"],C=V(u,x),B=V(u,x),q=Ie(u,x);return{xSize:C,ySize:B,levelMode:w[q&15],roundingMode:A[q>>4]}}function ln(u,x){const w=Pe(u,x),A=Pe(u,x);return[w,A]}function Sn(u,x){const w=Pe(u,x),A=Pe(u,x),C=Pe(u,x);return[w,A,C]}function On(u,x,w,A,C){if(A==="string"||A==="stringvector"||A==="iccProfile")return ae(x,w,C);if(A==="chlist")return F(u,x,w,C);if(A==="chromaticities")return W(u,w);if(A==="compression")return _e(u,w);if(A==="box2i")return Ve(u,w);if(A==="envmap")return it(u,w);if(A==="tiledesc")return Vt(u,w);if(A==="lineOrder")return nt(u,w);if(A==="float")return Pe(u,w);if(A==="v2f")return ln(u,w);if(A==="v3f")return Sn(u,w);if(A==="int")return Te(u,w);if(A==="rational")return fe(u,w);if(A==="timecode")return Ce(u,w);if(A==="preview")return w.value+=C,"skipped";w.value+=C}function hn(u,x){const w=Math.log2(u);return x=="ROUND_DOWN"?Math.floor(w):Math.ceil(w)}function Tn(u,x,w){let A=0;switch(u.levelMode){case"ONE_LEVEL":A=1;break;case"MIPMAP_LEVELS":A=hn(Math.max(x,w),u.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return A}function fn(u,x,w,A){const C=new Array(u);for(let B=0;B<u;B++){const q=1<<B;let de=x/q|0;A=="ROUND_UP"&&de*q<x&&(de+=1);const ie=Math.max(de,1);C[B]=(ie+w-1)/w|0}return C}function Qt(){const u=this,x=u.offset,w={value:0};for(let A=0;A<u.tileCount;A++){const C=Te(u.viewer,x),B=Te(u.viewer,x);x.value+=8,u.size=V(u.viewer,x);const q=C*u.blockWidth,de=B*u.blockHeight;u.columns=q+u.blockWidth>u.width?u.width-q:u.blockWidth,u.lines=de+u.blockHeight>u.height?u.height-de:u.blockHeight;const ie=u.columns*u.totalBytes,le=u.size<u.lines*ie?u.uncompress(u):ee(u);x.value+=u.size;for(let ve=0;ve<u.lines;ve++){const De=ve*u.columns*u.totalBytes;for(let Fe=0;Fe<u.inputChannels.length;Fe++){const Y=$t.channels[Fe].name,Z=u.channelByteOffsets[Y]*u.columns,me=u.decodeChannels[Y];if(me===void 0)continue;w.value=De+Z;const xe=(u.height-(1+de+ve))*u.outLineWidth;for(let ot=0;ot<u.columns;ot++){const $e=xe+(ot+q)*u.outputChannels+me;u.byteArray[$e]=u.getter(le,w)}}}}}function En(){const u=this,x=u.offset,w={value:0};for(let A=0;A<u.height/u.blockHeight;A++){const C=Te(u.viewer,x)-$t.dataWindow.yMin;u.size=V(u.viewer,x),u.lines=C+u.blockHeight>u.height?u.height-C:u.blockHeight;const B=u.columns*u.totalBytes,de=u.size<u.lines*B?u.uncompress(u):ee(u);x.value+=u.size;for(let ie=0;ie<u.blockHeight;ie++){const he=A*u.blockHeight,le=ie+u.scanOrder(he);if(le>=u.height)continue;const ve=ie*B,De=(u.height-1-le)*u.outLineWidth;for(let Fe=0;Fe<u.inputChannels.length;Fe++){const Y=$t.channels[Fe].name,Z=u.channelByteOffsets[Y]*u.columns,me=u.decodeChannels[Y];if(me!==void 0){w.value=ve+Z;for(let xe=0;xe<u.columns;xe++){const ot=De+xe*u.outputChannels+me;u.byteArray[ot]=u.getter(de,w)}}}}}}function ii(u,x,w){const A={};if(u.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");A.version=u.getUint8(4);const C=u.getUint8(5);A.spec={singleTile:!!(C&2),longName:!!(C&4),deepFormat:!!(C&8),multiPart:!!(C&16)},w.value=8;let B=!0;for(;B;){const q=te(x,w);if(q==0)B=!1;else{const de=te(x,w),ie=V(u,w),he=On(u,x,w,de,ie);he===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${de}'.`):A[q]=he}}if((C&-7)!=0)throw console.error("THREE.EXRHeader:",A),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return A}function Yn(u,x,w,A,C){const B={size:0,viewer:x,array:w,offset:A,width:u.dataWindow.xMax-u.dataWindow.xMin+1,height:u.dataWindow.yMax-u.dataWindow.yMin+1,inputChannels:u.channels,channelByteOffsets:{},scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Mn};switch(u.compression){case"NO_COMPRESSION":B.blockHeight=1,B.uncompress=ee;break;case"RLE_COMPRESSION":B.blockHeight=1,B.uncompress=be;break;case"ZIPS_COMPRESSION":B.blockHeight=1,B.uncompress=Ae;break;case"ZIP_COMPRESSION":B.blockHeight=16,B.uncompress=Ae;break;case"PIZ_COMPRESSION":B.blockHeight=32,B.uncompress=Me;break;case"PXR24_COMPRESSION":B.blockHeight=16,B.uncompress=Je;break;case"DWAA_COMPRESSION":B.blockHeight=32,B.uncompress=X;break;case"DWAB_COMPRESSION":B.blockHeight=256,B.uncompress=X;break;default:throw new Error("EXRLoader.parse: "+u.compression+" is unsupported")}const q={};for(const le of u.channels)switch(le.name){case"Y":case"R":case"G":case"B":case"A":q[le.name]=!0,B.type=le.pixelType}let de=!1;if(q.R&&q.G&&q.B)de=!q.A,B.outputChannels=4,B.decodeChannels={R:0,G:1,B:2,A:3};else if(q.Y)B.outputChannels=1,B.decodeChannels={Y:0};else throw new Error("EXRLoader.parse: file contains unsupported data channels.");if(B.type==1)switch(C){case Hn:B.getter=pe;break;case yn:B.getter=Q;break}else if(B.type==2)switch(C){case Hn:B.getter=Pe;break;case yn:B.getter=H}else throw new Error("EXRLoader.parse: unsupported pixelType "+B.type+" for "+u.compression+".");B.columns=B.width;const ie=B.width*B.height*B.outputChannels;switch(C){case Hn:B.byteArray=new Float32Array(ie),de&&B.byteArray.fill(1,0,ie);break;case yn:B.byteArray=new Uint16Array(ie),de&&B.byteArray.fill(15360,0,ie);break;default:console.error("THREE.EXRLoader: unsupported type: ",C);break}let he=0;for(const le of u.channels)B.decodeChannels[le.name]!==void 0&&(B.channelByteOffsets[le.name]=he),he+=le.pixelType*2;if(B.totalBytes=he,B.outLineWidth=B.width*B.outputChannels,u.lineOrder==="INCREASING_Y"?B.scanOrder=le=>le:B.scanOrder=le=>B.height-1-le,B.outputChannels==4?(B.format=ni,B.colorSpace=Mn):(B.format=Ao,B.colorSpace=ji),u.spec.singleTile){B.blockHeight=u.tiles.ySize,B.blockWidth=u.tiles.xSize;const le=Tn(u.tiles,B.width,B.height),ve=fn(le,B.width,u.tiles.xSize,u.tiles.roundingMode),De=fn(le,B.height,u.tiles.ySize,u.tiles.roundingMode);B.tileCount=ve[0]*De[0];for(let Fe=0;Fe<le;Fe++)for(let Y=0;Y<De[Fe];Y++)for(let Z=0;Z<ve[Fe];Z++)ge(x,A);B.decode=Qt.bind(B)}else{B.blockWidth=B.width;const le=Math.ceil(B.height/B.blockHeight);for(let ve=0;ve<le;ve++)ge(x,A);B.decode=En.bind(B)}return B}const Kn={value:0},Xn=new DataView(e),An=new Uint8Array(e),$t=ii(Xn,e,Kn),se=Yn($t,Xn,An,Kn,this.type);return se.decode(),{header:$t,width:se.width,height:se.height,data:se.byteArray,format:se.format,colorSpace:se.colorSpace,type:this.type}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){o.colorSpace=a.colorSpace,o.minFilter=cn,o.magFilter=cn,o.generateMipmaps=!1,o.flipY=!1,t&&t(o,a)}return super.load(e,r,n,i)}}const eo=new U;function oi(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;eo.copy(e),eo[n]=0,eo.normalize();const c=.5*o/(o+a),d=1-eo.angleTo(s)/l;return Math.sign(eo[t])===1?d*c:a/(o+a)+c+c*(1-d)}class cw extends Re{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,g=new U,y=.5/i;for(let v=0,m=0;v<d.length;v+=3,m+=2)switch(a.fromArray(d,v),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),d[v+0]=c.x*Math.sign(a.x)+l.x*r,d[v+1]=c.y*Math.sign(a.y)+l.y*r,d[v+2]=c.z*Math.sign(a.z)+l.z*r,h[v+0]=l.x,h[v+1]=l.y,h[v+2]=l.z,Math.floor(v/p)){case 0:g.set(1,0,0),f[m+0]=oi(g,l,"z","y",r,n),f[m+1]=1-oi(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[m+0]=1-oi(g,l,"z","y",r,n),f[m+1]=1-oi(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[m+0]=1-oi(g,l,"x","z",r,e),f[m+1]=oi(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[m+0]=1-oi(g,l,"x","z",r,e),f[m+1]=1-oi(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[m+0]=1-oi(g,l,"x","y",r,e),f[m+1]=1-oi(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[m+0]=oi(g,l,"x","y",r,e),f[m+1]=1-oi(g,l,"y","x",r,t);break}}}const vt=(s,e,t,n,i,r,o,a)=>{const l=new D(new Re(s,e,t),n);return l.position.set(i,r,o),a.add(l),l},Xl=(s,e,t,n,i,r,o,a,l=.08)=>{const c=new D(new cw(s,e,t,2,l),n);return c.position.set(i,r,o),a.add(c),c},Jt=(s,e,t,n,i,r,o,a,l=14)=>{const c=new D(new Ke(s,e,t,l),n);return c.position.set(i,r,o),a.add(c),c};function uw(){const s=document.createElement("canvas");s.width=512,s.height=128;const e=s.getContext("2d");e.fillStyle="#e8eef0",e.font="bold 58px 'PingFang SC', sans-serif",e.textAlign="center",e.fillText("望 海",190,84),e.font="bold 58px sans-serif",e.fillText("07",390,84);const t=new pt(s);return t.colorSpace=ht,t}function Ih(s,e){let t=null;s.traverse(F=>{F.isGroup&&F.position.x<-10&&F.position.x>-24&&F.position.y<4&&F.children.length>6&&(!t||F.children.length>t.children.length)&&(t=F)}),t&&(t.visible=!1);const n=new bt;n.position.set(-23.5,1.2,0),s.add(n);const i=e.steel,r=e.rust,o=e.dark,a=new He({color:12833493,roughness:.46,metalness:.42,map:e.steelMap,normalMap:e.steelNormal,roughnessMap:e.steelRough}),l=new He({color:1583405,emissive:16766362,emissiveIntensity:.5,roughness:.2,metalness:.4}),c=new He({color:8885914,roughness:.6,metalness:.5,map:e.deckMap,normalMap:e.deckNormal,roughnessMap:e.deckRough}),d=document.createElement("canvas");d.width=1024,d.height=512;const h=d.getContext("2d"),f=h.createLinearGradient(0,0,0,512);f.addColorStop(0,"#c6d4d6"),f.addColorStop(.55,"#b7c6c9"),f.addColorStop(.82,"#8d9da1"),f.addColorStop(1,"#6f7d80"),h.fillStyle=f,h.fillRect(0,0,1024,512),h.strokeStyle="rgba(50,64,68,0.28)",h.lineWidth=2;for(let F=40;F<512;F+=66)h.beginPath(),h.moveTo(0,F),h.lineTo(1024,F),h.stroke();for(let F=0;F<1024;F+=128)h.beginPath(),h.moveTo(F,0),h.lineTo(F,512),h.stroke();h.fillStyle="rgba(38,50,54,0.35)";for(let F=42;F<512;F+=66)for(let W=8;W<1024;W+=22)h.fillRect(W,F-3,2,2);for(let F=0;F<26;F+=1){const W=Math.random()*1024,_e=20+Math.random()*300,Ve=3+Math.random()*10,nt=80+Math.random()*170,it=h.createLinearGradient(0,_e,0,_e+nt);it.addColorStop(0,`rgba(98,62,42,${.18+Math.random()*.3})`),it.addColorStop(.7,"rgba(82,52,36,0.12)"),it.addColorStop(1,"rgba(70,45,32,0)"),h.fillStyle=it,h.fillRect(W,_e,Ve,nt)}for(let F=0;F<20;F+=1)h.fillStyle=`rgba(60,72,74,${.08+Math.random()*.15})`,h.fillRect(Math.random()*1024,Math.random()*512,8+Math.random()*30,3+Math.random()*12);const p=new pt(d);p.colorSpace=ht,p.wrapS=p.wrapT=Vn,p.repeat.set(1,1);const g=a.clone();g.map=p,g.normalMap=e.steelNormal,g.normalScale.set(.5,.5),g.roughnessMap=e.steelRough,e.steelAO&&(g.aoMap=e.steelAO,g.aoMapIntensity=.7),g.color.setHex(11977927),g.roughness=.58,g.metalness=.3;const y=32,v=-10.4,m=7.3,b=F=>F<.18?.12+2*Math.pow(F/.18,.6):F>.82?1.55+.55*Math.pow((1-F)/.18,.8):2.1,M=F=>1.3+.5*Math.pow(Math.max(0,1-F/.3),2)+.14*Math.pow(Math.max(0,(F-.8)/.2),2),_=[],k=[],R=[],N=[],G=[],E=[],S=[],z=[],K=[],$=[];for(let F=0;F<y;F+=1){const W=F/(y-1),_e=v+(m-v)*W,Ve=b(W),nt=M(W);_.push(_e,-1.3,Ve*.32,_e,-.45,Ve,_e,nt,Ve*.985),_.push(_e,-1.3,-Ve*.32,_e,-.45,-Ve,_e,nt,-Ve*.985);for(const it of[0,.5,1,0,.5,1])k.push(W*3,it);N.push(_e,nt+.008,Ve*.985,_e,nt+.008,-Ve*.985),G.push(W*4,1,W*4,0),S.push(_e,nt,Ve*.985,_e,nt+.45,Ve*.985,_e,nt,-Ve*.985,_e,nt+.45,-Ve*.985),K.push(_e,nt+.46,Ve*.99,_e,nt+.46,-Ve*.99)}for(let F=0;F<y-1;F+=1){const W=F*6,_e=(F+1)*6;R.push(W,_e,W+1,_e,_e+1,W+1),R.push(W+1,_e+1,W+2,_e+1,_e+2,W+2),R.push(W+3,W+4,_e+3,_e+3,W+4,_e+4),R.push(W+4,W+5,_e+4,_e+4,W+5,_e+5),R.push(W,W+3,_e,_e,W+3,_e+3);const Ve=F*2;E.push(Ve,Ve+2,Ve+1,Ve+1,Ve+2,Ve+3);const nt=F*4;z.push(nt,nt+1,nt+4,nt+4,nt+1,nt+5),z.push(nt+2,nt+6,nt+3,nt+3,nt+6,nt+7);const it=F*2;$.push(it,it+2,it+1,it+1,it+2,it+3)}const re=new Ut;re.setAttribute("position",new Ct(_,3)),re.setAttribute("uv",new Ct(k,2)),re.setIndex(R),re.computeVertexNormals(),e.steelAO&&re.attributes.uv&&re.setAttribute("uv2",re.attributes.uv);const we=new D(re,g);n.add(we);const ne=new Ut;ne.setAttribute("position",new Ct(N,3)),ne.setAttribute("uv",new Ct(G,2)),ne.setIndex(E),ne.computeVertexNormals();const Le=new D(ne,c);n.add(Le);const ue=new He({color:12833236,roughness:.5,metalness:.4,side:xn}),Se=new Ut;Se.setAttribute("position",new Ct(S,3)),Se.setIndex(z),Se.computeVertexNormals(),n.add(new D(Se,ue));const Ne=new Ut;Ne.setAttribute("position",new Ct(K,3)),Ne.setIndex($),Ne.computeVertexNormals(),n.add(new D(Ne,new He({color:1712678,roughness:.6,metalness:.6,side:xn})));const je=[],Ze=[];for(let F=0;F<y;F+=1){const W=F/(y-1),_e=v+(m-v)*W,Ve=b(W);je.push(_e,-1.02,Ve*.56,_e,-.72,Ve*.8,_e,-1.02,-Ve*.56,_e,-.72,-Ve*.8)}for(let F=0;F<y-1;F+=1){const W=F*4,_e=(F+1)*4;Ze.push(W,_e,W+1,_e,_e+1,W+1),Ze.push(W+2,W+3,_e+2,_e+2,W+3,_e+3)}const dt=new Ut;dt.setAttribute("position",new Ct(je,3)),dt.setIndex(Ze),dt.computeVertexNormals(),n.add(new D(dt,new He({color:7031354,roughness:.86,metalness:.2,side:xn})));for(let F=-5.2;F<=5.2;F+=1.7)vt(.18,.13,.03,o,F,1.52,2.07,n),vt(.18,.13,.03,o,F,1.52,-2.07,n);const ye=Jt(.2,.2,.8,i,-8.2,M(.12)+.35,0,n,10);ye.rotation.x=Math.PI/2,vt(.7,.16,.5,o,-8.2,M(.12)+.2,0,n);for(let F=-6;F<=6;F+=1.7)for(const W of[-2.11,2.11])vt(.035,1.85,.02,o,F,-.05,W,n);for(const F of[-2.12,2.12]){vt(13.4,.025,.02,o,0,.72,F,n),vt(13.4,.025,.02,o,0,-.12,F,n);for(const W of[-4.6,-2.1,.6,3.2,5.4])vt(.055,1.1,.02,r,W,-.35,F*1.002,n);for(const W of[-5.2,-1.7,1.9,4.9]){const _e=Jt(.06,.06,.12,o,W,1.22,F*1.001,n,8);_e.rotation.x=Math.PI/2}}for(let F=0;F<12;F+=1){const W=new D(new In(.055,.018,5,8),o);W.position.set(-6.9+Math.sin(F*.7)*.04,.05-F*.11,2.24),W.rotation.y=F%2?Math.PI/2:0,n.add(W)}Jt(.028,.035,2.2,i,6.8,2.6,2,n,6);const Ee=new D(new lt(.85,.5),new He({color:11026994,roughness:.8,side:xn}));Ee.position.set(6.35,3.45,2),Ee.rotation.y=.2,n.add(Ee),n.userData.flag=Ee;const Oe=new D(new Cr(.34,18),new He({color:659732,roughness:.8,metalness:.4}));Oe.position.set(-6.9,.28,2.115),n.add(Oe);const Ue=new D(new In(.2,.055,6,12),o);Ue.position.set(-6.9,.18,2.14),n.add(Ue);for(let F=0;F<4;F+=1)vt(.2,.045,.02,i,-5.6,-.5+F*.28,2.115,n);Xl(5.6,2.1,3.5,a,2,2.45,0,n,.1),Xl(4,1.7,3,a,2.1,4.25,-.05,n,.08),Xl(3.1,1.35,2.5,a,2.2,5.55,0,n,.07),vt(3.3,.18,2.7,o,2.2,6.3,0,n);for(const F of[-1.26,1.26])vt(2.5,.62,.04,l,2.2,5.6,F,n),vt(2.9,.5,.04,l,2.1,4.3,F*1.04,n);vt(.04,.62,2.2,l,3.78,5.6,0,n),vt(1.2,.18,3.4,a,2.4,6.1,0,n);for(const F of[-1.8,1.8])Jt(.035,.035,.9,i,2.4,6.6,F,n,6),vt(.05,.05,.9,i,2.4,7.02,F*.75,n);const ke=document.createElement("canvas");ke.width=512,ke.height=128;const Xe=ke.getContext("2d");Xe.fillStyle="#0a181c",Xe.fillRect(0,0,512,128);for(let F=0;F<8;F+=1){const W=6+F*63,_e=F!==2&&F!==5&&F!==6,Ve=Xe.createLinearGradient(0,0,0,128);_e?(Ve.addColorStop(0,"#ffe0a8"),Ve.addColorStop(.55,"#f3c07a"),Ve.addColorStop(1,"#8f6a44")):(Ve.addColorStop(0,"#163039"),Ve.addColorStop(1,"#0b1c22")),Xe.fillStyle=Ve,Xe.fillRect(W,8,54,112),Xe.strokeStyle="#22363b",Xe.lineWidth=5,Xe.strokeRect(W,8,54,112),F===3&&(Xe.fillStyle="rgba(10,18,22,0.85)",Xe.beginPath(),Xe.arc(W+30,72,15,0,Math.PI*2),Xe.fill(),Xe.fillRect(W+10,86,40,34))}const rt=new pt(ke);rt.colorSpace=ht;const yt=new qe({map:rt});for(const F of[-1.267,1.267]){const W=new D(new lt(2.48,.6),yt);W.position.set(2.2,5.6,F>0?1.302:-1.302),W.rotation.y=F<0?Math.PI:0,n.add(W);const _e=new D(new lt(2.88,.48),yt);_e.position.set(2.1,4.3,F>0?1.348:-1.348),_e.rotation.y=F<0?Math.PI:0,n.add(_e)}const et=new D(new lt(2.52,.64),yt);et.position.set(2.2,5.63,1.39),et.rotation.x=-.16,n.add(et),vt(3.35,.09,.62,o,2.2,6,1.36,n);const wt=vt(3.2,.18,.14,a,2.2,6.13,1.62,n);wt.rotation.x=-.2,Jt(.12,.16,.25,o,4.35,6.3,1.35,n,10);const j=Jt(.2,.26,.4,i,4.35,6.55,1.35,n,12);j.rotation.x=Math.PI/2;const Bt=new D(new Cr(.16,14),new qe({color:16773583}));Bt.position.set(4.35,6.55,1.56),n.add(Bt);const ct=new Qi(16773327,120,40,.35,.6,1.5);ct.position.set(4.35,6.55,1.5),ct.target.position.set(8,-1,12),n.add(ct,ct.target),n.userData.searchLight=ct,n.userData.searchTarget=ct.target;const ut=document.createElement("canvas");ut.width=64,ut.height=256;const tt=ut.getContext("2d"),Mt=tt.createLinearGradient(0,0,0,256);Mt.addColorStop(0,"rgba(255,245,210,0)"),Mt.addColorStop(.12,"rgba(255,238,190,0.32)"),Mt.addColorStop(.5,"rgba(255,225,170,0.12)"),Mt.addColorStop(1,"rgba(255,220,160,0)"),tt.fillStyle=Mt,tt.fillRect(0,0,64,256);const We=new pt(ut);We.colorSpace=ht;const I=new qe({map:We,transparent:!0,opacity:.11,depthWrite:!1,blending:qt,side:xn,fog:!1}),T=new D(new lt(1.8,1),I),ee=new U(0,1,0),be=()=>{const F=new U(4.35,6.55,1.5),W=ct.target.position.clone(),_e=W.clone().sub(F),Ve=_e.length();T.position.copy(F).add(W).multiplyScalar(.5),T.quaternion.setFromUnitVectors(ee,_e.normalize()),T.scale.set(1,Ve,1)};be(),n.add(T),n.userData.searchBeam=T,n.userData.aimBeam=be;const Ae=new D(new lt(2.2,.58),yt);Ae.position.set(3.83,5.6,0),Ae.rotation.y=Math.PI/2,n.add(Ae);for(const F of[1,2.1,3.2])for(const W of[-1.79,1.79]){const _e=new D(new lt(.44,.3),yt);_e.position.set(F,4.7,W),_e.rotation.y=W<0?Math.PI:0,n.add(_e)}const Me=new gn(16765594,4,7,2);Me.position.set(2.2,5.4,0),n.add(Me);for(const F of[-1.285,1.285]){for(let W=0;W<3;W+=1)vt(2.3,.025,.02,o,2.2,5.42+W*.14,F,n);for(const W of[.95,3.45])vt(.1,.62,.03,new He({color:9273192,roughness:.9}),W,5.6,F*1.002,n)}for(const F of[-1.28,1.28]){for(const W of[1.35,1.75,2.15,2.55,2.95])vt(.05,.64,.03,o,W,5.6,F,n);vt(2.56,.05,.03,o,2.2,5.6,F,n);for(const W of[1.4,1.95,2.5,3])vt(.05,.52,.03,o,W,4.3,F*1.04,n)}for(const F of[-1.78,1.78]){for(const[W,_e]of[[.6,3.3],[3.3,3.3]])vt(.5,1,.04,o,W,_e,F,n),vt(.44,.44,.02,l,W,_e+.2,F*1.005,n);for(const W of[1,2.1,3.2])vt(.44,.3,.02,l,W,4.7,F,n)}Jt(.14,.18,2.1,o,-.35,4.35,1.92,n,10),Jt(.22,.22,.12,r,-.35,5.43,1.92,n,10),vt(.5,.06,.06,i,-.35,5.55,1.92,n),Jt(.52,.62,2.4,o,-1.1,3.85,1.15,n,14),Jt(.64,.64,.16,r,-1.1,4.3,1.15,n,14),Jt(.64,.64,.13,a,-1.1,4.56,1.15,n,14),Jt(.55,.55,.12,o,-1.1,5.1,1.15,n,14);for(const[F,W]of[[-1.3,-1.35],[1.3,-.85]]){const _e=new Mo(new Ut().setFromPoints([new U(-1.1,4.9,1.15),new U(W,3,F)]),new Ar({color:1055004,transparent:!0,opacity:.7}));n.add(_e)}Jt(.09,.12,6.2,i,1,6.7,-.2,n,8),vt(2.5,.06,.06,i,1,8.2,-.2,n);const Je=vt(.08,.55,1.6,a,1,9.3,-.2,n);Je.rotation.x=.1,Je.userData.spin=.55,vt(.05,.05,1.2,i,1,8.8,-.2,n);const X=new bt;X.position.set(-3.8,1.45,.4),Jt(.22,.3,1.6,o,0,.8,0,X,10),vt(.18,.18,2.8,i,.9,2,0,X).rotation.z=-.28,Jt(.03,.03,1.4,o,2.2,1.55,0,X,6),vt(.5,.18,.5,o,2.2,.85,0,X),n.add(X),vt(1,.45,1,o,-4.4,1.7,-1.1,n),Jt(.28,.28,.9,i,-4.4,1.95,-1.1,n,12).rotation.z=Math.PI/2;for(const[F,W]of[[.2,1.2],[2.4,1.2],[.2,-1.2],[2.4,-1.2]])vt(.7,.06,.55,i,F,1.48,W,n);for(const F of[-1.1,1.1]){const W=Jt(.14,.18,.7,i,4.6,3.1,F,n,10);W.rotation.x=Math.PI/2}const te=new bt;te.position.set(5.4,1.45,-1.2),Jt(.16,.22,1.1,o,0,.55,0,te,8);const ae=vt(.14,.14,2.4,i,0,1.25,-.8,te);ae.rotation.x=-.42,Jt(.02,.02,1.1,o,0,1,-1.8,te,5),vt(.28,.12,.28,o,0,.42,-1.8,te),n.add(te);for(const F of[1.3,2.5]){const W=Jt(.22,.22,.9,new He({color:14934486,roughness:.6}),F,6.42,-.75,n,12);W.rotation.z=Math.PI/2}vt(.4,.25,.4,o,3.2,6.3,-.7,n);const fe=Jt(.14,.18,.45,i,.6,6.25,-.5,n,8);fe.rotation.x=Math.PI/2;for(let F=0;F<2;F+=1){vt(2.3,1.1,1.25,F?r:i,-5.8+F*2.5,2,.5,n);for(let W=-.9;W<=.9;W+=.3)vt(.04,1.02,1.27,o,-5.8+F*2.5+W,2,.5,n)}const Ce=new D(new ja(.28,1.2,4,8),new He({color:13130303,roughness:.55}));Ce.rotation.z=Math.PI/2,Ce.position.set(4.8,3.7,-1.85),n.add(Ce),vt(1.6,.08,.5,i,4.8,3.35,-1.7,n);for(const F of[-2.02,2.02]){for(let W=-6.5;W<=6.5;W+=.8)Jt(.022,.022,.8,i,W,1.85,F,n,6);vt(13,.025,.025,i,0,2.25,F,n),vt(13,.025,.025,i,0,1.85,F,n)}for(const F of[-6,-3,0,3,6]){const W=new D(new It(.055,8,6),new qe({color:16767392}));W.position.set(F,2.3,2.05),n.add(W)}for(let F=-5.5;F<=5.5;F+=1.4)vt(.18,.16,.04,l,F,.5,2.13,n);const Te=new D(new lt(3,.75),new qe({map:uw(),transparent:!0}));Te.position.set(-1.6,.1,2.16),n.add(Te);for(const[F,W]of[[-2.2,.9],[3.1,.9]])vt(.62,.95,.03,o,F,W,2.115,n),vt(.5,.8,.02,i,F,W,2.13,n),vt(.05,.16,.04,o,F+.18,W,2.15,n);const V=new D(new In(.24,.06,8,18),new He({color:13658674,roughness:.65}));V.position.set(5.1,2.65,2.06),V.rotation.x=Math.PI/2,n.add(V);for(let F=0;F<4;F+=1){const W=new D(new Re(.1,.055,.02),new qe({color:15262936}));W.position.set(5.1+Math.cos(F*Math.PI/2)*.24,2.65+Math.sin(F*Math.PI/2)*.24,2.075),W.rotation.z=F*Math.PI/2,n.add(W)}vt(.42,.34,.24,r,.7,1.58,-1.7,n),vt(.46,.04,.26,o,.7,1.76,-1.7,n);for(let F=0;F<6;F+=1)vt(.9,.08,.26,i,4.85,1.45+F*.25,1.55-F*.03,n);for(const F of[1,2.1]){const W=vt(.04,1.6,.04,i,5.32,2.2,F,n);W.rotation.z=-.2}const oe=new Ar({color:1055004,transparent:!0,opacity:.7});for(const F of[-7.2,6.2]){const W=[new U(1,8.2,-.2),new U(F*.5,6.4,0),new U(F,2.8,0)],_e=new Ut().setFromPoints(W);n.add(new Mo(_e,oe))}const Ie=document.createElement("canvas");Ie.width=64,Ie.height=256;const ge=Ie.getContext("2d");ge.clearRect(0,0,64,256);for(let F=0;F<14;F+=1){const W=8+Math.random()*48,_e=1+Math.random()*4,Ve=40+Math.random()*190,nt=ge.createLinearGradient(0,0,0,Ve);nt.addColorStop(0,`rgba(86,52,34,${.35+Math.random()*.3})`),nt.addColorStop(.65,`rgba(74,44,30,${.18+Math.random()*.2})`),nt.addColorStop(1,"rgba(60,38,26,0)"),ge.fillStyle=nt,ge.fillRect(W,0,_e,Ve)}const Pe=new pt(Ie);Pe.colorSpace=ht;const H=new qe({map:Pe,transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(const[F,W,_e]of[[-5.2,2.145,1],[-1.4,2.145,1],[2.8,2.145,1],[5.6,2.145,1],[-3.2,-2.145,-1],[1.6,-2.145,-1],[4.4,-2.145,-1]]){const Ve=new D(new lt(.35,1.9),H);Ve.position.set(F,-.25,W),Ve.rotation.y=_e>0?0:Math.PI,Ve.rotation.z=(Math.random()-.5)*.04,n.add(Ve)}for(const[F,W,_e]of[[.6,3.2,1.79],[3.2,3.6,1.79],[1.8,4.9,1.32]]){const Ve=new D(new lt(.26,1.1),H);Ve.position.set(F,W,_e),n.add(Ve)}const J=new D(new It(.1,8,6),new qe({color:16726570}));J.position.set(2.2,7.05,0),J.userData.blink=0,n.add(J);const Q=new D(new It(.09,8,6),new qe({color:6029211}));Q.position.set(-8.3,1.8,0),Q.userData.blink=1.7,n.add(Q);const pe=new gn(16766624,10,9,2);return pe.position.set(2.2,5.2,2.2),n.add(pe),n}class dw extends D{constructor(e,t={}){super(e),this.isWater=!0;const n=this,i=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,c=t.waterNormals!==void 0?t.waterNormals:null,d=t.sunDirection!==void 0?t.sunDirection:new U(.70707,.70707,0),h=new Qe(t.sunColor!==void 0?t.sunColor:16777215),f=new Qe(t.waterColor!==void 0?t.waterColor:8355711),p=t.eye!==void 0?t.eye:new U(0,0,0),g=t.distortionScale!==void 0?t.distortionScale:20,y=t.side!==void 0?t.side:Ri,v=t.fog!==void 0?t.fog:!1,m=new hs,b=new U,M=new U,_=new U,k=new gt,R=new U(0,0,-1),N=new Nt,G=new U,E=new U,S=new Nt,z=new gt,K=new Nn,$=new bn(i,r),re={name:"MirrorShader",uniforms:Gn.merge([Ye.fog,Ye.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new gt},sunColor:{value:new Qe(8355711)},sunDirection:{value:new U(.70707,.70707,0)},eye:{value:new U},waterColor:{value:new Qe(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},we=new Kt({name:re.name,uniforms:Gn.clone(re.uniforms),vertexShader:re.vertexShader,fragmentShader:re.fragmentShader,lights:!0,side:y,fog:v});we.uniforms.mirrorSampler.value=$.texture,we.uniforms.textureMatrix.value=z,we.uniforms.alpha.value=a,we.uniforms.time.value=l,we.uniforms.normalSampler.value=c,we.uniforms.sunColor.value=h,we.uniforms.waterColor.value=f,we.uniforms.sunDirection.value=d,we.uniforms.distortionScale.value=g,we.uniforms.eye.value=p,n.material=we,n.onBeforeRender=function(ne,Le,ue){if(M.setFromMatrixPosition(n.matrixWorld),_.setFromMatrixPosition(ue.matrixWorld),k.extractRotation(n.matrixWorld),b.set(0,0,1),b.applyMatrix4(k),G.subVectors(M,_),G.dot(b)>0)return;G.reflect(b).negate(),G.add(M),k.extractRotation(ue.matrixWorld),R.set(0,0,-1),R.applyMatrix4(k),R.add(_),E.subVectors(M,R),E.reflect(b).negate(),E.add(M),K.position.copy(G),K.up.set(0,1,0),K.up.applyMatrix4(k),K.up.reflect(b),K.lookAt(E),K.far=ue.far,K.updateMatrixWorld(),K.projectionMatrix.copy(ue.projectionMatrix),z.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),z.multiply(K.projectionMatrix),z.multiply(K.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(b,M),m.applyMatrix4(K.matrixWorldInverse),N.set(m.normal.x,m.normal.y,m.normal.z,m.constant);const Se=K.projectionMatrix;S.x=(Math.sign(N.x)+Se.elements[8])/Se.elements[0],S.y=(Math.sign(N.y)+Se.elements[9])/Se.elements[5],S.z=-1,S.w=(1+Se.elements[10])/Se.elements[14],N.multiplyScalar(2/N.dot(S)),Se.elements[2]=N.x,Se.elements[6]=N.y,Se.elements[10]=N.z+1-o,Se.elements[14]=N.w,p.setFromMatrixPosition(ue.matrixWorld);const Ne=ne.getRenderTarget(),je=ne.xr.enabled,Ze=ne.shadowMap.autoUpdate;n.visible=!1,ne.xr.enabled=!1,ne.shadowMap.autoUpdate=!1,ne.setRenderTarget($),ne.state.buffers.depth.setMask(!0),ne.autoClear===!1&&ne.clear(),ne.render(Le,K),n.visible=!0,ne.xr.enabled=je,ne.shadowMap.autoUpdate=Ze,ne.setRenderTarget(Ne);const dt=ue.viewport;dt!==void 0&&ne.state.viewport(dt)}}}function Dh(s,e){if(e===qm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fc||e===bf){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Fc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class hw extends Hs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vw(t)}),this.register(function(t){return new xw(t)}),this.register(function(t){return new Aw(t)}),this.register(function(t){return new Cw(t)}),this.register(function(t){return new Rw(t)}),this.register(function(t){return new _w(t)}),this.register(function(t){return new ww(t)}),this.register(function(t){return new bw(t)}),this.register(function(t){return new Mw(t)}),this.register(function(t){return new gw(t)}),this.register(function(t){return new Sw(t)}),this.register(function(t){return new yw(t)}),this.register(function(t){return new Ew(t)}),this.register(function(t){return new Tw(t)}),this.register(function(t){return new pw(t)}),this.register(function(t){return new Pw(t)}),this.register(function(t){return new Lw(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=co.extractUrlBase(e);o=co.resolveURL(c,this.path)}else o=co.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vu(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(d){t(d),r.manager.itemEnd(e)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cp){try{o[Lt.KHR_BINARY_GLTF]=new Iw(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Xw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],f=r.extensionsRequired||[];switch(h){case Lt.KHR_MATERIALS_UNLIT:o[h]=new mw;break;case Lt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Dw(r,this.dracoLoader);break;case Lt.KHR_TEXTURE_TRANSFORM:o[h]=new Nw;break;case Lt.KHR_MESH_QUANTIZATION:o[h]=new Uw;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function fw(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class pw{constructor(e){this.parser=e,this.name=Lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new Qe(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],Mn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xr(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gn(d),c.distance=h;break;case"spot":c=new Qi(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class mw{constructor(){this.name=Lt.KHR_MATERIALS_UNLIT}getMaterialType(){return qe}extendParams(e,t,n){const i=[];e.color=new Qe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ht))}return Promise.all(i)}}class gw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class vw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(r)}}class xw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class yw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class _w{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Qe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ht)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class ww{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class bw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Qe().setRGB(a[0],a[1],a[2],Mn),Promise.all(r)}}class Mw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Sw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Qe().setRGB(a[0],a[1],a[2],Mn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ht)),Promise.all(r)}}class Tw{constructor(e){this.parser=e,this.name=Lt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Ew{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Aw{constructor(e){this.parser=e,this.name=Lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Cw{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Rw{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Pw{constructor(e){this.name=Lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,d=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(d*h);return o.decodeGltfBuffer(new Uint8Array(p),d,h,f,i.mode,i.filter),p})})}else return null}}class Lw{constructor(e){this.name=Lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],f=c[0].count,p=[];for(const g of h){const y=new gt,v=new U,m=new di,b=new U(1,1,1),M=new Fy(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&b.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,y.compose(v,m,b));for(const _ in l)if(_==="_COLOR_0"){const k=l[_];M.instanceColor=new zc(k.array,k.itemSize,k.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);jt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),p.push(M)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}}const cp="glTF",to=12,Nh={JSON:1313821514,BIN:5130562};class Iw{constructor(e){this.name=Lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,to),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-to,r=new DataView(e,to);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Nh.JSON){const c=new Uint8Array(e,to+o,a);this.content=n.decode(c)}else if(l===Nh.BIN){const c=to+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Dw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const d in o){const h=qc[d]||d.toLowerCase();a[h]=o[d]}for(const d in e.attributes){const h=qc[d]||d.toLowerCase();if(o[d]!==void 0){const f=n.accessors[e.attributes[d]],p=yr[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,f){i.decodeDracoFile(d,function(p){for(const g in p.attributes){const y=p.attributes[g],v=l[g];v!==void 0&&(y.normalized=v)}h(p)},a,c,Mn,f)})})}}class Nw{constructor(){this.name=Lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Uw{constructor(){this.name=Lt.KHR_MESH_QUANTIZATION}}class up extends Ro{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=i-t,h=(n-t)/d,f=h*h,p=f*h,g=e*c,y=g-c,v=-2*p+3*f,m=p-f,b=1-v,M=m-f+h;for(let _=0;_!==a;_++){const k=o[y+_+a],R=o[y+_+l]*d,N=o[g+_+a],G=o[g+_]*d;r[_]=b*k+M*R+v*N+m*G}return r}}const Ow=new di;class Fw extends up{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Ow.fromArray(r).normalize().toArray(r),r}}const li={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uh={9728:en,9729:cn,9984:hf,9985:Ta,9986:io,9987:Ai},Oh={33071:Ei,33648:Da,10497:Vn},ql={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kw={CUBICSPLINE:void 0,LINEAR:_o,STEP:yo},jl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new He({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),s.DefaultMaterial}function Ps(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zw(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Hw(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gw(s){let e;const t=s.extensions&&s.extensions[Lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yl(t.attributes):e=s.indices+":"+Yl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Yl(s.targets[n]);return e}function Yl(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function jc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ww=new gt;class Xw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Qf(this.options.manager):this.textureLoader=new m_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ps(r,a,i),Xi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,d]of o.children.entries())r(d,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Lt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(co.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ql[i.type],a=yr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new an(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=ql[i.type],c=yr[i.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let y,v;if(p&&p!==h){const m=Math.floor(f/p),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(b);M||(y=new c(a,m*p,i.count*p/d),M=new Hf(y,p/d),t.cache.add(b,M)),v=new bo(M,l,f%p/d,g)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),v=new an(y,l,g);if(i.sparse!==void 0){const m=ql.SCALAR,b=yr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,k=new b(o[1],M,i.sparse.count*m),R=new c(o[2],_,i.sparse.count*l);a!==null&&(v=new an(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let N=0,G=k.length;N<G;N++){const E=k[N];if(v.setX(E,R[N*l]),l>=2&&v.setY(E,R[N*l+1]),l>=3&&v.setZ(E,R[N*l+2]),l>=4&&v.setW(E,R[N*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=g}return v})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return d.magFilter=Uh[f.magFilter]||cn,d.minFilter=Uh[f.minFilter]||Ai,d.wrapS=Oh[f.wrapS]||Vn,d.wrapT=Oh[f.wrapT]||Vn,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==en&&d.minFilter!==cn,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){const v=new tn(y);v.needsUpdate=!0,f(v)}),t.load(co.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Xi(h,o),h.userData.mimeType=o.mimeType||Vw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Lt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Us,hi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ar,hi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return He}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Lt.KHR_MATERIALS_UNLIT]){const h=i[Lt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Qe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Mn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ht)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=xn);const d=r.alphaMode||jl.OPAQUE;if(d===jl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===jl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qe&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==qe&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qe){const h=r.emissiveFactor;a.emissive=new Qe().setRGB(h[0],h[1],h[2],Mn)}return r.emissiveTexture!==void 0&&o!==qe&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ht)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Xi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ps(i,h,r),h})}createUniqueName(e){const t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Fh(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],d=Gw(c),h=i[d];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Lt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Fh(new Ut,c,t),i[d]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const d=o[l].material===void 0?Bw(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let p=0,g=d.length;p<g;p++){const y=d[p],v=o[p];let m;const b=c[p];if(v.mode===li.TRIANGLES||v.mode===li.TRIANGLE_STRIP||v.mode===li.TRIANGLE_FAN||v.mode===void 0)m=r.isSkinnedMesh===!0?new Ny(y,b):new D(y,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),v.mode===li.TRIANGLE_STRIP?m.geometry=Dh(m.geometry,bf):v.mode===li.TRIANGLE_FAN&&(m.geometry=Dh(m.geometry,Fc));else if(v.mode===li.LINES)m=new fu(y,b);else if(v.mode===li.LINE_STRIP)m=new Mo(y,b);else if(v.mode===li.LINE_LOOP)m=new ky(y,b);else if(v.mode===li.POINTS)m=new vr(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(m.geometry.morphAttributes).length>0&&Hw(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Xi(m,r),v.extensions&&Ps(i,m,v),t.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Ps(i,h[0],r),h[0];const f=new bt;r.extensions&&Ps(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nn(ps.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Wa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,d=o.length;c<d;c++){const h=o[c];if(h){a.push(h);const f=new gt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new hu(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let h=0,f=i.channels.length;h<f;h++){const p=i.channels[h],g=i.samplers[p.sampler],y=p.target,v=y.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",v)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(g),d.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const f=h[0],p=h[1],g=h[2],y=h[3],v=h[4],m=[];for(let b=0,M=f.length;b<M;b++){const _=f[b],k=p[b],R=g[b],N=y[b],G=v[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const E=n._createAnimationTracks(_,k,R,N,G);if(E)for(let S=0;S<E.length;S++)m.push(E[S])}return new Vc(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,d=a.length;c<d;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const d=c[0],h=c[1],f=c[2];f!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Ww)});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(r.isBone===!0?d=new Vf:c.length>1?d=new bt:c.length===1?d=c[0]:d=new jt,d!==c[0])for(let h=0,f=c.length;h<f;h++)d.add(c[h]);if(r.name&&(d.userData.name=r.name,d.name=o),Xi(d,r),r.extensions&&Ps(n,d,r),r.matrix!==void 0){const h=new gt;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new bt;n.name&&(r.name=i.createUniqueName(n.name)),Xi(r,n),n.extensions&&Ps(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,h=l.length;d<h;d++)r.add(l[d]);const c=d=>{const h=new Map;for(const[f,p]of i.associations)(f instanceof hi||f instanceof tn)&&h.set(f,p);return d.traverse(f=>{const p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];ds[r.path]===ds.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ds[r.path]){case ds.weights:c=Rr;break;case ds.rotation:c=Pr;break;case ds.position:case ds.scale:c=Lr;break;default:switch(n.itemSize){case 1:c=Rr;break;case 2:case 3:default:c=Lr;break}break}const d=i.interpolation!==void 0?kw[i.interpolation]:_o,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const g=new c(l[f]+"."+ds[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=jc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Pr?Fw:up;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function qw(s,e,t){const n=e.attributes,i=new Un;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){const d=jc(yr[a.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new U,l=new U;for(let c=0,d=r.length;c<d;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){const y=jc(yr[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Li;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=qc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Dt.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Dt.workingColorSpace}" not supported.`),Xi(s,e),qw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?zw(s,e.targets,t):s})}function dp(s){const e=new Map,t=new Map,n=s.clone();return hp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function hp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)hp(s.children[n],e.children[n],t)}const kn=Ns("assets/textures"),fp=new Qf;function Bn(s,e=[1,1],t=!1){return new Promise(n=>{fp.load(s,i=>{i.wrapS=i.wrapT=Vn,i.repeat.set(e[0],e[1]),i.anisotropy=4,t&&(i.colorSpace=ht),n(i)},void 0,()=>n(null))})}function jw(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createImageData(128,128),n=(r,o)=>Math.sin(r*.19+o*.07)*.5+Math.sin(r*.05-o*.23)*.35+Math.sin((r+o)*.11)*.15;for(let r=0;r<128;r+=1)for(let o=0;o<128;o+=1){const a=(r*128+o)*4,l=n(o+1,r)-n(o-1,r),c=n(o,r+1)-n(o,r-1);t.data[a]=128+l*90,t.data[a+1]=128+c*90,t.data[a+2]=255,t.data[a+3]=255}e.putImageData(t,0,0);const i=new pt(s);return i.wrapS=i.wrapT=Vn,i.repeat.set(18,18),i}const Yw=(()=>{const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(.55,"rgba(0,0,0,0.28)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new pt(s)})();function Ln(s,e,t,n,i,r=.5){const o=new D(new lt(i*2,i*2),new qe({map:Yw,transparent:!0,opacity:r,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.set(e,t,n),s.add(o),o}function Kw(){const s=document.createElement("canvas");s.width=512,s.height=64;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"rgba(255,210,150,0)"),t.addColorStop(.35,"rgba(255,220,170,0.45)"),t.addColorStop(.48,"rgba(255,245,220,0.9)"),t.addColorStop(.52,"rgba(255,245,220,0.9)"),t.addColorStop(.65,"rgba(255,220,170,0.45)"),t.addColorStop(1,"rgba(255,210,150,0)"),e.fillStyle=t,e.fillRect(0,0,512,64);for(const[i,r,o]of[[150,10,.16],[360,6,.12],[430,14,.08]]){const a=e.createRadialGradient(i,32,0,i,32,r);a.addColorStop(0,`rgba(255,215,165,${o})`),a.addColorStop(1,"rgba(255,215,165,0)"),e.fillStyle=a,e.fillRect(i-r,32-r,r*2,r*2)}const n=new pt(s);return n.colorSpace=ht,n}const Zw=Kw();function no(s,e,t,n,i=8,r=.28){const o=new ai(new ei({map:Zw,color:16767400,transparent:!0,opacity:r,blending:qt,depthWrite:!1,fog:!1}));o.position.set(e,t,n),o.scale.set(i,i*.14,1),s.add(o)}async function Kl(s,e,t={}){try{const{x:n=0,y:i=0,z:r=0,ry:o=0,size:a=1.2,tint:l=1}=t,c=await wn(e),d=dp(c.scene),f=new Un().setFromObject(c.scene).getSize(new U);d.scale.setScalar(a/Math.max(f.x,f.y,f.z)),d.rotation.y=o;const p=new Un().setFromObject(d);return d.position.set(n,i-p.min.y,r),d.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0,g.material&&(g.material.envMapIntensity=.6,g.material.color&&g.material.color.multiplyScalar(l)))}),s.add(d),d}catch{return null}}async function Jw(s,e={}){try{const{x:t=0,y:n=0,z:i=0,ry:r=0,height:o=1.8}=e,a=await wn("soldier-hd.glb"),l=a.scene,d=new Un().setFromObject(l).getSize(new U).y||2;l.scale.setScalar(o/d);const h=new Un().setFromObject(l);l.position.set(t,n-h.min.y,i),l.rotation.y=r,s.add(l);const f=a.animations.find(g=>/idle/i.test(g.name))||a.animations[0];if(f){const g=new tp(l);g.clipAction(f).play(),g.update(.4)}l.updateMatrixWorld(!0),s.updateMatrixWorld(!0);const p=[];if(l.traverse(g=>{if(!g.isSkinnedMesh)return;g.skeleton.update();const y=g.geometry.clone(),v=y.attributes.position,m=new U;for(let _=0;_<v.count;_+=1)m.fromBufferAttribute(v,_),g.applyBoneTransform(_,m),m.applyMatrix4(g.matrixWorld),v.setXYZ(_,m.x,m.y,m.z);y.deleteAttribute("skinIndex"),y.deleteAttribute("skinWeight"),y.computeVertexNormals();const b=g.material.clone();b.color&&b.color.multiplyScalar(.8),b.envMapIntensity=.6;const M=new D(y,b);M.castShadow=!0,p.push(M)}),l.visible=!1,p.forEach(g=>s.add(g)),e.worker){const g=new He({color:14201418,roughness:.4,metalness:.15}),y=new D(new It(.17,14,8,0,Math.PI*2,0,Math.PI*.58),g);y.position.set(t,n+1.62,i),s.add(y);const v=new D(new Ke(.24,.24,.025,14),g);v.position.set(t,n+1.61,i),s.add(v);const m=new He({color:13197871,roughness:.65,emissive:5905672,emissiveIntensity:.08}),b=new D(new Re(.38,.42,.24),m);b.position.set(t,n+1.18,i),b.rotation.y=r,s.add(b);for(const M of[.08,-.08]){const _=new D(new Re(.39,.035,.25),new He({color:13227732,roughness:.7}));_.position.set(t,n+1.18+M,i),_.rotation.y=r,s.add(_)}}return Ln(s,t,n+.015,i,.55,.45),p.length}catch{return 0}}async function kh(s,e={}){try{const{x:t=0,y:n=0,z:i=0,ry:r=0}=e,a=(await wn("michelle.glb")).scene,c=new Un().setFromObject(a).getSize(new U).y||1.66;a.scale.setScalar(1.68/c);const d=new Un().setFromObject(a);a.position.set(t,n-d.min.y,i),a.rotation.y=r;const h=new di;a.traverse(p=>{p.isBone&&(p.name.endsWith("LeftArm")&&(h.setFromAxisAngle(new U(0,0,1),-1.3),p.quaternion.premultiply(h)),p.name.endsWith("RightArm")&&(h.setFromAxisAngle(new U(0,0,1),1.3),p.quaternion.premultiply(h)))}),s.add(a),a.updateMatrixWorld(!0),s.updateMatrixWorld(!0);const f=[];if(a.traverse(p=>{if(!p.isSkinnedMesh)return;p.skeleton.update();const g=p.geometry.clone(),y=g.attributes.position,v=new U;for(let M=0;M<y.count;M+=1)v.fromBufferAttribute(y,M),p.applyBoneTransform(M,v),v.applyMatrix4(p.matrixWorld),y.setXYZ(M,v.x,v.y,v.z);g.deleteAttribute("skinIndex"),g.deleteAttribute("skinWeight"),g.computeVertexNormals();const m=p.material.clone();m.envMapIntensity=.7,m.color&&m.color.multiplyScalar(.9);const b=new D(g,m);b.castShadow=!0,f.push(b)}),a.visible=!1,f.forEach(p=>s.add(p)),e.worker){const p=new He({color:14201418,roughness:.4,metalness:.15}),g=new D(new It(.17,14,8,0,Math.PI*2,0,Math.PI*.58),p);g.position.set(t,n+1.62,i),s.add(g);const y=new D(new Ke(.24,.24,.025,14),p);y.position.set(t,n+1.61,i),s.add(y);const v=new He({color:13197871,roughness:.65,emissive:5905672,emissiveIntensity:.08}),m=new D(new Re(.38,.42,.24),v);m.position.set(t,n+1.18,i),m.rotation.y=r,s.add(m);for(const b of[.08,-.08]){const M=new D(new Re(.39,.035,.25),new He({color:13227732,roughness:.7}));M.position.set(t,n+1.18+b,i),M.rotation.y=r,s.add(M)}}return Ln(s,t,n+.015,i,.55,.45),f.length}catch{return 0}}const Qw=new hw,Zl=new Map;function wn(s){const e=Ns(`assets/models/${s}`);return Zl.has(e)||Zl.set(e,new Promise((t,n)=>Qw.load(e,t,void 0,n))),Zl.get(e)}async function $n(s,e,t={}){const{x:n=0,y:i=0,z:r=0,ry:o=0,scale:a=1,height:l=1.72,walk:c=null}=t;try{const d=await wn(e),h=dp(d.scene),f=new Un().setFromObject(d.scene),p=f.getSize(new U).y||1.8,g=l/p*a;h.scale.setScalar(g),h.rotation.y=o,h.position.set(n,i-f.min.y*g,r),h.updateMatrixWorld(!0),h.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.frustumCulled=!1,m.material&&(m.material.envMapIntensity=.75))}),s.add(h);const y=c?d.animations.find(m=>m.name.endsWith("|Walk"))||d.animations.find(m=>/Walk/i.test(m.name))||d.animations[0]:d.animations.find(m=>m.name.endsWith("|Idle"))||d.animations.find(m=>/Idle_Neutral/.test(m.name))||d.animations[0];if(y){const m=new tp(h);m.clipAction(y).play(),m.setTime(Math.random()*y.duration),s.userData.mixers=s.userData.mixers||[],s.userData.mixers.push(m)}const v=Ln(s,n,i+.015,r,.62,.58);if(c){const[m,b]=c.from,[M,_]=c.to;h.position.x=m,h.position.z=b,h.rotation.y=Math.atan2(M-m,_-b),s.userData.walkers=s.userData.walkers||[],s.userData.walkers.push({root:h,shadow:v,ax:m,az:b,bx:M,bz:_,speed:c.speed||.55,t:Math.random()*.6,dir:1})}return h}catch(d){return console.warn("character model failed",e,d),null}}async function pp(s,e="dock"){var Ae,Me,Je;const t=s.scene,n=s.renderer,i=s.camera;if(!t||!n)return null;const r=(window.__quality||(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"standard":"high"))==="standard",o=r?"1K":"2K",[a,l,c,d,h,f,p,g,y,v,m,b,M,_,k]=await Promise.all([Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_Color.jpg`,[8,8],!0),Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_NormalGL.jpg`,[8,8]),Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_Roughness.jpg`,[8,8]),Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_Metalness.jpg`,[8,8]),Bn(`${kn}/Metal064_${o}-JPG/Metal064_${o}-JPG_Color.jpg`,[3,3],!0),Bn(`${kn}/Metal064_${o}-JPG/Metal064_${o}-JPG_NormalGL.jpg`,[3,3]),Bn(`${kn}/Metal064_${o}-JPG/Metal064_${o}-JPG_Roughness.jpg`,[3,3]),Bn(`${kn}/CorrugatedSteel007A_${o}-JPG/CorrugatedSteel007A_${o}-JPG_Color.jpg`,[5,2],!0),Bn(`${kn}/CorrugatedSteel007A_${o}-JPG/CorrugatedSteel007A_${o}-JPG_NormalGL.jpg`,[5,2]),Bn(`${kn}/CorrugatedSteel007A_${o}-JPG/CorrugatedSteel007A_${o}-JPG_Roughness.jpg`,[5,2]),Bn(`${kn}/Concrete034_${o}-JPG/Concrete034_${o}-JPG_Color.jpg`,[6,6],!0),Bn(`${kn}/Concrete034_${o}-JPG/Concrete034_${o}-JPG_NormalGL.jpg`,[6,6]),Bn(`${kn}/Concrete034_${o}-JPG/Concrete034_${o}-JPG_Roughness.jpg`,[6,6]),r?Promise.resolve(null):Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_AmbientOcclusion.jpg`,[8,8]),r?Promise.resolve(null):Bn(`${kn}/CorrugatedSteel007A_${o}-JPG/CorrugatedSteel007A_${o}-JPG_AmbientOcclusion.jpg`,[5,2])]);let R=null,N=await new Promise(X=>{new lw().load((window.__quality||(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"standard":"high"))==="standard"?Ns("assets/hdri/NightSkyHDRI003_1K_HDR.exr"):Ns("assets/hdri/NightSkyHDRI003_4K_HDR.exr"),te=>{R=te;const ae=new Oa(n),fe=ae.fromEquirectangular(te);ae.dispose(),X(fe.texture)},void 0,()=>X(null))});if((e==="dock"||e==="bridge")&&R){R.mapping=vo,t.traverse(te=>{var ae,fe;te.isMesh&&((fe=(ae=te.geometry)==null?void 0:ae.parameters)==null?void 0:fe.radius)===260&&(te.visible=!1)});const X=new D(new It(e==="bridge"?105:235,48,24),new qe({map:R,side:_n,fog:!1,color:9083552}));X.rotation.y=1.2,t.add(X),t.userData.nightSky=X}if(e==="dawn"){const X=document.createElement("canvas");X.width=512,X.height=256;const te=X.getContext("2d"),ae=te.createLinearGradient(0,0,0,256);ae.addColorStop(0,"#24384a"),ae.addColorStop(.42,"#6d7f88"),ae.addColorStop(.5,"#f2b57e"),ae.addColorStop(.56,"#b98a6b"),ae.addColorStop(1,"#1c2b31"),te.fillStyle=ae,te.fillRect(0,0,512,256);const fe=new pt(X);fe.mapping=vo,fe.colorSpace=ht;const Ce=new Oa(n),Te=Ce.fromEquirectangular(fe);fe.dispose(),Ce.dispose(),N&&N.dispose(),R&&R.dispose(),N=Te.texture,t.environment=N,t.environmentIntensity=1.25}else N&&(t.environment=N,t.environmentIntensity=.85);const G=jw(),E=new Map,S=(X,te,ae,fe,Ce,Te,V={})=>{var ge,Pe;if(!te||!X.material)return;const oe=X.material.uuid;if(E.has(oe)){X.material=E.get(oe);return}V.ao&&((Pe=(ge=X.geometry)==null?void 0:ge.attributes)!=null&&Pe.uv)&&X.geometry.setAttribute("uv2",X.geometry.attributes.uv);const Ie=new He({map:te,normalMap:ae||null,roughnessMap:fe||null,metalnessMap:Ce||null,aoMap:V.ao||null,aoMapIntensity:V.aoIntensity??.9,color:Te,roughness:V.roughness??.55,metalness:V.metalness??.55,envMapIntensity:V.env??1.1});ae&&Ie.normalScale.set(V.normalScale??.55,V.normalScale??.55),E.set(oe,Ie),X.material=Ie};t.traverse(X=>{if(!X.isMesh||!X.material||!X.material.isMeshStandardMaterial||X.material.transparent||X.material.emissiveIntensity>1.2)return;const te=X.material.color?X.material.color.getHex():0;if(te===2898494||te===3818566||te===5464164)S(X,a,l,c,d,8885914,{roughness:.48,metalness:.66,normalScale:.7});else if(te===13227736||te===9413544||te===14149608)S(X,g,y,v,null,12109513,{roughness:.52,metalness:.45,normalScale:.6,ao:k});else if(te===5982517||te===7162421||te===7158572)S(X,h,f,p,null,10122593,{roughness:.72,metalness:.35});else if(te===5597293||te===6583418||te===5071464)S(X,g,y,v,null,9675944,{roughness:.42,metalness:.7,ao:k});else if(te===3556167||te===2437688)S(X,m,b,M,null,9148570,{roughness:.78,metalness:.2});else if(te===664880||te===465701||te===464155||te===1716280){const ae=X.material.clone();ae.color.setHex(666166),ae.roughness=e==="dawn"?.44:.58,ae.metalness=e==="dawn"?.26:.18,ae.envMapIntensity=.8,ae.normalMap=G,ae.normalScale.set(.35,.35),X.material=ae}});let z=null;if(e==="dock"||e==="dawn"){let X=e==="dawn"?0:-.6;t.traverse(fe=>{var Ce,Te,V;fe.isMesh&&((V=(Te=(Ce=fe.material)==null?void 0:Ce.color)==null?void 0:Te.getHex)==null?void 0:V.call(Te))===666166&&(X=fe.position.y,fe.visible=!1)});const te=new lt(400,400),ae=G.clone();ae.needsUpdate=!0,z=new dw(te,{textureWidth:384,textureHeight:384,waterNormals:ae,sunDirection:e==="dawn"?new U(-.12,.08,-1).normalize():new U(-.4,.6,.6).normalize(),sunColor:e==="dawn"?16751445:1450795,waterColor:e==="dawn"?2308672:463898,distortionScale:e==="dawn"?4.2:5.2,fog:!0,alpha:1,eye:new U(0,5,10)}),z.rotation.x=-Math.PI/2,z.position.y=X+.02,z.material.uniforms.size.value=e==="dawn"?4:3,t.add(z)}n.toneMappingExposure=e==="dawn"?1.28:e==="tank"?1.55:1.5,t.fog.density=e==="dawn"?.0022:e==="bridge"?.014:e==="tank"?.05:.016;const K=new bt;t.add(K);const $=(()=>{const X=document.createElement("canvas");X.width=X.height=32;const te=X.getContext("2d"),ae=te.createRadialGradient(16,16,0,16,16,16);return ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(.4,"rgba(255,255,255,0.45)"),ae.addColorStop(1,"rgba(255,255,255,0)"),te.fillStyle=ae,te.fillRect(0,0,32,32),new pt(X)})(),re=new Ut,we=new Float32Array(260*3);for(let X=0;X<260;X+=1)we[X*3]=(Math.random()-.5)*60,we[X*3+1]=Math.random()*14,we[X*3+2]=(Math.random()-.5)*45;re.setAttribute("position",new an(we,3));const ne=new vr(re,new Us({color:10470348,size:.07,map:$,transparent:!0,opacity:.1,depthWrite:!1,blending:qt}));K.add(ne);const Le=new Ut,ue=new Float32Array(1200*3);for(let X=0;X<1200;X+=1)ue[X*3]=(Math.random()-.5)*80,ue[X*3+1]=Math.random()*30,ue[X*3+2]=(Math.random()-.5)*70;Le.setAttribute("position",new an(ue,3));const Se=(()=>{const X=document.createElement("canvas");X.width=16,X.height=64;const te=X.getContext("2d"),ae=te.createLinearGradient(0,0,0,64);return ae.addColorStop(0,"rgba(255,255,255,0)"),ae.addColorStop(.35,"rgba(255,255,255,0.75)"),ae.addColorStop(1,"rgba(255,255,255,0)"),te.fillStyle=ae,te.fillRect(6,0,3,64),new pt(X)})(),Ne=new Us({color:11455444,size:.32,map:Se,transparent:!0,opacity:0,depthWrite:!1}),je=new vr(Le,Ne);K.add(je);const Ze=e==="bridge",dt=e==="dock"||Ze;Ze&&(Ne.opacity=.4),e==="dock"&&(Ne.opacity=.46);const ye=(()=>{const X=document.createElement("canvas");X.width=1024,X.height=512;const te=X.getContext("2d");te.fillStyle="rgba(24,36,45,0.98)",te.fillRect(0,0,1024,512);for(let fe=0;fe<220;fe+=1){const Ce=Math.random()*1024,Te=10+Math.random()*330,V=40+Math.random()*160,oe=te.createRadialGradient(Ce,Te,0,Ce,Te,V),Ie=Math.random()>.45,ge=.16+Math.random()*.22;oe.addColorStop(0,Ie?`rgba(82,104,118,${ge})`:`rgba(4,8,12,${ge+.16})`),oe.addColorStop(.55,Ie?`rgba(42,58,70,${ge*.5})`:`rgba(4,8,12,${ge*.4})`),oe.addColorStop(1,"rgba(20,30,38,0)"),te.fillStyle=oe,te.fillRect(Ce-V,Te-V,V*2,V*2)}const ae=new pt(X);return ae.wrapS=Vn,ae.colorSpace=ht,ae})(),Ee=new qe({map:ye,side:_n,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),Oe=new D(new It(55,32,20),Ee);Oe.position.y=-6,t.add(Oe);const Ue=new ep(14675702,0);t.add(Ue);const ke=new Ut,Xe=new Float32Array(620*3);for(let X=0;X<620;X+=1){const te=Math.random()*Math.PI*2,ae=Math.random()*.92+.04,fe=180;Xe[X*3]=Math.cos(te)*Math.sqrt(1-ae*ae)*fe,Xe[X*3+1]=ae*fe,Xe[X*3+2]=Math.sin(te)*Math.sqrt(1-ae*ae)*fe}ke.setAttribute("position",new an(Xe,3));const rt=new Us({color:14478578,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:e==="dawn"?0:.8,depthWrite:!1,fog:!1}),yt=new vr(ke,rt);t.add(yt);let et=5+Math.random()*5,wt=0;const j=t.fog?t.fog.color.clone():null,Bt=t.fog?t.fog.density:0,ct=[];if(e==="dock"){const X=new He({color:12109513,roughness:.5,metalness:.5,map:g,normalMap:y,roughnessMap:v}),te=new He({color:10122593,roughness:.72,metalness:.35,map:h,normalMap:f,roughnessMap:p}),ae=new He({color:1318692,roughness:.62,metalness:.55}),fe=new xr(16756848,0);fe.position.set(-30,18,-20),t.add(fe),t.userData.dawnLight=fe;const Ce=Ih(t,{steel:X,rust:te,dark:ae,steelMap:g,steelNormal:y,steelRough:v,deckMap:a,deckNormal:l,deckRough:c});t.userData.heroShip=Ce,Ce.traverse(L=>{var P;L.isMesh&&!((P=L.material)!=null&&P.transparent)&&(L.castShadow=!0)});for(const[L,P,ce,Be]of[[1.5,3.4,2,8]]){const st=new gn(16761466,Be,7,2);st.position.set(L,P,ce),Ce.add(st);const mt=new D(new It(.06,8,6),new qe({color:16769200}));mt.position.set(L,P+.08,ce),Ce.add(mt)}t.traverse(L=>{var ce,Be;if(!L.isMesh||(ce=L.material)!=null&&ce.transparent)return;const P=(Be=L.geometry)==null?void 0:Be.parameters;P&&((P.width>=20||P.height>=10||P.radius>=10)&&(L.receiveShadow=!0),!r&&P.width<=9&&P.height<=9&&P.depth<=9&&(L.castShadow=!0))});const Te=new bt;t.add(Te);const V=X,oe=ae;for(const L of[8.4,12.4])for(const P of[-7.2,-4.8]){const ce=new D(new Re(.22,8.2,.22),V);ce.position.set(L,5.1,P),Te.add(ce)}const Ie=new D(new Re(5.2,.28,.32),V);Ie.position.set(10.4,9.1,-6),Te.add(Ie);const ge=new D(new Re(.6,.4,.7),oe);ge.position.set(9.6,8.8,-6),Te.add(ge);const Pe=new D(new Ke(.02,.02,2.2,6),oe);Pe.position.set(9.6,7.7,-6),Te.add(Pe);const H=new bt;H.position.set(10.2,5.7,-6);const J=new D(new Re(3.2,2.2,2.3),new He({color:4612715,roughness:.7,metalness:.3,map:g,normalMap:y}));H.add(J);for(const L of[-1.1,0,1.1]){const P=new D(new Re(.05,2.15,2.34),ae);P.position.set(L,0,0),H.add(P)}for(const L of[-1.3,1.3])for(const P of[-.9,.9]){const ce=new D(new Ke(.018,.018,2.9,5),ae);ce.position.set(L,2.5,P),H.add(ce)}t.add(H),H.userData.swing=.12;const Q=new He({color:16769712,emissive:16757852,emissiveIntensity:2.2,roughness:.35,metalness:.2}),pe=new D(new Re(.7,.22,.32),Q);pe.position.set(10.4,8.85,-6),t.add(pe);const F=new Qi(16761466,85,32,.58,.62,1.7);F.position.set(10.4,8.8,-6),F.target.position.set(2.5,0,2.5),t.add(F,F.target),t.userData.craneLoad=H;const W=new bt;W.position.set(6.2,1.4,4.8),W.rotation.y=.5;const _e=new D(new Re(1.1,.55,.62),new He({color:12884549,roughness:.6,metalness:.4}));_e.position.y=.42,W.add(_e);const Ve=new D(new Re(.1,1.5,.12),oe);Ve.position.set(-.45,1.1,0),W.add(Ve);for(const L of[-.32,.32]){const P=new D(new Ke(.16,.16,.08,10),oe);P.rotation.x=Math.PI/2,P.position.set(.3,.18,L),W.add(P)}Te.add(W);for(let L=0;L<3;L+=1){const P=new D(new Ke(.28,.28,.78,14),new He({color:L===1?8018491:4413276,roughness:.68,metalness:.42,map:h,normalMap:f}));P.position.set(5.4+L*.62,1.78,3.1+L%2*.56),Te.add(P);for(const Be of[-.24,.24]){const st=new D(new In(.285,.018,5,16),oe);st.rotation.x=Math.PI/2,st.position.set(P.position.x,P.position.y+Be,P.position.z),Te.add(st)}const ce=new D(new Ke(.275,.275,.025,14),oe);ce.position.set(P.position.x,P.position.y+.4,P.position.z),Te.add(ce)}for(let L=0;L<2;L+=1){const P=new D(new In(.42,.09,8,20),new He({color:2570301,roughness:.8}));P.rotation.x=Math.PI/2,P.position.set(-4.2+L*1.1,1.48,5.2),Te.add(P)}const nt=new He({color:8359053,roughness:.86,metalness:.08,map:m,normalMap:b,roughnessMap:M}),it=new D(new Re(100,2.4,4.2),nt);it.position.set(0,.1,-16.5),t.add(it);const Vt=new D(new Re(100,.24,4.6),nt);Vt.position.set(0,1.42,-16.5),t.add(Vt);for(let L=-46;L<=46;L+=7.5){const P=new D(new Ke(.14,.18,.7,8),ae);P.position.set(L,1.8,-15.2),t.add(P)}const ln=new D(new Re(78,1.4,3.2),new He({color:660761,roughness:.95,metalness:.02}));ln.position.set(-48,.1,-66),t.add(ln);for(const[L,P]of[[-80,16726826],[-68,16761978],[-56,16761978],[-44,10477823],[-30,16761978]]){const ce=new D(new It(.08,6,5),new qe({color:P}));ce.position.set(L,1.05,-65.5),t.add(ce)}for(let L=0;L<16;L+=1){const P=new D(new It(.09+L%3*.03,6,5),new qe({color:L%4===0?14283263:16761723}));P.position.set(-58+L*7.6,1.2+L%4*.8,-52-L%3*2.5),t.add(P)}for(const[L,P,ce]of[[-9,11,16726820],[-30,7,3530890],[4,14,16761418]]){const Be=new D(new Ke(.24,.34,.7,10),ae);Be.position.set(L,.25,P),t.add(Be);const st=new D(new It(.12,8,6),new qe({color:ce}));st.position.set(L,.72,P),t.add(st)}const Sn=new He({color:2830900,roughness:.9}),On=(L,P,ce)=>{const Be=L.clone().lerp(P,.5);Be.y-=ce;const st=new Ba([L,Be,P]),mt=new D(new So(st,18,.035,6,!1),Sn);t.add(mt)};On(new U(-31.3,2.7,2),new U(-14.3,1.25,8.6),1.1),On(new U(-16.9,2.7,1.8),new U(-14.2,1.25,8.8),.45);for(const L of[-14,-9,-3,3,9,14])for(const P of[8.8,-9.2]){const ce=new D(new Ke(.2,.26,.5,10),ae);ce.position.set(L,1.3,P),t.add(ce);const Be=new D(new Ke(.3,.3,.1,10),ae);Be.position.set(L,1.55,P),t.add(Be)}const hn=[new He({color:5600896,roughness:.65,metalness:.35,map:g,normalMap:y}),new He({color:9723978,roughness:.7,metalness:.3,map:h,normalMap:f})];for(let L=0;L<3;L+=1){const P=new D(new Re(5.6,2.5,2.3),hn[L%2]);P.position.set(-.5+L*3,2.25,-7.6),t.add(P)}for(let L=-13.5;L<=13.5;L+=3){const P=new D(new Re(.04,1.5,.03),ae);P.position.set(L,.2,10.02),t.add(P)}const Tn=new D(new Re(29,.035,.03),ae);Tn.position.set(0,.42,10.02),t.add(Tn);for(const L of[-10,-5.5,2.5,7.5,12]){const P=new D(new In(.26,.08,8,16),ae);P.position.set(L,.35,10.18),t.add(P)}for(const L of[-2.2,-1.6]){const P=new D(new Ke(.025,.025,1.7,6),X);P.position.set(L,.15,10.16),t.add(P)}for(let L=-.5;L<=.8;L+=.22){const P=new D(new Re(.6,.035,.035),X);P.position.set(-1.9,L,10.16),t.add(P)}const fn=document.createElement("canvas");fn.width=256,fn.height=128;const Qt=fn.getContext("2d");Qt.clearRect(0,0,256,128),Qt.fillStyle="rgba(220,230,232,0.55)",Qt.font="bold 86px sans-serif",Qt.textAlign="center",Qt.textBaseline="middle",Qt.fillText("07",128,66);const En=new pt(fn);En.colorSpace=ht;const ii=new D(new lt(1.8,.9),new qe({map:En,transparent:!0,depthWrite:!1}));ii.position.set(5.2,.25,10.04),t.add(ii);const Yn=(()=>{const L=document.createElement("canvas");L.width=64,L.height=256;const P=L.getContext("2d"),ce=P.createLinearGradient(0,0,0,256);return ce.addColorStop(0,"rgba(255,214,156,0.75)"),ce.addColorStop(.35,"rgba(255,190,120,0.22)"),ce.addColorStop(1,"rgba(255,180,110,0)"),P.fillStyle=ce,P.fillRect(0,0,64,256),new pt(L)})(),Kn=new qe({map:Yn,transparent:!0,opacity:.3,blending:qt,depthWrite:!1,side:xn});for(const[L,P,ce]of[[-12,8,5],[12,8,5],[-8,-8,4],[12,-8,4]]){const Be=new D(new lt(1.1,ce),Kn);Be.rotation.x=-Math.PI/2,Be.position.set(L,1.04,P+ce/2+.2),t.add(Be)}const Xn=new qe({color:13214266,transparent:!0,opacity:.42,depthWrite:!1});for(let L=0;L<10;L+=1){const P=new D(new Re(1.1,.006,.1),Xn);P.position.set(-5+L*1.45,1.036,7.15),t.add(P)}for(let L=0;L<7;L+=1){const P=new D(new lt(.16,1.2),Xn);P.rotation.x=-Math.PI/2,P.rotation.z=.7,P.position.set(-1.2+L*.34,1.037,3.9),t.add(P)}const An=document.createElement("canvas");An.width=256,An.height=128;const $t=An.getContext("2d");$t.clearRect(0,0,256,128),$t.fillStyle="rgba(201,162,58,0.55)",$t.font="bold 92px sans-serif",$t.textAlign="center",$t.textBaseline="middle",$t.fillText("07",128,66);const se=new pt(An);se.colorSpace=ht;const u=new D(new lt(2.2,1.1),new qe({map:se,transparent:!0,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(7.2,1.038,4.6),t.add(u);const x=(()=>{const L=document.createElement("canvas");L.width=L.height=64;const P=L.getContext("2d");return P.strokeStyle="rgba(220,240,244,0.8)",P.lineWidth=2,P.beginPath(),P.arc(32,32,22,0,Math.PI*2),P.stroke(),P.strokeStyle="rgba(220,240,244,0.3)",P.beginPath(),P.arc(32,32,14,0,Math.PI*2),P.stroke(),new pt(L)})(),w=[];for(let L=0;L<34;L+=1){const P=new D(new lt(.26,.26),new qe({map:x,transparent:!0,opacity:0,depthWrite:!1,blending:qt}));P.rotation.x=-Math.PI/2,P.position.set(-13+Math.random()*26,1.041,-8+Math.random()*18),t.add(P),w.push({m:P,phase:Math.random()})}t.userData.splashes=w;const A=(()=>{const L=document.createElement("canvas");L.width=L.height=128;const P=L.getContext("2d");for(let ce=0;ce<22;ce+=1){const Be=20+Math.random()*88,st=20+Math.random()*88,mt=8+Math.random()*30,Ft=P.createRadialGradient(Be,st,0,Be,st,mt);Ft.addColorStop(0,`rgba(6,10,12,${.12+Math.random()*.18})`),Ft.addColorStop(1,"rgba(6,10,12,0)"),P.fillStyle=Ft,P.fillRect(Be-mt,st-mt,mt*2,mt*2)}return new pt(L)})(),C=new qe({map:A,transparent:!0,opacity:.55,depthWrite:!1});for(const[L,P,ce]of[[3,6.5,2.2],[-5,5,1.6],[8,0,1.8],[-2,-4,2.4],[11,7,1.4]]){const Be=new D(new lt(ce*2,ce*2),C);Be.rotation.x=-Math.PI/2,Be.position.set(L,1.037,P),t.add(Be)}const B=(()=>{const L=document.createElement("canvas");L.width=L.height=128;const P=L.getContext("2d"),ce=P.createRadialGradient(64,64,0,64,64,64);ce.addColorStop(0,"rgba(255,244,214,1)"),ce.addColorStop(.18,"rgba(255,204,134,0.8)"),ce.addColorStop(.5,"rgba(255,170,90,0.18)"),ce.addColorStop(1,"rgba(255,160,80,0)"),P.fillStyle=ce,P.fillRect(0,0,128,128);const Be=new pt(L);return Be.colorSpace=ht,Be})(),q=(L,P,ce,Be,st=.85,mt=16762250)=>{const Ft=new ai(new ei({map:B,color:mt,transparent:!0,blending:qt,depthWrite:!1,opacity:st}));Ft.position.set(L,P,ce),Ft.scale.set(Be,Be,1),t.add(Ft)};q(-12,3.55,-8,2.3,.6),q(-12,3.55,8,2.3,.6),q(12,3.55,-8,2.3,.6),q(12,3.55,8,2.3,.6),q(-8,6.2,-8,2.8,.55),no(t,-8,6.2,-8,5.5,.11),no(t,12,3.5,8,3,.07),no(t,-12,3.5,8,2.8,.06);const de=new bt;de.position.set(1.4,1,4.6);for(let L=0;L<3;L+=1){const P=L/3*Math.PI*2,ce=new D(new Ke(.022,.028,1.3,6),ae);ce.position.set(Math.cos(P)*.3,.62,Math.sin(P)*.3),ce.rotation.z=Math.cos(P)*.25,ce.rotation.x=-Math.sin(P)*.25,de.add(ce)}const ie=new D(new Ke(.035,.045,.9,8),X);ie.position.y=.75,de.add(ie);const he=new D(new Re(.34,.24,.2),new He({color:3754832,roughness:.5,metalness:.5}));he.position.set(0,1.26,.04),he.rotation.x=-.35,de.add(he);const le=new D(new lt(.18,.1),new qe({color:16770488}));le.position.set(0,1.24,.15),le.rotation.x=-.35,de.add(le);const ve=new gn(16758903,16,10,2);ve.position.set(0,1.35,.25),de.add(ve),t.add(de),Ln(t,1.4,1.035,4.6,.75,.4);const De=new D(new lt(5.2,5.2),new qe({map:B,color:16763274,transparent:!0,opacity:.16,blending:qt,depthWrite:!1}));De.rotation.x=-Math.PI/2,De.position.set(1.4,1.043,5.6),t.add(De);const Fe=new He({color:7034948,roughness:.85,metalness:.05}),Y=new He({color:5464159,roughness:.8,metalness:.1});for(const[L,P,ce,Be,st,mt]of[[-1.5,2.6,1.5,1,1.5,Fe],[.2,1.8,1.1,.8,1.1,Y],[1,3.2,.9,.65,1.3,Fe],[-3.2,1.2,1.2,.9,1,Y]]){const Ft=new D(new Re(ce,Be,st),mt);Ft.position.set(L,1+Be/2,P),t.add(Ft);const kt=new D(new Re(ce*1.01,.05,st*.2),ae);kt.position.set(L,1+Be*.72,P),t.add(kt)}for(let L=0;L<4;L+=1){const P=new D(new Re(1.5,.1,1.1),Fe);P.position.set(2.9,1.06+L*.12,1.2),t.add(P)}for(const[L,P]of[[-3.6,6],[.4,7.1],[8.2,8]]){const ce=new D(new ms(.16,.52,10),new He({color:13785642,roughness:.7}));ce.position.set(L,1.27,P),t.add(ce)}for(const[L,P,ce]of[[6,1,.55],[6.8,.3,.4]]){const Be=new D(new In(ce,.05,6,22),ae);Be.rotation.x=Math.PI/2,Be.position.set(L,1.06,P),t.add(Be)}const Z=new bt;Z.position.set(8.6,1,2.6);const me=new D(new Re(.9,.7,.55),new He({color:4152419,roughness:.6,metalness:.5}));me.position.y=.55,Z.add(me);for(const L of[-.2,.2]){const P=new D(new Ke(.12,.12,.06,8),ae);P.rotation.x=Math.PI/2,P.position.set(.3,.12,L),Z.add(P)}t.add(Z);const xe=new D(new Ke(.26,.34,.8,12),ae);xe.position.set(7.4,1.4,9.2),t.add(xe);const ot=new D(new Ke(.4,.4,.12,12),ae);ot.position.set(7.4,1.82,9.2),t.add(ot);const $e=new Ba([new U(7.4,1.3,9.2),new U(5.2,.7,10.6),new U(1,1.1,7.2)]),Xt=new D(new So($e,20,.04,6,!1),Sn);t.add(Xt);const Pt=new Qi(16770760,20,28,.42,.7,1.8);Pt.position.set(-14,5.4,7.5),Pt.target.position.set(-23.5,1.6,0),t.add(Pt,Pt.target);const ft=(()=>{const L=document.createElement("canvas");L.width=L.height=64;const P=L.getContext("2d"),ce=P.createRadialGradient(32,32,0,32,32,32);return ce.addColorStop(0,"rgba(190,205,210,0.5)"),ce.addColorStop(.5,"rgba(150,168,176,0.16)"),ce.addColorStop(1,"rgba(140,160,170,0)"),P.fillStyle=ce,P.fillRect(0,0,64,64),new pt(L)})(),Wt=[];for(let L=0;L<12;L+=1){const P=new ai(new ei({map:ft,transparent:!0,depthWrite:!1,opacity:.2,color:7174010}));P.position.set(-24.6+(Math.random()-.5)*.5,5.4+L*.6,1.15+(Math.random()-.5)*.5),P.scale.setScalar(1.4+L*.36),t.add(P),Wt.push({sp:P,speed:.35+Math.random()*.25,phase:Math.random()*6})}t.userData.smokePuffs=Wt;const _t=new bt;_t.position.set(-16.9,1.72,0),_t.rotation.z=-.34;const Ot=new D(new Re(3.8,.12,1.15),new He({color:8161676,roughness:.6,metalness:.5,map:a,normalMap:l,roughnessMap:c}));_t.add(Ot);for(const L of[-.58,.58]){const P=new D(new Re(3.8,.05,.05),X);P.position.set(0,.62,L),_t.add(P);for(const ce of[-1.7,-.6,.5,1.6]){const Be=new D(new Ke(.025,.025,.75,6),X);Be.position.set(ce,.33,L),_t.add(Be)}}t.add(_t),q(-17.4,3.1,1,1.6,.6);for(const L of[-7,-3,2,6]){const P=new D(new Ke(.16,.16,.85,10),ae);P.rotation.x=Math.PI/2,P.position.set(-15.1,.35,L),t.add(P)}const Rt=new xr(9425120,.8);Rt.position.set(-40,10,-24),t.add(Rt);const St=(()=>{const L=document.createElement("canvas");L.width=64,L.height=256;const P=L.getContext("2d"),ce=P.createLinearGradient(0,0,0,256);ce.addColorStop(0,"rgba(255,214,150,0)"),ce.addColorStop(.12,"rgba(255,206,132,0.85)"),ce.addColorStop(.55,"rgba(255,180,96,0.22)"),ce.addColorStop(1,"rgba(255,170,90,0)"),P.fillStyle=ce,P.fillRect(0,0,64,256);const Be=new pt(L);return Be.colorSpace=ht,Be})(),nn=(()=>{const L=document.createElement("canvas");L.width=L.height=128;const P=L.getContext("2d"),ce=P.createRadialGradient(64,64,0,64,64,64);return ce.addColorStop(0,"rgba(190,215,222,0.5)"),ce.addColorStop(.55,"rgba(170,200,210,0.12)"),ce.addColorStop(1,"rgba(160,190,200,0)"),P.fillStyle=ce,P.fillRect(0,0,128,128),new pt(L)})();for(let L=0;L<12;L+=1){const P=new ai(new ei({map:nn,transparent:!0,depthWrite:!1,opacity:.06}));P.position.set(-40+Math.random()*80,.5+Math.random()*1.2,-8+Math.random()*30),P.scale.set(14+Math.random()*12,2.2+Math.random()*1.4,1),t.add(P),ct.push({obj:P,speed:.18+Math.random()*.28})}const Cn=new qe({map:St,transparent:!0,opacity:.42,blending:qt,depthWrite:!1,side:xn});for(const[L,P,ce,Be]of[[-26,8,2.4,16],[-20,12,1.4,10],[-33,3,1.8,13],[22,6,1.5,11],[28,12,1.1,9]]){const st=new D(new lt(ce,Be),Cn);st.rotation.x=-Math.PI/2,st.position.set(L,-.54,P),t.add(st)}const Ni=!((window.__quality||(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"standard":"high"))==="high");await Promise.all([wn("worker1.glb"),wn("worker2.glb"),wn("adventurer.glb"),wn("animated-woman.glb"),wn("business-man.glb"),wn("soldier.glb"),...Ni?[]:[wn("michelle.glb")]]),Ni?await $n(t,"worker2.glb",{x:-12.2,y:1.02,z:2.8,ry:-1.2,height:1.68}):await kh(t,{x:-12.2,y:1.02,z:2.8,ry:-1.2,worker:!0}),await $n(t,"business-man.glb",{x:3.4,y:1.02,z:-1.4,ry:2.6,height:1.78}),await $n(t,"adventurer.glb",{x:.6,y:1.02,z:.4,ry:-1.9,height:1.74}),await $n(t,"worker1.glb",{x:-22.6,y:2.62,z:2.5,ry:.2,height:1.76}),await $n(t,"worker2.glb",{x:-27.2,y:2.62,z:1.2,ry:1.1,height:1.66}),Ni||await kh(t,{x:-10.6,y:1.02,z:4.8,ry:-1.25,worker:!0}),await $n(t,"worker1.glb",{x:-9,y:1.02,z:-8.4,height:1.74,walk:{from:[-9,-8.4],to:[9,-8.4],speed:.5}}),await $n(t,"worker2.glb",{x:9,y:1.02,z:8.4,height:1.66,walk:{from:[9,8.4],to:[-6,8.4],speed:.4}}),Ni?await $n(t,"soldier.glb",{x:-13.2,y:1.02,z:-6.8,ry:1.25,height:1.72}):await Jw(t,{x:-13.2,y:1.02,z:-6.8,ry:1.25,height:1.82}),await Promise.all([wn("crate.glb"),wn("barrel.glb")]),await Kl(t,"crate.glb",{x:7.3,y:1.02,z:-5,ry:.4,size:1.25}),await Kl(t,"crate.glb",{x:8.1,y:1.02,z:-5.4,ry:-.3,size:.95}),await Kl(t,"barrel.glb",{x:9,y:1.02,z:-5.2,ry:.2,size:1.05}),Ln(t,8.6,1.035,-2.8,.55,.5),Ln(t,-22.6,2.585,2.5,.5,.45);for(const[L,P,ce]of[[-1.5,2.6,1.2],[.2,1.8,.9],[1,3.2,.9],[-3.2,1.2,.9],[6.2,4.8,1.3],[8.6,2.6,.8],[5,4,1.1]])Ln(t,L,1.035,P,ce,.4);for(let L=0;L<3;L+=1)Ln(t,-.5+L*3,1.035,-7.6,3,.45);const ys=new bt;ys.position.set(12.2,1,-8.1);const Tu=new D(new Re(6.2,4.4,3.2),new He({color:4611430,roughness:.68,metalness:.3,map:g,normalMap:y,roughnessMap:v}));Tu.position.y=2.2,ys.add(Tu);const Eu=new D(new Re(6.5,.22,3.5),ae);Eu.position.y=4.5,ys.add(Eu);const Au=new D(new lt(2.2,2.8),new He({color:7044224,roughness:.7,metalness:.4}));Au.position.set(-1.1,1.4,1.61),ys.add(Au);const Cu=new D(new lt(1.6,.8),new qe({color:16765850}));Cu.position.set(1.6,2.7,1.61),ys.add(Cu);const Ru=new D(new Re(.9,.5,.3),ae);Ru.position.set(2.2,4,1.62),ys.add(Ru),t.add(ys),q(13.8,3.7,-6.5,2,.4);const wp=new D(new It(220,32,16),new Kt({side:_n,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec3 vP; void main(){
        float h = normalize(vP).y;
        vec3 top = vec3(0.015,0.035,0.065);
        vec3 low = vec3(0.06,0.13,0.16);
        vec3 c = mix(low, top, smoothstep(0.0,0.55,h));
        gl_FragColor = vec4(c, 0.42);
      }`}));t.add(wp);const ns=new bt;ns.position.set(-6,1.02,4.8);const Ya=new D(new Ke(.32,.34,.78,12),new He({color:4862760,roughness:.85,metalness:.4}));Ya.position.y=.39,Ya.material.map=h,ns.add(Ya);const Ka=new D(new In(.32,.035,6,12),ae);Ka.rotation.x=Math.PI/2,Ka.position.y=.79,ns.add(Ka);const bp=(()=>{const L=document.createElement("canvas");L.width=128,L.height=256;const P=L.getContext("2d");P.clearRect(0,0,128,256);const ce=(st,mt,Ft,kt,pn)=>{P.beginPath(),P.moveTo(st,mt),P.bezierCurveTo(st-Ft,mt-kt*.28,st-Ft*1.1,mt-kt*.62,st,mt-kt),P.bezierCurveTo(st+Ft*1.1,mt-kt*.62,st+Ft,mt-kt*.28,st,mt),P.closePath();const si=P.createLinearGradient(st,mt,st,mt-kt);si.addColorStop(0,pn[0]),si.addColorStop(.5,pn[1]),si.addColorStop(1,pn[2]),P.fillStyle=si,P.fill()};ce(64,244,24,150,["rgba(255,236,170,0.95)","rgba(255,160,45,0.75)","rgba(210,40,10,0)"]),ce(46,246,15,110,["rgba(255,220,130,0.8)","rgba(255,120,25,0.55)","rgba(180,30,0,0)"]),ce(82,246,13,128,["rgba(255,230,150,0.8)","rgba(255,140,30,0.55)","rgba(180,30,0,0)"]);const Be=new pt(L);return Be.colorSpace=ht,Be})(),Pu=[];for(let L=0;L<3;L+=1){const P=new ai(new ei({map:bp,transparent:!0,depthWrite:!1,blending:qt,opacity:.8}));P.position.set((L-1)*.08,.75,L%2?.06:-.04),P.scale.set(.55+L*.1,1.05+L*.18,1),ns.add(P),Pu.push(P)}const Lu=[];for(let L=0;L<5;L+=1){const P=new ai(new ei({map:ft,transparent:!0,depthWrite:!1,opacity:.16,color:5859438}));P.position.set((L-2)*.08,1.3+L*.35,L%2?.08:-.05),P.scale.setScalar(.45+L*.12),ns.add(P),Lu.push(P)}const Za=new gn(16742960,18,9,2);Za.position.set(0,1.3,0),ns.add(Za),t.add(ns),t.userData.fire={group:ns,flames:Pu,smoke:Lu,light:Za},Ln(t,-6,1.04,4.8,.7,.4);const Mp=(()=>{const L=document.createElement("canvas");L.width=128,L.height=64;const P=L.getContext("2d");P.fillStyle="#aebdc2",P.fillRect(0,0,128,64);for(let Be=0;Be<18;Be+=1)P.fillStyle=`rgba(105,120,126,${.15+Math.random()*.2})`,P.beginPath(),P.arc(Math.random()*128,Math.random()*64,2+Math.random()*8,0,Math.PI*2),P.fill();const ce=new pt(L);return ce.colorSpace=ht,ce})(),Ja=new D(new It(2.1,24,16),new qe({map:Mp,color:13819875,fog:!1}));Ja.position.set(-40,14,-88),t.add(Ja);const Iu=new D(new It(4,20,14),new qe({color:10470358,transparent:!0,opacity:.04,depthWrite:!1,fog:!1,blending:qt}));Iu.position.copy(Ja.position),t.add(Iu);const _s=new bt;_s.position.set(-14.3,1.02,-6);const Du=new D(new Ke(.12,.15,1.6,10),X);Du.position.y=.8,_s.add(Du);const Nu=new D(new Re(.45,.55,.35),ae);Nu.position.set(0,1.65,0),_s.add(Nu);const Uu=new D(new Re(4.4,.12,.12),new He({color:14210246,roughness:.6}));Uu.position.set(2.2,1.78,0),_s.add(Uu);for(let L=0;L<6;L+=1){const P=new D(new Re(.36,.13,.13),new He({color:L%2?11680300:14210246,roughness:.6}));P.position.set(.4+L*.7,1.78,0),_s.add(P)}t.add(_s);const Do=document.createElement("canvas");Do.width=256,Do.height=128;const Ui=Do.getContext("2d");Ui.fillStyle="#c7a23c",Ui.fillRect(0,0,256,128),Ui.fillStyle="#151b1d",Ui.font="bold 34px 'PingFang SC', sans-serif",Ui.textAlign="center",Ui.textBaseline="middle",Ui.fillText("检查",128,48),Ui.font="bold 18px 'PingFang SC', sans-serif",Ui.fillText("凭证通行",128,88);const Ou=new pt(Do);Ou.colorSpace=ht;const Fu=new D(new lt(.55,.28),new qe({map:Ou}));Fu.position.set(0,1.52,.19),_s.add(Fu);const is=new bt;is.position.set(-10.8,1,-7.6);const ku=new D(new Re(3,2.7,2.3),new He({color:3756634,roughness:.7,metalness:.25,map:g,normalMap:y,roughnessMap:v}));ku.position.y=1.35,is.add(ku);const Bu=new D(new Re(3.3,.18,2.6),ae);Bu.position.y=2.78,is.add(Bu);const zu=new D(new lt(1.3,.72),new qe({color:16766106}));zu.position.set(.1,1.85,1.16),is.add(zu);const No=document.createElement("canvas");No.width=512,No.height=128;const Zn=No.getContext("2d");Zn.fillStyle="#0b1518",Zn.fillRect(0,0,512,128),Zn.strokeStyle="rgba(211,160,95,0.8)",Zn.lineWidth=4,Zn.strokeRect(6,6,500,116),Zn.fillStyle="#e7c98c",Zn.font="bold 52px 'PingFang SC', sans-serif",Zn.textAlign="center",Zn.textBaseline="middle",Zn.fillText("浮 坞 七 号",256,54),Zn.fillStyle="rgba(230,238,236,0.72)",Zn.font="22px sans-serif",Zn.fillText("FLOATING DOCK 07 · 空自试验",256,96);const Hu=new pt(No);Hu.colorSpace=ht;const Gu=new D(new lt(2.7,.68),new qe({map:Hu}));Gu.position.set(0,3.05,1.18),is.add(Gu);const Vu=new D(new lt(.65,1.7),ae);Vu.position.set(-.9,.85,1.165),is.add(Vu);const Uo=document.createElement("canvas");Uo.width=512,Uo.height=128;const Oi=Uo.getContext("2d");Oi.fillStyle="#c7a23c",Oi.fillRect(0,0,512,128),Oi.fillStyle="#161c1e",Oi.fillRect(0,0,512,14),Oi.fillRect(0,114,512,14),Oi.font="bold 38px 'PingFang SC', sans-serif",Oi.textAlign="center",Oi.textBaseline="middle",Oi.fillText("试验区域 · 凭证进入",256,64);const Wu=new pt(Uo);Wu.colorSpace=ht;const Xu=new D(new lt(1.7,.42),new qe({map:Wu}));Xu.position.set(0,1.05,1.17),is.add(Xu),t.add(is),q(-10.7,2.85,-6.4,2.2,.55);const kr=new bt;kr.position.set(-13.2,1,4.2);const qu=new D(new Re(1,.5,.7),ae);qu.position.y=.25,kr.add(qu);const Qa=new D(new Ke(.36,.36,.8,12),X);Qa.rotation.z=Math.PI/2,Qa.position.y=.72,kr.add(Qa);for(let L=0;L<5;L+=1){const P=new D(new In(.37,.025,4,16),new He({color:3881522,roughness:.9}));P.rotation.y=Math.PI/2,P.position.set(-.3+L*.15,.72,0),kr.add(P)}t.add(kr);const ws=new bt;ws.position.set(-38,0,-36),ws.rotation.y=.18;const Sp=new He({color:661020,roughness:.9,metalness:.1}),ju=new D(new Re(30,3.2,6),Sp);ju.position.y=1.6,ws.add(ju);const Yu=new D(new Re(6,6,5),new He({color:1056292,roughness:.85}));Yu.position.set(-10,5.8,0),ws.add(Yu);for(let L=0;L<5;L+=1)for(let P=0;P<2;P+=1){const ce=new D(new Re(3.2,2.2,2.4),new He({color:L%2?3229775:4995888,roughness:.8}));ce.position.set(-4+L*3.5,4.2+P*2.2,0),ws.add(ce)}for(let L=0;L<8;L+=1){const P=new D(new It(.08,6,5),new qe({color:L%3?16761978:11130594}));P.position.set(-13+L*3.7,4.4+L%2*2.2,2.6),ws.add(P)}ws.visible=!1;const Gs=new He({color:858141,roughness:.9,metalness:.15});for(const[L,P,ce]of[[-58,-48,.6],[-14,-56,.55],[34,-52,.58]]){const Be=new bt;Be.position.set(L,0,P),Be.scale.setScalar(ce);for(const kt of[-1,1]){const pn=new D(new Re(.45,17,.45),Gs);pn.position.set(kt*3.2,8.5,0),Be.add(pn)}const st=new D(new Re(8.5,.5,.5),Gs);st.position.y=17,Be.add(st);const mt=new D(new Re(20,.35,.35),Gs);mt.position.set(-5,18.5,0),mt.rotation.z=.22,Be.add(mt);const Ft=new D(new Re(1.3,1.4,1.3),Gs);Ft.position.set(0,16.2,0),Be.add(Ft);for(let kt=0;kt<3;kt+=1){const pn=new D(new It(.12,6,5),new qe({color:kt===0?16726826:16761978}));pn.position.set(-14+kt*6,18.8,.3),Be.add(pn)}t.add(Be)}for(const[L,P]of[[-66,10],[-62,8],[-58,9]]){const ce=new D(new Ke(1.8,1.8,P,12),Gs);ce.position.set(L,P/2,-44),t.add(ce);const Be=new D(new It(1.8,12,6,0,Math.PI*2,0,Math.PI/2),Gs);Be.position.set(L,P,-44),t.add(Be)}new He({color:660505,roughness:.92,metalness:.04}),new He({color:726297,roughness:.86,metalness:.12});for(let L=0;L<6;L+=1){const P=document.createElement("canvas");P.width=256,P.height=512;const ce=P.getContext("2d");ce.fillStyle="#0a1317",ce.fillRect(0,0,256,512),ce.fillStyle="rgba(90,112,120,0.09)";for(let st=0;st<512;st+=36)ce.fillRect(0,st,256,2);for(let st=0;st<256;st+=64)ce.fillStyle="rgba(130,155,162,0.055)",ce.fillRect(st,0,2,512);for(let st=12;st<500;st+=36)for(let mt=10;mt<246;mt+=24){const Ft=Math.random();if(Ft>.62){const kt=Math.random()>.3,pn=.32+Math.random()*.48;ce.fillStyle=kt?`rgba(255,198,128,${pn})`:`rgba(158,214,228,${pn*.7})`,ce.fillRect(mt,st,13,18),Math.random()>.74&&(ce.fillStyle="rgba(4,10,12,0.55)",ce.fillRect(mt,st,6,18))}else Ft>.46&&(ce.fillStyle="rgba(20,34,39,0.65)",ce.fillRect(mt,st,13,18))}const Be=new pt(P);Be.colorSpace=ht,Be.wrapS=Vn,Be.wrapT=Vn}{const L=fp.load(Ns("assets/city/victoria_night_2k.jpg"),bs=>{bs.colorSpace=ht,bs.anisotropy=4}),P=document.createElement("canvas");P.width=16,P.height=256;const ce=P.getContext("2d"),Be=ce.createImageData(16,256);for(let bs=0;bs<256;bs+=1){const Hr=bs/255,Pp=Hr<.16?0:Hr<.34?(Hr-.16)/.18:Hr>.82?Math.max(0,1-(Hr-.82)/.16):1;for(let tl=0;tl<16;tl+=1){const Oo=(bs*16+tl)*4;Be.data[Oo]=Be.data[Oo+1]=Be.data[Oo+2]=255,Be.data[Oo+3]=Math.round(Pp*255)}}ce.putImageData(Be,0,0);const st=new pt(P),mt=new qe({map:L,color:7506060,transparent:!0,alphaMap:st,fog:!1,depthWrite:!1,opacity:1}),Ft=new D(new lt(190,96),mt);Ft.position.set(-6,28,-120),t.add(Ft);const kt=document.createElement("canvas");kt.width=32,kt.height=256;const pn=kt.getContext("2d"),si=pn.createLinearGradient(0,0,0,256);si.addColorStop(0,"rgba(7,21,29,0)"),si.addColorStop(.55,"rgba(7,21,29,0.25)"),si.addColorStop(1,"rgba(7,21,29,0.95)"),pn.fillStyle=si,pn.fillRect(0,0,32,256);const td=new D(new lt(240,70),new qe({map:new pt(kt),transparent:!0,depthWrite:!1,fog:!1}));td.position.set(-8,0,-112),t.add(td)}const Br=new bt;Br.position.set(-54,0,-42);const Ku=new D(new Ke(.7,1.15,9,12),new He({color:9082520,roughness:.7}));Ku.position.y=4.5,Br.add(Ku);for(const[L,P]of[[2.2,11680300],[5.4,11680300],[8,1778728]]){const ce=new D(new Ke(.82,.95,.7,12),new He({color:P,roughness:.65}));ce.position.y=L,Br.add(ce)}const Zu=new D(new Ke(.55,.55,.9,10),new qe({color:16767392}));Zu.position.y=9.1,Br.add(Zu),t.add(Br),q(-54,9.1,-42,5.2,.8);const zr=new bt;zr.position.set(44,0,-46);const Ju=new D(new Re(14,2.4,3.2),new He({color:726812,roughness:.85}));Ju.position.y=1.2,zr.add(Ju);const Qu=new D(new Re(3,2.4,2.2),new He({color:858655,roughness:.85}));Qu.position.set(-2.5,3.2,0),zr.add(Qu);for(let L=0;L<6;L+=1){const P=new D(new It(.07,6,5),new qe({color:L%2?16761978:11130594}));P.position.set(-6+L*2.2,2+L%2*.4,1.7),zr.add(P)}t.add(zr),(()=>{const L=document.createElement("canvas");L.width=L.height=256;const P=L.getContext("2d"),ce=P.createRadialGradient(128,128,0,128,128,128);ce.addColorStop(0,"rgba(255,250,235,1)"),ce.addColorStop(.28,"rgba(238,244,240,0.95)"),ce.addColorStop(.32,"rgba(220,235,240,0.35)"),ce.addColorStop(.6,"rgba(180,210,225,0.1)"),ce.addColorStop(1,"rgba(160,200,220,0)"),P.fillStyle=ce,P.fillRect(0,0,256,256);const Be=new pt(L);return Be.colorSpace=ht,Be})();const Tp=(()=>{const L=document.createElement("canvas");L.width=256,L.height=128;const P=L.getContext("2d");P.fillStyle="#aebec3",P.fillRect(0,0,256,128);for(let Be=0;Be<26;Be+=1){const st=Math.random()*256,mt=12+Math.random()*104,Ft=2+Math.random()*11;P.fillStyle=`rgba(105,121,128,${.12+Math.random()*.28})`,P.beginPath(),P.arc(st,mt,Ft,0,Math.PI*2),P.fill()}for(let Be=0;Be<18;Be+=1){const st=Math.random()*256,mt=10+Math.random()*108,Ft=3+Math.random()*9;P.fillStyle="rgba(225,235,238,0.12)",P.beginPath(),P.arc(st,mt,Ft,0,Math.PI*2),P.fill()}const ce=new pt(L);return ce.colorSpace=ht,ce})(),$a=new D(new It(1.25,28,18),new qe({map:Tp,color:10465464,fog:!1}));$a.position.set(-42,14,-88),t.add($a);const $u=new D(new It(2.4,24,16),new qe({color:10470358,transparent:!0,opacity:.025,depthWrite:!1,fog:!1,blending:qt}));$u.position.copy($a.position),t.add($u);const Ep=(()=>{const L=document.createElement("canvas");L.width=512,L.height=256;const P=L.getContext("2d"),ce=P.createRadialGradient(256,190,0,256,190,250);ce.addColorStop(0,"rgba(255,178,104,0.5)"),ce.addColorStop(.45,"rgba(255,160,84,0.18)"),ce.addColorStop(1,"rgba(255,150,80,0)"),P.fillStyle=ce,P.fillRect(0,0,512,256);const Be=new pt(L);return Be.colorSpace=ht,Be})(),el=new ai(new ei({map:Ep,transparent:!0,opacity:.18,blending:qt,depthWrite:!1,fog:!1}));el.position.set(-6,3,-70),el.scale.set(150,46,1),t.add(el);const Ap=(()=>{const L=document.createElement("canvas");L.width=128,L.height=128;const P=L.getContext("2d"),ce=P.createRadialGradient(64,64,0,64,64,64);return ce.addColorStop(0,"rgba(120,235,255,0.9)"),ce.addColorStop(.4,"rgba(70,200,230,0.25)"),ce.addColorStop(1,"rgba(60,180,220,0)"),P.fillStyle=ce,P.fillRect(0,0,128,128),new pt(L)})();for(const L of[-10,-5,2,7,12]){const P=new D(new lt(3.2,.7),new qe({map:Ap,transparent:!0,opacity:.13,blending:qt,depthWrite:!1}));P.rotation.x=-Math.PI/2,P.position.set(L,1.035,8.9),t.add(P)}t.traverse(L=>{var ce;if(!L.isMesh)return;const P=(ce=L.geometry)==null?void 0:ce.parameters;if(P&&P.width===30&&P.depth===20&&P.height===1.6){const Be=new He({color:2767422,roughness:.34,metalness:.24,map:m,normalMap:b,roughnessMap:M,normalScale:new ze(.9,.9),envMapIntensity:1.15});L.material=Be,L.receiveShadow=!0}});const Cp=new wi({color:726812,roughness:.05,metalness:.45,clearcoat:1,clearcoatRoughness:.1,transparent:!0,opacity:.42,envMapIntensity:1.25,depthWrite:!1});for(const[L,P,ce,Be,st]of[[-5.2,4.6,2.6,1.1,.2],[4,2,1.8,.8,-.4],[9.4,5.2,1.5,.7,.6],[-9,-3.6,2.2,.9,.1],[1.8,7.9,1.2,.55,-.2]]){const mt=new D(new Cr(1,28),Cp);mt.scale.set(ce,Be,1),mt.rotation.x=-Math.PI/2,mt.rotation.z=st,mt.position.set(L,1.041,P),t.add(mt)}for(const[L,P]of[[-8,-7.6],[8.4,6.4],[12,8],[-12,8]]){const ce=new D(new lt(.9,6.2),new qe({map:Kn.map,transparent:!0,opacity:.42,blending:qt,depthWrite:!1}));ce.rotation.x=-Math.PI/2,ce.position.set(L,1.052,P+2.4),t.add(ce)}const Rp=(()=>{const L=document.createElement("canvas");L.width=512,L.height=128;const P=L.getContext("2d");P.clearRect(0,0,512,128),P.strokeStyle="rgba(230,238,236,0.75)",P.lineWidth=4,P.strokeRect(8,8,496,112),P.fillStyle="rgba(230,238,236,0.82)",P.font="bold 46px sans-serif",P.textAlign="left",P.fillText("WH-07",28,60),P.font="24px 'PingFang SC', sans-serif",P.fillText("浮坞七号 · 试验设备",28,98);const ce=new pt(L);return ce.colorSpace=ht,ce})(),ed=new Ar({color:659989,transparent:!0,opacity:.22});t.traverse(L=>{var st,mt,Ft;if(!L.isMesh||!((st=L.geometry)!=null&&st.parameters)||(mt=L.material)!=null&&mt.transparent||(Ft=L.material)!=null&&Ft.map)return;const P=L.geometry.parameters;if(!(P.width>=.45&&P.width<=7&&P.height>=.3&&P.height<=3.4&&P.depth>=.45&&P.depth<=7)||L.position.x<-18||L.position.x>16||L.position.z<-12||L.position.z>10.5)return;const ce=L.material.clone();ce.normalMap=y,ce.roughnessMap=v,ce.normalScale=new ze(1.15,1.15),ce.roughness=.92,ce.metalness=Math.min(.1,ce.metalness??.1),ce.envMapIntensity=.35,L.material=ce;const Be=new fu(new Jy(L.geometry),ed);if(Be.position.copy(L.position),Be.rotation.copy(L.rotation),Be.scale.copy(L.scale),t.add(Be),P.height>=.7){const kt=new D(new Re(P.width*1.015,.035,P.depth*1.015),new He({color:1516070,roughness:1,metalness:0,envMapIntensity:0}));kt.position.set(L.position.x,L.position.y+P.height/2+.018,L.position.z),kt.rotation.copy(L.rotation),t.add(kt)}if(P.width>=1.8&&P.height>=.75&&L.position.z>2.5){const kt=new D(new lt(Math.min(1.9,P.width*.55),.42),new qe({map:Rp,transparent:!0,opacity:.62,depthWrite:!1}));if(kt.position.set(L.position.x-P.width*.16,L.position.y+P.height*.12,L.position.z+P.depth/2+.012),kt.rotation.copy(L.rotation),t.add(kt),P.width>=3)for(const pn of[-.25,.25]){const si=new D(new Re(.035,P.height*.78,.03),ed);si.position.set(L.position.x+P.width*pn,L.position.y+.02,L.position.z+P.depth/2+.02),t.add(si)}}})}else if(e==="tank"){t.traverse(Y=>{var me,xe,ot,$e;Y.type==="GridHelper"&&(Y.visible=!1),Y.isMesh&&((ot=(xe=(me=Y.material)==null?void 0:me.color)==null?void 0:xe.getHex)==null?void 0:ot.call(xe))===666166&&(Y.visible=!1);const Z=($e=Y.geometry)==null?void 0:$e.parameters;Y.isMesh&&Z&&Z.width===100&&Z.height===100&&(Y.visible=!1)});const X=new He({color:8161932,roughness:.58,metalness:.05,map:m,normalMap:b,roughnessMap:M});X.normalScale.set(.35,.35);const te=new He({color:9083292,roughness:.4,metalness:.7,map:g,normalMap:y,roughnessMap:v}),ae=new He({color:5596778,roughness:.45,metalness:.75}),fe=new He({color:1055005,roughness:.6,metalness:.55});t.add(new $f(5470602,660504,1.25));const Ce=new xr(10339538,1.1);Ce.position.set(-4,8,10),t.add(Ce);const Te=new D(new Re(44,.3,34),X);Te.position.set(0,-.32,0),t.add(Te),Ln(t,-.8,-.16,0,1,.5),Ln(t,.8,-.16,0,1,.5),Ln(t,-3,-.16,2.3,.9,.4);for(const[Y,Z,me,xe]of[[0,5.5,30,.35],[0,-5.5,30,.35],[-14.5,0,.35,11],[14.5,0,.35,11]]){const ot=new D(new Re(me,.5,xe),X);ot.position.set(Y,-.05,Z),t.add(ot)}const V=new D(new Re(44,10,.4),X);V.position.set(0,4,-5.6),t.add(V);for(const Y of[-16,16]){const Z=new D(new Re(.4,10,24),X);Z.position.set(Y,4,-2),t.add(Z)}for(const Y of[-7.5,7.5]){const Z=new D(new Re(.1,.1,.5),fe);Z.position.set(Y,4.6,-5.3),t.add(Z);const me=new D(new ms(.4,.32,12,1,!0),te);me.position.set(Y,4.42,-4.95),t.add(me);const xe=new D(new It(.13,10,8),new qe({color:16767398}));xe.position.set(Y,4.36,-4.95),t.add(xe);const ot=new gn(16763278,55,20,2);ot.position.set(Y,4.2,-4.7),t.add(ot)}for(const Y of[2.2,3]){const Z=new D(new Ke(.16,.16,23,14),ae);Z.rotation.z=Math.PI/2,Z.position.set(0,Y,-5.25),t.add(Z)}for(const Y of[-8,-4.8,2.2,7.4]){const Z=new D(new Ke(.13,.13,5.4,12),ae);Z.position.set(Y,2.4,-5.28),t.add(Z)}for(const[Y,Z]of[[-4.8,2.9],[2.2,2.9],[-7.9,1.8]]){const me=new D(new In(.26,.04,8,18),fe);me.position.set(Y,Z,-5),t.add(me);for(let xe=0;xe<3;xe+=1){const ot=new D(new Re(.48,.03,.03),fe);ot.rotation.z=xe/3*Math.PI,me.add(ot)}}for(const[Y,Z]of[[-2.8,1.9],[5,1.7]]){const me=new D(new Ke(.22,.22,.08,20),te);me.rotation.x=Math.PI/2,me.position.set(Y,Z,-5.02),t.add(me)}for(const Y of[-.8,.8]){const Z=new D(new Ke(.09,.09,5.2,10),ae);Z.rotation.x=Math.PI/2,Z.position.set(Y,.42,-2.8),t.add(Z);const me=new D(new It(.13,10,8),ae);me.position.set(Y,.42,-5.35),t.add(me)}const oe=(()=>{const Y=document.createElement("canvas");Y.width=512,Y.height=160;const Z=Y.getContext("2d");Z.fillStyle="#c7a23c",Z.fillRect(0,0,512,160),Z.fillStyle="#151b1d",Z.fillRect(0,0,512,18),Z.fillRect(0,142,512,18),Z.font="bold 52px 'PingFang SC', sans-serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillText("闭环水箱 · 高压",256,62),Z.font="bold 30px 'PingFang SC', sans-serif",Z.fillText("非授权禁止操作",256,112);const me=new pt(Y);return me.colorSpace=ht,me})(),Ie=new D(new lt(2.2,.7),new qe({map:oe}));Ie.position.set(-4.9,2.5,-5.38),t.add(Ie);for(const Y of[-1.4,1.4]);for(const Y of[-6,-2,2,6]){const Z=new D(new Re(.26,4.6,.26),te);Z.position.set(Y,2.2,-4.4),t.add(Z)}for(const[Y,Z,me]of[[4.15,-1.4,.13],[4.15,1.4,.1],[3.95,0,.08]]){const xe=new D(new Ke(me,me,16,10),ae);xe.rotation.z=Math.PI/2,xe.position.set(0,Y,Z),t.add(xe)}for(const[Y,Z]of[[-2.4,-1.9],[2.4,-1.9],[-2.4,1.9],[2.4,1.9]]){const me=new D(new Ke(.035,.035,1.1,6),te);me.position.set(Y,.55,Z),t.add(me)}for(const Y of[-1.9,1.9]){const Z=new D(new Re(4.8,.04,.04),te);Z.position.set(0,1.1,Y),t.add(Z);const me=new D(new Re(4.8,.03,.03),te);me.position.set(0,.62,Y),t.add(me)}const ge=new bt;ge.position.set(-3,0,2.3);for(let Y=0;Y<3;Y+=1){const Z=new D(new Ke(.035,.05,2,6),fe);Z.position.set(Math.cos(Y*2.09)*.42,.9,Math.sin(Y*2.09)*.42),Z.rotation.z=Math.cos(Y*2.09)*.22,Z.rotation.x=-Math.sin(Y*2.09)*.22,ge.add(Z)}const Pe=new D(new Re(.5,.3,.28),fe);Pe.position.set(0,2.05,0),ge.add(Pe);const H=new D(new lt(.42,.24),new qe({color:16769720}));H.position.set(0,2.05,.15),ge.add(H);const J=new gn(16763018,45,14,2);J.position.set(0,2,.4),ge.add(J),t.add(ge);const Q=new bt;Q.position.set(2.35,-.16,-2.9);const pe=new D(new Re(1.5,.28,.9),fe);pe.position.y=.14,Q.add(pe);const F=new D(new Ke(.28,.28,.7,14),te);F.rotation.z=Math.PI/2,F.position.set(-.2,.52,0),Q.add(F);const W=new D(new Ke(.34,.34,.55,14),ae);W.rotation.z=Math.PI/2,W.position.set(.55,.52,0),Q.add(W);const _e=new D(new Ke(.1,.1,2.2,10),ae);_e.rotation.x=Math.PI/2,_e.position.set(.55,.72,-1),Q.add(_e),t.add(Q);const Ve=new bt;Ve.position.set(4.4,-.16,-4.7);const nt=new D(new Re(1.1,1.7,.55),new He({color:4873570,roughness:.55,metalness:.5,map:g,normalMap:y}));nt.position.y=.85,Ve.add(nt);for(let Y=0;Y<5;Y+=1){const Z=new D(new Re(.06,.04,.02),new qe({color:Y===0?16730674:Y===1?7332e3:16760938}));Z.position.set(-.32+Y*.16,1.22,.29),Ve.add(Z)}const it=new D(new lt(.55,.28),new qe({color:1127482}));it.position.set(0,.88,.285),Ve.add(it),t.add(Ve);for(let Y=0;Y<10;Y+=1){const Z=new D(new lt(.3,.12),new qe({color:Y%2?14201406:1449247}));Z.rotation.x=-Math.PI/2,Z.position.set(-1.55+Y*.32,-.065,1.18),t.add(Z)}const Vt=new D(new lt(.95,.6),new qe({color:1318948}));Vt.rotation.x=-Math.PI/2,Vt.position.set(2.3,-.158,2.35),t.add(Vt);for(let Y=0;Y<5;Y+=1){const Z=new D(new Re(.9,.01,.025),fe);Z.position.set(2.3,-.15,2.12+Y*.11),t.add(Z)}const ln=new D(new Ke(.1,.1,.55,10),new He({color:11022886,roughness:.5,metalness:.3}));ln.position.set(-3.9,.27,-3.6),t.add(ln),await wn("worker1.glb"),await $n(t,"worker1.glb",{x:3.6,y:-.16,z:.8,ry:2.9,height:1.74});for(let Y=0;Y<4;Y+=1){const Z=-6.2+Y*.55,me=new D(new Ke(.08,.08,4.4,10),ae);me.position.set(Z,2.2,-5.25),t.add(me);const xe=new D(new In(.2,.035,6,14),fe);xe.position.set(Z,2.4,-5),t.add(xe);for(let ot=0;ot<3;ot+=1){const $e=new D(new Re(.34,.025,.025),fe);$e.rotation.z=ot/3*Math.PI,xe.add($e)}}const Sn=new bt;Sn.position.set(-4.2,-.16,-3.4);const On=new D(new Re(1.5,1.25,.7),new He({color:3557197,roughness:.6,metalness:.45,map:g,normalMap:y}));On.position.y=.62,Sn.add(On);const hn=new D(new Re(1.35,.5,.08),fe);hn.position.set(0,1,.38),hn.rotation.x=-.35,Sn.add(hn);const Tn=new D(new lt(.7,.3),new qe({color:1923936}));Tn.position.set(-.15,1.05,.43),Tn.rotation.x=-.35,Sn.add(Tn);for(let Y=0;Y<5;Y+=1){const Z=new D(new Re(.05,.035,.02),new qe({color:Y===0?16734778:16760938}));Z.position.set(.25+Y%3*.1,1.06+Math.floor(Y/3)*.08,.43),Sn.add(Z)}t.add(Sn);const fn=document.createElement("canvas");fn.width=512,fn.height=256;const Qt=fn.getContext("2d"),En=Qt.createLinearGradient(0,0,0,256);En.addColorStop(0,"#08141d"),En.addColorStop(.55,"#12313c"),En.addColorStop(1,"#071016"),Qt.fillStyle=En,Qt.fillRect(0,0,512,256);for(let Y=0;Y<22;Y+=1){const Z=20+Math.random()*470,me=150+Math.random()*40;Qt.fillStyle=`rgba(255,196,122,${.25+Math.random()*.5})`,Qt.fillRect(Z,me,2+Math.random()*4,2+Math.random()*3)}Qt.fillStyle="rgba(150,205,220,0.15)";for(let Y=0;Y<10;Y+=1)Qt.fillRect(0,180+Y*7,512,1);const ii=new pt(fn);ii.colorSpace=ht;const Yn=new D(new lt(2.4,1.2),new qe({map:ii}));Yn.position.set(-6.6,2.35,-5.56),t.add(Yn);const Kn=new D(new Re(2.6,1.4,.08),fe);Kn.position.set(-6.6,2.35,-5.6),t.add(Kn);const Xn=new gn(9423064,14,7,2);Xn.position.set(-6.4,2.2,-5),t.add(Xn);const An=new bt;An.position.set(-7,-.16,-5.55);const $t=new D(new Re(1.25,2.4,.1),fe);$t.position.y=1.2,An.add($t);const se=new D(new lt(.95,2.05),new qe({color:16761978}));se.position.set(0,1.18,.06),An.add(se);const u=new gn(16758903,22,8,2);u.position.set(0,1.6,.8),An.add(u),t.add(An);const x=new D(new Re(16,.16,1.2),te);x.position.set(0,2.85,-4.7),t.add(x);for(const Y of[-7,-3.5,0,3.5,7]){const Z=new D(new Re(.12,3.3,.12),te);Z.position.set(Y,1.45,-4.7),t.add(Z)}for(const Y of[-5.25,-4.15]){const Z=new D(new Re(16,.04,.04),te);Z.position.set(0,3.75,Y),t.add(Z);for(let me=-7.6;me<=7.6;me+=1.6){const xe=new D(new Ke(.025,.025,.9,6),te);xe.position.set(me,3.3,Y),t.add(xe)}}for(const Y of[-6.2,-2.2,2.2,6.2]){const Z=new D(new Ke(.08,.08,14,8),ae);Z.rotation.z=Math.PI/2,Z.position.set(0,3.22,-5.3+Y*.02),t.add(Z)}const w=new D(new It(.13,10,8),new qe({color:16742954}));w.position.set(5.8,3.2,-5.25),t.add(w);const A=new gn(16742954,14,6,2);A.position.copy(w.position),t.add(A),await $n(t,"worker1.glb",{x:-3.1,y:2.95,z:-4.65,ry:2.6,height:1.7});const C=new bt;C.position.set(0,3.05,.6);const B=new D(new Ke(.012,.012,1.4,6),fe);B.position.y=1.05,C.add(B);const q=new D(new ms(.45,.36,16,1,!0),te);q.position.y=.26,C.add(q);const de=new D(new It(.16,10,8),new qe({color:16769200}));de.position.y=.12,C.add(de);const ie=new gn(16763274,34,13,2);ie.position.y=0,C.add(ie),t.add(C);const he=(()=>{const Y=document.createElement("canvas");Y.width=Y.height=128;const Z=Y.getContext("2d"),me=Z.createRadialGradient(64,64,0,64,64,64);me.addColorStop(0,"rgba(255,244,214,1)"),me.addColorStop(.2,"rgba(255,208,140,0.75)"),me.addColorStop(.55,"rgba(255,180,100,0.16)"),me.addColorStop(1,"rgba(255,170,90,0)"),Z.fillStyle=me,Z.fillRect(0,0,128,128);const xe=new pt(Y);return xe.colorSpace=ht,xe})(),le=(Y,Z,me,xe,ot)=>{const $e=new ai(new ei({map:he,transparent:!0,blending:qt,depthWrite:!1,opacity:ot}));$e.position.set(Y,Z,me),$e.scale.setScalar(xe),t.add($e)};le(0,2.9,.6,3.2,.9),no(t,0,2.9,.6,2.2,.1),le(-7.5,4.32,-4.9,2.6,.8),le(7.5,4.32,-4.9,2.6,.8);const ve=new gn(12572896,22,12,2);ve.position.set(2.5,2.2,3.4),t.add(ve);const De=new gn(16761994,26,10,2);De.position.set(-2.6,1.5,2.8),t.add(De);const Fe=(()=>{const Y=document.createElement("canvas");Y.width=Y.height=64;const Z=Y.getContext("2d"),me=Z.createRadialGradient(32,32,0,32,32,32);return me.addColorStop(0,"rgba(220,240,244,0.55)"),me.addColorStop(.5,"rgba(190,220,228,0.12)"),me.addColorStop(1,"rgba(180,210,220,0)"),Z.fillStyle=me,Z.fillRect(0,0,64,64),new pt(Y)})();for(let Y=0;Y<7;Y+=1){const Z=new ai(new ei({map:Fe,transparent:!0,depthWrite:!1,opacity:.22}));Z.position.set((Math.random()-.5)*3.2,1.6+Math.random()*2.4,(Math.random()-.5)*1.6),Z.scale.setScalar(1.1+Math.random()*1.2),t.add(Z)}}else if(e==="bridge"){const X=new He({color:9082520,roughness:.7,metalness:.1,map:m,normalMap:b,roughnessMap:M}),te=new He({color:8230043,roughness:.46,metalness:.62,map:g,normalMap:y,roughnessMap:v}),ae=new He({color:923676,roughness:.6,metalness:.5}),fe=new D(new Re(30,12,.5),X);fe.position.set(0,5,-9.5),t.add(fe);for(let ge=0;ge<6;ge+=1){const Pe=new D(new lt(1.5,.9),new qe({color:10470600}));Pe.position.set(-10+ge*4,5.4+ge%2*1.6,-9.22),t.add(Pe);const H=new D(new Re(1.7,1.05,.06),ae);H.position.set(-10+ge*4,5.4+ge%2*1.6,-9.28),t.add(H)}for(let ge=-14;ge<=14;ge+=3){const Pe=new D(new Re(.04,11,.04),ae);Pe.position.set(ge,4.8,-9.24),t.add(Pe)}for(const ge of[-4.5,4.5]){const Pe=new D(new lt(2.4,3),new He({color:5202278,roughness:.7,metalness:.4}));Pe.position.set(ge,1.5,-9.23),t.add(Pe);for(let J=0;J<8;J+=1){const Q=new D(new Re(2.4,.02,.02),ae);Q.position.set(ge,.5+J*.36,-9.21),t.add(Q)}const H=new D(new Re(.5,.15,.2),new qe({color:16767392}));H.position.set(ge,4.5,-9.18),t.add(H)}for(const[ge,Pe]of[[-6.6,5.9],[6.6,5.9],[-6.6,-2.4],[6.6,-2.4]]){const H=new D(new Re(.22,5.8,.22),te);H.position.set(ge,2.9,Pe),t.add(H)}const Ce=new D(new Re(12,.16,9),te);Ce.position.set(0,5.82,1.6),t.add(Ce);const Te=new D(new Re(12,.34,.16),ae);Te.position.set(0,5.62,6.08),t.add(Te);for(const ge of[5.7,2.2,-1.3]){const Pe=new D(new Re(11.6,.2,.2),te);Pe.position.set(0,5.55,ge),t.add(Pe)}const V=(()=>{const ge=document.createElement("canvas");ge.width=ge.height=128;const Pe=ge.getContext("2d"),H=Pe.createRadialGradient(64,64,0,64,64,64);H.addColorStop(0,"rgba(255,246,220,1)"),H.addColorStop(.18,"rgba(255,214,150,0.8)"),H.addColorStop(.5,"rgba(255,180,100,0.16)"),H.addColorStop(1,"rgba(255,170,90,0)"),Pe.fillStyle=H,Pe.fillRect(0,0,128,128);const J=new pt(ge);return J.colorSpace=ht,J})(),oe=(ge,Pe,H,J,Q=.7)=>{const pe=new ai(new ei({map:V,transparent:!0,blending:qt,depthWrite:!1,opacity:Q}));pe.position.set(ge,Pe,H),pe.scale.setScalar(J),t.add(pe)};for(const[ge,Pe]of[[-.5,3.4],[3.9,.4]]){const H=new D(new Ke(.012,.012,2.1,6),ae);H.position.set(ge,4.75,Pe),t.add(H);const J=new D(new ms(.42,.3,14,1,!0),ae);J.position.set(ge,3.72,Pe),t.add(J);const Q=new D(new It(.1,10,8),new qe({color:16770749}));Q.position.set(ge,3.5,Pe),t.add(Q);const pe=new gn(16763794,42,11,2);pe.position.set(ge,3.44,Pe),t.add(pe),oe(ge,3.5,Pe,2,.8),no(t,ge,3.5,Pe,2.4,.09)}const Ie=new Qi(16766630,55,9,.55,.6,1.8);Ie.position.set(.5,4.7,2.6),Ie.target.position.set(0,.9,1.1),t.add(Ie,Ie.target);for(let ge=0;ge<5;ge+=1){const Pe=new D(new Ke(.05,.05,10.4,8),ae);Pe.rotation.z=Math.PI/2,Pe.position.set(0,5.5,-4.9+ge*.24),t.add(Pe)}for(const[ge,Pe]of[[-4.7,.8],[4.7,-.6]]){const H=new D(new Ke(.015,.015,1.8,5),ae);H.position.set(ge,4.6,Pe),t.add(H);const J=new D(new In(.12,.03,6,10,Math.PI*1.5),ae);J.position.set(ge,3.7,Pe),t.add(J)}await Promise.all([wn("worker1.glb"),wn("worker2.glb")]),await $n(t,"worker2.glb",{x:-2.6,y:.21,z:2.8,ry:2.3,height:1.68}),await $n(t,"worker1.glb",{x:5.2,y:.21,z:-1.1,ry:-1.2,height:1.76}),Ln(t,-2.6,.215,2.8,.55,.55),Ln(t,5.2,.215,-1.1,.55,.45),Ln(t,0,.215,1.3,1.1,.5),Ln(t,4.15,.215,1.55,.9,.5);for(const[ge,Pe,H,J]of[[-.5,3,2.4,.9],[3.2,1,1.8,.6],[-2.6,2,1.2,.45]]){const Q=new D(new lt(H,J),new qe({map:V,transparent:!0,opacity:.12,blending:qt,depthWrite:!1}));Q.rotation.x=-Math.PI/2,Q.position.set(ge,.216,Pe),t.add(Q)}}else if(e==="dawn"){const X=(()=>{const V=document.createElement("canvas");V.width=256,V.height=128;const oe=V.getContext("2d");for(let Pe=0;Pe<26;Pe+=1){const H=Math.random()*256,J=24+Math.random()*76,Q=18+Math.random()*46,pe=oe.createRadialGradient(H,J,0,H,J,Q);pe.addColorStop(0,"rgba(255,225,198,0.5)"),pe.addColorStop(.6,"rgba(245,205,175,0.18)"),pe.addColorStop(1,"rgba(240,200,170,0)"),oe.fillStyle=pe,oe.fillRect(H-Q,J-Q,Q*2,Q*2)}oe.globalCompositeOperation="destination-in";const Ie=oe.createRadialGradient(128,64,18,128,64,128);Ie.addColorStop(0,"rgba(0,0,0,1)"),Ie.addColorStop(.62,"rgba(0,0,0,0.65)"),Ie.addColorStop(1,"rgba(0,0,0,0)"),oe.fillStyle=Ie,oe.fillRect(0,0,256,128),oe.globalCompositeOperation="source-over";const ge=new pt(V);return ge.colorSpace=ht,ge})();for(let V=0;V<7;V+=1){const oe=new ai(new ei({map:X,transparent:!0,depthWrite:!1,opacity:.9,fog:!1}));oe.position.set(-90+V*30,8+V%3*5,-120-V%4*12),oe.scale.set(45+V%3*18,12+V%2*5,1),t.add(oe),ct.push({obj:oe,speed:.24+V%3*.1})}(()=>{const V=document.createElement("canvas");V.width=256,V.height=64;const oe=V.getContext("2d"),Ie=oe.createLinearGradient(0,0,0,64);return Ie.addColorStop(0,"rgba(255,196,142,0)"),Ie.addColorStop(.7,"rgba(255,188,132,0.35)"),Ie.addColorStop(1,"rgba(255,205,155,0.6)"),oe.fillStyle=Ie,oe.fillRect(0,0,256,64),new pt(V)})(),t.traverse(V=>{var Ie;const oe=(Ie=V.geometry)==null?void 0:Ie.parameters;V.isMesh&&oe&&(oe.width===5&&oe.height===3.4&&oe.depth===4||oe.width===3.7&&oe.height===2.2)&&(V.visible=!1)});const te=document.createElement("canvas");te.width=te.height=512;const ae=te.getContext("2d");ae.clearRect(0,0,512,512),ae.translate(256,256);for(let V=0;V<28;V+=1){const oe=Math.random()*Math.PI*2,Ie=120+Math.random()*160,ge=2+Math.random()*6,Pe=.03+Math.random()*.07;ae.save(),ae.rotate(oe);const H=ae.createLinearGradient(30,0,Ie,0);H.addColorStop(0,`rgba(255,214,160,${Pe})`),H.addColorStop(1,"rgba(255,214,160,0)"),ae.fillStyle=H,ae.fillRect(30,-ge/2,Ie,ge),ae.restore()}const fe=new pt(te);fe.colorSpace=ht;const Ce=new ai(new ei({map:fe,transparent:!0,opacity:.5,blending:qt,depthWrite:!1,fog:!1}));Ce.position.set(-10,7.5,-165),Ce.scale.set(95,95,1),t.add(Ce);const Te=((Ae=s.state)==null?void 0:Ae.ship)==="departing"||((Me=s.state)==null?void 0:Me.ship)==="returning";if(Te){t.traverse(pe=>{pe.isGroup&&pe.children.length>10&&Math.abs(pe.position.z+2)<.6&&(pe.visible=!1)});const V=new He({color:10466232,roughness:.5,metalness:.45,map:g,normalMap:y,roughnessMap:v}),oe=new He({color:9069132,roughness:.75,metalness:.3,map:h,normalMap:f,roughnessMap:p}),Ie=new He({color:1252898,roughness:.65,metalness:.5}),ge=Ih(t,{steel:V,rust:oe,dark:Ie,steelMap:g,steelNormal:y,steelRough:v,deckMap:a,deckNormal:l,deckRough:c});ge.position.set(-22,.25,2),ge.scale.setScalar(1.22),ge.rotation.y=-.06,t.userData.heroDeparting=Te;const Pe=(()=>{const pe=document.createElement("canvas");pe.width=512,pe.height=128;const F=pe.getContext("2d"),W=F.createLinearGradient(0,0,512,0);W.addColorStop(0,"rgba(225,240,242,0.55)"),W.addColorStop(.25,"rgba(210,230,235,0.28)"),W.addColorStop(1,"rgba(200,225,232,0)"),F.fillStyle=W,F.fillRect(0,0,512,128);for(let _e=0;_e<90;_e+=1){const Ve=Math.random()*512,nt=30+Math.random()*70,it=2+Math.random()*9,Vt=F.createRadialGradient(Ve,nt,0,Ve,nt,it);Vt.addColorStop(0,"rgba(235,248,250,0.18)"),Vt.addColorStop(1,"rgba(235,248,250,0)"),F.fillStyle=Vt,F.fillRect(Ve-it,nt-it,it*2,it*2)}return new pt(pe)})(),H=new D(new lt(20,6.5),new qe({map:Pe,transparent:!0,opacity:1,blending:qt,depthWrite:!1}));H.rotation.x=-Math.PI/2,H.rotation.z=Math.PI,H.position.set(-2.5,.16,5),H.renderOrder=6,t.add(H),t.userData.heroWake=H;const J=(()=>{const pe=document.createElement("canvas");pe.width=512,pe.height=64;const F=pe.getContext("2d"),W=F.createLinearGradient(0,0,512,0);return W.addColorStop(0,"rgba(255,220,170,0)"),W.addColorStop(.45,"rgba(255,226,180,0.5)"),W.addColorStop(.55,"rgba(255,226,180,0.5)"),W.addColorStop(1,"rgba(255,220,170,0)"),F.fillStyle=W,F.fillRect(0,0,512,64),new pt(pe)})(),Q=new D(new lt(120,2.2),new qe({map:J,transparent:!0,opacity:.35,blending:qt,depthWrite:!1,fog:!1}));Q.position.set(-10,7.5,-166),t.add(Q)}await wn("worker1.glb"),await $n(t,"worker1.glb",{x:-7.5,y:2.18,z:-2,ry:-1.4,height:1.72})}if(e==="dock"&&s.setState){const X=s.setState.bind(s),te=new Qe(9083552),ae=new Qe(14723710),fe=n.toneMappingExposure,Ce=Te=>{const V=Math.max(0,Math.min(1,Te||0));t.userData.nightSky&&t.userData.nightSky.material.color.copy(te).lerp(ae,V*.8),t.userData.dawnLight&&(t.userData.dawnLight.intensity=V*1.5),n.toneMappingExposure=fe+V*.12};s.setState=function(Te){X(Te),Te&&Te.dawn!==void 0&&Ce(Te.dawn)},Ce(((Je=s.state)==null?void 0:Je.dawn)??0)}const ut=[],tt=[];t.traverse(X=>{var te,ae;(te=X.userData)!=null&&te.spin&&ut.push(X),((ae=X.userData)==null?void 0:ae.blink)!==void 0&&tt.push(X)});const Mt=t.userData.smokePuffs||[];let We=0,I=!1,T=null,ee=null,be=0;return r||(n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0),{setStorm(X){I=!!X,Ne.opacity=I?.55:Ze?.12:0,Ee.opacity=I?1:0,ne.material.opacity=I?.02:e==="dock"?.04:.08,rt.opacity=I||e==="dawn"?0:.8,t.fog&&(I?(t.fog.color.copy(j).lerp(new Qe(330254),.72),t.fog.density=Bt+.007):(t.fog.color.copy(j),t.fog.density=Bt))},update(X){We+=X,G.offset.x=We*.004,G.offset.y=We*.007,z&&(z.material.uniforms.time.value=We*.35),ne.rotation.y=We*.01,ne.position.y=Math.sin(We*.12)*.3,Oe.rotation.y=We*.004;for(const V of ut)V.rotation.y+=X*V.userData.spin;for(const V of tt)V.visible=Math.sin(We*2.2+V.userData.blink)>-.15;for(const V of Mt)V.sp.position.y+=X*V.speed,V.sp.position.x+=X*.32,V.sp.position.y>14&&(V.sp.position.y=6.2,V.sp.position.x=-24.6+(Math.random()-.5)*.5),V.sp.material.opacity=.2*Math.max(0,1-(V.sp.position.y-6)/7.5);for(const V of ct)V.obj.position.x+=X*V.speed,V.obj.position.x>48&&(V.obj.position.x=-48);for(const V of t.userData.walkers||[]){const oe=V.bx-V.ax,Ie=V.bz-V.az,ge=Math.hypot(oe,Ie)||1;V.t+=X*V.speed*V.dir/ge,V.t>=1&&(V.t=1,V.dir=-1),V.t<=0&&(V.t=0,V.dir=1),V.root.position.x=V.ax+oe*V.t,V.root.position.z=V.az+Ie*V.t,V.root.rotation.y=Math.atan2(oe*V.dir,Ie*V.dir),V.shadow.position.x=V.root.position.x,V.shadow.position.z=V.root.position.z}for(const V of t.userData.mixers||[])V.update(X);for(const V of t.userData.people||[]){V.group.position.y=V.baseY+Math.sin(We*1.25+V.phase)*.006,V.head.rotation.y=Math.sin(We*.45+V.phase)*.16;for(const oe of V.arms)oe.rotation.z=oe.userData.baseZ+Math.sin(We*.7+V.phase)*.02}for(const V of t.userData.splashes||[]){V.phase+=X*.9,V.phase>1&&(V.phase=0,V.m.position.x=-13+Math.random()*26,V.m.position.z=-8+Math.random()*18);const oe=.2+V.phase*.75;V.m.scale.set(oe,oe,oe),V.m.material.opacity=.22*(1-V.phase)}const te=t.userData.fire;te&&(te.light.intensity=16+Math.sin(We*13)*3+Math.sin(We*21.7)*2,te.flames.forEach((V,oe)=>{V.scale.y=.95+oe*.16+Math.sin(We*9+oe*2)*.12,V.material.opacity=.65+Math.sin(We*11+oe)*.15}),te.smoke.forEach((V,oe)=>{V.position.y+=X*(.25+oe*.04),V.position.x+=X*.08,V.position.y>3.2&&(V.position.y=1.3),V.material.opacity=.15*Math.max(0,1-(V.position.y-1.3)/2)}));const ae=t.userData.craneLoad;ae&&(ae.rotation.z=Math.sin(We*.6)*.012,ae.rotation.x=Math.sin(We*.45+1)*.008);const fe=document.getElementById("title-screen"),Ce=fe&&!fe.classList.contains("leaving")?"title":document.querySelector(".chapter-card")?"chapter":document.querySelector(".dialogue")?"dialogue":null;if(Ce!==T){T&&ee&&i.position.copy(ee),T=Ce,ee=Ce?i.position.clone():null,be=0;for(const V of t.userData.walkers||[])V.root.visible=Ce!=="title"}if(Ce&&ee)if(be+=X,Ce==="title")i.position.x=ee.x+Math.sin(be*.1)*1.1,i.position.z=ee.z+Math.cos(be*.075)*.55;else if(Ce==="chapter"){const V=Math.min(1,be/4),oe=V*V*(3-2*V);i.position.x=ee.x-oe*1.4,i.position.z=ee.z-oe*1.8}else{const V=Math.min(1,be/2.2),oe=V*V*(3-2*V),Ie=new U;i.getWorldDirection(Ie),i.position.copy(ee).addScaledVector(Ie,(e==="bridge"?.22:.42)*oe)}const Te=t.userData.heroShip;if(Te){Te.position.y=1.2+Math.sin(We*.65)*.035,Te.rotation.z=Math.sin(We*.48)*.006;const V=Te.userData.searchLight,oe=Te.userData.searchTarget;V&&oe&&(oe.position.x=8+Math.sin(We*.18)*9,oe.position.z=12+Math.cos(We*.13)*8,oe.updateMatrixWorld(),Te.userData.aimBeam&&Te.userData.aimBeam());const Ie=Te.userData.flag;if(Ie&&(Ie.rotation.y=.2+Math.sin(We*1.8)*.12),t.userData.heroDeparting){Te.position.x-=X*.055;const ge=t.userData.heroWake;ge&&(ge.position.x=Te.position.x+19.5)}}if(I?(et-=X,et<=0&&(wt=1,et=5+Math.random()*6),wt=Math.max(0,wt-X*5.5),Ue.intensity=wt*wt*4.2):Ue.intensity=0,I||dt){const V=je.geometry.attributes.position;for(let oe=0;oe<V.count;oe+=1){let Ie=V.getY(oe)-X*30;Ie<0&&(Ie=30),V.setY(oe,Ie),V.setX(oe,V.getX(oe)+X*4)}V.needsUpdate=!0}},dispose(){G.dispose(),z&&(z.geometry.dispose(),z.material.dispose()),N&&N.dispose(),R&&R.dispose()}}}const wu="sb_chapter3_save_v2";function bu(s,e,t,n){try{localStorage.setItem(wu,JSON.stringify({game:JSON.parse(JSON.stringify(s)),phase:e,clockMinutes:t,visual:n,at:Date.now()}))}catch{}}function $w(){try{const s=localStorage.getItem(wu);if(!s)return null;const e=JSON.parse(s);return!e||!e.game||!e.phase?null:e}catch{return null}}function mp(){try{localStorage.removeItem(wu)}catch{}}let xt=null,jn=null,Jl=!1,Ti=!1;try{Ti=localStorage.getItem("sb_muted")==="1"}catch{}const za=[];let fo=null;function po(s){const e=s.sampleRate*6,t=s.createBuffer(1,e,s.sampleRate),n=t.getChannelData(0);let i=0;for(let r=0;r<e;r+=1){const o=Math.random()*2-1;i=(i+.02*o)/1.02,n[r]=i*3.4}return t}function gp(){if(Jl)return;const s=window.AudioContext||window.webkitAudioContext;if(!s)return;Jl=!0;try{xt=new s}catch{Jl=!1;return}jn=xt.createGain(),jn.gain.value=Ti?0:.55,jn.connect(xt.destination),document.addEventListener("visibilitychange",()=>{xt&&(document.hidden?xt.suspend().catch(()=>{}):xt.resume().catch(()=>{}))});const e=xt.createBufferSource();e.buffer=po(xt),e.loop=!0;const t=xt.createBiquadFilter();t.type="lowpass",t.frequency.value=420;const n=xt.createGain();n.gain.value=.09,e.connect(t).connect(n).connect(jn),e.start();const i=xt.createBufferSource();i.buffer=po(xt),i.loop=!0;const r=xt.createBiquadFilter();r.type="highpass",r.frequency.value=900;const o=xt.createGain();o.gain.value=.018,i.connect(r).connect(o).connect(jn),i.start(),za.length=0;const a=xt.createBiquadFilter();a.type="lowpass",a.frequency.value=620;const l=xt.createGain();l.gain.value=.05,a.connect(l).connect(jn),[55,82.5,110].forEach((y,v)=>{const m=xt.createOscillator();m.type=v===2?"triangle":"sine",m.frequency.value=y,m.detune.value=(v-1)*4;const b=xt.createGain();b.gain.value=v===1?.32:.45,m.connect(b).connect(a),m.start(),za.push({osc:m,gain:b})}),setInterval(()=>{if(!xt||Ti||document.hidden)return;const y=xt.currentTime,v=xt.createOscillator(),m=xt.createGain();v.type="sawtooth",v.frequency.setValueAtTime(170+Math.random()*90,y),v.frequency.exponentialRampToValueAtTime(60,y+.45),m.gain.setValueAtTime(1e-4,y),m.gain.exponentialRampToValueAtTime(.018,y+.03),m.gain.exponentialRampToValueAtTime(1e-4,y+.55),v.connect(m).connect(jn),v.start(y),v.stop(y+.6)},13e3);const c=xt.createBufferSource();c.buffer=po(xt),c.loop=!0;const d=xt.createBiquadFilter();d.type="highpass",d.frequency.value=1800,fo=xt.createGain(),fo.gain.value=0,c.connect(d).connect(fo).connect(jn),c.start();const h=xt.createOscillator();h.type="sine",h.frequency.value=48;const f=xt.createGain();f.gain.value=.035,h.connect(f).connect(jn),h.start();const p=xt.createOscillator();p.frequency.value=.06;const g=xt.createGain();g.gain.value=.012,p.connect(g).connect(f.gain),p.start()}function Wn(s="tick"){if(!xt||Ti)return;const e=xt.currentTime;if(s==="thunder"){const c=xt.createBufferSource();c.buffer=po(xt);const d=xt.createBiquadFilter();d.type="lowpass",d.frequency.value=160;const h=xt.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.14,e+.08),h.gain.exponentialRampToValueAtTime(1e-4,e+1.4),c.connect(d).connect(h).connect(jn),c.start(e),c.stop(e+1.5);return}if(s==="radio"){const c=xt.createBufferSource();c.buffer=po(xt);const d=xt.createBiquadFilter();d.type="bandpass",d.frequency.value=1500,d.Q.value=1.4;const h=xt.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.06,e+.02),h.gain.exponentialRampToValueAtTime(1e-4,e+.35),c.connect(d).connect(h).connect(jn),c.start(e),c.stop(e+.4);return}const t=xt.createOscillator(),n=xt.createGain(),i={tick:[520,"square",.045,.12],clunk:[92,"sine",.16,.22],step:[72,"sine",.09,.1],valve:[160,"sawtooth",.07,.28],bell:[880,"sine",.06,1.2],alarm:[660,"square",.08,.28],horn:[110,"sine",.1,1.6]}[s]||[520,"square",.045,.12],[r,o,a,l]=i;t.type=o,t.frequency.setValueAtTime(r,e),s==="valve"&&t.frequency.exponentialRampToValueAtTime(70,e+l),s==="alarm"&&t.frequency.exponentialRampToValueAtTime(320,e+l),s==="bell"&&t.frequency.exponentialRampToValueAtTime(440,e+l),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(a,e+.012),n.gain.exponentialRampToValueAtTime(1e-4,e+l),t.connect(n).connect(jn),t.start(e),t.stop(e+l+.05)}function Dr(s){if(!xt||!za.length)return;const e=s==="tense"?[49,73.4,98]:s==="dawn"?[65.4,98,130.8]:[55,82.5,110];za.forEach((t,n)=>{t.osc.frequency.setTargetAtTime(e[n],xt.currentTime,1.2)})}function Bh(s){!xt||!fo||fo.gain.setTargetAtTime(s?.05:0,xt.currentTime,.8)}function e2(){Ti=!Ti;try{localStorage.setItem("sb_muted",Ti?"1":"0")}catch{}return jn&&xt&&jn.gain.linearRampToValueAtTime(Ti?0:.55,xt.currentTime+.4),Ti}function t2(){return Ti}const Mu={tank:0,watch:!1,bridge:0,lamp:!1,abort:!1,lottery:!1,gate:!1,ship:"docked",dawn:0},O={game:Gh(),scene:null,sceneName:null,raf:0,last:0,busy:!1,fx:null,visual:{...Mu}},$i={minutes:240},n2=()=>localStorage.getItem("sb_quality")||(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"standard":"high");window.__quality=n2();const Vi={frames:0,elapsed:0,lowered:!1};function vp(s){var t;O.raf=requestAnimationFrame(vp);const e=Math.min((s-O.last)/1e3,.05);if(O.last=s,O.scene&&O.scene.update&&O.scene.update(e),O.fx&&O.fx.update&&O.fx.update(e),Vi.frames+=1,Vi.elapsed+=e,Vi.elapsed>=2.5){const n=Vi.frames/Vi.elapsed;!Vi.lowered&&n<42&&((t=O.scene)!=null&&t.renderer)&&(Vi.lowered=!0,O.scene.renderer.setPixelRatio(1),console.info("[perf] lowered pixel ratio to 1.0")),Vi.frames=0,Vi.elapsed=0}}O.last=performance.now();O.raf=requestAnimationFrame(vp);window.addEventListener("resize",()=>{O.scene&&O.scene.resize&&O.scene.resize()});function Su(s,e,t={}){var i,r;O.scene&&O.scene.dispose&&O.scene.dispose(),at.stage.innerHTML="";const n=s(at.stage,t);return O.scene=n,O.sceneName=e,O.fx&&((r=(i=O.fx).dispose)==null||r.call(i),O.fx=null),pp(n,e).then(o=>{O.scene===n&&(O.fx=o)}),n}function xs(s=!1){jh(),O.scene&&O.scene.dispose(),at.stage.innerHTML="",s&&(O.visual={...Mu});try{O.scene=q_(at.stage,{})}catch(t){console.warn("3D unavailable, falling back to text",t),O.scene=null,at.stage.innerHTML='<div class="stage-fallback">3D 场景无法初始化。<br />你仍然可以继续文字流程；请检查浏览器是否启用了 WebGL。</div>';return}O.sceneName="dock",O.scene.setState(O.visual),O.scene.focus("overview");const e=O.scene;pp(e,"dock").then(t=>{O.scene===e&&(O.fx=t)}),O.scene.onPick(t=>{O.busy||i2(t)})}function i2(s){if(!O.scene)return;const e={tank:{title:"闭环水箱",body:"两个水箱，一套闭环。提前启用要两个潮周期；第三班以后就来不及标定。",tag:"记录会读作：远驻准备"},bridge:{title:"接驳桥",body:"坞和船之间唯一的硬连接。返港要它，公用泊位也要它。收回它，船才走得掉。",tag:"记录会读作：返港准备"},lamp:{title:"归泊灯",body:"岸上最亮的一盏。灯亮着，整片海都知道船要回来。",tag:"记录会读作：返港准备"},abort:{title:"中止柄",body:"把柄交给周岚，她就能真的把船停下来。她会不会拉，不看你签了什么，看你怎么对她。",tag:"记录会读作：授权前提"},lottery:{title:"公用泊位公示板",body:"抽签名单要当众上墙。普通人上船，是第三种合法用途。",tag:"记录会读作：公用泊位"},ship:{title:"望海号",body:"六十米，民用试验船，没有武器。它还没有离开过岸。",tag:"公开记录会替它记住今晚"}};e[s]&&dm(e[s]),O.scene.focus(s),O.scene.pulse(s),setTimeout(()=>O.scene&&O.scene.focus("overview"),4200)}function _i(){const s=O.game.shifts.filter((i,r)=>i&&O.game.locked[r]).length,e=$i.minutes,t=String(Math.floor(e/60)).padStart(2,"0"),n=String(e%60).padStart(2,"0");wr({clock:e<=0?"天亮了":`距天亮 ${t}:${n}`,count:s,visible:!0,chapter:"第四班以前"}),um(O.game)}function s2(s){var e;if($i.minutes=Math.max(0,$i.minutes-s),O.sceneName==="dock"&&((e=O.scene)!=null&&e.setState)){const t=Math.min(.55,.03+(240-$i.minutes)/240*.5);O.visual.dawn=t,O.scene.setState({dawn:t})}_i()}function xp(){O.game=Gh(),$i.minutes=240,_i()}const Io=s=>new Promise(e=>setTimeout(e,s)),Ci=s=>{var e;return(e=document.getElementById("letterbox"))==null?void 0:e.classList.toggle("on",s)},yp=()=>{document.body.classList.add("shake"),setTimeout(()=>document.body.classList.remove("shake"),420)},r2={tank:"你把阀轮转了四圈。水从坞下的暗管里涌上来，带着铁锈味。两个水箱开始变重。",watch:"夜班名单一盏一盏亮起来。十二个人留在船上，岸上的床空着。",bridge:"桥面伸出去，咬住船边的卡口。你蹲下来，在标定线上画了一道粉笔印。",lamp:"归泊灯亮了。光柱扫过海面，惊起一只看不见的水鸟。",abort:"你把中止柄从调度台上取下来，交到周岚手里。她掂了掂，没有说话。",lottery:"抽签箱打开。名字一张一张写上公示板。有人问：今晚真的能上船吗？"},o2={tank:{tank:1},watch:{watch:!0},bridge:{bridge:1},lamp:{lamp:!0},abort:{abort:!0},lottery:{lottery:!0}};function a2(s){const e=o2[s];if(e&&Object.assign(O.visual,e),!O.scene)return;O.scene.setState(O.visual);const t=ui[s].hotspot;O.scene.focus&&O.scene.focus(t==="ship"?"ship":t),O.scene.pulse&&O.scene.pulse(t),setTimeout(()=>{O.scene&&O.scene.focus&&O.scene.focus("overview")},2600)}async function l2(){await Os(350);let s;try{const e=await Yc(()=>import("./tank-DvvCCwXY.js"),[],import.meta.url);s=Su(e.createTankScene,"tank")}catch(e){console.warn("tank scene unavailable",e),await Zi(350);return}s.setState({level:0,valveOpen:!1,pressure:0,dawn:.05}),s.focus&&s.focus("tanks"),await Zi(350),await At("转动阀轮。水从坞下的暗管里涌上来，带着铁锈味。",{hold:0}),await new Promise(e=>{let t=!1;s.onInteract&&s.onInteract(n=>{n==="valve"&&!t&&(t=!0,e())}),setTimeout(()=>{t||(t=!0,e())},9e3)}),Wn("valve"),s.setState({valveOpen:!0}),s.focus&&s.focus("valve"),await new Promise(e=>{const t=performance.now(),n=setInterval(()=>{const i=Math.min(1,(performance.now()-t)/1500);s.setState({level:i,pressure:.15+i*.75}),i>=1&&(clearInterval(n),e())},50)}),await Io(700),Eo(),await Os(350),xs(!1),O.scene&&O.scene.focus&&O.scene.focus("tank"),await Zi(350)}async function c2(s){if(!O.busy){O.busy=!0,Eo();for(const e of s){Wn("clunk"),O.game.locked[e]=!0,on("shift_execute",{index:e,action:O.game.shifts[e]}),s2(60);const t=O.game.shifts[e];_i(),t==="tank"&&await l2(),a2(t),await At(`<span class="em">${["第一班","第二班","第三班","第四班"][e]}</span> · ${ui[t].name}<br />${r2[t]}`,{hold:2100}),Is(`公开记录已写入：${ui[t].log}`,3200),await Io(500)}O.busy=!1}}function u2(){const s=O.game;if(!s.declared)return"你还没申报用途。<br /><b>记录会替你说话。</b>";const e={yuan:"远驻",fan:"返港",public:"公用泊位"}[s.declared],t={abort:"后两班必须把中止柄交给周岚。",returnProof:"后两班必须补齐接驳桥与归泊灯。",publicProof:"后两班必须补齐桥、中止柄与抽签。",finishYuan:"后两班必须补齐夜班与中止柄。",lateYuan:"夜班和中止柄都没赶上。剩下两个班次补不齐，远驻已经来不及。",latePublic:"桥、柄、签一件都没落下。后两班补不齐三件，公用泊位已经来不及。",record:"按公开记录办。"}[s.condition],n=s.condition==="lateYuan"||s.condition==="latePublic";return`你已申报：<b>${e}</b>${t?`<br /><span class="${n?"late-warn":""}">${n?"⚠ ":""}条件：${t}</span>`:""}`}function To(s,e,t,n,i){_i(),O.scene&&O.scene.focus&&O.scene.focus("overview"),rm({state:O.game,start:s,end:e,title:t,kicker:n,note:e<=1?"点设备再点班次；点已排班次可撤回。执行后邵平会复核。":"天亮前只剩两个班次。点设备再点班次；点已排班次可撤回。",intent:u2(),executeLabel:i,onPlace:(r,o)=>{const a=Fp(O.game,r,o);return a.ok&&(_i(),Wn("tick")),a},onUnplace:r=>{const o=kp(O.game,r);if(o&&o.ok&&(_i(),o.cleared&&o.cleared.length)){const a=o.cleared.map(l=>ui[l.action].short).join("、");Is(`接驳桥撤下，${a}也一并撤下。`,2800)}return o&&o.ok},onExecute:async()=>{await c2(s===0?[0,1]:[2,3]),s===0?(await f2(),await p2(),await m2(),await g2()):await C2()}})}async function d2(){gp(),Dr("night"),Ci(!0),O.scene&&O.scene.focus&&(O.scene.focus("ship",.9),setTimeout(()=>O.scene&&O.scene.focus("overview",9),800)),document.getElementById("title-screen").classList.add("leaving"),await Io(400),await om(),wr({visible:!0,clock:"距天亮 04:00",count:0}),await At("危机纪元十二年。浮坞七号。",{hold:2200}),await At("你是顾苇。浮坞七号的见习调度员。",{hold:2600}),await At("船叫望海。它还没有离开过岸。",{hold:2600}),await At("天亮前还有四个班次。四个班之后，邵平会来查公开记录。",{hold:3200}),await At("你手里有六个开关。每班只能动一个。",{hold:2600}),Ci(!1),O.game.intent=await Jh(),on("intent",{intent:O.game.intent});const s=await am();Dp(O.game,s),on("note",{choice:s}),await At(s==="follow"?"你把条子折好，放进内袋。纸边硌着肋骨。":s==="report"?"你把条子交给邵平。他看完，折回原样，什么也没说。":"火苗舔掉最后一行字。你听见自己的呼吸。",{hold:2600}),_i(),await cm(),O.game.permitSign=await lm(),on("permit",{sign:O.game.permitSign});const t=O.game.permitSign==="name"?"你在许可上写下自己的名字。纸很薄，笔尖划破了一点。":O.game.permitSign==="anon"?"你写下“值班调度”。四个字，谁都可能是你。":"邵平签了字。他把笔递回来时，看了你一眼。";await At(t,{hold:2600}),bu(O.game,"plan1",$i.minutes,O.visual),To(0,1,"排班 · 前两班","潮位还够。先动哪两件？","执行前两班")}async function h2(){O.scene&&O.scene.focus("overview"),await At("第三班前。老纪在调度台边等你。<br />他在浮坞干了二十二年。",{hold:2800});const s=await Ge({speaker:"老纪",role:"浮坞老工人",line:"我闺女在抽签名单上。她不是船员，可她会看泵、会做饭。<br />你要是报远驻——能不能带上她？",choices:[{value:"board",label:"让她上船。",desc:"周岚会记住。公开记录多一行，第四班潮窗少十秒。"},{value:"refuse",label:"名单不能改。",desc:"周岚会记住。潮窗不变。"},{value:"self",label:"让她自己决定。",desc:"不写进公开记录。周岚会多看你一眼。"}]});Bp(O.game,s),on("old_ji",{choice:s}),_i(),await Ge({speaker:"老纪",role:"浮坞老工人",line:s==="board"?"老纪把一张皱巴巴的名单塞给你。<br />周岚在远处看着，没说话。":s==="refuse"?"老纪点点头，把名单折回去。<br />周岚转过身，去检查缆绳。":"老纪愣了一下，然后笑了。<br />“她自己的事，让她自己说。”"}),s==="board"?await Ge({speaker:"周岚",role:"夜班领班",line:"你把她写在公开记录上，邵平天亮就会看到。<br />她会晕船。你最好记得这一点。"}):s==="refuse"?await Ge({speaker:"周岚",role:"夜班领班",line:"老纪在浮坞干了二十二年。<br />你拒绝的不是一张名单。"}):await Ge({speaker:"纪小雨",role:"抽签名单上的人",line:"我自己说。<br />我不需要谁替我签字——但我要知道船往哪儿开。"})}async function f2(){await At("第二班结束前，周岚站在舱门口点名。",{hold:2200});const s=await mm();O.game.rollCall=s,on("roll_call",{name:s,correct:s==="老吴"}),s==="老吴"?(vn(O.game,.03),await Ge({speaker:"周岚",role:"夜班领班",line:"老吴没应。<br />他在二号舱，我去看。"}),await At("老吴从二号舱爬上来，手上有水。",{hold:2200})):(vn(O.game,-.03),await Ge({speaker:"周岚",role:"夜班领班",line:"不是他。<br />老吴没应。你连自己班上的人都记不住。"}))}async function p2(){await At("第二班结束前，周岚在压载舱口蹲了下来。",{hold:2400});const s=await Ge({speaker:"周岚",role:"夜班领班",line:"二号压载舱渗水。<br />补，还是记一笔继续？",choices:[{value:"fix",label:"补。",desc:"花时间，但船底不会带伤出港。"},{value:"log",label:"记一笔，继续。",desc:"不耽误潮位，但周岚会记住。"}]});s==="fix"?(O.game.leakFixed=!0,vn(O.game,.05),await Ge({speaker:"周岚",role:"夜班领班",line:"给我十分钟。<br />你去盯排班。"})):(O.game.leakIgnored=!0,vn(O.game,-.1),await Ge({speaker:"周岚",role:"夜班领班",line:"好。<br />我记在值班日志上。你也签个字。"})),on("leak",{choice:s})}async function m2(){if(Dr("tense"),Wn("radio"),await At("调度台上的电话响了。没有来电显示。",{hold:2400}),O.game.luojiNote==="report"){await Ge({speaker:"电话那头",role:"没有落款的声音",line:"邵平在你旁边吗？<br />……那就算了。"}),O.game.luojiCall="hungup";return}const s=await Ge({speaker:"电话那头",role:"没有落款的声音",line:O.game.luojiNote==="follow"?"顾苇。你收到我的条子了。<br />望海号今晚会离开岸吗？":"顾苇。望海号今晚会离开岸吗？",choices:[{value:"yes",label:"“会。”",desc:"给他一个明确的答复。"},{value:"deny",label:"“它只是一次试验。”",desc:"把问题推回程序。"},{value:"why",label:"“你为什么关心一条民用船？”",desc:"先问他的理由。"}]});O.game.luojiCall=s,await Ge({speaker:"电话那头",role:"没有落款的声音",line:s==="yes"?"“好。<br />别在记录上留你的名字。”":s==="deny"?"“试验也会留下航迹。<br />你比我清楚。”":"“因为舰队不会允许一艘船自己决定去哪儿。<br />而普通人需要一条不需要许可的路。”"}),await At("电话挂断了。忙音比说话声更长。",{hold:2200})}async function g2(){var a,l;if(O.busy=!0,Dr("tense"),Ci(!0),O.scene){O.scene.focus("overview",1.6),(l=(a=O.scene).playBoarding)==null||l.call(a);for(let c=0;c<5;c+=1)setTimeout(()=>Wn("step"),350+c*900)}await At("第二班结束。潮位开始退。<br />邵平上了坞。",{hold:3200}),Ci(!1);const s=mo(O.game,2);let e;s.yuan>=2?e='水箱、夜班。前两班你就把船往岸外推。<span class="em">你想让它走。</span>':s.fan>=2?e="桥、灯。前两班你都在准备让它回来。":s.yuan>=1&&s.fan>=1?e="一份记录里有两个方向。你还没决定，还是不想让我知道？":s.yuan===1?e="你先动了一件远驻的东西。剩下那一件呢？":s.fan===1?e="你给返港留了一步。另一只脚呢？":e="前两班，你什么都没动。天亮之前，你打算让这艘船做什么？",await Ge({speaker:"邵平",role:"现场复核员",line:e});let t=null;const n=O.game.shifts.slice(0,2),i=n.includes("tank"),r=!n.includes("watch")&&!n.includes("abort"),o=!["bridge","lottery","abort"].some(c=>n.includes(c));for(;!t;){const c=mo(O.game,2);if(await Ge({speaker:"邵平",role:"现场复核员",line:`记录现在读作：<span class="em">远驻 ${c.yuan} · 返港 ${c.fan} · 授权 ${c.law}</span>。<br />你要报哪一种用途？`,choices:[{value:"yuan",label:"远驻：让它离开岸，自己过一夜。",desc:i?r?"夜班和中止柄都没赶上；选它也只能按记录走。":"需要水箱、夜班，以及交给乘员组的中止柄。":"水箱没在前两班启用，潮周期已经不够了。"},{value:"fan",label:"返港：让它出去，再回来。",desc:"需要接驳桥与归泊灯。"},{value:"public",label:"公用泊位：把泊位让给抽签的人。",desc:o?"桥、柄、签一件都没落下；两个班次补不齐，选它也只能按记录走。":"需要接驳桥、中止柄与公开抽签。"},{value:"none",label:"不申报。记录写什么，就是什么。",desc:"邵平会按记录自行判断。"}]}).then(f=>{t=f}),t==="none"){rd(O.game,null),await Ge({speaker:"邵平",role:"现场复核员",line:"那我按记录办。天亮之前，别再让我看见两套说法。"});break}const d=rd(O.game,t);if(on("declare",{declared:t,condition:d.condition,ok:d.ok}),!d.ok){t=null,await Ge({speaker:"邵平",role:"现场复核员",line:d.why});continue}let h;d.condition==="abort"?h="后两班，把中止柄交给周岚。否则我当场否决。":d.condition==="finishYuan"?h="你手上还缺证据。后两班补夜班，再把柄交给周岚。":d.condition==="lateYuan"?h="夜班和中止柄都没赶上。天亮前只剩两个班次，补不齐了。<br />远驻——已经来不及。按记录走。":d.condition==="latePublic"?h="桥、柄、签，一件都没落下。两个班次补不齐三样。<br />公用泊位已经来不及了。按记录走。":d.condition==="returnProof"&&d.skeptical?h="前两班的记录里，没有一样东西是往岸上回的。要我怎么信你？<br />后两班补桥和灯。记录里要是还留着远驻的准备，我会取消。":d.condition==="returnProof"?h="桥和灯还没齐。后两班补齐。":d.condition==="publicProof"?h="公用泊位要桥、要柄、要名单。后两班把这三样摆到桌面上。":d.condition==="record"?h="那我按记录办。天亮见。":h="记录够了。后两班随你，但别再动新的方向。",await Ge({speaker:"邵平",role:"现场复核员",line:h}),await Ge({speaker:"邵平",role:"现场复核员",line:'还有一句，不是复核。<br />你把船当什么，它就会变成什么。<span class="em">别把别人当开关。</span>'}),await v2()}await E2(),O.busy=!1,await h2(),O.game.extraCrew&&await x2(),await At("潮位又退了一格。<br />第三班前，浮坞的灯忽然全灭了。",{hold:2400}),await y2(),await _2(),bu(O.game,"plan2",$i.minutes,O.visual),To(2,3,"排班 · 后两班","潮位在退。邵平在岸上看着。","执行后两班")}async function v2(){if(O.game.shifts.slice(0,2).includes("tank")){const e=await Ge({speaker:"邵平",role:"现场复核员",line:"水箱为什么排在第一班？",choices:[{value:"tide",label:"“只有前两班够两个潮周期。”",desc:"按物理规则回答。"},{value:"want",label:"“因为我想让它走。”",desc:"不掩饰自己的意图。"},{value:"random",label:"“随便排的。”",desc:"把排班说成偶然。"}]});e==="random"?(O.game.shaopingLie=!0,vn(O.game,-.1),await Ge({speaker:"邵平",role:"现场复核员",line:"随便排的，正好排在水箱唯一的窗口上。<br />我记下了。"})):(vn(O.game,.05),await Ge({speaker:"邵平",role:"现场复核员",line:e==="tide"?"对。潮周期不等人。":"至少你没把我当傻子。"}))}if(O.game.shifts.slice(0,2).includes("bridge")){const e=await Ge({speaker:"邵平",role:"现场复核员",line:"桥和灯，你更信哪一个？",choices:[{value:"bridge",label:"“桥。人得走上去。”",desc:"把返港落在硬连接上。"},{value:"lamp",label:"“灯。船得先看见岸。”",desc:"把返港落在光上。"},{value:"neither",label:"“都不信。我只信记录。”",desc:"不替设备背书。"}]});vn(O.game,.02),await Ge({speaker:"邵平",role:"现场复核员",line:e==="bridge"?"桥上走的是人。<br />记住这一点。":e==="lamp"?"灯只能照见它照见的东西。<br />别把光当岸。":"记录也不会替你走上去。"})}if(O.game.luojiNote&&!O.game.noteKnown){const e=await Ge({speaker:"邵平",role:"现场复核员",line:"罗辑办公室的人，今晚来过浮坞吗？",choices:[{value:"no",label:"“没有。”",desc:"把条子的事压下去。"},{value:"yes",label:"“来过。留了一张条子。”",desc:"把罗辑供出来。"},{value:"unknown",label:"“我不认识什么罗辑办公室。”",desc:"装傻。"}]});e==="yes"?(O.game.noteKnown=!0,vn(O.game,.1),await Ge({speaker:"邵平",role:"现场复核员",line:"条子呢？<br />……你留着吧。今晚我不查它，但你别拿它当护身符。"})):e==="no"?(O.game.shaopingLie=!0,vn(O.game,-.1),await Ge({speaker:"邵平",role:"现场复核员",line:"浮坞的访客登记不是我管的。<br />但你别忘了，记录不只你一个人会写。"})):(vn(O.game,-.05),await Ge({speaker:"邵平",role:"现场复核员",line:"不认识最好。<br />今晚你只认识望海号。"}))}else O.game.luojiNote==="report"&&await Ge({speaker:"邵平",role:"现场复核员",line:"条子我收到了。<br />你至少没把我当外人。"})}async function x2(){await At("纪小雨在货舱口等你。<br />她手里攥着那张名单。",{hold:2400});const s=await Ge({speaker:"纪小雨",role:"抽签名单上的人",line:"顾姐。我会不会死？",choices:[{value:"truth",label:"“我不知道。但船会尽量回来。”",desc:"不替她保证。"},{value:"comfort",label:"“不会。天亮就回来。”",desc:"给她一个能抓住的承诺。"},{value:"zhou",label:"“这话让周岚跟你说。”",desc:"把回答交回给她自己的领班。"}]});O.game.xiaoyuAnswer=s,on("xiaoyu",{answer:s}),s==="truth"?(vn(O.game,.05),await Ge({speaker:"纪小雨",role:"抽签名单上的人",line:"好。<br />那我至少知道自己在赌什么。"})):s==="comfort"?(vn(O.game,-.05),await Ge({speaker:"纪小雨",role:"抽签名单上的人",line:"你骗人。<br />但我谢谢你。"})):(vn(O.game,.03),await Ge({speaker:"纪小雨",role:"抽签名单上的人",line:"她也是这么说的。<br />你们大人真奇怪。"}))}async function y2(){var t,n,i,r,o,a,l,c,d,h;Ci(!0),document.body.classList.add("crisis"),(t=document.getElementById("weather"))==null||t.classList.add("storm"),(i=(n=O.scene)==null?void 0:n.focus)==null||i.call(n,"ship",1.4),(o=(r=O.fx)==null?void 0:r.setStorm)==null||o.call(r,!0),Bh(!0),Wn("alarm"),Wn("thunder"),yp(),await At("第三班前。岸电跳了。<br />浮坞只剩下应急电池。",{hold:3e3});const s=await Ge({speaker:"周岚",role:"夜班领班",line:"一个回路。你保哪个？<br />压载泵、接驳桥液压、岸灯，还是无线电。",choices:[{value:"pump",label:"保压载泵。",desc:"第四班配载更稳；潮窗不会因半压缩短。"},{value:"bridge",label:"保接驳桥液压。",desc:"返港对线窗口更宽；桥不会在半途卡住。"},{value:"lights",label:"保岸灯和归泊灯。",desc:"邵平能看见你做的每一件事；周岚会记住。"},{value:"radio",label:"保无线电。",desc:"也许能听见不该听见的东西。"}]});if(Up(O.game,s),on("power",{choice:s}),await Ge({speaker:"周岚",role:"夜班领班",line:s==="pump"?"压载泵嗡了一声。至少水还能动。":s==="bridge"?"桥的液压表回到绿区。桥不会在半途卡住。":s==="lights"?"岸灯亮着。天亮之前，邵平能看见你做的每一件事。":"无线电里只有静电。然后，有人开始说话。"}),s==="lights"&&vn(O.game,.05),s==="radio"){await At("无线电里只有静电。<br />巡逻频道不会停在一个频率上等你。",{hold:2200});const f=await xm({seconds:20});on("radio_tune",{tuned:f}),f?(Wn("radio"),await Ge({speaker:"舰队通讯",role:"截获的频道",line:"……巡逻艇正往浮坞方向去。重复，巡逻艇正往浮坞方向去……",choices:[{value:"warn",label:"通知罗辑办公室。",desc:"让他们处理；你会欠一个人情。"},{value:"hide",label:"关掉无线电。",desc:"让船照原计划走。"}]})==="warn"?(id(O.game,!1),O.game.luojiWarned=!0,vn(O.game,.05),await Ge({speaker:"电话那头",role:"没有落款的声音",line:"知道了。<br />今晚不会有巡逻艇靠近浮坞。"})):(id(O.game,!0),await Ge({speaker:"周岚",role:"夜班领班",line:"你听见了。<br />那你也知道天亮前会发生什么。"}))):await Ge({speaker:"周岚",role:"夜班领班",line:"只有静电。<br />你保住了无线电，但什么也没听见。"})}document.body.classList.remove("crisis"),(a=document.getElementById("weather"))==null||a.classList.remove("storm"),(c=(l=O.fx)==null?void 0:l.setStorm)==null||c.call(l,!1),Bh(!1),(h=(d=O.scene)==null?void 0:d.focus)==null||h.call(d,"overview",1.6),Ci(!1)}async function _2(){var s,e,t,n,i,r,o,a,l,c;for(;;){const d=[];O.game.talkedZhoulan||d.push({value:"zhoulan",label:"找周岚。",desc:"她还在压载台边。"}),O.game.talkedLaoji||d.push({value:"laoji",label:"找老纪。",desc:"他在集装箱后面抽烟。"}),O.game.talkedShaoping||d.push({value:"shaoping",label:"找邵平。",desc:"他在岸上等天亮。"}),O.game.walkedShip||d.push({value:"ship",label:"去船边看看。",desc:"望海号还靠在坞边。"}),O.game.luojiNote==="follow"&&!O.game.calledLuoji&&d.push({value:"luoji",label:"给罗辑回个电话。",desc:"条子还在你内袋里。"}),d.push({value:"start",label:"开始后两班。",desc:"不聊了，干活。"});const h=await Ge({speaker:"顾苇",role:"值班调度",line:'离开工还有一会儿。<br /><span class="em">可选</span>：你可以再找个人说句话，也可以直接开始。',choices:d});if(h==="start")return;h==="zhoulan"?((e=(s=O.scene)==null?void 0:s.focus)==null||e.call(s,"console",1.4),await w2()):h==="laoji"?((n=(t=O.scene)==null?void 0:t.focus)==null||n.call(t,"tank",1.4),await b2()):h==="shaoping"?((r=(i=O.scene)==null?void 0:i.focus)==null||r.call(i,"lamp",1.4),await T2()):h==="ship"?((a=(o=O.scene)==null?void 0:o.focus)==null||a.call(o,"ship",1.4),await M2()):h==="luoji"&&await S2(),(c=(l=O.scene)==null?void 0:l.focus)==null||c.call(l,"overview",1.6)}}async function w2(){O.game.talkedZhoulan=!0,vn(O.game,.03),await Ge({speaker:"顾苇",role:"值班调度",line:"“你男人，是在望海号的姊妹船上？”"}),await Ge({speaker:"周岚",role:"夜班领班",line:"上一班。船出去，没回来。<br />记录上写‘失联’，连个‘沉’字都不肯写。"});const s=await Ge({speaker:"周岚",role:"夜班领班",line:"所以我不替别人签字。<br />你要是让我拿柄，就得让我真的能停下来。",choices:[{value:"promise",label:"“你能。”",desc:"把话说明白。"},{value:"ask",label:"“那你为什么还留在浮坞？”",desc:"问她自己的理由。"}]});await Ge({speaker:"周岚",role:"夜班领班",line:s==="promise"?"记住你说的。<br />我会的。":"因为总得有人记得那条船的名字。<br />名字不在记录里，就真的没了。"});const e=await Ge({speaker:"顾苇",role:"值班调度",line:"“他叫什么名字？”",choices:[{value:"write",label:"“我可以在记录里补一行。”",desc:"让公开记录多一个名字。"},{value:"keep",label:"“你记着就够了。”",desc:"有些名字不进档案。"}]});await Ge({speaker:"周岚",role:"夜班领班",line:e==="write"?"他叫周屿。<br />岛屿的屿。别写错。":"嗯。<br />我记着。"})}async function b2(){O.game.talkedLaoji=!0,vn(O.game,.03),await Ge({speaker:"老纪",role:"浮坞老工人",line:"我婆娘死在这座坞上。<br />那年还没有望海号，只有一排没盖完的桩。"});const s=await Ge({speaker:"老纪",role:"浮坞老工人",line:"所以我知道哪根缆会断，哪块板会响。<br />你今晚要带谁上船，我不拦。但别把名字写错。",choices:[{value:"thanks",label:"“谢谢你，老纪。”",desc:"接住这份人情。"},{value:"ask",label:"“你女儿知道这些吗？”",desc:"问纪小雨。"}]});await Ge({speaker:"老纪",role:"浮坞老工人",line:s==="thanks"?"别谢我。<br />把船看住。":"她知道。<br />她比你想象的能扛。"}),await Ge({speaker:"老纪",role:"浮坞老工人",line:"她娘没见过海。<br />小雨想替她看一眼。<br />就这么简单。"})}async function M2(){O.game.walkedShip=!0,await Ge({speaker:"顾苇",role:"值班调度",line:"你走到船边。船壳还是冷的。<br />舷号 07 下面，有人用粉笔写过又擦掉的名字。"});const s=await Ge({speaker:"顾苇",role:"值班调度",line:"你要不要把“望海”两个字重新写上去？",choices:[{value:"write",label:"写上去。",desc:"让船带着名字走。"},{value:"leave",label:"不写。",desc:"名字留在心里。"}]});O.game.shipNameWritten=s==="write",await Ge({speaker:"顾苇",role:"值班调度",line:s==="write"?"你用粉笔描了一遍。粉笔灰落在袖口上。":"你把手按在船壳上，什么也没写。"})}async function S2(){O.game.calledLuoji=!0,await Ge({speaker:"电话那头",role:"没有落款的声音",line:"你打回来，是改主意了，还是害怕了？",choices:[{value:"scared",label:"“害怕。”",desc:"承认。"},{value:"sure",label:"“没改。”",desc:"把话说完。"}]}),await Ge({speaker:"电话那头",role:"没有落款的声音",line:"害怕就对了。<br />不怕的人，不会替别人留门。"})}async function T2(){O.game.talkedShaoping=!0,vn(O.game,.03),await Ge({speaker:"顾苇",role:"值班调度",line:"“上一次试验，也是你复核的？”"}),await Ge({speaker:"邵平",role:"现场复核员",line:"上一次，船没回来。<br />记录上写‘未执行’——因为没人敢写它走了。"});const s=await Ge({speaker:"邵平",role:"现场复核员",line:"你今晚要是也写‘未执行’，我签。<br />但你别指望我替你圆。”",choices:[{value:"honest",label:"“这次我会写真的。”",desc:"给他一个可以核对的说法。"},{value:"ask",label:"“你后悔签第一张许可吗？”",desc:"问他的代价。"}]});await Ge({speaker:"邵平",role:"现场复核员",line:s==="honest"?"好。<br />我记住了。":"后悔。<br />但总得有人签第一张。"}),await Ge({speaker:"顾苇",role:"值班调度",line:"“上一次，死了几个人？”"}),await Ge({speaker:"邵平",role:"现场复核员",line:"十二个。<br />记录上写的是零。"})}async function E2(){await Ge({speaker:"邵平",role:"现场复核员",line:"还有一件，不在复核表上。<br />这艘船的第一张试验许可，是我签的。<br />它今晚要是跑了，签字的人担着。"});const s=await Ge({speaker:"邵平",role:"现场复核员",line:"所以，你最好让我知道我在替什么签字。",choices:[{value:"record",label:"“按记录办。记录不会替谁担着。”",desc:"把责任推回纸面。"},{value:"revoke",label:"“你现在可以撤销。”",desc:"逼他当场表态。"},{value:"why",label:"“你当年为什么签？”",desc:"问他自己的理由。"}]});await Ge({speaker:"邵平",role:"现场复核员",line:s==="record"?"邵平看了你一会儿。<br />“记录不会，人会。”":s==="revoke"?"“撤销也得有理由。”<br />他把手插回大衣口袋，“你给我一个。”":"“因为总得有人先相信一次。”<br />他说完，自己先笑了一下。"})}async function A2(){if(!O.scene)return;O.scene.focus("console"),O.scene.pulse&&O.scene.pulse("abort"),await At("第三班结束。周岚在调度台边等你。<br />她把中止柄擦了一遍，别回腰上。",{hold:2400}),await At("她男人叫周屿。上一班，他没回来。",{hold:2600}),await Ge({speaker:"周岚",role:"夜班领班",line:'柄在我这儿。<br />你把它给我，是让我替你签字，还是让我<span class="em">真的能停下来</span>？',choices:[{value:"honest",label:"“真的能停下来。走不走，你到时候自己看。”",desc:"把决定权真的交出去。"},{value:"procedure",label:"“这是程序。你签收就行。”",desc:"让她成为记录上的一个名字。"},{value:"silent",label:"不说话。",desc:"有些问题，不回答也是一种回答。"}]}).then(e=>zp(O.game,e));const s=O.game.crewChoice==="honest"?"周岚看了你一会儿，把柄别回腰上。<br />“那我自己看。”":O.game.crewChoice==="procedure"?"周岚笑了一下，很短。<br />“程序。好。程序也会让我拉下去。”":"周岚把柄收进袖口，没再问第二遍。";await Ge({speaker:"周岚",role:"夜班领班",line:s})}async function C2(){Zt(O.game,"abort")&&!O.game.privateDone&&await A2(),await R2(),Ia(O.game)!=="stay"&&await I2(),Ia(O.game)==="public"&&await D2(),await N2(),bu(O.game,"final",$i.minutes,O.visual),await _p()}async function R2(){const s=O.game.extraCrew?"纪小雨在货舱里。":"船上十二个人，有人问我今晚回不回岸。",e=await Ge({speaker:"周岚",role:"夜班领班",line:`${s}<br />你要我怎么说？`,choices:[{value:"truth",label:"“说实话。船可能不回岸。”",desc:"把选择交给船员。"},{value:"lie",label:"“说到天亮就回来。”",desc:"先让他们安心。"},{value:"hers",label:"“你自己判断。你比我更懂他们。”",desc:"把话交回给周岚。"}]});on("crew_muster",{answer:e}),e==="truth"?(nl(O.game,.1),await Ge({speaker:"周岚",role:"夜班领班",line:"好。<br />那我就告诉他们：今晚没有人替他们签字。"})):e==="lie"?(nl(O.game,-.15),await Ge({speaker:"周岚",role:"夜班领班",line:"他们会信。<br />天亮之后呢？"})):(nl(O.game,.05),await Ge({speaker:"周岚",role:"夜班领班",line:"行。<br />这话我来背。"}))}async function P2(){var s,e;await Os(450);try{const t=await Yc(()=>import("./bridge-WL8NR6VA.js"),[],import.meta.url),n=Su(t.createBridgeScene,"bridge");return n.setState&&n.setState({bridge:Zt(O.game,"bridge")?1:0,lamp:Zt(O.game,"lamp"),abort:Zt(O.game,"abort"),lottery:Zt(O.game,"lottery"),dockLights:!0,dawn:.1,ship:"docked"}),n.focus&&n.focus("console"),await Zi(450),n}catch(t){return console.warn("bridge scene unavailable, using dock",t),xs(),(s=O.scene)==null||s.setState({dawn:.12}),(e=O.scene)==null||e.focus("console"),await Zi(450),O.scene}}function L2(s,e){if(!s)return;const t={retract:{bridge:0},castoff:{lines:!1},lights:{dockLights:!1},confirm:{ship:"departing"},lamp:{lamp:!0},bridge:{bridge:1},align:{aligned:!0},lottery:{lottery:!0},gate:{gate:!0},transfer:{bridge:1}};s.setState&&s.setState(t[e]||{}),s.pulse&&s.pulse(e)}function zh(s=!1){const e=O.game;return e.declared==="yuan"&&!Zt(e,"abort")?"没有中止柄。船不能离岸。":e.declared==="yuan"&&!(Zt(e,"tank")&&Zt(e,"watch"))?"水箱或夜班没有齐。远驻不成立。":e.declared==="fan"&&!(Zt(e,"bridge")&&Zt(e,"lamp"))?"桥和灯没有齐。船回不来。":e.declared==="public"&&!(Zt(e,"bridge")&&Zt(e,"lottery")&&Zt(e,"abort"))?"名单、桥、中止柄，少一样都不算公用。":s?"潮窗过了。船留在岸上。":"记录里凑不出一种用途。船留在岸上。"}async function I2(){O.busy=!0,await Os(320);const s=O.scene;s?s.focus&&s.focus("tank",1.2):xs(!1),s!=null&&s.setState&&s.setState({tank:.49}),await Zi(320),await At("潮位在退。周岚在压载台边等你。",{hold:2400}),await Ge({speaker:"周岚",role:"夜班领班",line:"吃水不够，船底会蹭坞槛；压多了，螺旋桨会埋进泥里。<br />两舷差太多，船会歪。你自己看。"});let e=!1;for(let t=0;t<2&&!e;t+=1){t>0&&await At("周岚把滑杆推回零位。<br />“再调一次。”",{hold:1800});const n=await _m({onInput:({left:o,right:a,draft:l})=>{s!=null&&s.setState&&s.setState({tank:l})}}),i=(n.left+n.right)/2,r=n.left-n.right;e=i>=.52&&i<=.66&&Math.abs(r)<=.1,on("ballast",{ok:e,attempt:t,left:n.left,right:n.right,draft:i,trim:r}),e?(O.game.ballast="ok",Wn("clunk"),await Ge({speaker:"周岚",role:"夜班领班",line:"行。船是平的。<br />你至少知道自己在往哪儿注水。"})):(O.game.ballast="poor",Wn("alarm"),await Ge({speaker:"周岚",role:"夜班领班",line:t===0?"吃水和横倾都不对。<br />你想让船底替你做决定？":"潮位不等人。<br />就这样吧，第四班少十五秒。"}))}Eo(),await Os(320),xs(!1),await Zi(320),O.busy=!1}async function D2(){await At("邵平把抽签箱放到公示板前。",{hold:2200}),await Ge({speaker:"邵平",role:"现场复核员",line:"公用泊位要当众抽签。<br />你抽第一张，名字写上去就不能改。"});const s=await vm({exclude:O.game.extraCrew?["纪小雨"]:[]});O.game.lotteryName=s,on("lottery_draw",{name:s}),Wn("clunk"),await Ge({speaker:"邵平",role:"现场复核员",line:`第一张：${s}。<br />剩下的，让值班员唱名。`}),s==="纪小雨"&&O.game.extraCrew&&await Ge({speaker:"周岚",role:"夜班领班",line:"她已经在船上了。<br />这张签，算她自己的。"})}async function N2(){const s=await Ge({speaker:"周岚",role:"夜班领班",line:"最后一句话。<br />你要对船上的人说什么？",choices:[{value:"return",label:"“天亮就回来。”",desc:"给他们一个能抓住的承诺。"},{value:"noreturn",label:"“别回头。”",desc:"承认这可能是最后一次。"},{value:"remember",label:"“记住每个人的名字。”",desc:"让记录之外的东西也留下来。"}]});O.game.lastWord=s,on("farewell",{answer:s}),await Ge({speaker:"周岚",role:"夜班领班",line:s==="return"?"周岚点点头。<br />“他们会当真的。”":s==="noreturn"?"周岚看了你一会儿。<br />“这话我来说。你别站在岸上。”":"周岚把名单折好，塞进舱口。<br />“名字我记着。”"})}async function _p(){var o,a;const s=Ia(O.game);if(s==="stay"){await Ge({speaker:"邵平",role:"现场复核员",line:zh(!1)}),await Ma("stay");return}const e=Hh[s],t=await P2();_i(),await At(`<span class="em">第四班</span> · ${e.label}<br />天快亮了。潮窗只剩一次。`,{hold:2600}),s==="public"&&O.game.lotteryName&&await At(`抽到第一张签的人：<span class="em">${O.game.lotteryName}</span>。`,{hold:2400});let n=70;if(O.game.ballast==="poor"&&(n-=15,await At("船底在坞槛上蹭了一下。<br />潮窗少了十五秒。",{hold:2200})),O.game.power&&O.game.power!=="pump"&&(n-=10,await At("压载泵只有半压。<br />潮窗又少了十秒。",{hold:2200})),O.game.leakIgnored&&(n-=10,await At("二号压载舱还在渗水。<br />船底带着伤，潮窗又短了十秒。",{hold:2200})),O.game.rollCall&&O.game.rollCall!=="老吴"&&(n-=5,await At("点名记录和编制名单不符。<br />周岚要重新核一遍人，潮窗少五秒。",{hold:2200})),O.game.shaopingLie&&(n-=6,await At("邵平没有拆穿你，但复核多花了一道手续。<br />潮窗少六秒。",{hold:2200})),s==="fan"){await At("船唇和桥面之间只有一道容错。<br />对准标定线，再放桥。",{hold:0});const l=await ym({routeLabel:e.label,seconds:20,zoneWidth:O.game.power==="bridge"?14:8});t!=null&&t.setState&&t.setState({aligned:l}),n=l?70:50,Eo()}n=Math.max(25,n),O.game.extraCrew&&(n-=10,await At("纪小雨在舷梯口等你。<br />多一个人，潮窗少十秒。",{hold:2200}));const i=await wm({route:e,onStep:l=>L2(t,l),seconds:n});if(i.complete&&(s==="yuan"||s==="public")&&O.game.trust<.6&&Zt(O.game,"abort")){if(await At("最后一个按钮按下去之前，周岚的手放在了中止柄上。",{hold:2600}),await Ge({speaker:"周岚",role:"夜班领班",line:"她看着你，等你说话。<br />柄在她手里。这一次，它真的能停下来。",choices:[{value:"release",label:"松开。让她决定。",desc:"把最后一步也交出去。"},{value:"hold",label:"按住她的手。",desc:"邵平在岸上看着。公开记录会写下这一刻。"}]})==="release"){O.scene&&O.scene.playAbort&&(Ci(!0),Wn("alarm"),yp(),(a=(o=O.scene).focus)==null||a.call(o,"abort",1.1),O.scene.playAbort(),await Io(2200)),Ci(!1),await Ma("aborted");return}Ci(!1),await Ma("seized");return}on("final_result",{route:s,complete:i.complete,orderOk:i.orderOk,timedOut:i.timedOut,trust:O.game.trust});const r=Hp(O.game,{complete:i.complete,orderOk:i.orderOk,timedOut:i.timedOut});r==="stay"&&await Ge({speaker:"邵平",role:"现场复核员",line:zh(i.timedOut)}),await Ma(r)}async function U2(s){const e=new Set;for(;;){const t=[];e.has("zhou")||t.push({value:"zhou",label:"找周岚。",desc:"她还在调度台边。"}),e.has("laoji")||t.push({value:"laoji",label:"找老纪。",desc:"他在收缆。"}),e.has("shaoping")||t.push({value:"shaoping",label:"找邵平。",desc:"他在岸上等签字。"}),(O.game.extraCrew||O.game.lotteryName)&&!e.has("xiaoyu")&&t.push({value:"xiaoyu",label:"找纪小雨。",desc:"她在舷梯口。"}),t.push({value:"end",label:"结束这一夜。",desc:"把记录合上。"});const n=await Ge({speaker:"顾苇",role:"值班调度",line:"天亮了。<br />浮坞上还有人没走。",choices:t});if(n==="end")return;if(e.add(n),n==="zhou"){const i={aborted:"我拉了柄。<br />你要恨我，就恨我。别恨船。",yuan:"船走了。<br />岸上少了一个人，记录上多了一行字。",intercepted:"巡逻艇来的时候，你还在岸上。<br />你听见了。",fan:"它回来了。<br />下一次，你还会让它走吗？",public:"闸口开了。<br />明天会有人来问，这船到底是谁的。",stay:"船没走。<br />桥还连着，记录上写着“未执行”。",exposed:"记录对不上。<br />你让我签的那张纸，我记住了。",seized:"你按住我的手。<br />我记住了。"}[s]||"天亮了。";await Ge({speaker:"周岚",role:"夜班领班",line:i})}else n==="laoji"?await Ge({speaker:"老纪",role:"浮坞老工人",line:O.game.extraCrew?"小雨没回头。<br />她娘要是看见，会骂我。":"名单我收好了。<br />下次还给我留着。"}):n==="shaoping"?await Ge({speaker:"邵平",role:"现场复核员",line:s==="exposed"?"记录不会替你圆。<br />下次记住。":"签字的人是我。<br />你可以走了。"}):await Ge({speaker:"纪小雨",role:"抽签名单上的人",line:"我自己上的船。<br />下次也是。"})}}async function O2(s){await At('第三章 · 空自试验令<br /><span class="em">结算</span>',{hold:2800});const e={yuan:{who:"邵平",line:"船走了。记录上写着“准予离岸”。<br />签字的人是你。"},aborted:{who:"周岚",line:"我拉下去了。<br />你要恨就恨我，别恨这条船。"},fan:{who:"邵平",line:"它回来了。<br />你证明的是能回来，不是能留下。"},public:{who:"邵平",line:"闸口开了。<br />明天会有人来问，这船到底是谁的。"},stay:{who:"邵平",line:"没动。记录上写“未执行”。<br />有时候不动也是一种回答。"},exposed:{who:"邵平",line:"你申报返港，记录里全是远驻。<br />望海号在坞里多停一个月。"},intercepted:{who:"邵平",line:"巡逻艇到的时候，船还没出防波堤。<br />你听见了，却没停。"},seized:{who:"邵平",line:"你按住她的手。<br />那一刻，柄就不在乘员手里了。"}}[s]||{who:"邵平",line:"天亮了。这一夜过去了。"};await Ge({speaker:e.who,role:"天亮之后",line:e.line});const t=[];O.game.extraCrew&&t.push("纪小雨在舷梯口吐了两次，然后自己走回货舱。她没有回头。"),O.game.talkedZhoulan&&t.push("周岚把柄擦干净，放回调度台。她在记录背面写了一个名字，不是你的。"),O.game.talkedShaoping&&t.push("邵平在记录上签了字，手很稳。"),O.game.luojiWarned&&t.push("巡逻艇没有靠近浮坞。你欠罗辑一个人情。"),O.game.luojiNote==="follow"&&t.push("罗辑办公室没有再打电话。但那张条子还在你内袋里。"),O.game.lotteryName&&t.push(`${O.game.lotteryName} 下船时把抽签纸折好，放进了口袋。`),O.game.xiaoyuAnswer==="truth"&&t.push("纪小雨把名单折成很小的一块，塞进救生衣口袋。"),O.game.lastWord==="remember"&&t.push("周岚把每一个名字都念了一遍，包括没有上船的人。"),O.game.lastWord==="noreturn"&&t.push("没有人回头。岸上也没有人挥手。"),O.game.shipNameWritten&&t.push("望海两个字在船壳上留到天亮，粉笔被雨冲掉了一半。"),O.game.permitSign==="shaoping"&&t.push("试验令上是邵平的字。你的名字没有出现在许可上。"),O.game.calledLuoji&&t.push("罗辑办公室的电话没有再响。你也没有再打。"),O.game.leakFixed&&t.push("周岚把二号舱的补丁压平，用粉笔在舱壁上画了一道线。"),O.game.leakIgnored&&t.push("二号舱的渗水在天亮时结了一层薄冰。"),O.game.power==="lights"&&t.push("岸灯一直亮到天亮。邵平在灯下看完了整份记录。"),O.game.power==="bridge"&&t.push("桥的液压表停在绿区，没有人在最后一秒被卡住。"),O.game.power==="pump"&&t.push("压载泵的声音一直响到天亮。"),t.length&&await Ge({speaker:"顾苇",role:"值班调度",line:t.slice(0,3).join("<br />")});const n=lr[s]||lr.stay;n.clip&&await At(n.clip,{hold:4200});const i=await Ge({speaker:"顾苇",role:"值班调度",line:"值班记录的最后一行，签谁的名字？",choices:[{value:"name",label:"签“顾苇”。",desc:"把名字写进记录。以后有人查得到你。"},{value:"anon",label:"签“值班调度”。",desc:"你还在，但没人记得是你。"},{value:"none",label:"不签。让这一页空着。",desc:"空白比名字更重。"}]});Np(O.game,i),await Ge({speaker:"顾苇",role:"值班调度",line:i==="name"?"你写下自己的名字。墨水在纸上洇开一小块。":i==="anon"?"你写下“值班调度”。四个字，谁都可能是你。":"你把笔放下。空白的一行比任何字都重。"});const o=O.game.luojiNote==="follow"&&s==="yuan"?"三个月后，罗辑办公室没有再打电话来。<br />但舰队司令部开始调阅浮坞七号的记录。":"三个月后，舰队司令部开始调阅浮坞七号的记录。<br />有人在名单上看见了望海号。";await At(o,{hold:4200}),await At('第三章 · 空自试验令 完<br /><span class="em">第四章 · 前进四</span>',{hold:2600})}async function Ma(s){var o,a;qp(s),on("ending",{key:s,trust:O.game.trust,declared:O.game.declared}),mp();const e=lr[s]||lr.stay;await Os(800);try{const l=await Yc(()=>import("./ending-COj7y_fN.js"),[],import.meta.url);Su(l.createEndingScene,"ending",{outcome:s})}catch(l){console.warn("ending scene unavailable, using dock",l),xs(),(o=O.scene)==null||o.setState({dawn:1,ship:s==="yuan"?"away":"docked",tank:Zt(O.game,"tank")?1:0,watch:Zt(O.game,"watch"),bridge:Zt(O.game,"bridge")?1:0,lamp:Zt(O.game,"lamp"),abort:Zt(O.game,"abort"),lottery:Zt(O.game,"lottery")}),O.scene.focus("overview")}Dr("dawn"),Wn("bell"),Wn("horn"),wr({visible:!1}),(a=document.getElementById("objective"))==null||a.classList.add("hidden"),Eo(),await Zi(900),await im(e),await gm(sd(O.game).filter(Boolean),{stamp:(lr[s]||lr.stay).stamp}),Wn("clunk"),Dr("dawn"),await U2(s),await O2(s);const t=sd(O.game).filter(Boolean);sm(t,{verdict:e.title.replace(/\s/g,"")+" · "+(O.game.declared?`申报 ${Hh[O.game.declared].label}`:"未申报"),stamp:e.stamp,actions:'<button class="btn ghost" data-replay>重排四班</button><button class="btn primary" data-again>重新开始</button>'});const n=async()=>{await Os(500),xp(),xs(!0),jh(),await Zi(500),wr({visible:!0,clock:"距天亮 04:00",count:0}),Ci(!1),O.game.intent=await Jh(),on("intent",{intent:O.game.intent}),_i(),To(0,1,"排班 · 前两班","潮位还够。先动哪两件？","执行前两班")},i=Xh(),r=at.panel.querySelector(".record-paper");if(r){const l=document.createElement("div");l.className="record-note";const c=Wp(),d=String(Math.floor(c/60)).padStart(2,"0"),h=String(c%60).padStart(2,"0");l.textContent=`本次值班 ${d}:${h} · 历史档案：已见 ${i.length}/${Object.keys(_r).length} 个结局 — ${i.map(f=>_r[f]).join("、")}`,r.insertBefore(l,r.querySelector(".panel-actions"))}at.panel.querySelector("[data-replay]").addEventListener("click",n),at.panel.querySelector("[data-again]").addEventListener("click",()=>location.reload())}async function F2(s){gp(),document.getElementById("title-screen").classList.add("leaving"),O.game=s.game,on("continue",{phase:s.phase}),$i.minutes=s.clockMinutes??240,O.visual={...Mu,...s.visual||{}},xs(!1),wr({visible:!0,clock:"距天亮 04:00",count:0}),_i(),Dr("night"),await Io(500),s.phase==="plan1"?To(0,1,"排班 · 前两班","潮位还够。先动哪两件？","执行前两班"):s.phase==="plan2"?To(2,3,"排班 · 后两班","潮位在退。邵平在岸上看着。","执行后两班"):await _p()}function k2(){xp(),xs(!0),wr({visible:!1}),hm();const s=document.getElementById("help-btn");s&&s.addEventListener("click",Qh);const e=document.getElementById("settings-btn");e&&e.addEventListener("click",il);const t=document.getElementById("title-settings-btn");t&&t.addEventListener("click",il);const n=document.getElementById("mute-btn");n&&(n.textContent=t2()?"声音 关":"声音 开",n.addEventListener("click",()=>{const a=e2();n.textContent=a?"声音 关":"声音 开"}));const i=$w(),r=document.getElementById("continue-btn");if(i&&r){const a={plan1:"前两班",plan2:"后两班",final:"第四班"};r.textContent=`继续值班 · ${a[i.phase]||"上一班"}`,r.classList.remove("hidden"),r.addEventListener("click",()=>F2(i),{once:!0})}window.addEventListener("keydown",a=>{var h,f,p;if(a.code!=="Escape")return;const l=document.querySelector(".settings-wrap");if(l){(h=l.querySelector("[data-close]"))==null||h.click();return}const c=document.querySelector(".help-wrap");if(c){(f=c.querySelector("[data-close]"))==null||f.click();return}const d=document.querySelector(".log-wrap");if(d){(p=d.querySelector("[data-close]"))==null||p.click();return}il()}),document.getElementById("start-btn").addEventListener("click",()=>{mp(),d2()},{once:!0})}k2();export{ep as A,Re as B,Qe as C,xn as D,ai as E,zf as F,bt as G,$f as H,ei as I,Ar as L,He as M,Nn as P,R_ as R,Iy as S,In as T,U as V,Ly as W,D as a,Ke as b,V_ as c,wi as d,qe as e,lt as f,gn as g,B2 as h,It as i,pt as j,ht as k,Ut as l,an as m,vr as n,Us as o,qt as p,ze as q,du as r,xr as s,ms as t,z2 as u,Ba as v,Mo as w,ps as x,Kt as y,_n as z};
