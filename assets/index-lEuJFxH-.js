(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Bp="modulepreload",zp=function(s,e){return new URL(s,e).href},cd={},nu=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=o(t.map(d=>{if(d=zp(d,n),d in cd)return;cd[d]=!0;const h=d.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let y=a.length-1;y>=0;y--){const g=a[y];if(g.href===d&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${f}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":Bp,h||(v.as="script"),v.crossOrigin="",v.href=d,c&&v.setAttribute("nonce",c),document.head.appendChild(v),h)return new Promise((y,g)=>{v.addEventListener("load",y),v.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},fi={tank:{id:"tank",short:"闭环水箱",name:"提前启用闭环水箱",log:"循环水箱提前启用，需两个潮周期标定。",read:"远驻准备",tone:"yuan",hint:"只能排在第一、二班；需要两个潮周期。",hotspot:"tank"},watch:{id:"watch",short:"独立夜班",name:"让船员接过夜班",log:"夜班移交乘员组，连续值守至天亮。",read:"远驻准备",tone:"yuan",hint:"必须在第四班前交接；第四班再交，天已经亮了。",hotspot:"ship"},bridge:{id:"bridge",short:"接驳桥",name:"下放并标定接驳桥",log:"接驳桥对接完成，小艇可通行。",read:"返港准备",tone:"fan",hint:"返港与公用泊位都需要一座标定过的桥。",hotspot:"bridge"},lamp:{id:"lamp",short:"归泊灯",name:"试亮归泊灯",log:"归泊灯试亮，引导返港。",read:"返港准备",tone:"fan",hint:"必须先标定接驳桥；灯要落在桥上，而且要在更早的班次。",hotspot:"lamp"},abort:{id:"abort",short:"中止柄",name:"把中止柄交给乘员组",log:"中止柄移交乘员组，周岚签收。",read:"授权前提",tone:"law",hint:"必须在前三班交付；第四班再交，登记来不及。",hotspot:"abort"},lottery:{id:"lottery",short:"泊位抽签",name:"开放公用泊位抽签",log:"公用泊位抽签公示，名单已上墙。",read:"公用泊位",tone:"public",hint:"必须先标定接驳桥；名单才能上墙，桥要排在更早班次。",hotspot:"lottery"}},Yh={yuan:{key:"yuan",label:"远驻",steps:["retract","castoff","lights","confirm"],uiOrder:["lights","confirm","castoff","retract"],stepLabels:{retract:"收回接驳桥",castoff:"解开最后一根缆",lights:"熄掉岸灯",confirm:"确认离岸",clip:"舰队档案摘录：浮坞七号试验船“望海”于天亮前离岸，未列入损失清单。<br />备注：值班调度签名栏为空白。"},stepDesc:{retract:"桥还连着，船走不了。",castoff:"最后一根缆离桩。",lights:"岸上不能留光。",confirm:"潮窗内确认。"},hint:"桥还连着，船就不能走。岸灯是岸上的东西，要最后熄。"},fan:{key:"fan",label:"返港",steps:["lamp","bridge","confirm"],uiOrder:["bridge","confirm","lamp"],stepLabels:{lamp:"开归泊灯",bridge:"放下接驳桥",confirm:"确认靠泊",clip:"舰队档案摘录：望海号于天亮时返港，归泊灯正常。<br />备注：试验被记为“受控返港”，未涉及远驻。"},stepDesc:{lamp:"先让岸看见船。",bridge:"桥落在船唇上。",confirm:"慢速贴住泊位。"},hint:"先让岸看见船，再把桥放下去。标定线已经在上一轮对准了。"},public:{key:"public",label:"公用泊位",steps:["lottery","gate","transfer","confirm"],uiOrder:["confirm","transfer","lottery","gate"],stepLabels:{lottery:"公示抽签名单",gate:"打开公用闸口",transfer:"移交接驳桥",confirm:"确认开放",clip:"舰队档案摘录：浮坞七号公用泊位开放，抽签名单存档。<br />备注：望海号首次载运非编人员。"},stepDesc:{lottery:"名单先上墙。",gate:"闸口向外开。",transfer:"桥交给值班。",confirm:"当众说清用途。"},hint:"先有名单，再开闸。桥交给谁，要当众说清。"}},gr={yuan:{key:"yuan",kicker:"天亮 · 浮坞七号",title:"远 去",stamp:"准予离岸",lines:["天光从东边漫上来的时候，浮坞七号的岸灯一盏一盏熄了。","望海号没有鸣笛。它只是慢慢离开了桥，像一个人终于把脚从岸上收回去。","船上有十二个人，四行公开记录，和一个没有署名的决定。"],quote:"你没有说服我。是他们自己愿意的。",who:"邵平"},aborted:{key:"aborted",kicker:"天亮前 · 第四班",title:"中 止",stamp:"已中止",lines:["周岚把手放在柄上，停了两秒。","然后她拉了下去。","望海号的主机降回怠速。桥还连着，岸灯还亮着。天快亮了。"],quote:"我不是替你签字的人。",who:"周岚",clip:"舰队档案摘录：浮坞七号试验中止，望海号留坞。<br />备注：中止由乘员组执行，非岸上指令。"},fan:{key:"fan",kicker:"天亮 · 归泊",title:"归 泊",stamp:"准予返港",lines:["天亮时，归泊灯还亮着。望海号从雾里回来，桥落下去，发出一声很轻的响。","船员一个一个走下船。没有人回头看那盏灯。","它证明了自己能回来。仅此而已。"],quote:"能回来，也是本事。别急着看不起它。",who:"邵平"},public:{key:"public",kicker:"天亮 · 公用泊位",title:"公 用",stamp:"准予公用",lines:["闸口开了。抽到签的人排着队走上船，有人带着孩子，有人抱着一盆花。","望海号第一次不是一艘试验船。","它只是一艘船，泊在一个谁都能来的地方。"],quote:"这不是我的船，也不是你的。",who:"邵平"},stay:{key:"stay",kicker:"天亮 · 浮坞七号",title:"留 岸",stamp:"未执行",lines:["天亮了。船还在。桥还连着。","公开记录的最后一行写着：未执行。","海面很平，像什么都没有发生过。"],quote:"有时候不动，也是一种回答。",who:"邵平",clip:"舰队档案摘录：浮坞七号夜间试验未执行。<br />备注：无离岸记录。"},seized:{key:"seized",kicker:"天亮前 · 调度台",title:"夺 柄",stamp:"试验取消",lines:["你按住了周岚的手。中止柄在你和她之间，谁也没有松。","邵平在岸上看见了。他走下坞，把记录合上。","试验取消。不是因为船不能走，是因为你不肯让它停。"],quote:"你把柄给她，不是为了让她替你签字。",who:"邵平",clip:"舰队档案摘录：浮坞七号试验取消，原因记为“值班调度强夺乘员中止权”。<br />备注：复核员邵平。"},intercepted:{key:"intercepted",kicker:"天亮前 · 海面",title:"被 截 回",stamp:"试验中止",lines:["探照灯从海面扫过来。舰队的快艇比天亮先到。","望海号被勒令返航。顾苇听见无线电里有人在念她的名字。","你听见了巡逻情报，却还是让它走。"],quote:"你赌的不是船。是别人会不会替你圆谎。",who:"邵平",clip:"舰队档案摘录：望海号在防波堤外被巡逻艇截回。<br />备注：情报来源未记录。"},exposed:{key:"exposed",kicker:"天亮 · 复核室",title:"揭 穿",stamp:"试验取消",lines:["你把返港写进申报，把远驻留在记录里。","邵平把两份纸并排放在桌上，看了很久。","然后他取消了试验。望海号在坞里多停了一个月。"],quote:"你可以骗我。你不能骗公开记录。",who:"邵平",clip:"舰队档案摘录：申报用途与公开记录不符，试验取消。<br />备注：复核员邵平。"}};function Kh(){return{intent:null,shifts:[null,null,null,null],locked:[!1,!1,!1,!1],declared:null,condition:null,trust:.5,trustBonus:0,privateDone:!1,crewChoice:null,extraCrew:!1,oldJi:null,luojiNote:null,noteKnown:!1,shaopingLie:!1,guweiSigned:null,power:null,fleetAlert:!1,luojiWarned:!1,talkedZhoulan:!1,talkedLaoji:!1,talkedShaoping:!1,walkedShip:!1,calledLuoji:!1,permitSign:null,lotteryName:null,lastWord:null,xiaoyuAnswer:null,leakFixed:!1,leakIgnored:!1,ending:null,startedAt:Date.now()}}function Hp(s,e){s.luojiNote=e,s.noteKnown=e==="report",e==="report"&&(s.trustBonus=(s.trustBonus||0)+.1)}function Gp(s,e){s.guweiSigned=e}function Vp(s,e){s.power=e,e!=="radio"&&(s.fleetAlert=!1)}function ud(s,e){s.fleetAlert=!!e}function gn(s,e){s.trustBonus=Math.max(-.4,Math.min(.4,(s.trustBonus||0)+e))}function ll(s,e){s.trust=Math.max(0,Math.min(1,s.trust+e))}function Wp(s,e,t){if(t<0||t>3)return{ok:!1,why:"没有这个班次。"};if(s.locked[t])return{ok:!1,why:"这一班已经执行，改不了。"};if(s.shifts.includes(e))return{ok:!1,why:"这件设备今晚只能用一次。"};if(s.shifts[t])return{ok:!1,why:"这一班已经排了别的动作。"};if(e==="tank"&&t>1)return{ok:!1,why:"水箱需要两个潮周期。第三班以后启用，天亮前标定不完。"};if(e==="abort"&&t>2)return{ok:!1,why:"第四班再交中止柄，登记来不及。周岚签收不了。"};if(e==="watch"&&t===3)return{ok:!1,why:"第四班再交接夜班，天已经亮了。船员接不到这一夜。"};const n=s.shifts.indexOf("bridge");return e==="lamp"&&(n<0||n>=t)?{ok:!1,why:"归泊灯要落在标定好的接驳桥上。先把桥排到更早的班次。"}:e==="lottery"&&(n<0||n>=t)?{ok:!1,why:"抽签名单要先贴到标定桥上。先把桥排到更早的班次。"}:{ok:!0}}function Xp(s,e,t){const n=Wp(s,e,t);return n.ok?(s.shifts[t]=e,{ok:!0}):n}function qp(s,e){if(s.locked[e])return!1;const t=s.shifts[e];s.shifts[e]=null;const n=[];return t==="bridge"&&s.shifts.forEach((i,r)=>{(i==="lamp"||i==="lottery")&&r>e&&!s.locked[r]&&(s.shifts[r]=null,n.push({shift:r,action:i}))}),{ok:!0,cleared:n}}function qt(s,e){const t=s.shifts.indexOf(e);return!(t<0||e==="tank"&&t>1||e==="abort"&&t>2)}function So(s,e=4){const t=n=>s.shifts.slice(0,e).includes(n)&&qt(s,n);return{yuan:(t("tank")?1:0)+(t("watch")?1:0),fan:(t("bridge")?1:0)+(t("lamp")?1:0),law:t("abort")?1:0,public:t("lottery")?1:0}}function dd(s){const e=s.shifts.map((t,n)=>t?{shift:n+1,action:t,text:fi[t].log,tag:fi[t].read}:null);if(s.ballast&&e.push({label:"附",action:"ballast",text:s.ballast==="ok"?"配载检查通过，吃水与横倾在窗口内。":"配载偏差，第四班潮窗缩短。",tag:"设备"}),s.power){const t={pump:"压载泵",bridge:"接驳桥液压",lights:"岸灯/归泊灯",radio:"无线电"}[s.power]||s.power;e.push({label:"附",action:"power",text:`岸电故障，应急电池保留${t}回路。`,tag:"设备"})}return s.lotteryName&&e.push({label:"附",action:"lottery",text:`公用泊位抽签：第一张签为${s.lotteryName}。`,tag:"公用"}),s.rollCall&&e.push({label:"附",action:"rollcall",text:s.rollCall==="老吴"?"夜班点名：老吴未应答，领班查舱。":"夜班点名：点名记录与编制名单不符。",tag:"人员"}),(s.leakFixed||s.leakIgnored)&&e.push({label:"附",action:"leak",text:s.leakFixed?"二号压载舱渗水，值班调度组织修补。":"二号压载舱渗水，值班调度记录后继续试验。",tag:"设备"}),s.extraCrew&&e.push({label:"附",action:"extraCrew",text:"非编人员纪小雨登船，值班调度批准。",tag:"授权"}),e}function jp(s,e){s.oldJi=e;const t=s.trustBonus||0;e==="board"?(s.extraCrew=!0,s.trustBonus=Math.min(.4,t+.2)):e==="refuse"?s.trustBonus=Math.max(-.4,t-.2):s.trustBonus=Math.min(.4,t+.05)}function hd(s,e){s.declared=e;const t=So(s,2);if(e==="yuan"){if(!s.shifts.slice(0,2).includes("tank"))return s.declared=null,{ok:!1,why:"水箱没有在前两班启用。两个潮周期已经过去了，天亮前标定不完。你只能报别的用途。"};const n=s.shifts.slice(0,2).includes("watch"),i=s.shifts.slice(0,2).includes("abort");return!n&&!i?(s.condition="lateYuan",{ok:!0,condition:"lateYuan"}):!n||!i?(s.condition="finishYuan",{ok:!0,condition:"finishYuan"}):(s.condition=null,{ok:!0,condition:null})}return e==="fan"?t.yuan>=2&&t.fan===0?(s.condition="returnProof",{ok:!0,condition:"returnProof",skeptical:!0}):(s.condition=t.fan>=2?null:"returnProof",{ok:!0,condition:s.condition,skeptical:t.yuan>0}):e==="public"?["bridge","lottery","abort"].filter(i=>s.shifts.slice(0,2).includes(i)).length===0?(s.condition="latePublic",{ok:!0,condition:"latePublic"}):(s.condition="publicProof",{ok:!0,condition:"publicProof"}):(s.condition="record",{ok:!0,condition:"record"})}function Yp(s,e){s.privateDone=!0,s.crewChoice=e;const t=e==="honest"?1:e==="procedure"?.2:.5;s.trust=Math.max(0,Math.min(1,t+(s.trustBonus||0)))}function qa(s){if(s.declared)return s.declared;const e=So(s);return e.yuan>=2&&e.law?"yuan":e.fan>=2&&e.yuan===0?"fan":e.public&&e.law&&e.fan>=1?"public":"stay"}function Zh(s,e=qa(s)){const t=n=>qt(s,n);return e==="yuan"?t("tank")&&t("watch")&&t("abort"):e==="fan"?t("bridge")&&t("lamp"):e==="public"?t("bridge")&&t("lottery")&&t("abort"):!1}function Kp(s,e={}){So(s);const t=qa(s),n=i=>qt(s,i);return s.declared==="fan"&&n("tank")&&n("watch")?"exposed":s.declared==="fan"&&!(n("bridge")&&n("lamp"))||s.declared==="yuan"&&!(n("tank")&&n("watch"))||s.declared==="yuan"&&!n("abort")||s.declared==="public"&&!(n("bridge")&&n("lottery")&&n("abort"))||s.condition==="abort"&&!n("abort")?"stay":t==="yuan"?!(n("tank")&&n("watch")&&n("abort"))||!e.complete||!e.orderOk||e.timedOut?"stay":s.trust<.6&&n("abort")?e.override?"exposed":"aborted":s.fleetAlert?"intercepted":"yuan":t==="fan"?!(n("bridge")&&n("lamp"))||!e.complete||!e.orderOk||e.timedOut?"stay":"fan":t==="public"?!(n("bridge")&&n("lottery")&&n("abort"))||!e.complete||!e.orderOk||e.timedOut?"stay":s.trust<.6?"aborted":"public":"stay"}const Jh="sb_playtest_log_v1",Qh=Date.now();let ja=[];try{const s=localStorage.getItem(Jh);s&&(ja=JSON.parse(s))}catch{}function Zp(){try{localStorage.setItem(Jh,JSON.stringify(ja.slice(-300)))}catch{}}function an(s,e={}){ja.push({name:s,t:Math.round((Date.now()-Qh)/1e3),...e}),Zp()}function Jp(){const s=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),events:ja},null,2)],{type:"application/json"}),e=URL.createObjectURL(s),t=document.createElement("a");t.href=e,t.download=`chapter3-playtest-${Date.now()}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),2e3),an("export_playtest")}function Qp(){return Math.round((Date.now()-Qh)/1e3)}const sc="sb_endings_seen_v1",Cr={yuan:"远去",aborted:"被中止",fan:"归泊",public:"公用",stay:"留岸",exposed:"揭穿",intercepted:"被截回",seized:"夺柄"},$p={yuan:"船离岸，岸灯熄灭。",aborted:"周岚拉下中止柄。",fan:"天亮时船回到坞边。",public:"闸口打开，抽签的人上船。",stay:"船留在岸上，记录写“未执行”。",exposed:"申报与记录对不上，试验取消。",intercepted:"巡逻艇在防波堤外截住船。",seized:"按住周岚的手，试验取消。"};function em(s){if(Cr[s])try{const e=JSON.parse(localStorage.getItem(sc)||"[]");e.includes(s)||e.push(s),localStorage.setItem(sc,JSON.stringify(e))}catch{}}function $h(){try{return JSON.parse(localStorage.getItem(sc)||"[]").filter(e=>Cr[e])}catch{return[]}}const fd={shaoping:{skin:["#bd967c","#7d5d49"],coat:["#3b525a","#17262b"],hair:"#202a2d",hat:"flat",brows:"tired",scarf:null,glasses:!1,headset:!1,tie:!1,badge:!1,stubble:!1},zhoulan:{skin:["#b98f74","#7a5947"],coat:["#2b424a","#101d22"],hair:"#1a2326",hat:"cap",brows:"stern",scarf:null,glasses:!1,headset:!0,tie:!1,badge:!0,stubble:!1},laoji:{skin:["#ac866d","#6f5142"],coat:["#414c3b","#19211a"],hair:"#6b6b62",hat:"flat",brows:"tired",scarf:"#733c34",glasses:!0,headset:!1,tie:!1,badge:!1,stubble:!0},guwei:{skin:["#b98f74","#775747"],coat:["#21363d","#0c181c"],hair:"#1d2528",hat:"officer",brows:"stern",scarf:null,glasses:!1,headset:!1,tie:!0,badge:!0,stubble:!1},xiaoyu:{skin:["#cda68a","#8a6754"],coat:["#37505a","#14242a"],hair:"#252b2c",hat:"hood",brows:"soft",scarf:"#4e656b",glasses:!1,headset:!1,tie:!1,badge:!1,stubble:!1},luoji:{skin:["#ac866d","#6a4d3f"],coat:["#2d3a40","#0b1519"],hair:"#232a2c",hat:"none",brows:"stern",scarf:"#5a3c32",glasses:!0,headset:!1,tie:!1,badge:!1,stubble:!1}};function tm(s){return s.hat==="hood"?"":`<ellipse cx="48" cy="36" rx="21" ry="9" fill="${s.hair}"/>`}function nm(s){return s.hat==="cap"?`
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
    `:""}function im(s){return`<path d="M20 84 C16 44 36 24 48 24 C60 24 80 44 76 84 C70 68 64 50 48 50 C32 50 26 68 20 84 Z" fill="${s.coat[0]}"/>`}function sm(s){return`<path d="M27 44 C31 28 65 28 69 44" fill="none" stroke="${s.coat[1]}" stroke-width="4" stroke-linecap="round"/><path d="M24 56 C22 70 24 82 30 90" fill="none" stroke="${s.coat[1]}" stroke-width="3" opacity=".7"/><path d="M72 56 C74 70 72 82 66 90" fill="none" stroke="${s.coat[1]}" stroke-width="3" opacity=".7"/>`}function rm(s){return s.scarf?`
    <path d="M36 78 Q48 86 60 78 L63 86 Q48 94 33 86 Z" fill="${s.scarf}"/>
    <path d="M60 83 L64 101 L58 102 L55 85 Z" fill="${s.scarf}" opacity=".9"/>
  `:""}function om(s){let e="";return s.glasses&&(e+=`
      <rect x="35" y="49" width="11" height="7" rx="3" fill="none" stroke="#1a2529" stroke-width="1.4"/>
      <rect x="50" y="49" width="11" height="7" rx="3" fill="none" stroke="#1a2529" stroke-width="1.4"/>
      <path d="M46 52 L50 52" stroke="#1a2529" stroke-width="1.2"/>
      <path d="M35 52 L29 51 M61 52 L67 51" stroke="#1a2529" stroke-width="1.2"/>
    `),s.headset&&(e+=`
      <path d="M28 42 C30 22 66 22 68 42" fill="none" stroke="#111b1f" stroke-width="2.4"/>
      <rect x="65" y="43" width="6" height="10" rx="2" fill="#111b1f"/>
      <path d="M67 53 Q66 62 56 63" fill="none" stroke="#111b1f" stroke-width="1.6"/>
      <circle cx="55" cy="63" r="1.8" fill="#111b1f"/>
    `),s.tie&&(e+='<path d="M48 96 L45 110 L48 126 L51 110 Z" fill="#172326"/><path d="M45 96 L51 96 L50 100 L46 100 Z" fill="#c9a45c" opacity=".8"/>'),s.badge&&(e+='<rect x="33" y="112" width="9" height="6" rx="1" fill="#c9a45c" opacity=".9"/><rect x="35" y="113.5" width="5" height="3" fill="#6b5226"/>'),s.stubble&&(e+='<path d="M31 60 Q48 86 65 60 L64 76 Q48 88 32 76 Z" fill="#241f1b" opacity=".14"/>'),e}function ef(s){const e=fd[s]||fd.shaoping,t=`p-${s}`,n=e.brows==="stern",i=e.brows==="soft";return`<svg viewBox="0 0 96 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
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

  ${e.hat==="hood"?im(e):""}
  <path d="M6 150 C10 112 28 96 48 96 C68 96 86 112 90 150 Z" fill="url(#${t}-coat)"/>
  <path d="M36 96 L48 112 L60 96 L67 102 L52 121 L44 121 L29 102 Z" fill="${e.coat[1]}" opacity=".85"/>
  <path d="M20 132 C24 112 34 101 44 98" fill="none" stroke="#9fc4cc" stroke-width="1.5" opacity=".12"/>
  <path d="M76 132 C72 112 62 101 52 98" fill="none" stroke="#000000" stroke-width="2" opacity=".18"/>
  <rect x="42" y="73" width="12" height="20" rx="3" fill="${e.skin[1]}"/>
  ${rm(e)}
  <ellipse cx="48" cy="55" rx="20" ry="25" fill="url(#${t}-skin)"/>
  <path d="M48 30 C62 33 68 43 68 55 C68 68 60 79 48 80 Z" fill="#000000" opacity=".13"/>
  <ellipse cx="28" cy="57" rx="3.2" ry="4.4" fill="${e.skin[1]}"/>
  <ellipse cx="68" cy="57" rx="3.2" ry="4.4" fill="${e.skin[1]}"/>
  ${tm(e)}
  ${e.hat==="hood"?sm(e):nm(e)}
  ${om(e)}
  <path d="M35 ${n?46:47} Q40 ${n?43:44} 45 ${n?45:46}" fill="none" stroke="#241d1b" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M51 ${n?45:46} Q56 ${n?43:44} 61 ${n?46:47}" fill="none" stroke="#241d1b" stroke-width="1.7" stroke-linecap="round"/>
  <ellipse cx="40" cy="53" rx="2.2" ry="1.4" fill="#121a1d"/>
  <ellipse cx="56" cy="53" rx="2.2" ry="1.4" fill="#121a1d"/>
  <path d="M48 54 Q46 60 49.5 61" fill="none" stroke="${e.skin[1]}" stroke-width="1.2" stroke-linecap="round" opacity=".85"/>
  <path d="M${i?44:42} 68 L${i?52:54} 68" fill="none" stroke="#5f3f38" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>
  <path d="M64 38 C72 52 71 72 62 87" fill="none" stroke="#a9d4da" stroke-width="1.8" opacity=".22"/>
  <rect width="96" height="150" fill="#000" opacity=".02"/>
</svg>`}const am="./";function Bs(s){return`${am}${String(s).replace(/^\/+/,"")}`}let mt=null,Ln=null,cl=!1,_i=!1,ys=.55;try{_i=localStorage.getItem("sb_muted")==="1"}catch{}try{const s=Number(localStorage.getItem("sb_volume"));Number.isFinite(s)&&(ys=Math.max(0,Math.min(1,s)))}catch{}const ka=[];let go=null;function vo(s){const e=s.sampleRate*6,t=s.createBuffer(1,e,s.sampleRate),n=t.getChannelData(0);let i=0;for(let r=0;r<e;r+=1){const o=Math.random()*2-1;i=(i+.02*o)/1.02,n[r]=i*3.4}return t}function tf(){if(cl)return;const s=window.AudioContext||window.webkitAudioContext;if(!s)return;cl=!0;try{mt=new s}catch{cl=!1;return}Ln=mt.createGain(),Ln.gain.value=_i?0:ys,Ln.connect(mt.destination),document.addEventListener("visibilitychange",()=>{mt&&(document.hidden?mt.suspend().catch(()=>{}):mt.resume().catch(()=>{}))});const e=mt.createBufferSource();e.buffer=vo(mt),e.loop=!0;const t=mt.createBiquadFilter();t.type="lowpass",t.frequency.value=420;const n=mt.createGain();n.gain.value=.09,e.connect(t).connect(n).connect(Ln),e.start();const i=mt.createBufferSource();i.buffer=vo(mt),i.loop=!0;const r=mt.createBiquadFilter();r.type="highpass",r.frequency.value=900;const o=mt.createGain();o.gain.value=.018,i.connect(r).connect(o).connect(Ln),i.start(),ka.length=0;const a=mt.createBiquadFilter();a.type="lowpass",a.frequency.value=620;const l=mt.createGain();l.gain.value=.05,a.connect(l).connect(Ln),[55,82.5,110].forEach((y,g)=>{const m=mt.createOscillator();m.type=g===2?"triangle":"sine",m.frequency.value=y,m.detune.value=(g-1)*4;const M=mt.createGain();M.gain.value=g===1?.32:.45,m.connect(M).connect(a),m.start(),ka.push({osc:m,gain:M})}),setInterval(()=>{if(!mt||_i||document.hidden)return;const y=mt.currentTime,g=mt.createOscillator(),m=mt.createGain();g.type="sawtooth",g.frequency.setValueAtTime(170+Math.random()*90,y),g.frequency.exponentialRampToValueAtTime(60,y+.45),m.gain.setValueAtTime(1e-4,y),m.gain.exponentialRampToValueAtTime(.018,y+.03),m.gain.exponentialRampToValueAtTime(1e-4,y+.55),g.connect(m).connect(Ln),g.start(y),g.stop(y+.6)},13e3);const c=mt.createBufferSource();c.buffer=vo(mt),c.loop=!0;const d=mt.createBiquadFilter();d.type="highpass",d.frequency.value=1800,go=mt.createGain(),go.gain.value=0,c.connect(d).connect(go).connect(Ln),c.start();const h=mt.createOscillator();h.type="sine",h.frequency.value=48;const f=mt.createGain();f.gain.value=.035,h.connect(f).connect(Ln),h.start();const p=mt.createOscillator();p.frequency.value=.06;const v=mt.createGain();v.gain.value=.012,p.connect(v).connect(f.gain),p.start()}function Vn(s="tick"){if(!mt||_i)return;const e=mt.currentTime;if(s==="thunder"){const c=mt.createBufferSource();c.buffer=vo(mt);const d=mt.createBiquadFilter();d.type="lowpass",d.frequency.value=160;const h=mt.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.14,e+.08),h.gain.exponentialRampToValueAtTime(1e-4,e+1.4),c.connect(d).connect(h).connect(Ln),c.start(e),c.stop(e+1.5);return}if(s==="radio"){const c=mt.createBufferSource();c.buffer=vo(mt);const d=mt.createBiquadFilter();d.type="bandpass",d.frequency.value=1500,d.Q.value=1.4;const h=mt.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.06,e+.02),h.gain.exponentialRampToValueAtTime(1e-4,e+.35),c.connect(d).connect(h).connect(Ln),c.start(e),c.stop(e+.4);return}const t=mt.createOscillator(),n=mt.createGain(),i={tick:[520,"square",.045,.12],clunk:[92,"sine",.16,.22],step:[72,"sine",.09,.1],valve:[160,"sawtooth",.07,.28],bell:[880,"sine",.06,1.2],alarm:[660,"square",.08,.28],horn:[110,"sine",.1,1.6]}[s]||[520,"square",.045,.12],[r,o,a,l]=i;t.type=o,t.frequency.setValueAtTime(r,e),s==="valve"&&t.frequency.exponentialRampToValueAtTime(70,e+l),s==="alarm"&&t.frequency.exponentialRampToValueAtTime(320,e+l),s==="bell"&&t.frequency.exponentialRampToValueAtTime(440,e+l),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(a,e+.012),n.gain.exponentialRampToValueAtTime(1e-4,e+l),t.connect(n).connect(Ln),t.start(e),t.stop(e+l+.05)}function zs(s){if(!mt||!ka.length)return;const e=s==="tense"?[49,73.4,98]:s==="dawn"?[65.4,98,130.8]:[55,82.5,110];ka.forEach((t,n)=>{t.osc.frequency.setTargetAtTime(e[n],mt.currentTime,1.2)})}function pd(s){!mt||!go||go.gain.setTargetAtTime(s?.05:0,mt.currentTime,.8)}function lm(){_i=!_i;try{localStorage.setItem("sb_muted",_i?"1":"0")}catch{}return Ln&&mt&&Ln.gain.linearRampToValueAtTime(_i?0:ys,mt.currentTime+.4),_i}function cm(){return _i}function md(){return ys}function um(s){ys=Math.max(0,Math.min(1,Number(s)||0));try{localStorage.setItem("sb_volume",String(ys))}catch{}return Ln&&mt&&Ln.gain.linearRampToValueAtTime(_i?0:ys,mt.currentTime+.15),ys}const Ei=(s,e=document)=>e.querySelector(s);let Rs=null;const Gs=()=>!!document.querySelector(".settings-wrap,.help-wrap,.log-wrap,.note-wrap,.briefing-wrap"),Pa={yuan:{name:"远驻",desc:"让望海号离开岸，自己过一夜。",why:"你要证明：船员不靠码头，也能活下去。",reqs:["tank","watch","abort"]},fan:{name:"返港",desc:"让它出去，再平安回来。",why:"你要证明：这艘船能离开，也能回得来。",reqs:["bridge","lamp"]},public:{name:"公用泊位",desc:"把船和泊位让给抽到签的普通人。",why:"你要证明：这艘船不必只属于试验队。",reqs:["bridge","lottery","abort"]}},nt={stage:Ei("#stage"),panel:Ei("#panel"),narrative:Ei("#narrative"),hud:Ei("#hud"),clock:Ei("#clock"),chapter:Ei("#chapter-label"),count:Ei("#public-count"),toast:Ei("#toast"),fade:Ei("#fade"),title:Ei("#title-screen")};function Rr({chapter:s,clock:e,count:t,visible:n=!0}={}){nt.hud.classList.toggle("hidden",!n),s&&(nt.chapter.textContent=s),e&&(nt.clock.textContent=e),t!==void 0&&(nt.count.textContent=`公开记录 ${t}`)}function nf(){nt.panel.innerHTML="",nt.panel.classList.remove("side")}let gd=null;function Ci(s,e=2600){nt.toast.textContent=s,nt.toast.classList.remove("hidden"),clearTimeout(gd),gd=setTimeout(()=>nt.toast.classList.add("hidden"),e)}function Vs(s=600){return new Promise(e=>{nt.fade.classList.add("on"),setTimeout(e,s)})}function es(s=600){return new Promise(e=>{nt.fade.classList.remove("on"),setTimeout(e,s)})}function Tt(s,{hold:e=0,className:t=""}={}){return new Promise(n=>{if(nt.narrative.innerHTML=s,nt.narrative.className=t,nt.narrative.classList.remove("hidden","dim"),!e)return n();nt.narrative.style.pointerEvents="auto";let i=!1;const r=()=>{i||(i=!0,window.removeEventListener("keydown",o),nt.narrative.removeEventListener("click",r),nt.narrative.classList.add("dim"),nt.narrative.style.pointerEvents="",setTimeout(()=>{nt.narrative.classList.add("hidden"),n()},450))},o=a=>{a.code!=="Space"&&a.code!=="Enter"||(a.preventDefault(),r())};window.addEventListener("keydown",o),nt.narrative.addEventListener("click",r),setTimeout(r,e)})}function No(){nt.narrative.classList.add("hidden")}const iu={邵平:"shaoping",周岚:"zhoulan",老纪:"laoji",顾苇:"guwei",纪小雨:"xiaoyu",罗辑:"luoji",电话那头:"luoji"},rc=[],oc=s=>s.replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"");function dm(s){try{if(localStorage.getItem("sb_tts")==="0"||!window.speechSynthesis)return;const e=new SpeechSynthesisUtterance(oc(s));e.lang="zh-CN",e.rate=.92;const t=localStorage.getItem("sb_voice");if(t){const n=speechSynthesis.getVoices().find(i=>i.name===t);n&&(e.voice=n)}speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}}function sf(){if(document.querySelector(".log-wrap"))return;const s=rc.length?rc.map(n=>`<div class="log-entry"><b>${n.speaker}</b><span>${n.line}</span></div>`).join(""):'<div class="log-entry"><span>还没有对话。</span></div>',e=document.createElement("div");e.className="log-wrap",e.innerHTML=`<div class="log-card"><h3>对话记录</h3><div class="log-list">${s}</div><div class="log-close"><button class="btn primary" data-close>返回</button></div></div>`,document.getElementById("app").appendChild(e);const t=()=>e.remove();e.querySelector("[data-close]").addEventListener("click",t),e.addEventListener("click",n=>{n.target===e&&t()})}const rf=new Set(["zhoulan","shaoping","laoji","guwei","xiaoyu"]);function hm(s){const e=iu[s];if(!e)return"";const t=rf.has(e)?`<img src="${Bs(`assets/portraits/${e}.png`)}" alt="" draggable="false" />`:ef(e);return`<div class="portrait p-${e}">${t}</div>`}function fm(s,e,t){s.innerHTML=e;const n=[],i=f=>{f.childNodes.forEach(p=>{p.nodeType===3?n.push({node:p,text:p.nodeValue}):i(p)})};i(s);const r=n.map(f=>f.text);n.forEach(f=>f.node.nodeValue=""),s.classList.add("typing");let o=0,a=0,l=0,c=!1;const d=()=>{c||(c=!0,clearTimeout(l),n.forEach((f,p)=>f.node.nodeValue=r[p]),s.classList.remove("typing"),t==null||t())},h=()=>{if(!c){for(;o<n.length;){const f=n[o];if(a<f.text.length){f.node.nodeValue+=f.text[a++],l=setTimeout(h,f.text[a-1]==="。"?90:22);return}o+=1,a=0}d()}};return l=setTimeout(h,160),{finish:d,isDone:()=>c}}function ze({speaker:s,role:e="",line:t,choices:n=null,continueLabel:i="继续"}){return nt.panel.classList.remove("side"),rc.push({speaker:s,line:oc(t)}),new Promise(r=>{const o=n&&n.length?`<div class="choices">${n.map((p,v)=>`<button class="choice" data-value="${p.value}"><span class="num">0${v+1}</span>${p.label}${p.desc?`<span class="choice-desc">${p.desc}</span>`:""}</button>`).join("")}</div>`:`<div class="continue"><button class="btn primary" data-continue>${i}</button></div>`,a=hm(s);nt.panel.innerHTML=`
      <div class="dialogue">
        <div class="dialogue-box ${a?"":"no-portrait"} speaker-${iu[s]||"none"}">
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
      </div>`;const l=nt.panel.querySelector(".dialogue-line");dm(t);let c=0;const d=fm(l,t,()=>{const p=document.getElementById("sr-live");p&&(p.textContent=`${s}：${oc(t)}`),(!n||!n.length)&&localStorage.getItem("sb_auto")==="1"&&(c=setTimeout(()=>{var v;Gs()||(v=nt.panel.querySelector("[data-continue]"))==null||v.click()},1500))});l.addEventListener("click",()=>d.finish());const h=p=>{var v,y;if(!Gs()){if(p.code==="KeyL"){sf();return}if(p.code==="Space"||p.code==="Enter"){if(!d.isDone()){d.finish(),p.preventDefault();return}(!n||!n.length)&&((v=nt.panel.querySelector("[data-continue]"))==null||v.click())}if(n&&/^Digit[1-9]$/.test(p.code)){const g=Number(p.code.slice(5))-1;(y=nt.panel.querySelectorAll(".choice")[g])==null||y.click()}}};window.addEventListener("keydown",h);const f=p=>{clearTimeout(c),window.removeEventListener("keydown",h),d.finish(),nt.panel.innerHTML="",r(p)};n&&n.length?nt.panel.querySelectorAll(".choice").forEach(p=>{p.addEventListener("click",()=>f(p.dataset.value))}):nt.panel.querySelector("[data-continue]").addEventListener("click",()=>f(!0))})}function pm(s){return new Promise(e=>{const t=document.createElement("div");t.className="ending-wrap",t.innerHTML=`
      <div class="ending-card">
        <div class="ending-kicker">${s.kicker}</div>
        <h2 class="ending-title">${s.title}</h2>
        ${s.lines.map(n=>`<p class="ending-line">${n}</p>`).join("")}
        <p class="ending-quote">“${s.quote}”<span class="who">—— ${s.who}</span></p>
        <div class="ending-actions"><button class="btn primary" data-next>查看公开记录</button></div>
      </div>`,document.getElementById("app").appendChild(t),t.querySelector("[data-next]").addEventListener("click",()=>{t.remove(),e()})})}function mm(s,{verdict:e="待复核",stamp:t="浮坞七号",actions:n=""}={}){nt.panel.classList.remove("side"),nt.panel.classList.remove("side");const i=s.map(r=>`<div class="record-row"><span class="n">${r.label||`${String(r.shift).padStart(2,"0")} 班`}</span><span class="r">${r.text}</span><span class="st">${r.tag}</span></div>`).join("");nt.panel.innerHTML=`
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
    </div>`}function gm({state:s,start:e,end:t,title:n,kicker:i,note:r,intent:o,executeLabel:a,onPlace:l,onUnplace:c,onExecute:d}){const h={tank:"W",watch:"N",bridge:"B",lamp:"L",abort:"K",lottery:"M"},f=["tank","watch","bridge","lamp","abort","lottery"],p=_=>_==="tank"&&e>1||_==="abort"&&e>2||_==="watch"&&e>2;let v=null;const y=_=>{var G;const F=s.shifts[_],R=s.locked[_],D=F?((G=fi[F])==null?void 0:G.short)||F:"";return`
      <div class="shift-no"><span>${["第一班","第二班","第三班","第四班"][_]}</span><span class="shift-tide">潮位 ${["2.8","2.4","1.9","1.2"][_]} · ${["04:00","03:00","02:00","01:00"][_]}</span></div>
      ${F?`<div class="shift-name">${D}</div><div class="shift-done">${R?"已执行 · 记录已写入":"待执行"}</div>`:'<div class="shift-empty">空班</div>'}
      ${F&&!R?'<span class="shift-x">×</span>':""}`},g=s.shifts.map((_,F)=>F<e||F>t?"":`<div class="shift ${s.locked[F]?"locked":""} ${_?"filled":""}" data-shift="${F}">${y(F)}</div>`).join(""),m=f.map(_=>{const F=fi[_],R=s.shifts.includes(_),D=p(_);return`
        <button class="action ${R?"used":""} ${_==="tank"||_==="abort"?"hint-warn":""} ${D?"expired":""}" data-action="${_}" draggable="${R||D?"false":"true"}" title="${F.hint}" ${D?"disabled":""}>
          <div class="action-tag">设备 ${h[_]}${D?" · 已过窗口":""}</div>
          <div class="action-name">${F.short}</div>
          <div class="action-log">${F.log}</div>
          <div class="action-hint">${F.hint}</div>
          <div class="action-read">记录会读作 <b>${F.read}</b></div>
        </button>`}).join("");nt.panel.classList.add("side"),nt.panel.innerHTML=`
    <div class="panel-shell">
      <div class="plan">
        <div class="plan-top">
          <div class="plan-title">${n}<small>${i}</small></div>
          <div class="plan-intent">${o}</div>
        </div>
        <div class="touch-plan-hint">轻触设备，再轻触班次；轻触已排班次可撤回。</div>
        <div class="shifts">${g}</div>
        <div class="actions">${m}</div>
        <div class="panel-actions">
          <span class="panel-note">${r}</span>
          <button class="btn primary" data-execute disabled>${a}</button>
        </div>
      </div>
    </div>`;const M=nt.panel.querySelector("[data-execute]"),b=()=>{nt.panel.querySelectorAll(".action").forEach(F=>{const R=F.dataset.action;F.classList.toggle("selected",v===R),F.classList.toggle("used",s.shifts.includes(R))}),nt.panel.querySelectorAll(".shift").forEach(F=>{const R=Number(F.dataset.shift);F.innerHTML=y(R),F.classList.toggle("locked",s.locked[R]),F.classList.toggle("filled",!!s.shifts[R])});const _=s.shifts.slice(e,t+1).filter(F=>!F).length;M.disabled=_>0,M.title=_>0?`还差 ${_} 个班次`:a,M.setAttribute("aria-label",_>0?`还差 ${_} 个班次`:a)};nt.panel.querySelectorAll(".action").forEach(_=>{_.addEventListener("click",()=>{_.classList.contains("used")||_.classList.contains("expired")||(v=v===_.dataset.action?null:_.dataset.action,b())}),_.addEventListener("dragstart",F=>{_.classList.contains("used")||_.classList.contains("expired")||(F.dataTransfer.setData("text/plain",_.dataset.action),F.dataTransfer.effectAllowed="move",_.classList.add("dragging"))}),_.addEventListener("dragend",()=>_.classList.remove("dragging"))}),nt.panel.querySelectorAll(".shift").forEach(_=>{_.addEventListener("dragover",F=>{const R=Number(_.dataset.shift);s.locked[R]||s.shifts[R]||(F.preventDefault(),F.dataTransfer.dropEffect="move",_.classList.add("drop-target"))}),_.addEventListener("dragleave",()=>_.classList.remove("drop-target")),_.addEventListener("drop",F=>{F.preventDefault(),_.classList.remove("drop-target");const R=Number(_.dataset.shift);if(s.locked[R]||s.shifts[R])return;const D=F.dataTransfer.getData("text/plain");if(!D)return;const G=l(D,R);G.ok?(v=null,b()):Ci(G.why)}),_.addEventListener("click",()=>{const F=Number(_.dataset.shift);if(s.locked[F])return;if(s.shifts[F]){c(F)&&(v=null,b());return}if(!v){Ci("先在下面选一件设备。");return}const R=l(v,F);R.ok?(v=null,b()):Ci(R.why)})}),Rs&&window.removeEventListener("keydown",Rs),Rs=_=>{if(Gs()||_.target&&_.target.tagName==="INPUT")return;const F=["tank","watch","bridge","lamp","abort","lottery"];if(/^Digit[1-6]$/.test(_.code)){const G=F[Number(_.code.slice(5))-1];if(s.shifts.includes(G)||p(G))return;v=v===G?null:G,b(),_.preventDefault();return}const D={KeyQ:e,KeyW:e+1,KeyE:e+2,KeyR:e+3}[_.code];if(D!==void 0&&D<=t){if(s.locked[D])return;if(!v){Ci("先按 1–6 选设备。");return}const G=l(v,D);G.ok?(v=null,b()):Ci(G.why),_.preventDefault()}},window.addEventListener("keydown",Rs),M.addEventListener("click",()=>{M.disabled||(Rs&&(window.removeEventListener("keydown",Rs),Rs=null),nt.panel.innerHTML="",d())})}function vm({no:s="第三章",title:e="空自试验令",sub:t="危机纪元 12 年 · 浮坞七号"}={}){return new Promise(n=>{const i=document.createElement("div");i.className="chapter-card",i.innerHTML=`<div class="chapter-no">${s}</div><div class="chapter-name">${e}</div><div class="chapter-sub">${t}</div><div class="chapter-line"></div>`,document.getElementById("app").appendChild(i),setTimeout(()=>{i.classList.add("out"),setTimeout(()=>{i.remove(),n()},700)},1900)})}function xm(){return nt.panel.classList.remove("side"),new Promise(s=>{const e=document.createElement("div");e.className="note-wrap",e.innerHTML=`
      <div class="note-card">
        <div class="note-kicker">浮坞七号 · 调度台抽屉</div>
        <div class="note-text">让望海号离开岸。<br />不要留名。</div>
        <div class="note-sign">—— 没有落款</div>
        <div class="note-actions">
          <button class="note-choice" data-note="follow">把条子收进内袋。<span>照它做。今晚的记录里不会出现你的名字。</span></button>
          <button class="note-choice" data-note="report">把条子交给邵平。<span>让复核员知道有人在替这艘船安排命运。</span></button>
          <button class="note-choice" data-note="burn">就着工作灯烧掉。<span>当没看见。但你已经看见了。</span></button>
        </div>
      </div>`,document.getElementById("app").appendChild(e),e.querySelectorAll("[data-note]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.note;e.remove(),s(n)})})})}function ym(){return new Promise(s=>{const e=document.createElement("div");e.className="note-wrap",e.innerHTML=`
      <div class="note-card" style="transform:rotate(.25deg)">
        <div class="note-kicker">浮坞七号 · 空自试验令</div>
        <div class="note-text" style="font-size:16px;line-height:1.95">兹许可 <b>望海号</b> 于今夜执行一次受控试验。<br />试验期间，值班调度对公开记录负责。</div>
        <div class="note-sign">值班调度：__________</div>
        <div class="note-actions">
          <button class="note-choice" data-permit="name">签“顾苇”。<span>把名字写进许可，也写进记录。</span></button>
          <button class="note-choice" data-permit="anon">签“值班调度”。<span>你还在，但没人记得是你。</span></button>
          <button class="note-choice" data-permit="shaoping">让邵平签。<span>他会签，但会记住你让他签。</span></button>
        </div>
      </div>`,document.getElementById("app").appendChild(e),e.querySelectorAll("[data-permit]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.permit;e.remove(),s(n)})})})}function wm(){return nt.panel.classList.remove("side"),new Promise(s=>{nt.panel.innerHTML=`
      <div class="inspection-prompt">
        <div>
          <div class="t">开工前巡视</div>
          <div class="d">离开工还有半小时。你可以先点开场景里的设备看看，再决定今晚怎么排班。</div>
          <div class="chips"><span>水箱</span><span>接驳桥</span><span>中止柄</span><span>公示板</span><span>望海号</span></div>
        </div>
        <button class="btn primary" data-begin>开始排班</button>
      </div>`,nt.panel.querySelector("[data-begin]").addEventListener("click",()=>{nt.panel.innerHTML="",s()})})}function of(){return new Promise(s=>{let e=null;const t=Object.entries(Pa).map(([r,o])=>`
        <button class="route-card" data-route="${r}">
          <div class="route-name">${o.name}</div>
          <div class="route-desc">${o.desc}</div>
          <div class="route-reqs">${o.reqs.map(a=>`<span>${fi[a].short}</span>`).join("")}</div>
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
      </div>`,document.getElementById("app").appendChild(n);const i=n.querySelector("[data-start]");n.querySelectorAll(".route-card").forEach(r=>{r.addEventListener("click",()=>{e=r.dataset.route,n.querySelectorAll(".route-card").forEach(o=>o.classList.toggle("selected",o===r)),i.disabled=!1})}),i.addEventListener("click",()=>{n.remove(),s(e)}),n.querySelector("[data-none]").addEventListener("click",()=>{n.remove(),s(null)}),n.querySelector("[data-help]").addEventListener("click",af)})}function _m(s){const e=document.getElementById("objective");if(!e)return;const t=s.declared||s.intent;if(!t){e.classList.add("hidden");return}const n=Pa[t],i=s.intent?Pa[s.intent]:null,r=s.declared?Pa[s.declared]:null,o=i&&r&&s.intent!==s.declared,a=n.reqs.map(f=>{const p=s.shifts.includes(f);return`<span class="obj-req ${p&&qt(s,f)?"done":p?"planned":""}">${fi[f].short}</span>`}).join(""),l={yuan:0,fan:0,law:0,public:0};s.shifts.filter(Boolean).forEach(f=>{l[fi[f].tone]=(l[fi[f].tone]||0)+1});const c=s.shifts.some((f,p)=>f&&!s.locked[p]),d=s.shifts.some(Boolean)?`<div class="obj-ledger"><span>${c?"排班预览":"记录读作"}</span>
        <b class="led-y">远驻 ${l.yuan}</b>
        <b class="led-f">返港 ${l.fan}</b>
        <b class="led-l">授权 ${l.law}</b>
        ${l.public?`<b class="led-p">公用 ${l.public}</b>`:""}
      </div>`:"",h=[];i&&h.push(`<div class="obj-top">私下目标<b>${i.name}</b></div>`),r&&h.push(`<div class="obj-top ${o?"obj-diverge":""}">已申报<b>${r.name}</b></div>`),o&&h.push(`<div class="obj-why obj-diverge">你私下想让它 ${i.name}，公开申报的是 ${r.name}。</div>`),e.innerHTML=`
    ${h.join("")}
    <div class="obj-why">${n.why}</div>
    <div class="obj-reqs">${a}</div>
    ${d}
    <div class="obj-trust">周岚 <b class="${(s.trust??.5)>=.68?"trust-high":(s.trust??.5)>=.5?"trust-mid":"trust-low"}">${(s.trust??.5)>=.68?"信你":(s.trust??.5)>=.5?"观察":(t==="yuan"||t==="public")&&qt(s,"abort")?"戒备 · 可能中止":"戒备"}</b></div>`,e.classList.remove("hidden")}let vd=null;function bm({title:s,body:e,tag:t=""}){var r;(r=document.querySelector(".inspect-card"))==null||r.remove(),clearTimeout(vd);const n=document.createElement("div");n.className="inspect-card",n.innerHTML=`
    <button class="inspect-close" aria-label="关闭">×</button>
    <div class="inspect-title">${s}</div>
    <div class="inspect-body">${e}</div>
    ${t?`<div class="inspect-tag">${t}</div>`:""}`,document.getElementById("app").appendChild(n);const i=()=>n.remove();n.querySelector(".inspect-close").addEventListener("click",i),vd=setTimeout(i,9e3)}const Mm=".settings-wrap,.help-wrap,.log-wrap,.note-wrap,.briefing-wrap,.rollcall-wrap,.ballast-wrap,.align-wrap,.radio-wrap,.lottery-wrap";let Kr=null;function Sm(){if(Kr)return;const s=document.getElementById("app");if(!s)return;let e=null;const t=()=>{var l;const i=document.querySelectorAll(Mm),r=i.length?i[i.length-1]:null;if(r===Kr)return;if(Kr=r,!r){e&&document.contains(e)&&((l=e.focus)==null||l.call(e)),e=null;return}e=document.activeElement,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true");const a=[...r.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])')].filter(c=>c.offsetParent!==null)[0];a&&a.focus()};new MutationObserver(t).observe(s,{childList:!0,subtree:!0}),document.addEventListener("keydown",i=>{if(!Kr||i.code!=="Tab")return;const r=[...Kr.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])')].filter(l=>l.offsetParent!==null);if(!r.length)return;const o=r[0],a=r[r.length-1];i.shiftKey&&document.activeElement===o?(i.preventDefault(),a.focus()):!i.shiftKey&&document.activeElement===a&&(i.preventDefault(),o.focus())},!0),t()}function Tm(){try{const s=localStorage.getItem("sb_text_size")||"normal",e=localStorage.getItem("sb_reduce_motion"),t=e===null?window.matchMedia("(prefers-reduced-motion: reduce)").matches:e==="1";document.body.dataset.textSize=s,document.body.classList.toggle("reduce-motion",t)}catch{}}function Em(){if(document.querySelector(".help-wrap"))return;const s=[["浮坞七号","危机纪元初期的民用试验浮坞。四个班次、六个可动设备、一份公开记录。望海号是一艘六十米民用试验船，没有武器。"],["顾苇","见习调度员。她想证明自己不只是“会记录的人”。值班记录最后一行签谁的名字，是她的选择。"],["邵平","现场复核员。只看公开记录，不读心。望海号的第一张试验许可就是他签的；船跑了，签字的人担着。"],["周岚","夜班领班。上一班，她的丈夫在望海号的姊妹船上失联。她不替别人签字；柄给她，她真的会拉。"],["老纪","浮坞老工人，干了二十二年。妻子死在这座坞上。女儿纪小雨在抽签名单上。"],["纪小雨","抽签名单上的普通人。她要自己决定，不要别人替她签字。"],["罗辑","没有落款的声音。他需要一条不需要舰队许可就能离开岸的船。"],["术语","远驻=船离开岸自己过夜；返港=出去再回来；公用=把泊位让给抽签的人；中止柄=乘员能真的停船；公开记录=谁都能查的动作记录。"]],e=document.createElement("div");e.className="help-wrap",e.innerHTML=`<div class="help-card"><h3>人物与术语档案</h3><dl>${s.map(([n,i])=>{const r=iu[n];return`<div class="help-row"><dt>${r&&rf.has(r)?`<img class="codex-thumb" src="${Bs(`assets/portraits/${r}.png`)}" alt="" />`:r==="luoji"?`<div class="codex-thumb codex-thumb-svg">${ef("luoji")}</div>`:""}${n}</dt><dd>${i}</dd></div>`}).join("")}</dl><div class="help-close"><button class="btn primary" data-close>返回</button></div></div>`,document.getElementById("app").appendChild(e);const t=()=>e.remove();e.querySelector("[data-close]").addEventListener("click",t),e.addEventListener("click",n=>{n.target===e&&t()})}function Am(){if(document.querySelector(".help-wrap"))return;const s=$h(),e=Object.entries(Cr).map(([i,r])=>`<div class="help-row"><dt>${s.includes(i)?"已见":"未 见"}</dt><dd>${s.includes(i)?`${r} — ${$p[i]}`:"？？？"}</dd></div>`).join(""),t=document.createElement("div");t.className="help-wrap",t.innerHTML=`<div class="help-card"><h3>历史档案 · 已见 ${s.length}/${Object.keys(Cr).length}</h3><dl>${e}</dl><div class="help-close"><button class="btn primary" data-close>返回</button></div></div>`,document.getElementById("app").appendChild(t);const n=()=>t.remove();t.querySelector("[data-close]").addEventListener("click",n),t.addEventListener("click",i=>{i.target===t&&n()})}function Cm(){var i,r;const s=localStorage.getItem("sb_voice")||"",n=(((r=(i=window.speechSynthesis)==null?void 0:i.getVoices)==null?void 0:r.call(i))||[]).filter(o=>/^zh|chinese|中文/i.test(`${o.lang} ${o.name}`)).map(o=>`<option value="${o.name}" ${o.name===s?"selected":""}>${o.name}</option>`).join("");return`<option value="" ${s?"":"selected"}>系统默认</option>${n}`}function ul(){if(document.querySelector(".settings-wrap"))return;const s=localStorage.getItem("sb_text_size")||"normal",e=localStorage.getItem("sb_reduce_motion")==="1",t=document.createElement("div");t.className="settings-wrap",t.innerHTML=`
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
        <span class="label">音量<span class="hint">环境声、音效与音乐床；朗读音量由系统控制。</span></span>
        <span class="volume-control"><input type="range" min="0" max="100" value="${Math.round(md()*100)}" data-volume /><b data-volume-label>${Math.round(md()*100)}%</b></span>
      </div>
      <div class="setting-row">
        <span class="label">画质<span class="hint">高：4K/高模，约 45–55 FPS；标准：1K/低模，优先 60 FPS。</span></span>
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
        <span class="label">朗读音色<span class="hint">只列出系统中可用的中文语音。</span></span>
        <select class="voice-select" data-voice>${Cm()}</select>
      </div>
      <div class="setting-row">
        <span class="label">朗读对话<span class="hint">使用浏览器中文语音，默认开启；可关。</span></span>
        <span class="seg" data-seg="tts">
          <button data-tts="0" class="${localStorage.getItem("sb_tts")==="0"?"on":""}">关</button>
          <button data-tts="1" class="${localStorage.getItem("sb_tts")==="0"?"":"on"}">开</button>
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
        <span class="label">手动存档<span class="hint">保存当前班次，刷新后可继续。</span></span>
        <button class="btn" data-save style="padding:7px 12px">保存</button>
      </div>
      <div class="setting-row">
        <span class="label">试玩记录<span class="hint">导出时间、选择和结局，用于试玩分析。</span></span>
        <button class="btn" data-export style="padding:7px 12px">导出 JSON</button>
      </div>
      <div class="settings-close">
        <button class="btn ghost" data-restart>重新开始本章</button>
        <button class="btn primary" data-close>返回</button>
      </div>
    </div>`,document.getElementById("app").appendChild(t);const n=()=>t.remove();t.querySelector("[data-close]").addEventListener("click",n),t.addEventListener("click",o=>{o.target===t&&n()}),t.querySelectorAll("[data-quality]").forEach(o=>{o.addEventListener("click",()=>{localStorage.getItem("sb_quality")!==o.dataset.quality&&window.confirm("切换画质会重新载入页面，并回到当前班次。继续吗？")&&(document.dispatchEvent(new CustomEvent("sb-save-before-reload")),localStorage.setItem("sb_quality",o.dataset.quality),location.reload())})});const i=t.querySelector("[data-volume]");if(i){const o=t.querySelector("[data-volume-label]");i.addEventListener("input",()=>{const a=um(Number(i.value)/100);o&&(o.textContent=`${Math.round(a*100)}%`)})}t.querySelectorAll("[data-size]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.size;document.body.dataset.textSize=a,localStorage.setItem("sb_text_size",a),t.querySelectorAll("[data-size]").forEach(l=>l.classList.toggle("on",l===o))})});const r=t.querySelector("[data-voice]");r&&r.addEventListener("change",()=>{try{localStorage.setItem("sb_voice",r.value)}catch{}}),t.querySelectorAll("[data-tts]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.tts==="1";if(localStorage.setItem("sb_tts",a?"1":"0"),!a)try{speechSynthesis.cancel()}catch{}t.querySelectorAll("[data-tts]").forEach(l=>l.classList.toggle("on",l===o))})}),t.querySelectorAll("[data-auto]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.auto==="1";localStorage.setItem("sb_auto",a?"1":"0"),t.querySelectorAll("[data-auto]").forEach(l=>l.classList.toggle("on",l===o))})}),t.querySelectorAll("[data-motion]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.motion==="1";document.body.classList.toggle("reduce-motion",a),localStorage.setItem("sb_reduce_motion",a?"1":"0"),t.querySelectorAll("[data-motion]").forEach(l=>l.classList.toggle("on",l===o))})}),t.querySelector("[data-log]").addEventListener("click",()=>{n(),sf()}),t.querySelector("[data-save]").addEventListener("click",()=>{document.dispatchEvent(new CustomEvent("sb-save-now"))}),t.querySelector("[data-export]").addEventListener("click",()=>Jp()),t.querySelector("[data-codex]").addEventListener("click",()=>{n(),Em()}),t.querySelector("[data-archive]").addEventListener("click",()=>{n(),Am()}),t.querySelector("[data-restart]").addEventListener("click",()=>{window.confirm("重新开始本章会清除当前存档。确定吗？")&&(localStorage.removeItem("sb_chapter3_save_v2"),location.reload())})}function af(){if(document.querySelector(".help-wrap"))return;const s=[["远驻","让船离开岸、在岸外过夜。需要：闭环水箱、独立夜班、中止柄。"],["返港","让船出去再回来。需要：接驳桥、归泊灯。"],["公用","把泊位和船让给抽签的普通人。需要：接驳桥、泊位抽签、中止柄。"],["公开记录","你执行的每个动作都会写进去。邵平只看这个，不读心。"],["班次窗口","水箱只在前两班，中止柄只在前三班，夜班不能拖到第四班；归泊灯与抽签必须先有更早班次的接驳桥。撤桥会连带撤下依赖它的灯/签。"],["中止柄","交给周岚后，她真的能让船停下来。她会不会拉，取决于你怎么对她。"],["操作","点设备再点班次（触屏同样）；也可拖到班次格。数字 1–6 选设备，Q/W/E/R 排到对应班次，I 依次检视场景设备。点已排班次可撤回。"],["配载","第四班前调两舷压载。目标吃水 52–66%，横倾 ±10%；调错会让潮窗缩短。"],["调频","岸电危机里若保无线电：拖动频段，信号条变亮时锁定频道。"],["抽签","公用路线亲手抽第一张签；名字上墙后不能改。"],["盖章","天亮后在公开记录上按印章；盖完这一夜不能再改。"]],e=document.createElement("div");e.className="help-wrap",e.innerHTML=`
    <div class="help-card">
      <h3>规则与操作</h3>
      <dl>${s.map(([n,i])=>`<div class="help-row"><dt>${n}</dt><dd>${i}</dd></div>`).join("")}</dl>
      <div class="help-close"><button class="btn primary" data-close>知道了</button></div>
    </div>`,document.getElementById("app").appendChild(e);const t=()=>e.remove();e.querySelector("[data-close]").addEventListener("click",t),e.addEventListener("click",n=>{n.target===e&&t()})}function Rm(){return new Promise(s=>{const e=["周岚","老纪","纪小雨","阿禾","陈默","林小满","周启","许棠","赵一舟","老吴","小蒋","何叔"],n=document.createElement("div");n.className="rollcall-wrap",n.innerHTML=`
      <div class="rollcall-card">
        <div class="rollcall-head"><div class="rollcall-title">夜班点名</div><div class="panel-note">十二人编制</div></div>
        <div class="rollcall-sub">周岚按名单唱名。下面是已经应答的十一个人。<br />对照编制名单，找出没有应答的那个人。</div>
        <div class="rollcall-manifest"><b>已应答（11）：</b>${e.filter(i=>i!=="老吴").join("、")}</div>
        <div class="rollcall-grid">${e.map(i=>`<button class="rollcall-name" data-name="${i}"><i></i>${i}</button>`).join("")}</div>
      </div>`,document.getElementById("app").appendChild(n),n.querySelectorAll("[data-name]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.name;n.remove(),s(r)})})})}function Pm(s,{stamp:e="准予记录"}={}){return new Promise(t=>{const n=s.map(o=>`<div class="logbook-line"><b>${o.label||`${String(o.shift).padStart(2,"0")} 班`}</b><span>${o.text}</span></div>`).join(""),i=document.createElement("div");i.className="logbook-wrap",i.innerHTML=`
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
      </div>`,document.getElementById("app").appendChild(i);const r=i.querySelector(".logbook-card");i.querySelector("[data-stamp]").addEventListener("click",()=>{r.classList.contains("stamped")||(r.classList.add("stamped"),setTimeout(()=>{i.remove(),t(!0)},700))})})}function Lm({exclude:s=[]}={}){return new Promise(e=>{const t=["林小满","周启","阿禾","陈默","纪小雨","老吴","许棠","赵一舟"].filter(d=>!s.includes(d));let n=null,i=!1,r=0;const o=document.createElement("div");o.className="lottery-wrap",o.innerHTML=`
      <div class="lottery-card">
        <div class="lottery-title">公用泊位 · 公开抽签</div>
        <div class="lottery-sub">名单当众上墙。你抽第一张，剩下的由值班员唱名。<br />抽到谁，谁就上船。</div>
        <div class="lottery-name" data-name>—</div>
        <div class="lottery-actions">
          <button class="btn primary" data-draw>抽一张</button>
          <button class="btn" data-confirm disabled>确认名单</button>
        </div>
      </div>`,document.getElementById("app").appendChild(o);const a=o.querySelector("[data-name]"),l=o.querySelector("[data-draw]"),c=o.querySelector("[data-confirm]");l.addEventListener("click",()=>{if(i||n)return;i=!0,l.disabled=!0;let d=0;r=setInterval(()=>{a.textContent=t[d%t.length],d+=1},70),setTimeout(()=>{clearInterval(r),i=!1,n=t[Math.floor(Math.random()*t.length)],a.textContent=n,c.disabled=!1,l.textContent="已抽"},1600)}),c.addEventListener("click",()=>{n&&(o.remove(),e(n))}),o.addEventListener("click",d=>{d.target===o&&n&&(o.remove(),e(n))})})}function Im({seconds:s=20}={}){return new Promise(e=>{let t=s,n=!1;const i=4.2,r=34+Math.random()*28,o=document.createElement("div");o.className="radio-wrap",o.innerHTML=`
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
      </div>`,document.getElementById("app").appendChild(o);const a=o.querySelector("[data-freq]"),l=o.querySelector("[data-needle]"),c=o.querySelector("[data-meter]"),d=o.querySelector("[data-status]"),h=o.querySelector("[data-clock]"),f=()=>{const g=(Number(a.value)-88)/20*100;l.style.left=`${g}%`;const m=g>=r&&g<=r+i,M=Math.max(0,1-Math.abs(g-(r+i/2))/18);c.style.width=`${Math.round(M*100)}%`,d.textContent=m?"信号：有载波":"信号：静电",d.style.color=m?"#7fd6b0":""};a.addEventListener("input",f),f();const p=setInterval(()=>{Gs()||document.hidden||(t-=1,h.textContent=`${Math.max(0,t)}s`,t<=0&&v(!1))},1e3);function v(y){n||(n=!0,clearInterval(p),o.remove(),e(y))}o.querySelector("[data-lock]").addEventListener("click",()=>{const y=(Number(a.value)-88)/20*100;y>=r&&y<=r+i?v(!0):(d.textContent="信号：偏了",d.style.color="#c05a4c")})})}function Dm({routeLabel:s="返港",seconds:e=18,zoneWidth:t=13}={}){return new Promise(n=>{let i=0,r=performance.now(),o=e,a=0,l=!1;const c=34+Math.random()*(30-t/2),d=document.createElement("div");d.className="align-wrap",d.innerHTML=`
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
      </div>`,document.getElementById("app").appendChild(d);const h=d.querySelector("[data-marker]"),f=d.querySelector("[data-status]"),p=setInterval(()=>{Gs()||document.hidden||(o-=1,f&&(f.textContent=`潮窗 ${o}s · 已试 ${a}/3`),o<=0&&y(!1))},1e3),v=g=>{if(l)return;const m=(g-r)/1e3,M=50+Math.sin(m*1.9)*42;h.style.left=`${M}%`,h.dataset.pos=String(M),i=requestAnimationFrame(v)};i=requestAnimationFrame(v);function y(g){l||(l=!0,cancelAnimationFrame(i),clearInterval(p),d.remove(),n(g))}d.querySelector("[data-lock]").addEventListener("click",()=>{if(l)return;const g=Number(h.dataset.pos||50);g>=c&&g<=c+t?y(!0):(a+=1,r=performance.now(),a>=3?y(!1):f&&(f.textContent=`没对上。再试一次 · ${o}s`))})})}function Nm({onInput:s}={}){return new Promise(e=>{const t=document.createElement("div");t.className="ballast-wrap",t.innerHTML=`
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
      </div>`,document.getElementById("app").appendChild(t);const n=t.querySelector("[data-left]"),i=t.querySelector("[data-right]"),r=t.querySelector("[data-readout]"),o=t.querySelector("[data-left-label]"),a=t.querySelector("[data-right-label]"),l=()=>{const c=Number(n.value)/100,d=Number(i.value)/100,h=(c+d)/2,f=c-d;o.textContent=`${Math.round(c*100)}%`,a.textContent=`${Math.round(d*100)}%`,r.textContent=`吃水 ${Math.round(h*100)}% · 横倾 ${Math.round(f*100)}%`,t.querySelector("[data-tank-l]").style.height=`${Math.round(c*100)}%`,t.querySelector("[data-tank-r]").style.height=`${Math.round(d*100)}%`,t.querySelector("[data-needle-draft]").style.transform=`rotate(${-120+h*240}deg)`,t.querySelector("[data-needle-trim]").style.transform=`rotate(${f*120}deg)`;const p=h>=.52&&h<=.66&&Math.abs(f)<=.1;r.classList.toggle("bad",!p),s==null||s({left:c,right:d,draft:h,trim:f})};n.addEventListener("input",l),i.addEventListener("input",l),t.querySelector("[data-confirm]").addEventListener("click",()=>{const c=Number(n.value)/100,d=Number(i.value)/100;t.remove(),e({left:c,right:d})}),l()})}function Um({route:s,onStep:e,seconds:t=75,label:n="第四班"}){return new Promise(i=>{nt.panel.classList.remove("side");let r=0,o=0,a=t,l=!1;function c(){const m=nt.panel.querySelector("[data-clock]");m&&(m.textContent=`潮窗 ${Math.max(0,a)}s`)}function d(m){a=Math.max(0,a-m),c(),a<=0&&v({complete:!1,orderOk:!1,timedOut:!0,mistakes:o})}const f=(s.uiOrder||s.steps).map((m,M)=>{var b;return`<button class="final-btn" data-key="${m}"><span class="k">待命</span><span class="t">${s.stepLabels[m]}</span><span class="d">${((b=s.stepDesc)==null?void 0:b[m])||""}</span></button>`}).join("");nt.panel.innerHTML=`
      <div class="final">
        <div class="final-head">
          <div class="final-title">${n} · ${s.label}序列</div>
          <div class="final-clock" data-clock>潮窗 ${a}s</div>
        </div>
        <div class="sequence">${s.steps.map(()=>'<span class="seq-step"></span>').join("")}</div>
        <div class="final-actions">${f}</div>
        <div class="final-hint" data-hint>按顺序执行。${s.hint||""} 错一步，潮窗 -6 秒。</div>
      </div>`;const p=setInterval(()=>{Gs()||(a-=1,c(),a<=0&&v({complete:!1,orderOk:!1,timedOut:!0,mistakes:o}))},1e3);function v(m){l||(l=!0,clearInterval(p),nt.panel.innerHTML="",i(m))}function y(m,M="warn"){const b=nt.panel.querySelector("[data-hint]");b&&(b.textContent=m,b.className=`final-hint ${M}`)}function g(){const m=nt.panel.querySelector(".final-actions");if(!m)return;const M=s.steps[s.steps.length-1];m.innerHTML=`
        <button class="btn primary hold-btn" data-hold style="grid-column:1/-1;padding:18px 24px">
          <span class="hold-fill"></span>
          <span class="hold-text">按住 1.2 秒 · ${s.stepLabels[M]}</span>
        </button>`;const b=m.querySelector("[data-hold]"),_=b.querySelector(".hold-fill");let F=!1,R=0,D=0;const G=()=>{F=!1,cancelAnimationFrame(D),b.classList.remove("holding"),_.style.width="0%"},A=()=>{if(!F||l||Gs())return;const k=Math.min(1,(performance.now()-R)/1200);_.style.width=`${k*100}%`,k>=1?(F=!1,v({complete:!0,orderOk:o<3,timedOut:!1,mistakes:o})):D=requestAnimationFrame(A)},E=()=>{l||F||(F=!0,R=performance.now(),b.classList.add("holding"),A())};b.addEventListener("pointerdown",k=>{k.preventDefault(),E()}),b.addEventListener("keydown",k=>{k.code!=="Space"&&k.code!=="Enter"||(k.preventDefault(),E())}),b.addEventListener("keyup",k=>{k.code!=="Space"&&k.code!=="Enter"||(k.preventDefault(),G())}),["pointerup","pointerleave","pointercancel"].forEach(k=>b.addEventListener(k,G)),y("最后一步：按住不放，直到潮窗确认。","warn")}nt.panel.querySelectorAll(".final-btn").forEach(m=>{m.addEventListener("click",()=>{if(l)return;const M=m.dataset.key;if(M===s.steps[r]){m.classList.add("done");const b=nt.panel.querySelectorAll(".seq-step")[r];b&&b.classList.add("done"),r+=1,y(`第 ${r} 步完成。`),e&&e(M),r===s.steps.length&&g()}else{if(o+=1,d(6),l)return;y(`顺序不对，潮窗 -6 秒。${s.hint}`,"warn");const b=nt.panel.querySelectorAll(".seq-step")[r];b&&(b.classList.add("wrong"),setTimeout(()=>b.classList.remove("wrong"),600)),o>=3&&v({complete:!1,orderOk:!1,timedOut:!1,mistakes:o})}})})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const su="170",Om=0,xd=1,Fm=2,lf=1,cf=2,Yi=3,Di=0,yn=1,vn=2,Dn=0,_r=1,Xt=2,yd=3,wd=4,uf=5,Zi=100,km=101,Bm=102,zm=103,Hm=104,ac=200,Gm=201,Vm=202,Wm=203,lc=204,cc=205,df=206,Xm=207,hf=208,qm=209,jm=210,Ym=211,Km=212,Zm=213,Jm=214,uc=0,dc=1,hc=2,Pr=3,fc=4,pc=5,mc=6,gc=7,ff=0,Qm=1,$m=2,Ms=0,pf=1,mf=2,gf=3,ru=4,e0=5,vf=6,xf=7,_d="attached",t0="detached",yf=300,Lr=301,Ir=302,To=303,vc=304,Ya=306,Wn=1e3,Pi=1001,Ba=1002,en=1003,wf=1004,ho=1005,un=1006,La=1007,Li=1008,is=1009,_f=1010,bf=1011,Eo=1012,ou=1013,Ws=1014,Hn=1015,xn=1016,au=1017,lu=1018,Xs=1020,Mf=35902,Sf=1021,Tf=1022,ii=1023,Ef=1024,Af=1025,br=1026,qs=1027,Uo=1028,cu=1029,Cf=1030,uu=1031,du=1033,Ia=33776,Da=33777,Na=33778,Ua=33779,xc=35840,yc=35841,wc=35842,_c=35843,bc=36196,Mc=37492,Sc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Pc=37813,Lc=37814,Ic=37815,Dc=37816,Nc=37817,Uc=37818,Oc=37819,Fc=37820,kc=37821,Oa=36492,Bc=36494,zc=36495,Rf=36283,Hc=36284,Gc=36285,Vc=36286,n0=2200,i0=2201,s0=2202,Ao=2300,Co=2301,dl=2302,vr=2400,xr=2401,za=2402,hu=2500,r0=2501,o0=0,Pf=1,Wc=2,a0=3200,Lf=3201,fu=0,l0=1,Ji="",ut="srgb",Mn="srgb-linear",Ka="linear",zt="srgb",Js=7680,bd=519,c0=512,u0=513,d0=514,If=515,h0=516,f0=517,p0=518,m0=519,Xc=35044,Md="300 es",$i=2e3,Ha=2001;class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sd=1234567;const Mr=Math.PI/180,Dr=180/Math.PI;function Mi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function on(s,e,t){return Math.max(e,Math.min(t,s))}function pu(s,e){return(s%e+e)%e}function g0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function v0(s,e,t){return s!==e?(t-s)/(e-s):0}function xo(s,e,t){return(1-t)*s+t*e}function x0(s,e,t,n){return xo(s,e,1-Math.exp(-t*n))}function y0(s,e=1){return e-Math.abs(pu(s,e*2)-e)}function w0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function _0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function b0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function M0(s,e){return s+Math.random()*(e-s)}function S0(s){return s*(.5-Math.random())}function T0(s){s!==void 0&&(Sd=s);let e=Sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E0(s){return s*Mr}function A0(s){return s*Dr}function C0(s){return(s&s-1)===0&&s!==0}function R0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function P0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function L0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),v=o((n-e)/2);switch(i){case"XYX":s.set(a*d,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*d,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*d,a*c);break;case"XZX":s.set(a*d,l*v,l*p,a*c);break;case"YXY":s.set(l*p,a*d,l*v,a*c);break;case"ZYZ":s.set(l*v,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ws={DEG2RAD:Mr,RAD2DEG:Dr,generateUUID:Mi,clamp:on,euclideanModulo:pu,mapLinear:g0,inverseLerp:v0,lerp:xo,damp:x0,pingpong:y0,smoothstep:w0,smootherstep:_0,randInt:b0,randFloat:M0,randFloatSpread:S0,seededRandom:T0,degToRad:E0,radToDeg:A0,isPowerOfTwo:C0,ceilPowerOfTwo:R0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:L0,normalize:Ht,denormalize:bi};class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class St{constructor(e,t,n,i,r,o,a,l,c){St.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],f=n[2],p=n[5],v=n[8],y=i[0],g=i[3],m=i[6],M=i[1],b=i[4],_=i[7],F=i[2],R=i[5],D=i[8];return r[0]=o*y+a*M+l*F,r[3]=o*g+a*b+l*R,r[6]=o*m+a*_+l*D,r[1]=c*y+d*M+h*F,r[4]=c*g+d*b+h*R,r[7]=c*m+d*_+h*D,r[2]=f*y+p*M+v*F,r[5]=f*g+p*b+v*R,r[8]=f*m+p*_+v*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,f=a*l-d*r,p=c*r-o*l,v=t*h+n*f+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=h*y,e[1]=(i*c-d*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(d*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hl=new St;function Df(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function I0(){const s=Ro("canvas");return s.style.display="block",s}const Td={};function fo(s){s in Td||(Td[s]=!0,console.warn(s))}function D0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function N0(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function U0(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const It={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===zt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===zt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Ka:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Ed=[.64,.33,.3,.6,.15,.06],Ad=[.2126,.7152,.0722],Cd=[.3127,.329],Rd=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);It.define({[Mn]:{primaries:Ed,whitePoint:Cd,transfer:Ka,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:Ad,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:Ed,whitePoint:Cd,transfer:zt,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:Ad,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}});let Qs;class O0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qs===void 0&&(Qs=Ro("canvas")),Qs.width=e.width,Qs.height=e.height;const n=Qs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ro("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let F0=0;class Nf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(fl(i[o].image)):r.push(fl(i[o]))}else r=fl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function fl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?O0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let k0=0;class tn extends js{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,n=Pi,i=Pi,r=un,o=Li,a=ii,l=is,c=tn.DEFAULT_ANISOTROPY,d=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Mi(),this.name="",this.source=new Nf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=yf;tn.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,t=0,n=0,i=1){Dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],v=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,_=(p+1)/2,F=(m+1)/2,R=(d+f)/4,D=(h+y)/4,G=(v+g)/4;return b>_&&b>F?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=R/n,r=D/n):_>F?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=R/i,r=G/i):F<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(F),n=D/r,i=G/r),this.set(n,i,r,t),this}let M=Math.sqrt((g-v)*(g-v)+(h-y)*(h-y)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(h-y)/M,this.z=(f-d)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class B0 extends js{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new tn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Nf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends B0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uf extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class z0 extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const f=r[o+0],p=r[o+1],v=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=v,e[t+3]=y;return}if(h!==y||l!==f||c!==p||d!==v){let g=1-a;const m=l*f+c*p+d*v+h*y,M=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const F=Math.sqrt(b),R=Math.atan2(F,m*M);g=Math.sin(g*R)/F,a=Math.sin(a*R)/F}const _=a*M;if(l=l*g+f*_,c=c*g+p*_,d=d*g+v*_,h=h*g+y*_,g===1-a){const F=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=F,c*=F,d*=F,h*=F}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[o],f=r[o+1],p=r[o+2],v=r[o+3];return e[t]=a*v+d*h+l*p-c*f,e[t+1]=l*v+d*f+c*h-a*p,e[t+2]=c*v+d*p+a*f-l*h,e[t+3]=d*v-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),v=l(r/2);switch(o){case"XYZ":this._x=f*d*h+c*p*v,this._y=c*p*h-f*d*v,this._z=c*d*v+f*p*h,this._w=c*d*h-f*p*v;break;case"YXZ":this._x=f*d*h+c*p*v,this._y=c*p*h-f*d*v,this._z=c*d*v-f*p*h,this._w=c*d*h+f*p*v;break;case"ZXY":this._x=f*d*h-c*p*v,this._y=c*p*h+f*d*v,this._z=c*d*v+f*p*h,this._w=c*d*h-f*p*v;break;case"ZYX":this._x=f*d*h-c*p*v,this._y=c*p*h+f*d*v,this._z=c*d*v-f*p*h,this._w=c*d*h+f*p*v;break;case"YZX":this._x=f*d*h+c*p*v,this._y=c*p*h+f*d*v,this._z=c*d*v-f*p*h,this._w=c*d*h-f*p*v;break;case"XZY":this._x=f*d*h-c*p*v,this._y=c*p*h-f*d*v,this._z=c*d*v+f*p*h,this._w=c*d*h+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],f=n+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+i*c-r*l,this._y=i*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ld.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),d=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=i+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pl=new O,Ld=new pi;class Un{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Xo.subVectors(this.max,Zr),$s.subVectors(e.a,Zr),er.subVectors(e.b,Zr),tr.subVectors(e.c,Zr),cs.subVectors(er,$s),us.subVectors(tr,er),Ps.subVectors($s,tr);let t=[0,-cs.z,cs.y,0,-us.z,us.y,0,-Ps.z,Ps.y,cs.z,0,-cs.x,us.z,0,-us.x,Ps.z,0,-Ps.x,-cs.y,cs.x,0,-us.y,us.x,0,-Ps.y,Ps.x,0];return!ml(t,$s,er,tr,Xo)||(t=[1,0,0,0,1,0,0,0,1],!ml(t,$s,er,tr,Xo))?!1:(qo.crossVectors(cs,us),t=[qo.x,qo.y,qo.z],ml(t,$s,er,tr,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hi=[new O,new O,new O,new O,new O,new O,new O,new O],gi=new O,Wo=new Un,$s=new O,er=new O,tr=new O,cs=new O,us=new O,Ps=new O,Zr=new O,Xo=new O,qo=new O,Ls=new O;function ml(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ls.fromArray(s,r);const a=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),d=n.dot(Ls);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const H0=new Un,Jr=new O,gl=new O;class Ui{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):H0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);const t=Jr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Jr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(gl)),this.expandByPoint(Jr.copy(e.center).sub(gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gi=new O,vl=new O,jo=new O,ds=new O,xl=new O,Yo=new O,yl=new O;class Oo{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vl.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(vl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=ds.dot(this.direction),l=-ds.dot(jo),c=ds.lengthSq(),d=Math.abs(1-o*o);let h,f,p,v;if(d>0)if(h=o*l-a,f=o*a-l,v=r*d,h>=0)if(f>=-v)if(f<=v){const y=1/d;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(vl).addScaledVector(jo,f),p}intersectSphere(e,t){Gi.subVectors(e.center,this.origin);const n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,i,r){xl.subVectors(t,e),Yo.subVectors(n,e),yl.crossVectors(xl,Yo);let o=this.direction.dot(yl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);const l=a*this.direction.dot(Yo.crossVectors(ds,Yo));if(l<0)return null;const c=a*this.direction.dot(xl.cross(ds));if(c<0||l+c>o)return null;const d=-a*ds.dot(yl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,n,i,r,o,a,l,c,d,h,f,p,v,y,g){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,d,h,f,p,v,y,g)}set(e,t,n,i,r,o,a,l,c,d,h,f,p,v,y,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=f,m[3]=p,m[7]=v,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*d,p=o*h,v=a*d,y=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+v*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=v+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*d,p=l*h,v=c*d,y=c*h;t[0]=f+y*a,t[4]=v*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=p*a-v,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*d,p=l*h,v=c*d,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*d,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*d,p=o*h,v=a*d,y=a*h;t[0]=l*d,t[4]=v*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,v=a*l,y=a*c;t[0]=l*d,t[4]=y-f*h,t[8]=v*h+p,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*h+v,t[10]=f-y*h}else if(e.order==="XZY"){const f=o*l,p=o*c,v=a*l,y=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=f*h+y,t[5]=o*d,t[9]=p*h-v,t[2]=v*h-p,t[6]=a*d,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G0,e,V0)}lookAt(e,t,n){const i=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),hs.crossVectors(n,Qn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),hs.crossVectors(n,Qn)),hs.normalize(),Ko.crossVectors(Qn,hs),i[0]=hs.x,i[4]=Ko.x,i[8]=Qn.x,i[1]=hs.y,i[5]=Ko.y,i[9]=Qn.y,i[2]=hs.z,i[6]=Ko.z,i[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],f=n[9],p=n[13],v=n[2],y=n[6],g=n[10],m=n[14],M=n[3],b=n[7],_=n[11],F=n[15],R=i[0],D=i[4],G=i[8],A=i[12],E=i[1],k=i[5],K=i[9],ne=i[13],re=i[2],ve=i[6],ie=i[10],Ee=i[14],de=i[3],Me=i[7],Ne=i[11],Ve=i[15];return r[0]=o*R+a*E+l*re+c*de,r[4]=o*D+a*k+l*ve+c*Me,r[8]=o*G+a*K+l*ie+c*Ne,r[12]=o*A+a*ne+l*Ee+c*Ve,r[1]=d*R+h*E+f*re+p*de,r[5]=d*D+h*k+f*ve+p*Me,r[9]=d*G+h*K+f*ie+p*Ne,r[13]=d*A+h*ne+f*Ee+p*Ve,r[2]=v*R+y*E+g*re+m*de,r[6]=v*D+y*k+g*ve+m*Me,r[10]=v*G+y*K+g*ie+m*Ne,r[14]=v*A+y*ne+g*Ee+m*Ve,r[3]=M*R+b*E+_*re+F*de,r[7]=M*D+b*k+_*ve+F*Me,r[11]=M*G+b*K+_*ie+F*Ne,r[15]=M*A+b*ne+_*Ee+F*Ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],p=e[14],v=e[3],y=e[7],g=e[11],m=e[15];return v*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*p-n*l*p)+y*(+t*l*p-t*c*f+r*o*f-i*o*p+i*c*d-r*l*d)+g*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*d-n*c*d)+m*(-i*a*d-t*l*h+t*a*f+i*o*h-n*o*f+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],p=e[11],v=e[12],y=e[13],g=e[14],m=e[15],M=h*g*c-y*f*c+y*l*p-a*g*p-h*l*m+a*f*m,b=v*f*c-d*g*c-v*l*p+o*g*p+d*l*m-o*f*m,_=d*y*c-v*h*c+v*a*p-o*y*p-d*a*m+o*h*m,F=v*h*l-d*y*l-v*a*f+o*y*f+d*a*g-o*h*g,R=t*M+n*b+i*_+r*F;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/R;return e[0]=M*D,e[1]=(y*f*r-h*g*r-y*i*p+n*g*p+h*i*m-n*f*m)*D,e[2]=(a*g*r-y*l*r+y*i*c-n*g*c-a*i*m+n*l*m)*D,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*p-n*l*p)*D,e[4]=b*D,e[5]=(d*g*r-v*f*r+v*i*p-t*g*p-d*i*m+t*f*m)*D,e[6]=(v*l*r-o*g*r-v*i*c+t*g*c+o*i*m-t*l*m)*D,e[7]=(o*f*r-d*l*r+d*i*c-t*f*c-o*i*p+t*l*p)*D,e[8]=_*D,e[9]=(v*h*r-d*y*r-v*n*p+t*y*p+d*n*m-t*h*m)*D,e[10]=(o*y*r-v*a*r+v*n*c-t*y*c-o*n*m+t*a*m)*D,e[11]=(d*a*r-o*h*r-d*n*c+t*h*c+o*n*p-t*a*p)*D,e[12]=F*D,e[13]=(d*y*i-v*h*i+v*n*f-t*y*f-d*n*g+t*h*g)*D,e[14]=(v*a*i-o*y*i-v*n*l+t*y*l+o*n*g-t*a*g)*D,e[15]=(o*h*i-d*a*i+d*n*l-t*h*l-o*n*f+t*a*f)*D,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,f=r*c,p=r*d,v=r*h,y=o*d,g=o*h,m=a*h,M=l*c,b=l*d,_=l*h,F=n.x,R=n.y,D=n.z;return i[0]=(1-(y+m))*F,i[1]=(p+_)*F,i[2]=(v-b)*F,i[3]=0,i[4]=(p-_)*R,i[5]=(1-(f+m))*R,i[6]=(g+M)*R,i[7]=0,i[8]=(v+b)*D,i[9]=(g-M)*D,i[10]=(1-(f+y))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=nr.set(i[0],i[1],i[2]).length();const o=nr.set(i[4],i[5],i[6]).length(),a=nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],vi.copy(this);const c=1/r,d=1/o,h=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=d,vi.elements[5]*=d,vi.elements[6]*=d,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=$i){const l=this.elements,c=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i);let p,v;if(a===$i)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ha)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=$i){const l=this.elements,c=1/(t-e),d=1/(n-i),h=1/(o-r),f=(t+e)*c,p=(n+i)*d;let v,y;if(a===$i)v=(o+r)*h,y=-2*h;else if(a===Ha)v=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const nr=new O,vi=new vt,G0=new O(0,0,0),V0=new O(1,1,1),hs=new O,Ko=new O,Qn=new O,Id=new vt,Dd=new pi;class Ni{constructor(e=0,t=0,n=0,i=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class mu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let W0=0;const Nd=new O,ir=new pi,Vi=new vt,Zo=new O,Qr=new O,X0=new O,q0=new pi,Ud=new O(1,0,0),Od=new O(0,1,0),Fd=new O(0,0,1),kd={type:"added"},j0={type:"removed"},sr={type:"childadded",child:null},wl={type:"childremoved",child:null};class jt extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new O,t=new Ni,n=new pi,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vt},normalMatrix:{value:new St}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Ud,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Nd.copy(e).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ud,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zo.copy(e):Zo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Qr,Zo,this.up):Vi.lookAt(Zo,Qr,this.up),this.quaternion.setFromRotationMatrix(Vi),i&&(Vi.extractRotation(i.matrixWorld),ir.setFromRotationMatrix(Vi),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}jt.DEFAULT_UP=new O(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new O,Wi=new O,_l=new O,Xi=new O,rr=new O,or=new O,Bd=new O,bl=new O,Ml=new O,Sl=new O,Tl=new Dt,El=new Dt,Al=new Dt;class ni{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xi.subVectors(e,t),i.cross(xi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xi.subVectors(i,t),Wi.subVectors(n,t),_l.subVectors(e,t);const o=xi.dot(xi),a=xi.dot(Wi),l=xi.dot(_l),c=Wi.dot(Wi),d=Wi.dot(_l),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,v=(o*d-a*l)*f;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Tl.setScalar(0),El.setScalar(0),Al.setScalar(0),Tl.fromBufferAttribute(e,t),El.fromBufferAttribute(e,n),Al.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Tl,r.x),o.addScaledVector(El,r.y),o.addScaledVector(Al,r.z),o}static isFrontFacing(e,t,n,i){return xi.subVectors(n,t),Wi.subVectors(e,t),xi.cross(Wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),xi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return ni.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;rr.subVectors(i,n),or.subVectors(r,n),bl.subVectors(e,n);const l=rr.dot(bl),c=or.dot(bl);if(l<=0&&c<=0)return t.copy(n);Ml.subVectors(e,i);const d=rr.dot(Ml),h=or.dot(Ml);if(d>=0&&h<=d)return t.copy(i);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(rr,o);Sl.subVectors(e,r);const p=rr.dot(Sl),v=or.dot(Sl);if(v>=0&&p<=v)return t.copy(r);const y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(or,a);const g=d*v-p*h;if(g<=0&&h-d>=0&&p-v>=0)return Bd.subVectors(r,i),a=(h-d)/(h-d+(p-v)),t.copy(i).addScaledVector(Bd,a);const m=1/(g+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Cl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=pu(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Cl(o,r,e+1/3),this.g=Cl(o,r,e),this.b=Cl(o,r,e-1/3)}return It.toWorkingColorSpace(this,i),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){const n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return It.fromWorkingColorSpace(Rn.copy(this),e),Math.round(on(Rn.r*255,0,255))*65536+Math.round(on(Rn.g*255,0,255))*256+Math.round(on(Rn.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.fromWorkingColorSpace(Rn.copy(this),t);const n=Rn.r,i=Rn.g,r=Rn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=It.workingColorSpace){return It.fromWorkingColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ut){It.fromWorkingColorSpace(Rn.copy(this),e);const t=Rn.r,n=Rn.g,i=Rn.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(Jo);const n=xo(fs.h,Jo.h,t),i=xo(fs.s,Jo.s,t),r=xo(fs.l,Jo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Qe;Qe.NAMES=Of;let Y0=0;class mi extends js{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Mi(),this.name="",this.blending=_r,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lc&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xe extends mi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qi=K0();function K0(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,r[l]=c|d}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Z0(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=on(s,-65504,65504),Qi.floatView[0]=s;const e=Qi.uint32View[0],t=e>>23&511;return Qi.baseTable[t]+((e&8388607)>>Qi.shiftTable[t])}function J0(s){const e=s>>10;return Qi.uint32View[0]=Qi.mantissaTable[Qi.offsetTable[e]+(s&1023)]+Qi.exponentTable[e],Qi.floatView[0]}const zd={toHalfFloat:Z0,fromHalfFloat:J0},rn=new O,Qo=new Be;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xc&&(e.usage=this.usage),e}}class Ff extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kf extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class At extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Q0=0;const li=new vt,Rl=new jt,ar=new O,$n=new Un,$r=new Un,pn=new O;class Nt extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?kf:Ff)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors($n.min,$r.min),$n.expandByPoint(pn),pn.addVectors($n.max,$r.max),$n.expandByPoint(pn)):($n.expandByPoint($r.min),$n.expandByPoint($r.max))}$n.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)pn.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(e,c),pn.add(ar)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let G=0;G<n.count;G++)a[G]=new O,l[G]=new O;const c=new O,d=new O,h=new O,f=new Be,p=new Be,v=new Be,y=new O,g=new O;function m(G,A,E){c.fromBufferAttribute(n,G),d.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),f.fromBufferAttribute(r,G),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,E),d.sub(c),h.sub(c),p.sub(f),v.sub(f);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(y.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(k),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),a[G].add(y),a[A].add(y),a[E].add(y),l[G].add(g),l[A].add(g),l[E].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let G=0,A=M.length;G<A;++G){const E=M[G],k=E.start,K=E.count;for(let ne=k,re=k+K;ne<re;ne+=3)m(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const b=new O,_=new O,F=new O,R=new O;function D(G){F.fromBufferAttribute(i,G),R.copy(F);const A=a[G];b.copy(A),b.sub(F.multiplyScalar(F.dot(A))).normalize(),_.crossVectors(R,A);const k=_.dot(l[G])<0?-1:1;o.setXYZW(G,b.x,b.y,b.z,k)}for(let G=0,A=M.length;G<A;++G){const E=M[G],k=E.start,K=E.count;for(let ne=k,re=k+K;ne<re;ne+=3)D(e.getX(ne+0)),D(e.getX(ne+1)),D(e.getX(ne+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new O,r=new O,o=new O,a=new O,l=new O,c=new O,d=new O,h=new O;if(e)for(let f=0,p=e.count;f<p;f+=3){const v=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(d),l.add(d),c.add(d),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,v=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*d;for(let m=0;m<d;m++)f[v++]=c[p++]}return new ln(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hd=new vt,Is=new Oo,$o=new Ui,Gd=new O,ea=new O,ta=new O,na=new O,Pl=new O,ia=new O,Vd=new O,sa=new O;class N extends jt{constructor(e=new Nt,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(Pl.fromBufferAttribute(h,e),o?ia.addScaledVector(Pl,d):ia.addScaledVector(Pl.sub(t),d))}t.add(ia)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!($o.containsPoint(Is.origin)===!1&&(Is.intersectSphere($o,Gd)===null||Is.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Hd.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){const g=f[v],m=o[g.materialIndex],M=Math.max(g.start,p.start),b=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,F=b;_<F;_+=3){const R=a.getX(_),D=a.getX(_+1),G=a.getX(_+2);i=ra(this,m,e,n,c,d,h,R,D,G),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const v=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=v,m=y;g<m;g+=3){const M=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);i=ra(this,o,e,n,c,d,h,M,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){const g=f[v],m=o[g.materialIndex],M=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,F=b;_<F;_+=3){const R=_,D=_+1,G=_+2;i=ra(this,m,e,n,c,d,h,R,D,G),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=v,m=y;g<m;g+=3){const M=g,b=g+1,_=g+2;i=ra(this,o,e,n,c,d,h,M,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function $0(s,e,t,n,i,r,o,a){let l;if(e.side===yn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Di,a),l===null)return null;sa.copy(a),sa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:s}}function ra(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ea),s.getVertexPosition(l,ta),s.getVertexPosition(c,na);const d=$0(s,e,t,n,ea,ta,na,Vd);if(d){const h=new O;ni.getBarycoord(Vd,ea,ta,na,h),i&&(d.uv=ni.getInterpolatedAttribute(i,a,l,c,h,new Be)),r&&(d.uv1=ni.getInterpolatedAttribute(r,a,l,c,h,new Be)),o&&(d.normal=ni.getInterpolatedAttribute(o,a,l,c,h,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new O,materialIndex:0};ni.getNormal(ea,ta,na,f.normal),d.face=f,d.barycoord=h}return d}class Re extends Nt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let f=0,p=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,i,o,2),v("x","z","y",1,-1,e,n,-t,i,o,3),v("x","y","z",1,-1,e,t,n,i,r,4),v("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(h,2));function v(y,g,m,M,b,_,F,R,D,G,A){const E=_/D,k=F/G,K=_/2,ne=F/2,re=R/2,ve=D+1,ie=G+1;let Ee=0,de=0;const Me=new O;for(let Ne=0;Ne<ie;Ne++){const Ve=Ne*k-ne;for(let Ze=0;Ze<ve;Ze++){const at=Ze*E-K;Me[y]=at*M,Me[g]=Ve*b,Me[m]=re,c.push(Me.x,Me.y,Me.z),Me[y]=0,Me[g]=0,Me[m]=R>0?1:-1,d.push(Me.x,Me.y,Me.z),h.push(Ze/D),h.push(1-Ne/G),Ee+=1}}for(let Ne=0;Ne<G;Ne++)for(let Ve=0;Ve<D;Ve++){const Ze=f+Ve+ve*Ne,at=f+Ve+ve*(Ne+1),we=f+(Ve+1)+ve*(Ne+1),Pe=f+(Ve+1)+ve*Ne;l.push(Ze,at,Pe),l.push(at,we,Pe),de+=6}a.addGroup(p,de,A),p+=de,f+=Ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Nr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zn(s){const e={};for(let t=0;t<s.length;t++){const n=Nr(s[t]);for(const i in n)e[i]=n[i]}return e}function eg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const Gn={clone:Nr,merge:zn};var tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends mi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zf extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ps=new O,Wd=new Be,Xd=new Be;class Nn extends zf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const lr=-90,cr=1;class ig extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Nn(lr,cr,e,t);i.layers=this.layers,this.add(i);const r=new Nn(lr,cr,e,t);r.layers=this.layers,this.add(r);const o=new Nn(lr,cr,e,t);o.layers=this.layers,this.add(o);const a=new Nn(lr,cr,e,t);a.layers=this.layers,this.add(a);const l=new Nn(lr,cr,e,t);l.layers=this.layers,this.add(l);const c=new Nn(lr,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===$i)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,f,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Hf extends tn{constructor(e,t,n,i,r,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,n,i,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sg extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Hf(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Re(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Dn});r.uniforms.tEquirect.value=t;const o=new N(i,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=un),new ig(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Ll=new O,rg=new O,og=new St;class vs{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ll.subVectors(n,t).cross(rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||og.getNormalMatrix(e),i=this.coplanarPoint(Ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ds=new Ui,oa=new O;class gu{constructor(e=new vs,t=new vs,n=new vs,i=new vs,r=new vs,o=new vs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$i){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],f=i[7],p=i[8],v=i[9],y=i[10],g=i[11],m=i[12],M=i[13],b=i[14],_=i[15];if(n[0].setComponents(l-r,f-c,g-p,_-m).normalize(),n[1].setComponents(l+r,f+c,g+p,_+m).normalize(),n[2].setComponents(l+o,f+d,g+v,_+M).normalize(),n[3].setComponents(l-o,f-d,g-v,_-M).normalize(),n[4].setComponents(l-a,f-h,g-y,_-b).normalize(),t===$i)n[5].setComponents(l+a,f+h,g+y,_+b).normalize();else if(t===Ha)n[5].setComponents(a,h,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(oa.x=i.normal.x>0?e.max.x:e.min.x,oa.y=i.normal.y>0?e.max.y:e.min.y,oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ag(s){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<h.length;p++){const v=h[f],y=h[p];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){const y=h[p];s.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class ot extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=e/a,f=t/l,p=[],v=[],y=[],g=[];for(let m=0;m<d;m++){const M=m*f-o;for(let b=0;b<c;b++){const _=b*h-r;v.push(_,-M,0),y.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){const b=M+c*m,_=M+c*(m+1),F=M+1+c*(m+1),R=M+1+c*m;p.push(b,_,R),p.push(_,F,R)}this.setIndex(p),this.setAttribute("position",new At(v,3)),this.setAttribute("normal",new At(y,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ot(e.width,e.height,e.widthSegments,e.heightSegments)}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,ov=`struct PhysicalMaterial {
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
}`,av=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Lx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,kx=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:ug,alphamap_pars_fragment:dg,alphatest_fragment:hg,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:vg,begin_vertex:xg,beginnormal_vertex:yg,bsdfs:wg,iridescence_fragment:_g,bumpmap_pars_fragment:bg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:Ag,color_pars_fragment:Cg,color_pars_vertex:Rg,color_vertex:Pg,common:Lg,cube_uv_reflection_fragment:Ig,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Ug,emissivemap_fragment:Og,emissivemap_pars_fragment:Fg,colorspace_fragment:kg,colorspace_pars_fragment:Bg,envmap_fragment:zg,envmap_common_pars_fragment:Hg,envmap_pars_fragment:Gg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:ev,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:jg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:$g,lights_toon_fragment:tv,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:ov,lights_fragment_begin:av,lights_fragment_maps:lv,lights_fragment_end:cv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:hv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:vv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:yv,morphinstance_vertex:wv,morphcolor_vertex:_v,morphnormal_vertex:bv,morphtarget_pars_vertex:Mv,morphtarget_vertex:Sv,normal_fragment_begin:Tv,normal_fragment_maps:Ev,normal_pars_fragment:Av,normal_pars_vertex:Cv,normal_vertex:Rv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Nv,opaque_fragment:Uv,packing:Ov,premultiplied_alpha_fragment:Fv,project_vertex:kv,dithering_fragment:Bv,dithering_pars_fragment:zv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Wv,shadowmap_vertex:Xv,shadowmask_pars_fragment:qv,skinbase_vertex:jv,skinning_pars_vertex:Yv,skinning_vertex:Kv,skinnormal_vertex:Zv,specularmap_fragment:Jv,specularmap_pars_fragment:Qv,tonemapping_fragment:$v,tonemapping_pars_fragment:ex,transmission_fragment:tx,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:ux,cube_vert:dx,cube_frag:hx,depth_vert:fx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:vx,equirect_frag:xx,linedashed_vert:yx,linedashed_frag:wx,meshbasic_vert:_x,meshbasic_frag:bx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:Tx,meshmatcap_frag:Ex,meshnormal_vert:Ax,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Px,meshphysical_vert:Lx,meshphysical_frag:Ix,meshtoon_vert:Dx,meshtoon_frag:Nx,points_vert:Ux,points_frag:Ox,shadow_vert:Fx,shadow_frag:kx,sprite_vert:Bx,sprite_frag:zx},je={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ai={basic:{uniforms:zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:zn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:zn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:zn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:zn([je.points,je.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:zn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:zn([je.common,je.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:zn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:zn([je.sprite,je.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:zn([je.common,je.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:zn([je.lights,je.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Ai.physical={uniforms:zn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const aa={r:0,b:0,g:0},Ns=new Ni,Hx=new vt;function Gx(s,e,t,n,i,r,o){const a=new Qe(0);let l=r===!0?0:1,c,d,h=null,f=0,p=null;function v(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function y(M){let b=!1;const _=v(M);_===null?m(a,l):_&&_.isColor&&(m(_,1),b=!0);const F=s.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,b){const _=v(b);_&&(_.isCubeTexture||_.mapping===Ya)?(d===void 0&&(d=new N(new Re(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Nr(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Ns.copy(b.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Ns)),d.material.toneMapped=It.getTransfer(_.colorSpace)!==zt,(h!==_||f!==_.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=_,f=_.version,p=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new N(new ot(2,2),new Kt({name:"BackgroundMaterial",uniforms:Nr(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=It.getTransfer(_.colorSpace)!==zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,p=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,b){M.getRGB(aa,Bf(s)),n.buffers.color.setClear(aa.r,aa.g,aa.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:y,addToRenderList:g}}function Vx(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(E,k,K,ne,re){let ve=!1;const ie=h(ne,K,k);r!==ie&&(r=ie,c(r.object)),ve=p(E,ne,K,re),ve&&v(E,ne,K,re),re!==null&&e.update(re,s.ELEMENT_ARRAY_BUFFER),(ve||o)&&(o=!1,_(E,k,K,ne),re!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function l(){return s.createVertexArray()}function c(E){return s.bindVertexArray(E)}function d(E){return s.deleteVertexArray(E)}function h(E,k,K){const ne=K.wireframe===!0;let re=n[E.id];re===void 0&&(re={},n[E.id]=re);let ve=re[k.id];ve===void 0&&(ve={},re[k.id]=ve);let ie=ve[ne];return ie===void 0&&(ie=f(l()),ve[ne]=ie),ie}function f(E){const k=[],K=[],ne=[];for(let re=0;re<t;re++)k[re]=0,K[re]=0,ne[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:ne,object:E,attributes:{},index:null}}function p(E,k,K,ne){const re=r.attributes,ve=k.attributes;let ie=0;const Ee=K.getAttributes();for(const de in Ee)if(Ee[de].location>=0){const Ne=re[de];let Ve=ve[de];if(Ve===void 0&&(de==="instanceMatrix"&&E.instanceMatrix&&(Ve=E.instanceMatrix),de==="instanceColor"&&E.instanceColor&&(Ve=E.instanceColor)),Ne===void 0||Ne.attribute!==Ve||Ve&&Ne.data!==Ve.data)return!0;ie++}return r.attributesNum!==ie||r.index!==ne}function v(E,k,K,ne){const re={},ve=k.attributes;let ie=0;const Ee=K.getAttributes();for(const de in Ee)if(Ee[de].location>=0){let Ne=ve[de];Ne===void 0&&(de==="instanceMatrix"&&E.instanceMatrix&&(Ne=E.instanceMatrix),de==="instanceColor"&&E.instanceColor&&(Ne=E.instanceColor));const Ve={};Ve.attribute=Ne,Ne&&Ne.data&&(Ve.data=Ne.data),re[de]=Ve,ie++}r.attributes=re,r.attributesNum=ie,r.index=ne}function y(){const E=r.newAttributes;for(let k=0,K=E.length;k<K;k++)E[k]=0}function g(E){m(E,0)}function m(E,k){const K=r.newAttributes,ne=r.enabledAttributes,re=r.attributeDivisors;K[E]=1,ne[E]===0&&(s.enableVertexAttribArray(E),ne[E]=1),re[E]!==k&&(s.vertexAttribDivisor(E,k),re[E]=k)}function M(){const E=r.newAttributes,k=r.enabledAttributes;for(let K=0,ne=k.length;K<ne;K++)k[K]!==E[K]&&(s.disableVertexAttribArray(K),k[K]=0)}function b(E,k,K,ne,re,ve,ie){ie===!0?s.vertexAttribIPointer(E,k,K,re,ve):s.vertexAttribPointer(E,k,K,ne,re,ve)}function _(E,k,K,ne){y();const re=ne.attributes,ve=K.getAttributes(),ie=k.defaultAttributeValues;for(const Ee in ve){const de=ve[Ee];if(de.location>=0){let Me=re[Ee];if(Me===void 0&&(Ee==="instanceMatrix"&&E.instanceMatrix&&(Me=E.instanceMatrix),Ee==="instanceColor"&&E.instanceColor&&(Me=E.instanceColor)),Me!==void 0){const Ne=Me.normalized,Ve=Me.itemSize,Ze=e.get(Me);if(Ze===void 0)continue;const at=Ze.buffer,we=Ze.type,Pe=Ze.bytesPerElement,Ae=we===s.INT||we===s.UNSIGNED_INT||Me.gpuType===ou;if(Me.isInterleavedBufferAttribute){const Ue=Me.data,qe=Ue.stride,Fe=Me.offset;if(Ue.isInstancedInterleavedBuffer){for(let tt=0;tt<de.locationSize;tt++)m(de.location+tt,Ue.meshPerAttribute);E.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let tt=0;tt<de.locationSize;tt++)g(de.location+tt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let tt=0;tt<de.locationSize;tt++)b(de.location+tt,Ve/de.locationSize,we,Ne,qe*Pe,(Fe+Ve/de.locationSize*tt)*Pe,Ae)}else{if(Me.isInstancedBufferAttribute){for(let Ue=0;Ue<de.locationSize;Ue++)m(de.location+Ue,Me.meshPerAttribute);E.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ue=0;Ue<de.locationSize;Ue++)g(de.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,at);for(let Ue=0;Ue<de.locationSize;Ue++)b(de.location+Ue,Ve/de.locationSize,we,Ne,Ve*Pe,Ve/de.locationSize*Ue*Pe,Ae)}}else if(ie!==void 0){const Ne=ie[Ee];if(Ne!==void 0)switch(Ne.length){case 2:s.vertexAttrib2fv(de.location,Ne);break;case 3:s.vertexAttrib3fv(de.location,Ne);break;case 4:s.vertexAttrib4fv(de.location,Ne);break;default:s.vertexAttrib1fv(de.location,Ne)}}}}M()}function F(){G();for(const E in n){const k=n[E];for(const K in k){const ne=k[K];for(const re in ne)d(ne[re].object),delete ne[re];delete k[K]}delete n[E]}}function R(E){if(n[E.id]===void 0)return;const k=n[E.id];for(const K in k){const ne=k[K];for(const re in ne)d(ne[re].object),delete ne[re];delete k[K]}delete n[E.id]}function D(E){for(const k in n){const K=n[k];if(K[E.id]===void 0)continue;const ne=K[E.id];for(const re in ne)d(ne[re].object),delete ne[re];delete K[E.id]}}function G(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:G,resetDefaultState:A,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Wx(s,e,t){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let v=0;v<h;v++)p+=d[v];t.update(p,n,1)}function l(c,d,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],d[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,h);let v=0;for(let y=0;y<h;y++)v+=d[y]*f[y];t.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(D){return!(D!==ii&&n.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const G=D===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==is&&n.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Hn&&!G)}function l(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=v>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:F,maxSamples:R}}function qx(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new vs,a=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,p){const v=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||v===null||v.length===0||r&&!g)r?d(null):c();else{const M=r?0:n,b=M*4;let _=m.clippingState||null;l.value=_,_=d(v,f,b,p);for(let F=0;F!==b;++F)_[F]=t[F];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,f,p,v){const y=h!==null?h.length:0;let g=null;if(y!==0){if(g=l.value,v!==!0||g===null){const m=p+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=p;b!==y;++b,_+=4)o.copy(h[b]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function jx(s){let e=new WeakMap;function t(o,a){return a===To?o.mapping=Lr:a===vc&&(o.mapping=Ir),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===To||a===vc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new sg(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Za extends zf{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const yr=4,qd=[.125,.215,.35,.446,.526,.582],ks=20,Il=new Za,jd=new Qe;let Dl=null,Nl=0,Ul=0,Ol=!1;const Fs=(1+Math.sqrt(5))/2,ur=1/Fs,Yd=[new O(-Fs,ur,0),new O(Fs,ur,0),new O(-ur,0,Fs),new O(ur,0,Fs),new O(0,Fs,-ur),new O(0,Fs,ur),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Ga{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Nl,Ul),this._renderer.xr.enabled=Ol,e.scissorTest=!1,la(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:xn,format:ii,colorSpace:Mn,depthBuffer:!1},i=Kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yx(r)),this._blurMaterial=Kx(r,e,t)}return i}_compileMaterial(e){const t=new N(this._lodPlanes[0],e);this._renderer.compile(t,Il)}_sceneToCubeUV(e,t,n,i){const a=new Nn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(jd),d.toneMapping=Ms,d.autoClear=!1;const p=new Xe({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),v=new N(new Re,p);let y=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,y=!0):(p.color.copy(jd),y=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const b=this._cubeSize;la(i,M*b,m>2?b:0,b,b),d.setRenderTarget(i),y&&d.render(v,a),d.render(e,a)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Lr||e.mapping===Ir;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new N(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;la(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Il)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yd[(i-r-1)%Yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new N(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ks-1),y=r/v,g=isFinite(r)?1+Math.floor(d*y):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);const m=[];let M=0;for(let D=0;D<ks;++D){const G=D/y,A=Math.exp(-G*G/2);m.push(A),D===0?M+=A:D<g&&(M+=2*A)}for(let D=0;D<m.length;D++)m[D]=m[D]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=v,f.mipInt.value=b-n;const _=this._sizeLods[i],F=3*_*(i>b-yr?i-b+yr:0),R=4*(this._cubeSize-_);la(t,F,R,3*_,2*_),l.setRenderTarget(t),l.render(h,Il)}}function Yx(s){const e=[],t=[],n=[];let i=s;const r=s-yr+1+qd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-yr?l=qd[o-s+yr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,v=6,y=3,g=2,m=1,M=new Float32Array(y*v*p),b=new Float32Array(g*v*p),_=new Float32Array(m*v*p);for(let R=0;R<p;R++){const D=R%3*2/3-1,G=R>2?0:-1,A=[D,G,0,D+2/3,G,0,D+2/3,G+1,0,D,G,0,D+2/3,G+1,0,D,G+1,0];M.set(A,y*v*R),b.set(f,g*v*R);const E=[R,R,R,R,R,R];_.set(E,m*v*R)}const F=new Nt;F.setAttribute("position",new ln(M,y)),F.setAttribute("uv",new ln(b,g)),F.setAttribute("faceIndex",new ln(_,m)),e.push(F),i>yr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kd(s,e,t){const n=new bn(s,e,t);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function la(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Kx(s,e,t){const n=new Float32Array(ks),i=new O(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vu(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Zd(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vu(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Jd(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function vu(){return`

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
	`}function Zx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===To||l===vc,d=l===Lr||l===Ir;if(c||d){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ga(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&i(p)?(t===null&&(t=new Ga(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&fo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qx(s,e,t,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const y=f.morphAttributes[v];for(let g=0,m=y.length;g<m;g++)e.remove(y[g])}f.removeEventListener("dispose",o),delete i[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const v in f)e.update(f[v],s.ARRAY_BUFFER);const p=h.morphAttributes;for(const v in p){const y=p[v];for(let g=0,m=y.length;g<m;g++)e.update(y[g],s.ARRAY_BUFFER)}}function c(h){const f=[],p=h.index,v=h.attributes.position;let y=0;if(p!==null){const M=p.array;y=p.version;for(let b=0,_=M.length;b<_;b+=3){const F=M[b+0],R=M[b+1],D=M[b+2];f.push(F,R,R,D,D,F)}}else if(v!==void 0){const M=v.array;y=v.version;for(let b=0,_=M.length/3-1;b<_;b+=3){const F=b+0,R=b+1,D=b+2;f.push(F,R,R,D,D,F)}}else return;const g=new(Df(f)?kf:Ff)(f,1);g.version=y;const m=r.get(h);m&&e.remove(m),r.set(h,g)}function d(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function $x(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,v){v!==0&&(s.drawElementsInstanced(n,p,r,f*o,v),t.update(p,n,v))}function d(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,v);let g=0;for(let m=0;m<v;m++)g+=p[m];t.update(g,n,1)}function h(f,p,v,y){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,p[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,y,0,v);let m=0;for(let M=0;M<v;M++)m+=p[M]*y[M];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function e1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function t1(s,e,t){const n=new WeakMap,i=new Dt;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let A=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let b=0;p===!0&&(b=1),v===!0&&(b=2),y===!0&&(b=3);let _=a.attributes.position.count*b,F=1;_>e.maxTextureSize&&(F=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const R=new Float32Array(_*F*4*h),D=new Uf(R,_,F,h);D.type=Hn,D.needsUpdate=!0;const G=b*4;for(let E=0;E<h;E++){const k=g[E],K=m[E],ne=M[E],re=_*F*4*E;for(let ve=0;ve<k.count;ve++){const ie=ve*G;p===!0&&(i.fromBufferAttribute(k,ve),R[re+ie+0]=i.x,R[re+ie+1]=i.y,R[re+ie+2]=i.z,R[re+ie+3]=0),v===!0&&(i.fromBufferAttribute(K,ve),R[re+ie+4]=i.x,R[re+ie+5]=i.y,R[re+ie+6]=i.z,R[re+ie+7]=0),y===!0&&(i.fromBufferAttribute(ne,ve),R[re+ie+8]=i.x,R[re+ie+9]=i.y,R[re+ie+10]=i.z,R[re+ie+11]=ne.itemSize===4?i.w:1)}}f={count:h,texture:D,size:new Be(_,F)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function n1(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class xu extends tn{constructor(e,t,n,i,r,o,a,l,c,d=br){if(d!==br&&d!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===br&&(n=Ws),n===void 0&&d===qs&&(n=Xs),super(null,i,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Vf=new tn,Qd=new xu(1,1),Wf=new Uf,Xf=new z0,qf=new Hf,$d=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function Hr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=$d[i];if(r===void 0&&(r=new Float32Array(i),$d[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ja(s,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function i1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function s1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function r1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function o1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function a1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,n))return;ih.set(n),s.uniformMatrix2fv(this.addr,!1,ih),hn(t,n)}}function l1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,n))return;nh.set(n),s.uniformMatrix3fv(this.addr,!1,nh),hn(t,n)}}function c1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,n))return;th.set(n),s.uniformMatrix4fv(this.addr,!1,th),hn(t,n)}}function u1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function d1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function h1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function f1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function p1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function m1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function g1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function v1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function x1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Qd.compareFunction=If,r=Qd):r=Vf,t.setTexture2D(e||r,i)}function y1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xf,i)}function w1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qf,i)}function _1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Wf,i)}function b1(s){switch(s){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return o1;case 35674:return a1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return h1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return _1}}function M1(s,e){s.uniform1fv(this.addr,e)}function S1(s,e){const t=Hr(e,this.size,2);s.uniform2fv(this.addr,t)}function T1(s,e){const t=Hr(e,this.size,3);s.uniform3fv(this.addr,t)}function E1(s,e){const t=Hr(e,this.size,4);s.uniform4fv(this.addr,t)}function A1(s,e){const t=Hr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function C1(s,e){const t=Hr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function R1(s,e){const t=Hr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function P1(s,e){s.uniform1iv(this.addr,e)}function L1(s,e){s.uniform2iv(this.addr,e)}function I1(s,e){s.uniform3iv(this.addr,e)}function D1(s,e){s.uniform4iv(this.addr,e)}function N1(s,e){s.uniform1uiv(this.addr,e)}function U1(s,e){s.uniform2uiv(this.addr,e)}function O1(s,e){s.uniform3uiv(this.addr,e)}function F1(s,e){s.uniform4uiv(this.addr,e)}function k1(s,e,t){const n=this.cache,i=e.length,r=Ja(t,i);dn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Vf,r[o])}function B1(s,e,t){const n=this.cache,i=e.length,r=Ja(t,i);dn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Xf,r[o])}function z1(s,e,t){const n=this.cache,i=e.length,r=Ja(t,i);dn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||qf,r[o])}function H1(s,e,t){const n=this.cache,i=e.length,r=Ja(t,i);dn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Wf,r[o])}function G1(s){switch(s){case 5126:return M1;case 35664:return S1;case 35665:return T1;case 35666:return E1;case 35674:return A1;case 35675:return C1;case 35676:return R1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return I1;case 35669:case 35673:return D1;case 5125:return N1;case 36294:return U1;case 36295:return O1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return H1}}class V1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b1(t.type)}}class W1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G1(t.type)}}class X1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Fl=/(\w+)(\])?(\[|\.)?/g;function sh(s,e){s.seq.push(e),s.map[e.id]=e}function q1(s,e,t){const n=s.name,i=n.length;for(Fl.lastIndex=0;;){const r=Fl.exec(n),o=Fl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){sh(t,c===void 0?new V1(a,s,e):new W1(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new X1(a),sh(t,h)),t=h}}}class Fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);q1(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function rh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const j1=37297;let Y1=0;function K1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const oh=new St;function Z1(s){It._getMatrix(oh,It.workingColorSpace,s);const e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(s)){case Ka:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ah(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+K1(s.getShaderSource(e),o)}else return i}function J1(s,e){const t=Z1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Q1(s,e){let t;switch(e){case pf:t="Linear";break;case mf:t="Reinhard";break;case gf:t="Cineon";break;case ru:t="ACESFilmic";break;case vf:t="AgX";break;case xf:t="Neutral";break;case e0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new O;function $1(){It.getLuminanceCoefficients(ca);const s=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ey(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function ty(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ny(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function po(s){return s!==""}function lh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ch(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(s){return s.replace(iy,ry)}const sy=new Map;function ry(s,e){let t=Et[e];if(t===void 0){const n=sy.get(e);if(n!==void 0)t=Et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qc(t)}const oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(s){return s.replace(oy,ay)}function ay(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function dh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function ly(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===cf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function cy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Lr:case Ir:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function dy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ff:e="ENVMAP_BLENDING_MULTIPLY";break;case Qm:e="ENVMAP_BLENDING_MIX";break;case $m:e="ENVMAP_BLENDING_ADD";break}return e}function hy(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fy(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ly(t),c=cy(t),d=uy(t),h=dy(t),f=hy(t),p=ey(t),v=ty(r),y=i.createProgram();let g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(po).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(po).join(`
`),m.length>0&&(m+=`
`)):(g=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),m=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ms?Q1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,J1("linearToOutputTexel",t.outputColorSpace),$1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=qc(o),o=lh(o,t),o=ch(o,t),a=qc(a),a=lh(a,t),a=ch(a,t),o=uh(o),a=uh(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=M+g+o,_=M+m+a,F=rh(i,i.VERTEX_SHADER,b),R=rh(i,i.FRAGMENT_SHADER,_);i.attachShader(y,F),i.attachShader(y,R),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function D(k){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(y).trim(),ne=i.getShaderInfoLog(F).trim(),re=i.getShaderInfoLog(R).trim();let ve=!0,ie=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(ve=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,F,R);else{const Ee=ah(i,F,"vertex"),de=ah(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+K+`
`+Ee+`
`+de)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(ne===""||re==="")&&(ie=!1);ie&&(k.diagnostics={runnable:ve,programLog:K,vertexShader:{log:ne,prefix:g},fragmentShader:{log:re,prefix:m}})}i.deleteShader(F),i.deleteShader(R),G=new Fa(i,y),A=ny(i,y)}let G;this.getUniforms=function(){return G===void 0&&D(this),G};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(y,j1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=R,this}let py=0;class my{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gy(e),t.set(e,n)),n}}class gy{constructor(e){this.id=py++,this.code=e,this.usedTimes=0}}function vy(s,e,t,n,i,r,o){const a=new mu,l=new my,c=new Set,d=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,E,k,K,ne){const re=K.fog,ve=ne.geometry,ie=A.isMeshStandardMaterial?K.environment:null,Ee=(A.isMeshStandardMaterial?t:e).get(A.envMap||ie),de=Ee&&Ee.mapping===Ya?Ee.image.height:null,Me=v[A.type];A.precision!==null&&(p=i.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));const Ne=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Ve=Ne!==void 0?Ne.length:0;let Ze=0;ve.morphAttributes.position!==void 0&&(Ze=1),ve.morphAttributes.normal!==void 0&&(Ze=2),ve.morphAttributes.color!==void 0&&(Ze=3);let at,we,Pe,Ae;if(Me){const st=Ai[Me];at=st.vertexShader,we=st.fragmentShader}else at=A.vertexShader,we=A.fragmentShader,l.update(A),Pe=l.getVertexShaderID(A),Ae=l.getFragmentShaderID(A);const Ue=s.getRenderTarget(),qe=s.state.buffers.depth.getReversed(),Fe=ne.isInstancedMesh===!0,tt=ne.isBatchedMesh===!0,wt=!!A.map,ct=!!A.matcap,dt=!!Ee,j=!!A.aoMap,Gt=!!A.lightMap,lt=!!A.bumpMap,ht=!!A.normalMap,Ke=!!A.displacementMap,bt=!!A.emissiveMap,We=!!A.metalnessMap,U=!!A.roughnessMap,T=A.anisotropy>0,$=A.clearcoat>0,be=A.dispersion>0,Te=A.iridescence>0,_e=A.sheen>0,Je=A.transmission>0,X=T&&!!A.anisotropyMap,ee=$&&!!A.clearcoatMap,le=$&&!!A.clearcoatNormalMap,he=$&&!!A.clearcoatRoughnessMap,Ce=Te&&!!A.iridescenceMap,Se=Te&&!!A.iridescenceThicknessMap,V=_e&&!!A.sheenColorMap,oe=_e&&!!A.sheenRoughnessMap,De=!!A.specularMap,me=!!A.specularColorMap,Le=!!A.specularIntensityMap,H=Je&&!!A.transmissionMap,J=Je&&!!A.thicknessMap,Q=!!A.gradientMap,fe=!!A.alphaMap,B=A.alphaTest>0,W=!!A.alphaHash,ye=!!A.extensions;let He=Ms;A.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(He=s.toneMapping);const it={shaderID:Me,shaderType:A.type,shaderName:A.name,vertexShader:at,fragmentShader:we,defines:A.defines,customVertexShaderID:Pe,customFragmentShaderID:Ae,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:tt,batchingColor:tt&&ne._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&ne.instanceColor!==null,instancingMorph:Fe&&ne.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Mn,alphaToCoverage:!!A.alphaToCoverage,map:wt,matcap:ct,envMap:dt,envMapMode:dt&&Ee.mapping,envMapCubeUVHeight:de,aoMap:j,lightMap:Gt,bumpMap:lt,normalMap:ht,displacementMap:f&&Ke,emissiveMap:bt,normalMapObjectSpace:ht&&A.normalMapType===l0,normalMapTangentSpace:ht&&A.normalMapType===fu,metalnessMap:We,roughnessMap:U,anisotropy:T,anisotropyMap:X,clearcoat:$,clearcoatMap:ee,clearcoatNormalMap:le,clearcoatRoughnessMap:he,dispersion:be,iridescence:Te,iridescenceMap:Ce,iridescenceThicknessMap:Se,sheen:_e,sheenColorMap:V,sheenRoughnessMap:oe,specularMap:De,specularColorMap:me,specularIntensityMap:Le,transmission:Je,transmissionMap:H,thicknessMap:J,gradientMap:Q,opaque:A.transparent===!1&&A.blending===_r&&A.alphaToCoverage===!1,alphaMap:fe,alphaTest:B,alphaHash:W,combine:A.combine,mapUv:wt&&y(A.map.channel),aoMapUv:j&&y(A.aoMap.channel),lightMapUv:Gt&&y(A.lightMap.channel),bumpMapUv:lt&&y(A.bumpMap.channel),normalMapUv:ht&&y(A.normalMap.channel),displacementMapUv:Ke&&y(A.displacementMap.channel),emissiveMapUv:bt&&y(A.emissiveMap.channel),metalnessMapUv:We&&y(A.metalnessMap.channel),roughnessMapUv:U&&y(A.roughnessMap.channel),anisotropyMapUv:X&&y(A.anisotropyMap.channel),clearcoatMapUv:ee&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:le&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:V&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(A.sheenRoughnessMap.channel),specularMapUv:De&&y(A.specularMap.channel),specularColorMapUv:me&&y(A.specularColorMap.channel),specularIntensityMapUv:Le&&y(A.specularIntensityMap.channel),transmissionMapUv:H&&y(A.transmissionMap.channel),thicknessMapUv:J&&y(A.thicknessMap.channel),alphaMapUv:fe&&y(A.alphaMap.channel),vertexTangents:!!ve.attributes.tangent&&(ht||T),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!ve.attributes.uv&&(wt||fe),fog:!!re,useFog:A.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:qe,skinning:ne.isSkinnedMesh===!0,morphTargets:ve.morphAttributes.position!==void 0,morphNormals:ve.morphAttributes.normal!==void 0,morphColors:ve.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:Ze,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:He,decodeVideoTexture:wt&&A.map.isVideoTexture===!0&&It.getTransfer(A.map.colorSpace)===zt,decodeVideoTextureEmissive:bt&&A.emissiveMap.isVideoTexture===!0&&It.getTransfer(A.emissiveMap.colorSpace)===zt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===vn,flipSided:A.side===yn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ye&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&A.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function m(A){const E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(const k in A.defines)E.push(k),E.push(A.defines[k]);return A.isRawShaderMaterial===!1&&(M(E,A),b(E,A),E.push(s.outputColorSpace)),E.push(A.customProgramCacheKey),E.join()}function M(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapCubeUVHeight),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.morphAttributeCount),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbes),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function b(A,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),A.push(a.mask)}function _(A){const E=v[A.type];let k;if(E){const K=Ai[E];k=Gn.clone(K.uniforms)}else k=A.uniforms;return k}function F(A,E){let k;for(let K=0,ne=d.length;K<ne;K++){const re=d[K];if(re.cacheKey===E){k=re,++k.usedTimes;break}}return k===void 0&&(k=new fy(s,E,A,r),d.push(k)),k}function R(A){if(--A.usedTimes===0){const E=d.indexOf(A);d[E]=d[d.length-1],d.pop(),A.destroy()}}function D(A){l.remove(A)}function G(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:F,releaseProgram:R,releaseShaderCache:D,programs:d,dispose:G}}function xy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function hh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function fh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,p,v,y,g){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:p,groupOrder:v,renderOrder:h.renderOrder,z:y,group:g},s[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=p,m.groupOrder=v,m.renderOrder=h.renderOrder,m.z=y,m.group=g),e++,m}function a(h,f,p,v,y,g){const m=o(h,f,p,v,y,g);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):t.push(m)}function l(h,f,p,v,y,g){const m=o(h,f,p,v,y,g);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||yy),n.length>1&&n.sort(f||hh),i.length>1&&i.sort(f||hh)}function d(){for(let h=e,f=s.length;h<f;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:d,sort:c}}function wy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new fh,s.set(n,[o])):i>=r.length?(o=new fh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function _y(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Qe};break;case"SpotLight":t={position:new O,direction:new O,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function by(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let My=0;function Sy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ty(s){const e=new _y,t=by(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const i=new O,r=new vt,o=new vt;function a(c){let d=0,h=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,v=0,y=0,g=0,m=0,M=0,b=0,_=0,F=0,R=0,D=0;c.sort(Sy);for(let A=0,E=c.length;A<E;A++){const k=c[A],K=k.color,ne=k.intensity,re=k.distance,ve=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=K.r*ne,h+=K.g*ne,f+=K.b*ne;else if(k.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(k.sh.coefficients[ie],ne);D++}else if(k.isDirectionalLight){const ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Ee=k.shadow,de=t.get(k);de.shadowIntensity=Ee.intensity,de.shadowBias=Ee.bias,de.shadowNormalBias=Ee.normalBias,de.shadowRadius=Ee.radius,de.shadowMapSize=Ee.mapSize,n.directionalShadow[p]=de,n.directionalShadowMap[p]=ve,n.directionalShadowMatrix[p]=k.shadow.matrix,M++}n.directional[p]=ie,p++}else if(k.isSpotLight){const ie=e.get(k);ie.position.setFromMatrixPosition(k.matrixWorld),ie.color.copy(K).multiplyScalar(ne),ie.distance=re,ie.coneCos=Math.cos(k.angle),ie.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ie.decay=k.decay,n.spot[y]=ie;const Ee=k.shadow;if(k.map&&(n.spotLightMap[F]=k.map,F++,Ee.updateMatrices(k),k.castShadow&&R++),n.spotLightMatrix[y]=Ee.matrix,k.castShadow){const de=t.get(k);de.shadowIntensity=Ee.intensity,de.shadowBias=Ee.bias,de.shadowNormalBias=Ee.normalBias,de.shadowRadius=Ee.radius,de.shadowMapSize=Ee.mapSize,n.spotShadow[y]=de,n.spotShadowMap[y]=ve,_++}y++}else if(k.isRectAreaLight){const ie=e.get(k);ie.color.copy(K).multiplyScalar(ne),ie.halfWidth.set(k.width*.5,0,0),ie.halfHeight.set(0,k.height*.5,0),n.rectArea[g]=ie,g++}else if(k.isPointLight){const ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),ie.distance=k.distance,ie.decay=k.decay,k.castShadow){const Ee=k.shadow,de=t.get(k);de.shadowIntensity=Ee.intensity,de.shadowBias=Ee.bias,de.shadowNormalBias=Ee.normalBias,de.shadowRadius=Ee.radius,de.shadowMapSize=Ee.mapSize,de.shadowCameraNear=Ee.camera.near,de.shadowCameraFar=Ee.camera.far,n.pointShadow[v]=de,n.pointShadowMap[v]=ve,n.pointShadowMatrix[v]=k.shadow.matrix,b++}n.point[v]=ie,v++}else if(k.isHemisphereLight){const ie=e.get(k);ie.skyColor.copy(k.color).multiplyScalar(ne),ie.groundColor.copy(k.groundColor).multiplyScalar(ne),n.hemi[m]=ie,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const G=n.hash;(G.directionalLength!==p||G.pointLength!==v||G.spotLength!==y||G.rectAreaLength!==g||G.hemiLength!==m||G.numDirectionalShadows!==M||G.numPointShadows!==b||G.numSpotShadows!==_||G.numSpotMaps!==F||G.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=g,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+F-R,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=D,G.directionalLength=p,G.pointLength=v,G.spotLength=y,G.rectAreaLength=g,G.hemiLength=m,G.numDirectionalShadows=M,G.numPointShadows=b,G.numSpotShadows=_,G.numSpotMaps=F,G.numLightProbes=D,n.version=My++)}function l(c,d){let h=0,f=0,p=0,v=0,y=0;const g=d.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const b=c[m];if(b.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),h++}else if(b.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const _=n.hemi[y];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function ph(s){const e=new Ty(s),t=[],n=[];function i(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ey(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new ph(s),e.set(i,[a])):r>=o.length?(a=new ph(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class jf extends mi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ay extends mi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`;function Py(s,e,t){let n=new gu;const i=new Be,r=new Be,o=new Dt,a=new jf({depthPacking:Lf}),l=new Ay,c={},d=t.maxTextureSize,h={[Di]:yn,[yn]:Di,[vn]:vn},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Cy,fragmentShader:Ry}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new Nt;v.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new N(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let m=this.type;this.render=function(R,D,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const A=s.getRenderTarget(),E=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),K=s.state;K.setBlending(Dn),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const ne=m!==Yi&&this.type===Yi,re=m===Yi&&this.type!==Yi;for(let ve=0,ie=R.length;ve<ie;ve++){const Ee=R[ve],de=Ee.shadow;if(de===void 0){console.warn("THREE.WebGLShadowMap:",Ee,"has no shadow.");continue}if(de.autoUpdate===!1&&de.needsUpdate===!1)continue;i.copy(de.mapSize);const Me=de.getFrameExtents();if(i.multiply(Me),r.copy(de.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/Me.x),i.x=r.x*Me.x,de.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/Me.y),i.y=r.y*Me.y,de.mapSize.y=r.y)),de.map===null||ne===!0||re===!0){const Ve=this.type!==Yi?{minFilter:en,magFilter:en}:{};de.map!==null&&de.map.dispose(),de.map=new bn(i.x,i.y,Ve),de.map.texture.name=Ee.name+".shadowMap",de.camera.updateProjectionMatrix()}s.setRenderTarget(de.map),s.clear();const Ne=de.getViewportCount();for(let Ve=0;Ve<Ne;Ve++){const Ze=de.getViewport(Ve);o.set(r.x*Ze.x,r.y*Ze.y,r.x*Ze.z,r.y*Ze.w),K.viewport(o),de.updateMatrices(Ee,Ve),n=de.getFrustum(),_(D,G,de.camera,Ee,this.type)}de.isPointLightShadow!==!0&&this.type===Yi&&M(de,G),de.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(A,E,k)};function M(R,D){const G=e.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new bn(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(D,null,G,f,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(D,null,G,p,y,null)}function b(R,D,G,A){let E=null;const k=G.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)E=k;else if(E=G.isPointLight===!0?l:a,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const K=E.uuid,ne=D.uuid;let re=c[K];re===void 0&&(re={},c[K]=re);let ve=re[ne];ve===void 0&&(ve=E.clone(),re[ne]=ve,D.addEventListener("dispose",F)),E=ve}if(E.visible=D.visible,E.wireframe=D.wireframe,A===Yi?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:h[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,G.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const K=s.properties.get(E);K.light=G}return E}function _(R,D,G,A,E){if(R.visible===!1)return;if(R.layers.test(D.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===Yi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld);const ne=e.update(R),re=R.material;if(Array.isArray(re)){const ve=ne.groups;for(let ie=0,Ee=ve.length;ie<Ee;ie++){const de=ve[ie],Me=re[de.materialIndex];if(Me&&Me.visible){const Ne=b(R,Me,A,E);R.onBeforeShadow(s,R,D,G,ne,Ne,de),s.renderBufferDirect(G,null,ne,Ne,R,de),R.onAfterShadow(s,R,D,G,ne,Ne,de)}}}else if(re.visible){const ve=b(R,re,A,E);R.onBeforeShadow(s,R,D,G,ne,ve,null),s.renderBufferDirect(G,null,ne,ve,R,null),R.onAfterShadow(s,R,D,G,ne,ve,null)}}const K=R.children;for(let ne=0,re=K.length;ne<re;ne++)_(K[ne],D,G,A,E)}function F(R){R.target.removeEventListener("dispose",F);for(const G in c){const A=c[G],E=R.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}const Ly={[uc]:dc,[hc]:mc,[fc]:gc,[Pr]:pc,[dc]:uc,[mc]:hc,[gc]:fc,[pc]:Pr};function Iy(s,e){function t(){let H=!1;const J=new Dt;let Q=null;const fe=new Dt(0,0,0,0);return{setMask:function(B){Q!==B&&!H&&(s.colorMask(B,B,B,B),Q=B)},setLocked:function(B){H=B},setClear:function(B,W,ye,He,it){it===!0&&(B*=He,W*=He,ye*=He),J.set(B,W,ye,He),fe.equals(J)===!1&&(s.clearColor(B,W,ye,He),fe.copy(J))},reset:function(){H=!1,Q=null,fe.set(-1,0,0,0)}}}function n(){let H=!1,J=!1,Q=null,fe=null,B=null;return{setReversed:function(W){if(J!==W){const ye=e.get("EXT_clip_control");J?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT);const He=B;B=null,this.setClear(He)}J=W},getReversed:function(){return J},setTest:function(W){W?Ue(s.DEPTH_TEST):qe(s.DEPTH_TEST)},setMask:function(W){Q!==W&&!H&&(s.depthMask(W),Q=W)},setFunc:function(W){if(J&&(W=Ly[W]),fe!==W){switch(W){case uc:s.depthFunc(s.NEVER);break;case dc:s.depthFunc(s.ALWAYS);break;case hc:s.depthFunc(s.LESS);break;case Pr:s.depthFunc(s.LEQUAL);break;case fc:s.depthFunc(s.EQUAL);break;case pc:s.depthFunc(s.GEQUAL);break;case mc:s.depthFunc(s.GREATER);break;case gc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=W}},setLocked:function(W){H=W},setClear:function(W){B!==W&&(J&&(W=1-W),s.clearDepth(W),B=W)},reset:function(){H=!1,Q=null,fe=null,B=null,J=!1}}}function i(){let H=!1,J=null,Q=null,fe=null,B=null,W=null,ye=null,He=null,it=null;return{setTest:function(st){H||(st?Ue(s.STENCIL_TEST):qe(s.STENCIL_TEST))},setMask:function(st){J!==st&&!H&&(s.stencilMask(st),J=st)},setFunc:function(st,Bt,Qt){(Q!==st||fe!==Bt||B!==Qt)&&(s.stencilFunc(st,Bt,Qt),Q=st,fe=Bt,B=Qt)},setOp:function(st,Bt,Qt){(W!==st||ye!==Bt||He!==Qt)&&(s.stencilOp(st,Bt,Qt),W=st,ye=Bt,He=Qt)},setLocked:function(st){H=st},setClear:function(st){it!==st&&(s.clearStencil(st),it=st)},reset:function(){H=!1,J=null,Q=null,fe=null,B=null,W=null,ye=null,He=null,it=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],v=null,y=!1,g=null,m=null,M=null,b=null,_=null,F=null,R=null,D=new Qe(0,0,0),G=0,A=!1,E=null,k=null,K=null,ne=null,re=null;const ve=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,Ee=0;const de=s.getParameter(s.VERSION);de.indexOf("WebGL")!==-1?(Ee=parseFloat(/^WebGL (\d)/.exec(de)[1]),ie=Ee>=1):de.indexOf("OpenGL ES")!==-1&&(Ee=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),ie=Ee>=2);let Me=null,Ne={};const Ve=s.getParameter(s.SCISSOR_BOX),Ze=s.getParameter(s.VIEWPORT),at=new Dt().fromArray(Ve),we=new Dt().fromArray(Ze);function Pe(H,J,Q,fe){const B=new Uint8Array(4),W=s.createTexture();s.bindTexture(H,W),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ye=0;ye<Q;ye++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,B):s.texImage2D(J+ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,B);return W}const Ae={};Ae[s.TEXTURE_2D]=Pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=Pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=Pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=Pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ue(s.DEPTH_TEST),o.setFunc(Pr),lt(!1),ht(xd),Ue(s.CULL_FACE),j(Dn);function Ue(H){d[H]!==!0&&(s.enable(H),d[H]=!0)}function qe(H){d[H]!==!1&&(s.disable(H),d[H]=!1)}function Fe(H,J){return h[H]!==J?(s.bindFramebuffer(H,J),h[H]=J,H===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=J),H===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=J),!0):!1}function tt(H,J){let Q=p,fe=!1;if(H){Q=f.get(J),Q===void 0&&(Q=[],f.set(J,Q));const B=H.textures;if(Q.length!==B.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let W=0,ye=B.length;W<ye;W++)Q[W]=s.COLOR_ATTACHMENT0+W;Q.length=B.length,fe=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,fe=!0);fe&&s.drawBuffers(Q)}function wt(H){return v!==H?(s.useProgram(H),v=H,!0):!1}const ct={[Zi]:s.FUNC_ADD,[km]:s.FUNC_SUBTRACT,[Bm]:s.FUNC_REVERSE_SUBTRACT};ct[zm]=s.MIN,ct[Hm]=s.MAX;const dt={[ac]:s.ZERO,[Gm]:s.ONE,[Vm]:s.SRC_COLOR,[lc]:s.SRC_ALPHA,[jm]:s.SRC_ALPHA_SATURATE,[hf]:s.DST_COLOR,[df]:s.DST_ALPHA,[Wm]:s.ONE_MINUS_SRC_COLOR,[cc]:s.ONE_MINUS_SRC_ALPHA,[qm]:s.ONE_MINUS_DST_COLOR,[Xm]:s.ONE_MINUS_DST_ALPHA,[Ym]:s.CONSTANT_COLOR,[Km]:s.ONE_MINUS_CONSTANT_COLOR,[Zm]:s.CONSTANT_ALPHA,[Jm]:s.ONE_MINUS_CONSTANT_ALPHA};function j(H,J,Q,fe,B,W,ye,He,it,st){if(H===Dn){y===!0&&(qe(s.BLEND),y=!1);return}if(y===!1&&(Ue(s.BLEND),y=!0),H!==uf){if(H!==g||st!==A){if((m!==Zi||_!==Zi)&&(s.blendEquation(s.FUNC_ADD),m=Zi,_=Zi),st)switch(H){case _r:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xt:s.blendFunc(s.ONE,s.ONE);break;case yd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case _r:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case yd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,b=null,F=null,R=null,D.set(0,0,0),G=0,g=H,A=st}return}B=B||J,W=W||Q,ye=ye||fe,(J!==m||B!==_)&&(s.blendEquationSeparate(ct[J],ct[B]),m=J,_=B),(Q!==M||fe!==b||W!==F||ye!==R)&&(s.blendFuncSeparate(dt[Q],dt[fe],dt[W],dt[ye]),M=Q,b=fe,F=W,R=ye),(He.equals(D)===!1||it!==G)&&(s.blendColor(He.r,He.g,He.b,it),D.copy(He),G=it),g=H,A=!1}function Gt(H,J){H.side===vn?qe(s.CULL_FACE):Ue(s.CULL_FACE);let Q=H.side===yn;J&&(Q=!Q),lt(Q),H.blending===_r&&H.transparent===!1?j(Dn):j(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const fe=H.stencilWrite;a.setTest(fe),fe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),bt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ue(s.SAMPLE_ALPHA_TO_COVERAGE):qe(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(H){E!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),E=H)}function ht(H){H!==Om?(Ue(s.CULL_FACE),H!==k&&(H===xd?s.cullFace(s.BACK):H===Fm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):qe(s.CULL_FACE),k=H}function Ke(H){H!==K&&(ie&&s.lineWidth(H),K=H)}function bt(H,J,Q){H?(Ue(s.POLYGON_OFFSET_FILL),(ne!==J||re!==Q)&&(s.polygonOffset(J,Q),ne=J,re=Q)):qe(s.POLYGON_OFFSET_FILL)}function We(H){H?Ue(s.SCISSOR_TEST):qe(s.SCISSOR_TEST)}function U(H){H===void 0&&(H=s.TEXTURE0+ve-1),Me!==H&&(s.activeTexture(H),Me=H)}function T(H,J,Q){Q===void 0&&(Me===null?Q=s.TEXTURE0+ve-1:Q=Me);let fe=Ne[Q];fe===void 0&&(fe={type:void 0,texture:void 0},Ne[Q]=fe),(fe.type!==H||fe.texture!==J)&&(Me!==Q&&(s.activeTexture(Q),Me=Q),s.bindTexture(H,J||Ae[H]),fe.type=H,fe.texture=J)}function $(){const H=Ne[Me];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function be(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(H){at.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),at.copy(H))}function oe(H){we.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),we.copy(H))}function De(H,J){let Q=c.get(J);Q===void 0&&(Q=new WeakMap,c.set(J,Q));let fe=Q.get(H);fe===void 0&&(fe=s.getUniformBlockIndex(J,H.name),Q.set(H,fe))}function me(H,J){const fe=c.get(J).get(H);l.get(J)!==fe&&(s.uniformBlockBinding(J,fe,H.__bindingPointIndex),l.set(J,fe))}function Le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},Me=null,Ne={},h={},f=new WeakMap,p=[],v=null,y=!1,g=null,m=null,M=null,b=null,_=null,F=null,R=null,D=new Qe(0,0,0),G=0,A=!1,E=null,k=null,K=null,ne=null,re=null,at.set(0,0,s.canvas.width,s.canvas.height),we.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ue,disable:qe,bindFramebuffer:Fe,drawBuffers:tt,useProgram:wt,setBlending:j,setMaterial:Gt,setFlipSided:lt,setCullFace:ht,setLineWidth:Ke,setPolygonOffset:bt,setScissorTest:We,activeTexture:U,bindTexture:T,unbindTexture:$,compressedTexImage2D:be,compressedTexImage3D:Te,texImage2D:Ce,texImage3D:Se,updateUBOMapping:De,uniformBlockBinding:me,texStorage2D:le,texStorage3D:he,texSubImage2D:_e,texSubImage3D:Je,compressedTexSubImage2D:X,compressedTexSubImage3D:ee,scissor:V,viewport:oe,reset:Le}}function mh(s,e,t,n){const i=Dy(n);switch(t){case Sf:return s*e;case Ef:return s*e;case Af:return s*e*2;case Uo:return s*e/i.components*i.byteLength;case cu:return s*e/i.components*i.byteLength;case Cf:return s*e*2/i.components*i.byteLength;case uu:return s*e*2/i.components*i.byteLength;case Tf:return s*e*3/i.components*i.byteLength;case ii:return s*e*4/i.components*i.byteLength;case du:return s*e*4/i.components*i.byteLength;case Ia:case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Na:case Ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:case _c:return Math.max(s,16)*Math.max(e,8)/4;case xc:case wc:return Math.max(s,8)*Math.max(e,8)/2;case bc:case Mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Oa:case Bc:case zc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rf:case Hc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Gc:case Vc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dy(s){switch(s){case is:case _f:return{byteLength:1,components:1};case Eo:case bf:case xn:return{byteLength:2,components:1};case au:case lu:return{byteLength:2,components:4};case Ws:case ou:case Hn:return{byteLength:4,components:1};case Mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Ny(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,T){return p?new OffscreenCanvas(U,T):Ro("canvas")}function y(U,T,$){let be=1;const Te=We(U);if((Te.width>$||Te.height>$)&&(be=$/Math.max(Te.width,Te.height)),be<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const _e=Math.floor(be*Te.width),Je=Math.floor(be*Te.height);h===void 0&&(h=v(_e,Je));const X=T?v(_e,Je):h;return X.width=_e,X.height=Je,X.getContext("2d").drawImage(U,0,0,_e,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+_e+"x"+Je+")."),X}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),U;return U}function g(U){return U.generateMipmaps}function m(U){s.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(U,T,$,be,Te=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let _e=T;if(T===s.RED&&($===s.FLOAT&&(_e=s.R32F),$===s.HALF_FLOAT&&(_e=s.R16F),$===s.UNSIGNED_BYTE&&(_e=s.R8)),T===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(_e=s.R8UI),$===s.UNSIGNED_SHORT&&(_e=s.R16UI),$===s.UNSIGNED_INT&&(_e=s.R32UI),$===s.BYTE&&(_e=s.R8I),$===s.SHORT&&(_e=s.R16I),$===s.INT&&(_e=s.R32I)),T===s.RG&&($===s.FLOAT&&(_e=s.RG32F),$===s.HALF_FLOAT&&(_e=s.RG16F),$===s.UNSIGNED_BYTE&&(_e=s.RG8)),T===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(_e=s.RG8UI),$===s.UNSIGNED_SHORT&&(_e=s.RG16UI),$===s.UNSIGNED_INT&&(_e=s.RG32UI),$===s.BYTE&&(_e=s.RG8I),$===s.SHORT&&(_e=s.RG16I),$===s.INT&&(_e=s.RG32I)),T===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(_e=s.RGB8UI),$===s.UNSIGNED_SHORT&&(_e=s.RGB16UI),$===s.UNSIGNED_INT&&(_e=s.RGB32UI),$===s.BYTE&&(_e=s.RGB8I),$===s.SHORT&&(_e=s.RGB16I),$===s.INT&&(_e=s.RGB32I)),T===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(_e=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(_e=s.RGBA16UI),$===s.UNSIGNED_INT&&(_e=s.RGBA32UI),$===s.BYTE&&(_e=s.RGBA8I),$===s.SHORT&&(_e=s.RGBA16I),$===s.INT&&(_e=s.RGBA32I)),T===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(_e=s.RGB9_E5),T===s.RGBA){const Je=Te?Ka:It.getTransfer(be);$===s.FLOAT&&(_e=s.RGBA32F),$===s.HALF_FLOAT&&(_e=s.RGBA16F),$===s.UNSIGNED_BYTE&&(_e=Je===zt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(_e=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(_e=s.RGB5_A1)}return(_e===s.R16F||_e===s.R32F||_e===s.RG16F||_e===s.RG32F||_e===s.RGBA16F||_e===s.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function _(U,T){let $;return U?T===null||T===Ws||T===Xs?$=s.DEPTH24_STENCIL8:T===Hn?$=s.DEPTH32F_STENCIL8:T===Eo&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ws||T===Xs?$=s.DEPTH_COMPONENT24:T===Hn?$=s.DEPTH_COMPONENT32F:T===Eo&&($=s.DEPTH_COMPONENT16),$}function F(U,T){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==en&&U.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function R(U){const T=U.target;T.removeEventListener("dispose",R),G(T),T.isVideoTexture&&d.delete(T)}function D(U){const T=U.target;T.removeEventListener("dispose",D),E(T)}function G(U){const T=n.get(U);if(T.__webglInit===void 0)return;const $=U.source,be=f.get($);if(be){const Te=be[T.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&A(U),Object.keys(be).length===0&&f.delete($)}n.remove(U)}function A(U){const T=n.get(U);s.deleteTexture(T.__webglTexture);const $=U.source,be=f.get($);delete be[T.__cacheKey],o.memory.textures--}function E(U){const T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(T.__webglFramebuffer[be]))for(let Te=0;Te<T.__webglFramebuffer[be].length;Te++)s.deleteFramebuffer(T.__webglFramebuffer[be][Te]);else s.deleteFramebuffer(T.__webglFramebuffer[be]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[be])}else{if(Array.isArray(T.__webglFramebuffer))for(let be=0;be<T.__webglFramebuffer.length;be++)s.deleteFramebuffer(T.__webglFramebuffer[be]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let be=0;be<T.__webglColorRenderbuffer.length;be++)T.__webglColorRenderbuffer[be]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[be]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=U.textures;for(let be=0,Te=$.length;be<Te;be++){const _e=n.get($[be]);_e.__webglTexture&&(s.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove($[be])}n.remove(U)}let k=0;function K(){k=0}function ne(){const U=k;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),k+=1,U}function re(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ve(U,T){const $=n.get(U);if(U.isVideoTexture&&Ke(U),U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){const be=U.image;if(be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{we($,U,T);return}}t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+T)}function ie(U,T){const $=n.get(U);if(U.version>0&&$.__version!==U.version){we($,U,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+T)}function Ee(U,T){const $=n.get(U);if(U.version>0&&$.__version!==U.version){we($,U,T);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+T)}function de(U,T){const $=n.get(U);if(U.version>0&&$.__version!==U.version){Pe($,U,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+T)}const Me={[Wn]:s.REPEAT,[Pi]:s.CLAMP_TO_EDGE,[Ba]:s.MIRRORED_REPEAT},Ne={[en]:s.NEAREST,[wf]:s.NEAREST_MIPMAP_NEAREST,[ho]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[La]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},Ve={[c0]:s.NEVER,[m0]:s.ALWAYS,[u0]:s.LESS,[If]:s.LEQUAL,[d0]:s.EQUAL,[p0]:s.GEQUAL,[h0]:s.GREATER,[f0]:s.NOTEQUAL};function Ze(U,T){if(T.type===Hn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===un||T.magFilter===La||T.magFilter===ho||T.magFilter===Li||T.minFilter===un||T.minFilter===La||T.minFilter===ho||T.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,Me[T.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,Me[T.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,Me[T.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,Ne[T.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,Ne[T.minFilter]),T.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,Ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==ho&&T.minFilter!==Li||T.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function at(U,T){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",R));const be=T.source;let Te=f.get(be);Te===void 0&&(Te={},f.set(be,Te));const _e=re(T);if(_e!==U.__cacheKey){Te[_e]===void 0&&(Te[_e]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Te[_e].usedTimes++;const Je=Te[U.__cacheKey];Je!==void 0&&(Te[U.__cacheKey].usedTimes--,Je.usedTimes===0&&A(T)),U.__cacheKey=_e,U.__webglTexture=Te[_e].texture}return $}function we(U,T,$){let be=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(be=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(be=s.TEXTURE_3D);const Te=at(U,T),_e=T.source;t.bindTexture(be,U.__webglTexture,s.TEXTURE0+$);const Je=n.get(_e);if(_e.version!==Je.__version||Te===!0){t.activeTexture(s.TEXTURE0+$);const X=It.getPrimaries(It.workingColorSpace),ee=T.colorSpace===Ji?null:It.getPrimaries(T.colorSpace),le=T.colorSpace===Ji||X===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let he=y(T.image,!1,i.maxTextureSize);he=bt(T,he);const Ce=r.convert(T.format,T.colorSpace),Se=r.convert(T.type);let V=b(T.internalFormat,Ce,Se,T.colorSpace,T.isVideoTexture);Ze(be,T);let oe;const De=T.mipmaps,me=T.isVideoTexture!==!0,Le=Je.__version===void 0||Te===!0,H=_e.dataReady,J=F(T,he);if(T.isDepthTexture)V=_(T.format===qs,T.type),Le&&(me?t.texStorage2D(s.TEXTURE_2D,1,V,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,V,he.width,he.height,0,Ce,Se,null));else if(T.isDataTexture)if(De.length>0){me&&Le&&t.texStorage2D(s.TEXTURE_2D,J,V,De[0].width,De[0].height);for(let Q=0,fe=De.length;Q<fe;Q++)oe=De[Q],me?H&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,Ce,Se,oe.data):t.texImage2D(s.TEXTURE_2D,Q,V,oe.width,oe.height,0,Ce,Se,oe.data);T.generateMipmaps=!1}else me?(Le&&t.texStorage2D(s.TEXTURE_2D,J,V,he.width,he.height),H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,Ce,Se,he.data)):t.texImage2D(s.TEXTURE_2D,0,V,he.width,he.height,0,Ce,Se,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,J,V,De[0].width,De[0].height,he.depth);for(let Q=0,fe=De.length;Q<fe;Q++)if(oe=De[Q],T.format!==ii)if(Ce!==null)if(me){if(H)if(T.layerUpdates.size>0){const B=mh(oe.width,oe.height,T.format,T.type);for(const W of T.layerUpdates){const ye=oe.data.subarray(W*B/oe.data.BYTES_PER_ELEMENT,(W+1)*B/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,W,oe.width,oe.height,1,Ce,ye)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,he.depth,Ce,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,V,oe.width,oe.height,he.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?H&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,he.depth,Ce,Se,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,V,oe.width,oe.height,he.depth,0,Ce,Se,oe.data)}else{me&&Le&&t.texStorage2D(s.TEXTURE_2D,J,V,De[0].width,De[0].height);for(let Q=0,fe=De.length;Q<fe;Q++)oe=De[Q],T.format!==ii?Ce!==null?me?H&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,Ce,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,V,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?H&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,Ce,Se,oe.data):t.texImage2D(s.TEXTURE_2D,Q,V,oe.width,oe.height,0,Ce,Se,oe.data)}else if(T.isDataArrayTexture)if(me){if(Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,J,V,he.width,he.height,he.depth),H)if(T.layerUpdates.size>0){const Q=mh(he.width,he.height,T.format,T.type);for(const fe of T.layerUpdates){const B=he.data.subarray(fe*Q/he.data.BYTES_PER_ELEMENT,(fe+1)*Q/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,he.width,he.height,1,Ce,Se,B)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ce,Se,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,V,he.width,he.height,he.depth,0,Ce,Se,he.data);else if(T.isData3DTexture)me?(Le&&t.texStorage3D(s.TEXTURE_3D,J,V,he.width,he.height,he.depth),H&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ce,Se,he.data)):t.texImage3D(s.TEXTURE_3D,0,V,he.width,he.height,he.depth,0,Ce,Se,he.data);else if(T.isFramebufferTexture){if(Le)if(me)t.texStorage2D(s.TEXTURE_2D,J,V,he.width,he.height);else{let Q=he.width,fe=he.height;for(let B=0;B<J;B++)t.texImage2D(s.TEXTURE_2D,B,V,Q,fe,0,Ce,Se,null),Q>>=1,fe>>=1}}else if(De.length>0){if(me&&Le){const Q=We(De[0]);t.texStorage2D(s.TEXTURE_2D,J,V,Q.width,Q.height)}for(let Q=0,fe=De.length;Q<fe;Q++)oe=De[Q],me?H&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,Ce,Se,oe):t.texImage2D(s.TEXTURE_2D,Q,V,Ce,Se,oe);T.generateMipmaps=!1}else if(me){if(Le){const Q=We(he);t.texStorage2D(s.TEXTURE_2D,J,V,Q.width,Q.height)}H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,Se,he)}else t.texImage2D(s.TEXTURE_2D,0,V,Ce,Se,he);g(T)&&m(be),Je.__version=_e.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Pe(U,T,$){if(T.image.length!==6)return;const be=at(U,T),Te=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+$);const _e=n.get(Te);if(Te.version!==_e.__version||be===!0){t.activeTexture(s.TEXTURE0+$);const Je=It.getPrimaries(It.workingColorSpace),X=T.colorSpace===Ji?null:It.getPrimaries(T.colorSpace),ee=T.colorSpace===Ji||Je===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const le=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,Ce=[];for(let fe=0;fe<6;fe++)!le&&!he?Ce[fe]=y(T.image[fe],!0,i.maxCubemapSize):Ce[fe]=he?T.image[fe].image:T.image[fe],Ce[fe]=bt(T,Ce[fe]);const Se=Ce[0],V=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),De=b(T.internalFormat,V,oe,T.colorSpace),me=T.isVideoTexture!==!0,Le=_e.__version===void 0||be===!0,H=Te.dataReady;let J=F(T,Se);Ze(s.TEXTURE_CUBE_MAP,T);let Q;if(le){me&&Le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,J,De,Se.width,Se.height);for(let fe=0;fe<6;fe++){Q=Ce[fe].mipmaps;for(let B=0;B<Q.length;B++){const W=Q[B];T.format!==ii?V!==null?me?H&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,B,0,0,W.width,W.height,V,W.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,B,De,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,B,0,0,W.width,W.height,V,oe,W.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,B,De,W.width,W.height,0,V,oe,W.data)}}}else{if(Q=T.mipmaps,me&&Le){Q.length>0&&J++;const fe=We(Ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,J,De,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(he){me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ce[fe].width,Ce[fe].height,V,oe,Ce[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,De,Ce[fe].width,Ce[fe].height,0,V,oe,Ce[fe].data);for(let B=0;B<Q.length;B++){const ye=Q[B].image[fe].image;me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,B+1,0,0,ye.width,ye.height,V,oe,ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,B+1,De,ye.width,ye.height,0,V,oe,ye.data)}}else{me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,V,oe,Ce[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,De,V,oe,Ce[fe]);for(let B=0;B<Q.length;B++){const W=Q[B];me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,B+1,0,0,V,oe,W.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,B+1,De,V,oe,W.image[fe])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),_e.__version=Te.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Ae(U,T,$,be,Te,_e){const Je=r.convert($.format,$.colorSpace),X=r.convert($.type),ee=b($.internalFormat,Je,X,$.colorSpace),le=n.get(T),he=n.get($);if(he.__renderTarget=T,!le.__hasExternalTextures){const Ce=Math.max(1,T.width>>_e),Se=Math.max(1,T.height>>_e);Te===s.TEXTURE_3D||Te===s.TEXTURE_2D_ARRAY?t.texImage3D(Te,_e,ee,Ce,Se,T.depth,0,Je,X,null):t.texImage2D(Te,_e,ee,Ce,Se,0,Je,X,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),ht(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,Te,he.__webglTexture,0,lt(T)):(Te===s.TEXTURE_2D||Te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,be,Te,he.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(U,T,$){if(s.bindRenderbuffer(s.RENDERBUFFER,U),T.depthBuffer){const be=T.depthTexture,Te=be&&be.isDepthTexture?be.type:null,_e=_(T.stencilBuffer,Te),Je=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=lt(T);ht(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,X,_e,T.width,T.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,X,_e,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,_e,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Je,s.RENDERBUFFER,U)}else{const be=T.textures;for(let Te=0;Te<be.length;Te++){const _e=be[Te],Je=r.convert(_e.format,_e.colorSpace),X=r.convert(_e.type),ee=b(_e.internalFormat,Je,X,_e.colorSpace),le=lt(T);$&&ht(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,ee,T.width,T.height):ht(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qe(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const be=n.get(T.depthTexture);be.__renderTarget=T,(!be.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ve(T.depthTexture,0);const Te=be.__webglTexture,_e=lt(T);if(T.depthTexture.format===br)ht(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Te,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Te,0);else if(T.depthTexture.format===qs)ht(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Te,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Te,0);else throw new Error("Unknown depthTexture format")}function Fe(U){const T=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const be=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),be){const Te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,be.removeEventListener("dispose",Te)};be.addEventListener("dispose",Te),T.__depthDisposeCallback=Te}T.__boundDepthTexture=be}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");qe(T.__webglFramebuffer,U)}else if($){T.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[be]),T.__webglDepthbuffer[be]===void 0)T.__webglDepthbuffer[be]=s.createRenderbuffer(),Ue(T.__webglDepthbuffer[be],U,!1);else{const Te=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[be];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,_e)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ue(T.__webglDepthbuffer,U,!1);else{const be=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,Te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(U,T,$){const be=n.get(U);T!==void 0&&Ae(be.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Fe(U)}function wt(U){const T=U.texture,$=n.get(U),be=n.get(T);U.addEventListener("dispose",D);const Te=U.textures,_e=U.isWebGLCubeRenderTarget===!0,Je=Te.length>1;if(Je||(be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture()),be.__version=T.version,o.memory.textures++),_e){$.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[X]=[];for(let ee=0;ee<T.mipmaps.length;ee++)$.__webglFramebuffer[X][ee]=s.createFramebuffer()}else $.__webglFramebuffer[X]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)$.__webglFramebuffer[X]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Je)for(let X=0,ee=Te.length;X<ee;X++){const le=n.get(Te[X]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&ht(U)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let X=0;X<Te.length;X++){const ee=Te[X];$.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[X]);const le=r.convert(ee.format,ee.colorSpace),he=r.convert(ee.type),Ce=b(ee.internalFormat,le,he,ee.colorSpace,U.isXRRenderTarget===!0),Se=lt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,Ce,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,$.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue($.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,be.__webglTexture),Ze(s.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps&&T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Ae($.__webglFramebuffer[X][ee],U,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee);else Ae($.__webglFramebuffer[X],U,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(T)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let X=0,ee=Te.length;X<ee;X++){const le=Te[X],he=n.get(le);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),Ze(s.TEXTURE_2D,le),Ae($.__webglFramebuffer,U,le,s.COLOR_ATTACHMENT0+X,s.TEXTURE_2D,0),g(le)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let X=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(X=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(X,be.__webglTexture),Ze(X,T),T.mipmaps&&T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Ae($.__webglFramebuffer[ee],U,T,s.COLOR_ATTACHMENT0,X,ee);else Ae($.__webglFramebuffer,U,T,s.COLOR_ATTACHMENT0,X,0);g(T)&&m(X),t.unbindTexture()}U.depthBuffer&&Fe(U)}function ct(U){const T=U.textures;for(let $=0,be=T.length;$<be;$++){const Te=T[$];if(g(Te)){const _e=M(U),Je=n.get(Te).__webglTexture;t.bindTexture(_e,Je),m(_e),t.unbindTexture()}}}const dt=[],j=[];function Gt(U){if(U.samples>0){if(ht(U)===!1){const T=U.textures,$=U.width,be=U.height;let Te=s.COLOR_BUFFER_BIT;const _e=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Je=n.get(U),X=T.length>1;if(X)for(let ee=0;ee<T.length;ee++)t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let ee=0;ee<T.length;ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Te|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Te|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Je.__webglColorRenderbuffer[ee]);const le=n.get(T[ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,le,0)}s.blitFramebuffer(0,0,$,be,0,0,$,be,Te,s.NEAREST),l===!0&&(dt.length=0,j.length=0,dt.push(s.COLOR_ATTACHMENT0+ee),U.depthBuffer&&U.resolveDepthBuffer===!1&&(dt.push(_e),j.push(_e),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let ee=0;ee<T.length;ee++){t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,Je.__webglColorRenderbuffer[ee]);const le=n.get(T[ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.TEXTURE_2D,le,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const T=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function lt(U){return Math.min(i.maxSamples,U.samples)}function ht(U){const T=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(U){const T=o.render.frame;d.get(U)!==T&&(d.set(U,T),U.update())}function bt(U,T){const $=U.colorSpace,be=U.format,Te=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==Mn&&$!==Ji&&(It.getTransfer($)===zt?(be!==ii||Te!==is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function We(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=K,this.setTexture2D=ve,this.setTexture2DArray=ie,this.setTexture3D=Ee,this.setTextureCube=de,this.rebindTextures=tt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ht}function Uy(s,e){function t(n,i=Ji){let r;const o=It.getTransfer(i);if(n===is)return s.UNSIGNED_BYTE;if(n===au)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return s.BYTE;if(n===bf)return s.SHORT;if(n===Eo)return s.UNSIGNED_SHORT;if(n===ou)return s.INT;if(n===Ws)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===xn)return s.HALF_FLOAT;if(n===Sf)return s.ALPHA;if(n===Tf)return s.RGB;if(n===ii)return s.RGBA;if(n===Ef)return s.LUMINANCE;if(n===Af)return s.LUMINANCE_ALPHA;if(n===br)return s.DEPTH_COMPONENT;if(n===qs)return s.DEPTH_STENCIL;if(n===Uo)return s.RED;if(n===cu)return s.RED_INTEGER;if(n===Cf)return s.RG;if(n===uu)return s.RG_INTEGER;if(n===du)return s.RGBA_INTEGER;if(n===Ia||n===Da||n===Na||n===Ua)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===yc||n===wc||n===_c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Mc)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Pc||n===Lc||n===Ic||n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Bc||n===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rf||n===Hc||n===Gc||n===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Oy extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _t extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fy={type:"move"};class kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`;class zy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new tn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kt({vertexShader:ky,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hy extends js{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,v=null;const y=new zy,g=t.getContextAttributes();let m=null,M=null;const b=[],_=[],F=new Be;let R=null;const D=new Nn;D.viewport=new Dt;const G=new Nn;G.viewport=new Dt;const A=[D,G],E=new Oy;let k=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(we){let Pe=b[we];return Pe===void 0&&(Pe=new kl,b[we]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(we){let Pe=b[we];return Pe===void 0&&(Pe=new kl,b[we]=Pe),Pe.getGripSpace()},this.getHand=function(we){let Pe=b[we];return Pe===void 0&&(Pe=new kl,b[we]=Pe),Pe.getHandSpace()};function ne(we){const Pe=_.indexOf(we.inputSource);if(Pe===-1)return;const Ae=b[Pe];Ae!==void 0&&(Ae.update(we.inputSource,we.frame,c||o),Ae.dispatchEvent({type:we.type,data:we.inputSource}))}function re(){i.removeEventListener("select",ne),i.removeEventListener("selectstart",ne),i.removeEventListener("selectend",ne),i.removeEventListener("squeeze",ne),i.removeEventListener("squeezestart",ne),i.removeEventListener("squeezeend",ne),i.removeEventListener("end",re),i.removeEventListener("inputsourceschange",ve);for(let we=0;we<b.length;we++){const Pe=_[we];Pe!==null&&(_[we]=null,b[we].disconnect(Pe))}k=null,K=null,y.reset(),e.setRenderTarget(m),p=null,f=null,h=null,i=null,M=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(we){r=we,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(we){a=we,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(we){c=we},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(we){if(i=we,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",ne),i.addEventListener("selectstart",ne),i.addEventListener("selectend",ne),i.addEventListener("squeeze",ne),i.addEventListener("squeezestart",ne),i.addEventListener("squeezeend",ne),i.addEventListener("end",re),i.addEventListener("inputsourceschange",ve),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(F),i.renderState.layers===void 0){const Pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Pe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new bn(p.framebufferWidth,p.framebufferHeight,{format:ii,type:is,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Pe=null,Ae=null,Ue=null;g.depth&&(Ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=g.stencil?qs:br,Ae=g.stencil?Xs:Ws);const qe={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};h=new XRWebGLBinding(i,t),f=h.createProjectionLayer(qe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new bn(f.textureWidth,f.textureHeight,{format:ii,type:is,depthTexture:new xu(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),at.setContext(i),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ve(we){for(let Pe=0;Pe<we.removed.length;Pe++){const Ae=we.removed[Pe],Ue=_.indexOf(Ae);Ue>=0&&(_[Ue]=null,b[Ue].disconnect(Ae))}for(let Pe=0;Pe<we.added.length;Pe++){const Ae=we.added[Pe];let Ue=_.indexOf(Ae);if(Ue===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=_.length){_.push(Ae),Ue=Fe;break}else if(_[Fe]===null){_[Fe]=Ae,Ue=Fe;break}if(Ue===-1)break}const qe=b[Ue];qe&&qe.connect(Ae)}}const ie=new O,Ee=new O;function de(we,Pe,Ae){ie.setFromMatrixPosition(Pe.matrixWorld),Ee.setFromMatrixPosition(Ae.matrixWorld);const Ue=ie.distanceTo(Ee),qe=Pe.projectionMatrix.elements,Fe=Ae.projectionMatrix.elements,tt=qe[14]/(qe[10]-1),wt=qe[14]/(qe[10]+1),ct=(qe[9]+1)/qe[5],dt=(qe[9]-1)/qe[5],j=(qe[8]-1)/qe[0],Gt=(Fe[8]+1)/Fe[0],lt=tt*j,ht=tt*Gt,Ke=Ue/(-j+Gt),bt=Ke*-j;if(Pe.matrixWorld.decompose(we.position,we.quaternion,we.scale),we.translateX(bt),we.translateZ(Ke),we.matrixWorld.compose(we.position,we.quaternion,we.scale),we.matrixWorldInverse.copy(we.matrixWorld).invert(),qe[10]===-1)we.projectionMatrix.copy(Pe.projectionMatrix),we.projectionMatrixInverse.copy(Pe.projectionMatrixInverse);else{const We=tt+Ke,U=wt+Ke,T=lt-bt,$=ht+(Ue-bt),be=ct*wt/U*We,Te=dt*wt/U*We;we.projectionMatrix.makePerspective(T,$,be,Te,We,U),we.projectionMatrixInverse.copy(we.projectionMatrix).invert()}}function Me(we,Pe){Pe===null?we.matrixWorld.copy(we.matrix):we.matrixWorld.multiplyMatrices(Pe.matrixWorld,we.matrix),we.matrixWorldInverse.copy(we.matrixWorld).invert()}this.updateCamera=function(we){if(i===null)return;let Pe=we.near,Ae=we.far;y.texture!==null&&(y.depthNear>0&&(Pe=y.depthNear),y.depthFar>0&&(Ae=y.depthFar)),E.near=G.near=D.near=Pe,E.far=G.far=D.far=Ae,(k!==E.near||K!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),k=E.near,K=E.far),D.layers.mask=we.layers.mask|2,G.layers.mask=we.layers.mask|4,E.layers.mask=D.layers.mask|G.layers.mask;const Ue=we.parent,qe=E.cameras;Me(E,Ue);for(let Fe=0;Fe<qe.length;Fe++)Me(qe[Fe],Ue);qe.length===2?de(E,D,G):E.projectionMatrix.copy(D.projectionMatrix),Ne(we,E,Ue)};function Ne(we,Pe,Ae){Ae===null?we.matrix.copy(Pe.matrixWorld):(we.matrix.copy(Ae.matrixWorld),we.matrix.invert(),we.matrix.multiply(Pe.matrixWorld)),we.matrix.decompose(we.position,we.quaternion,we.scale),we.updateMatrixWorld(!0),we.projectionMatrix.copy(Pe.projectionMatrix),we.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),we.isPerspectiveCamera&&(we.fov=Dr*2*Math.atan(1/we.projectionMatrix.elements[5]),we.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(we){l=we,f!==null&&(f.fixedFoveation=we),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=we)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let Ve=null;function Ze(we,Pe){if(d=Pe.getViewerPose(c||o),v=Pe,d!==null){const Ae=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ue=!1;Ae.length!==E.cameras.length&&(E.cameras.length=0,Ue=!0);for(let Fe=0;Fe<Ae.length;Fe++){const tt=Ae[Fe];let wt=null;if(p!==null)wt=p.getViewport(tt);else{const dt=h.getViewSubImage(f,tt);wt=dt.viewport,Fe===0&&(e.setRenderTargetTextures(M,dt.colorTexture,f.ignoreDepthValues?void 0:dt.depthStencilTexture),e.setRenderTarget(M))}let ct=A[Fe];ct===void 0&&(ct=new Nn,ct.layers.enable(Fe),ct.viewport=new Dt,A[Fe]=ct),ct.matrix.fromArray(tt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(tt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(wt.x,wt.y,wt.width,wt.height),Fe===0&&(E.matrix.copy(ct.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ue===!0&&E.cameras.push(ct)}const qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")){const Fe=h.getDepthInformation(Ae[0]);Fe&&Fe.isValid&&Fe.texture&&y.init(e,Fe,i.renderState)}}for(let Ae=0;Ae<b.length;Ae++){const Ue=_[Ae],qe=b[Ae];Ue!==null&&qe!==void 0&&qe.update(Ue,Pe,c||o)}Ve&&Ve(we,Pe),Pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pe}),v=null}const at=new Gf;at.setAnimationLoop(Ze),this.setAnimationLoop=function(we){Ve=we},this.dispose=function(){}}}const Us=new Ni,Gy=new vt;function Vy(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Bf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),b=M.envMap,_=M.envMapRotation;b&&(g.envMap.value=b,Us.copy(_),Us.x*=-1,Us.y*=-1,Us.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),g.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(Us)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wy(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){const _=b.program;n.uniformBlockBinding(M,_)}function c(M,b){let _=i[M.id];_===void 0&&(v(M),_=d(M),i[M.id]=_,M.addEventListener("dispose",g));const F=b.program;n.updateUBOMapping(M,F);const R=e.render.frame;r[M.id]!==R&&(f(M),r[M.id]=R)}function d(M){const b=h();M.__bindingPointIndex=b;const _=s.createBuffer(),F=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,F,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const b=i[M.id],_=M.uniforms,F=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let R=0,D=_.length;R<D;R++){const G=Array.isArray(_[R])?_[R]:[_[R]];for(let A=0,E=G.length;A<E;A++){const k=G[A];if(p(k,R,A,F)===!0){const K=k.__offset,ne=Array.isArray(k.value)?k.value:[k.value];let re=0;for(let ve=0;ve<ne.length;ve++){const ie=ne[ve],Ee=y(ie);typeof ie=="number"||typeof ie=="boolean"?(k.__data[0]=ie,s.bufferSubData(s.UNIFORM_BUFFER,K+re,k.__data)):ie.isMatrix3?(k.__data[0]=ie.elements[0],k.__data[1]=ie.elements[1],k.__data[2]=ie.elements[2],k.__data[3]=0,k.__data[4]=ie.elements[3],k.__data[5]=ie.elements[4],k.__data[6]=ie.elements[5],k.__data[7]=0,k.__data[8]=ie.elements[6],k.__data[9]=ie.elements[7],k.__data[10]=ie.elements[8],k.__data[11]=0):(ie.toArray(k.__data,re),re+=Ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,b,_,F){const R=M.value,D=b+"_"+_;if(F[D]===void 0)return typeof R=="number"||typeof R=="boolean"?F[D]=R:F[D]=R.clone(),!0;{const G=F[D];if(typeof R=="number"||typeof R=="boolean"){if(G!==R)return F[D]=R,!0}else if(G.equals(R)===!1)return G.copy(R),!0}return!1}function v(M){const b=M.uniforms;let _=0;const F=16;for(let D=0,G=b.length;D<G;D++){const A=Array.isArray(b[D])?b[D]:[b[D]];for(let E=0,k=A.length;E<k;E++){const K=A[E],ne=Array.isArray(K.value)?K.value:[K.value];for(let re=0,ve=ne.length;re<ve;re++){const ie=ne[re],Ee=y(ie),de=_%F,Me=de%Ee.boundary,Ne=de+Me;_+=Me,Ne!==0&&F-Ne<Ee.storage&&(_+=F-Ne),K.__data=new Float32Array(Ee.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=_,_+=Ee.storage}}}const R=_%F;return R>0&&(_+=F-R),M.__size=_,M.__cache={},this}function y(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function g(M){const b=M.target;b.removeEventListener("dispose",g);const _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class Xy{constructor(e={}){const{canvas:t=I0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=new Uint32Array(4),y=new Int32Array(4);let g=null,m=null;const M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this.toneMapping=Ms,this.toneMappingExposure=1;const _=this;let F=!1,R=0,D=0,G=null,A=-1,E=null;const k=new Dt,K=new Dt;let ne=null;const re=new Qe(0);let ve=0,ie=t.width,Ee=t.height,de=1,Me=null,Ne=null;const Ve=new Dt(0,0,ie,Ee),Ze=new Dt(0,0,ie,Ee);let at=!1;const we=new gu;let Pe=!1,Ae=!1;const Ue=new vt,qe=new vt,Fe=new O,tt=new Dt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function dt(){return G===null?de:1}let j=n;function Gt(u,x){return t.getContext(u,x)}try{const u={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${su}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",W,!1),j===null){const x="webgl2";if(j=Gt(x,u),j===null)throw Gt(x)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw console.error("THREE.WebGLRenderer: "+u.message),u}let lt,ht,Ke,bt,We,U,T,$,be,Te,_e,Je,X,ee,le,he,Ce,Se,V,oe,De,me,Le,H;function J(){lt=new Jx(j),lt.init(),me=new Uy(j,lt),ht=new Xx(j,lt,e,me),Ke=new Iy(j,lt),ht.reverseDepthBuffer&&f&&Ke.buffers.depth.setReversed(!0),bt=new e1(j),We=new xy,U=new Ny(j,lt,Ke,We,ht,me,bt),T=new jx(_),$=new Zx(_),be=new ag(j),Le=new Vx(j,be),Te=new Qx(j,be,bt,Le),_e=new n1(j,Te,be,bt),V=new t1(j,ht,U),he=new qx(We),Je=new vy(_,T,$,lt,ht,Le,he),X=new Vy(_,We),ee=new wy,le=new Ey(lt),Se=new Gx(_,T,$,Ke,_e,p,l),Ce=new Py(_,_e,ht),H=new Wy(j,bt,ht,Ke),oe=new Wx(j,lt,bt),De=new $x(j,lt,bt),bt.programs=Je.programs,_.capabilities=ht,_.extensions=lt,_.properties=We,_.renderLists=ee,_.shadowMap=Ce,_.state=Ke,_.info=bt}J();const Q=new Hy(_,j);this.xr=Q,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const u=lt.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=lt.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(u){u!==void 0&&(de=u,this.setSize(ie,Ee,!1))},this.getSize=function(u){return u.set(ie,Ee)},this.setSize=function(u,x,w=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=u,Ee=x,t.width=Math.floor(u*de),t.height=Math.floor(x*de),w===!0&&(t.style.width=u+"px",t.style.height=x+"px"),this.setViewport(0,0,u,x)},this.getDrawingBufferSize=function(u){return u.set(ie*de,Ee*de).floor()},this.setDrawingBufferSize=function(u,x,w){ie=u,Ee=x,de=w,t.width=Math.floor(u*w),t.height=Math.floor(x*w),this.setViewport(0,0,u,x)},this.getCurrentViewport=function(u){return u.copy(k)},this.getViewport=function(u){return u.copy(Ve)},this.setViewport=function(u,x,w,S){u.isVector4?Ve.set(u.x,u.y,u.z,u.w):Ve.set(u,x,w,S),Ke.viewport(k.copy(Ve).multiplyScalar(de).round())},this.getScissor=function(u){return u.copy(Ze)},this.setScissor=function(u,x,w,S){u.isVector4?Ze.set(u.x,u.y,u.z,u.w):Ze.set(u,x,w,S),Ke.scissor(K.copy(Ze).multiplyScalar(de).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(u){Ke.setScissorTest(at=u)},this.setOpaqueSort=function(u){Me=u},this.setTransparentSort=function(u){Ne=u},this.getClearColor=function(u){return u.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(u=!0,x=!0,w=!0){let S=0;if(u){let C=!1;if(G!==null){const z=G.texture.format;C=z===du||z===uu||z===cu}if(C){const z=G.texture.type,q=z===is||z===Ws||z===Eo||z===Xs||z===au||z===lu,se=Se.getClearColor(),te=Se.getClearAlpha(),ue=se.r,ce=se.g,ge=se.b;q?(v[0]=ue,v[1]=ce,v[2]=ge,v[3]=te,j.clearBufferuiv(j.COLOR,0,v)):(y[0]=ue,y[1]=ce,y[2]=ge,y[3]=te,j.clearBufferiv(j.COLOR,0,y))}else S|=j.COLOR_BUFFER_BIT}x&&(S|=j.DEPTH_BUFFER_BIT),w&&(S|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(S)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",W,!1),ee.dispose(),le.dispose(),We.dispose(),T.dispose(),$.dispose(),_e.dispose(),Le.dispose(),H.dispose(),Je.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Sn),Q.removeEventListener("sessionend",si),nn.stop()};function fe(u){u.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const u=bt.autoReset,x=Ce.enabled,w=Ce.autoUpdate,S=Ce.needsUpdate,C=Ce.type;J(),bt.autoReset=u,Ce.enabled=x,Ce.autoUpdate=w,Ce.needsUpdate=S,Ce.type=C}function W(u){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function ye(u){const x=u.target;x.removeEventListener("dispose",ye),He(x)}function He(u){it(u),We.remove(u)}function it(u){const x=We.get(u).programs;x!==void 0&&(x.forEach(function(w){Je.releaseProgram(w)}),u.isShaderMaterial&&Je.releaseShaderCache(u))}this.renderBufferDirect=function(u,x,w,S,C,z){x===null&&(x=wt);const q=C.isMesh&&C.matrixWorld.determinant()<0,se=wn(u,x,w,S,C);Ke.setMaterial(S,q);let te=w.index,ue=1;if(S.wireframe===!0){if(te=Te.getWireframeAttribute(w),te===void 0)return;ue=2}const ce=w.drawRange,ge=w.attributes.position;let Ie=ce.start*ue,Oe=(ce.start+ce.count)*ue;z!==null&&(Ie=Math.max(Ie,z.start*ue),Oe=Math.min(Oe,(z.start+z.count)*ue)),te!==null?(Ie=Math.max(Ie,0),Oe=Math.min(Oe,te.count)):ge!=null&&(Ie=Math.max(Ie,0),Oe=Math.min(Oe,ge.count));const Y=Oe-Ie;if(Y<0||Y===1/0)return;Le.setup(C,S,se,w,te);let Z,pe=oe;if(te!==null&&(Z=be.get(te),pe=De,pe.setIndex(Z)),C.isMesh)S.wireframe===!0?(Ke.setLineWidth(S.wireframeLinewidth*dt()),pe.setMode(j.LINES)):pe.setMode(j.TRIANGLES);else if(C.isLine){let xe=S.linewidth;xe===void 0&&(xe=1),Ke.setLineWidth(xe*dt()),C.isLineSegments?pe.setMode(j.LINES):C.isLineLoop?pe.setMode(j.LINE_LOOP):pe.setMode(j.LINE_STRIP)}else C.isPoints?pe.setMode(j.POINTS):C.isSprite&&pe.setMode(j.TRIANGLES);if(C.isBatchedMesh)if(C._multiDrawInstances!==null)pe.renderMultiDrawInstances(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount,C._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))pe.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{const xe=C._multiDrawStarts,rt=C._multiDrawCounts,$e=C._multiDrawCount,Wt=te?be.get(te).bytesPerElement:1,Rt=We.get(S).currentProgram.getUniforms();for(let pt=0;pt<$e;pt++)Rt.setValue(j,"_gl_DrawID",pt),pe.render(xe[pt]/Wt,rt[pt])}else if(C.isInstancedMesh)pe.renderInstances(Ie,Y,C.count);else if(w.isInstancedBufferGeometry){const xe=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,rt=Math.min(w.instanceCount,xe);pe.renderInstances(Ie,Y,rt)}else pe.render(Ie,Y)};function st(u,x,w){u.transparent===!0&&u.side===vn&&u.forceSinglePass===!1?(u.side=yn,u.needsUpdate=!0,jn(u,x,w),u.side=Di,u.needsUpdate=!0,jn(u,x,w),u.side=vn):jn(u,x,w)}this.compile=function(u,x,w=null){w===null&&(w=u),m=le.get(w),m.init(x),b.push(m),w.traverseVisible(function(C){C.isLight&&C.layers.test(x.layers)&&(m.pushLight(C),C.castShadow&&m.pushShadow(C))}),u!==w&&u.traverseVisible(function(C){C.isLight&&C.layers.test(x.layers)&&(m.pushLight(C),C.castShadow&&m.pushShadow(C))}),m.setupLights();const S=new Set;return u.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;const z=C.material;if(z)if(Array.isArray(z))for(let q=0;q<z.length;q++){const se=z[q];st(se,w,C),S.add(se)}else st(z,w,C),S.add(z)}),b.pop(),m=null,S},this.compileAsync=function(u,x,w=null){const S=this.compile(u,x,w);return new Promise(C=>{function z(){if(S.forEach(function(q){We.get(q).currentProgram.isReady()&&S.delete(q)}),S.size===0){C(u);return}setTimeout(z,10)}lt.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let Bt=null;function Qt(u){Bt&&Bt(u)}function Sn(){nn.stop()}function si(){nn.start()}const nn=new Gf;nn.setAnimationLoop(Qt),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(u){Bt=u,Q.setAnimationLoop(u),u===null?nn.stop():nn.start()},Q.addEventListener("sessionstart",Sn),Q.addEventListener("sessionend",si),this.render=function(u,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(x),x=Q.getCamera()),u.isScene===!0&&u.onBeforeRender(_,u,x,G),m=le.get(u,b.length),m.init(x),b.push(m),qe.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),we.setFromProjectionMatrix(qe),Ae=this.localClippingEnabled,Pe=he.init(this.clippingPlanes,Ae),g=ee.get(u,M.length),g.init(),M.push(g),Q.enabled===!0&&Q.isPresenting===!0){const z=_.xr.getDepthSensingMesh();z!==null&&On(z,x,-1/0,_.sortObjects)}On(u,x,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Me,Ne),ct=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ct&&Se.addToRenderList(g,u),this.info.render.frame++,Pe===!0&&he.beginShadows();const w=m.state.shadowsArray;Ce.render(w,u,x),Pe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const S=g.opaque,C=g.transmissive;if(m.setupLights(),x.isArrayCamera){const z=x.cameras;if(C.length>0)for(let q=0,se=z.length;q<se;q++){const te=z[q];Zt(S,C,u,te)}ct&&Se.render(u);for(let q=0,se=z.length;q<se;q++){const te=z[q];cn(g,u,te,te.viewport)}}else C.length>0&&Zt(S,C,u,x),ct&&Se.render(u),cn(g,u,x);G!==null&&(U.updateMultisampleRenderTarget(G),U.updateRenderTargetMipmap(G)),u.isScene===!0&&u.onAfterRender(_,u,x),Le.resetDefaultState(),A=-1,E=null,b.pop(),b.length>0?(m=b[b.length-1],Pe===!0&&he.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function On(u,x,w,S){if(u.visible===!1)return;if(u.layers.test(x.layers)){if(u.isGroup)w=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(x);else if(u.isLight)m.pushLight(u),u.castShadow&&m.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||we.intersectsSprite(u)){S&&tt.setFromMatrixPosition(u.matrixWorld).applyMatrix4(qe);const q=_e.update(u),se=u.material;se.visible&&g.push(u,q,se,w,tt.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||we.intersectsObject(u))){const q=_e.update(u),se=u.material;if(S&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),tt.copy(u.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),tt.copy(q.boundingSphere.center)),tt.applyMatrix4(u.matrixWorld).applyMatrix4(qe)),Array.isArray(se)){const te=q.groups;for(let ue=0,ce=te.length;ue<ce;ue++){const ge=te[ue],Ie=se[ge.materialIndex];Ie&&Ie.visible&&g.push(u,q,Ie,w,tt.z,ge)}}else se.visible&&g.push(u,q,se,w,tt.z,null)}}const z=u.children;for(let q=0,se=z.length;q<se;q++)On(z[q],x,w,S)}function cn(u,x,w,S){const C=u.opaque,z=u.transmissive,q=u.transparent;m.setupLightsView(w),Pe===!0&&he.setGlobalState(_.clippingPlanes,w),S&&Ke.viewport(k.copy(S)),C.length>0&&Tn(C,x,w),z.length>0&&Tn(z,x,w),q.length>0&&Tn(q,x,w),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Zt(u,x,w,S){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[S.id]===void 0&&(m.state.transmissionRenderTarget[S.id]=new bn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?xn:is,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));const z=m.state.transmissionRenderTarget[S.id],q=S.viewport||k;z.setSize(q.z,q.w);const se=_.getRenderTarget();_.setRenderTarget(z),_.getClearColor(re),ve=_.getClearAlpha(),ve<1&&_.setClearColor(16777215,.5),_.clear(),ct&&Se.render(w);const te=_.toneMapping;_.toneMapping=Ms;const ue=S.viewport;if(S.viewport!==void 0&&(S.viewport=void 0),m.setupLightsView(S),Pe===!0&&he.setGlobalState(_.clippingPlanes,S),Tn(u,w,S),U.updateMultisampleRenderTarget(z),U.updateRenderTargetMipmap(z),lt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ge=0,Ie=x.length;ge<Ie;ge++){const Oe=x[ge],Y=Oe.object,Z=Oe.geometry,pe=Oe.material,xe=Oe.group;if(pe.side===vn&&Y.layers.test(S.layers)){const rt=pe.side;pe.side=yn,pe.needsUpdate=!0,ri(Y,w,S,Z,pe,xe),pe.side=rt,pe.needsUpdate=!0,ce=!0}}ce===!0&&(U.updateMultisampleRenderTarget(z),U.updateRenderTargetMipmap(z))}_.setRenderTarget(se),_.setClearColor(re,ve),ue!==void 0&&(S.viewport=ue),_.toneMapping=te}function Tn(u,x,w){const S=x.isScene===!0?x.overrideMaterial:null;for(let C=0,z=u.length;C<z;C++){const q=u[C],se=q.object,te=q.geometry,ue=S===null?q.material:S,ce=q.group;se.layers.test(w.layers)&&ri(se,x,w,te,ue,ce)}}function ri(u,x,w,S,C,z){u.onBeforeRender(_,x,w,S,C,z),u.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),C.onBeforeRender(_,x,w,S,u,z),C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=yn,C.needsUpdate=!0,_.renderBufferDirect(w,x,S,C,u,z),C.side=Di,C.needsUpdate=!0,_.renderBufferDirect(w,x,S,C,u,z),C.side=vn):_.renderBufferDirect(w,x,S,C,u,z),u.onAfterRender(_,x,w,S,C,z)}function jn(u,x,w){x.isScene!==!0&&(x=wt);const S=We.get(u),C=m.state.lights,z=m.state.shadowsArray,q=C.state.version,se=Je.getParameters(u,C.state,z,x,w),te=Je.getProgramCacheKey(se);let ue=S.programs;S.environment=u.isMeshStandardMaterial?x.environment:null,S.fog=x.fog,S.envMap=(u.isMeshStandardMaterial?$:T).get(u.envMap||S.environment),S.envMapRotation=S.environment!==null&&u.envMap===null?x.environmentRotation:u.envMapRotation,ue===void 0&&(u.addEventListener("dispose",ye),ue=new Map,S.programs=ue);let ce=ue.get(te);if(ce!==void 0){if(S.currentProgram===ce&&S.lightsStateVersion===q)return Kn(u,se),ce}else se.uniforms=Je.getUniforms(u),u.onBeforeCompile(se,_),ce=Je.acquireProgram(se,te),ue.set(te,ce),S.uniforms=se.uniforms;const ge=S.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(ge.clippingPlanes=he.uniform),Kn(u,se),S.needsLights=En(u),S.lightsStateVersion=q,S.needsLights&&(ge.ambientLightColor.value=C.state.ambient,ge.lightProbe.value=C.state.probe,ge.directionalLights.value=C.state.directional,ge.directionalLightShadows.value=C.state.directionalShadow,ge.spotLights.value=C.state.spot,ge.spotLightShadows.value=C.state.spotShadow,ge.rectAreaLights.value=C.state.rectArea,ge.ltc_1.value=C.state.rectAreaLTC1,ge.ltc_2.value=C.state.rectAreaLTC2,ge.pointLights.value=C.state.point,ge.pointLightShadows.value=C.state.pointShadow,ge.hemisphereLights.value=C.state.hemi,ge.directionalShadowMap.value=C.state.directionalShadowMap,ge.directionalShadowMatrix.value=C.state.directionalShadowMatrix,ge.spotShadowMap.value=C.state.spotShadowMap,ge.spotLightMatrix.value=C.state.spotLightMatrix,ge.spotLightMap.value=C.state.spotLightMap,ge.pointShadowMap.value=C.state.pointShadowMap,ge.pointShadowMatrix.value=C.state.pointShadowMatrix),S.currentProgram=ce,S.uniformsList=null,ce}function Yn(u){if(u.uniformsList===null){const x=u.currentProgram.getUniforms();u.uniformsList=Fa.seqWithValue(x.seq,u.uniforms)}return u.uniformsList}function Kn(u,x){const w=We.get(u);w.outputColorSpace=x.outputColorSpace,w.batching=x.batching,w.batchingColor=x.batchingColor,w.instancing=x.instancing,w.instancingColor=x.instancingColor,w.instancingMorph=x.instancingMorph,w.skinning=x.skinning,w.morphTargets=x.morphTargets,w.morphNormals=x.morphNormals,w.morphColors=x.morphColors,w.morphTargetsCount=x.morphTargetsCount,w.numClippingPlanes=x.numClippingPlanes,w.numIntersection=x.numClipIntersection,w.vertexAlphas=x.vertexAlphas,w.vertexTangents=x.vertexTangents,w.toneMapping=x.toneMapping}function wn(u,x,w,S,C){x.isScene!==!0&&(x=wt),U.resetTextureUnits();const z=x.fog,q=S.isMeshStandardMaterial?x.environment:null,se=G===null?_.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Mn,te=(S.isMeshStandardMaterial?$:T).get(S.envMap||q),ue=S.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,ce=!!w.attributes.tangent&&(!!S.normalMap||S.anisotropy>0),ge=!!w.morphAttributes.position,Ie=!!w.morphAttributes.normal,Oe=!!w.morphAttributes.color;let Y=Ms;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Y=_.toneMapping);const Z=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,pe=Z!==void 0?Z.length:0,xe=We.get(S),rt=m.state.lights;if(Pe===!0&&(Ae===!0||u!==E)){const Mt=u===E&&S.id===A;he.setState(S,u,Mt)}let $e=!1;S.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==rt.state.version||xe.outputColorSpace!==se||C.isBatchedMesh&&xe.batching===!1||!C.isBatchedMesh&&xe.batching===!0||C.isBatchedMesh&&xe.batchingColor===!0&&C.colorTexture===null||C.isBatchedMesh&&xe.batchingColor===!1&&C.colorTexture!==null||C.isInstancedMesh&&xe.instancing===!1||!C.isInstancedMesh&&xe.instancing===!0||C.isSkinnedMesh&&xe.skinning===!1||!C.isSkinnedMesh&&xe.skinning===!0||C.isInstancedMesh&&xe.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&xe.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&xe.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&xe.instancingMorph===!1&&C.morphTexture!==null||xe.envMap!==te||S.fog===!0&&xe.fog!==z||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==he.numPlanes||xe.numIntersection!==he.numIntersection)||xe.vertexAlphas!==ue||xe.vertexTangents!==ce||xe.morphTargets!==ge||xe.morphNormals!==Ie||xe.morphColors!==Oe||xe.toneMapping!==Y||xe.morphTargetsCount!==pe)&&($e=!0):($e=!0,xe.__version=S.version);let Wt=xe.currentProgram;$e===!0&&(Wt=jn(S,x,C));let Rt=!1,pt=!1,Vt=!1;const yt=Wt.getUniforms(),Ut=xe.uniforms;if(Ke.useProgram(Wt.program)&&(Rt=!0,pt=!0,Vt=!0),S.id!==A&&(A=S.id,pt=!0),Rt||E!==u){Ke.buffers.depth.getReversed()?(Ue.copy(u.projectionMatrix),N0(Ue),U0(Ue),yt.setValue(j,"projectionMatrix",Ue)):yt.setValue(j,"projectionMatrix",u.projectionMatrix),yt.setValue(j,"viewMatrix",u.matrixWorldInverse);const sn=yt.map.cameraPosition;sn!==void 0&&sn.setValue(j,Fe.setFromMatrixPosition(u.matrixWorld)),ht.logarithmicDepthBuffer&&yt.setValue(j,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(S.isMeshPhongMaterial||S.isMeshToonMaterial||S.isMeshLambertMaterial||S.isMeshBasicMaterial||S.isMeshStandardMaterial||S.isShaderMaterial)&&yt.setValue(j,"isOrthographic",u.isOrthographicCamera===!0),E!==u&&(E=u,pt=!0,Vt=!0)}if(C.isSkinnedMesh){yt.setOptional(j,C,"bindMatrix"),yt.setOptional(j,C,"bindMatrixInverse");const Mt=C.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),yt.setValue(j,"boneTexture",Mt.boneTexture,U))}C.isBatchedMesh&&(yt.setOptional(j,C,"batchingTexture"),yt.setValue(j,"batchingTexture",C._matricesTexture,U),yt.setOptional(j,C,"batchingIdTexture"),yt.setValue(j,"batchingIdTexture",C._indirectTexture,U),yt.setOptional(j,C,"batchingColorTexture"),C._colorsTexture!==null&&yt.setValue(j,"batchingColorTexture",C._colorsTexture,U));const Ct=w.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&V.update(C,w,Wt),(pt||xe.receiveShadow!==C.receiveShadow)&&(xe.receiveShadow=C.receiveShadow,yt.setValue(j,"receiveShadow",C.receiveShadow)),S.isMeshGouraudMaterial&&S.envMap!==null&&(Ut.envMap.value=te,Ut.flipEnvMap.value=te.isCubeTexture&&te.isRenderTargetTexture===!1?-1:1),S.isMeshStandardMaterial&&S.envMap===null&&x.environment!==null&&(Ut.envMapIntensity.value=x.environmentIntensity),pt&&(yt.setValue(j,"toneMappingExposure",_.toneMappingExposure),xe.needsLights&&$t(Ut,Vt),z&&S.fog===!0&&X.refreshFogUniforms(Ut,z),X.refreshMaterialUniforms(Ut,S,de,Ee,m.state.transmissionRenderTarget[u.id]),Fa.upload(j,Yn(xe),Ut,U)),S.isShaderMaterial&&S.uniformsNeedUpdate===!0&&(Fa.upload(j,Yn(xe),Ut,U),S.uniformsNeedUpdate=!1),S.isSpriteMaterial&&yt.setValue(j,"center",C.center),yt.setValue(j,"modelViewMatrix",C.modelViewMatrix),yt.setValue(j,"normalMatrix",C.normalMatrix),yt.setValue(j,"modelMatrix",C.matrixWorld),S.isShaderMaterial||S.isRawShaderMaterial){const Mt=S.uniformsGroups;for(let sn=0,An=Mt.length;sn<An;sn++){const Xn=Mt[sn];H.update(Xn,Wt),H.bind(Xn,Wt)}}return Wt}function $t(u,x){u.ambientLightColor.needsUpdate=x,u.lightProbe.needsUpdate=x,u.directionalLights.needsUpdate=x,u.directionalLightShadows.needsUpdate=x,u.pointLights.needsUpdate=x,u.pointLightShadows.needsUpdate=x,u.spotLights.needsUpdate=x,u.spotLightShadows.needsUpdate=x,u.rectAreaLights.needsUpdate=x,u.hemisphereLights.needsUpdate=x}function En(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(u,x,w){We.get(u.texture).__webglTexture=x,We.get(u.depthTexture).__webglTexture=w;const S=We.get(u);S.__hasExternalTextures=!0,S.__autoAllocateDepthBuffer=w===void 0,S.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),S.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(u,x){const w=We.get(u);w.__webglFramebuffer=x,w.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(u,x=0,w=0){G=u,R=x,D=w;let S=!0,C=null,z=!1,q=!1;if(u){const te=We.get(u);if(te.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(j.FRAMEBUFFER,null),S=!1;else if(te.__webglFramebuffer===void 0)U.setupRenderTarget(u);else if(te.__hasExternalTextures)U.rebindTextures(u,We.get(u.texture).__webglTexture,We.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const ge=u.depthTexture;if(te.__boundDepthTexture!==ge){if(ge!==null&&We.has(ge)&&(u.width!==ge.image.width||u.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(u)}}const ue=u.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(q=!0);const ce=We.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(ce[x])?C=ce[x][w]:C=ce[x],z=!0):u.samples>0&&U.useMultisampledRTT(u)===!1?C=We.get(u).__webglMultisampledFramebuffer:Array.isArray(ce)?C=ce[w]:C=ce,k.copy(u.viewport),K.copy(u.scissor),ne=u.scissorTest}else k.copy(Ve).multiplyScalar(de).floor(),K.copy(Ze).multiplyScalar(de).floor(),ne=at;if(Ke.bindFramebuffer(j.FRAMEBUFFER,C)&&S&&Ke.drawBuffers(u,C),Ke.viewport(k),Ke.scissor(K),Ke.setScissorTest(ne),z){const te=We.get(u.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+x,te.__webglTexture,w)}else if(q){const te=We.get(u.texture),ue=x||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,te.__webglTexture,w||0,ue)}A=-1},this.readRenderTargetPixels=function(u,x,w,S,C,z,q){if(!(u&&u.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=We.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&q!==void 0&&(se=se[q]),se){Ke.bindFramebuffer(j.FRAMEBUFFER,se);try{const te=u.texture,ue=te.format,ce=te.type;if(!ht.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}x>=0&&x<=u.width-S&&w>=0&&w<=u.height-C&&j.readPixels(x,w,S,C,me.convert(ue),me.convert(ce),z)}finally{const te=G!==null?We.get(G).__webglFramebuffer:null;Ke.bindFramebuffer(j.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(u,x,w,S,C,z,q){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=We.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&q!==void 0&&(se=se[q]),se){const te=u.texture,ue=te.format,ce=te.type;if(!ht.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(x>=0&&x<=u.width-S&&w>=0&&w<=u.height-C){Ke.bindFramebuffer(j.FRAMEBUFFER,se);const ge=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,ge),j.bufferData(j.PIXEL_PACK_BUFFER,z.byteLength,j.STREAM_READ),j.readPixels(x,w,S,C,me.convert(ue),me.convert(ce),0);const Ie=G!==null?We.get(G).__webglFramebuffer:null;Ke.bindFramebuffer(j.FRAMEBUFFER,Ie);const Oe=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await D0(j,Oe,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,ge),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,z),j.deleteBuffer(ge),j.deleteSync(Oe),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(u,x=null,w=0){u.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),x=arguments[0]||null,u=arguments[1]);const S=Math.pow(2,-w),C=Math.floor(u.image.width*S),z=Math.floor(u.image.height*S),q=x!==null?x.x:0,se=x!==null?x.y:0;U.setTexture2D(u,0),j.copyTexSubImage2D(j.TEXTURE_2D,w,0,0,q,se,C,z),Ke.unbindTexture()},this.copyTextureToTexture=function(u,x,w=null,S=null,C=0){u.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),S=arguments[0]||null,u=arguments[1],x=arguments[2],C=arguments[3]||0,w=null);let z,q,se,te,ue,ce,ge,Ie,Oe;const Y=u.isCompressedTexture?u.mipmaps[C]:u.image;w!==null?(z=w.max.x-w.min.x,q=w.max.y-w.min.y,se=w.isBox3?w.max.z-w.min.z:1,te=w.min.x,ue=w.min.y,ce=w.isBox3?w.min.z:0):(z=Y.width,q=Y.height,se=Y.depth||1,te=0,ue=0,ce=0),S!==null?(ge=S.x,Ie=S.y,Oe=S.z):(ge=0,Ie=0,Oe=0);const Z=me.convert(x.format),pe=me.convert(x.type);let xe;x.isData3DTexture?(U.setTexture3D(x,0),xe=j.TEXTURE_3D):x.isDataArrayTexture||x.isCompressedArrayTexture?(U.setTexture2DArray(x,0),xe=j.TEXTURE_2D_ARRAY):(U.setTexture2D(x,0),xe=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,x.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,x.unpackAlignment);const rt=j.getParameter(j.UNPACK_ROW_LENGTH),$e=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Wt=j.getParameter(j.UNPACK_SKIP_PIXELS),Rt=j.getParameter(j.UNPACK_SKIP_ROWS),pt=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Y.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Y.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,te),j.pixelStorei(j.UNPACK_SKIP_ROWS,ue),j.pixelStorei(j.UNPACK_SKIP_IMAGES,ce);const Vt=u.isDataArrayTexture||u.isData3DTexture,yt=x.isDataArrayTexture||x.isData3DTexture;if(u.isRenderTargetTexture||u.isDepthTexture){const Ut=We.get(u),Ct=We.get(x),Mt=We.get(Ut.__renderTarget),sn=We.get(Ct.__renderTarget);Ke.bindFramebuffer(j.READ_FRAMEBUFFER,Mt.__webglFramebuffer),Ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let An=0;An<se;An++)Vt&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,We.get(u).__webglTexture,C,ce+An),u.isDepthTexture?(yt&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,We.get(x).__webglTexture,C,Oe+An),j.blitFramebuffer(te,ue,z,q,ge,Ie,z,q,j.DEPTH_BUFFER_BIT,j.NEAREST)):yt?j.copyTexSubImage3D(xe,C,ge,Ie,Oe+An,te,ue,z,q):j.copyTexSubImage2D(xe,C,ge,Ie,Oe+An,te,ue,z,q);Ke.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else yt?u.isDataTexture||u.isData3DTexture?j.texSubImage3D(xe,C,ge,Ie,Oe,z,q,se,Z,pe,Y.data):x.isCompressedArrayTexture?j.compressedTexSubImage3D(xe,C,ge,Ie,Oe,z,q,se,Z,Y.data):j.texSubImage3D(xe,C,ge,Ie,Oe,z,q,se,Z,pe,Y):u.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,C,ge,Ie,z,q,Z,pe,Y.data):u.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,C,ge,Ie,Y.width,Y.height,Z,Y.data):j.texSubImage2D(j.TEXTURE_2D,C,ge,Ie,z,q,Z,pe,Y);j.pixelStorei(j.UNPACK_ROW_LENGTH,rt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,$e),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Wt),j.pixelStorei(j.UNPACK_SKIP_ROWS,Rt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,pt),C===0&&x.generateMipmaps&&j.generateMipmap(xe),Ke.unbindTexture()},this.copyTextureToTexture3D=function(u,x,w=null,S=null,C=0){return u.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),w=arguments[0]||null,S=arguments[1]||null,u=arguments[2],x=arguments[3],C=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(u,x,w,S,C)},this.initRenderTarget=function(u){We.get(u).__webglFramebuffer===void 0&&U.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?U.setTextureCube(u,0):u.isData3DTexture?U.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?U.setTexture2DArray(u,0):U.setTexture2D(u,0),Ke.unbindTexture()},this.resetState=function(){R=0,D=0,G=null,Ke.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}class yu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new yu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yf{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new Yf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qy extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Kf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fn=new O;class Po{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Po(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ti extends mi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let dr;const eo=new O,hr=new O,fr=new O,pr=new Be,to=new Be,Zf=new vt,ua=new O,no=new O,da=new O,gh=new Be,Bl=new Be,vh=new Be;class ui extends jt{constructor(e=new ti){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kf(t,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Po(n,3,0,!1)),dr.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=dr,this.material=e,this.center=new Be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),Zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-fr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;ha(ua.set(-.5,-.5,0),fr,o,hr,i,r),ha(no.set(.5,-.5,0),fr,o,hr,i,r),ha(da.set(.5,.5,0),fr,o,hr,i,r),gh.set(0,0),Bl.set(1,0),vh.set(1,1);let a=e.ray.intersectTriangle(ua,no,da,!1,eo);if(a===null&&(ha(no.set(-.5,.5,0),fr,o,hr,i,r),Bl.set(0,1),a=e.ray.intersectTriangle(ua,da,no,!1,eo),a===null))return;const l=e.ray.origin.distanceTo(eo);l<e.near||l>e.far||t.push({distance:l,point:eo.clone(),uv:ni.getInterpolation(eo,ua,no,da,gh,Bl,vh,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ha(s,e,t,n,i,r){pr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(to.x=r*pr.x-i*pr.y,to.y=i*pr.x+r*pr.y):to.copy(pr),s.copy(e),s.x+=to.x,s.y+=to.y,s.applyMatrix4(Zf)}const xh=new O,yh=new Dt,wh=new Dt,jy=new O,_h=new vt,fa=new O,zl=new Ui,bh=new vt,Hl=new Oo;class Yy extends N{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_d,this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingSphere.expandByPoint(fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(i),e.ray.intersectsSphere(zl)!==!1&&(bh.copy(i).invert(),Hl.copy(e.ray).applyMatrix4(bh),!(this.boundingBox!==null&&Hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_d?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;yh.fromBufferAttribute(i.attributes.skinIndex,e),wh.fromBufferAttribute(i.attributes.skinWeight,e),xh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=wh.getComponent(r);if(o!==0){const a=yh.getComponent(r);_h.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(jy.copy(xh).applyMatrix4(_h),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Jf extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qa extends tn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=en,d=en,h,f){super(null,o,a,l,c,d,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mh=new vt,Ky=new vt;class wu{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new vt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Ky;Mh.multiplyMatrices(a,t[r]),Mh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new wu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Qa(t,e,e,ii,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Jf),this.bones.push(o),this.boneInverses.push(new vt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class jc extends ln{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mr=new vt,Sh=new vt,pa=[],Th=new Un,Zy=new vt,io=new N,so=new Ui;class Jy extends N{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Th.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Th)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),so.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,mr),Sh.multiplyMatrices(n,mr),io.matrixWorld=Sh,io.raycast(e,pa);for(let o=0,a=pa.length;o<a;o++){const l=pa[o];l.instanceId=r,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qa(new Float32Array(i*this.count),i,this.count,Uo,Hn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ur extends mi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Va=new O,Wa=new O,Eh=new vt,ro=new Oo,ma=new Ui,Gl=new O,Ah=new O;class Lo extends jt{constructor(e=new Nt,t=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Va.fromBufferAttribute(t,i-1),Wa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Va.distanceTo(Wa);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;Eh.copy(i).invert(),ro.copy(e.ray).applyMatrix4(Eh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let y=p,g=v-1;y<g;y+=c){const m=d.getX(y),M=d.getX(y+1),b=ga(this,e,ro,l,m,M);b&&t.push(b)}if(this.isLineLoop){const y=d.getX(v-1),g=d.getX(p),m=ga(this,e,ro,l,y,g);m&&t.push(m)}}else{const p=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let y=p,g=v-1;y<g;y+=c){const m=ga(this,e,ro,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){const y=ga(this,e,ro,l,v-1,p);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ga(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Va.fromBufferAttribute(o,i),Wa.fromBufferAttribute(o,r),t.distanceSqToSegment(Va,Wa,Gl,Ah)>n)return;Gl.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Gl);if(!(l<e.near||l>e.far))return{distance:l,point:Ah.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Ch=new O,Rh=new O;class _u extends Lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ch.fromBufferAttribute(t,i),Rh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ch.distanceTo(Rh);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qy extends Lo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Hs extends mi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ph=new vt,Yc=new Oo,va=new Ui,xa=new O;class Tr extends jt{constructor(e=new Nt,t=new Hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Ph.copy(i).invert(),Yc.copy(e.ray).applyMatrix4(Ph);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=f,y=p;v<y;v++){const g=c.getX(v);xa.fromBufferAttribute(h,g),Lh(xa,g,l,i,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,y=p;v<y;v++)xa.fromBufferAttribute(h,v),Lh(xa,v,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lh(s,e,t,n,i,r,o){const a=Yc.distanceSqToPoint(s);if(a<t){const l=new O;Yc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ft extends tn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const d=n[i],f=n[i+1]-d,p=(o-d)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Be:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new O,i=[],r=[],o=[],a=new O,l=new vt;for(let p=0;p<=e;p++){const v=p/e;i[p]=this.getTangentAt(v,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(on(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(on(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(i[v],p*v)),o[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class bu extends Oi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Be){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*h+this.aX,c=f*h+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $y extends bu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let f=(o-r)/c-(a-r)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+h)+(l-a)/h;f*=d,p*=d,i(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ya=new O,Vl=new Mu,Wl=new Mu,Xl=new Mu;class Xa extends Oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=i[(a-1)%r]:(ya.subVectors(i[0],i[1]).add(i[0]),c=ya);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?d=i[(a+2)%r]:(ya.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=ya),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),Vl.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,v,y,g),Wl.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,v,y,g),Xl.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,v,y,g)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),Wl.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),Xl.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return n.set(Vl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ih(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function ew(s,e){const t=1-s;return t*t*e}function tw(s,e){return 2*(1-s)*s*e}function nw(s,e){return s*s*e}function yo(s,e,t,n){return ew(s,e)+tw(s,t)+nw(s,n)}function iw(s,e){const t=1-s;return t*t*t*e}function sw(s,e){const t=1-s;return 3*t*t*s*e}function rw(s,e){return 3*(1-s)*s*s*e}function ow(s,e){return s*s*s*e}function wo(s,e,t,n,i){return iw(s,e)+sw(s,t)+rw(s,n)+ow(s,i)}class Qf extends Oi{constructor(e=new Be,t=new Be,n=new Be,i=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Be){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,i.x,r.x,o.x,a.x),wo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class aw extends Oi{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,i.x,r.x,o.x,a.x),wo(e,i.y,r.y,o.y,a.y),wo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $f extends Oi{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lw extends Oi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ep extends Oi{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(yo(e,i.x,r.x,o.x),yo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tp extends Oi{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(yo(e,i.x,r.x,o.x),yo(e,i.y,r.y,o.y),yo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class np extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],d=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Ih(a,l.x,c.x,d.x,h.x),Ih(a,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Be().fromArray(i))}return this}}var Kc=Object.freeze({__proto__:null,ArcCurve:$y,CatmullRomCurve3:Xa,CubicBezierCurve:Qf,CubicBezierCurve3:aw,EllipseCurve:bu,LineCurve:$f,LineCurve3:lw,QuadraticBezierCurve:ep,QuadraticBezierCurve3:tp,SplineCurve:np});class cw extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Kc[i.type]().fromJSON(i))}return this}}class uw extends cw{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new $f(this.currentPoint.clone(),new Be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new ep(this.currentPoint.clone(),new Be(e,t),new Be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Qf(this.currentPoint.clone(),new Be(e,t),new Be(n,i),new Be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new np(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new bu(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Su extends Nt{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=on(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/t,h=new O,f=new Be,p=new O,v=new O,y=new O;let g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(v)}for(let M=0;M<=t;M++){const b=n+M*d*i,_=Math.sin(b),F=Math.cos(b);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*_,h.y=e[R].y,h.z=e[R].x*F,o.push(h.x,h.y,h.z),f.x=M/t,f.y=R/(e.length-1),a.push(f.x,f.y);const D=l[3*R+0]*_,G=l[3*R+1],A=l[3*R+0]*F;c.push(D,G,A)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){const _=b+M*e.length,F=_,R=_+e.length,D=_+e.length+1,G=_+1;r.push(F,R,G),r.push(D,G,R)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.setAttribute("normal",new At(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Su(e.points,e.segments,e.phiStart,e.phiLength)}}class $a extends Su{constructor(e=1,t=1,n=4,i=8){const r=new uw;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new $a(e.radius,e.length,e.capSegments,e.radialSegments)}}class Or extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new O,d=new Be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=n+h/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[f]/e+1)/2,d.y=(o[f+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(a,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ye extends Nt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],f=[],p=[];let v=0;const y=[],g=n/2;let m=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(p,2));function M(){const _=new O,F=new O;let R=0;const D=(t-e)/n;for(let G=0;G<=r;G++){const A=[],E=G/r,k=E*(t-e)+e;for(let K=0;K<=i;K++){const ne=K/i,re=ne*l+a,ve=Math.sin(re),ie=Math.cos(re);F.x=k*ve,F.y=-E*n+g,F.z=k*ie,h.push(F.x,F.y,F.z),_.set(ve,D,ie).normalize(),f.push(_.x,_.y,_.z),p.push(ne,1-E),A.push(v++)}y.push(A)}for(let G=0;G<i;G++)for(let A=0;A<r;A++){const E=y[A][G],k=y[A+1][G],K=y[A+1][G+1],ne=y[A][G+1];(e>0||A!==0)&&(d.push(E,k,ne),R+=3),(t>0||A!==r-1)&&(d.push(k,K,ne),R+=3)}c.addGroup(m,R,0),m+=R}function b(_){const F=v,R=new Be,D=new O;let G=0;const A=_===!0?e:t,E=_===!0?1:-1;for(let K=1;K<=i;K++)h.push(0,g*E,0),f.push(0,E,0),p.push(.5,.5),v++;const k=v;for(let K=0;K<=i;K++){const re=K/i*l+a,ve=Math.cos(re),ie=Math.sin(re);D.x=A*ie,D.y=g*E,D.z=A*ve,h.push(D.x,D.y,D.z),f.push(0,E,0),R.x=ve*.5+.5,R.y=ie*.5*E+.5,p.push(R.x,R.y),v++}for(let K=0;K<i;K++){const ne=F+K,re=k+K;_===!0?d.push(re,re+1,ne):d.push(re+1,re,ne),G+=3}c.addGroup(m,G,_===!0?1:2),m+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _s extends Ye{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new _s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const wa=new O,_a=new O,ql=new O,ba=new ni;class dw extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(Mr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),f={},p=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:y,b:g,c:m}=ba;if(y.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),ba.getNormal(ql),h[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){const b=(M+1)%3,_=h[M],F=h[b],R=ba[d[M]],D=ba[d[b]],G=`${_}_${F}`,A=`${F}_${_}`;A in f&&f[A]?(ql.dot(f[A].normal)<=r&&(p.push(R.x,R.y,R.z),p.push(D.x,D.y,D.z)),f[A]=null):G in f||(f[G]={index0:c[M],index1:c[b],normal:ql.clone()})}}for(const v in f)if(f[v]){const{index0:y,index1:g}=f[v];wa.fromBufferAttribute(a,y),_a.fromBufferAttribute(a,g),p.push(wa.x,wa.y,wa.z),p.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new At(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Lt extends Nt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new O,f=new O,p=[],v=[],y=[],g=[];for(let m=0;m<=n;m++){const M=[],b=m/n;let _=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let F=0;F<=t;F++){const R=F/t;h.x=-e*Math.cos(i+R*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(i+R*r)*Math.sin(o+b*a),v.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),g.push(R+_,1-b),M.push(c++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){const b=d[m][M+1],_=d[m][M],F=d[m+1][M],R=d[m+1][M+1];(m!==0||o>0)&&p.push(b,_,R),(m!==n-1||l<Math.PI)&&p.push(_,F,R)}this.setIndex(p),this.setAttribute("position",new At(v,3)),this.setAttribute("normal",new At(y,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class In extends Nt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],d=new O,h=new O,f=new O;for(let p=0;p<=n;p++)for(let v=0;v<=i;v++){const y=v/i*r,g=p/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(y),h.y=(e+t*Math.cos(g))*Math.sin(y),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(v/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=i;v++){const y=(i+1)*p+v-1,g=(i+1)*(p-1)+v-1,m=(i+1)*(p-1)+v,M=(i+1)*p+v;o.push(y,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Io extends Nt{constructor(e=new tp(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,l=new O,c=new Be;let d=new O;const h=[],f=[],p=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(p,2));function y(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),M(),m()}function g(b){d=e.getPointAt(b/t,d);const _=o.normals[b],F=o.binormals[b];for(let R=0;R<=i;R++){const D=R/i*Math.PI*2,G=Math.sin(D),A=-Math.cos(D);l.x=A*_.x+G*F.x,l.y=A*_.y+G*F.y,l.z=A*_.z+G*F.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let _=1;_<=i;_++){const F=(i+1)*(b-1)+(_-1),R=(i+1)*b+(_-1),D=(i+1)*b+_,G=(i+1)*(b-1)+_;v.push(F,R,G),v.push(R,D,G)}}function M(){for(let b=0;b<=t;b++)for(let _=0;_<=i;_++)c.x=b/t,c.y=_/i,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Io(new Kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class hw extends Kt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Ge extends mi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ti extends Ge{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fw extends mi{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function Ma(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function pw(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mw(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Dh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function ip(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Fo{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class gw extends Fo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vr,endingEnd:vr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case xr:r=e,a=2*t-n;break;case za:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xr:o=e,l=2*n-t;break;case za:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-t)/(i-t),y=v*v,g=y*v,m=-f*g+2*f*y-f*v,M=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*v+1,b=(-1-p)*g+(1.5+p)*y+.5*v,_=p*g-p*y;for(let F=0;F!==a;++F)r[F]=m*o[d+F]+M*o[c+F]+b*o[l+F]+_*o[h+F];return r}}class sp extends Fo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(i-t),h=1-d;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*d;return r}}class vw extends Fo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Fi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vw(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gw(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Co:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&pw(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,f=h-n,p=h+n;for(let v=0;v!==n;++v){const y=t[h+v];if(y!==t[f+v]||y!==t[p+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Co;class Gr extends Fi{constructor(e,t,n){super(e,t,n)}}Gr.prototype.ValueTypeName="bool";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=Ao;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;class rp extends Fi{}rp.prototype.ValueTypeName="color";class Fr extends Fi{}Fr.prototype.ValueTypeName="number";class xw extends Fo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let d=c+a;c!==d;c+=4)pi.slerpFlat(r,0,o,c-a,o,c,l);return r}}class kr extends Fi{InterpolantFactoryMethodLinear(e){return new xw(this.times,this.values,this.getValueSize(),e)}}kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;class Vr extends Fi{constructor(e,t,n){super(e,t,n)}}Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Ao;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;class Br extends Fi{}Br.prototype.ValueTypeName="vector";class Zc{constructor(e="",t=-1,n=[],i=hu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ww(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Fi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const d=mw(l);l=Dh(l,1,d),c=Dh(c,1,d),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Fr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],d=c.name.match(r);if(d&&d.length>1){const h=d[1];let f=i[h];f||(i[h]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,p,v,y){if(p.length!==0){const g=[],m=[];ip(p,g,m,v),g.length!==0&&y.push(new h(f,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let y=0;y<f[v].morphTargets.length;y++)p[f[v].morphTargets[y]]=-1;for(const y in p){const g=[],m=[];for(let M=0;M!==f[v].morphTargets.length;++M){const b=f[v];g.push(b.time),m.push(b.morphTarget===y?1:0)}i.push(new Fr(".morphTargetInfluence["+y+"]",g,m))}l=p.length*o}else{const p=".bones["+t[h].name+"]";n(Br,p+".position",f,"pos",i),n(kr,p+".quaternion",f,"rot",i),n(Br,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function yw(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fr;case"vector":case"vector2":case"vector3":case"vector4":return Br;case"color":return rp;case"quaternion":return kr;case"bool":case"boolean":return Gr;case"string":return Vr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ww(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=yw(s.type);if(s.times===void 0){const t=[],n=[];ip(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const bs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class _w{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&i.onStart!==void 0&&i.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,i.onProgress!==void 0&&i.onProgress(d,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=c.length;h<f;h+=2){const p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return v}return null}}}const bw=new _w;class Ys{constructor(e){this.manager=e!==void 0?e:bw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";const qi={};class Mw extends Error{constructor(e,t){super(e),this.response=t}}class Tu extends Ys{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=bs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qi[e]!==void 0){qi[e].push({onLoad:t,onProgress:n,onError:i});return}qi[e]=[],qi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=qi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,v=p!==0;let y=0;const g=new ReadableStream({start(m){M();function M(){h.read().then(({done:b,value:_})=>{if(b)m.close();else{y+=_.byteLength;const F=new ProgressEvent("progress",{lengthComputable:v,loaded:y,total:p});for(let R=0,D=d.length;R<D;R++){const G=d[R];G.onProgress&&G.onProgress(F)}m.enqueue(_),M()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Mw(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(v=>p.decode(v))}}}).then(c=>{bs.add(e,c);const d=qi[e];delete qi[e];for(let h=0,f=d.length;h<f;h++){const p=d[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const d=qi[e];if(d===void 0)throw this.manager.itemError(e),c;delete qi[e];for(let h=0,f=d.length;h<f;h++){const p=d[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Sw extends Ys{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=bs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ro("img");function l(){d(),bs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){d(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Tw extends Ys{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Qa,a=new Tu(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(d){if(i!==void 0)i(d);else{console.error(d);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Pi,o.wrapT=c.wrapT!==void 0?c.wrapT:Pi,o.magFilter=c.magFilter!==void 0?c.magFilter:un,o.minFilter=c.minFilter!==void 0?c.minFilter:un,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Li),c.mipmapCount===1&&(o.minFilter=un),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}}class op extends Ys{constructor(e){super(e)}load(e,t,n,i){const r=new tn,o=new Sw(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ko extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ap extends ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const jl=new vt,Nh=new O,Uh=new O;class Eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gu,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nh),Uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uh),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ew extends Eu{constructor(){super(new Nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Dr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ns extends ko{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ew}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Oh=new vt,oo=new O,Yl=new O;class Aw extends Eu{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),oo.setFromMatrixPosition(e.matrixWorld),n.position.copy(oo),Yl.copy(n.position),Yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yl),n.updateMatrixWorld(),i.makeTranslation(-oo.x,-oo.y,-oo.z),Oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh)}}class mn extends ko{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Aw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Cw extends Eu{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Er extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Cw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class lp extends ko{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class _o{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Rw extends Ys{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=bs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),bs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});bs.add(e,l),r.manager.itemStart(e)}}class Pw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Fh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Fh(){return performance.now()}class Lw{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){pi.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;pi.multiplyQuaternionsFlat(e,o,e,t,e,n),pi.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Au="\\[\\]\\.:\\/",Iw=new RegExp("["+Au+"]","g"),Cu="[^"+Au+"]",Dw="[^"+Au.replace("\\.","")+"]",Nw=/((?:WC+[\/:])*)/.source.replace("WC",Cu),Uw=/(WCOD+)?/.source.replace("WCOD",Dw),Ow=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),Fw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),kw=new RegExp("^"+Nw+Uw+Ow+Fw+"$"),Bw=["material","materials","bones","map"];class zw{constructor(e,t,n){const i=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class kt{constructor(e,t,n){this.path=t,this.parsedPath=n||kt.parseTrackName(t),this.node=kt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new kt.Composite(e,t,n):new kt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iw,"")}static parseTrackName(e){const t=kw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Bw.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=kt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}kt.Composite=zw;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Hw{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:vr,endingEnd:vr};for(let c=0;c!==o;++c){const d=r[c].createInterpolant(null);a[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=i0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case r0:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(o),c[d].accumulateAdditive(a);break;case hu:default:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(o),c[d].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===s0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===n0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=xr,i.endingEnd=xr):(e?i.endingStart=this.zeroSlopeAtStart?xr:vr:i.endingStart=za,t?i.endingEnd=this.zeroSlopeAtEnd?xr:vr:i.endingEnd=za)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const Gw=new Float32Array(1);class cp extends js{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let d=c[l];d===void 0&&(d={},c[l]=d);for(let h=0;h!==r;++h){const f=i[h],p=f.name;let v=d[p];if(v!==void 0)++v.referenceCount,o[h]=v;else{if(v=o[h],v!==void 0){v._cacheIndex===null&&(++v.referenceCount,this._addInactiveBinding(v,l,p));continue}const y=t&&t._propertyBindings[h].binding.parsedPath;v=new Lw(kt.create(n,p,y),f.ValueTypeName,f.getValueSize()),++v.referenceCount,this._addInactiveBinding(v,l,p),o[h]=v}a[h].resultBuffer=v.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new sp(new Float32Array(2),new Float32Array(2),1,Gw),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?Zc.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=hu),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const d=new Hw(this,o,t,n);return this._bindAction(d,c),this._addInactiveAction(d,a,r),d}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Zc.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const d=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=d,t[d]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const kh=new vt;class Vw{constructor(e,t,n=0,i=1/0){this.ray=new Oo(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new mu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(e,t=!0,n=[]){return Jc(e,this,n,t),n.sort(Bh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Jc(e[i],this,n,t);return n.sort(Bh),n}}function Bh(s,e){return s.distance-e.distance}function Jc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Jc(r[o],e,t,!0)}}class Z2 extends _u{constructor(e=10,t=10,n=4473924,i=8947848){n=new Qe(n),i=new Qe(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,p=0,v=-a;f<=t;f++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);const y=f===r?n:i;y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3}const d=new Nt;d.setAttribute("position",new At(l,3)),d.setAttribute("color",new At(c,3));const h=new Ur({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=su);const bo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ww=new Za(-1,1,1,-1,0,1);class Xw extends Nt{constructor(){super(),this.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new At([0,2,0,0,2,0],2))}}const qw=new Xw;class Wr{constructor(e){this._mesh=new N(qw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ww)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class up extends ss{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gn.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Wr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zh extends ss{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class jw extends ss{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Yw{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Be);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new up(bo),this.copyPass.material.blending=Dn,this.clock=new Pw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zh!==void 0&&(o instanceof zh?n=!0:o instanceof jw&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Kw extends ss{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Qe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Zw={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zr extends ss{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new Qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new bn(r,o,{type:xn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new bn(r,o,{type:xn});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=Zw;this.highPassUniforms=Gn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Be(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=bo;this.copyUniforms=Gn.clone(d.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Xt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Qe,this.oldClearAlpha=1,this.basic=new Xe,this.fsQuad=new Wr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Be(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=zr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=zr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}zr.BlurDirectionX=new Be(1,0);zr.BlurDirectionY=new Be(0,1);const Jw={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Qw extends ss{constructor(){super();const e=Jw;this.uniforms=Gn.clone(e.uniforms),this.material=new hw({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Wr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},It.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Sa={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Be(1/1024,1/512)}},vertexShader:`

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

		}`},Ta={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Be(1/1024,1/512)}},vertexShader:`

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

		}`},Kl={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Be(1/1024,1/512)}},vertexShader:`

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

		}`};class $w extends ss{constructor(e,t){super(),this.edgesRT=new bn(e,t,{depthBuffer:!1,type:xn}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new bn(e,t,{depthBuffer:!1,type:xn}),this.weightsRT.texture.name="SMAAPass.weights";const n=this,i=new Image;i.src=this.getAreaTexture(),i.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new tn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=i,this.areaTexture.minFilter=un,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;const r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new tn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=en,this.searchTexture.minFilter=en,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=Gn.clone(Sa.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new Kt({defines:Object.assign({},Sa.defines),uniforms:this.uniformsEdges,vertexShader:Sa.vertexShader,fragmentShader:Sa.fragmentShader}),this.uniformsWeights=Gn.clone(Ta.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new Kt({defines:Object.assign({},Ta.defines),uniforms:this.uniformsWeights,vertexShader:Ta.vertexShader,fragmentShader:Ta.fragmentShader}),this.uniformsBlend=Gn.clone(Kl.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new Kt({uniforms:this.uniformsBlend,vertexShader:Kl.vertexShader,fragmentShader:Kl.fragmentShader}),this.fsQuad=new Wr(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}}const e_={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};class t_ extends ss{constructor(e,t,n){super(),this.scene=e,this.camera=t;const i=n.focus!==void 0?n.focus:1,r=n.aperture!==void 0?n.aperture:.025,o=n.maxblur!==void 0?n.maxblur:1;this.renderTargetDepth=new bn(1,1,{minFilter:en,magFilter:en,type:xn}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new jf,this.materialDepth.depthPacking=Lf,this.materialDepth.blending=Dn;const a=e_,l=Gn.clone(a.uniforms);l.tDepth.value=this.renderTargetDepth.texture,l.focus.value=i,l.aspect.value=t.aspect,l.aperture.value=r,l.maxblur.value=o,l.nearClip.value=t.near,l.farClip.value=t.far,this.materialBokeh=new Kt({defines:Object.assign({},a.defines),uniforms:l,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=l,this.fsQuad=new Wr(this.materialBokeh),this._oldClearColor=new Qe}render(e,t,n){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const i=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}class n_{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}noise(e,t){let n,i,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),d=(3-Math.sqrt(3))/6,h=(l+c)*d,f=l-h,p=c-h,v=e-f,y=t-p;let g,m;v>y?(g=1,m=0):(g=0,m=1);const M=v-g+d,b=y-m+d,_=v-1+2*d,F=y-1+2*d,R=l&255,D=c&255,G=this.perm[R+this.perm[D]]%12,A=this.perm[R+g+this.perm[D+m]]%12,E=this.perm[R+1+this.perm[D+1]]%12;let k=.5-v*v-y*y;k<0?n=0:(k*=k,n=k*k*this.dot(this.grad3[G],v,y));let K=.5-M*M-b*b;K<0?i=0:(K*=K,i=K*K*this.dot(this.grad3[A],M,b));let ne=.5-_*_-F*F;return ne<0?r=0:(ne*=ne,r=ne*ne*this.dot(this.grad3[E],_,F)),70*(n+i+r)}noise3d(e,t,n){let i,r,o,a;const c=(e+t+n)*.3333333333333333,d=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(n+c),p=1/6,v=(d+h+f)*p,y=d-v,g=h-v,m=f-v,M=e-y,b=t-g,_=n-m;let F,R,D,G,A,E;M>=b?b>=_?(F=1,R=0,D=0,G=1,A=1,E=0):M>=_?(F=1,R=0,D=0,G=1,A=0,E=1):(F=0,R=0,D=1,G=1,A=0,E=1):b<_?(F=0,R=0,D=1,G=0,A=1,E=1):M<_?(F=0,R=1,D=0,G=0,A=1,E=1):(F=0,R=1,D=0,G=1,A=1,E=0);const k=M-F+p,K=b-R+p,ne=_-D+p,re=M-G+2*p,ve=b-A+2*p,ie=_-E+2*p,Ee=M-1+3*p,de=b-1+3*p,Me=_-1+3*p,Ne=d&255,Ve=h&255,Ze=f&255,at=this.perm[Ne+this.perm[Ve+this.perm[Ze]]]%12,we=this.perm[Ne+F+this.perm[Ve+R+this.perm[Ze+D]]]%12,Pe=this.perm[Ne+G+this.perm[Ve+A+this.perm[Ze+E]]]%12,Ae=this.perm[Ne+1+this.perm[Ve+1+this.perm[Ze+1]]]%12;let Ue=.6-M*M-b*b-_*_;Ue<0?i=0:(Ue*=Ue,i=Ue*Ue*this.dot3(this.grad3[at],M,b,_));let qe=.6-k*k-K*K-ne*ne;qe<0?r=0:(qe*=qe,r=qe*qe*this.dot3(this.grad3[we],k,K,ne));let Fe=.6-re*re-ve*ve-ie*ie;Fe<0?o=0:(Fe*=Fe,o=Fe*Fe*this.dot3(this.grad3[Pe],re,ve,ie));let tt=.6-Ee*Ee-de*de-Me*Me;return tt<0?a=0:(tt*=tt,a=tt*tt*this.dot3(this.grad3[Ae],Ee,de,Me)),32*(i+r+o+a)}noise4d(e,t,n,i){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let d,h,f,p,v;const y=(e+t+n+i)*l,g=Math.floor(e+y),m=Math.floor(t+y),M=Math.floor(n+y),b=Math.floor(i+y),_=(g+m+M+b)*c,F=g-_,R=m-_,D=M-_,G=b-_,A=e-F,E=t-R,k=n-D,K=i-G,ne=A>E?32:0,re=A>k?16:0,ve=E>k?8:0,ie=A>K?4:0,Ee=E>K?2:0,de=k>K?1:0,Me=ne+re+ve+ie+Ee+de,Ne=o[Me][0]>=3?1:0,Ve=o[Me][1]>=3?1:0,Ze=o[Me][2]>=3?1:0,at=o[Me][3]>=3?1:0,we=o[Me][0]>=2?1:0,Pe=o[Me][1]>=2?1:0,Ae=o[Me][2]>=2?1:0,Ue=o[Me][3]>=2?1:0,qe=o[Me][0]>=1?1:0,Fe=o[Me][1]>=1?1:0,tt=o[Me][2]>=1?1:0,wt=o[Me][3]>=1?1:0,ct=A-Ne+c,dt=E-Ve+c,j=k-Ze+c,Gt=K-at+c,lt=A-we+2*c,ht=E-Pe+2*c,Ke=k-Ae+2*c,bt=K-Ue+2*c,We=A-qe+3*c,U=E-Fe+3*c,T=k-tt+3*c,$=K-wt+3*c,be=A-1+4*c,Te=E-1+4*c,_e=k-1+4*c,Je=K-1+4*c,X=g&255,ee=m&255,le=M&255,he=b&255,Ce=a[X+a[ee+a[le+a[he]]]]%32,Se=a[X+Ne+a[ee+Ve+a[le+Ze+a[he+at]]]]%32,V=a[X+we+a[ee+Pe+a[le+Ae+a[he+Ue]]]]%32,oe=a[X+qe+a[ee+Fe+a[le+tt+a[he+wt]]]]%32,De=a[X+1+a[ee+1+a[le+1+a[he+1]]]]%32;let me=.6-A*A-E*E-k*k-K*K;me<0?d=0:(me*=me,d=me*me*this.dot4(r[Ce],A,E,k,K));let Le=.6-ct*ct-dt*dt-j*j-Gt*Gt;Le<0?h=0:(Le*=Le,h=Le*Le*this.dot4(r[Se],ct,dt,j,Gt));let H=.6-lt*lt-ht*ht-Ke*Ke-bt*bt;H<0?f=0:(H*=H,f=H*H*this.dot4(r[V],lt,ht,Ke,bt));let J=.6-We*We-U*U-T*T-$*$;J<0?p=0:(J*=J,p=J*J*this.dot4(r[oe],We,U,T,$));let Q=.6-be*be-Te*Te-_e*_e-Je*Je;return Q<0?v=0:(Q*=Q,v=Q*Q*this.dot4(r[De],be,Te,_e,Je)),27*(d+h+f+p+v)}}const Ea={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new Be},cameraProjectionMatrix:{value:new vt},cameraInverseProjectionMatrix:{value:new vt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},Aa={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},Ca={uniforms:{tDiffuse:{value:null},resolution:{value:new Be}},vertexShader:`varying vec2 vUv;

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

		}`};class xs extends ss{constructor(e,t,n,i,r=32){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.needsSwap=!1,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(r),this.generateRandomKernelRotations();const o=new xu;o.format=qs,o.type=Xs,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:en,magFilter:en,type:xn,depthTexture:o}),this.ssaoRenderTarget=new bn(this.width,this.height,{type:xn}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new Kt({defines:Object.assign({},Ea.defines),uniforms:Gn.clone(Ea.uniforms),vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,blending:Dn}),this.ssaoMaterial.defines.KERNEL_SIZE=r,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new fw,this.normalMaterial.blending=Dn,this.blurMaterial=new Kt({defines:Object.assign({},Ca.defines),uniforms:Gn.clone(Ca.uniforms),vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new Kt({defines:Object.assign({},Aa.defines),uniforms:Gn.clone(Aa.uniforms),vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader,blending:Dn}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Kt({uniforms:Gn.clone(bo.uniforms),vertexShader:bo.vertexShader,fragmentShader:bo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:hf,blendDst:ac,blendEquation:Zi,blendSrcAlpha:df,blendDstAlpha:ac,blendEquationAlpha:Zi}),this.fsQuad=new Wr(null),this.originalClearColor=new Qe}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t,n){switch(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case xs.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case xs.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case xs.OUTPUT.Depth:this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case xs.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case xs.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=uf,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(e,t,n,i,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,i,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,r=t.clearAlpha||r,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}generateSampleKernel(e){const t=this.kernel;for(let n=0;n<e;n++){const i=new O;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let r=n/e;r=ws.lerp(.1,1,r*r),i.multiplyScalar(r),t.push(i)}}generateRandomKernelRotations(){const n=new n_,i=16,r=new Float32Array(i);for(let o=0;o<i;o++){const a=Math.random()*2-1,l=Math.random()*2-1,c=0;r[o]=n.noise3d(a,l,c)}this.noiseTexture=new Qa(r,4,4,Uo,Hn),this.noiseTexture.wrapS=Wn,this.noiseTexture.wrapT=Wn,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const i=t.get(n);n.visible=i}),t.clear()}}xs.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};function i_(s,e,t,n={}){const{strength:i=.42,radius:r=.55,threshold:o=.82,dof:a=!1,focus:l=20,aperture:c=12e-5,maxblur:d=.006,ssao:h=!1}=n,f=s.getSize(new Be),p=new Yw(s);p.addPass(new Kw(e,t));let v=null;h&&(v=new xs(e,t,f.x,f.y),v.kernelRadius=6,v.minDistance=.002,v.maxDistance=.08,p.addPass(v));const y=new zr(new Be(f.x,f.y),i,r,o);p.addPass(y);let g=null;a&&(g=new t_(e,t,{focus:l,aperture:c,maxblur:d}),g.renderToScreen=!1,p.addPass(g));const m=new $w(f.x,f.y);p.addPass(m);const M=new up({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new Be(f.x,f.y)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
      }`});return p.addPass(M),p.addPass(new Qw),{render(){M.uniforms.uTime.value=performance.now()*.001,p.render()},setSize(b,_){p.setSize(b,_),y.setSize(b,_),g&&g.setSize(b,_),v&&v.setSize(b,_),m.setSize(b,_),M.uniforms.uRes.value.set(b,_)},dispose(){p.dispose()}}}function ao(s,e=.78){return new Ge({color:s,roughness:e})}const Ri={body:ao(1055519),head:ao(2438715),skin:ao(7028011),badge:ao(14260793,.5),red:ao(16726052,.55)};function s_(s,e){const t={tween:null,lookTarget:new O,base:s.position.clone(),lookBase:new O(...e.overview&&e.overview.look||[0,0,-1])};function n(i){const r=ws.clamp(i,0,1);return r*r*(3-2*r)}return t.focus=(i,r=1.2)=>{const o=e[i]||e.overview;if(!o)return;const a=performance.now();t.tween={start:a,end:a+Math.max(.01,r)*1e3,fromPos:s.position.clone(),toPos:new O(...o.pos),fromLook:t.lookTarget.clone(),toLook:new O(...o.look)}},t.update=()=>{if(t.tween){const r=ws.clamp((performance.now()-t.tween.start)/(t.tween.end-t.tween.start),0,1),o=n(r);s.position.lerpVectors(t.tween.fromPos,t.tween.toPos,o),t.lookTarget.lerpVectors(t.tween.fromLook,t.tween.toLook,o),s.lookAt(t.lookTarget),r>=1&&(t.base.copy(t.tween.toPos),t.lookBase.copy(t.tween.toLook),t.lookTarget.copy(t.lookBase),t.tween=null);return}if(document.body.classList.contains("reduce-motion")){s.position.copy(t.base),t.lookTarget.copy(t.lookBase),s.lookAt(t.lookTarget);return}const i=performance.now()*.001;s.position.set(t.base.x+Math.sin(i*.05)*.3,t.base.y+Math.sin(i*.08)*.12,t.base.z+Math.cos(i*.04)*.25),t.lookTarget.copy(t.lookBase),t.lookTarget.x+=Math.sin(i*.07)*.04,t.lookTarget.y+=Math.sin(i*.09+1.2)*.03,s.lookAt(t.lookTarget)},t}function r_(s){new _t;const e={figures:[],flash:null,boarding:{active:!1,t:0,duration:5.2}};function t(o,a,l,c){const d=new _t,h=new N(new Lt(.145,12,10),Ri.head);h.position.y=1.04,d.add(h);const f=new N(new Ye(.14,.24,.9,10),Ri.body);f.position.y=.51,d.add(f);const p=new N(new Ye(.065,.08,.48,8),Ri.body);p.position.set(-.085,.28,0);const v=p.clone();v.position.x=.085,d.add(p,v);const y=new N(new Ye(.05,.065,.46,8),Ri.body);y.position.set(-.22,.61,.01),y.rotation.z=-.16;const g=y.clone();g.position.x=.22,g.rotation.z=.16,d.add(y,g);const m=new N(new Ye(.045,.045,.025,10),Ri.badge);return m.rotation.x=Math.PI/2,m.position.set(0,.83,.17),d.add(m),d.position.set(...a),d.rotation.y=l,d.userData.baseY=a[1],d.userData.phase=Math.random()*Math.PI*2,d.userData.sway=.025+Math.random()*.025,d.visible=c,s.add(d),e.figures.push(d),d}t("顾苇",[5.5,1,5.5],-2.2,!0),t("周岚",[3.7,1,4.1],-1.8,!0),t("老纪",[-3.8,1,-4.6],.7,!0),t("邵平",[-13.6,1,1.2],1.2,!1);const n=new ns(16769712,0,20,.36,.55,1.4);n.position.set(-9.5,1.3,3.6),n.target.position.set(-6,.4,5.4),e.flashlight=n;const i=new jt;i.position.set(-6,.4,5.4),n.target=i,s.add(n,i);const r=e.figures[3];return e.boardingFigure=r,e.playBoarding=()=>{e.boarding.active=!0,e.boarding.t=0,e.boarding.duration=5.2,r.visible=!0,r.position.set(-13.6,1,1.2),e.flashlight.intensity=34},e.update=(o,a)=>{if(e.figures.slice(0,3).forEach((c,d)=>{c.rotation.z=Math.sin(a*.8+c.userData.phase)*.012,c.rotation.x=Math.sin(a*.55+c.userData.phase)*.008,c.position.y=c.userData.baseY+Math.sin(a*1.15+c.userData.phase)*c.userData.sway}),e.boarding.active){e.boarding.t+=o;const c=Math.min(1,e.boarding.t/e.boarding.duration),d=ws.smoothstep(c*100,0,100),h=-13.6,f=1.2,p=3.6,v=3.8,y=ws.lerp(h,p,d),g=ws.lerp(f,v,d),m=Math.sin(d*Math.PI*2.5)*.035;r.position.set(y,1+m,g),r.rotation.y=ws.lerp(1.2,-1.5,d),c>=1&&(e.boarding.active=!1,e.flashlight.intensity=14)}},e}function J2(s,e){const t=new _t,n=new N(new Lt(.145,12,10),Ri.head);n.position.y=1.04,t.add(n);const i=new N(new Ye(.14,.24,.9,10),Ri.body);i.position.y=.51,t.add(i);const r=new N(new Ye(.065,.08,.48,8),Ri.body);r.position.set(-.085,.28,0);const o=r.clone();o.position.x=.085,t.add(r,o);const a=new N(new Ye(.05,.065,.46,8),Ri.body);a.position.set(-.22,.61,.01),a.rotation.z=-.16;const l=a.clone();l.position.x=.22,l.rotation.z=.16,t.add(a,l);const c=new N(new Ye(.045,.045,.025,10),Ri.badge);c.rotation.x=Math.PI/2,c.position.set(0,.83,.17),t.add(c),t.position.set(-.9,0,1.95),t.rotation.y=2.6,t.visible=!1,s.add(t);const d=new mn(16726052,0,4,2);d.position.set(.4,1.1,1),s.add(d);const h={figure:t,light:d,pulse:0};return h.playAbort=()=>{var f;h.pulse=0,h.figure.visible=!0,(f=e.onAbort)==null||f.call(e),h.light.intensity=4},h.update=f=>{h.pulse+=f;const p=h.pulse,v=Math.max(0,4*(1-p/2.4)),y=.6+.4*Math.sin(p*18);h.light.intensity=v*y,p>=2.4&&(h.light.intensity=0)},h}function o_(s,e={}){const t=new qy;t.background=new Qe(464157),t.fog=new yu(464157,.012);const n=new Nn(43,s.clientWidth/s.clientHeight,.1,300);n.position.set(7,4.3,15),n.lookAt(-10,2.4,0);const i=new Xy({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,window.__quality==="standard"||window.__quality===void 0&&matchMedia("(pointer: coarse)").matches?1:1.25)),i.setSize(s.clientWidth,s.clientHeight),i.outputColorSpace=ut,i.toneMapping=ru,i.toneMappingExposure=1.3,i.shadowMap.enabled=!0,i.shadowMap.type=cf,s.appendChild(i.domElement);const r=window.__quality!=="standard"&&!(window.__quality===void 0&&window.matchMedia("(pointer: coarse)").matches),o=i_(i,t,n,{strength:.34,radius:.62,threshold:.94,dof:!1,focus:26,aperture:4e-5,maxblur:.0022,ssao:!1});t.add(new lp(7113366,r?1.15:1.4));const a=new Er(11130082,1.05);a.position.set(-24,32,18),a.castShadow=window.__quality!=="standard",a.shadow.mapSize.set(2048,2048),a.shadow.camera.left=-42,a.shadow.camera.right=42,a.shadow.camera.top=32,a.shadow.camera.bottom=-32,a.shadow.camera.near=1,a.shadow.camera.far=90,a.shadow.bias=-6e-4,t.add(a);const l=new Er(2845306,.9);l.position.set(20,12,-24),t.add(l),t.add(new ap(4088176,660504,r?.72:.9));const c=new ns(16765600,26,40,.56,.62,1.6);c.position.set(-8,7.6,-8),c.target.position.set(-1,0,1),window.__quality!=="standard"&&(c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.bias=-4e-4,c.shadow.camera.near=1,c.shadow.camera.far=30),t.add(c,c.target);const d={tank:0,watch:!1,bridge:0,lamp:!1,abort:!1,lottery:!1,ship:"docked",dawn:0},h=new Map,f=new Map,p=new Set,v=[];function y(u,x=0,w=0){if(h.has(u)||h.set(u,new Ge({color:u,roughness:.78,metalness:.18})),x){const S=h.get(u);S.emissive.set(x),S.emissiveIntensity=w,p.add(S)}return h.get(u)}function g(u,x,w=0,S=0,C=0,z=t){const q=new N(u,y(x));return q.position.set(w,S,C),z.add(q),q}const m=g(new ot(300,300),664880,0,-.6,0);m.rotation.x=-Math.PI/2;const M=g(new Re(30,1.6,20),2898494,0,.2,0);M.material.color.setHex(3820624),M.material.roughness=.52,M.material.metalness=.34,M.userData.hotspot="bridge";const b=new _t;b.position.set(-17,1.2,0),t.add(b),g(new Re(13,2.4,4),13227736,0,0,0,b);const _=g(new Re(3.4,1.7,3.3),13227736,-5.4,.05,0,b);_.rotation.y=-.22;const F=g(new Re(3.2,1.8,3.2),13227736,5.3,.05,0,b);F.rotation.y=.2,g(new Re(.08,2.2,3.8),5982517,-.75,0,0,b),g(new Re(13.8,.12,4.1),3423036,0,1.3,0,b),g(new Re(3.4,3.1,2.8),9413544,2.1,2.7,0,b),g(new Re(3.8,.35,3),3361103,2.1,4.35,0,b),g(new Ye(.08,.08,7,12),3226690,2.1,6.1,0,b),g(new Lt(.38,12,8),16766625,1.7,7.2,0,b),g(new Re(.08,.35,2),9418945,3.82,2.85,0,b);const R=new N(new _s(2.35,3.8,4),new Ge({color:13227736,roughness:.5,metalness:.4}));R.rotation.z=Math.PI/2,R.rotation.y=Math.PI/4,R.position.set(-7.3,.1,0),R.scale.z=.72,b.add(R),g(new Re(4.2,.16,3.4),8360342,-4.4,1.38,0,b),g(new Ye(.42,.55,2.2,12),5201507,3.5,3.5,0,b),g(new Ye(.43,.43,.18,12),1844520,3.5,4.62,0,b);const D=new _t;D.position.set(2.1,7.2,0);const G=new N(new Re(1.5,.08,.32),new Ge({color:10465974,metalness:.7,roughness:.3}));D.add(G),D.rotation.y=.3,b.add(D);const A=new _t;A.position.set(-1.2,1.8,-2.35);const E=new N(new $a(.38,1.1,4,8),new Ge({color:12610108,roughness:.6}));E.rotation.z=Math.PI/2,A.add(E),b.add(A);for(const[u,x,w]of[[-2.2,.4,4149332],[-2.2,-1.1,6965813]]){const S=new N(new Re(1.6,.9,1.2),new Ge({color:w,roughness:.78,metalness:.3}));S.position.set(u,1.85,x),b.add(S)}for(const u of[-1.85,1.85]){for(let w=0;w<7;w+=1){const S=new N(new Ye(.025,.025,.75,5),new Ge({color:9676458,metalness:.7,roughness:.35}));S.position.set(-4.8+w*1.5,1.78,u),b.add(S)}const x=new N(new Re(10.2,.035,.035),new Ge({color:9676458,metalness:.7,roughness:.35}));x.position.set(.15,2.13,u),b.add(x)}[[-12,0,-8],[-12,0,8],[12,0,-8],[12,0,8]].forEach(([u,x])=>{g(new Ye(.16,.24,3.4,12),2832444,u,1.7,x),g(new Re(1.1,.08,.08),2832444,u+.35,3.34,x);const w=new Ge({color:16765850,emissive:16757852,emissiveIntensity:1.5,roughness:.35,metalness:.25}),S=new N(new Ye(.24,.32,.22,14),w);if(S.position.set(u+.78,3.24,x),S.rotation.z=-.12,t.add(S),g(new Ye(.34,.34,.06,14),1778985,u+.78,3.38,x),x>0){const C=new mn(16757852,30,20,2);C.position.set(u+.78,3.2,x),t.add(C),v.push(C)}});const K=g(new Ye(1.15,1.15,2.6,24),5597293,9,1.35,5),ne=g(new Ye(1.15,1.15,2.6,24),5597293,11.5,1.35,5),re=g(new Ye(.98,.98,2.4,24),1522499,9,1.35,5),ve=g(new Ye(.98,.98,2.4,24),1522499,11.5,1.35,5),ie=g(new In(.25,.07,10,24),13191986,11.5,1.42,6.42),Ee=new _t;Ee.position.set(-8,0,-8),t.add(Ee),g(new Ye(.11,.16,6,12),2437688,0,3,0,Ee);const de=g(new Lt(.32,12,8),16765850,0,6.1,0,Ee),Me=g(new _s(2.8,5,16,1,!0),16761980,0,4.5,0,Ee);Me.rotation.z=-.65,Me.visible=!1,Me.material=new Xe({color:16761980,transparent:!0,opacity:.05,depthWrite:!1,side:vn,blending:Xt,fog:!1});const Ne=new mn(16758630,60,26,2);Ne.position.set(0,5.5,0),Ne.visible=!1,Ee.add(Ne);const Ve=new _t;Ve.position.set(-14,.6,0),t.add(Ve),g(new Re(5,.12,1.4),3818566,0,0,0,Ve),g(new Ye(.045,.045,1.5,8),10119736,-.8,.7,-.55,Ve),g(new Ye(.045,.045,1.5,8),10119736,.8,.7,.55,Ve);for(let u=0;u<5;u++)g(new Ye(.045,.045,1.35,8),10119736,-.9+u*.5,.65,-.55,Ve),g(new Ye(.045,.045,1.35,8),10119736,-.9+u*.5,.65,.55,Ve);g(new Re(2.4,1.2,1.2),1581350,5,.8,4);const Ze=g(new ot(1.8,.8),661533,5,1.42,4);{const u=document.createElement("canvas");u.width=512,u.height=224;const x=u.getContext("2d");x.fillStyle="#07161a",x.fillRect(0,0,512,224),x.strokeStyle="rgba(90,200,190,0.25)",x.lineWidth=1;for(let S=0;S<512;S+=32)x.beginPath(),x.moveTo(S,0),x.lineTo(S,224),x.stroke();for(let S=0;S<224;S+=28)x.beginPath(),x.moveTo(0,S),x.lineTo(512,S),x.stroke();x.strokeStyle="#7fe0cf",x.lineWidth=3,x.beginPath();for(let S=0;S<512;S+=4){const C=112+Math.sin(S*.05)*24+Math.sin(S*.13)*10;S===0?x.moveTo(S,C):x.lineTo(S,C)}x.stroke(),x.fillStyle="#a8e8dc",x.font="bold 20px monospace",x.fillText("BALLAST  L2  68%",22,34),x.fillText("TRIM     0.4",350,34),x.fillStyle="#ffb15c",x.fillText("STANDBY",22,204);const w=new ft(u);w.colorSpace=ut,Ze.material=new Xe({map:w})}const at=g(new Ye(.07,.07,1.1,10),9845544,4.2,1.2,4);at.rotation.z=-.35;const we=g(new Re(2.6,1.8,.12),2437430,6,1.4,-4),Pe=g(new ot(2.3,1.55),13161684,6,1.42,-3.93);{const u=document.createElement("canvas");u.width=512,u.height=340;const x=u.getContext("2d");x.fillStyle="#d9d5c6",x.fillRect(0,0,512,340),x.fillStyle="#20282a",x.fillRect(0,0,512,54),x.fillStyle="#e6e1d2",x.font="bold 30px 'PingFang SC', sans-serif",x.textAlign="left",x.fillText("夜班配载公示",24,38),x.font="16px 'PingFang SC', sans-serif",x.fillStyle="#454b4a",x.fillText("浮坞 07 · 第三班 · 潮位 2.4m",24,84),x.strokeStyle="#8f918a",x.lineWidth=2;for(let S=0;S<6;S+=1){const C=118+S*34;x.beginPath(),x.moveTo(24,C),x.lineTo(488,C),x.stroke(),x.fillStyle="#3a4140",x.font="15px 'PingFang SC', sans-serif",x.fillText(["序号","舱室","压载","复核","用途","签字"][S],34,C-9)}x.fillStyle="rgba(176,58,42,0.85)",x.font="bold 26px 'PingFang SC', sans-serif",x.fillText("待 复 核",350,300),x.strokeStyle="rgba(176,58,42,0.8)",x.lineWidth=4,x.strokeRect(342,268,150,46);const w=new ft(u);w.colorSpace=ut,Pe.material=new Ge({map:w,roughness:.82,metalness:.05,emissive:16756832,emissiveIntensity:0})}const Ae=new _t;t.add(Ae);const Ue=r_(t),qe=document.createElement("canvas");qe.width=qe.height=512;const Fe=qe.getContext("2d");Fe.fillStyle="#2b3b3f",Fe.fillRect(0,0,512,512);for(let u=0;u<=512;u+=64)Fe.strokeStyle="rgba(8,16,19,.55)",Fe.lineWidth=3,Fe.beginPath(),Fe.moveTo(u,0),Fe.lineTo(u,512),Fe.stroke();for(let u=0;u<=512;u+=64)Fe.strokeStyle="rgba(8,16,19,.45)",Fe.lineWidth=2,Fe.beginPath(),Fe.moveTo(0,u),Fe.lineTo(512,u),Fe.stroke();for(let u=0;u<180;u+=1){const x=Math.random()*512,w=Math.random()*512;Fe.fillStyle="rgba(18,26,28,.8)",Fe.beginPath(),Fe.arc(x,w,1.5,0,Math.PI*2),Fe.fill()}for(let u=0;u<26;u+=1){const x=Math.random()*512,w=Math.random()*512,S=Fe.createLinearGradient(x,w,x+4,w+70);S.addColorStop(0,"rgba(120,70,40,.28)"),S.addColorStop(1,"rgba(120,70,40,0)"),Fe.fillStyle=S,Fe.fillRect(x,w,4,70)}Fe.fillStyle="rgba(190,150,70,.5)";for(let u=0;u<9;u+=1)Fe.fillRect(20+u*28,470,14,26);const tt=new ft(qe);tt.colorSpace=ut,tt.wrapS=tt.wrapT=Wn,tt.repeat.set(3,2),tt.anisotropy=4;const wt=new N(new ot(29.6,19.6),new Ge({map:tt,roughness:.58,metalness:.28}));wt.rotation.x=-Math.PI/2,wt.position.y=1.008,Ae.add(wt);const ct=document.createElement("canvas");ct.width=512,ct.height=256;const dt=ct.getContext("2d");dt.clearRect(0,0,512,256),dt.strokeStyle="rgba(30,40,42,.5)",dt.lineWidth=4;for(let u=40;u<256;u+=52)dt.beginPath(),dt.moveTo(0,u),dt.lineTo(512,u),dt.stroke();dt.fillStyle="rgba(228,236,238,.82)",dt.font="bold 120px sans-serif",dt.fillText("07",38,180),dt.font='44px "Songti SC", serif',dt.fillStyle="rgba(228,236,238,.7)",dt.fillText("望海",250,150);const j=new ft(ct);j.colorSpace=ut;const Gt=new N(new ot(4.2,2.1),new Xe({map:j,transparent:!0,opacity:.9}));Gt.position.set(-1.5,.25,2.03),b.add(Gt);const lt=new ns(16759674,55,34,.55,.7,1.6);lt.position.set(12,7.5,8),lt.target.position.set(3,1,1),t.add(lt,lt.target);const ht=new ns(10474464,38,30,.5,.8,1.5);ht.position.set(-9,9,-7),ht.target.position.set(-15,2,0),t.add(ht,ht.target);const Ke=new Ge({color:5465450,roughness:.48,metalness:.55}),bt=new Ge({color:7162421,roughness:.72,metalness:.35}),We=new Xe({color:1791840}),U=new Ge({color:793634,roughness:.12,metalness:.8,transparent:!0,opacity:.42}),T=(u,x,w,S)=>{const C=new N(new Re(w,.045,S),We);C.position.set(u,1.02,x),Ae.add(C)};T(0,-9.9,30,.14),T(0,9.9,30,.14),T(-14.9,0,.14,20),T(14.9,0,.14,20);for(let u=0;u<11;u+=1){const x=-13+u*2.6,w=new N(new Ye(.035,.045,1.05,6),Ke);w.position.set(x,1.52,9.7),Ae.add(w)}for(const u of[1.35,1.95]){const x=new N(new Re(27.2,.05,.05),Ke);x.position.set(0,u,9.7),Ae.add(x)}for(let u=0;u<6;u+=1){const x=-8+u*3.2,w=new N(new Ye(.035,.045,1.05,6),Ke);w.position.set(14.7,1.52,x),Ae.add(w)}for(const u of[1.35,1.95]){const x=new N(new Re(.05,.05,17.2),Ke);x.position.set(14.7,u,0),Ae.add(x)}for(let u=0;u<5;u+=1){const x=new N(new Ye(.16,.2,.5,10),bt);x.position.set(-12+u*6,1.25,9.1),Ae.add(x)}for(let u=0;u<4;u+=1){const x=new N(new In(.34,.12,8,16),new Ge({color:1777440,roughness:.9}));x.position.set(-15.1,.55,-6+u*4),x.rotation.y=Math.PI/2,Ae.add(x)}const $=[5126962,3033677,3489866];[[1.5,1.6,-6.2],[4.2,1.6,-6.2],[-2.4,1.6,6.4]].forEach((u,x)=>{const w=new N(new Re(2.4,1.2,1.2),new Ge({color:$[x],roughness:.8,metalness:.3}));w.position.set(...u),Ae.add(w)});const Te=new _t;Te.position.set(-5,1,6.5);for(const u of[-1.2,1.2]){const x=new N(new Re(.14,5,.14),Ke);x.position.set(u,2.5,0),Te.add(x)}const _e=new N(new Re(3.2,.16,.16),Ke);_e.position.y=5,Te.add(_e);const Je=new Ye(.012,.012,3.2,4),X=new N(Je,Ke);X.position.set(.6,3.4,0),Te.add(X),Ae.add(Te);const ee=new Or(1.4,20);for(const[u,x,w]of[[7,1.5,1],[3.5,2.2,.7],[-7,4.5,.9],[10,-3,.6]]){const S=new N(ee,U);S.rotation.x=-Math.PI/2,S.position.set(u,1.015,x),S.scale.setScalar(w),Ae.add(S)}const le=(u,x)=>new Xa([u,new O((u.x+x.x)/2,Math.min(u.y,x.y)-.8,(u.z+x.z)/2),x]);for(const[u,x]of[[new O(-12,3.35,8),new O(-11,1.8,1.4)],[new O(-12,3.35,-8),new O(-11,1.8,-1.4)]]){const w=new N(new Io(le(u,x),16,.018,4,!1),Ke);Ae.add(w)}const he=new Xe({color:16767392});for(let u=0;u<3;u+=1)for(const x of[-1.42,1.42]){const w=new N(new ot(.55,.22),he);w.position.set(1.4+u*.55,3.1,x),x<0&&(w.rotation.y=Math.PI),b.add(w)}const Ce=new N(new Lt(.09,8,6),new Xe({color:16730682}));Ce.position.set(-6.8,2.1,0),b.add(Ce);const Se=new N(new Lt(.09,8,6),new Xe({color:6553498}));Se.position.set(6.8,2.1,0),b.add(Se),b.userData.hotspot="ship",Ve.userData.hotspot="bridge",K.userData.hotspot="tank",ne.userData.hotspot="tank",re.userData.hotspot="tank",ve.userData.hotspot="tank",ie.userData.hotspot="tank",Ee.userData.hotspot="lamp",at.userData.hotspot="abort",we.userData.hotspot="lottery",Pe.userData.hotspot="lottery";const V=g(new Lt(260,40,24),728362,0,0,0),oe=document.createElement("canvas");oe.width=8,oe.height=256;const De=oe.getContext("2d"),me=De.createLinearGradient(0,0,0,256);me.addColorStop(0,"#04080f"),me.addColorStop(.42,"#081722"),me.addColorStop(.72,"#12303b"),me.addColorStop(1,"#2a4a51"),De.fillStyle=me,De.fillRect(0,0,8,256);const Le=new ft(oe);Le.colorSpace=ut,V.material=new Xe({map:Le,side:yn,fog:!1});const H=new N(new Lt(2.6,20,14),new Xe({color:13624298,fog:!1}));H.position.set(-62,58,-120),t.add(H);const J=new N(new Lt(5.2,20,14),new Xe({color:7315376,transparent:!0,opacity:.12,fog:!1}));J.position.copy(H.position),t.add(J);const Q=new Nt,fe=new Float32Array(90);for(let u=0;u<30;u+=1)fe[u*3]=(Math.random()-.5)*180,fe[u*3+1]=25+Math.random()*65,fe[u*3+2]=(Math.random()-.5)*140;Q.setAttribute("position",new ln(fe,3));const B=new Tr(Q,new Hs({color:14478591,size:.65,transparent:!0,opacity:.8}));t.add(B);const W=document.createElement("canvas");W.width=W.height=64;const ye=W.getContext("2d"),He=ye.createRadialGradient(32,32,0,32,32,32);He.addColorStop(0,"rgba(150,190,200,.55)"),He.addColorStop(1,"rgba(150,190,200,0)"),ye.fillStyle=He,ye.fillRect(0,0,64,64);const it=new ft(W),st=new Nt,Bt=new Float32Array(150);for(let u=0;u<50;u+=1)Bt[u*3]=(Math.random()-.5)*120,Bt[u*3+1]=Math.random()*7,Bt[u*3+2]=(Math.random()-.5)*90;st.setAttribute("position",new ln(Bt,3));const Qt=new Tr(st,new Hs({map:it,size:16,transparent:!0,opacity:.09,depthWrite:!1,blending:Xt,color:9418434}));t.add(Qt);const Sn=new Xe({color:16757852,transparent:!0,opacity:.025,depthWrite:!1,blending:Xt}),si=new Xe({color:6276820,transparent:!0,opacity:.02,depthWrite:!1,blending:Xt});for(const[u,x]of[[-12,-8],[-12,8],[12,-8],[12,8]]){const w=new N(new ot(.4,13),Sn);w.rotation.x=-Math.PI/2,w.position.set(u,-.55,x+(x>0?5:-5)),t.add(w)}for(const[u,x]of[[-8,11],[0,11],[8,11]]){const w=new N(new ot(.3,9),si);w.rotation.x=-Math.PI/2,w.position.set(u,-.55,x),t.add(w)}for(let u=0;u<8;u++)g(new Re(1.4+u*.18,.45,.7),16766363,-75+u*20,2+u%2*1.2,-95);function nn(){const u=Math.max(.001,Math.min(1,d.tank));re.scale.y=u,ve.scale.y=u,re.position.y=.15+1.2*u,ve.position.y=.15+1.2*u;const x=h.get(9418945),w=h.get(16765850),S=h.get(9413544),C=h.get(13161684),z=h.get(9845544);x.emissive.set(5024200),x.emissiveIntensity=d.watch?1.8:.25,w.emissive.set(16758367),w.emissiveIntensity=d.lamp?2.5:.15,S.emissive.set(3766922),S.emissiveIntensity=d.bridge?1.6:.2,C.emissive.set(16747301),C.emissiveIntensity=d.lottery?2.2:.15,z.emissive.set(9249042),z.emissiveIntensity=d.abort?2.4:.15;const q={docked:-17,departing:-34,away:-70,returning:-30}[d.ship]??-17;b.userData.targetX=q,Ve.position.x=-14+d.bridge*2.2,de.visible=d.lamp,Me.visible=!1,Ne.visible=!!d.lamp,Ne.intensity=d.lamp?5:0,at.rotation.z=d.abort?1.2:-.35,Pe.material.emissive.set(16747301),Pe.material.emissiveIntensity=d.lottery?.32:.05,v.forEach(ue=>ue.intensity=30);const se=new Qe(5930368);t.background.lerp(se,d.dawn),t.fog.color.lerp(se,d.dawn);const te=new Qe(728362);V.material.color.lerp(te,d.dawn)}nn();const On=new Vw,cn=new Be,Zt=s_(n,{overview:{pos:[7,4.3,15],look:[-10,2.4,0]},tank:{pos:[13.5,5.2,12],look:[9.5,1.7,5]},bridge:{pos:[11,4.4,11],look:[-6,1.2,0]},lamp:{pos:[-11,5.2,-13],look:[-8,3.2,-8]},ship:{pos:[-10,5.2,15],look:[-23,2.7,0]},console:{pos:[7.5,3.2,10.5],look:[3.6,1.3,3.2]}});function Tn(u,x=1.2){Zt.focus(u,x)}function ri(){Ue.playBoarding()}function jn(u){const x=f.get(u);if(!x)return;const w=x.userData.baseScale??1;x.userData.baseScale=w,x.userData.pulseStart=performance.now(),x.userData.pulseOriginal=w}function Yn(u){Object.assign(d,u||{}),nn()}function Kn(u){let x=null;i.domElement.style.touchAction="none",i.domElement.addEventListener("pointerdown",w=>{x={x:w.clientX,y:w.clientY}}),i.domElement.addEventListener("pointerup",w=>{if(!x)return;const S=Math.hypot(w.clientX-x.x,w.clientY-x.y);if(x=null,S>6)return;const C=i.domElement.getBoundingClientRect();cn.x=(w.clientX-C.left)/C.width*2-1,cn.y=-((w.clientY-C.top)/C.height)*2+1,On.setFromCamera(cn,n);const z=On.intersectObjects(t.children,!0);for(const q of z){let se=q.object;for(;se&&!(se.userData&&se.userData.hotspot);)se=se.parent;if(se){u(se.userData.hotspot);return}}})}function wn(){n.aspect=s.clientWidth/s.clientHeight,n.updateProjectionMatrix(),i.setSize(s.clientWidth,s.clientHeight),i.setPixelRatio(Math.min(devicePixelRatio,window.__quality==="standard"||window.__quality===void 0&&matchMedia("(pointer: coarse)").matches?1:1.25)),o.setSize(s.clientWidth,s.clientHeight)}window.addEventListener("resize",wn);function $t(u){const x=performance.now()*.001;Zt.update(u),Ue.update(u,x);const w=b.userData.targetX??-17;b.position.x+=(w-b.position.x)*Math.min(1,u*1.1),m.position.x=Math.sin(x*.12)*.25,B.rotation.y+=u*.002,Qt.rotation.y+=u*.004,Qt.position.y=Math.sin(x*.12)*.25,D.rotation.y+=u*.45,re.material.color.lerp(new Qe(1791583),.02),ve.material.color.lerp(new Qe(1791583),.02),o.render()}function En(){o.dispose(),i.dispose(),i.domElement.parentNode&&i.domElement.parentNode.removeChild(i.domElement)}return m.receiveShadow=!0,t.traverse(u=>{u.isMesh&&u.material&&u.material.isMeshStandardMaterial&&(u.castShadow=!0,u.receiveShadow=!0)}),nn(),{scene:t,camera:n,renderer:i,state:d,setState:Yn,applyState:nn,focus:Tn,pulse:jn,onPick:Kn,playBoarding:ri,update:$t,resize:wn,dispose:En}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var hi=Uint8Array,wr=Uint16Array,a_=Int32Array,dp=new hi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),hp=new hi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),l_=new hi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fp=function(s,e){for(var t=new wr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new a_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},pp=fp(dp,2),mp=pp.b,c_=pp.r;mp[28]=258,c_[258]=28;var u_=fp(hp,0),d_=u_.b,Qc=new wr(32768);for(var Yt=0;Yt<32768;++Yt){var ms=(Yt&43690)>>1|(Yt&21845)<<1;ms=(ms&52428)>>2|(ms&13107)<<2,ms=(ms&61680)>>4|(ms&3855)<<4,Qc[Yt]=((ms&65280)>>8|(ms&255)<<8)>>1}var Mo=(function(s,e,t){for(var n=s.length,i=0,r=new wr(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new wr(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new wr(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],d=e-s[i],h=o[s[i]-1]++<<d,f=h|(1<<d)-1;h<=f;++h)a[Qc[h]>>l]=c}else for(a=new wr(n),i=0;i<n;++i)s[i]&&(a[i]=Qc[o[s[i]-1]++]>>15-s[i]);return a}),Bo=new hi(288);for(var Yt=0;Yt<144;++Yt)Bo[Yt]=8;for(var Yt=144;Yt<256;++Yt)Bo[Yt]=9;for(var Yt=256;Yt<280;++Yt)Bo[Yt]=7;for(var Yt=280;Yt<288;++Yt)Bo[Yt]=8;var gp=new hi(32);for(var Yt=0;Yt<32;++Yt)gp[Yt]=5;var h_=Mo(Bo,9,1),f_=Mo(gp,5,1),Zl=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},yi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Jl=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},p_=function(s){return(s+7)/8|0},m_=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new hi(s.subarray(e,t))},g_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],wi=function(s,e,t){var n=new Error(e||g_[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,wi),!t)throw n;return n},v_=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new hi(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new hi(i*3));var c=function(wt){var ct=t.length;if(wt>ct){var dt=new hi(Math.max(ct*2,wt));dt.set(t),t=dt}},d=e.f||0,h=e.p||0,f=e.b||0,p=e.l,v=e.d,y=e.m,g=e.n,m=i*8;do{if(!p){d=yi(s,h,1);var M=yi(s,h+1,3);if(h+=3,M)if(M==1)p=h_,v=f_,y=9,g=5;else if(M==2){var R=yi(s,h,31)+257,D=yi(s,h+10,15)+4,G=R+yi(s,h+5,31)+1;h+=14;for(var A=new hi(G),E=new hi(19),k=0;k<D;++k)E[l_[k]]=yi(s,h+k*3,7);h+=D*3;for(var K=Zl(E),ne=(1<<K)-1,re=Mo(E,K,1),k=0;k<G;){var ve=re[yi(s,h,ne)];h+=ve&15;var b=ve>>4;if(b<16)A[k++]=b;else{var ie=0,Ee=0;for(b==16?(Ee=3+yi(s,h,3),h+=2,ie=A[k-1]):b==17?(Ee=3+yi(s,h,7),h+=3):b==18&&(Ee=11+yi(s,h,127),h+=7);Ee--;)A[k++]=ie}}var de=A.subarray(0,R),Me=A.subarray(R);y=Zl(de),g=Zl(Me),p=Mo(de,y,1),v=Mo(Me,g,1)}else wi(1);else{var b=p_(h)+4,_=s[b-4]|s[b-3]<<8,F=b+_;if(F>i){l&&wi(0);break}a&&c(f+_),t.set(s.subarray(b,F),f),e.b=f+=_,e.p=h=F*8,e.f=d;continue}if(h>m){l&&wi(0);break}}a&&c(f+131072);for(var Ne=(1<<y)-1,Ve=(1<<g)-1,Ze=h;;Ze=h){var ie=p[Jl(s,h)&Ne],at=ie>>4;if(h+=ie&15,h>m){l&&wi(0);break}if(ie||wi(2),at<256)t[f++]=at;else if(at==256){Ze=h,p=null;break}else{var we=at-254;if(at>264){var k=at-257,Pe=dp[k];we=yi(s,h,(1<<Pe)-1)+mp[k],h+=Pe}var Ae=v[Jl(s,h)&Ve],Ue=Ae>>4;Ae||wi(3),h+=Ae&15;var Me=d_[Ue];if(Ue>3){var Pe=hp[Ue];Me+=Jl(s,h)&(1<<Pe)-1,h+=Pe}if(h>m){l&&wi(0);break}a&&c(f+131072);var qe=f+we;if(f<Me){var Fe=r-Me,tt=Math.min(Me,qe);for(Fe+f<0&&wi(3);f<tt;++f)t[f]=n[Fe+f]}for(;f<qe;++f)t[f]=t[f-Me]}}e.l=p,e.p=Ze,e.b=f,e.f=d,p&&(d=1,e.m=y,e.d=v,e.n=g)}while(!d);return f!=t.length&&o?m_(t,0,f):t.subarray(0,f)},x_=new hi(0),y_=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&wi(6,"invalid zlib data"),(s[1]>>5&1)==1&&wi(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function Ra(s,e){return v_(s.subarray(y_(s),-4),{i:2},e,e)}var w_=typeof TextDecoder<"u"&&new TextDecoder,__=0;try{w_.decode(x_,{stream:!0}),__=1}catch{}class b_ extends Tw{constructor(e){super(e),this.type=xn}parse(e){const A=Math.pow(2.7182818,2.2);function E(u,x){let w=0;for(let C=0;C<65536;++C)(C==0||u[C>>3]&1<<(C&7))&&(x[w++]=C);const S=w-1;for(;w<65536;)x[w++]=0;return S}function k(u){for(let x=0;x<16384;x++)u[x]={},u[x].len=0,u[x].lit=0,u[x].p=null}const K={l:0,c:0,lc:0};function ne(u,x,w,S,C){for(;w<u;)x=x<<8|oe(S,C),w+=8;w-=u,K.l=x>>w&(1<<u)-1,K.c=x,K.lc=w}const re=new Array(59);function ve(u){for(let w=0;w<=58;++w)re[w]=0;for(let w=0;w<65537;++w)re[u[w]]+=1;let x=0;for(let w=58;w>0;--w){const S=x+re[w]>>1;re[w]=x,x=S}for(let w=0;w<65537;++w){const S=u[w];S>0&&(u[w]=S|re[S]++<<6)}}function ie(u,x,w,S,C,z){const q=x;let se=0,te=0;for(;S<=C;S++){if(q.value-x.value>w)return!1;ne(6,se,te,u,q);const ue=K.l;if(se=K.c,te=K.lc,z[S]=ue,ue==63){if(q.value-x.value>w)throw new Error("Something wrong with hufUnpackEncTable");ne(8,se,te,u,q);let ce=K.l+6;if(se=K.c,te=K.lc,S+ce>C+1)throw new Error("Something wrong with hufUnpackEncTable");for(;ce--;)z[S++]=0;S--}else if(ue>=59){let ce=ue-59+2;if(S+ce>C+1)throw new Error("Something wrong with hufUnpackEncTable");for(;ce--;)z[S++]=0;S--}}ve(z)}function Ee(u){return u&63}function de(u){return u>>6}function Me(u,x,w,S){for(;x<=w;x++){const C=de(u[x]),z=Ee(u[x]);if(C>>z)throw new Error("Invalid table entry");if(z>14){const q=S[C>>z-14];if(q.len)throw new Error("Invalid table entry");if(q.lit++,q.p){const se=q.p;q.p=new Array(q.lit);for(let te=0;te<q.lit-1;++te)q.p[te]=se[te]}else q.p=new Array(1);q.p[q.lit-1]=x}else if(z){let q=0;for(let se=1<<14-z;se>0;se--){const te=S[(C<<14-z)+q];if(te.len||te.p)throw new Error("Invalid table entry");te.len=z,te.lit=x,q++}}}return!0}const Ne={c:0,lc:0};function Ve(u,x,w,S){u=u<<8|oe(w,S),x+=8,Ne.c=u,Ne.lc=x}const Ze={c:0,lc:0};function at(u,x,w,S,C,z,q,se,te){if(u==x){S<8&&(Ve(w,S,C,z),w=Ne.c,S=Ne.lc),S-=8;let ue=w>>S;if(ue=new Uint8Array([ue])[0],se.value+ue>te)return!1;const ce=q[se.value-1];for(;ue-- >0;)q[se.value++]=ce}else if(se.value<te)q[se.value++]=u;else return!1;Ze.c=w,Ze.lc=S}function we(u){return u&65535}function Pe(u){const x=we(u);return x>32767?x-65536:x}const Ae={a:0,b:0};function Ue(u,x){const w=Pe(u),C=Pe(x),z=w+(C&1)+(C>>1),q=z,se=z-C;Ae.a=q,Ae.b=se}function qe(u,x){const w=we(u),S=we(x),C=w-(S>>1)&65535,z=S+C-32768&65535;Ae.a=z,Ae.b=C}function Fe(u,x,w,S,C,z,q){const se=q<16384,te=w>C?C:w;let ue=1,ce,ge;for(;ue<=te;)ue<<=1;for(ue>>=1,ce=ue,ue>>=1;ue>=1;){ge=0;const Ie=ge+z*(C-ce),Oe=z*ue,Y=z*ce,Z=S*ue,pe=S*ce;let xe,rt,$e,Wt;for(;ge<=Ie;ge+=Y){let Rt=ge;const pt=ge+S*(w-ce);for(;Rt<=pt;Rt+=pe){const Vt=Rt+Z,yt=Rt+Oe,Ut=yt+Z;se?(Ue(u[Rt+x],u[yt+x]),xe=Ae.a,$e=Ae.b,Ue(u[Vt+x],u[Ut+x]),rt=Ae.a,Wt=Ae.b,Ue(xe,rt),u[Rt+x]=Ae.a,u[Vt+x]=Ae.b,Ue($e,Wt),u[yt+x]=Ae.a,u[Ut+x]=Ae.b):(qe(u[Rt+x],u[yt+x]),xe=Ae.a,$e=Ae.b,qe(u[Vt+x],u[Ut+x]),rt=Ae.a,Wt=Ae.b,qe(xe,rt),u[Rt+x]=Ae.a,u[Vt+x]=Ae.b,qe($e,Wt),u[yt+x]=Ae.a,u[Ut+x]=Ae.b)}if(w&ue){const Vt=Rt+Oe;se?Ue(u[Rt+x],u[Vt+x]):qe(u[Rt+x],u[Vt+x]),xe=Ae.a,u[Vt+x]=Ae.b,u[Rt+x]=xe}}if(C&ue){let Rt=ge;const pt=ge+S*(w-ce);for(;Rt<=pt;Rt+=pe){const Vt=Rt+Z;se?Ue(u[Rt+x],u[Vt+x]):qe(u[Rt+x],u[Vt+x]),xe=Ae.a,u[Vt+x]=Ae.b,u[Rt+x]=xe}}ce=ue,ue>>=1}return ge}function tt(u,x,w,S,C,z,q,se,te){let ue=0,ce=0;const ge=q,Ie=Math.trunc(S.value+(C+7)/8);for(;S.value<Ie;)for(Ve(ue,ce,w,S),ue=Ne.c,ce=Ne.lc;ce>=14;){const Y=ue>>ce-14&16383,Z=x[Y];if(Z.len)ce-=Z.len,at(Z.lit,z,ue,ce,w,S,se,te,ge),ue=Ze.c,ce=Ze.lc;else{if(!Z.p)throw new Error("hufDecode issues");let pe;for(pe=0;pe<Z.lit;pe++){const xe=Ee(u[Z.p[pe]]);for(;ce<xe&&S.value<Ie;)Ve(ue,ce,w,S),ue=Ne.c,ce=Ne.lc;if(ce>=xe&&de(u[Z.p[pe]])==(ue>>ce-xe&(1<<xe)-1)){ce-=xe,at(Z.p[pe],z,ue,ce,w,S,se,te,ge),ue=Ze.c,ce=Ze.lc;break}}if(pe==Z.lit)throw new Error("hufDecode issues")}}const Oe=8-C&7;for(ue>>=Oe,ce-=Oe;ce>0;){const Y=x[ue<<14-ce&16383];if(Y.len)ce-=Y.len,at(Y.lit,z,ue,ce,w,S,se,te,ge),ue=Ze.c,ce=Ze.lc;else throw new Error("hufDecode issues")}return!0}function wt(u,x,w,S,C,z){const q={value:0},se=w.value,te=V(x,w),ue=V(x,w);w.value+=4;const ce=V(x,w);if(w.value+=4,te<0||te>=65537||ue<0||ue>=65537)throw new Error("Something wrong with HUF_ENCSIZE");const ge=new Array(65537),Ie=new Array(16384);k(Ie);const Oe=S-(w.value-se);if(ie(u,w,Oe,te,ue,ge),ce>8*(S-(w.value-se)))throw new Error("Something wrong with hufUncompress");Me(ge,te,ue,Ie),tt(ge,Ie,u,w,ce,ue,z,C,q)}function ct(u,x,w){for(let S=0;S<w;++S)x[S]=u[x[S]]}function dt(u){for(let x=1;x<u.length;x++){const w=u[x-1]+u[x]-128;u[x]=w}}function j(u,x){let w=0,S=Math.floor((u.length+1)/2),C=0;const z=u.length-1;for(;!(C>z||(x[C++]=u[w++],C>z));)x[C++]=u[S++]}function Gt(u){let x=u.byteLength;const w=new Array;let S=0;const C=new DataView(u);for(;x>0;){const z=C.getInt8(S++);if(z<0){const q=-z;x-=q+1;for(let se=0;se<q;se++)w.push(C.getUint8(S++))}else{const q=z;x-=2;const se=C.getUint8(S++);for(let te=0;te<q+1;te++)w.push(se)}}return w}function lt(u,x,w,S,C,z){let q=new DataView(z.buffer);const se=w[u.idx[0]].width,te=w[u.idx[0]].height,ue=3,ce=Math.floor(se/8),ge=Math.ceil(se/8),Ie=Math.ceil(te/8),Oe=se-(ge-1)*8,Y=te-(Ie-1)*8,Z={value:0},pe=new Array(ue),xe=new Array(ue),rt=new Array(ue),$e=new Array(ue),Wt=new Array(ue);for(let pt=0;pt<ue;++pt)Wt[pt]=x[u.idx[pt]],pe[pt]=pt<1?0:pe[pt-1]+ge*Ie,xe[pt]=new Float32Array(64),rt[pt]=new Uint16Array(64),$e[pt]=new Uint16Array(ge*64);for(let pt=0;pt<Ie;++pt){let Vt=8;pt==Ie-1&&(Vt=Y);let yt=8;for(let Ct=0;Ct<ge;++Ct){Ct==ge-1&&(yt=Oe);for(let Mt=0;Mt<ue;++Mt)rt[Mt].fill(0),rt[Mt][0]=C[pe[Mt]++],ht(Z,S,rt[Mt]),Ke(rt[Mt],xe[Mt]),bt(xe[Mt]);We(xe);for(let Mt=0;Mt<ue;++Mt)U(xe[Mt],$e[Mt],Ct*64)}let Ut=0;for(let Ct=0;Ct<ue;++Ct){const Mt=w[u.idx[Ct]].type;for(let sn=8*pt;sn<8*pt+Vt;++sn){Ut=Wt[Ct][sn];for(let An=0;An<ce;++An){const Xn=An*64+(sn&7)*8;q.setUint16(Ut+0*Mt,$e[Ct][Xn+0],!0),q.setUint16(Ut+2*Mt,$e[Ct][Xn+1],!0),q.setUint16(Ut+4*Mt,$e[Ct][Xn+2],!0),q.setUint16(Ut+6*Mt,$e[Ct][Xn+3],!0),q.setUint16(Ut+8*Mt,$e[Ct][Xn+4],!0),q.setUint16(Ut+10*Mt,$e[Ct][Xn+5],!0),q.setUint16(Ut+12*Mt,$e[Ct][Xn+6],!0),q.setUint16(Ut+14*Mt,$e[Ct][Xn+7],!0),Ut+=16*Mt}}if(ce!=ge)for(let sn=8*pt;sn<8*pt+Vt;++sn){const An=Wt[Ct][sn]+8*ce*2*Mt,Xn=ce*64+(sn&7)*8;for(let ki=0;ki<yt;++ki)q.setUint16(An+ki*2*Mt,$e[Ct][Xn+ki],!0)}}}const Rt=new Uint16Array(se);q=new DataView(z.buffer);for(let pt=0;pt<ue;++pt){w[u.idx[pt]].decoded=!0;const Vt=w[u.idx[pt]].type;if(w[pt].type==2)for(let yt=0;yt<te;++yt){const Ut=Wt[pt][yt];for(let Ct=0;Ct<se;++Ct)Rt[Ct]=q.getUint16(Ut+Ct*2*Vt,!0);for(let Ct=0;Ct<se;++Ct)q.setFloat32(Ut+Ct*2*Vt,J(Rt[Ct]),!0)}}}function ht(u,x,w){let S,C=1;for(;C<64;)S=x[u.value],S==65280?C=64:S>>8==255?C+=S&255:(w[C]=S,C++),u.value++}function Ke(u,x){x[0]=J(u[0]),x[1]=J(u[1]),x[2]=J(u[5]),x[3]=J(u[6]),x[4]=J(u[14]),x[5]=J(u[15]),x[6]=J(u[27]),x[7]=J(u[28]),x[8]=J(u[2]),x[9]=J(u[4]),x[10]=J(u[7]),x[11]=J(u[13]),x[12]=J(u[16]),x[13]=J(u[26]),x[14]=J(u[29]),x[15]=J(u[42]),x[16]=J(u[3]),x[17]=J(u[8]),x[18]=J(u[12]),x[19]=J(u[17]),x[20]=J(u[25]),x[21]=J(u[30]),x[22]=J(u[41]),x[23]=J(u[43]),x[24]=J(u[9]),x[25]=J(u[11]),x[26]=J(u[18]),x[27]=J(u[24]),x[28]=J(u[31]),x[29]=J(u[40]),x[30]=J(u[44]),x[31]=J(u[53]),x[32]=J(u[10]),x[33]=J(u[19]),x[34]=J(u[23]),x[35]=J(u[32]),x[36]=J(u[39]),x[37]=J(u[45]),x[38]=J(u[52]),x[39]=J(u[54]),x[40]=J(u[20]),x[41]=J(u[22]),x[42]=J(u[33]),x[43]=J(u[38]),x[44]=J(u[46]),x[45]=J(u[51]),x[46]=J(u[55]),x[47]=J(u[60]),x[48]=J(u[21]),x[49]=J(u[34]),x[50]=J(u[37]),x[51]=J(u[47]),x[52]=J(u[50]),x[53]=J(u[56]),x[54]=J(u[59]),x[55]=J(u[61]),x[56]=J(u[35]),x[57]=J(u[36]),x[58]=J(u[48]),x[59]=J(u[49]),x[60]=J(u[57]),x[61]=J(u[58]),x[62]=J(u[62]),x[63]=J(u[63])}function bt(u){const x=.5*Math.cos(.7853975),w=.5*Math.cos(3.14159/16),S=.5*Math.cos(3.14159/8),C=.5*Math.cos(3*3.14159/16),z=.5*Math.cos(5*3.14159/16),q=.5*Math.cos(3*3.14159/8),se=.5*Math.cos(7*3.14159/16),te=new Array(4),ue=new Array(4),ce=new Array(4),ge=new Array(4);for(let Ie=0;Ie<8;++Ie){const Oe=Ie*8;te[0]=S*u[Oe+2],te[1]=q*u[Oe+2],te[2]=S*u[Oe+6],te[3]=q*u[Oe+6],ue[0]=w*u[Oe+1]+C*u[Oe+3]+z*u[Oe+5]+se*u[Oe+7],ue[1]=C*u[Oe+1]-se*u[Oe+3]-w*u[Oe+5]-z*u[Oe+7],ue[2]=z*u[Oe+1]-w*u[Oe+3]+se*u[Oe+5]+C*u[Oe+7],ue[3]=se*u[Oe+1]-z*u[Oe+3]+C*u[Oe+5]-w*u[Oe+7],ce[0]=x*(u[Oe+0]+u[Oe+4]),ce[3]=x*(u[Oe+0]-u[Oe+4]),ce[1]=te[0]+te[3],ce[2]=te[1]-te[2],ge[0]=ce[0]+ce[1],ge[1]=ce[3]+ce[2],ge[2]=ce[3]-ce[2],ge[3]=ce[0]-ce[1],u[Oe+0]=ge[0]+ue[0],u[Oe+1]=ge[1]+ue[1],u[Oe+2]=ge[2]+ue[2],u[Oe+3]=ge[3]+ue[3],u[Oe+4]=ge[3]-ue[3],u[Oe+5]=ge[2]-ue[2],u[Oe+6]=ge[1]-ue[1],u[Oe+7]=ge[0]-ue[0]}for(let Ie=0;Ie<8;++Ie)te[0]=S*u[16+Ie],te[1]=q*u[16+Ie],te[2]=S*u[48+Ie],te[3]=q*u[48+Ie],ue[0]=w*u[8+Ie]+C*u[24+Ie]+z*u[40+Ie]+se*u[56+Ie],ue[1]=C*u[8+Ie]-se*u[24+Ie]-w*u[40+Ie]-z*u[56+Ie],ue[2]=z*u[8+Ie]-w*u[24+Ie]+se*u[40+Ie]+C*u[56+Ie],ue[3]=se*u[8+Ie]-z*u[24+Ie]+C*u[40+Ie]-w*u[56+Ie],ce[0]=x*(u[Ie]+u[32+Ie]),ce[3]=x*(u[Ie]-u[32+Ie]),ce[1]=te[0]+te[3],ce[2]=te[1]-te[2],ge[0]=ce[0]+ce[1],ge[1]=ce[3]+ce[2],ge[2]=ce[3]-ce[2],ge[3]=ce[0]-ce[1],u[0+Ie]=ge[0]+ue[0],u[8+Ie]=ge[1]+ue[1],u[16+Ie]=ge[2]+ue[2],u[24+Ie]=ge[3]+ue[3],u[32+Ie]=ge[3]-ue[3],u[40+Ie]=ge[2]-ue[2],u[48+Ie]=ge[1]-ue[1],u[56+Ie]=ge[0]-ue[0]}function We(u){for(let x=0;x<64;++x){const w=u[0][x],S=u[1][x],C=u[2][x];u[0][x]=w+1.5747*C,u[1][x]=w-.1873*S-.4682*C,u[2][x]=w+1.8556*S}}function U(u,x,w){for(let S=0;S<64;++S)x[w+S]=zd.toHalfFloat(T(u[S]))}function T(u){return u<=1?Math.sign(u)*Math.pow(Math.abs(u),2.2):Math.sign(u)*Math.pow(A,Math.abs(u)-1)}function $(u){return new DataView(u.array.buffer,u.offset.value,u.size)}function be(u){const x=u.viewer.buffer.slice(u.offset.value,u.offset.value+u.size),w=new Uint8Array(Gt(x)),S=new Uint8Array(w.length);return dt(w),j(w,S),new DataView(S.buffer)}function Te(u){const x=u.array.slice(u.offset.value,u.offset.value+u.size),w=Ra(x),S=new Uint8Array(w.length);return dt(w),j(w,S),new DataView(S.buffer)}function _e(u){const x=u.viewer,w={value:u.offset.value},S=new Uint16Array(u.columns*u.lines*(u.inputChannels.length*u.type)),C=new Uint8Array(8192);let z=0;const q=new Array(u.inputChannels.length);for(let Y=0,Z=u.inputChannels.length;Y<Z;Y++)q[Y]={},q[Y].start=z,q[Y].end=q[Y].start,q[Y].nx=u.columns,q[Y].ny=u.lines,q[Y].size=u.type,z+=q[Y].nx*q[Y].ny*q[Y].size;const se=Q(x,w),te=Q(x,w);if(te>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(se<=te)for(let Y=0;Y<te-se+1;Y++)C[Y+se]=De(x,w);const ue=new Uint16Array(65536),ce=E(C,ue),ge=V(x,w);wt(u.array,x,w,ge,S,z);for(let Y=0;Y<u.inputChannels.length;++Y){const Z=q[Y];for(let pe=0;pe<q[Y].size;++pe)Fe(S,Z.start+pe,Z.nx,Z.size,Z.ny,Z.nx*Z.size,ce)}ct(ue,S,z);let Ie=0;const Oe=new Uint8Array(S.buffer.byteLength);for(let Y=0;Y<u.lines;Y++)for(let Z=0;Z<u.inputChannels.length;Z++){const pe=q[Z],xe=pe.nx*pe.size,rt=new Uint8Array(S.buffer,pe.end*2,xe*2);Oe.set(rt,Ie),Ie+=xe*2,pe.end+=xe}return new DataView(Oe.buffer)}function Je(u){const x=u.array.slice(u.offset.value,u.offset.value+u.size),w=Ra(x),S=u.inputChannels.length*u.lines*u.columns*u.totalBytes,C=new ArrayBuffer(S),z=new DataView(C);let q=0,se=0;const te=new Array(4);for(let ue=0;ue<u.lines;ue++)for(let ce=0;ce<u.inputChannels.length;ce++){let ge=0;switch(u.inputChannels[ce].pixelType){case 1:te[0]=q,te[1]=te[0]+u.columns,q=te[1]+u.columns;for(let Oe=0;Oe<u.columns;++Oe){const Y=w[te[0]++]<<8|w[te[1]++];ge+=Y,z.setUint16(se,ge,!0),se+=2}break;case 2:te[0]=q,te[1]=te[0]+u.columns,te[2]=te[1]+u.columns,q=te[2]+u.columns;for(let Oe=0;Oe<u.columns;++Oe){const Y=w[te[0]++]<<24|w[te[1]++]<<16|w[te[2]++]<<8;ge+=Y,z.setUint32(se,ge,!0),se+=4}break}}return z}function X(u){const x=u.viewer,w={value:u.offset.value},S=new Uint8Array(u.columns*u.lines*(u.inputChannels.length*u.type*2)),C={version:me(x,w),unknownUncompressedSize:me(x,w),unknownCompressedSize:me(x,w),acCompressedSize:me(x,w),dcCompressedSize:me(x,w),rleCompressedSize:me(x,w),rleUncompressedSize:me(x,w),rleRawSize:me(x,w),totalAcUncompressedCount:me(x,w),totalDcUncompressedCount:me(x,w),acCompression:me(x,w)};if(C.version<2)throw new Error("EXRLoader.parse: "+$t.compression+" version "+C.version+" is unsupported");const z=new Array;let q=Q(x,w)-2;for(;q>0;){const Z=ee(x.buffer,w),pe=De(x,w),xe=pe>>2&3,rt=(pe>>4)-1,$e=new Int8Array([rt])[0],Wt=De(x,w);z.push({name:Z,index:$e,type:Wt,compression:xe}),q-=Z.length+3}const se=$t.channels,te=new Array(u.inputChannels.length);for(let Z=0;Z<u.inputChannels.length;++Z){const pe=te[Z]={},xe=se[Z];pe.name=xe.name,pe.compression=0,pe.decoded=!1,pe.type=xe.pixelType,pe.pLinear=xe.pLinear,pe.width=u.columns,pe.height=u.lines}const ue={idx:new Array(3)};for(let Z=0;Z<u.inputChannels.length;++Z){const pe=te[Z];for(let xe=0;xe<z.length;++xe){const rt=z[xe];pe.name==rt.name&&(pe.compression=rt.compression,rt.index>=0&&(ue.idx[rt.index]=Z),pe.offset=Z)}}let ce,ge,Ie;if(C.acCompressedSize>0)switch(C.acCompression){case 0:ce=new Uint16Array(C.totalAcUncompressedCount),wt(u.array,x,w,C.acCompressedSize,ce,C.totalAcUncompressedCount);break;case 1:const Z=u.array.slice(w.value,w.value+C.totalAcUncompressedCount),pe=Ra(Z);ce=new Uint16Array(pe.buffer),w.value+=C.totalAcUncompressedCount;break}if(C.dcCompressedSize>0){const Z={array:u.array,offset:w,size:C.dcCompressedSize};ge=new Uint16Array(Te(Z).buffer),w.value+=C.dcCompressedSize}if(C.rleRawSize>0){const Z=u.array.slice(w.value,w.value+C.rleCompressedSize),pe=Ra(Z);Ie=Gt(pe.buffer),w.value+=C.rleCompressedSize}let Oe=0;const Y=new Array(te.length);for(let Z=0;Z<Y.length;++Z)Y[Z]=new Array;for(let Z=0;Z<u.lines;++Z)for(let pe=0;pe<te.length;++pe)Y[pe].push(Oe),Oe+=te[pe].width*u.type*2;lt(ue,Y,te,ce,ge,S);for(let Z=0;Z<te.length;++Z){const pe=te[Z];if(!pe.decoded)switch(pe.compression){case 2:let xe=0,rt=0;for(let $e=0;$e<u.lines;++$e){let Wt=Y[Z][xe];for(let Rt=0;Rt<pe.width;++Rt){for(let pt=0;pt<2*pe.type;++pt)S[Wt++]=Ie[rt+pt*pe.width*pe.height];rt++}xe++}break;case 1:default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(S.buffer)}function ee(u,x){const w=new Uint8Array(u);let S=0;for(;w[x.value+S]!=0;)S+=1;const C=new TextDecoder().decode(w.slice(x.value,x.value+S));return x.value=x.value+S+1,C}function le(u,x,w){const S=new TextDecoder().decode(new Uint8Array(u).slice(x.value,x.value+w));return x.value=x.value+w,S}function he(u,x){const w=Se(u,x),S=V(u,x);return[w,S]}function Ce(u,x){const w=V(u,x),S=V(u,x);return[w,S]}function Se(u,x){const w=u.getInt32(x.value,!0);return x.value=x.value+4,w}function V(u,x){const w=u.getUint32(x.value,!0);return x.value=x.value+4,w}function oe(u,x){const w=u[x.value];return x.value=x.value+1,w}function De(u,x){const w=u.getUint8(x.value);return x.value=x.value+1,w}const me=function(u,x){let w;return"getBigInt64"in DataView.prototype?w=Number(u.getBigInt64(x.value,!0)):w=u.getUint32(x.value+4,!0)+Number(u.getUint32(x.value,!0)<<32),x.value+=8,w};function Le(u,x){const w=u.getFloat32(x.value,!0);return x.value+=4,w}function H(u,x){return zd.toHalfFloat(Le(u,x))}function J(u){const x=(u&31744)>>10,w=u&1023;return(u>>15?-1:1)*(x?x===31?w?NaN:1/0:Math.pow(2,x-15)*(1+w/1024):6103515625e-14*(w/1024))}function Q(u,x){const w=u.getUint16(x.value,!0);return x.value+=2,w}function fe(u,x){return J(Q(u,x))}function B(u,x,w,S){const C=w.value,z=[];for(;w.value<C+S-1;){const q=ee(x,w),se=Se(u,w),te=De(u,w);w.value+=3;const ue=Se(u,w),ce=Se(u,w);z.push({name:q,pixelType:se,pLinear:te,xSampling:ue,ySampling:ce})}return w.value+=1,z}function W(u,x){const w=Le(u,x),S=Le(u,x),C=Le(u,x),z=Le(u,x),q=Le(u,x),se=Le(u,x),te=Le(u,x),ue=Le(u,x);return{redX:w,redY:S,greenX:C,greenY:z,blueX:q,blueY:se,whiteX:te,whiteY:ue}}function ye(u,x){const w=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],S=De(u,x);return w[S]}function He(u,x){const w=Se(u,x),S=Se(u,x),C=Se(u,x),z=Se(u,x);return{xMin:w,yMin:S,xMax:C,yMax:z}}function it(u,x){const w=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],S=De(u,x);return w[S]}function st(u,x){const w=["ENVMAP_LATLONG","ENVMAP_CUBE"],S=De(u,x);return w[S]}function Bt(u,x){const w=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],S=["ROUND_DOWN","ROUND_UP"],C=V(u,x),z=V(u,x),q=De(u,x);return{xSize:C,ySize:z,levelMode:w[q&15],roundingMode:S[q>>4]}}function Qt(u,x){const w=Le(u,x),S=Le(u,x);return[w,S]}function Sn(u,x){const w=Le(u,x),S=Le(u,x),C=Le(u,x);return[w,S,C]}function si(u,x,w,S,C){if(S==="string"||S==="stringvector"||S==="iccProfile")return le(x,w,C);if(S==="chlist")return B(u,x,w,C);if(S==="chromaticities")return W(u,w);if(S==="compression")return ye(u,w);if(S==="box2i")return He(u,w);if(S==="envmap")return st(u,w);if(S==="tiledesc")return Bt(u,w);if(S==="lineOrder")return it(u,w);if(S==="float")return Le(u,w);if(S==="v2f")return Qt(u,w);if(S==="v3f")return Sn(u,w);if(S==="int")return Se(u,w);if(S==="rational")return he(u,w);if(S==="timecode")return Ce(u,w);if(S==="preview")return w.value+=C,"skipped";w.value+=C}function nn(u,x){const w=Math.log2(u);return x=="ROUND_DOWN"?Math.floor(w):Math.ceil(w)}function On(u,x,w){let S=0;switch(u.levelMode){case"ONE_LEVEL":S=1;break;case"MIPMAP_LEVELS":S=nn(Math.max(x,w),u.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return S}function cn(u,x,w,S){const C=new Array(u);for(let z=0;z<u;z++){const q=1<<z;let se=x/q|0;S=="ROUND_UP"&&se*q<x&&(se+=1);const te=Math.max(se,1);C[z]=(te+w-1)/w|0}return C}function Zt(){const u=this,x=u.offset,w={value:0};for(let S=0;S<u.tileCount;S++){const C=Se(u.viewer,x),z=Se(u.viewer,x);x.value+=8,u.size=V(u.viewer,x);const q=C*u.blockWidth,se=z*u.blockHeight;u.columns=q+u.blockWidth>u.width?u.width-q:u.blockWidth,u.lines=se+u.blockHeight>u.height?u.height-se:u.blockHeight;const te=u.columns*u.totalBytes,ce=u.size<u.lines*te?u.uncompress(u):$(u);x.value+=u.size;for(let ge=0;ge<u.lines;ge++){const Ie=ge*u.columns*u.totalBytes;for(let Oe=0;Oe<u.inputChannels.length;Oe++){const Y=$t.channels[Oe].name,Z=u.channelByteOffsets[Y]*u.columns,pe=u.decodeChannels[Y];if(pe===void 0)continue;w.value=Ie+Z;const xe=(u.height-(1+se+ge))*u.outLineWidth;for(let rt=0;rt<u.columns;rt++){const $e=xe+(rt+q)*u.outputChannels+pe;u.byteArray[$e]=u.getter(ce,w)}}}}}function Tn(){const u=this,x=u.offset,w={value:0};for(let S=0;S<u.height/u.blockHeight;S++){const C=Se(u.viewer,x)-$t.dataWindow.yMin;u.size=V(u.viewer,x),u.lines=C+u.blockHeight>u.height?u.height-C:u.blockHeight;const z=u.columns*u.totalBytes,se=u.size<u.lines*z?u.uncompress(u):$(u);x.value+=u.size;for(let te=0;te<u.blockHeight;te++){const ue=S*u.blockHeight,ce=te+u.scanOrder(ue);if(ce>=u.height)continue;const ge=te*z,Ie=(u.height-1-ce)*u.outLineWidth;for(let Oe=0;Oe<u.inputChannels.length;Oe++){const Y=$t.channels[Oe].name,Z=u.channelByteOffsets[Y]*u.columns,pe=u.decodeChannels[Y];if(pe!==void 0){w.value=ge+Z;for(let xe=0;xe<u.columns;xe++){const rt=Ie+xe*u.outputChannels+pe;u.byteArray[rt]=u.getter(se,w)}}}}}}function ri(u,x,w){const S={};if(u.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");S.version=u.getUint8(4);const C=u.getUint8(5);S.spec={singleTile:!!(C&2),longName:!!(C&4),deepFormat:!!(C&8),multiPart:!!(C&16)},w.value=8;let z=!0;for(;z;){const q=ee(x,w);if(q==0)z=!1;else{const se=ee(x,w),te=V(u,w),ue=si(u,x,w,se,te);ue===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${se}'.`):S[q]=ue}}if((C&-7)!=0)throw console.error("THREE.EXRHeader:",S),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return S}function jn(u,x,w,S,C){const z={size:0,viewer:x,array:w,offset:S,width:u.dataWindow.xMax-u.dataWindow.xMin+1,height:u.dataWindow.yMax-u.dataWindow.yMin+1,inputChannels:u.channels,channelByteOffsets:{},scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Mn};switch(u.compression){case"NO_COMPRESSION":z.blockHeight=1,z.uncompress=$;break;case"RLE_COMPRESSION":z.blockHeight=1,z.uncompress=be;break;case"ZIPS_COMPRESSION":z.blockHeight=1,z.uncompress=Te;break;case"ZIP_COMPRESSION":z.blockHeight=16,z.uncompress=Te;break;case"PIZ_COMPRESSION":z.blockHeight=32,z.uncompress=_e;break;case"PXR24_COMPRESSION":z.blockHeight=16,z.uncompress=Je;break;case"DWAA_COMPRESSION":z.blockHeight=32,z.uncompress=X;break;case"DWAB_COMPRESSION":z.blockHeight=256,z.uncompress=X;break;default:throw new Error("EXRLoader.parse: "+u.compression+" is unsupported")}const q={};for(const ce of u.channels)switch(ce.name){case"Y":case"R":case"G":case"B":case"A":q[ce.name]=!0,z.type=ce.pixelType}let se=!1;if(q.R&&q.G&&q.B)se=!q.A,z.outputChannels=4,z.decodeChannels={R:0,G:1,B:2,A:3};else if(q.Y)z.outputChannels=1,z.decodeChannels={Y:0};else throw new Error("EXRLoader.parse: file contains unsupported data channels.");if(z.type==1)switch(C){case Hn:z.getter=fe;break;case xn:z.getter=Q;break}else if(z.type==2)switch(C){case Hn:z.getter=Le;break;case xn:z.getter=H}else throw new Error("EXRLoader.parse: unsupported pixelType "+z.type+" for "+u.compression+".");z.columns=z.width;const te=z.width*z.height*z.outputChannels;switch(C){case Hn:z.byteArray=new Float32Array(te),se&&z.byteArray.fill(1,0,te);break;case xn:z.byteArray=new Uint16Array(te),se&&z.byteArray.fill(15360,0,te);break;default:console.error("THREE.EXRLoader: unsupported type: ",C);break}let ue=0;for(const ce of u.channels)z.decodeChannels[ce.name]!==void 0&&(z.channelByteOffsets[ce.name]=ue),ue+=ce.pixelType*2;if(z.totalBytes=ue,z.outLineWidth=z.width*z.outputChannels,u.lineOrder==="INCREASING_Y"?z.scanOrder=ce=>ce:z.scanOrder=ce=>z.height-1-ce,z.outputChannels==4?(z.format=ii,z.colorSpace=Mn):(z.format=Uo,z.colorSpace=Ji),u.spec.singleTile){z.blockHeight=u.tiles.ySize,z.blockWidth=u.tiles.xSize;const ce=On(u.tiles,z.width,z.height),ge=cn(ce,z.width,u.tiles.xSize,u.tiles.roundingMode),Ie=cn(ce,z.height,u.tiles.ySize,u.tiles.roundingMode);z.tileCount=ge[0]*Ie[0];for(let Oe=0;Oe<ce;Oe++)for(let Y=0;Y<Ie[Oe];Y++)for(let Z=0;Z<ge[Oe];Z++)me(x,S);z.decode=Zt.bind(z)}else{z.blockWidth=z.width;const ce=Math.ceil(z.height/z.blockHeight);for(let ge=0;ge<ce;ge++)me(x,S);z.decode=Tn.bind(z)}return z}const Yn={value:0},Kn=new DataView(e),wn=new Uint8Array(e),$t=ri(Kn,e,Yn),En=jn($t,Kn,wn,Yn,this.type);return En.decode(),{header:$t,width:En.width,height:En.height,data:En.byteArray,format:En.format,colorSpace:En.colorSpace,type:this.type}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){o.colorSpace=a.colorSpace,o.minFilter=un,o.magFilter=un,o.generateMipmaps=!1,o.flipY=!1,t&&t(o,a)}return super.load(e,r,n,i)}}const lo=new O;function ci(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();const c=.5*o/(o+a),d=1-lo.angleTo(s)/l;return Math.sign(lo[t])===1?d*c:a/(o+a)+c+c*(1-d)}class M_ extends Re{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,l=new O,c=new O(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,v=new O,y=.5/i;for(let g=0,m=0;g<d.length;g+=3,m+=2)switch(a.fromArray(d,g),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),d[g+0]=c.x*Math.sign(a.x)+l.x*r,d[g+1]=c.y*Math.sign(a.y)+l.y*r,d[g+2]=c.z*Math.sign(a.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:v.set(1,0,0),f[m+0]=ci(v,l,"z","y",r,n),f[m+1]=1-ci(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[m+0]=1-ci(v,l,"z","y",r,n),f[m+1]=1-ci(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[m+0]=1-ci(v,l,"x","z",r,e),f[m+1]=ci(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[m+0]=1-ci(v,l,"x","z",r,e),f[m+1]=1-ci(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[m+0]=1-ci(v,l,"x","y",r,e),f[m+1]=1-ci(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[m+0]=ci(v,l,"x","y",r,e),f[m+1]=1-ci(v,l,"y","x",r,t);break}}}const xt=(s,e,t,n,i,r,o,a)=>{const l=new N(new Re(s,e,t),n);return l.position.set(i,r,o),a.add(l),l},Ql=(s,e,t,n,i,r,o,a,l=.08)=>{const c=new N(new M_(s,e,t,2,l),n);return c.position.set(i,r,o),a.add(c),c},Jt=(s,e,t,n,i,r,o,a,l=14)=>{const c=new N(new Ye(s,e,t,l),n);return c.position.set(i,r,o),a.add(c),c};function S_(){const s=document.createElement("canvas");s.width=512,s.height=128;const e=s.getContext("2d");e.fillStyle="#e8eef0",e.font="bold 58px 'PingFang SC', sans-serif",e.textAlign="center",e.fillText("望 海",190,84),e.font="bold 58px sans-serif",e.fillText("07",390,84);const t=new ft(s);return t.colorSpace=ut,t}function Hh(s,e){let t=null;s.traverse(B=>{B.isGroup&&B.position.x<-10&&B.position.x>-24&&B.position.y<4&&B.children.length>6&&(!t||B.children.length>t.children.length)&&(t=B)}),t&&(t.visible=!1);const n=new _t;n.position.set(-23.5,1.2,0),s.add(n);const i=e.steel,r=e.rust,o=e.dark,a=new Ge({color:12833493,roughness:.46,metalness:.42,map:e.steelMap,normalMap:e.steelNormal,roughnessMap:e.steelRough}),l=new Ge({color:1583405,emissive:16766362,emissiveIntensity:.5,roughness:.2,metalness:.4}),c=new Ge({color:8885914,roughness:.6,metalness:.5,map:e.deckMap,normalMap:e.deckNormal,roughnessMap:e.deckRough}),d=document.createElement("canvas");d.width=1024,d.height=512;const h=d.getContext("2d"),f=h.createLinearGradient(0,0,0,512);f.addColorStop(0,"#c6d4d6"),f.addColorStop(.55,"#b7c6c9"),f.addColorStop(.82,"#8d9da1"),f.addColorStop(1,"#6f7d80"),h.fillStyle=f,h.fillRect(0,0,1024,512),h.strokeStyle="rgba(50,64,68,0.28)",h.lineWidth=2;for(let B=40;B<512;B+=66)h.beginPath(),h.moveTo(0,B),h.lineTo(1024,B),h.stroke();for(let B=0;B<1024;B+=128)h.beginPath(),h.moveTo(B,0),h.lineTo(B,512),h.stroke();h.fillStyle="rgba(38,50,54,0.35)";for(let B=42;B<512;B+=66)for(let W=8;W<1024;W+=22)h.fillRect(W,B-3,2,2);for(let B=0;B<26;B+=1){const W=Math.random()*1024,ye=20+Math.random()*300,He=3+Math.random()*10,it=80+Math.random()*170,st=h.createLinearGradient(0,ye,0,ye+it);st.addColorStop(0,`rgba(98,62,42,${.18+Math.random()*.3})`),st.addColorStop(.7,"rgba(82,52,36,0.12)"),st.addColorStop(1,"rgba(70,45,32,0)"),h.fillStyle=st,h.fillRect(W,ye,He,it)}for(let B=0;B<20;B+=1)h.fillStyle=`rgba(60,72,74,${.08+Math.random()*.15})`,h.fillRect(Math.random()*1024,Math.random()*512,8+Math.random()*30,3+Math.random()*12);const p=new ft(d);p.colorSpace=ut,p.wrapS=p.wrapT=Wn,p.repeat.set(1,1);const v=a.clone();v.map=p,v.normalMap=e.steelNormal,v.normalScale.set(.5,.5),v.roughnessMap=e.steelRough,e.steelAO&&(v.aoMap=e.steelAO,v.aoMapIntensity=.7),v.color.setHex(11977927),v.roughness=.58,v.metalness=.3;const y=32,g=-10.4,m=7.3,M=B=>B<.18?.12+2*Math.pow(B/.18,.6):B>.82?1.55+.55*Math.pow((1-B)/.18,.8):2.1,b=B=>1.3+.5*Math.pow(Math.max(0,1-B/.3),2)+.14*Math.pow(Math.max(0,(B-.8)/.2),2),_=[],F=[],R=[],D=[],G=[],A=[],E=[],k=[],K=[],ne=[];for(let B=0;B<y;B+=1){const W=B/(y-1),ye=g+(m-g)*W,He=M(W),it=b(W);_.push(ye,-1.3,He*.32,ye,-.45,He,ye,it,He*.985),_.push(ye,-1.3,-He*.32,ye,-.45,-He,ye,it,-He*.985);for(const st of[0,.5,1,0,.5,1])F.push(W*3,st);D.push(ye,it+.008,He*.985,ye,it+.008,-He*.985),G.push(W*4,1,W*4,0),E.push(ye,it,He*.985,ye,it+.45,He*.985,ye,it,-He*.985,ye,it+.45,-He*.985),K.push(ye,it+.46,He*.99,ye,it+.46,-He*.99)}for(let B=0;B<y-1;B+=1){const W=B*6,ye=(B+1)*6;R.push(W,ye,W+1,ye,ye+1,W+1),R.push(W+1,ye+1,W+2,ye+1,ye+2,W+2),R.push(W+3,W+4,ye+3,ye+3,W+4,ye+4),R.push(W+4,W+5,ye+4,ye+4,W+5,ye+5),R.push(W,W+3,ye,ye,W+3,ye+3);const He=B*2;A.push(He,He+2,He+1,He+1,He+2,He+3);const it=B*4;k.push(it,it+1,it+4,it+4,it+1,it+5),k.push(it+2,it+6,it+3,it+3,it+6,it+7);const st=B*2;ne.push(st,st+2,st+1,st+1,st+2,st+3)}const re=new Nt;re.setAttribute("position",new At(_,3)),re.setAttribute("uv",new At(F,2)),re.setIndex(R),re.computeVertexNormals(),e.steelAO&&re.attributes.uv&&re.setAttribute("uv2",re.attributes.uv);const ve=new N(re,v);n.add(ve);const ie=new Nt;ie.setAttribute("position",new At(D,3)),ie.setAttribute("uv",new At(G,2)),ie.setIndex(A),ie.computeVertexNormals();const Ee=new N(ie,c);n.add(Ee);const de=new Ge({color:12833236,roughness:.5,metalness:.4,side:vn}),Me=new Nt;Me.setAttribute("position",new At(E,3)),Me.setIndex(k),Me.computeVertexNormals(),n.add(new N(Me,de));const Ne=new Nt;Ne.setAttribute("position",new At(K,3)),Ne.setIndex(ne),Ne.computeVertexNormals(),n.add(new N(Ne,new Ge({color:1712678,roughness:.6,metalness:.6,side:vn})));const Ve=[],Ze=[];for(let B=0;B<y;B+=1){const W=B/(y-1),ye=g+(m-g)*W,He=M(W);Ve.push(ye,-1.02,He*.56,ye,-.72,He*.8,ye,-1.02,-He*.56,ye,-.72,-He*.8)}for(let B=0;B<y-1;B+=1){const W=B*4,ye=(B+1)*4;Ze.push(W,ye,W+1,ye,ye+1,W+1),Ze.push(W+2,W+3,ye+2,ye+2,W+3,ye+3)}const at=new Nt;at.setAttribute("position",new At(Ve,3)),at.setIndex(Ze),at.computeVertexNormals(),n.add(new N(at,new Ge({color:7031354,roughness:.86,metalness:.2,side:vn})));for(let B=-5.2;B<=5.2;B+=1.7)xt(.18,.13,.03,o,B,1.52,2.07,n),xt(.18,.13,.03,o,B,1.52,-2.07,n);const we=Jt(.2,.2,.8,i,-8.2,b(.12)+.35,0,n,10);we.rotation.x=Math.PI/2,xt(.7,.16,.5,o,-8.2,b(.12)+.2,0,n);for(let B=-6;B<=6;B+=1.7)for(const W of[-2.11,2.11])xt(.035,1.85,.02,o,B,-.05,W,n);for(const B of[-2.12,2.12]){xt(13.4,.025,.02,o,0,.72,B,n),xt(13.4,.025,.02,o,0,-.12,B,n);for(const W of[-4.6,-2.1,.6,3.2,5.4])xt(.055,1.1,.02,r,W,-.35,B*1.002,n);for(const W of[-5.2,-1.7,1.9,4.9]){const ye=Jt(.06,.06,.12,o,W,1.22,B*1.001,n,8);ye.rotation.x=Math.PI/2}}for(let B=0;B<12;B+=1){const W=new N(new In(.055,.018,5,8),o);W.position.set(-6.9+Math.sin(B*.7)*.04,.05-B*.11,2.24),W.rotation.y=B%2?Math.PI/2:0,n.add(W)}Jt(.028,.035,2.2,i,6.8,2.6,2,n,6);const Pe=new N(new ot(.85,.5),new Ge({color:11026994,roughness:.8,side:vn}));Pe.position.set(6.35,3.45,2),Pe.rotation.y=.2,n.add(Pe),n.userData.flag=Pe;const Ae=new N(new Or(.34,18),new Ge({color:659732,roughness:.8,metalness:.4}));Ae.position.set(-6.9,.28,2.115),n.add(Ae);const Ue=new N(new In(.2,.055,6,12),o);Ue.position.set(-6.9,.18,2.14),n.add(Ue);for(let B=0;B<4;B+=1)xt(.2,.045,.02,i,-5.6,-.5+B*.28,2.115,n);Ql(5.6,2.1,3.5,a,2,2.45,0,n,.1),Ql(4,1.7,3,a,2.1,4.25,-.05,n,.08),Ql(3.1,1.35,2.5,a,2.2,5.55,0,n,.07),xt(3.3,.18,2.7,o,2.2,6.3,0,n);for(const B of[-1.26,1.26])xt(2.5,.62,.04,l,2.2,5.6,B,n),xt(2.9,.5,.04,l,2.1,4.3,B*1.04,n);xt(.04,.62,2.2,l,3.78,5.6,0,n),xt(1.2,.18,3.4,a,2.4,6.1,0,n);for(const B of[-1.8,1.8])Jt(.035,.035,.9,i,2.4,6.6,B,n,6),xt(.05,.05,.9,i,2.4,7.02,B*.75,n);const qe=document.createElement("canvas");qe.width=512,qe.height=128;const Fe=qe.getContext("2d");Fe.fillStyle="#0a181c",Fe.fillRect(0,0,512,128);for(let B=0;B<8;B+=1){const W=6+B*63,ye=B!==2&&B!==5&&B!==6,He=Fe.createLinearGradient(0,0,0,128);ye?(He.addColorStop(0,"#ffe0a8"),He.addColorStop(.55,"#f3c07a"),He.addColorStop(1,"#8f6a44")):(He.addColorStop(0,"#163039"),He.addColorStop(1,"#0b1c22")),Fe.fillStyle=He,Fe.fillRect(W,8,54,112),Fe.strokeStyle="#22363b",Fe.lineWidth=5,Fe.strokeRect(W,8,54,112),B===3&&(Fe.fillStyle="rgba(10,18,22,0.85)",Fe.beginPath(),Fe.arc(W+30,72,15,0,Math.PI*2),Fe.fill(),Fe.fillRect(W+10,86,40,34))}const tt=new ft(qe);tt.colorSpace=ut;const wt=new Xe({map:tt});for(const B of[-1.267,1.267]){const W=new N(new ot(2.48,.6),wt);W.position.set(2.2,5.6,B>0?1.302:-1.302),W.rotation.y=B<0?Math.PI:0,n.add(W);const ye=new N(new ot(2.88,.48),wt);ye.position.set(2.1,4.3,B>0?1.348:-1.348),ye.rotation.y=B<0?Math.PI:0,n.add(ye)}const ct=new N(new ot(2.52,.64),wt);ct.position.set(2.2,5.63,1.39),ct.rotation.x=-.16,n.add(ct),xt(3.35,.09,.62,o,2.2,6,1.36,n);const dt=xt(3.2,.18,.14,a,2.2,6.13,1.62,n);dt.rotation.x=-.2,Jt(.12,.16,.25,o,4.35,6.3,1.35,n,10);const j=Jt(.2,.26,.4,i,4.35,6.55,1.35,n,12);j.rotation.x=Math.PI/2;const Gt=new N(new Or(.16,14),new Xe({color:16773583}));Gt.position.set(4.35,6.55,1.56),n.add(Gt);const lt=new ns(16773327,120,40,.35,.6,1.5);lt.position.set(4.35,6.55,1.5),lt.target.position.set(8,-1,12),n.add(lt,lt.target),n.userData.searchLight=lt,n.userData.searchTarget=lt.target;const ht=document.createElement("canvas");ht.width=64,ht.height=256;const Ke=ht.getContext("2d"),bt=Ke.createLinearGradient(0,0,0,256);bt.addColorStop(0,"rgba(255,245,210,0)"),bt.addColorStop(.12,"rgba(255,238,190,0.32)"),bt.addColorStop(.5,"rgba(255,225,170,0.12)"),bt.addColorStop(1,"rgba(255,220,160,0)"),Ke.fillStyle=bt,Ke.fillRect(0,0,64,256);const We=new ft(ht);We.colorSpace=ut;const U=new Xe({map:We,transparent:!0,opacity:.11,depthWrite:!1,blending:Xt,side:vn,fog:!1}),T=new N(new ot(1.8,1),U),$=new O(0,1,0),be=()=>{const B=new O(4.35,6.55,1.5),W=lt.target.position.clone(),ye=W.clone().sub(B),He=ye.length();T.position.copy(B).add(W).multiplyScalar(.5),T.quaternion.setFromUnitVectors($,ye.normalize()),T.scale.set(1,He,1)};be(),n.add(T),n.userData.searchBeam=T,n.userData.aimBeam=be;const Te=new N(new ot(2.2,.58),wt);Te.position.set(3.83,5.6,0),Te.rotation.y=Math.PI/2,n.add(Te);for(const B of[1,2.1,3.2])for(const W of[-1.79,1.79]){const ye=new N(new ot(.44,.3),wt);ye.position.set(B,4.7,W),ye.rotation.y=W<0?Math.PI:0,n.add(ye)}const _e=new mn(16765594,4,7,2);_e.position.set(2.2,5.4,0),n.add(_e);for(const B of[-1.285,1.285]){for(let W=0;W<3;W+=1)xt(2.3,.025,.02,o,2.2,5.42+W*.14,B,n);for(const W of[.95,3.45])xt(.1,.62,.03,new Ge({color:9273192,roughness:.9}),W,5.6,B*1.002,n)}for(const B of[-1.28,1.28]){for(const W of[1.35,1.75,2.15,2.55,2.95])xt(.05,.64,.03,o,W,5.6,B,n);xt(2.56,.05,.03,o,2.2,5.6,B,n);for(const W of[1.4,1.95,2.5,3])xt(.05,.52,.03,o,W,4.3,B*1.04,n)}for(const B of[-1.78,1.78]){for(const[W,ye]of[[.6,3.3],[3.3,3.3]])xt(.5,1,.04,o,W,ye,B,n),xt(.44,.44,.02,l,W,ye+.2,B*1.005,n);for(const W of[1,2.1,3.2])xt(.44,.3,.02,l,W,4.7,B,n)}Jt(.14,.18,2.1,o,-.35,4.35,1.92,n,10),Jt(.22,.22,.12,r,-.35,5.43,1.92,n,10),xt(.5,.06,.06,i,-.35,5.55,1.92,n),Jt(.52,.62,2.4,o,-1.1,3.85,1.15,n,14),Jt(.64,.64,.16,r,-1.1,4.3,1.15,n,14),Jt(.64,.64,.13,a,-1.1,4.56,1.15,n,14),Jt(.55,.55,.12,o,-1.1,5.1,1.15,n,14);for(const[B,W]of[[-1.3,-1.35],[1.3,-.85]]){const ye=new Lo(new Nt().setFromPoints([new O(-1.1,4.9,1.15),new O(W,3,B)]),new Ur({color:1055004,transparent:!0,opacity:.7}));n.add(ye)}Jt(.09,.12,6.2,i,1,6.7,-.2,n,8),xt(2.5,.06,.06,i,1,8.2,-.2,n);const Je=xt(.08,.55,1.6,a,1,9.3,-.2,n);Je.rotation.x=.1,Je.userData.spin=.55,xt(.05,.05,1.2,i,1,8.8,-.2,n);const X=new _t;X.position.set(-3.8,1.45,.4),Jt(.22,.3,1.6,o,0,.8,0,X,10),xt(.18,.18,2.8,i,.9,2,0,X).rotation.z=-.28,Jt(.03,.03,1.4,o,2.2,1.55,0,X,6),xt(.5,.18,.5,o,2.2,.85,0,X),n.add(X),xt(1,.45,1,o,-4.4,1.7,-1.1,n),Jt(.28,.28,.9,i,-4.4,1.95,-1.1,n,12).rotation.z=Math.PI/2;for(const[B,W]of[[.2,1.2],[2.4,1.2],[.2,-1.2],[2.4,-1.2]])xt(.7,.06,.55,i,B,1.48,W,n);for(const B of[-1.1,1.1]){const W=Jt(.14,.18,.7,i,4.6,3.1,B,n,10);W.rotation.x=Math.PI/2}const ee=new _t;ee.position.set(5.4,1.45,-1.2),Jt(.16,.22,1.1,o,0,.55,0,ee,8);const le=xt(.14,.14,2.4,i,0,1.25,-.8,ee);le.rotation.x=-.42,Jt(.02,.02,1.1,o,0,1,-1.8,ee,5),xt(.28,.12,.28,o,0,.42,-1.8,ee),n.add(ee);for(const B of[1.3,2.5]){const W=Jt(.22,.22,.9,new Ge({color:14934486,roughness:.6}),B,6.42,-.75,n,12);W.rotation.z=Math.PI/2}xt(.4,.25,.4,o,3.2,6.3,-.7,n);const he=Jt(.14,.18,.45,i,.6,6.25,-.5,n,8);he.rotation.x=Math.PI/2;for(let B=0;B<2;B+=1){xt(2.3,1.1,1.25,B?r:i,-5.8+B*2.5,2,.5,n);for(let W=-.9;W<=.9;W+=.3)xt(.04,1.02,1.27,o,-5.8+B*2.5+W,2,.5,n)}const Ce=new N(new $a(.28,1.2,4,8),new Ge({color:13130303,roughness:.55}));Ce.rotation.z=Math.PI/2,Ce.position.set(4.8,3.7,-1.85),n.add(Ce),xt(1.6,.08,.5,i,4.8,3.35,-1.7,n);for(const B of[-2.02,2.02]){for(let W=-6.5;W<=6.5;W+=.8)Jt(.022,.022,.8,i,W,1.85,B,n,6);xt(13,.025,.025,i,0,2.25,B,n),xt(13,.025,.025,i,0,1.85,B,n)}for(const B of[-6,-3,0,3,6]){const W=new N(new Lt(.055,8,6),new Xe({color:16767392}));W.position.set(B,2.3,2.05),n.add(W)}for(let B=-5.5;B<=5.5;B+=1.4)xt(.18,.16,.04,l,B,.5,2.13,n);const Se=new N(new ot(3,.75),new Xe({map:S_(),transparent:!0}));Se.position.set(-1.6,.1,2.16),n.add(Se);for(const[B,W]of[[-2.2,.9],[3.1,.9]])xt(.62,.95,.03,o,B,W,2.115,n),xt(.5,.8,.02,i,B,W,2.13,n),xt(.05,.16,.04,o,B+.18,W,2.15,n);const V=new N(new In(.24,.06,8,18),new Ge({color:13658674,roughness:.65}));V.position.set(5.1,2.65,2.06),V.rotation.x=Math.PI/2,n.add(V);for(let B=0;B<4;B+=1){const W=new N(new Re(.1,.055,.02),new Xe({color:15262936}));W.position.set(5.1+Math.cos(B*Math.PI/2)*.24,2.65+Math.sin(B*Math.PI/2)*.24,2.075),W.rotation.z=B*Math.PI/2,n.add(W)}xt(.42,.34,.24,r,.7,1.58,-1.7,n),xt(.46,.04,.26,o,.7,1.76,-1.7,n);for(let B=0;B<6;B+=1)xt(.9,.08,.26,i,4.85,1.45+B*.25,1.55-B*.03,n);for(const B of[1,2.1]){const W=xt(.04,1.6,.04,i,5.32,2.2,B,n);W.rotation.z=-.2}const oe=new Ur({color:1055004,transparent:!0,opacity:.7});for(const B of[-7.2,6.2]){const W=[new O(1,8.2,-.2),new O(B*.5,6.4,0),new O(B,2.8,0)],ye=new Nt().setFromPoints(W);n.add(new Lo(ye,oe))}const De=document.createElement("canvas");De.width=64,De.height=256;const me=De.getContext("2d");me.clearRect(0,0,64,256);for(let B=0;B<14;B+=1){const W=8+Math.random()*48,ye=1+Math.random()*4,He=40+Math.random()*190,it=me.createLinearGradient(0,0,0,He);it.addColorStop(0,`rgba(86,52,34,${.35+Math.random()*.3})`),it.addColorStop(.65,`rgba(74,44,30,${.18+Math.random()*.2})`),it.addColorStop(1,"rgba(60,38,26,0)"),me.fillStyle=it,me.fillRect(W,0,ye,He)}const Le=new ft(De);Le.colorSpace=ut;const H=new Xe({map:Le,transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(const[B,W,ye]of[[-5.2,2.145,1],[-1.4,2.145,1],[2.8,2.145,1],[5.6,2.145,1],[-3.2,-2.145,-1],[1.6,-2.145,-1],[4.4,-2.145,-1]]){const He=new N(new ot(.35,1.9),H);He.position.set(B,-.25,W),He.rotation.y=ye>0?0:Math.PI,He.rotation.z=(Math.random()-.5)*.04,n.add(He)}for(const[B,W,ye]of[[.6,3.2,1.79],[3.2,3.6,1.79],[1.8,4.9,1.32]]){const He=new N(new ot(.26,1.1),H);He.position.set(B,W,ye),n.add(He)}const J=new N(new Lt(.1,8,6),new Xe({color:16726570}));J.position.set(2.2,7.05,0),J.userData.blink=0,n.add(J);const Q=new N(new Lt(.09,8,6),new Xe({color:6029211}));Q.position.set(-8.3,1.8,0),Q.userData.blink=1.7,n.add(Q);const fe=new mn(16766624,10,9,2);return fe.position.set(2.2,5.2,2.2),n.add(fe),n}class T_ extends N{constructor(e,t={}){super(e),this.isWater=!0;const n=this,i=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,c=t.waterNormals!==void 0?t.waterNormals:null,d=t.sunDirection!==void 0?t.sunDirection:new O(.70707,.70707,0),h=new Qe(t.sunColor!==void 0?t.sunColor:16777215),f=new Qe(t.waterColor!==void 0?t.waterColor:8355711),p=t.eye!==void 0?t.eye:new O(0,0,0),v=t.distortionScale!==void 0?t.distortionScale:20,y=t.side!==void 0?t.side:Di,g=t.fog!==void 0?t.fog:!1,m=new vs,M=new O,b=new O,_=new O,F=new vt,R=new O(0,0,-1),D=new Dt,G=new O,A=new O,E=new Dt,k=new vt,K=new Nn,ne=new bn(i,r),re={name:"MirrorShader",uniforms:Gn.merge([je.fog,je.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new vt},sunColor:{value:new Qe(8355711)},sunDirection:{value:new O(.70707,.70707,0)},eye:{value:new O},waterColor:{value:new Qe(5592405)}}]),vertexShader:`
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
				}`},ve=new Kt({name:re.name,uniforms:Gn.clone(re.uniforms),vertexShader:re.vertexShader,fragmentShader:re.fragmentShader,lights:!0,side:y,fog:g});ve.uniforms.mirrorSampler.value=ne.texture,ve.uniforms.textureMatrix.value=k,ve.uniforms.alpha.value=a,ve.uniforms.time.value=l,ve.uniforms.normalSampler.value=c,ve.uniforms.sunColor.value=h,ve.uniforms.waterColor.value=f,ve.uniforms.sunDirection.value=d,ve.uniforms.distortionScale.value=v,ve.uniforms.eye.value=p,n.material=ve,n.onBeforeRender=function(ie,Ee,de){if(b.setFromMatrixPosition(n.matrixWorld),_.setFromMatrixPosition(de.matrixWorld),F.extractRotation(n.matrixWorld),M.set(0,0,1),M.applyMatrix4(F),G.subVectors(b,_),G.dot(M)>0)return;G.reflect(M).negate(),G.add(b),F.extractRotation(de.matrixWorld),R.set(0,0,-1),R.applyMatrix4(F),R.add(_),A.subVectors(b,R),A.reflect(M).negate(),A.add(b),K.position.copy(G),K.up.set(0,1,0),K.up.applyMatrix4(F),K.up.reflect(M),K.lookAt(A),K.far=de.far,K.updateMatrixWorld(),K.projectionMatrix.copy(de.projectionMatrix),k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(K.projectionMatrix),k.multiply(K.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(M,b),m.applyMatrix4(K.matrixWorldInverse),D.set(m.normal.x,m.normal.y,m.normal.z,m.constant);const Me=K.projectionMatrix;E.x=(Math.sign(D.x)+Me.elements[8])/Me.elements[0],E.y=(Math.sign(D.y)+Me.elements[9])/Me.elements[5],E.z=-1,E.w=(1+Me.elements[10])/Me.elements[14],D.multiplyScalar(2/D.dot(E)),Me.elements[2]=D.x,Me.elements[6]=D.y,Me.elements[10]=D.z+1-o,Me.elements[14]=D.w,p.setFromMatrixPosition(de.matrixWorld);const Ne=ie.getRenderTarget(),Ve=ie.xr.enabled,Ze=ie.shadowMap.autoUpdate;n.visible=!1,ie.xr.enabled=!1,ie.shadowMap.autoUpdate=!1,ie.setRenderTarget(ne),ie.state.buffers.depth.setMask(!0),ie.autoClear===!1&&ie.clear(),ie.render(Ee,K),n.visible=!0,ie.xr.enabled=Ve,ie.shadowMap.autoUpdate=Ze,ie.setRenderTarget(Ne);const at=de.viewport;at!==void 0&&ie.state.viewport(at)}}}function Gh(s,e){if(e===o0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Wc||e===Pf){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Wc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class E_ extends Ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new L_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new H_(t)}),this.register(function(t){return new G_(t)}),this.register(function(t){return new V_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new O_(t)}),this.register(function(t){return new F_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new k_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new z_(t)}),this.register(function(t){return new B_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new W_(t)}),this.register(function(t){return new X_(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=_o.extractUrlBase(e);o=_o.resolveURL(c,this.path)}else o=_o.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Tu(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(d){t(d),r.manager.itemEnd(e)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===vp){try{o[Pt.KHR_BINARY_GLTF]=new q_(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new r2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],f=r.extensionsRequired||[];switch(h){case Pt.KHR_MATERIALS_UNLIT:o[h]=new R_;break;case Pt.KHR_DRACO_MESH_COMPRESSION:o[h]=new j_(r,this.dracoLoader);break;case Pt.KHR_TEXTURE_TRANSFORM:o[h]=new Y_;break;case Pt.KHR_MESH_QUANTIZATION:o[h]=new K_;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function A_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class C_{constructor(e){this.parser=e,this.name=Pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new Qe(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],Mn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Er(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new mn(d),c.distance=h;break;case"spot":c=new ns(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class R_{constructor(){this.name=Pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xe}extendParams(e,t,n){const i=[];e.color=new Qe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ut))}return Promise.all(i)}}class P_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class L_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}}class I_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class D_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class N_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Qe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class U_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class O_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Qe().setRGB(a[0],a[1],a[2],Mn),Promise.all(r)}}class F_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class k_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Qe().setRGB(a[0],a[1],a[2],Mn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ut)),Promise.all(r)}}class B_{constructor(e){this.parser=e,this.name=Pt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class z_{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class H_{constructor(e){this.parser=e,this.name=Pt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class G_{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class V_{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class W_{constructor(e){this.name=Pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,d=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(d*h);return o.decodeGltfBuffer(new Uint8Array(p),d,h,f,i.mode,i.filter),p})})}else return null}}class X_{constructor(e){this.name=Pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],f=c[0].count,p=[];for(const v of h){const y=new vt,g=new O,m=new pi,M=new O(1,1,1),b=new Jy(v.geometry,v.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&M.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,y.compose(g,m,M));for(const _ in l)if(_==="_COLOR_0"){const F=l[_];b.instanceColor=new jc(F.array,F.itemSize,F.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&v.geometry.setAttribute(_,l[_]);jt.prototype.copy.call(b,v),this.parser.assignFinalMaterial(b),p.push(b)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}}const vp="glTF",co=12,Vh={JSON:1313821514,BIN:5130562};class q_{constructor(e){this.name=Pt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-co,r=new DataView(e,co);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Vh.JSON){const c=new Uint8Array(e,co+o,a);this.content=n.decode(c)}else if(l===Vh.BIN){const c=co+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class j_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const d in o){const h=$c[d]||d.toLowerCase();a[h]=o[d]}for(const d in e.attributes){const h=$c[d]||d.toLowerCase();if(o[d]!==void 0){const f=n.accessors[e.attributes[d]],p=Ar[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,f){i.decodeDracoFile(d,function(p){for(const v in p.attributes){const y=p.attributes[v],g=l[v];g!==void 0&&(y.normalized=g)}h(p)},a,c,Mn,f)})})}}class Y_{constructor(){this.name=Pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class K_{constructor(){this.name=Pt.KHR_MESH_QUANTIZATION}}class xp extends Fo{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=i-t,h=(n-t)/d,f=h*h,p=f*h,v=e*c,y=v-c,g=-2*p+3*f,m=p-f,M=1-g,b=m-f+h;for(let _=0;_!==a;_++){const F=o[y+_+a],R=o[y+_+l]*d,D=o[v+_+a],G=o[v+_]*d;r[_]=M*F+b*R+g*D+m*G}return r}}const Z_=new pi;class J_ extends xp{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Z_.fromArray(r).normalize().toArray(r),r}}const di={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wh={9728:en,9729:un,9984:wf,9985:La,9986:ho,9987:Li},Xh={33071:Pi,33648:Ba,10497:Wn},$l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$c={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q_={CUBICSPLINE:void 0,LINEAR:Co,STEP:Ao},ec={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ge({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Di})),s.DefaultMaterial}function Os(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function e2(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function t2(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function n2(s){let e;const t=s.extensions&&s.extensions[Pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tc(t.attributes):e=s.indices+":"+tc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tc(s.targets[n]);return e}function tc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function eu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function i2(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const s2=new vt;class r2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new op(this.options.manager):this.textureLoader=new Rw(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Os(r,a,i),Ki(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,d]of o.children.entries())r(d,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Pt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(_o.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=$l[i.type],a=Ar[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ln(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=$l[i.type],c=Ar[i.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0;let y,g;if(p&&p!==h){const m=Math.floor(f/p),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let b=t.cache.get(M);b||(y=new c(a,m*p,i.count*p/d),b=new Kf(y,p/d),t.cache.add(M,b)),g=new Po(b,l,f%p/d,v)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),g=new ln(y,l,v);if(i.sparse!==void 0){const m=$l.SCALAR,M=Ar[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,F=new M(o[1],b,i.sparse.count*m),R=new c(o[2],_,i.sparse.count*l);a!==null&&(g=new ln(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let D=0,G=F.length;D<G;D++){const A=F[D];if(g.setX(A,R[D*l]),l>=2&&g.setY(A,R[D*l+1]),l>=3&&g.setZ(A,R[D*l+2]),l>=4&&g.setW(A,R[D*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=v}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return d.magFilter=Wh[f.magFilter]||un,d.minFilter=Wh[f.minFilter]||Li,d.wrapS=Xh[f.wrapS]||Wn,d.wrapT=Xh[f.wrapT]||Wn,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==en&&d.minFilter!==un,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let v=f;t.isImageBitmapLoader===!0&&(v=function(y){const g=new tn(y);g.needsUpdate=!0,f(g)}),t.load(_o.resolveURL(h,r.path),v,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Ki(h,o),h.userData.mimeType=o.mimeType||i2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Pt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Hs,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ur,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ge}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Pt.KHR_MATERIALS_UNLIT]){const h=i[Pt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Qe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Mn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ut)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vn);const d=r.alphaMode||ec.OPAQUE;if(d===ec.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===ec.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xe&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Xe&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xe){const h=r.emissiveFactor;a.emissive=new Qe().setRGB(h[0],h[1],h[2],Mn)}return r.emissiveTexture!==void 0&&o!==Xe&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ut)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Ki(h,r),t.associations.set(h,{materials:e}),r.extensions&&Os(i,h,r),h})}createUniqueName(e){const t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return qh(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],d=n2(c),h=i[d];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Pt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=qh(new Nt,c,t),i[d]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const d=o[l].material===void 0?$_(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let p=0,v=d.length;p<v;p++){const y=d[p],g=o[p];let m;const M=c[p];if(g.mode===di.TRIANGLES||g.mode===di.TRIANGLE_STRIP||g.mode===di.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Yy(y,M):new N(y,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===di.TRIANGLE_STRIP?m.geometry=Gh(m.geometry,Pf):g.mode===di.TRIANGLE_FAN&&(m.geometry=Gh(m.geometry,Wc));else if(g.mode===di.LINES)m=new _u(y,M);else if(g.mode===di.LINE_STRIP)m=new Lo(y,M);else if(g.mode===di.LINE_LOOP)m=new Qy(y,M);else if(g.mode===di.POINTS)m=new Tr(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&t2(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ki(m,r),g.extensions&&Os(i,m,g),t.assignFinalMaterial(m),h.push(m)}for(let p=0,v=h.length;p<v;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Os(i,h[0],r),h[0];const f=new _t;r.extensions&&Os(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,v=h.length;p<v;p++)f.add(h[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nn(ws.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Za(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,d=o.length;c<d;c++){const h=o[c];if(h){a.push(h);const f=new vt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wu(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let h=0,f=i.channels.length;h<f;h++){const p=i.channels[h],v=i.samplers[p.sampler],y=p.target,g=y.node,m=i.parameters!==void 0?i.parameters[v.input]:v.input,M=i.parameters!==void 0?i.parameters[v.output]:v.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(v),d.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const f=h[0],p=h[1],v=h[2],y=h[3],g=h[4],m=[];for(let M=0,b=f.length;M<b;M++){const _=f[M],F=p[M],R=v[M],D=y[M],G=g[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const A=n._createAnimationTracks(_,F,R,D,G);if(A)for(let E=0;E<A.length;E++)m.push(A[E])}return new Zc(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,d=a.length;c<d;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const d=c[0],h=c[1],f=c[2];f!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(f,s2)});for(let p=0,v=h.length;p<v;p++)d.add(h[p]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(r.isBone===!0?d=new Jf:c.length>1?d=new _t:c.length===1?d=c[0]:d=new jt,d!==c[0])for(let h=0,f=c.length;h<f;h++)d.add(c[h]);if(r.name&&(d.userData.name=r.name,d.name=o),Ki(d,r),r.extensions&&Os(n,d,r),r.matrix!==void 0){const h=new vt;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new _t;n.name&&(r.name=i.createUniqueName(n.name)),Ki(r,n),n.extensions&&Os(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,h=l.length;d<h;d++)r.add(l[d]);const c=d=>{const h=new Map;for(const[f,p]of i.associations)(f instanceof mi||f instanceof tn)&&h.set(f,p);return d.traverse(f=>{const p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];gs[r.path]===gs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(gs[r.path]){case gs.weights:c=Fr;break;case gs.rotation:c=kr;break;case gs.position:case gs.scale:c=Br;break;default:switch(n.itemSize){case 1:c=Fr;break;case 2:case 3:default:c=Br;break}break}const d=i.interpolation!==void 0?Q_[i.interpolation]:Co,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const v=new c(l[f]+"."+gs[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=eu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof kr?J_:xp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function o2(s,e,t){const n=e.attributes,i=new Un;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){const d=eu(Ar[a.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,l=new O;for(let c=0,d=r.length;c<d;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],p=f.min,v=f.max;if(p!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),f.normalized){const y=eu(Ar[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Ui;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function qh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=$c[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return It.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),Ki(s,e),o2(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?e2(s,e.targets,t):s})}function yp(s){const e=new Map,t=new Map,n=s.clone();return wp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function wp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)wp(s.children[n],e.children[n],t)}const kn=Bs("assets/textures"),_p=new op;function Bn(s,e=[1,1],t=!1){return new Promise(n=>{_p.load(s,i=>{i.wrapS=i.wrapT=Wn,i.repeat.set(e[0],e[1]),i.anisotropy=4,t&&(i.colorSpace=ut),n(i)},void 0,()=>n(null))})}function a2(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createImageData(128,128),n=(r,o)=>Math.sin(r*.19+o*.07)*.5+Math.sin(r*.05-o*.23)*.35+Math.sin((r+o)*.11)*.15;for(let r=0;r<128;r+=1)for(let o=0;o<128;o+=1){const a=(r*128+o)*4,l=n(o+1,r)-n(o-1,r),c=n(o,r+1)-n(o,r-1);t.data[a]=128+l*90,t.data[a+1]=128+c*90,t.data[a+2]=255,t.data[a+3]=255}e.putImageData(t,0,0);const i=new ft(s);return i.wrapS=i.wrapT=Wn,i.repeat.set(18,18),i}const l2=(()=>{const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(.55,"rgba(0,0,0,0.28)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new ft(s)})();function Pn(s,e,t,n,i,r=.5){const o=new N(new ot(i*2,i*2),new Xe({map:l2,transparent:!0,opacity:r,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.set(e,t,n),s.add(o),o}function c2(){const s=document.createElement("canvas");s.width=512,s.height=64;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"rgba(255,210,150,0)"),t.addColorStop(.35,"rgba(255,220,170,0.45)"),t.addColorStop(.48,"rgba(255,245,220,0.9)"),t.addColorStop(.52,"rgba(255,245,220,0.9)"),t.addColorStop(.65,"rgba(255,220,170,0.45)"),t.addColorStop(1,"rgba(255,210,150,0)"),e.fillStyle=t,e.fillRect(0,0,512,64);for(const[i,r,o]of[[150,10,.16],[360,6,.12],[430,14,.08]]){const a=e.createRadialGradient(i,32,0,i,32,r);a.addColorStop(0,`rgba(255,215,165,${o})`),a.addColorStop(1,"rgba(255,215,165,0)"),e.fillStyle=a,e.fillRect(i-r,32-r,r*2,r*2)}const n=new ft(s);return n.colorSpace=ut,n}const u2=c2();function uo(s,e,t,n,i=8,r=.28){const o=new ui(new ti({map:u2,color:16767400,transparent:!0,opacity:r,blending:Xt,depthWrite:!1,fog:!1}));o.position.set(e,t,n),o.scale.set(i,i*.14,1),s.add(o)}async function nc(s,e,t={}){try{const{x:n=0,y:i=0,z:r=0,ry:o=0,size:a=1.2,tint:l=1}=t,c=await _n(e),d=yp(c.scene),f=new Un().setFromObject(c.scene).getSize(new O);d.scale.setScalar(a/Math.max(f.x,f.y,f.z)),d.rotation.y=o;const p=new Un().setFromObject(d);return d.position.set(n,i-p.min.y,r),d.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0,v.material&&(v.material.envMapIntensity=.6,v.material.color&&v.material.color.multiplyScalar(l)))}),s.add(d),d}catch{return null}}async function d2(s,e={}){try{const{x:t=0,y:n=0,z:i=0,ry:r=0,height:o=1.8}=e,a=await _n("soldier-hd.glb"),l=a.scene,d=new Un().setFromObject(l).getSize(new O).y||2;l.scale.setScalar(o/d);const h=new Un().setFromObject(l);l.position.set(t,n-h.min.y,i),l.rotation.y=r,s.add(l);const f=a.animations.find(v=>/idle/i.test(v.name))||a.animations[0];if(f){const v=new cp(l);v.clipAction(f).play(),v.update(.4)}l.updateMatrixWorld(!0),s.updateMatrixWorld(!0);const p=[];if(l.traverse(v=>{if(!v.isSkinnedMesh)return;v.skeleton.update();const y=v.geometry.clone(),g=y.attributes.position,m=new O;for(let _=0;_<g.count;_+=1)m.fromBufferAttribute(g,_),v.applyBoneTransform(_,m),m.applyMatrix4(v.matrixWorld),g.setXYZ(_,m.x,m.y,m.z);y.deleteAttribute("skinIndex"),y.deleteAttribute("skinWeight"),y.computeVertexNormals();const M=v.material.clone();M.color&&M.color.multiplyScalar(.8),M.envMapIntensity=.6;const b=new N(y,M);b.castShadow=!0,p.push(b)}),l.visible=!1,p.forEach(v=>s.add(v)),e.worker){const v=new Ge({color:14201418,roughness:.4,metalness:.15}),y=new N(new Lt(.17,14,8,0,Math.PI*2,0,Math.PI*.58),v);y.position.set(t,n+1.62,i),s.add(y);const g=new N(new Ye(.24,.24,.025,14),v);g.position.set(t,n+1.61,i),s.add(g);const m=new Ge({color:13197871,roughness:.65,emissive:5905672,emissiveIntensity:.08}),M=new N(new Re(.38,.42,.24),m);M.position.set(t,n+1.18,i),M.rotation.y=r,s.add(M);for(const b of[.08,-.08]){const _=new N(new Re(.39,.035,.25),new Ge({color:13227732,roughness:.7}));_.position.set(t,n+1.18+b,i),_.rotation.y=r,s.add(_)}}return Pn(s,t,n+.015,i,.55,.45),p.length}catch{return 0}}async function jh(s,e={}){try{const{x:t=0,y:n=0,z:i=0,ry:r=0}=e,a=(await _n("michelle.glb")).scene,c=new Un().setFromObject(a).getSize(new O).y||1.66;a.scale.setScalar(1.68/c);const d=new Un().setFromObject(a);a.position.set(t,n-d.min.y,i),a.rotation.y=r;const h=new pi;a.traverse(p=>{p.isBone&&(p.name.endsWith("LeftArm")&&(h.setFromAxisAngle(new O(0,0,1),-1.3),p.quaternion.premultiply(h)),p.name.endsWith("RightArm")&&(h.setFromAxisAngle(new O(0,0,1),1.3),p.quaternion.premultiply(h)))}),s.add(a),a.updateMatrixWorld(!0),s.updateMatrixWorld(!0);const f=[];if(a.traverse(p=>{if(!p.isSkinnedMesh)return;p.skeleton.update();const v=p.geometry.clone(),y=v.attributes.position,g=new O;for(let b=0;b<y.count;b+=1)g.fromBufferAttribute(y,b),p.applyBoneTransform(b,g),g.applyMatrix4(p.matrixWorld),y.setXYZ(b,g.x,g.y,g.z);v.deleteAttribute("skinIndex"),v.deleteAttribute("skinWeight"),v.computeVertexNormals();const m=p.material.clone();m.envMapIntensity=.7,m.color&&m.color.multiplyScalar(.9);const M=new N(v,m);M.castShadow=!0,f.push(M)}),a.visible=!1,f.forEach(p=>s.add(p)),e.worker){const p=new Ge({color:14201418,roughness:.4,metalness:.15}),v=new N(new Lt(.17,14,8,0,Math.PI*2,0,Math.PI*.58),p);v.position.set(t,n+1.62,i),s.add(v);const y=new N(new Ye(.24,.24,.025,14),p);y.position.set(t,n+1.61,i),s.add(y);const g=new Ge({color:13197871,roughness:.65,emissive:5905672,emissiveIntensity:.08}),m=new N(new Re(.38,.42,.24),g);m.position.set(t,n+1.18,i),m.rotation.y=r,s.add(m);for(const M of[.08,-.08]){const b=new N(new Re(.39,.035,.25),new Ge({color:13227732,roughness:.7}));b.position.set(t,n+1.18+M,i),b.rotation.y=r,s.add(b)}}return Pn(s,t,n+.015,i,.55,.45),f.length}catch{return 0}}const h2=new E_,ic=new Map;function _n(s){const e=Bs(`assets/models/${s}`);return ic.has(e)||ic.set(e,new Promise((t,n)=>h2.load(e,t,void 0,n))),ic.get(e)}async function ei(s,e,t={}){const{x:n=0,y:i=0,z:r=0,ry:o=0,scale:a=1,height:l=1.72,walk:c=null}=t;try{const d=await _n(e),h=yp(d.scene),f=new Un().setFromObject(d.scene),p=f.getSize(new O).y||1.8,v=l/p*a;h.scale.setScalar(v),h.rotation.y=o,h.position.set(n,i-f.min.y*v,r),h.updateMatrixWorld(!0),h.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.frustumCulled=!1,m.material&&(m.material.envMapIntensity=.75))}),s.add(h);const y=c?d.animations.find(m=>m.name.endsWith("|Walk"))||d.animations.find(m=>/Walk/i.test(m.name))||d.animations[0]:d.animations.find(m=>m.name.endsWith("|Idle"))||d.animations.find(m=>/Idle_Neutral/.test(m.name))||d.animations[0];if(y){const m=new cp(h);m.clipAction(y).play(),m.setTime(Math.random()*y.duration),s.userData.mixers=s.userData.mixers||[],s.userData.mixers.push(m)}const g=Pn(s,n,i+.015,r,.62,.58);if(c){const[m,M]=c.from,[b,_]=c.to;h.position.x=m,h.position.z=M,h.rotation.y=Math.atan2(b-m,_-M),s.userData.walkers=s.userData.walkers||[],s.userData.walkers.push({root:h,shadow:g,ax:m,az:M,bx:b,bz:_,speed:c.speed||.55,t:Math.random()*.6,dir:1})}return h}catch(d){return console.warn("character model failed",e,d),null}}async function bp(s,e="dock"){var Te,_e,Je;const t=s.scene,n=s.renderer,i=s.camera;if(!t||!n)return null;const r=(window.__quality||(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"standard":"high"))==="standard",o=r?"1K":"2K",[a,l,c,d,h,f,p,v,y,g,m,M,b,_,F]=await Promise.all([Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_Color.jpg`,[8,8],!0),Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_NormalGL.jpg`,[8,8]),Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_Roughness.jpg`,[8,8]),Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_Metalness.jpg`,[8,8]),Bn(`${kn}/Metal064_${o}-JPG/Metal064_${o}-JPG_Color.jpg`,[3,3],!0),Bn(`${kn}/Metal064_${o}-JPG/Metal064_${o}-JPG_NormalGL.jpg`,[3,3]),Bn(`${kn}/Metal064_${o}-JPG/Metal064_${o}-JPG_Roughness.jpg`,[3,3]),Bn(`${kn}/CorrugatedSteel007A_${o}-JPG/CorrugatedSteel007A_${o}-JPG_Color.jpg`,[5,2],!0),Bn(`${kn}/CorrugatedSteel007A_${o}-JPG/CorrugatedSteel007A_${o}-JPG_NormalGL.jpg`,[5,2]),Bn(`${kn}/CorrugatedSteel007A_${o}-JPG/CorrugatedSteel007A_${o}-JPG_Roughness.jpg`,[5,2]),Bn(`${kn}/Concrete034_${o}-JPG/Concrete034_${o}-JPG_Color.jpg`,[6,6],!0),Bn(`${kn}/Concrete034_${o}-JPG/Concrete034_${o}-JPG_NormalGL.jpg`,[6,6]),Bn(`${kn}/Concrete034_${o}-JPG/Concrete034_${o}-JPG_Roughness.jpg`,[6,6]),r?Promise.resolve(null):Bn(`${kn}/DiamondPlate009_${o}-JPG/DiamondPlate009_${o}-JPG_AmbientOcclusion.jpg`,[8,8]),r?Promise.resolve(null):Bn(`${kn}/CorrugatedSteel007A_${o}-JPG/CorrugatedSteel007A_${o}-JPG_AmbientOcclusion.jpg`,[5,2])]);let R=null,D=await new Promise(X=>{new b_().load((window.__quality||(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"standard":"high"))==="standard"?Bs("assets/hdri/NightSkyHDRI003_1K_HDR.exr"):Bs("assets/hdri/NightSkyHDRI003_4K_HDR.exr"),ee=>{R=ee;const le=new Ga(n),he=le.fromEquirectangular(ee);le.dispose(),X(he.texture)},void 0,()=>X(null))});if((e==="dock"||e==="bridge")&&R){R.mapping=To,t.traverse(ee=>{var le,he;ee.isMesh&&((he=(le=ee.geometry)==null?void 0:le.parameters)==null?void 0:he.radius)===260&&(ee.visible=!1)});const X=new N(new Lt(e==="bridge"?105:235,48,24),new Xe({map:R,side:yn,fog:!1,color:9083552}));X.rotation.y=1.2,t.add(X),t.userData.nightSky=X}if(e==="dawn"){const X=document.createElement("canvas");X.width=512,X.height=256;const ee=X.getContext("2d"),le=ee.createLinearGradient(0,0,0,256);le.addColorStop(0,"#24384a"),le.addColorStop(.42,"#6d7f88"),le.addColorStop(.5,"#f2b57e"),le.addColorStop(.56,"#b98a6b"),le.addColorStop(1,"#1c2b31"),ee.fillStyle=le,ee.fillRect(0,0,512,256);const he=new ft(X);he.mapping=To,he.colorSpace=ut;const Ce=new Ga(n),Se=Ce.fromEquirectangular(he);he.dispose(),Ce.dispose(),D&&D.dispose(),R&&R.dispose(),D=Se.texture,t.environment=D,t.environmentIntensity=1.25}else D&&(t.environment=D,t.environmentIntensity=.85);const G=a2(),A=new Map,E=(X,ee,le,he,Ce,Se,V={})=>{var me,Le;if(!ee||!X.material)return;const oe=X.material.uuid;if(A.has(oe)){X.material=A.get(oe);return}V.ao&&((Le=(me=X.geometry)==null?void 0:me.attributes)!=null&&Le.uv)&&X.geometry.setAttribute("uv2",X.geometry.attributes.uv);const De=new Ge({map:ee,normalMap:le||null,roughnessMap:he||null,metalnessMap:Ce||null,aoMap:V.ao||null,aoMapIntensity:V.aoIntensity??.9,color:Se,roughness:V.roughness??.55,metalness:V.metalness??.55,envMapIntensity:V.env??1.1});le&&De.normalScale.set(V.normalScale??.55,V.normalScale??.55),A.set(oe,De),X.material=De};t.traverse(X=>{if(!X.isMesh||!X.material||!X.material.isMeshStandardMaterial||X.material.transparent||X.material.emissiveIntensity>1.2)return;const ee=X.material.color?X.material.color.getHex():0;if(ee===2898494||ee===3818566||ee===5464164)E(X,a,l,c,d,8885914,{roughness:.48,metalness:.66,normalScale:.7});else if(ee===13227736||ee===9413544||ee===14149608)E(X,v,y,g,null,12109513,{roughness:.52,metalness:.45,normalScale:.6,ao:F});else if(ee===5982517||ee===7162421||ee===7158572)E(X,h,f,p,null,10122593,{roughness:.72,metalness:.35});else if(ee===5597293||ee===6583418||ee===5071464)E(X,v,y,g,null,9675944,{roughness:.42,metalness:.7,ao:F});else if(ee===3556167||ee===2437688)E(X,m,M,b,null,9148570,{roughness:.78,metalness:.2});else if(ee===664880||ee===465701||ee===464155||ee===1716280){const le=X.material.clone();le.color.setHex(666166),le.roughness=e==="dawn"?.44:.58,le.metalness=e==="dawn"?.26:.18,le.envMapIntensity=.8,le.normalMap=G,le.normalScale.set(.35,.35),X.material=le}});let k=null;if(e==="dock"||e==="dawn"){let X=e==="dawn"?0:-.6;t.traverse(he=>{var Ce,Se,V;he.isMesh&&((V=(Se=(Ce=he.material)==null?void 0:Ce.color)==null?void 0:Se.getHex)==null?void 0:V.call(Se))===666166&&(X=he.position.y,he.visible=!1)});const ee=new ot(400,400),le=G.clone();le.needsUpdate=!0,k=new T_(ee,{textureWidth:384,textureHeight:384,waterNormals:le,sunDirection:e==="dawn"?new O(-.12,.08,-1).normalize():new O(-.4,.6,.6).normalize(),sunColor:e==="dawn"?16751445:1450795,waterColor:e==="dawn"?2308672:463898,distortionScale:e==="dawn"?4.2:5.2,fog:!0,alpha:1,eye:new O(0,5,10)}),k.rotation.x=-Math.PI/2,k.position.y=X+.02,k.material.uniforms.size.value=e==="dawn"?4:3,t.add(k)}n.toneMappingExposure=e==="dawn"?1.28:e==="tank"?1.55:1.5,t.fog.density=e==="dawn"?.0022:e==="bridge"?.014:e==="tank"?.05:.016;const K=new _t;t.add(K);const ne=(()=>{const X=document.createElement("canvas");X.width=X.height=32;const ee=X.getContext("2d"),le=ee.createRadialGradient(16,16,0,16,16,16);return le.addColorStop(0,"rgba(255,255,255,1)"),le.addColorStop(.4,"rgba(255,255,255,0.45)"),le.addColorStop(1,"rgba(255,255,255,0)"),ee.fillStyle=le,ee.fillRect(0,0,32,32),new ft(X)})(),re=new Nt,ve=new Float32Array(260*3);for(let X=0;X<260;X+=1)ve[X*3]=(Math.random()-.5)*60,ve[X*3+1]=Math.random()*14,ve[X*3+2]=(Math.random()-.5)*45;re.setAttribute("position",new ln(ve,3));const ie=new Tr(re,new Hs({color:10470348,size:.07,map:ne,transparent:!0,opacity:.1,depthWrite:!1,blending:Xt}));K.add(ie);const Ee=new Nt,de=new Float32Array(1200*3);for(let X=0;X<1200;X+=1)de[X*3]=(Math.random()-.5)*80,de[X*3+1]=Math.random()*30,de[X*3+2]=(Math.random()-.5)*70;Ee.setAttribute("position",new ln(de,3));const Me=(()=>{const X=document.createElement("canvas");X.width=16,X.height=64;const ee=X.getContext("2d"),le=ee.createLinearGradient(0,0,0,64);return le.addColorStop(0,"rgba(255,255,255,0)"),le.addColorStop(.35,"rgba(255,255,255,0.75)"),le.addColorStop(1,"rgba(255,255,255,0)"),ee.fillStyle=le,ee.fillRect(6,0,3,64),new ft(X)})(),Ne=new Hs({color:11455444,size:.32,map:Me,transparent:!0,opacity:0,depthWrite:!1}),Ve=new Tr(Ee,Ne);K.add(Ve);const Ze=e==="bridge",at=e==="dock"||Ze;Ze&&(Ne.opacity=.4),e==="dock"&&(Ne.opacity=.46);const we=(()=>{const X=document.createElement("canvas");X.width=1024,X.height=512;const ee=X.getContext("2d");ee.fillStyle="rgba(24,36,45,0.98)",ee.fillRect(0,0,1024,512);for(let he=0;he<220;he+=1){const Ce=Math.random()*1024,Se=10+Math.random()*330,V=40+Math.random()*160,oe=ee.createRadialGradient(Ce,Se,0,Ce,Se,V),De=Math.random()>.45,me=.16+Math.random()*.22;oe.addColorStop(0,De?`rgba(82,104,118,${me})`:`rgba(4,8,12,${me+.16})`),oe.addColorStop(.55,De?`rgba(42,58,70,${me*.5})`:`rgba(4,8,12,${me*.4})`),oe.addColorStop(1,"rgba(20,30,38,0)"),ee.fillStyle=oe,ee.fillRect(Ce-V,Se-V,V*2,V*2)}const le=new ft(X);return le.wrapS=Wn,le.colorSpace=ut,le})(),Pe=new Xe({map:we,side:yn,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),Ae=new N(new Lt(55,32,20),Pe);Ae.position.y=-6,t.add(Ae);const Ue=new lp(14675702,0);t.add(Ue);const qe=new Nt,Fe=new Float32Array(620*3);for(let X=0;X<620;X+=1){const ee=Math.random()*Math.PI*2,le=Math.random()*.92+.04,he=180;Fe[X*3]=Math.cos(ee)*Math.sqrt(1-le*le)*he,Fe[X*3+1]=le*he,Fe[X*3+2]=Math.sin(ee)*Math.sqrt(1-le*le)*he}qe.setAttribute("position",new ln(Fe,3));const tt=new Hs({color:14478578,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:e==="dawn"?0:.8,depthWrite:!1,fog:!1}),wt=new Tr(qe,tt);t.add(wt);let ct=5+Math.random()*5,dt=0;const j=t.fog?t.fog.color.clone():null,Gt=t.fog?t.fog.density:0,lt=[];if(e==="dock"){const X=new Ge({color:12109513,roughness:.5,metalness:.5,map:v,normalMap:y,roughnessMap:g}),ee=new Ge({color:10122593,roughness:.72,metalness:.35,map:h,normalMap:f,roughnessMap:p}),le=new Ge({color:1318692,roughness:.62,metalness:.55}),he=new Er(16756848,0);he.position.set(-30,18,-20),t.add(he),t.userData.dawnLight=he;const Ce=Hh(t,{steel:X,rust:ee,dark:le,steelMap:v,steelNormal:y,steelRough:g,deckMap:a,deckNormal:l,deckRough:c});t.userData.heroShip=Ce,Ce.traverse(P=>{var L;P.isMesh&&!((L=P.material)!=null&&L.transparent)&&(P.castShadow=!0)});for(const[P,L,ae,ke]of[[1.5,3.4,2,8]]){const et=new mn(16761466,ke,7,2);et.position.set(P,L,ae),Ce.add(et);const gt=new N(new Lt(.06,8,6),new Xe({color:16769200}));gt.position.set(P,L+.08,ae),Ce.add(gt)}t.traverse(P=>{var ae,ke;if(!P.isMesh||(ae=P.material)!=null&&ae.transparent)return;const L=(ke=P.geometry)==null?void 0:ke.parameters;L&&((L.width>=20||L.height>=10||L.radius>=10)&&(P.receiveShadow=!0),!r&&L.width<=9&&L.height<=9&&L.depth<=9&&(P.castShadow=!0))});const Se=new _t;t.add(Se);const V=X,oe=le;for(const P of[8.4,12.4])for(const L of[-7.2,-4.8]){const ae=new N(new Re(.22,8.2,.22),V);ae.position.set(P,5.1,L),Se.add(ae)}const De=new N(new Re(5.2,.28,.32),V);De.position.set(10.4,9.1,-6),Se.add(De);const me=new N(new Re(.6,.4,.7),oe);me.position.set(9.6,8.8,-6),Se.add(me);const Le=new N(new Ye(.02,.02,2.2,6),oe);Le.position.set(9.6,7.7,-6),Se.add(Le);const H=new _t;H.position.set(10.2,5.7,-6);const J=new N(new Re(3.2,2.2,2.3),new Ge({color:4612715,roughness:.7,metalness:.3,map:v,normalMap:y}));H.add(J);for(const P of[-1.1,0,1.1]){const L=new N(new Re(.05,2.15,2.34),le);L.position.set(P,0,0),H.add(L)}for(const P of[-1.3,1.3])for(const L of[-.9,.9]){const ae=new N(new Ye(.018,.018,2.9,5),le);ae.position.set(P,2.5,L),H.add(ae)}t.add(H),H.userData.swing=.12;const Q=new Ge({color:16769712,emissive:16757852,emissiveIntensity:2.2,roughness:.35,metalness:.2}),fe=new N(new Re(.7,.22,.32),Q);fe.position.set(10.4,8.85,-6),t.add(fe);const B=new ns(16761466,85,32,.58,.62,1.7);B.position.set(10.4,8.8,-6),B.target.position.set(2.5,0,2.5),t.add(B,B.target),t.userData.craneLoad=H;const W=new _t;W.position.set(6.2,1.4,4.8),W.rotation.y=.5;const ye=new N(new Re(1.1,.55,.62),new Ge({color:12884549,roughness:.6,metalness:.4}));ye.position.y=.42,W.add(ye);const He=new N(new Re(.1,1.5,.12),oe);He.position.set(-.45,1.1,0),W.add(He);for(const P of[-.32,.32]){const L=new N(new Ye(.16,.16,.08,10),oe);L.rotation.x=Math.PI/2,L.position.set(.3,.18,P),W.add(L)}Se.add(W);for(let P=0;P<3;P+=1){const L=new N(new Ye(.28,.28,.78,14),new Ge({color:P===1?8018491:4413276,roughness:.68,metalness:.42,map:h,normalMap:f}));L.position.set(5.4+P*.62,1.78,3.1+P%2*.56),Se.add(L);for(const ke of[-.24,.24]){const et=new N(new In(.285,.018,5,16),oe);et.rotation.x=Math.PI/2,et.position.set(L.position.x,L.position.y+ke,L.position.z),Se.add(et)}const ae=new N(new Ye(.275,.275,.025,14),oe);ae.position.set(L.position.x,L.position.y+.4,L.position.z),Se.add(ae)}for(let P=0;P<2;P+=1){const L=new N(new In(.42,.09,8,20),new Ge({color:2570301,roughness:.8}));L.rotation.x=Math.PI/2,L.position.set(-4.2+P*1.1,1.48,5.2),Se.add(L)}const it=new Ge({color:8359053,roughness:.86,metalness:.08,map:m,normalMap:M,roughnessMap:b}),st=new N(new Re(100,2.4,4.2),it);st.position.set(0,.1,-16.5),t.add(st);const Bt=new N(new Re(100,.24,4.6),it);Bt.position.set(0,1.42,-16.5),t.add(Bt);for(let P=-46;P<=46;P+=7.5){const L=new N(new Ye(.14,.18,.7,8),le);L.position.set(P,1.8,-15.2),t.add(L)}const Qt=new N(new Re(78,1.4,3.2),new Ge({color:660761,roughness:.95,metalness:.02}));Qt.position.set(-48,.1,-66),t.add(Qt);for(const[P,L]of[[-80,16726826],[-68,16761978],[-56,16761978],[-44,10477823],[-30,16761978]]){const ae=new N(new Lt(.08,6,5),new Xe({color:L}));ae.position.set(P,1.05,-65.5),t.add(ae)}for(let P=0;P<16;P+=1){const L=new N(new Lt(.09+P%3*.03,6,5),new Xe({color:P%4===0?14283263:16761723}));L.position.set(-58+P*7.6,1.2+P%4*.8,-52-P%3*2.5),t.add(L)}for(const[P,L,ae]of[[-9,11,16726820],[-30,7,3530890],[4,14,16761418]]){const ke=new N(new Ye(.24,.34,.7,10),le);ke.position.set(P,.25,L),t.add(ke);const et=new N(new Lt(.12,8,6),new Xe({color:ae}));et.position.set(P,.72,L),t.add(et)}const Sn=new Ge({color:2830900,roughness:.9}),si=(P,L,ae)=>{const ke=P.clone().lerp(L,.5);ke.y-=ae;const et=new Xa([P,ke,L]),gt=new N(new Io(et,18,.035,6,!1),Sn);t.add(gt)};si(new O(-31.3,2.7,2),new O(-14.3,1.25,8.6),1.1),si(new O(-16.9,2.7,1.8),new O(-14.2,1.25,8.8),.45);for(const P of[-14,-9,-3,3,9,14])for(const L of[8.8,-9.2]){const ae=new N(new Ye(.2,.26,.5,10),le);ae.position.set(P,1.3,L),t.add(ae);const ke=new N(new Ye(.3,.3,.1,10),le);ke.position.set(P,1.55,L),t.add(ke)}const nn=[new Ge({color:5600896,roughness:.65,metalness:.35,map:v,normalMap:y}),new Ge({color:9723978,roughness:.7,metalness:.3,map:h,normalMap:f})];for(let P=0;P<3;P+=1){const L=new N(new Re(5.6,2.5,2.3),nn[P%2]);L.position.set(-.5+P*3,2.25,-7.6),t.add(L)}for(let P=-13.5;P<=13.5;P+=3){const L=new N(new Re(.04,1.5,.03),le);L.position.set(P,.2,10.02),t.add(L)}const On=new N(new Re(29,.035,.03),le);On.position.set(0,.42,10.02),t.add(On);for(const P of[-10,-5.5,2.5,7.5,12]){const L=new N(new In(.26,.08,8,16),le);L.position.set(P,.35,10.18),t.add(L)}for(const P of[-2.2,-1.6]){const L=new N(new Ye(.025,.025,1.7,6),X);L.position.set(P,.15,10.16),t.add(L)}for(let P=-.5;P<=.8;P+=.22){const L=new N(new Re(.6,.035,.035),X);L.position.set(-1.9,P,10.16),t.add(L)}const cn=document.createElement("canvas");cn.width=256,cn.height=128;const Zt=cn.getContext("2d");Zt.clearRect(0,0,256,128),Zt.fillStyle="rgba(220,230,232,0.55)",Zt.font="bold 86px sans-serif",Zt.textAlign="center",Zt.textBaseline="middle",Zt.fillText("07",128,66);const Tn=new ft(cn);Tn.colorSpace=ut;const ri=new N(new ot(1.8,.9),new Xe({map:Tn,transparent:!0,depthWrite:!1}));ri.position.set(5.2,.25,10.04),t.add(ri);const jn=(()=>{const P=document.createElement("canvas");P.width=64,P.height=256;const L=P.getContext("2d"),ae=L.createLinearGradient(0,0,0,256);return ae.addColorStop(0,"rgba(255,214,156,0.75)"),ae.addColorStop(.35,"rgba(255,190,120,0.22)"),ae.addColorStop(1,"rgba(255,180,110,0)"),L.fillStyle=ae,L.fillRect(0,0,64,256),new ft(P)})(),Yn=new Xe({map:jn,transparent:!0,opacity:.3,blending:Xt,depthWrite:!1,side:vn});for(const[P,L,ae]of[[-12,8,5],[12,8,5],[-8,-8,4],[12,-8,4]]){const ke=new N(new ot(1.1,ae),Yn);ke.rotation.x=-Math.PI/2,ke.position.set(P,1.04,L+ae/2+.2),t.add(ke)}const Kn=new Xe({color:13214266,transparent:!0,opacity:.42,depthWrite:!1});for(let P=0;P<10;P+=1){const L=new N(new Re(1.1,.006,.1),Kn);L.position.set(-5+P*1.45,1.036,7.15),t.add(L)}for(let P=0;P<7;P+=1){const L=new N(new ot(.16,1.2),Kn);L.rotation.x=-Math.PI/2,L.rotation.z=.7,L.position.set(-1.2+P*.34,1.037,3.9),t.add(L)}const wn=document.createElement("canvas");wn.width=256,wn.height=128;const $t=wn.getContext("2d");$t.clearRect(0,0,256,128),$t.fillStyle="rgba(201,162,58,0.55)",$t.font="bold 92px sans-serif",$t.textAlign="center",$t.textBaseline="middle",$t.fillText("07",128,66);const En=new ft(wn);En.colorSpace=ut;const u=new N(new ot(2.2,1.1),new Xe({map:En,transparent:!0,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(7.2,1.038,4.6),t.add(u);const x=(()=>{const P=document.createElement("canvas");P.width=P.height=64;const L=P.getContext("2d");return L.strokeStyle="rgba(220,240,244,0.8)",L.lineWidth=2,L.beginPath(),L.arc(32,32,22,0,Math.PI*2),L.stroke(),L.strokeStyle="rgba(220,240,244,0.3)",L.beginPath(),L.arc(32,32,14,0,Math.PI*2),L.stroke(),new ft(P)})(),w=[];for(let P=0;P<34;P+=1){const L=new N(new ot(.26,.26),new Xe({map:x,transparent:!0,opacity:0,depthWrite:!1,blending:Xt}));L.rotation.x=-Math.PI/2,L.position.set(-13+Math.random()*26,1.041,-8+Math.random()*18),t.add(L),w.push({m:L,phase:Math.random()})}t.userData.splashes=w;const S=(()=>{const P=document.createElement("canvas");P.width=P.height=128;const L=P.getContext("2d");for(let ae=0;ae<22;ae+=1){const ke=20+Math.random()*88,et=20+Math.random()*88,gt=8+Math.random()*30,Ot=L.createRadialGradient(ke,et,0,ke,et,gt);Ot.addColorStop(0,`rgba(6,10,12,${.12+Math.random()*.18})`),Ot.addColorStop(1,"rgba(6,10,12,0)"),L.fillStyle=Ot,L.fillRect(ke-gt,et-gt,gt*2,gt*2)}return new ft(P)})(),C=new Xe({map:S,transparent:!0,opacity:.55,depthWrite:!1});for(const[P,L,ae]of[[3,6.5,2.2],[-5,5,1.6],[8,0,1.8],[-2,-4,2.4],[11,7,1.4]]){const ke=new N(new ot(ae*2,ae*2),C);ke.rotation.x=-Math.PI/2,ke.position.set(P,1.037,L),t.add(ke)}const z=(()=>{const P=document.createElement("canvas");P.width=P.height=128;const L=P.getContext("2d"),ae=L.createRadialGradient(64,64,0,64,64,64);ae.addColorStop(0,"rgba(255,244,214,1)"),ae.addColorStop(.18,"rgba(255,204,134,0.8)"),ae.addColorStop(.5,"rgba(255,170,90,0.18)"),ae.addColorStop(1,"rgba(255,160,80,0)"),L.fillStyle=ae,L.fillRect(0,0,128,128);const ke=new ft(P);return ke.colorSpace=ut,ke})(),q=(P,L,ae,ke,et=.85,gt=16762250)=>{const Ot=new ui(new ti({map:z,color:gt,transparent:!0,blending:Xt,depthWrite:!1,opacity:et}));Ot.position.set(P,L,ae),Ot.scale.set(ke,ke,1),t.add(Ot)};q(-12,3.55,-8,2.3,.6),q(-12,3.55,8,2.3,.6),q(12,3.55,-8,2.3,.6),q(12,3.55,8,2.3,.6),q(-8,6.2,-8,2.8,.55),uo(t,-8,6.2,-8,5.5,.11),uo(t,12,3.5,8,3,.07),uo(t,-12,3.5,8,2.8,.06);const se=new _t;se.position.set(1.4,1,4.6);for(let P=0;P<3;P+=1){const L=P/3*Math.PI*2,ae=new N(new Ye(.022,.028,1.3,6),le);ae.position.set(Math.cos(L)*.3,.62,Math.sin(L)*.3),ae.rotation.z=Math.cos(L)*.25,ae.rotation.x=-Math.sin(L)*.25,se.add(ae)}const te=new N(new Ye(.035,.045,.9,8),X);te.position.y=.75,se.add(te);const ue=new N(new Re(.34,.24,.2),new Ge({color:3754832,roughness:.5,metalness:.5}));ue.position.set(0,1.26,.04),ue.rotation.x=-.35,se.add(ue);const ce=new N(new ot(.18,.1),new Xe({color:16770488}));ce.position.set(0,1.24,.15),ce.rotation.x=-.35,se.add(ce);const ge=new mn(16758903,16,10,2);ge.position.set(0,1.35,.25),se.add(ge),t.add(se),Pn(t,1.4,1.035,4.6,.75,.4);const Ie=new N(new ot(5.2,5.2),new Xe({map:z,color:16763274,transparent:!0,opacity:.16,blending:Xt,depthWrite:!1}));Ie.rotation.x=-Math.PI/2,Ie.position.set(1.4,1.043,5.6),t.add(Ie);const Oe=new Ge({color:7034948,roughness:.85,metalness:.05}),Y=new Ge({color:5464159,roughness:.8,metalness:.1});for(const[P,L,ae,ke,et,gt]of[[-1.5,2.6,1.5,1,1.5,Oe],[.2,1.8,1.1,.8,1.1,Y],[1,3.2,.9,.65,1.3,Oe],[-3.2,1.2,1.2,.9,1,Y]]){const Ot=new N(new Re(ae,ke,et),gt);Ot.position.set(P,1+ke/2,L),t.add(Ot);const Ft=new N(new Re(ae*1.01,.05,et*.2),le);Ft.position.set(P,1+ke*.72,L),t.add(Ft)}for(let P=0;P<4;P+=1){const L=new N(new Re(1.5,.1,1.1),Oe);L.position.set(2.9,1.06+P*.12,1.2),t.add(L)}for(const[P,L]of[[-3.6,6],[.4,7.1],[8.2,8]]){const ae=new N(new _s(.16,.52,10),new Ge({color:13785642,roughness:.7}));ae.position.set(P,1.27,L),t.add(ae)}for(const[P,L,ae]of[[6,1,.55],[6.8,.3,.4]]){const ke=new N(new In(ae,.05,6,22),le);ke.rotation.x=Math.PI/2,ke.position.set(P,1.06,L),t.add(ke)}const Z=new _t;Z.position.set(8.6,1,2.6);const pe=new N(new Re(.9,.7,.55),new Ge({color:4152419,roughness:.6,metalness:.5}));pe.position.y=.55,Z.add(pe);for(const P of[-.2,.2]){const L=new N(new Ye(.12,.12,.06,8),le);L.rotation.x=Math.PI/2,L.position.set(.3,.12,P),Z.add(L)}t.add(Z);const xe=new N(new Ye(.26,.34,.8,12),le);xe.position.set(7.4,1.4,9.2),t.add(xe);const rt=new N(new Ye(.4,.4,.12,12),le);rt.position.set(7.4,1.82,9.2),t.add(rt);const $e=new Xa([new O(7.4,1.3,9.2),new O(5.2,.7,10.6),new O(1,1.1,7.2)]),Wt=new N(new Io($e,20,.04,6,!1),Sn);t.add(Wt);const Rt=new ns(16770760,20,28,.42,.7,1.8);Rt.position.set(-14,5.4,7.5),Rt.target.position.set(-23.5,1.6,0),t.add(Rt,Rt.target);const pt=(()=>{const P=document.createElement("canvas");P.width=P.height=64;const L=P.getContext("2d"),ae=L.createRadialGradient(32,32,0,32,32,32);return ae.addColorStop(0,"rgba(190,205,210,0.5)"),ae.addColorStop(.5,"rgba(150,168,176,0.16)"),ae.addColorStop(1,"rgba(140,160,170,0)"),L.fillStyle=ae,L.fillRect(0,0,64,64),new ft(P)})(),Vt=[];for(let P=0;P<12;P+=1){const L=new ui(new ti({map:pt,transparent:!0,depthWrite:!1,opacity:.2,color:7174010}));L.position.set(-24.6+(Math.random()-.5)*.5,5.4+P*.6,1.15+(Math.random()-.5)*.5),L.scale.setScalar(1.4+P*.36),t.add(L),Vt.push({sp:L,speed:.35+Math.random()*.25,phase:Math.random()*6})}t.userData.smokePuffs=Vt;const yt=new _t;yt.position.set(-16.9,1.72,0),yt.rotation.z=-.34;const Ut=new N(new Re(3.8,.12,1.15),new Ge({color:8161676,roughness:.6,metalness:.5,map:a,normalMap:l,roughnessMap:c}));yt.add(Ut);for(const P of[-.58,.58]){const L=new N(new Re(3.8,.05,.05),X);L.position.set(0,.62,P),yt.add(L);for(const ae of[-1.7,-.6,.5,1.6]){const ke=new N(new Ye(.025,.025,.75,6),X);ke.position.set(ae,.33,P),yt.add(ke)}}t.add(yt),q(-17.4,3.1,1,1.6,.6);for(const P of[-7,-3,2,6]){const L=new N(new Ye(.16,.16,.85,10),le);L.rotation.x=Math.PI/2,L.position.set(-15.1,.35,P),t.add(L)}const Ct=new Er(9425120,.8);Ct.position.set(-40,10,-24),t.add(Ct);const Mt=(()=>{const P=document.createElement("canvas");P.width=64,P.height=256;const L=P.getContext("2d"),ae=L.createLinearGradient(0,0,0,256);ae.addColorStop(0,"rgba(255,214,150,0)"),ae.addColorStop(.12,"rgba(255,206,132,0.85)"),ae.addColorStop(.55,"rgba(255,180,96,0.22)"),ae.addColorStop(1,"rgba(255,170,90,0)"),L.fillStyle=ae,L.fillRect(0,0,64,256);const ke=new ft(P);return ke.colorSpace=ut,ke})(),sn=(()=>{const P=document.createElement("canvas");P.width=P.height=128;const L=P.getContext("2d"),ae=L.createRadialGradient(64,64,0,64,64,64);return ae.addColorStop(0,"rgba(190,215,222,0.5)"),ae.addColorStop(.55,"rgba(170,200,210,0.12)"),ae.addColorStop(1,"rgba(160,190,200,0)"),L.fillStyle=ae,L.fillRect(0,0,128,128),new ft(P)})();for(let P=0;P<12;P+=1){const L=new ui(new ti({map:sn,transparent:!0,depthWrite:!1,opacity:.06}));L.position.set(-40+Math.random()*80,.5+Math.random()*1.2,-8+Math.random()*30),L.scale.set(14+Math.random()*12,2.2+Math.random()*1.4,1),t.add(L),lt.push({obj:L,speed:.18+Math.random()*.28})}const An=new Xe({map:Mt,transparent:!0,opacity:.42,blending:Xt,depthWrite:!1,side:vn});for(const[P,L,ae,ke]of[[-26,8,2.4,16],[-20,12,1.4,10],[-33,3,1.8,13],[22,6,1.5,11],[28,12,1.1,9]]){const et=new N(new ot(ae,ke),An);et.rotation.x=-Math.PI/2,et.position.set(P,-.54,L),t.add(et)}const ki=!((window.__quality||(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"standard":"high"))==="high");await Promise.all([_n("worker1.glb"),_n("worker2.glb"),_n("adventurer.glb"),_n("animated-woman.glb"),_n("business-man.glb"),_n("soldier.glb"),...ki?[]:[_n("michelle.glb")]]),ki?await ei(t,"worker2.glb",{x:-12.2,y:1.02,z:2.8,ry:-1.2,height:1.68}):await jh(t,{x:-12.2,y:1.02,z:2.8,ry:-1.2,worker:!0}),await ei(t,"business-man.glb",{x:3.4,y:1.02,z:-1.4,ry:2.6,height:1.78}),await ei(t,"adventurer.glb",{x:.6,y:1.02,z:.4,ry:-1.9,height:1.74}),await ei(t,"worker1.glb",{x:-22.6,y:2.62,z:2.5,ry:.2,height:1.76}),await ei(t,"worker2.glb",{x:-27.2,y:2.62,z:1.2,ry:1.1,height:1.66}),ki||await jh(t,{x:-10.6,y:1.02,z:4.8,ry:-1.25,worker:!0}),await ei(t,"worker1.glb",{x:-9,y:1.02,z:-8.4,height:1.74,walk:{from:[-9,-8.4],to:[9,-8.4],speed:.5}}),await ei(t,"worker2.glb",{x:9,y:1.02,z:8.4,height:1.66,walk:{from:[9,8.4],to:[-6,8.4],speed:.4}}),ki?await ei(t,"soldier.glb",{x:-13.2,y:1.02,z:-6.8,ry:1.25,height:1.72}):await d2(t,{x:-13.2,y:1.02,z:-6.8,ry:1.25,height:1.82}),await Promise.all([_n("crate.glb"),_n("barrel.glb")]),await nc(t,"crate.glb",{x:7.3,y:1.02,z:-5,ry:.4,size:1.25}),await nc(t,"crate.glb",{x:8.1,y:1.02,z:-5.4,ry:-.3,size:.95}),await nc(t,"barrel.glb",{x:9,y:1.02,z:-5.2,ry:.2,size:1.05}),Pn(t,8.6,1.035,-2.8,.55,.5),Pn(t,-22.6,2.585,2.5,.5,.45);for(const[P,L,ae]of[[-1.5,2.6,1.2],[.2,1.8,.9],[1,3.2,.9],[-3.2,1.2,.9],[6.2,4.8,1.3],[8.6,2.6,.8],[5,4,1.1]])Pn(t,P,1.035,L,ae,.4);for(let P=0;P<3;P+=1)Pn(t,-.5+P*3,1.035,-7.6,3,.45);const Es=new _t;Es.position.set(12.2,1,-8.1);const Iu=new N(new Re(6.2,4.4,3.2),new Ge({color:4611430,roughness:.68,metalness:.3,map:v,normalMap:y,roughnessMap:g}));Iu.position.y=2.2,Es.add(Iu);const Du=new N(new Re(6.5,.22,3.5),le);Du.position.y=4.5,Es.add(Du);const Nu=new N(new ot(2.2,2.8),new Ge({color:7044224,roughness:.7,metalness:.4}));Nu.position.set(-1.1,1.4,1.61),Es.add(Nu);const Uu=new N(new ot(1.6,.8),new Xe({color:16765850}));Uu.position.set(1.6,2.7,1.61),Es.add(Uu);const Ou=new N(new Re(.9,.5,.3),le);Ou.position.set(2.2,4,1.62),Es.add(Ou),t.add(Es),q(13.8,3.7,-6.5,2,.4);const Pp=new N(new Lt(220,32,16),new Kt({side:yn,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec3 vP; void main(){
        float h = normalize(vP).y;
        vec3 top = vec3(0.015,0.035,0.065);
        vec3 low = vec3(0.06,0.13,0.16);
        vec3 c = mix(low, top, smoothstep(0.0,0.55,h));
        gl_FragColor = vec4(c, 0.42);
      }`}));t.add(Pp);const rs=new _t;rs.position.set(-6,1.02,4.8);const el=new N(new Ye(.32,.34,.78,12),new Ge({color:4862760,roughness:.85,metalness:.4}));el.position.y=.39,el.material.map=h,rs.add(el);const tl=new N(new In(.32,.035,6,12),le);tl.rotation.x=Math.PI/2,tl.position.y=.79,rs.add(tl);const Lp=(()=>{const P=document.createElement("canvas");P.width=128,P.height=256;const L=P.getContext("2d");L.clearRect(0,0,128,256);const ae=(et,gt,Ot,Ft,fn)=>{L.beginPath(),L.moveTo(et,gt),L.bezierCurveTo(et-Ot,gt-Ft*.28,et-Ot*1.1,gt-Ft*.62,et,gt-Ft),L.bezierCurveTo(et+Ot*1.1,gt-Ft*.62,et+Ot,gt-Ft*.28,et,gt),L.closePath();const oi=L.createLinearGradient(et,gt,et,gt-Ft);oi.addColorStop(0,fn[0]),oi.addColorStop(.5,fn[1]),oi.addColorStop(1,fn[2]),L.fillStyle=oi,L.fill()};ae(64,244,24,150,["rgba(255,236,170,0.95)","rgba(255,160,45,0.75)","rgba(210,40,10,0)"]),ae(46,246,15,110,["rgba(255,220,130,0.8)","rgba(255,120,25,0.55)","rgba(180,30,0,0)"]),ae(82,246,13,128,["rgba(255,230,150,0.8)","rgba(255,140,30,0.55)","rgba(180,30,0,0)"]);const ke=new ft(P);return ke.colorSpace=ut,ke})(),Fu=[];for(let P=0;P<3;P+=1){const L=new ui(new ti({map:Lp,transparent:!0,depthWrite:!1,blending:Xt,opacity:.8}));L.position.set((P-1)*.08,.75,P%2?.06:-.04),L.scale.set(.55+P*.1,1.05+P*.18,1),rs.add(L),Fu.push(L)}const ku=[];for(let P=0;P<5;P+=1){const L=new ui(new ti({map:pt,transparent:!0,depthWrite:!1,opacity:.16,color:5859438}));L.position.set((P-2)*.08,1.3+P*.35,P%2?.08:-.05),L.scale.setScalar(.45+P*.12),rs.add(L),ku.push(L)}const nl=new mn(16742960,18,9,2);nl.position.set(0,1.3,0),rs.add(nl),t.add(rs),t.userData.fire={group:rs,flames:Fu,smoke:ku,light:nl},Pn(t,-6,1.04,4.8,.7,.4);const Ip=(()=>{const P=document.createElement("canvas");P.width=128,P.height=64;const L=P.getContext("2d");L.fillStyle="#aebdc2",L.fillRect(0,0,128,64);for(let ke=0;ke<18;ke+=1)L.fillStyle=`rgba(105,120,126,${.15+Math.random()*.2})`,L.beginPath(),L.arc(Math.random()*128,Math.random()*64,2+Math.random()*8,0,Math.PI*2),L.fill();const ae=new ft(P);return ae.colorSpace=ut,ae})(),il=new N(new Lt(2.1,24,16),new Xe({map:Ip,color:13819875,fog:!1}));il.position.set(-40,14,-88),t.add(il);const Bu=new N(new Lt(4,20,14),new Xe({color:10470358,transparent:!0,opacity:.04,depthWrite:!1,fog:!1,blending:Xt}));Bu.position.copy(il.position),t.add(Bu);const As=new _t;As.position.set(-14.3,1.02,-6);const zu=new N(new Ye(.12,.15,1.6,10),X);zu.position.y=.8,As.add(zu);const Hu=new N(new Re(.45,.55,.35),le);Hu.position.set(0,1.65,0),As.add(Hu);const Gu=new N(new Re(4.4,.12,.12),new Ge({color:14210246,roughness:.6}));Gu.position.set(2.2,1.78,0),As.add(Gu);for(let P=0;P<6;P+=1){const L=new N(new Re(.36,.13,.13),new Ge({color:P%2?11680300:14210246,roughness:.6}));L.position.set(.4+P*.7,1.78,0),As.add(L)}t.add(As);const Ho=document.createElement("canvas");Ho.width=256,Ho.height=128;const Bi=Ho.getContext("2d");Bi.fillStyle="#c7a23c",Bi.fillRect(0,0,256,128),Bi.fillStyle="#151b1d",Bi.font="bold 34px 'PingFang SC', sans-serif",Bi.textAlign="center",Bi.textBaseline="middle",Bi.fillText("检查",128,48),Bi.font="bold 18px 'PingFang SC', sans-serif",Bi.fillText("凭证通行",128,88);const Vu=new ft(Ho);Vu.colorSpace=ut;const Wu=new N(new ot(.55,.28),new Xe({map:Vu}));Wu.position.set(0,1.52,.19),As.add(Wu);const os=new _t;os.position.set(-10.8,1,-7.6);const Xu=new N(new Re(3,2.7,2.3),new Ge({color:3756634,roughness:.7,metalness:.25,map:v,normalMap:y,roughnessMap:g}));Xu.position.y=1.35,os.add(Xu);const qu=new N(new Re(3.3,.18,2.6),le);qu.position.y=2.78,os.add(qu);const ju=new N(new ot(1.3,.72),new Xe({color:16766106}));ju.position.set(.1,1.85,1.16),os.add(ju);const Go=document.createElement("canvas");Go.width=512,Go.height=128;const Zn=Go.getContext("2d");Zn.fillStyle="#0b1518",Zn.fillRect(0,0,512,128),Zn.strokeStyle="rgba(211,160,95,0.8)",Zn.lineWidth=4,Zn.strokeRect(6,6,500,116),Zn.fillStyle="#e7c98c",Zn.font="bold 52px 'PingFang SC', sans-serif",Zn.textAlign="center",Zn.textBaseline="middle",Zn.fillText("浮 坞 七 号",256,54),Zn.fillStyle="rgba(230,238,236,0.72)",Zn.font="22px sans-serif",Zn.fillText("FLOATING DOCK 07 · 空自试验",256,96);const Yu=new ft(Go);Yu.colorSpace=ut;const Ku=new N(new ot(2.7,.68),new Xe({map:Yu}));Ku.position.set(0,3.05,1.18),os.add(Ku);const Zu=new N(new ot(.65,1.7),le);Zu.position.set(-.9,.85,1.165),os.add(Zu);const Vo=document.createElement("canvas");Vo.width=512,Vo.height=128;const zi=Vo.getContext("2d");zi.fillStyle="#c7a23c",zi.fillRect(0,0,512,128),zi.fillStyle="#161c1e",zi.fillRect(0,0,512,14),zi.fillRect(0,114,512,14),zi.font="bold 38px 'PingFang SC', sans-serif",zi.textAlign="center",zi.textBaseline="middle",zi.fillText("试验区域 · 凭证进入",256,64);const Ju=new ft(Vo);Ju.colorSpace=ut;const Qu=new N(new ot(1.7,.42),new Xe({map:Ju}));Qu.position.set(0,1.05,1.17),os.add(Qu),t.add(os),q(-10.7,2.85,-6.4,2.2,.55);const Xr=new _t;Xr.position.set(-13.2,1,4.2);const $u=new N(new Re(1,.5,.7),le);$u.position.y=.25,Xr.add($u);const sl=new N(new Ye(.36,.36,.8,12),X);sl.rotation.z=Math.PI/2,sl.position.y=.72,Xr.add(sl);for(let P=0;P<5;P+=1){const L=new N(new In(.37,.025,4,16),new Ge({color:3881522,roughness:.9}));L.rotation.y=Math.PI/2,L.position.set(-.3+P*.15,.72,0),Xr.add(L)}t.add(Xr);const Cs=new _t;Cs.position.set(-38,0,-36),Cs.rotation.y=.18;const Dp=new Ge({color:661020,roughness:.9,metalness:.1}),ed=new N(new Re(30,3.2,6),Dp);ed.position.y=1.6,Cs.add(ed);const td=new N(new Re(6,6,5),new Ge({color:1056292,roughness:.85}));td.position.set(-10,5.8,0),Cs.add(td);for(let P=0;P<5;P+=1)for(let L=0;L<2;L+=1){const ae=new N(new Re(3.2,2.2,2.4),new Ge({color:P%2?3229775:4995888,roughness:.8}));ae.position.set(-4+P*3.5,4.2+L*2.2,0),Cs.add(ae)}for(let P=0;P<8;P+=1){const L=new N(new Lt(.08,6,5),new Xe({color:P%3?16761978:11130594}));L.position.set(-13+P*3.7,4.4+P%2*2.2,2.6),Cs.add(L)}Cs.visible=!1;const Ks=new Ge({color:858141,roughness:.9,metalness:.15});for(const[P,L,ae]of[[-58,-48,.6],[-14,-56,.55],[34,-52,.58]]){const ke=new _t;ke.position.set(P,0,L),ke.scale.setScalar(ae);for(const Ft of[-1,1]){const fn=new N(new Re(.45,17,.45),Ks);fn.position.set(Ft*3.2,8.5,0),ke.add(fn)}const et=new N(new Re(8.5,.5,.5),Ks);et.position.y=17,ke.add(et);const gt=new N(new Re(20,.35,.35),Ks);gt.position.set(-5,18.5,0),gt.rotation.z=.22,ke.add(gt);const Ot=new N(new Re(1.3,1.4,1.3),Ks);Ot.position.set(0,16.2,0),ke.add(Ot);for(let Ft=0;Ft<3;Ft+=1){const fn=new N(new Lt(.12,6,5),new Xe({color:Ft===0?16726826:16761978}));fn.position.set(-14+Ft*6,18.8,.3),ke.add(fn)}t.add(ke)}for(const[P,L]of[[-66,10],[-62,8],[-58,9]]){const ae=new N(new Ye(1.8,1.8,L,12),Ks);ae.position.set(P,L/2,-44),t.add(ae);const ke=new N(new Lt(1.8,12,6,0,Math.PI*2,0,Math.PI/2),Ks);ke.position.set(P,L,-44),t.add(ke)}new Ge({color:660505,roughness:.92,metalness:.04}),new Ge({color:726297,roughness:.86,metalness:.12});for(let P=0;P<6;P+=1){const L=document.createElement("canvas");L.width=256,L.height=512;const ae=L.getContext("2d");ae.fillStyle="#0a1317",ae.fillRect(0,0,256,512),ae.fillStyle="rgba(90,112,120,0.09)";for(let et=0;et<512;et+=36)ae.fillRect(0,et,256,2);for(let et=0;et<256;et+=64)ae.fillStyle="rgba(130,155,162,0.055)",ae.fillRect(et,0,2,512);for(let et=12;et<500;et+=36)for(let gt=10;gt<246;gt+=24){const Ot=Math.random();if(Ot>.62){const Ft=Math.random()>.3,fn=.32+Math.random()*.48;ae.fillStyle=Ft?`rgba(255,198,128,${fn})`:`rgba(158,214,228,${fn*.7})`,ae.fillRect(gt,et,13,18),Math.random()>.74&&(ae.fillStyle="rgba(4,10,12,0.55)",ae.fillRect(gt,et,6,18))}else Ot>.46&&(ae.fillStyle="rgba(20,34,39,0.65)",ae.fillRect(gt,et,13,18))}const ke=new ft(L);ke.colorSpace=ut,ke.wrapS=Wn,ke.wrapT=Wn}{let P=null;const L=_p.load(Bs("assets/city/victoria_night_2k.jpg"),as=>{as.colorSpace=ut,as.anisotropy=4;const ai=as.image;if(!ai)return;const ls=document.createElement("canvas");ls.width=320,ls.height=Math.max(1,Math.round(320*ai.height/ai.width));const Zs=ls.getContext("2d");Zs.filter="blur(1.4px) saturate(0.55) contrast(1.04) brightness(0.95)",Zs.drawImage(ai,0,0,ls.width,ls.height);const Jn=document.createElement("canvas");Jn.width=640,Jn.height=Math.max(1,Math.round(640*ai.height/ai.width));const Yr=Jn.getContext("2d");Yr.imageSmoothingEnabled=!0,Yr.drawImage(ls,0,0,Jn.width,Jn.height),Yr.globalCompositeOperation="multiply",Yr.fillStyle="rgba(72, 104, 112, 0.28)",Yr.fillRect(0,0,Jn.width,Jn.height);const al=new ft(Jn);al.colorSpace=ut,al.anisotropy=4,P&&(P.map=al,P.needsUpdate=!0)}),ae=document.createElement("canvas");ae.width=16,ae.height=256;const ke=ae.getContext("2d"),et=ke.createImageData(16,256);for(let as=0;as<256;as+=1){const ai=as/255,ls=ai<.16?0:ai<.34?(ai-.16)/.18:ai>.82?Math.max(0,1-(ai-.82)/.16):1;for(let Zs=0;Zs<16;Zs+=1){const Jn=(as*16+Zs)*4;et.data[Jn]=et.data[Jn+1]=et.data[Jn+2]=255,et.data[Jn+3]=Math.round(ls*255)}}ke.putImageData(et,0,0);const gt=new ft(ae);P=new Xe({map:L,color:10465973,transparent:!0,alphaMap:gt,fog:!1,depthWrite:!1,opacity:1});const Ot=new N(new ot(190,96),P);Ot.position.set(-6,28,-120),t.add(Ot);const Ft=document.createElement("canvas");Ft.width=32,Ft.height=256;const fn=Ft.getContext("2d"),oi=fn.createLinearGradient(0,0,0,256);oi.addColorStop(0,"rgba(7,21,29,0)"),oi.addColorStop(.55,"rgba(7,21,29,0.25)"),oi.addColorStop(1,"rgba(7,21,29,0.95)"),fn.fillStyle=oi,fn.fillRect(0,0,32,256);const ld=new N(new ot(240,70),new Xe({map:new ft(Ft),transparent:!0,depthWrite:!1,fog:!1}));ld.position.set(-8,0,-112),t.add(ld)}const qr=new _t;qr.position.set(-54,0,-42);const nd=new N(new Ye(.7,1.15,9,12),new Ge({color:9082520,roughness:.7}));nd.position.y=4.5,qr.add(nd);for(const[P,L]of[[2.2,11680300],[5.4,11680300],[8,1778728]]){const ae=new N(new Ye(.82,.95,.7,12),new Ge({color:L,roughness:.65}));ae.position.y=P,qr.add(ae)}const id=new N(new Ye(.55,.55,.9,10),new Xe({color:16767392}));id.position.y=9.1,qr.add(id),t.add(qr),q(-54,9.1,-42,5.2,.8);const jr=new _t;jr.position.set(44,0,-46);const sd=new N(new Re(14,2.4,3.2),new Ge({color:726812,roughness:.85}));sd.position.y=1.2,jr.add(sd);const rd=new N(new Re(3,2.4,2.2),new Ge({color:858655,roughness:.85}));rd.position.set(-2.5,3.2,0),jr.add(rd);for(let P=0;P<6;P+=1){const L=new N(new Lt(.07,6,5),new Xe({color:P%2?16761978:11130594}));L.position.set(-6+P*2.2,2+P%2*.4,1.7),jr.add(L)}t.add(jr),(()=>{const P=document.createElement("canvas");P.width=P.height=256;const L=P.getContext("2d"),ae=L.createRadialGradient(128,128,0,128,128,128);ae.addColorStop(0,"rgba(255,250,235,1)"),ae.addColorStop(.28,"rgba(238,244,240,0.95)"),ae.addColorStop(.32,"rgba(220,235,240,0.35)"),ae.addColorStop(.6,"rgba(180,210,225,0.1)"),ae.addColorStop(1,"rgba(160,200,220,0)"),L.fillStyle=ae,L.fillRect(0,0,256,256);const ke=new ft(P);return ke.colorSpace=ut,ke})();const Np=(()=>{const P=document.createElement("canvas");P.width=256,P.height=128;const L=P.getContext("2d");L.fillStyle="#aebec3",L.fillRect(0,0,256,128);for(let ke=0;ke<26;ke+=1){const et=Math.random()*256,gt=12+Math.random()*104,Ot=2+Math.random()*11;L.fillStyle=`rgba(105,121,128,${.12+Math.random()*.28})`,L.beginPath(),L.arc(et,gt,Ot,0,Math.PI*2),L.fill()}for(let ke=0;ke<18;ke+=1){const et=Math.random()*256,gt=10+Math.random()*108,Ot=3+Math.random()*9;L.fillStyle="rgba(225,235,238,0.12)",L.beginPath(),L.arc(et,gt,Ot,0,Math.PI*2),L.fill()}const ae=new ft(P);return ae.colorSpace=ut,ae})(),rl=new N(new Lt(1.25,28,18),new Xe({map:Np,color:10465464,fog:!1}));rl.position.set(-42,14,-88),t.add(rl);const od=new N(new Lt(2.4,24,16),new Xe({color:10470358,transparent:!0,opacity:.025,depthWrite:!1,fog:!1,blending:Xt}));od.position.copy(rl.position),t.add(od);const Up=(()=>{const P=document.createElement("canvas");P.width=512,P.height=256;const L=P.getContext("2d"),ae=L.createRadialGradient(256,190,0,256,190,250);ae.addColorStop(0,"rgba(255,178,104,0.5)"),ae.addColorStop(.45,"rgba(255,160,84,0.18)"),ae.addColorStop(1,"rgba(255,150,80,0)"),L.fillStyle=ae,L.fillRect(0,0,512,256);const ke=new ft(P);return ke.colorSpace=ut,ke})(),ol=new ui(new ti({map:Up,transparent:!0,opacity:.18,blending:Xt,depthWrite:!1,fog:!1}));ol.position.set(-6,3,-70),ol.scale.set(150,46,1),t.add(ol);const Op=(()=>{const P=document.createElement("canvas");P.width=128,P.height=128;const L=P.getContext("2d"),ae=L.createRadialGradient(64,64,0,64,64,64);return ae.addColorStop(0,"rgba(120,235,255,0.9)"),ae.addColorStop(.4,"rgba(70,200,230,0.25)"),ae.addColorStop(1,"rgba(60,180,220,0)"),L.fillStyle=ae,L.fillRect(0,0,128,128),new ft(P)})();for(const P of[-10,-5,2,7,12]){const L=new N(new ot(3.2,.7),new Xe({map:Op,transparent:!0,opacity:.13,blending:Xt,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.position.set(P,1.035,8.9),t.add(L)}t.traverse(P=>{var ae;if(!P.isMesh)return;const L=(ae=P.geometry)==null?void 0:ae.parameters;if(L&&L.width===30&&L.depth===20&&L.height===1.6){const ke=new Ge({color:2767422,roughness:.34,metalness:.24,map:m,normalMap:M,roughnessMap:b,normalScale:new Be(.9,.9),envMapIntensity:1.15});P.material=ke,P.receiveShadow=!0}});const Fp=new Ti({color:726812,roughness:.05,metalness:.45,clearcoat:1,clearcoatRoughness:.1,transparent:!0,opacity:.42,envMapIntensity:1.25,depthWrite:!1});for(const[P,L,ae,ke,et]of[[-5.2,4.6,2.6,1.1,.2],[4,2,1.8,.8,-.4],[9.4,5.2,1.5,.7,.6],[-9,-3.6,2.2,.9,.1],[1.8,7.9,1.2,.55,-.2]]){const gt=new N(new Or(1,28),Fp);gt.scale.set(ae,ke,1),gt.rotation.x=-Math.PI/2,gt.rotation.z=et,gt.position.set(P,1.041,L),t.add(gt)}for(const[P,L]of[[-8,-7.6],[8.4,6.4],[12,8],[-12,8]]){const ae=new N(new ot(.9,6.2),new Xe({map:Yn.map,transparent:!0,opacity:.42,blending:Xt,depthWrite:!1}));ae.rotation.x=-Math.PI/2,ae.position.set(P,1.052,L+2.4),t.add(ae)}const kp=(()=>{const P=document.createElement("canvas");P.width=512,P.height=128;const L=P.getContext("2d");L.clearRect(0,0,512,128),L.strokeStyle="rgba(230,238,236,0.75)",L.lineWidth=4,L.strokeRect(8,8,496,112),L.fillStyle="rgba(230,238,236,0.82)",L.font="bold 46px sans-serif",L.textAlign="left",L.fillText("WH-07",28,60),L.font="24px 'PingFang SC', sans-serif",L.fillText("浮坞七号 · 试验设备",28,98);const ae=new ft(P);return ae.colorSpace=ut,ae})(),ad=new Ur({color:659989,transparent:!0,opacity:.22});t.traverse(P=>{var et,gt,Ot;if(!P.isMesh||!((et=P.geometry)!=null&&et.parameters)||(gt=P.material)!=null&&gt.transparent||(Ot=P.material)!=null&&Ot.map)return;const L=P.geometry.parameters;if(!(L.width>=.45&&L.width<=7&&L.height>=.3&&L.height<=3.4&&L.depth>=.45&&L.depth<=7)||P.position.x<-18||P.position.x>16||P.position.z<-12||P.position.z>10.5)return;const ae=P.material.clone();ae.normalMap=y,ae.roughnessMap=g,ae.normalScale=new Be(1.15,1.15),ae.roughness=.92,ae.metalness=Math.min(.1,ae.metalness??.1),ae.envMapIntensity=.35,P.material=ae;const ke=new _u(new dw(P.geometry),ad);if(ke.position.copy(P.position),ke.rotation.copy(P.rotation),ke.scale.copy(P.scale),t.add(ke),L.height>=.7){const Ft=new N(new Re(L.width*1.015,.035,L.depth*1.015),new Ge({color:1516070,roughness:1,metalness:0,envMapIntensity:0}));Ft.position.set(P.position.x,P.position.y+L.height/2+.018,P.position.z),Ft.rotation.copy(P.rotation),t.add(Ft)}if(L.width>=1.8&&L.height>=.75&&P.position.z>2.5){const Ft=new N(new ot(Math.min(1.9,L.width*.55),.42),new Xe({map:kp,transparent:!0,opacity:.62,depthWrite:!1}));if(Ft.position.set(P.position.x-L.width*.16,P.position.y+L.height*.12,P.position.z+L.depth/2+.012),Ft.rotation.copy(P.rotation),t.add(Ft),L.width>=3)for(const fn of[-.25,.25]){const oi=new N(new Re(.035,L.height*.78,.03),ad);oi.position.set(P.position.x+L.width*fn,P.position.y+.02,P.position.z+L.depth/2+.02),t.add(oi)}}})}else if(e==="tank"){t.traverse(Y=>{var pe,xe,rt,$e;Y.type==="GridHelper"&&(Y.visible=!1),Y.isMesh&&((rt=(xe=(pe=Y.material)==null?void 0:pe.color)==null?void 0:xe.getHex)==null?void 0:rt.call(xe))===666166&&(Y.visible=!1);const Z=($e=Y.geometry)==null?void 0:$e.parameters;Y.isMesh&&Z&&Z.width===100&&Z.height===100&&(Y.visible=!1)});const X=new Ge({color:8161932,roughness:.58,metalness:.05,map:m,normalMap:M,roughnessMap:b});X.normalScale.set(.35,.35);const ee=new Ge({color:9083292,roughness:.4,metalness:.7,map:v,normalMap:y,roughnessMap:g}),le=new Ge({color:5596778,roughness:.45,metalness:.75}),he=new Ge({color:1055005,roughness:.6,metalness:.55});t.add(new ap(5470602,660504,1.25));const Ce=new Er(10339538,1.1);Ce.position.set(-4,8,10),t.add(Ce);const Se=new N(new Re(44,.3,34),X);Se.position.set(0,-.32,0),t.add(Se),Pn(t,-.8,-.16,0,1,.5),Pn(t,.8,-.16,0,1,.5),Pn(t,-3,-.16,2.3,.9,.4);for(const[Y,Z,pe,xe]of[[0,5.5,30,.35],[0,-5.5,30,.35],[-14.5,0,.35,11],[14.5,0,.35,11]]){const rt=new N(new Re(pe,.5,xe),X);rt.position.set(Y,-.05,Z),t.add(rt)}const V=new N(new Re(44,10,.4),X);V.position.set(0,4,-5.6),t.add(V);for(const Y of[-16,16]){const Z=new N(new Re(.4,10,24),X);Z.position.set(Y,4,-2),t.add(Z)}for(const Y of[-7.5,7.5]){const Z=new N(new Re(.1,.1,.5),he);Z.position.set(Y,4.6,-5.3),t.add(Z);const pe=new N(new _s(.4,.32,12,1,!0),ee);pe.position.set(Y,4.42,-4.95),t.add(pe);const xe=new N(new Lt(.13,10,8),new Xe({color:16767398}));xe.position.set(Y,4.36,-4.95),t.add(xe);const rt=new mn(16763278,55,20,2);rt.position.set(Y,4.2,-4.7),t.add(rt)}for(const Y of[2.2,3]){const Z=new N(new Ye(.16,.16,23,14),le);Z.rotation.z=Math.PI/2,Z.position.set(0,Y,-5.25),t.add(Z)}for(const Y of[-8,-4.8,2.2,7.4]){const Z=new N(new Ye(.13,.13,5.4,12),le);Z.position.set(Y,2.4,-5.28),t.add(Z)}for(const[Y,Z]of[[-4.8,2.9],[2.2,2.9],[-7.9,1.8]]){const pe=new N(new In(.26,.04,8,18),he);pe.position.set(Y,Z,-5),t.add(pe);for(let xe=0;xe<3;xe+=1){const rt=new N(new Re(.48,.03,.03),he);rt.rotation.z=xe/3*Math.PI,pe.add(rt)}}for(const[Y,Z]of[[-2.8,1.9],[5,1.7]]){const pe=new N(new Ye(.22,.22,.08,20),ee);pe.rotation.x=Math.PI/2,pe.position.set(Y,Z,-5.02),t.add(pe)}for(const Y of[-.8,.8]){const Z=new N(new Ye(.09,.09,5.2,10),le);Z.rotation.x=Math.PI/2,Z.position.set(Y,.42,-2.8),t.add(Z);const pe=new N(new Lt(.13,10,8),le);pe.position.set(Y,.42,-5.35),t.add(pe)}const oe=(()=>{const Y=document.createElement("canvas");Y.width=512,Y.height=160;const Z=Y.getContext("2d");Z.fillStyle="#c7a23c",Z.fillRect(0,0,512,160),Z.fillStyle="#151b1d",Z.fillRect(0,0,512,18),Z.fillRect(0,142,512,18),Z.font="bold 52px 'PingFang SC', sans-serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillText("闭环水箱 · 高压",256,62),Z.font="bold 30px 'PingFang SC', sans-serif",Z.fillText("非授权禁止操作",256,112);const pe=new ft(Y);return pe.colorSpace=ut,pe})(),De=new N(new ot(2.2,.7),new Xe({map:oe}));De.position.set(-4.9,2.5,-5.38),t.add(De);for(const Y of[-1.4,1.4]);for(const Y of[-6,-2,2,6]){const Z=new N(new Re(.26,4.6,.26),ee);Z.position.set(Y,2.2,-4.4),t.add(Z)}for(const[Y,Z,pe]of[[4.15,-1.4,.13],[4.15,1.4,.1],[3.95,0,.08]]){const xe=new N(new Ye(pe,pe,16,10),le);xe.rotation.z=Math.PI/2,xe.position.set(0,Y,Z),t.add(xe)}for(const[Y,Z]of[[-2.4,-1.9],[2.4,-1.9],[-2.4,1.9],[2.4,1.9]]){const pe=new N(new Ye(.035,.035,1.1,6),ee);pe.position.set(Y,.55,Z),t.add(pe)}for(const Y of[-1.9,1.9]){const Z=new N(new Re(4.8,.04,.04),ee);Z.position.set(0,1.1,Y),t.add(Z);const pe=new N(new Re(4.8,.03,.03),ee);pe.position.set(0,.62,Y),t.add(pe)}const me=new _t;me.position.set(-3,0,2.3);for(let Y=0;Y<3;Y+=1){const Z=new N(new Ye(.035,.05,2,6),he);Z.position.set(Math.cos(Y*2.09)*.42,.9,Math.sin(Y*2.09)*.42),Z.rotation.z=Math.cos(Y*2.09)*.22,Z.rotation.x=-Math.sin(Y*2.09)*.22,me.add(Z)}const Le=new N(new Re(.5,.3,.28),he);Le.position.set(0,2.05,0),me.add(Le);const H=new N(new ot(.42,.24),new Xe({color:16769720}));H.position.set(0,2.05,.15),me.add(H);const J=new mn(16763018,45,14,2);J.position.set(0,2,.4),me.add(J),t.add(me);const Q=new _t;Q.position.set(2.35,-.16,-2.9);const fe=new N(new Re(1.5,.28,.9),he);fe.position.y=.14,Q.add(fe);const B=new N(new Ye(.28,.28,.7,14),ee);B.rotation.z=Math.PI/2,B.position.set(-.2,.52,0),Q.add(B);const W=new N(new Ye(.34,.34,.55,14),le);W.rotation.z=Math.PI/2,W.position.set(.55,.52,0),Q.add(W);const ye=new N(new Ye(.1,.1,2.2,10),le);ye.rotation.x=Math.PI/2,ye.position.set(.55,.72,-1),Q.add(ye),t.add(Q);const He=new _t;He.position.set(4.4,-.16,-4.7);const it=new N(new Re(1.1,1.7,.55),new Ge({color:4873570,roughness:.55,metalness:.5,map:v,normalMap:y}));it.position.y=.85,He.add(it);for(let Y=0;Y<5;Y+=1){const Z=new N(new Re(.06,.04,.02),new Xe({color:Y===0?16730674:Y===1?7332e3:16760938}));Z.position.set(-.32+Y*.16,1.22,.29),He.add(Z)}const st=new N(new ot(.55,.28),new Xe({color:1127482}));st.position.set(0,.88,.285),He.add(st),t.add(He);for(let Y=0;Y<10;Y+=1){const Z=new N(new ot(.3,.12),new Xe({color:Y%2?14201406:1449247}));Z.rotation.x=-Math.PI/2,Z.position.set(-1.55+Y*.32,-.065,1.18),t.add(Z)}const Bt=new N(new ot(.95,.6),new Xe({color:1318948}));Bt.rotation.x=-Math.PI/2,Bt.position.set(2.3,-.158,2.35),t.add(Bt);for(let Y=0;Y<5;Y+=1){const Z=new N(new Re(.9,.01,.025),he);Z.position.set(2.3,-.15,2.12+Y*.11),t.add(Z)}const Qt=new N(new Ye(.1,.1,.55,10),new Ge({color:11022886,roughness:.5,metalness:.3}));Qt.position.set(-3.9,.27,-3.6),t.add(Qt),await _n("worker1.glb"),await ei(t,"worker1.glb",{x:3.6,y:-.16,z:.8,ry:2.9,height:1.74});for(let Y=0;Y<4;Y+=1){const Z=-6.2+Y*.55,pe=new N(new Ye(.08,.08,4.4,10),le);pe.position.set(Z,2.2,-5.25),t.add(pe);const xe=new N(new In(.2,.035,6,14),he);xe.position.set(Z,2.4,-5),t.add(xe);for(let rt=0;rt<3;rt+=1){const $e=new N(new Re(.34,.025,.025),he);$e.rotation.z=rt/3*Math.PI,xe.add($e)}}const Sn=new _t;Sn.position.set(-4.2,-.16,-3.4);const si=new N(new Re(1.5,1.25,.7),new Ge({color:3557197,roughness:.6,metalness:.45,map:v,normalMap:y}));si.position.y=.62,Sn.add(si);const nn=new N(new Re(1.35,.5,.08),he);nn.position.set(0,1,.38),nn.rotation.x=-.35,Sn.add(nn);const On=new N(new ot(.7,.3),new Xe({color:1923936}));On.position.set(-.15,1.05,.43),On.rotation.x=-.35,Sn.add(On);for(let Y=0;Y<5;Y+=1){const Z=new N(new Re(.05,.035,.02),new Xe({color:Y===0?16734778:16760938}));Z.position.set(.25+Y%3*.1,1.06+Math.floor(Y/3)*.08,.43),Sn.add(Z)}t.add(Sn);const cn=document.createElement("canvas");cn.width=512,cn.height=256;const Zt=cn.getContext("2d"),Tn=Zt.createLinearGradient(0,0,0,256);Tn.addColorStop(0,"#08141d"),Tn.addColorStop(.55,"#12313c"),Tn.addColorStop(1,"#071016"),Zt.fillStyle=Tn,Zt.fillRect(0,0,512,256);for(let Y=0;Y<22;Y+=1){const Z=20+Math.random()*470,pe=150+Math.random()*40;Zt.fillStyle=`rgba(255,196,122,${.25+Math.random()*.5})`,Zt.fillRect(Z,pe,2+Math.random()*4,2+Math.random()*3)}Zt.fillStyle="rgba(150,205,220,0.15)";for(let Y=0;Y<10;Y+=1)Zt.fillRect(0,180+Y*7,512,1);const ri=new ft(cn);ri.colorSpace=ut;const jn=new N(new ot(2.4,1.2),new Xe({map:ri}));jn.position.set(-6.6,2.35,-5.56),t.add(jn);const Yn=new N(new Re(2.6,1.4,.08),he);Yn.position.set(-6.6,2.35,-5.6),t.add(Yn);const Kn=new mn(9423064,14,7,2);Kn.position.set(-6.4,2.2,-5),t.add(Kn);const wn=new _t;wn.position.set(-7,-.16,-5.55);const $t=new N(new Re(1.25,2.4,.1),he);$t.position.y=1.2,wn.add($t);const En=new N(new ot(.95,2.05),new Xe({color:16761978}));En.position.set(0,1.18,.06),wn.add(En);const u=new mn(16758903,22,8,2);u.position.set(0,1.6,.8),wn.add(u),t.add(wn);const x=new N(new Re(16,.16,1.2),ee);x.position.set(0,2.85,-4.7),t.add(x);for(const Y of[-7,-3.5,0,3.5,7]){const Z=new N(new Re(.12,3.3,.12),ee);Z.position.set(Y,1.45,-4.7),t.add(Z)}for(const Y of[-5.25,-4.15]){const Z=new N(new Re(16,.04,.04),ee);Z.position.set(0,3.75,Y),t.add(Z);for(let pe=-7.6;pe<=7.6;pe+=1.6){const xe=new N(new Ye(.025,.025,.9,6),ee);xe.position.set(pe,3.3,Y),t.add(xe)}}for(const Y of[-6.2,-2.2,2.2,6.2]){const Z=new N(new Ye(.08,.08,14,8),le);Z.rotation.z=Math.PI/2,Z.position.set(0,3.22,-5.3+Y*.02),t.add(Z)}const w=new N(new Lt(.13,10,8),new Xe({color:16742954}));w.position.set(5.8,3.2,-5.25),t.add(w);const S=new mn(16742954,14,6,2);S.position.copy(w.position),t.add(S),await ei(t,"worker1.glb",{x:-3.1,y:2.95,z:-4.65,ry:2.6,height:1.7});const C=new _t;C.position.set(0,3.05,.6);const z=new N(new Ye(.012,.012,1.4,6),he);z.position.y=1.05,C.add(z);const q=new N(new _s(.45,.36,16,1,!0),ee);q.position.y=.26,C.add(q);const se=new N(new Lt(.16,10,8),new Xe({color:16769200}));se.position.y=.12,C.add(se);const te=new mn(16763274,34,13,2);te.position.y=0,C.add(te),t.add(C);const ue=(()=>{const Y=document.createElement("canvas");Y.width=Y.height=128;const Z=Y.getContext("2d"),pe=Z.createRadialGradient(64,64,0,64,64,64);pe.addColorStop(0,"rgba(255,244,214,1)"),pe.addColorStop(.2,"rgba(255,208,140,0.75)"),pe.addColorStop(.55,"rgba(255,180,100,0.16)"),pe.addColorStop(1,"rgba(255,170,90,0)"),Z.fillStyle=pe,Z.fillRect(0,0,128,128);const xe=new ft(Y);return xe.colorSpace=ut,xe})(),ce=(Y,Z,pe,xe,rt)=>{const $e=new ui(new ti({map:ue,transparent:!0,blending:Xt,depthWrite:!1,opacity:rt}));$e.position.set(Y,Z,pe),$e.scale.setScalar(xe),t.add($e)};ce(0,2.9,.6,3.2,.9),uo(t,0,2.9,.6,2.2,.1),ce(-7.5,4.32,-4.9,2.6,.8),ce(7.5,4.32,-4.9,2.6,.8);const ge=new mn(12572896,22,12,2);ge.position.set(2.5,2.2,3.4),t.add(ge);const Ie=new mn(16761994,26,10,2);Ie.position.set(-2.6,1.5,2.8),t.add(Ie);const Oe=(()=>{const Y=document.createElement("canvas");Y.width=Y.height=64;const Z=Y.getContext("2d"),pe=Z.createRadialGradient(32,32,0,32,32,32);return pe.addColorStop(0,"rgba(220,240,244,0.55)"),pe.addColorStop(.5,"rgba(190,220,228,0.12)"),pe.addColorStop(1,"rgba(180,210,220,0)"),Z.fillStyle=pe,Z.fillRect(0,0,64,64),new ft(Y)})();for(let Y=0;Y<7;Y+=1){const Z=new ui(new ti({map:Oe,transparent:!0,depthWrite:!1,opacity:.22}));Z.position.set((Math.random()-.5)*3.2,1.6+Math.random()*2.4,(Math.random()-.5)*1.6),Z.scale.setScalar(1.1+Math.random()*1.2),t.add(Z)}}else if(e==="bridge"){const X=new Ge({color:9082520,roughness:.7,metalness:.1,map:m,normalMap:M,roughnessMap:b}),ee=new Ge({color:8230043,roughness:.46,metalness:.62,map:v,normalMap:y,roughnessMap:g}),le=new Ge({color:923676,roughness:.6,metalness:.5}),he=new N(new Re(30,12,.5),X);he.position.set(0,5,-9.5),t.add(he);for(let me=0;me<6;me+=1){const Le=new N(new ot(1.5,.9),new Xe({color:10470600}));Le.position.set(-10+me*4,5.4+me%2*1.6,-9.22),t.add(Le);const H=new N(new Re(1.7,1.05,.06),le);H.position.set(-10+me*4,5.4+me%2*1.6,-9.28),t.add(H)}for(let me=-14;me<=14;me+=3){const Le=new N(new Re(.04,11,.04),le);Le.position.set(me,4.8,-9.24),t.add(Le)}for(const me of[-4.5,4.5]){const Le=new N(new ot(2.4,3),new Ge({color:5202278,roughness:.7,metalness:.4}));Le.position.set(me,1.5,-9.23),t.add(Le);for(let J=0;J<8;J+=1){const Q=new N(new Re(2.4,.02,.02),le);Q.position.set(me,.5+J*.36,-9.21),t.add(Q)}const H=new N(new Re(.5,.15,.2),new Xe({color:16767392}));H.position.set(me,4.5,-9.18),t.add(H)}for(const[me,Le]of[[-6.6,5.9],[6.6,5.9],[-6.6,-2.4],[6.6,-2.4]]){const H=new N(new Re(.22,5.8,.22),ee);H.position.set(me,2.9,Le),t.add(H)}const Ce=new N(new Re(12,.16,9),ee);Ce.position.set(0,5.82,1.6),t.add(Ce);const Se=new N(new Re(12,.34,.16),le);Se.position.set(0,5.62,6.08),t.add(Se);for(const me of[5.7,2.2,-1.3]){const Le=new N(new Re(11.6,.2,.2),ee);Le.position.set(0,5.55,me),t.add(Le)}const V=(()=>{const me=document.createElement("canvas");me.width=me.height=128;const Le=me.getContext("2d"),H=Le.createRadialGradient(64,64,0,64,64,64);H.addColorStop(0,"rgba(255,246,220,1)"),H.addColorStop(.18,"rgba(255,214,150,0.8)"),H.addColorStop(.5,"rgba(255,180,100,0.16)"),H.addColorStop(1,"rgba(255,170,90,0)"),Le.fillStyle=H,Le.fillRect(0,0,128,128);const J=new ft(me);return J.colorSpace=ut,J})(),oe=(me,Le,H,J,Q=.7)=>{const fe=new ui(new ti({map:V,transparent:!0,blending:Xt,depthWrite:!1,opacity:Q}));fe.position.set(me,Le,H),fe.scale.setScalar(J),t.add(fe)};for(const[me,Le]of[[-.5,3.4],[3.9,.4]]){const H=new N(new Ye(.012,.012,2.1,6),le);H.position.set(me,4.75,Le),t.add(H);const J=new N(new _s(.42,.3,14,1,!0),le);J.position.set(me,3.72,Le),t.add(J);const Q=new N(new Lt(.1,10,8),new Xe({color:16770749}));Q.position.set(me,3.5,Le),t.add(Q);const fe=new mn(16763794,42,11,2);fe.position.set(me,3.44,Le),t.add(fe),oe(me,3.5,Le,2,.8),uo(t,me,3.5,Le,2.4,.09)}const De=new ns(16766630,55,9,.55,.6,1.8);De.position.set(.5,4.7,2.6),De.target.position.set(0,.9,1.1),t.add(De,De.target);for(let me=0;me<5;me+=1){const Le=new N(new Ye(.05,.05,10.4,8),le);Le.rotation.z=Math.PI/2,Le.position.set(0,5.5,-4.9+me*.24),t.add(Le)}for(const[me,Le]of[[-4.7,.8],[4.7,-.6]]){const H=new N(new Ye(.015,.015,1.8,5),le);H.position.set(me,4.6,Le),t.add(H);const J=new N(new In(.12,.03,6,10,Math.PI*1.5),le);J.position.set(me,3.7,Le),t.add(J)}await Promise.all([_n("worker1.glb"),_n("worker2.glb")]),await ei(t,"worker2.glb",{x:-2.6,y:.21,z:2.8,ry:2.3,height:1.68}),await ei(t,"worker1.glb",{x:5.2,y:.21,z:-1.1,ry:-1.2,height:1.76}),Pn(t,-2.6,.215,2.8,.55,.55),Pn(t,5.2,.215,-1.1,.55,.45),Pn(t,0,.215,1.3,1.1,.5),Pn(t,4.15,.215,1.55,.9,.5);for(const[me,Le,H,J]of[[-.5,3,2.4,.9],[3.2,1,1.8,.6],[-2.6,2,1.2,.45]]){const Q=new N(new ot(H,J),new Xe({map:V,transparent:!0,opacity:.12,blending:Xt,depthWrite:!1}));Q.rotation.x=-Math.PI/2,Q.position.set(me,.216,Le),t.add(Q)}}else if(e==="dawn"){const X=(()=>{const V=document.createElement("canvas");V.width=256,V.height=128;const oe=V.getContext("2d");for(let Le=0;Le<26;Le+=1){const H=Math.random()*256,J=24+Math.random()*76,Q=18+Math.random()*46,fe=oe.createRadialGradient(H,J,0,H,J,Q);fe.addColorStop(0,"rgba(255,225,198,0.5)"),fe.addColorStop(.6,"rgba(245,205,175,0.18)"),fe.addColorStop(1,"rgba(240,200,170,0)"),oe.fillStyle=fe,oe.fillRect(H-Q,J-Q,Q*2,Q*2)}oe.globalCompositeOperation="destination-in";const De=oe.createRadialGradient(128,64,18,128,64,128);De.addColorStop(0,"rgba(0,0,0,1)"),De.addColorStop(.62,"rgba(0,0,0,0.65)"),De.addColorStop(1,"rgba(0,0,0,0)"),oe.fillStyle=De,oe.fillRect(0,0,256,128),oe.globalCompositeOperation="source-over";const me=new ft(V);return me.colorSpace=ut,me})();for(let V=0;V<7;V+=1){const oe=new ui(new ti({map:X,transparent:!0,depthWrite:!1,opacity:.9,fog:!1}));oe.position.set(-90+V*30,8+V%3*5,-120-V%4*12),oe.scale.set(45+V%3*18,12+V%2*5,1),t.add(oe),lt.push({obj:oe,speed:.24+V%3*.1})}(()=>{const V=document.createElement("canvas");V.width=256,V.height=64;const oe=V.getContext("2d"),De=oe.createLinearGradient(0,0,0,64);return De.addColorStop(0,"rgba(255,196,142,0)"),De.addColorStop(.7,"rgba(255,188,132,0.35)"),De.addColorStop(1,"rgba(255,205,155,0.6)"),oe.fillStyle=De,oe.fillRect(0,0,256,64),new ft(V)})(),t.traverse(V=>{var De;const oe=(De=V.geometry)==null?void 0:De.parameters;V.isMesh&&oe&&(oe.width===5&&oe.height===3.4&&oe.depth===4||oe.width===3.7&&oe.height===2.2)&&(V.visible=!1)});const ee=document.createElement("canvas");ee.width=ee.height=512;const le=ee.getContext("2d");le.clearRect(0,0,512,512),le.translate(256,256);for(let V=0;V<28;V+=1){const oe=Math.random()*Math.PI*2,De=120+Math.random()*160,me=2+Math.random()*6,Le=.03+Math.random()*.07;le.save(),le.rotate(oe);const H=le.createLinearGradient(30,0,De,0);H.addColorStop(0,`rgba(255,214,160,${Le})`),H.addColorStop(1,"rgba(255,214,160,0)"),le.fillStyle=H,le.fillRect(30,-me/2,De,me),le.restore()}const he=new ft(ee);he.colorSpace=ut;const Ce=new ui(new ti({map:he,transparent:!0,opacity:.5,blending:Xt,depthWrite:!1,fog:!1}));Ce.position.set(-10,7.5,-165),Ce.scale.set(95,95,1),t.add(Ce);const Se=((Te=s.state)==null?void 0:Te.ship)==="departing"||((_e=s.state)==null?void 0:_e.ship)==="returning";if(Se){t.traverse(fe=>{fe.isGroup&&fe.children.length>10&&Math.abs(fe.position.z+2)<.6&&(fe.visible=!1)});const V=new Ge({color:10466232,roughness:.5,metalness:.45,map:v,normalMap:y,roughnessMap:g}),oe=new Ge({color:9069132,roughness:.75,metalness:.3,map:h,normalMap:f,roughnessMap:p}),De=new Ge({color:1252898,roughness:.65,metalness:.5}),me=Hh(t,{steel:V,rust:oe,dark:De,steelMap:v,steelNormal:y,steelRough:g,deckMap:a,deckNormal:l,deckRough:c});me.position.set(-22,.25,2),me.scale.setScalar(1.22),me.rotation.y=-.06,t.userData.heroDeparting=Se;const Le=(()=>{const fe=document.createElement("canvas");fe.width=512,fe.height=128;const B=fe.getContext("2d"),W=B.createLinearGradient(0,0,512,0);W.addColorStop(0,"rgba(225,240,242,0.55)"),W.addColorStop(.25,"rgba(210,230,235,0.28)"),W.addColorStop(1,"rgba(200,225,232,0)"),B.fillStyle=W,B.fillRect(0,0,512,128);for(let ye=0;ye<90;ye+=1){const He=Math.random()*512,it=30+Math.random()*70,st=2+Math.random()*9,Bt=B.createRadialGradient(He,it,0,He,it,st);Bt.addColorStop(0,"rgba(235,248,250,0.18)"),Bt.addColorStop(1,"rgba(235,248,250,0)"),B.fillStyle=Bt,B.fillRect(He-st,it-st,st*2,st*2)}return new ft(fe)})(),H=new N(new ot(20,6.5),new Xe({map:Le,transparent:!0,opacity:1,blending:Xt,depthWrite:!1}));H.rotation.x=-Math.PI/2,H.rotation.z=Math.PI,H.position.set(-2.5,.16,5),H.renderOrder=6,t.add(H),t.userData.heroWake=H;const J=(()=>{const fe=document.createElement("canvas");fe.width=512,fe.height=64;const B=fe.getContext("2d"),W=B.createLinearGradient(0,0,512,0);return W.addColorStop(0,"rgba(255,220,170,0)"),W.addColorStop(.45,"rgba(255,226,180,0.5)"),W.addColorStop(.55,"rgba(255,226,180,0.5)"),W.addColorStop(1,"rgba(255,220,170,0)"),B.fillStyle=W,B.fillRect(0,0,512,64),new ft(fe)})(),Q=new N(new ot(120,2.2),new Xe({map:J,transparent:!0,opacity:.35,blending:Xt,depthWrite:!1,fog:!1}));Q.position.set(-10,7.5,-166),t.add(Q)}await _n("worker1.glb"),await ei(t,"worker1.glb",{x:-7.5,y:2.18,z:-2,ry:-1.4,height:1.72})}if(e==="dock"&&s.setState){const X=s.setState.bind(s),ee=new Qe(9083552),le=new Qe(14723710),he=n.toneMappingExposure,Ce=Se=>{const V=Math.max(0,Math.min(1,Se||0));t.userData.nightSky&&t.userData.nightSky.material.color.copy(ee).lerp(le,V*.8),t.userData.dawnLight&&(t.userData.dawnLight.intensity=V*1.5),n.toneMappingExposure=he+V*.12};s.setState=function(Se){X(Se),Se&&Se.dawn!==void 0&&Ce(Se.dawn)},Ce(((Je=s.state)==null?void 0:Je.dawn)??0)}const ht=[],Ke=[];t.traverse(X=>{var ee,le;(ee=X.userData)!=null&&ee.spin&&ht.push(X),((le=X.userData)==null?void 0:le.blink)!==void 0&&Ke.push(X)});const bt=t.userData.smokePuffs||[];let We=0,U=!1,T=null,$=null,be=0;return r||(n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0),{setStorm(X){U=!!X,Ne.opacity=U?.55:Ze?.12:0,Pe.opacity=U?1:0,ie.material.opacity=U?.02:e==="dock"?.04:.08,tt.opacity=U||e==="dawn"?0:.8,t.fog&&(U?(t.fog.color.copy(j).lerp(new Qe(330254),.72),t.fog.density=Gt+.007):(t.fog.color.copy(j),t.fog.density=Gt))},update(X){We+=X,G.offset.x=We*.004,G.offset.y=We*.007,k&&(k.material.uniforms.time.value=We*.35),ie.rotation.y=We*.01,ie.position.y=Math.sin(We*.12)*.3,Ae.rotation.y=We*.004;for(const V of ht)V.rotation.y+=X*V.userData.spin;for(const V of Ke)V.visible=Math.sin(We*2.2+V.userData.blink)>-.15;for(const V of bt)V.sp.position.y+=X*V.speed,V.sp.position.x+=X*.32,V.sp.position.y>14&&(V.sp.position.y=6.2,V.sp.position.x=-24.6+(Math.random()-.5)*.5),V.sp.material.opacity=.2*Math.max(0,1-(V.sp.position.y-6)/7.5);for(const V of lt)V.obj.position.x+=X*V.speed,V.obj.position.x>48&&(V.obj.position.x=-48);for(const V of t.userData.walkers||[]){const oe=V.bx-V.ax,De=V.bz-V.az,me=Math.hypot(oe,De)||1;V.t+=X*V.speed*V.dir/me,V.t>=1&&(V.t=1,V.dir=-1),V.t<=0&&(V.t=0,V.dir=1),V.root.position.x=V.ax+oe*V.t,V.root.position.z=V.az+De*V.t,V.root.rotation.y=Math.atan2(oe*V.dir,De*V.dir),V.shadow.position.x=V.root.position.x,V.shadow.position.z=V.root.position.z}for(const V of t.userData.mixers||[])V.update(X);for(const V of t.userData.people||[]){V.group.position.y=V.baseY+Math.sin(We*1.25+V.phase)*.006,V.head.rotation.y=Math.sin(We*.45+V.phase)*.16;for(const oe of V.arms)oe.rotation.z=oe.userData.baseZ+Math.sin(We*.7+V.phase)*.02}for(const V of t.userData.splashes||[]){V.phase+=X*.9,V.phase>1&&(V.phase=0,V.m.position.x=-13+Math.random()*26,V.m.position.z=-8+Math.random()*18);const oe=.2+V.phase*.75;V.m.scale.set(oe,oe,oe),V.m.material.opacity=.22*(1-V.phase)}const ee=t.userData.fire;ee&&(ee.light.intensity=16+Math.sin(We*13)*3+Math.sin(We*21.7)*2,ee.flames.forEach((V,oe)=>{V.scale.y=.95+oe*.16+Math.sin(We*9+oe*2)*.12,V.material.opacity=.65+Math.sin(We*11+oe)*.15}),ee.smoke.forEach((V,oe)=>{V.position.y+=X*(.25+oe*.04),V.position.x+=X*.08,V.position.y>3.2&&(V.position.y=1.3),V.material.opacity=.15*Math.max(0,1-(V.position.y-1.3)/2)}));const le=t.userData.craneLoad;le&&(le.rotation.z=Math.sin(We*.6)*.012,le.rotation.x=Math.sin(We*.45+1)*.008);const he=document.getElementById("title-screen"),Ce=he&&!he.classList.contains("leaving")?"title":document.querySelector(".chapter-card")?"chapter":document.querySelector(".dialogue")?"dialogue":null;if(Ce!==T){T&&$&&i.position.copy($),T=Ce,$=Ce?i.position.clone():null,be=0;for(const V of t.userData.walkers||[])V.root.visible=Ce!=="title"}if(Ce&&$)if(be+=X,Ce==="title")i.position.x=$.x+Math.sin(be*.1)*1.1,i.position.z=$.z+Math.cos(be*.075)*.55;else if(Ce==="chapter"){const V=Math.min(1,be/4),oe=V*V*(3-2*V);i.position.x=$.x-oe*1.4,i.position.z=$.z-oe*1.8}else{const V=Math.min(1,be/2.2),oe=V*V*(3-2*V),De=new O;i.getWorldDirection(De),i.position.copy($).addScaledVector(De,(e==="bridge"?.22:.42)*oe)}const Se=t.userData.heroShip;if(Se){Se.position.y=1.2+Math.sin(We*.65)*.035,Se.rotation.z=Math.sin(We*.48)*.006;const V=Se.userData.searchLight,oe=Se.userData.searchTarget;V&&oe&&(oe.position.x=8+Math.sin(We*.18)*9,oe.position.z=12+Math.cos(We*.13)*8,oe.updateMatrixWorld(),Se.userData.aimBeam&&Se.userData.aimBeam());const De=Se.userData.flag;if(De&&(De.rotation.y=.2+Math.sin(We*1.8)*.12),t.userData.heroDeparting){Se.position.x-=X*.055;const me=t.userData.heroWake;me&&(me.position.x=Se.position.x+19.5)}}if(U?(ct-=X,ct<=0&&(dt=1,ct=5+Math.random()*6),dt=Math.max(0,dt-X*5.5),Ue.intensity=dt*dt*4.2):Ue.intensity=0,U||at){const V=Ve.geometry.attributes.position;for(let oe=0;oe<V.count;oe+=1){let De=V.getY(oe)-X*30;De<0&&(De=30),V.setY(oe,De),V.setX(oe,V.getX(oe)+X*4)}V.needsUpdate=!0}},dispose(){G.dispose(),k&&(k.geometry.dispose(),k.material.dispose()),D&&D.dispose(),R&&R.dispose()}}}const Ru="sb_chapter3_save_v2";function Ss(s,e,t,n){try{localStorage.setItem(Ru,JSON.stringify({game:JSON.parse(JSON.stringify(s)),phase:e,clockMinutes:t,visual:n,at:Date.now()}))}catch{}}function Mp(){try{const s=localStorage.getItem(Ru);if(!s)return null;const e=JSON.parse(s);return!e||!e.game||!e.phase?null:e}catch{return null}}function Sp(){try{localStorage.removeItem(Ru)}catch{}}function f2(){return!!Mp()}const Pu={tank:0,watch:!1,bridge:0,lamp:!1,abort:!1,lottery:!1,gate:!1,ship:"docked",dawn:0},I={game:Kh(),scene:null,sceneName:null,raf:0,last:0,busy:!1,fx:null,phase:null,visual:{...Pu}},qn={minutes:240},p2=()=>localStorage.getItem("sb_quality")||(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"standard":"high");window.__quality=p2();const ji={frames:0,elapsed:0,lowered:!1};function Tp(s){var t;I.raf=requestAnimationFrame(Tp);const e=Math.min((s-I.last)/1e3,.05);if(I.last=s,I.scene&&I.scene.update&&I.scene.update(e),I.fx&&I.fx.update&&I.fx.update(e),ji.frames+=1,ji.elapsed+=e,ji.elapsed>=2.5){const n=ji.frames/ji.elapsed;!ji.lowered&&n<42&&((t=I.scene)!=null&&t.renderer)&&(ji.lowered=!0,I.scene.renderer.setPixelRatio(1),Ci("帧率偏低，已自动降低分辨率以保持流畅；可在设置里切换画质。",5200),console.info("[perf] lowered pixel ratio to 1.0")),ji.frames=0,ji.elapsed=0}}I.last=performance.now();I.raf=requestAnimationFrame(Tp);window.addEventListener("resize",()=>{I.scene&&I.scene.resize&&I.scene.resize()});function Lu(s,e,t={}){var i,r;I.scene&&I.scene.dispose&&I.scene.dispose(),nt.stage.innerHTML="";const n=s(nt.stage,t);return I.scene=n,I.sceneName=e,I.fx&&((r=(i=I.fx).dispose)==null||r.call(i),I.fx=null),bp(n,e).then(o=>{I.scene===n&&(I.fx=o)}),n}function Ts(s=!1){var t;nf(),I.scene&&I.scene.dispose(),nt.stage.innerHTML="",s&&(I.visual={...Pu});try{I.scene=o_(nt.stage,{})}catch(n){console.warn("3D unavailable, falling back to text",n),I.scene=null,nt.stage.innerHTML='<div class="stage-fallback">3D 场景无法初始化。<br />你仍然可以继续文字流程；请检查浏览器是否启用了 WebGL。</div>',(t=document.getElementById("title-loading"))==null||t.classList.add("hidden");return}I.sceneName="dock",I.scene.setState(I.visual),I.scene.focus("overview");const e=I.scene;bp(e,"dock").then(n=>{I.scene===e&&(I.fx=n)}).catch(()=>{}).finally(()=>{var n;(n=document.getElementById("title-loading"))==null||n.classList.add("hidden")}),I.scene.onPick(n=>{I.busy||Ep(n)})}function Ep(s){if(!I.scene)return;const e={tank:{title:"闭环水箱",body:"两个水箱，一套闭环。提前启用要两个潮周期；第三班以后就来不及标定。",tag:"记录会读作：远驻准备"},bridge:{title:"接驳桥",body:"坞和船之间唯一的硬连接。返港要它，公用泊位也要它。收回它，船才走得掉。",tag:"记录会读作：返港准备"},lamp:{title:"归泊灯",body:"岸上最亮的一盏。灯亮着，整片海都知道船要回来。",tag:"记录会读作：返港准备"},abort:{title:"中止柄",body:"把柄交给周岚，她就能真的把船停下来。她会不会拉，不看你签了什么，看你怎么对她。",tag:"记录会读作：授权前提"},lottery:{title:"公用泊位公示板",body:"抽签名单要当众上墙。普通人上船，是第三种合法用途。",tag:"记录会读作：公用泊位"},ship:{title:"望海号",body:"六十米，民用试验船，没有武器。它还没有离开过岸。",tag:"公开记录会替它记住今晚"}};e[s]&&bm(e[s]),I.scene.focus(s),I.scene.pulse(s),setTimeout(()=>I.scene&&I.scene.focus("overview"),4200)}function Si(){const s=I.game.shifts.filter((i,r)=>i&&I.game.locked[r]).length,e=qn.minutes,t=String(Math.floor(e/60)).padStart(2,"0"),n=String(e%60).padStart(2,"0");Rr({clock:e<=0?"天亮了":`距天亮 ${t}:${n}`,count:s,visible:!0,chapter:"第四班以前"}),_m(I.game)}function m2(s){var e;if(qn.minutes=Math.max(0,qn.minutes-s),I.sceneName==="dock"&&((e=I.scene)!=null&&e.setState)){const t=Math.min(.55,.03+(240-qn.minutes)/240*.5);I.visual.dawn=t,I.scene.setState({dawn:t})}Si()}function Ap(){I.game=Kh(),qn.minutes=240,Si()}const zo=s=>new Promise(e=>setTimeout(e,s)),Ii=s=>{var e;return(e=document.getElementById("letterbox"))==null?void 0:e.classList.toggle("on",s)},Cp=()=>{document.body.classList.add("shake"),setTimeout(()=>document.body.classList.remove("shake"),420)},g2={tank:"你把阀轮转了四圈。水从坞下的暗管里涌上来，带着铁锈味。两个水箱开始变重。",watch:"夜班名单一盏一盏亮起来。十二个人留在船上，岸上的床空着。",bridge:"桥面伸出去，咬住船边的卡口。你蹲下来，在标定线上画了一道粉笔印。",lamp:"归泊灯亮了。光柱扫过海面，惊起一只看不见的水鸟。",abort:"你把中止柄从调度台上取下来，交到周岚手里。她掂了掂，没有说话。",lottery:"抽签箱打开。名字一张一张写上公示板。有人问：今晚真的能上船吗？"},v2={tank:{tank:1},watch:{watch:!0},bridge:{bridge:1},lamp:{lamp:!0},abort:{abort:!0},lottery:{lottery:!0}};function x2(s){const e=v2[s];if(e&&Object.assign(I.visual,e),!I.scene)return;I.scene.setState(I.visual);const t=fi[s].hotspot;I.scene.focus&&I.scene.focus(t==="ship"?"ship":t),I.scene.pulse&&I.scene.pulse(t),setTimeout(()=>{I.scene&&I.scene.focus&&I.scene.focus("overview")},2600)}async function y2(){await Vs(350);let s;try{const e=await nu(()=>import("./tank-CEDjT1gp.js"),[],import.meta.url);s=Lu(e.createTankScene,"tank")}catch(e){console.warn("tank scene unavailable",e),await es(350);return}s.setState({level:0,valveOpen:!1,pressure:0,dawn:.05}),s.focus&&s.focus("tanks"),await es(350),await Tt("转动阀轮。水从坞下的暗管里涌上来，带着铁锈味。",{hold:0}),await new Promise(e=>{let t=!1;s.onInteract&&s.onInteract(n=>{n==="valve"&&!t&&(t=!0,e())}),setTimeout(()=>{t||(t=!0,e())},9e3)}),Vn("valve"),s.setState({valveOpen:!0}),s.focus&&s.focus("valve"),await new Promise(e=>{const t=performance.now(),n=setInterval(()=>{const i=Math.min(1,(performance.now()-t)/1500);s.setState({level:i,pressure:.15+i*.75}),i>=1&&(clearInterval(n),e())},50)}),await zo(700),No(),await Vs(350),Ts(!1),I.scene&&I.scene.focus&&I.scene.focus("tank"),await es(350)}async function w2(s){if(!I.busy){I.busy=!0,No();for(const e of s){Vn("clunk"),I.game.locked[e]=!0,an("shift_execute",{index:e,action:I.game.shifts[e]}),m2(60);const t=I.game.shifts[e];Si(),t==="tank"&&await y2(),x2(t),await Tt(`<span class="em">${["第一班","第二班","第三班","第四班"][e]}</span> · ${fi[t].name}<br />${g2[t]}`,{hold:2100}),Ci(`公开记录已写入：${fi[t].log}`,3200),await zo(500)}I.busy=!1}}function _2(){const s=I.game;if(!s.declared)return"你还没申报用途。<br /><b>记录会替你说话。</b>";const e={yuan:"远驻",fan:"返港",public:"公用泊位"}[s.declared],t={abort:"后两班必须把中止柄交给周岚。",returnProof:"后两班必须补齐接驳桥与归泊灯。",publicProof:"后两班必须补齐桥、中止柄与抽签。",finishYuan:"后两班必须补齐夜班与中止柄。",lateYuan:"夜班和中止柄都没赶上。剩下两个班次补不齐，远驻已经来不及。",latePublic:"桥、柄、签一件都没排上。后两班补不齐三件，公用泊位已经来不及。",record:"按公开记录办。"}[s.condition],n=s.condition==="lateYuan"||s.condition==="latePublic";return`你已申报：<b>${e}</b>${t?`<br /><span class="${n?"late-warn":""}">${n?"⚠ ":""}条件：${t}</span>`:""}`}function Do(s,e,t,n,i){I.phase=s===0?"plan1":"plan2",Si(),I.scene&&I.scene.focus&&I.scene.focus("overview"),gm({state:I.game,start:s,end:e,title:t,kicker:n,note:e<=1?"点设备再点班次；点已排班次可撤回。执行后邵平会复核。":"天亮前只剩两个班次。点设备再点班次；点已排班次可撤回。",intent:_2(),executeLabel:i,onPlace:(r,o)=>{const a=Xp(I.game,r,o);return a.ok&&(Si(),Ss(I.game,I.phase||"plan1",qn.minutes,I.visual),Vn("tick")),a},onUnplace:r=>{const o=qp(I.game,r);if(o&&o.ok&&(Si(),Ss(I.game,I.phase||"plan1",qn.minutes,I.visual),o.cleared&&o.cleared.length)){const a=o.cleared.map(l=>fi[l.action].short).join("、");Ci(`接驳桥撤下，${a}也一并撤下。`,2800)}return o&&o.ok},onExecute:async()=>{await w2(s===0?[0,1]:[2,3]),s===0?(await S2(),await T2(),await E2(),await A2()):await B2()}})}async function b2(){tf(),zs("night"),Ii(!0),I.scene&&I.scene.focus&&(I.scene.focus("ship",.9),setTimeout(()=>I.scene&&I.scene.focus("overview",9),800)),document.getElementById("title-screen").classList.add("leaving"),await zo(400),await vm(),Rr({visible:!0,clock:"距天亮 04:00",count:0}),await Tt("危机纪元十二年。浮坞七号。",{hold:2200}),await Tt("你是顾苇。浮坞七号的见习调度员。",{hold:2600}),await Tt("船叫望海。它还没有离开过岸。",{hold:2600}),await Tt("天亮前还有四个班次。四个班之后，邵平会来查公开记录。",{hold:3200}),await Tt("你手里有六个开关。每班只能动一个。",{hold:2600}),Ii(!1),I.game.intent=await of(),an("intent",{intent:I.game.intent});const s=await xm();Hp(I.game,s),an("note",{choice:s}),await Tt(s==="follow"?"你把条子折好，放进内袋。纸边硌着肋骨。":s==="report"?"你把条子交给邵平。他看完，折回原样，什么也没说。":"火苗舔掉最后一行字。你听见自己的呼吸。",{hold:2600}),Si(),await wm(),I.game.permitSign=await ym(),an("permit",{sign:I.game.permitSign});const t=I.game.permitSign==="name"?"你在许可上写下自己的名字。纸很薄，笔尖划破了一点。":I.game.permitSign==="anon"?"你写下“值班调度”。四个字，谁都可能是你。":"邵平签了字。他把笔递回来时，看了你一眼。";await Tt(t,{hold:2600}),Ss(I.game,"plan1",qn.minutes,I.visual),Do(0,1,"排班 · 前两班","潮位还够。先动哪两件？","执行前两班")}async function M2(){I.scene&&I.scene.focus("overview"),await Tt("第三班前。老纪在调度台边等你。<br />他在浮坞干了二十二年。",{hold:2800});const s=await ze({speaker:"老纪",role:"浮坞老工人",line:"我闺女在抽签名单上。她不是船员，可她会看泵、会做饭。<br />你要是报远驻——能不能带上她？",choices:[{value:"board",label:"让她上船。",desc:"周岚会记住。公开记录多一行，第四班潮窗少十秒。"},{value:"refuse",label:"名单不能改。",desc:"周岚会记住。潮窗不变。"},{value:"self",label:"让她自己决定。",desc:"不写进公开记录。周岚会多看你一眼。"}]});jp(I.game,s),an("old_ji",{choice:s}),Si(),await ze({speaker:"老纪",role:"浮坞老工人",line:s==="board"?"老纪把一张皱巴巴的名单塞给你。<br />周岚在远处看着，没说话。":s==="refuse"?"老纪点点头，把名单折回去。<br />周岚转过身，去检查缆绳。":"老纪愣了一下，然后笑了。<br />“她自己的事，让她自己说。”"}),s==="board"?await ze({speaker:"周岚",role:"夜班领班",line:"你把她写在公开记录上，邵平天亮就会看到。<br />她会晕船。你最好记得这一点。"}):s==="refuse"?await ze({speaker:"周岚",role:"夜班领班",line:"老纪在浮坞干了二十二年。<br />你拒绝的不是一张名单。"}):await ze({speaker:"纪小雨",role:"抽签名单上的人",line:"我自己说。<br />我不需要谁替我签字——但我要知道船往哪儿开。"})}async function S2(){await Tt("第二班结束前，周岚站在舱门口点名。",{hold:2200});const s=await Rm();I.game.rollCall=s,an("roll_call",{name:s,correct:s==="老吴"}),s==="老吴"?(gn(I.game,.03),await ze({speaker:"周岚",role:"夜班领班",line:"老吴没应。<br />他在二号舱，我去看。"}),await Tt("老吴从二号舱爬上来，手上有水。",{hold:2200})):(gn(I.game,-.03),await ze({speaker:"周岚",role:"夜班领班",line:"不是他。<br />老吴没应。你连自己班上的人都记不住。"}))}async function T2(){await Tt("第二班结束前，周岚在压载舱口蹲了下来。",{hold:2400});const s=await ze({speaker:"周岚",role:"夜班领班",line:"二号压载舱渗水。<br />补，还是记一笔继续？",choices:[{value:"fix",label:"补。",desc:"花时间，但船底不会带伤出港。"},{value:"log",label:"记一笔，继续。",desc:"不耽误潮位，但周岚会记住。"}]});s==="fix"?(I.game.leakFixed=!0,gn(I.game,.05),await ze({speaker:"周岚",role:"夜班领班",line:"给我十分钟。<br />你去盯排班。"})):(I.game.leakIgnored=!0,gn(I.game,-.1),await ze({speaker:"周岚",role:"夜班领班",line:"好。<br />我记在值班日志上。你也签个字。"})),an("leak",{choice:s})}async function E2(){if(zs("tense"),Vn("radio"),await Tt("调度台上的电话响了。没有来电显示。",{hold:2400}),I.game.luojiNote==="report"){await ze({speaker:"电话那头",role:"没有落款的声音",line:"邵平在你旁边吗？<br />……那就算了。"}),I.game.luojiCall="hungup";return}const s=await ze({speaker:"电话那头",role:"没有落款的声音",line:I.game.luojiNote==="follow"?"顾苇。你收到我的条子了。<br />望海号今晚会离开岸吗？":"顾苇。望海号今晚会离开岸吗？",choices:[{value:"yes",label:"“会。”",desc:"给他一个明确的答复。"},{value:"deny",label:"“它只是一次试验。”",desc:"把问题推回程序。"},{value:"why",label:"“你为什么关心一条民用船？”",desc:"先问他的理由。"}]});I.game.luojiCall=s,await ze({speaker:"电话那头",role:"没有落款的声音",line:s==="yes"?"“好。<br />别在记录上留你的名字。”":s==="deny"?"“试验也会留下航迹。<br />你比我清楚。”":"“因为舰队不会允许一艘船自己决定去哪儿。<br />而普通人需要一条不需要许可的路。”"}),await Tt("电话挂断了。忙音比说话声更长。",{hold:2200})}async function A2(){var a,l;if(I.busy=!0,zs("tense"),Ii(!0),I.scene){I.scene.focus("overview",1.6),(l=(a=I.scene).playBoarding)==null||l.call(a);for(let c=0;c<5;c+=1)setTimeout(()=>Vn("step"),350+c*900)}await Tt("第二班结束。潮位开始退。<br />邵平上了坞。",{hold:3200}),Ii(!1);const s=So(I.game,2);let e;s.yuan>=2?e='水箱、夜班。前两班你就把船往岸外推。<span class="em">你想让它走。</span>':s.fan>=2?e="桥、灯。前两班你都在准备让它回来。":s.yuan>=1&&s.fan>=1?e="一份记录里有两个方向。你还没决定，还是不想让我知道？":s.yuan===1?e="你先动了一件远驻的东西。剩下那一件呢？":s.fan===1?e="你给返港留了一步。另一只脚呢？":e="前两班，你什么都没动。天亮之前，你打算让这艘船做什么？",await ze({speaker:"邵平",role:"现场复核员",line:e});let t=null;const n=I.game.shifts.slice(0,2),i=n.includes("tank"),r=!n.includes("watch")&&!n.includes("abort"),o=!["bridge","lottery","abort"].some(c=>n.includes(c));for(;!t;){const c=So(I.game,2);if(await ze({speaker:"邵平",role:"现场复核员",line:`记录现在读作：<span class="em">远驻 ${c.yuan} · 返港 ${c.fan} · 授权 ${c.law} · 公用 ${c.public}</span>。<br />你要报哪一种用途？`,choices:[{value:"yuan",label:"远驻：让它离开岸，自己过一夜。",desc:i?r?"夜班和中止柄都没赶上；选它也只能按记录走。":"需要水箱、夜班，以及交给乘员组的中止柄。":"水箱没在前两班启用，潮周期已经不够了。"},{value:"fan",label:"返港：让它出去，再回来。",desc:"需要接驳桥与归泊灯。"},{value:"public",label:"公用泊位：把泊位让给抽签的人。",desc:o?"桥、柄、签一件都没排上；两个班次补不齐，选它也只能按记录走。":"需要接驳桥、中止柄与公开抽签。"},{value:"none",label:"不申报。记录写什么，就是什么。",desc:"邵平会按记录自行判断。"}]}).then(f=>{t=f}),t==="none"){hd(I.game,null),await ze({speaker:"邵平",role:"现场复核员",line:"那我按记录办。天亮之前，别再让我看见两套说法。"});break}const d=hd(I.game,t);if(an("declare",{declared:t,condition:d.condition,ok:d.ok}),!d.ok){t=null,await ze({speaker:"邵平",role:"现场复核员",line:d.why});continue}let h;d.condition==="abort"?h="后两班，把中止柄交给周岚。否则我当场否决。":d.condition==="finishYuan"?h="你手上还缺证据。后两班补夜班，再把柄交给周岚。":d.condition==="lateYuan"?h="夜班和中止柄都没赶上。天亮前只剩两个班次，补不齐了。<br />远驻——已经来不及。按记录走。":d.condition==="latePublic"?h="桥、柄、签，一件都没排上。两个班次补不齐三样。<br />公用泊位已经来不及了。按记录走。":d.condition==="returnProof"&&d.skeptical?h="前两班的记录里，没有一样东西是往岸上回的。要我怎么信你？<br />后两班补桥和灯。记录里要是还留着远驻的准备，我会取消。":d.condition==="returnProof"?h="桥和灯还没齐。后两班补齐。":d.condition==="publicProof"?h="公用泊位要桥、要柄、要名单。后两班把这三样摆到桌面上。":d.condition==="record"?h="那我按记录办。天亮见。":h="记录够了。后两班随你，但别再动新的方向。",await ze({speaker:"邵平",role:"现场复核员",line:h}),await ze({speaker:"邵平",role:"现场复核员",line:'还有一句，不是复核。<br />你把船当什么，它就会变成什么。<span class="em">别把别人当开关。</span>'}),await C2()}await F2(),I.busy=!1,await M2(),I.game.extraCrew&&await R2(),await Tt("潮位又退了一格。<br />第三班前，浮坞的灯忽然全灭了。",{hold:2400}),await P2(),await L2(),Ss(I.game,"plan2",qn.minutes,I.visual),Do(2,3,"排班 · 后两班","潮位在退。邵平在岸上看着。","执行后两班")}async function C2(){if(I.game.shifts.slice(0,2).includes("tank")){const e=await ze({speaker:"邵平",role:"现场复核员",line:"水箱为什么排在第一班？",choices:[{value:"tide",label:"“只有前两班够两个潮周期。”",desc:"按物理规则回答。"},{value:"want",label:"“因为我想让它走。”",desc:"不掩饰自己的意图。"},{value:"random",label:"“随便排的。”",desc:"把排班说成偶然。"}]});e==="random"?(I.game.shaopingLie=!0,gn(I.game,-.1),await ze({speaker:"邵平",role:"现场复核员",line:"随便排的，正好排在水箱唯一的窗口上。<br />我记下了。"})):(gn(I.game,.05),await ze({speaker:"邵平",role:"现场复核员",line:e==="tide"?"对。潮周期不等人。":"至少你没把我当傻子。"}))}if(I.game.shifts.slice(0,2).includes("bridge")){const e=await ze({speaker:"邵平",role:"现场复核员",line:"桥和灯，你更信哪一个？",choices:[{value:"bridge",label:"“桥。人得走上去。”",desc:"把返港落在硬连接上。"},{value:"lamp",label:"“灯。船得先看见岸。”",desc:"把返港落在光上。"},{value:"neither",label:"“都不信。我只信记录。”",desc:"不替设备背书。"}]});gn(I.game,.02),await ze({speaker:"邵平",role:"现场复核员",line:e==="bridge"?"桥上走的是人。<br />记住这一点。":e==="lamp"?"灯只能照见它照见的东西。<br />别把光当岸。":"记录也不会替你走上去。"})}if(I.game.luojiNote&&!I.game.noteKnown){const e=await ze({speaker:"邵平",role:"现场复核员",line:"罗辑办公室的人，今晚来过浮坞吗？",choices:[{value:"no",label:"“没有。”",desc:"把条子的事压下去。"},{value:"yes",label:"“来过。留了一张条子。”",desc:"把罗辑供出来。"},{value:"unknown",label:"“我不认识什么罗辑办公室。”",desc:"装傻。"}]});e==="yes"?(I.game.noteKnown=!0,gn(I.game,.1),await ze({speaker:"邵平",role:"现场复核员",line:"条子呢？<br />……你留着吧。今晚我不查它，但你别拿它当护身符。"})):e==="no"?(I.game.shaopingLie=!0,gn(I.game,-.1),await ze({speaker:"邵平",role:"现场复核员",line:"浮坞的访客登记不是我管的。<br />但你别忘了，记录不只你一个人会写。"})):(gn(I.game,-.05),await ze({speaker:"邵平",role:"现场复核员",line:"不认识最好。<br />今晚你只认识望海号。"}))}else I.game.luojiNote==="report"&&await ze({speaker:"邵平",role:"现场复核员",line:"条子我收到了。<br />你至少没把我当外人。"})}async function R2(){await Tt("纪小雨在货舱口等你。<br />她手里攥着那张名单。",{hold:2400});const s=await ze({speaker:"纪小雨",role:"抽签名单上的人",line:"顾姐。我会不会死？",choices:[{value:"truth",label:"“我不知道。但船会尽量回来。”",desc:"不替她保证。"},{value:"comfort",label:"“不会。天亮就回来。”",desc:"给她一个能抓住的承诺。"},{value:"zhou",label:"“这话让周岚跟你说。”",desc:"把回答交回给她自己的领班。"}]});I.game.xiaoyuAnswer=s,an("xiaoyu",{answer:s}),s==="truth"?(gn(I.game,.05),await ze({speaker:"纪小雨",role:"抽签名单上的人",line:"好。<br />那我至少知道自己在赌什么。"})):s==="comfort"?(gn(I.game,-.05),await ze({speaker:"纪小雨",role:"抽签名单上的人",line:"你骗人。<br />但我谢谢你。"})):(gn(I.game,.03),await ze({speaker:"纪小雨",role:"抽签名单上的人",line:"她也是这么说的。<br />你们大人真奇怪。"}))}async function P2(){var t,n,i,r,o,a,l,c,d,h;Ii(!0),document.body.classList.add("crisis"),(t=document.getElementById("weather"))==null||t.classList.add("storm"),(i=(n=I.scene)==null?void 0:n.focus)==null||i.call(n,"ship",1.4),(o=(r=I.fx)==null?void 0:r.setStorm)==null||o.call(r,!0),pd(!0),Vn("alarm"),Vn("thunder"),Cp(),await Tt("第三班前。岸电跳了。<br />浮坞只剩下应急电池。",{hold:3e3});const s=await ze({speaker:"周岚",role:"夜班领班",line:"一个回路。你保哪个？<br />压载泵、接驳桥液压、岸灯，还是无线电。",choices:[{value:"pump",label:"保压载泵。",desc:"第四班配载更稳；潮窗不会因半压缩短。"},{value:"bridge",label:"保接驳桥液压。",desc:"返港对线窗口更宽；桥不会在半途卡住。"},{value:"lights",label:"保岸灯和归泊灯。",desc:"邵平能看见你做的每一件事；周岚会记住。"},{value:"radio",label:"保无线电。",desc:"也许能听见不该听见的东西。"}]});if(Vp(I.game,s),an("power",{choice:s}),await ze({speaker:"周岚",role:"夜班领班",line:s==="pump"?"压载泵嗡了一声。至少水还能动。":s==="bridge"?"桥的液压表回到绿区。桥不会在半途卡住。":s==="lights"?"岸灯亮着。天亮之前，邵平能看见你做的每一件事。":"无线电里只有静电。然后，有人开始说话。"}),s==="lights"&&gn(I.game,.05),s==="radio"){await Tt("无线电里只有静电。<br />巡逻频道不会停在一个频率上等你。",{hold:2200});const f=await Im({seconds:20});an("radio_tune",{tuned:f}),f?(Vn("radio"),await ze({speaker:"舰队通讯",role:"截获的频道",line:"……巡逻艇正往浮坞方向去。重复，巡逻艇正往浮坞方向去……",choices:[{value:"warn",label:"通知罗辑办公室。",desc:"让他们处理；你会欠一个人情。"},{value:"hide",label:"关掉无线电。",desc:"让船照原计划走。"}]})==="warn"?(ud(I.game,!1),I.game.luojiWarned=!0,gn(I.game,.05),await ze({speaker:"电话那头",role:"没有落款的声音",line:"知道了。<br />今晚不会有巡逻艇靠近浮坞。"})):(ud(I.game,!0),await ze({speaker:"周岚",role:"夜班领班",line:"你听见了。<br />那你也知道天亮前会发生什么。"}))):await ze({speaker:"周岚",role:"夜班领班",line:"只有静电。<br />你保住了无线电，但什么也没听见。"})}document.body.classList.remove("crisis"),(a=document.getElementById("weather"))==null||a.classList.remove("storm"),(c=(l=I.fx)==null?void 0:l.setStorm)==null||c.call(l,!1),pd(!1),(h=(d=I.scene)==null?void 0:d.focus)==null||h.call(d,"overview",1.6),Ii(!1)}async function L2(){var s,e,t,n,i,r,o,a,l,c;for(;;){const d=[];I.game.talkedZhoulan||d.push({value:"zhoulan",label:"找周岚。",desc:"她还在压载台边。"}),I.game.talkedLaoji||d.push({value:"laoji",label:"找老纪。",desc:"他在集装箱后面抽烟。"}),I.game.talkedShaoping||d.push({value:"shaoping",label:"找邵平。",desc:"他在岸上等天亮。"}),I.game.walkedShip||d.push({value:"ship",label:"去船边看看。",desc:"望海号还靠在坞边。"}),I.game.luojiNote==="follow"&&!I.game.calledLuoji&&d.push({value:"luoji",label:"给罗辑回个电话。",desc:"条子还在你内袋里。"}),d.push({value:"start",label:"开始后两班。",desc:"不聊了，干活。"});const h=await ze({speaker:"顾苇",role:"值班调度",line:'离开工还有一会儿。<br /><span class="em">可选</span>：你可以再找个人说句话，也可以直接开始。',choices:d});if(h==="start")return;h==="zhoulan"?((e=(s=I.scene)==null?void 0:s.focus)==null||e.call(s,"console",1.4),await I2()):h==="laoji"?((n=(t=I.scene)==null?void 0:t.focus)==null||n.call(t,"tank",1.4),await D2()):h==="shaoping"?((r=(i=I.scene)==null?void 0:i.focus)==null||r.call(i,"lamp",1.4),await O2()):h==="ship"?((a=(o=I.scene)==null?void 0:o.focus)==null||a.call(o,"ship",1.4),await N2()):h==="luoji"&&await U2(),(c=(l=I.scene)==null?void 0:l.focus)==null||c.call(l,"overview",1.6)}}async function I2(){I.game.talkedZhoulan=!0,gn(I.game,.03),await ze({speaker:"顾苇",role:"值班调度",line:"“你男人，是在望海号的姊妹船上？”"}),await ze({speaker:"周岚",role:"夜班领班",line:"上一班。船出去，没回来。<br />记录上写‘失联’，连个‘沉’字都不肯写。"});const s=await ze({speaker:"周岚",role:"夜班领班",line:"所以我不替别人签字。<br />你要是让我拿柄，就得让我真的能停下来。",choices:[{value:"promise",label:"“你能。”",desc:"把话说明白。"},{value:"ask",label:"“那你为什么还留在浮坞？”",desc:"问她自己的理由。"}]});await ze({speaker:"周岚",role:"夜班领班",line:s==="promise"?"记住你说的。<br />我会的。":"因为总得有人记得那条船的名字。<br />名字不在记录里，就真的没了。"});const e=await ze({speaker:"顾苇",role:"值班调度",line:"“他叫什么名字？”",choices:[{value:"write",label:"“我可以在记录里补一行。”",desc:"让公开记录多一个名字。"},{value:"keep",label:"“你记着就够了。”",desc:"有些名字不进档案。"}]});await ze({speaker:"周岚",role:"夜班领班",line:e==="write"?"他叫周屿。<br />岛屿的屿。别写错。":"嗯。<br />我记着。"})}async function D2(){I.game.talkedLaoji=!0,gn(I.game,.03),await ze({speaker:"老纪",role:"浮坞老工人",line:"我婆娘死在这座坞上。<br />那年还没有望海号，只有一排没盖完的桩。"});const s=await ze({speaker:"老纪",role:"浮坞老工人",line:"所以我知道哪根缆会断，哪块板会响。<br />你今晚要带谁上船，我不拦。但别把名字写错。",choices:[{value:"thanks",label:"“谢谢你，老纪。”",desc:"接住这份人情。"},{value:"ask",label:"“你女儿知道这些吗？”",desc:"问纪小雨。"}]});await ze({speaker:"老纪",role:"浮坞老工人",line:s==="thanks"?"别谢我。<br />把船看住。":"她知道。<br />她比你想象的能扛。"}),await ze({speaker:"老纪",role:"浮坞老工人",line:"她娘没见过海。<br />小雨想替她看一眼。<br />就这么简单。"})}async function N2(){I.game.walkedShip=!0,await ze({speaker:"顾苇",role:"值班调度",line:"你走到船边。船壳还是冷的。<br />舷号 07 下面，有人用粉笔写过又擦掉的名字。"});const s=await ze({speaker:"顾苇",role:"值班调度",line:"你要不要把“望海”两个字重新写上去？",choices:[{value:"write",label:"写上去。",desc:"让船带着名字走。"},{value:"leave",label:"不写。",desc:"名字留在心里。"}]});I.game.shipNameWritten=s==="write",await ze({speaker:"顾苇",role:"值班调度",line:s==="write"?"你用粉笔描了一遍。粉笔灰落在袖口上。":"你把手按在船壳上，什么也没写。"})}async function U2(){I.game.calledLuoji=!0,await ze({speaker:"电话那头",role:"没有落款的声音",line:"你打回来，是改主意了，还是害怕了？",choices:[{value:"scared",label:"“害怕。”",desc:"承认。"},{value:"sure",label:"“没改。”",desc:"把话说完。"}]}),await ze({speaker:"电话那头",role:"没有落款的声音",line:"害怕就对了。<br />不怕的人，不会替别人留门。"})}async function O2(){I.game.talkedShaoping=!0,gn(I.game,.03),await ze({speaker:"顾苇",role:"值班调度",line:"“上一次试验，也是你复核的？”"}),await ze({speaker:"邵平",role:"现场复核员",line:"上一次，船没回来。<br />记录上写‘未执行’——因为没人敢写它走了。"});const s=await ze({speaker:"邵平",role:"现场复核员",line:"你今晚要是也写‘未执行’，我签。<br />但你别指望我替你圆。”",choices:[{value:"honest",label:"“这次我会写真的。”",desc:"给他一个可以核对的说法。"},{value:"ask",label:"“你后悔签第一张许可吗？”",desc:"问他的代价。"}]});await ze({speaker:"邵平",role:"现场复核员",line:s==="honest"?"好。<br />我记住了。":"后悔。<br />但总得有人签第一张。"}),await ze({speaker:"顾苇",role:"值班调度",line:"“上一次，死了几个人？”"}),await ze({speaker:"邵平",role:"现场复核员",line:"十二个。<br />记录上写的是零。"})}async function F2(){await ze({speaker:"邵平",role:"现场复核员",line:"还有一件，不在复核表上。<br />这艘船的第一张试验许可，是我签的。<br />它今晚要是跑了，签字的人担着。"});const s=await ze({speaker:"邵平",role:"现场复核员",line:"所以，你最好让我知道我在替什么签字。",choices:[{value:"record",label:"“按记录办。记录不会替谁担着。”",desc:"把责任推回纸面。"},{value:"revoke",label:"“你现在可以撤销。”",desc:"逼他当场表态。"},{value:"why",label:"“你当年为什么签？”",desc:"问他自己的理由。"}]});await ze({speaker:"邵平",role:"现场复核员",line:s==="record"?"邵平看了你一会儿。<br />“记录不会，人会。”":s==="revoke"?"“撤销也得有理由。”<br />他把手插回大衣口袋，“你给我一个。”":"“因为总得有人先相信一次。”<br />他说完，自己先笑了一下。"})}async function k2(){if(!I.scene)return;I.scene.focus("console"),I.scene.pulse&&I.scene.pulse("abort"),await Tt("第三班结束。周岚在调度台边等你。<br />她把中止柄擦了一遍，别回腰上。",{hold:2400}),await Tt("她男人叫周屿。上一班，他没回来。",{hold:2600}),await ze({speaker:"周岚",role:"夜班领班",line:'柄在我这儿。<br />你把它给我，是让我替你签字，还是让我<span class="em">真的能停下来</span>？',choices:[{value:"honest",label:"“真的能停下来。走不走，你到时候自己看。”",desc:"把决定权真的交出去。"},{value:"procedure",label:"“这是程序。你签收就行。”",desc:"让她成为记录上的一个名字。"},{value:"silent",label:"不说话。",desc:"有些问题，不回答也是一种回答。"}]}).then(e=>Yp(I.game,e));const s=I.game.crewChoice==="honest"?"周岚看了你一会儿，把柄别回腰上。<br />“那我自己看。”":I.game.crewChoice==="procedure"?"周岚笑了一下，很短。<br />“程序。好。程序也会让我拉下去。”":"周岚把柄收进袖口，没再问第二遍。";await ze({speaker:"周岚",role:"夜班领班",line:s})}async function B2(){qt(I.game,"abort")&&!I.game.privateDone&&await k2(),await z2();const s=qa(I.game);if(s!=="stay"&&!Zh(I.game,s)){await ze({speaker:"邵平",role:"现场复核员",line:tu(!1)}),await mo("stay");return}s!=="stay"&&await V2(),s==="public"&&qt(I.game,"lottery")&&await W2(),await X2(),I.phase="final",Ss(I.game,"final",qn.minutes,I.visual),await Rp()}async function z2(){const s=I.game.extraCrew?"纪小雨在货舱里。":"船上十二个人，有人问我今晚回不回岸。",e=await ze({speaker:"周岚",role:"夜班领班",line:`${s}<br />你要我怎么说？`,choices:[{value:"truth",label:"“说实话。船可能不回岸。”",desc:"把选择交给船员。"},{value:"lie",label:"“说到天亮就回来。”",desc:"先让他们安心。"},{value:"hers",label:"“你自己判断。你比我更懂他们。”",desc:"把话交回给周岚。"}]});an("crew_muster",{answer:e}),e==="truth"?(ll(I.game,.1),await ze({speaker:"周岚",role:"夜班领班",line:"好。<br />那我就告诉他们：今晚没有人替他们签字。"})):e==="lie"?(ll(I.game,-.15),await ze({speaker:"周岚",role:"夜班领班",line:"他们会信。<br />天亮之后呢？"})):(ll(I.game,.05),await ze({speaker:"周岚",role:"夜班领班",line:"行。<br />这话我来背。"}))}async function H2(){var s,e;await Vs(450);try{const t=await nu(()=>import("./bridge-oALRHC9E.js"),[],import.meta.url),n=Lu(t.createBridgeScene,"bridge");return n.setState&&n.setState({bridge:qt(I.game,"bridge")?1:0,lamp:qt(I.game,"lamp"),abort:qt(I.game,"abort"),lottery:qt(I.game,"lottery"),dockLights:!0,dawn:.1,ship:"docked"}),n.focus&&n.focus("console"),await es(450),n}catch(t){return console.warn("bridge scene unavailable, using dock",t),Ts(),(s=I.scene)==null||s.setState({dawn:.12}),(e=I.scene)==null||e.focus("console"),await es(450),I.scene}}function G2(s,e){if(!s)return;const t={retract:{bridge:0},castoff:{lines:!1},lights:{dockLights:!1},confirm:{ship:"departing"},lamp:{lamp:!0},bridge:{bridge:1},align:{aligned:!0},lottery:{lottery:!0},gate:{gate:!0},transfer:{bridge:1}};s.setState&&s.setState(t[e]||{}),s.pulse&&s.pulse(e)}function tu(s=!1){const e=I.game;return e.declared==="yuan"&&!qt(e,"abort")?"没有中止柄。船不能离岸。":e.declared==="yuan"&&!(qt(e,"tank")&&qt(e,"watch"))?"水箱或夜班没有齐。远驻不成立。":e.declared==="fan"&&!(qt(e,"bridge")&&qt(e,"lamp"))?"桥和灯没有齐。船回不来。":e.declared==="public"&&!(qt(e,"bridge")&&qt(e,"lottery")&&qt(e,"abort"))?"名单、桥、中止柄，少一样都不算公用。":s?"潮窗过了。船留在岸上。":"记录里凑不出一种用途。船留在岸上。"}async function V2(){I.busy=!0,await Vs(320);const s=I.scene;s?s.focus&&s.focus("tank",1.2):Ts(!1),s!=null&&s.setState&&s.setState({tank:.49}),await es(320),await Tt("潮位在退。周岚在压载台边等你。",{hold:2400}),await ze({speaker:"周岚",role:"夜班领班",line:"吃水不够，船底会蹭坞槛；压多了，螺旋桨会埋进泥里。<br />两舷差太多，船会歪。你自己看。"});let e=!1;for(let t=0;t<2&&!e;t+=1){t>0&&await Tt("周岚把滑杆推回零位。<br />“再调一次。”",{hold:1800});const n=await Nm({onInput:({left:o,right:a,draft:l})=>{s!=null&&s.setState&&s.setState({tank:l})}}),i=(n.left+n.right)/2,r=n.left-n.right;e=i>=.52&&i<=.66&&Math.abs(r)<=.1,an("ballast",{ok:e,attempt:t,left:n.left,right:n.right,draft:i,trim:r}),e?(I.game.ballast="ok",Vn("clunk"),await ze({speaker:"周岚",role:"夜班领班",line:"行。船是平的。<br />你至少知道自己在往哪儿注水。"})):(I.game.ballast="poor",Vn("alarm"),await ze({speaker:"周岚",role:"夜班领班",line:t===0?"吃水和横倾都不对。<br />你想让船底替你做决定？":"潮位不等人。<br />就这样吧，第四班少十五秒。"}))}No(),await Vs(320),Ts(!1),await es(320),I.busy=!1}async function W2(){await Tt("邵平把抽签箱放到公示板前。",{hold:2200}),await ze({speaker:"邵平",role:"现场复核员",line:"公用泊位要当众抽签。<br />你抽第一张，名字写上去就不能改。"});const s=await Lm({exclude:I.game.extraCrew?["纪小雨"]:[]});I.game.lotteryName=s,an("lottery_draw",{name:s}),Vn("clunk"),await ze({speaker:"邵平",role:"现场复核员",line:`第一张：${s}。<br />剩下的，让值班员唱名。`}),s==="纪小雨"&&I.game.extraCrew&&await ze({speaker:"周岚",role:"夜班领班",line:"她已经在船上了。<br />这张签，算她自己的。"})}async function X2(){const s=await ze({speaker:"周岚",role:"夜班领班",line:"最后一句话。<br />你要对船上的人说什么？",choices:[{value:"return",label:"“天亮就回来。”",desc:"给他们一个能抓住的承诺。"},{value:"noreturn",label:"“别回头。”",desc:"承认这可能是最后一次。"},{value:"remember",label:"“记住每个人的名字。”",desc:"让记录之外的东西也留下来。"}]});I.game.lastWord=s,an("farewell",{answer:s}),await ze({speaker:"周岚",role:"夜班领班",line:s==="return"?"周岚点点头。<br />“他们会当真的。”":s==="noreturn"?"周岚看了你一会儿。<br />“这话我来说。你别站在岸上。”":"周岚把名单折好，塞进舱口。<br />“名字我记着。”"})}async function Rp(){var o,a;const s=qa(I.game);if(s==="stay"||!Zh(I.game,s)){await ze({speaker:"邵平",role:"现场复核员",line:tu(!1)}),await mo("stay");return}const e=Yh[s],t=await H2();Si(),await Tt(`<span class="em">第四班</span> · ${e.label}<br />天快亮了。潮窗只剩一次。`,{hold:2600}),s==="public"&&I.game.lotteryName&&await Tt(`抽到第一张签的人：<span class="em">${I.game.lotteryName}</span>。`,{hold:2400});let n=70;if(I.game.ballast==="poor"&&(n-=15,await Tt("船底在坞槛上蹭了一下。<br />潮窗少了十五秒。",{hold:2200})),I.game.power&&I.game.power!=="pump"&&(n-=10,await Tt("压载泵只有半压。<br />潮窗又少了十秒。",{hold:2200})),I.game.leakIgnored&&(n-=10,await Tt("二号压载舱还在渗水。<br />船底带着伤，潮窗又短了十秒。",{hold:2200})),I.game.rollCall&&I.game.rollCall!=="老吴"&&(n-=5,await Tt("点名记录和编制名单不符。<br />周岚要重新核一遍人，潮窗少五秒。",{hold:2200})),I.game.shaopingLie&&(n-=6,await Tt("邵平没有拆穿你，但复核多花了一道手续。<br />潮窗少六秒。",{hold:2200})),s==="fan"){await Tt("船唇和桥面之间只有一道容错。<br />对准标定线，再放桥。",{hold:0});const l=await Dm({routeLabel:e.label,seconds:20,zoneWidth:I.game.power==="bridge"?14:8});t!=null&&t.setState&&t.setState({aligned:l}),l||(n=Math.min(n,50)),No()}I.game.extraCrew&&(n-=10,await Tt("纪小雨在舷梯口等你。<br />多一个人，潮窗少十秒。",{hold:2200})),n=Math.max(25,n),(s==="yuan"||s==="public")&&I.game.trust<.6&&qt(I.game,"abort")&&await Tt("周岚的手一直放在中止柄上。<br />她没有看你。天亮之前，她可能不会让你走。",{hold:2600}),await Tt(`潮窗最终剩 <span class="em">${n} 秒</span>。`,{hold:2200});const i=await Um({route:e,onStep:l=>G2(t,l),seconds:n});if(i.complete&&(s==="yuan"||s==="public")&&I.game.trust<.6&&qt(I.game,"abort")){if(await Tt("最后一个按钮按下去之前，周岚的手放在了中止柄上。",{hold:2600}),await ze({speaker:"周岚",role:"夜班领班",line:"她看着你，等你说话。<br />柄在她手里。这一次，它真的能停下来。",choices:[{value:"release",label:"松开。让她决定。",desc:"把最后一步也交出去。"},{value:"hold",label:"按住她的手。",desc:"邵平在岸上看着。公开记录会写下这一刻。"}]})==="release"){I.scene&&I.scene.playAbort&&(Ii(!0),Vn("alarm"),Cp(),(a=(o=I.scene).focus)==null||a.call(o,"abort",1.1),I.scene.playAbort(),await zo(2200)),Ii(!1),await mo("aborted");return}Ii(!1),await mo("seized");return}an("final_result",{route:s,complete:i.complete,orderOk:i.orderOk,timedOut:i.timedOut,trust:I.game.trust});const r=Kp(I.game,{complete:i.complete,orderOk:i.orderOk,timedOut:i.timedOut});r==="stay"&&await ze({speaker:"邵平",role:"现场复核员",line:tu(i.timedOut)}),await mo(r)}async function q2(s){const e=new Set;for(;;){const t=[];e.has("zhou")||t.push({value:"zhou",label:"找周岚。",desc:"她还在调度台边。"}),e.has("laoji")||t.push({value:"laoji",label:"找老纪。",desc:"他在收缆。"}),e.has("shaoping")||t.push({value:"shaoping",label:"找邵平。",desc:"他在岸上等签字。"}),(I.game.extraCrew||I.game.lotteryName)&&!e.has("xiaoyu")&&t.push({value:"xiaoyu",label:"找纪小雨。",desc:"她在舷梯口。"}),t.push({value:"end",label:"结束这一夜。",desc:"把记录合上。"});const n=await ze({speaker:"顾苇",role:"值班调度",line:"天亮了。<br />浮坞上还有人没走。",choices:t});if(n==="end")return;if(e.add(n),n==="zhou"){const i={aborted:"我拉了柄。<br />你要恨我，就恨我。别恨船。",yuan:"船走了。<br />岸上少了一个人，记录上多了一行字。",intercepted:"巡逻艇来的时候，你还在岸上。<br />你听见了。",fan:"它回来了。<br />下一次，你还会让它走吗？",public:"闸口开了。<br />明天会有人来问，这船到底是谁的。",stay:"船没走。<br />桥还连着，记录上写着“未执行”。",exposed:"记录对不上。<br />你让我签的那张纸，我记住了。",seized:"你按住我的手。<br />我记住了。"}[s]||"天亮了。";await ze({speaker:"周岚",role:"夜班领班",line:i})}else n==="laoji"?await ze({speaker:"老纪",role:"浮坞老工人",line:I.game.extraCrew?"小雨没回头。<br />她娘要是看见，会骂我。":"名单我收好了。<br />下次还给我留着。"}):n==="shaoping"?await ze({speaker:"邵平",role:"现场复核员",line:s==="exposed"?"记录不会替你圆。<br />下次记住。":"签字的人是我。<br />你可以走了。"}):await ze({speaker:"纪小雨",role:"抽签名单上的人",line:"我自己上的船。<br />下次也是。"})}}async function j2(s){await Tt('第三章 · 空自试验令<br /><span class="em">结算</span>',{hold:2800});const e={yuan:{who:"邵平",line:"船走了。记录上写着“准予离岸”。<br />签字的人是你。"},aborted:{who:"周岚",line:"我拉下去了。<br />你要恨就恨我，别恨这条船。"},fan:{who:"邵平",line:"它回来了。<br />你证明的是能回来，不是能留下。"},public:{who:"邵平",line:"闸口开了。<br />明天会有人来问，这船到底是谁的。"},stay:{who:"邵平",line:"没动。记录上写“未执行”。<br />有时候不动也是一种回答。"},exposed:{who:"邵平",line:"你申报返港，记录里全是远驻。<br />望海号在坞里多停一个月。"},intercepted:{who:"邵平",line:"巡逻艇到的时候，船还没出防波堤。<br />你听见了，却没停。"},seized:{who:"邵平",line:"你按住她的手。<br />那一刻，柄就不在乘员手里了。"}}[s]||{who:"邵平",line:"天亮了。这一夜过去了。"};await ze({speaker:e.who,role:"天亮之后",line:e.line});const t=[];I.game.extraCrew&&t.push("纪小雨在舷梯口吐了两次，然后自己走回货舱。她没有回头。"),I.game.talkedZhoulan&&t.push("周岚把柄擦干净，放回调度台。她在记录背面写了一个名字，不是你的。"),I.game.talkedShaoping&&t.push("邵平在记录上签了字，手很稳。"),I.game.luojiWarned&&t.push("巡逻艇没有靠近浮坞。你欠罗辑一个人情。"),I.game.luojiNote==="follow"&&t.push("罗辑办公室没有再打电话。但那张条子还在你内袋里。"),I.game.lotteryName&&t.push(`${I.game.lotteryName} 下船时把抽签纸折好，放进了口袋。`),I.game.xiaoyuAnswer==="truth"&&t.push("纪小雨把名单折成很小的一块，塞进救生衣口袋。"),I.game.lastWord==="remember"&&t.push("周岚把每一个名字都念了一遍，包括没有上船的人。"),I.game.lastWord==="noreturn"&&t.push("没有人回头。岸上也没有人挥手。"),I.game.shipNameWritten&&t.push("望海两个字在船壳上留到天亮，粉笔被雨冲掉了一半。"),I.game.permitSign==="shaoping"&&t.push("试验令上是邵平的字。你的名字没有出现在许可上。"),I.game.calledLuoji&&t.push("罗辑办公室的电话没有再响。你也没有再打。"),I.game.leakFixed&&t.push("周岚把二号舱的补丁压平，用粉笔在舱壁上画了一道线。"),I.game.leakIgnored&&t.push("二号舱的渗水在天亮时结了一层薄冰。"),I.game.power==="lights"&&t.push("岸灯一直亮到天亮。邵平在灯下看完了整份记录。"),I.game.power==="bridge"&&t.push("桥的液压表停在绿区，没有人在最后一秒被卡住。"),I.game.power==="pump"&&t.push("压载泵的声音一直响到天亮。"),t.length&&await ze({speaker:"顾苇",role:"值班调度",line:t.slice(0,3).join("<br />")});const n=gr[s]||gr.stay;n.clip&&await Tt(n.clip,{hold:4200});const i=await ze({speaker:"顾苇",role:"值班调度",line:"值班记录的最后一行，签谁的名字？",choices:[{value:"name",label:"签“顾苇”。",desc:"把名字写进记录。以后有人查得到你。"},{value:"anon",label:"签“值班调度”。",desc:"你还在，但没人记得是你。"},{value:"none",label:"不签。让这一页空着。",desc:"空白比名字更重。"}]});Gp(I.game,i),await ze({speaker:"顾苇",role:"值班调度",line:i==="name"?"你写下自己的名字。墨水在纸上洇开一小块。":i==="anon"?"你写下“值班调度”。四个字，谁都可能是你。":"你把笔放下。空白的一行比任何字都重。"});const o=I.game.luojiNote==="follow"&&s==="yuan"?"三个月后，罗辑办公室没有再打电话来。<br />但舰队司令部开始调阅浮坞七号的记录。":"三个月后，舰队司令部开始调阅浮坞七号的记录。<br />有人在名单上看见了望海号。";await Tt(o,{hold:4200}),await Tt('第三章 · 空自试验令 完<br /><span class="em">第四章 · 前进四</span>',{hold:2600})}async function mo(s){var o,a;em(s),an("ending",{key:s,trust:I.game.trust,declared:I.game.declared}),Sp();const e=gr[s]||gr.stay;await Vs(800);try{const l=await nu(()=>import("./ending-1Prt83ve.js"),[],import.meta.url);Lu(l.createEndingScene,"ending",{outcome:s})}catch(l){console.warn("ending scene unavailable, using dock",l),Ts(),(o=I.scene)==null||o.setState({dawn:1,ship:s==="yuan"?"away":"docked",tank:qt(I.game,"tank")?1:0,watch:qt(I.game,"watch"),bridge:qt(I.game,"bridge")?1:0,lamp:qt(I.game,"lamp"),abort:qt(I.game,"abort"),lottery:qt(I.game,"lottery")}),I.scene.focus("overview")}zs("dawn"),Vn("bell"),Vn("horn"),Rr({visible:!1}),(a=document.getElementById("objective"))==null||a.classList.add("hidden"),No(),await es(900),await pm(e),await Pm(dd(I.game).filter(Boolean),{stamp:(gr[s]||gr.stay).stamp}),Vn("clunk"),zs("dawn"),await q2(s),await j2(s);const t=dd(I.game).filter(Boolean);mm(t,{verdict:e.title.replace(/\s/g,"")+" · "+(I.game.declared?`申报 ${Yh[I.game.declared].label}`:"未申报"),stamp:e.stamp,actions:'<button class="btn ghost" data-replay>重排四班</button><button class="btn primary" data-again>重新开始</button>'});const n=async()=>{await Vs(500),Ap(),Ts(!0),nf(),await es(500),Rr({visible:!0,clock:"距天亮 04:00",count:0}),Ii(!1),zs("night"),I.game.intent=await of(),an("intent",{intent:I.game.intent}),Ss(I.game,"plan1",qn.minutes,I.visual),Si(),Do(0,1,"排班 · 前两班","潮位还够。先动哪两件？","执行前两班")},i=$h(),r=nt.panel.querySelector(".record-paper");if(r){const l=document.createElement("div");l.className="record-note";const c=Qp(),d=String(Math.floor(c/60)).padStart(2,"0"),h=String(c%60).padStart(2,"0");l.textContent=`本次值班 ${d}:${h} · 历史档案：已见 ${i.length}/${Object.keys(Cr).length} 个结局 — ${i.map(f=>Cr[f]).join("、")}`,r.insertBefore(l,r.querySelector(".panel-actions"))}nt.panel.querySelector("[data-replay]").addEventListener("click",n),nt.panel.querySelector("[data-again]").addEventListener("click",()=>location.reload())}async function Y2(s){tf(),document.getElementById("title-screen").classList.add("leaving"),I.game=s.game,an("continue",{phase:s.phase}),qn.minutes=s.clockMinutes??240,I.visual={...Pu,...s.visual||{}},Ts(!1),Rr({visible:!0,clock:"距天亮 04:00",count:0}),Si(),zs("night"),await zo(500),s.phase==="plan1"?Do(0,1,"排班 · 前两班","潮位还够。先动哪两件？","执行前两班"):s.phase==="plan2"?Do(2,3,"排班 · 后两班","潮位在退。邵平在岸上看着。","执行后两班"):await Rp()}function K2(){Ap(),Ts(!0),Rr({visible:!1}),Tm(),Sm(),document.addEventListener("sb-save-before-reload",()=>{I.phase&&Ss(I.game,I.phase,qn.minutes,I.visual)}),document.addEventListener("sb-save-now",()=>{if(!I.phase){Ci("现在还没有可保存的班次。");return}Ss(I.game,I.phase,qn.minutes,I.visual),Ci("当前班次已保存。")});const s=document.getElementById("help-btn");s&&s.addEventListener("click",af);const e=document.getElementById("settings-btn");e&&e.addEventListener("click",ul);const t=document.getElementById("title-settings-btn");t&&t.addEventListener("click",ul);const n=document.getElementById("mute-btn");n&&(n.textContent=cm()?"声音 关":"声音 开",n.addEventListener("click",()=>{const c=lm();n.textContent=c?"声音 关":"声音 开"}));const i=Mp(),r=document.getElementById("continue-btn");if(i&&r){const c={plan1:"前两班",plan2:"后两班",final:"第四班"};r.textContent=`继续值班 · ${c[i.phase]||"上一班"}`,r.classList.remove("hidden"),r.addEventListener("click",()=>Y2(i),{once:!0})}const o=["tank","bridge","lamp","abort","lottery","ship"];let a=0;window.addEventListener("keydown",c=>{var p,v,y;if(c.code==="KeyI"&&I.phase&&!I.busy&&I.sceneName==="dock"){if(document.querySelector(".dialogue,.plan,.final,.settings-wrap,.help-wrap,.log-wrap,.note-wrap,.briefing-wrap,.rollcall-wrap,.ballast-wrap,.align-wrap,.radio-wrap,.lottery-wrap")||c.target&&(c.target.tagName==="INPUT"||c.target.tagName==="SELECT"||c.target.tagName==="TEXTAREA"))return;c.preventDefault(),Ep(o[a%o.length]),a+=1;return}if(c.code!=="Escape")return;const d=document.querySelector(".settings-wrap");if(d){(p=d.querySelector("[data-close]"))==null||p.click();return}const h=document.querySelector(".help-wrap");if(h){(v=h.querySelector("[data-close]"))==null||v.click();return}const f=document.querySelector(".log-wrap");if(f){(y=f.querySelector("[data-close]"))==null||y.click();return}document.querySelector(".note-wrap,.briefing-wrap,.rollcall-wrap,.ballast-wrap,.align-wrap,.radio-wrap,.lottery-wrap")||ul()});const l=document.getElementById("start-btn");l.addEventListener("click",()=>{l.dataset.starting||f2()&&!window.confirm("开始新值班会清除当前存档。确定要重新开始吗？")||(l.dataset.starting="1",Sp(),b2())})}K2();export{lp as A,Re as B,Qe as C,vn as D,ui as E,Yf as F,_t as G,ap as H,ti as I,Ur as L,Ge as M,Nn as P,Vw as R,qy as S,In as T,O as V,Xy as W,N as a,Ye as b,i_ as c,Ti as d,Xe as e,ot as f,mn as g,Z2 as h,Lt as i,ft as j,ut as k,Nt as l,ln as m,Tr as n,Hs as o,Xt as p,Be as q,yu as r,Er as s,_s as t,J2 as u,Xa as v,Lo as w,ws as x,Kt as y,yn as z};
